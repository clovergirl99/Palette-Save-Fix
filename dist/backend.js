// src/project/save-transfer.ts
var SAVE_CHUNK_CHARS = 384 * 1024;
var DIRECT_SAVE_CHARS = 256 * 1024;
var MAX_SAVE_CHARS = 16 * 1024 * 1024;
var TTL_MS = 6e4;
var SaveTransfers = class {
  constructor(now = Date.now) {
    this.now = now;
    this.timer = setInterval(() => this.prune(), 15e3);
    this.timer.unref?.();
  }
  transfers = /* @__PURE__ */ new Map();
  timer;
  destroy() {
    clearInterval(this.timer);
    this.transfers.clear();
  }
  prune() {
    for (const [key, value] of this.transfers) if (value.expires <= this.now()) this.transfers.delete(key);
  }
  key(userId, id) {
    if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{6,100}$/.test(id)) throw new Error("Invalid save transfer ID");
    return `${userId}:${id}`;
  }
  async handle(userId, payload, save2) {
    if (!["theme_studio:save_state_begin", "theme_studio:save_state_chunk", "theme_studio:save_state_commit", "theme_studio:save_state_abort"].includes(String(payload.type))) return false;
    this.prune();
    const key = this.key(userId, payload.transferId);
    if (payload.type === "theme_studio:save_state_abort") {
      this.transfers.delete(key);
      return true;
    }
    if (payload.type === "theme_studio:save_state_begin") {
      const length = Number(payload.length), count = Number(payload.count);
      if (!Number.isSafeInteger(length) || length < 2 || length > MAX_SAVE_CHARS || !Number.isSafeInteger(count) || count !== Math.ceil(length / SAVE_CHUNK_CHARS)) throw new Error("Palette collection is too large or its transfer is invalid");
      if (this.transfers.has(key)) throw new Error("Save transfer already exists");
      const reserved = [...this.transfers.values()].reduce((n, t) => n + t.length, 0);
      if (this.transfers.size >= 8 || reserved + length > 2 * MAX_SAVE_CHARS) throw new Error("Other Palette saves are in progress. Please retry shortly.");
      this.transfers.set(key, { userId, chunks: [], length, count, received: 0, expires: this.now() + TTL_MS });
      return true;
    }
    const transfer = this.transfers.get(key);
    if (!transfer) throw new Error("Save transfer expired; please retry");
    if (payload.type === "theme_studio:save_state_chunk") {
      const index = Number(payload.index), data = payload.data;
      const expectedLength = index === transfer.count - 1 ? transfer.length - index * SAVE_CHUNK_CHARS : SAVE_CHUNK_CHARS;
      if (!Number.isSafeInteger(index) || index !== transfer.chunks.length || typeof data !== "string" || data.length !== expectedLength) throw new Error("Invalid or out-of-order save chunk");
      transfer.chunks.push(data);
      transfer.received += data.length;
      transfer.expires = this.now() + TTL_MS;
      return true;
    }
    if (transfer.chunks.length !== transfer.count || transfer.received !== transfer.length) throw new Error("Save is incomplete; existing projects were not changed");
    const state = JSON.parse(transfer.chunks.join(""));
    if (!state || typeof state !== "object" || !Array.isArray(state.projects)) throw new Error("Invalid Palette state");
    this.transfers.delete(key);
    await save2(state);
    return true;
  }
};

// src/project/durable-state.ts
var STATE_PATH = "theme-studio/projects.json";
var PREVIOUS_PATH = "theme-studio/projects.previous.json";
var NEXT_PATH = "theme-studio/projects.pending.json";
var PREVIOUS_NEXT_PATH = "theme-studio/projects.previous.pending.json";
function parse(raw) {
  const value = JSON.parse(raw);
  if (!value || typeof value !== "object" || !Array.isArray(value.projects) || !value.projects.length) throw new Error("Saved Palette collection is invalid");
  return value;
}
async function loadDurableState(files, userId) {
  let failure;
  let found = false;
  for (const path of [STATE_PATH, PREVIOUS_PATH, NEXT_PATH]) {
    const exists = await files.exists(path, userId);
    if (!exists) continue;
    found = true;
    try {
      return parse(await files.read(path, userId));
    } catch (error) {
      failure = error;
    }
  }
  if (found) throw new Error(`Palette could not read its saved collection. Existing files were preserved. ${String(failure?.message || failure)}`);
  return null;
}
async function saveDurableState(files, userId, state) {
  const raw = JSON.stringify(state);
  parse(raw);
  const stage = async (path, text) => {
    await files.write(path, text, userId);
    if (await files.read(path, userId) !== text) throw new Error("Palette save verification failed; previous projects were preserved");
  };
  if (await files.exists(STATE_PATH, userId)) {
    const previous = await files.read(STATE_PATH, userId);
    if (previous === raw) return;
    let valid = false;
    try {
      parse(previous);
      valid = true;
    } catch {
    }
    if (valid) {
      await stage(PREVIOUS_NEXT_PATH, previous);
      await files.move(PREVIOUS_NEXT_PATH, PREVIOUS_PATH, userId);
    }
  }
  await stage(NEXT_PATH, raw);
  await files.move(NEXT_PATH, STATE_PATH, userId);
}

// src/backend.ts
var transfers = new SaveTransfers();
var writes = /* @__PURE__ */ new Map();
function save(userId, state) {
  const pending = (writes.get(userId) || Promise.resolve()).catch(() => {
  }).then(() => saveDurableState(spindle.userStorage, userId, state));
  writes.set(userId, pending);
  void pending.finally(() => {
    if (writes.get(userId) === pending) writes.delete(userId);
  }).catch(() => {
  });
  return pending;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function cssValueTrace(value) {
  return typeof value === "string" ? { json: JSON.stringify(value), codePoints: [...value].map((character) => character.codePointAt(0) ?? 0) } : { json: JSON.stringify(value), type: typeof value };
}
spindle.onFrontendMessage(async (payload, userId) => {
  if (!isRecord(payload) || typeof payload.type !== "string" || typeof payload.requestId !== "string") return;
  const requestId = payload.requestId;
  try {
    if (payload.type === "theme_studio:load_state") {
      const state = await loadDurableState(spindle.userStorage, userId);
      spindle.sendToFrontend({ type: "theme_studio:state_loaded", requestId, state }, userId);
      return;
    }
    if (payload.type === "theme_studio:save_state") {
      if (!isRecord(payload.state)) throw new Error("Invalid Theme Studio state");
      await save(userId, payload.state);
      spindle.sendToFrontend({ type: "theme_studio:state_saved", requestId }, userId);
      return;
    }
    if (await transfers.handle(userId, payload, (state) => save(userId, state))) {
      spindle.sendToFrontend({ type: "theme_studio:state_saved", requestId }, userId);
      return;
    }
    if (payload.type === "theme_studio:get_theme_baseline") {
      const info = await spindle.theme.getCurrent(userId);
      const variables = await spindle.theme.generateVariables({ accent: info.accent, mode: info.mode, enableGlass: info.enableGlass, radiusScale: info.radiusScale, fontScale: info.fontScale, uiScale: info.uiScale });
      spindle.sendToFrontend({ type: "theme_studio:theme_baseline", requestId, info, variables }, userId);
      return;
    }
    if (payload.type === "theme_studio:apply_theme_override") {
      if (!isRecord(payload.variables) || Object.entries(payload.variables).some(([name, value]) => !/^--(?:lumiverse|lcs)-[a-zA-Z0-9-]+$/.test(name) || typeof value !== "string")) throw new Error("Invalid Theme Studio variable override");
      await spindle.theme.clear(userId);
      console.debug("[Theme Studio backend] outgoing Boost CSS value", { variable: "--lumiverse-primary", ...cssValueTrace(payload.variables["--lumiverse-primary"]) });
      await spindle.theme.apply({ variables: payload.variables }, userId);
      const entries = Object.entries(payload.variables);
      spindle.sendToFrontend({ type: "theme_studio:theme_applied", requestId, appliedCount: entries.length, sample: entries.slice(0, 3) }, userId);
      return;
    }
    if (payload.type === "theme_studio:clear_theme_override") {
      await spindle.theme.clear(userId);
      spindle.sendToFrontend({ type: "theme_studio:theme_cleared", requestId }, userId);
    }
  } catch (error) {
    spindle.sendToFrontend({
      type: payload.type.includes("theme_") && !payload.type.includes("state") ? "theme_studio:theme_error" : "theme_studio:state_error",
      requestId,
      error: error instanceof Error ? error.message : "Storage operation failed"
    }, userId);
  }
});
