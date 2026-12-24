import { compileComponentOverrideSections, compileLayoutGroupSections, compileSafeTargetSelector, compileThemeGlobalLayers } from '../compiler/compiler'
import { STYLE_STATES, type ComponentOverride, type ResponsiveScopeName, type StyleStateName, type ThemeStudioProject } from '../project/model'
import { resolveElement } from '../registry/selector-resolver'
import { appendPseudoToSelectorList, splitSelectorList } from '../registry/selector-utils'
import type { NativeThemeComponent, ResolvedSelection, SelectionScope } from '../registry/types'

export interface AuditBlock {
  kind: 'override' | 'group' | 'global'
  ownerId: string
  label: string
  selector: string
  scope: ResponsiveScopeName
  css: string
  states: { state: StyleStateName; packets: number }[]
}

export interface SavedAuditOwner {
  kind: 'override' | 'group'
  id: string
  label: string
  selector: string
  locations: { scope: ResponsiveScopeName; state: StyleStateName; count: number; types: string[] }[]
}

/** Cheap project-wide navigation index: no DOM resolution, no CSS compilation. */
export function savedAuditOwners(project: ThemeStudioProject): SavedAuditOwner[] {
  const owners: SavedAuditOwner[] = []
  for (const override of project.componentOverrides) {
    const locations: SavedAuditOwner['locations'] = []
    for (const scope of ['base', 'mobile'] as const) {
      const stacks = scope === 'base' ? override.states : override.mobileStates
      for (const state of STYLE_STATES) {
        const packets = stacks?.[state] ?? []
        if (packets.length) locations.push({ scope, state, count: packets.length, types: packets.map(packet => packet.type) })
      }
    }
    if (locations.length) owners.push({ kind: 'override', id: override.id, label: override.target.label ?? override.target.selector, selector: override.target.selector, locations })
  }
  for (const group of project.layoutGroups) {
    const locations: SavedAuditOwner['locations'] = [{ scope: 'base', state: 'normal', count: 0, types: ['layout group'] }]
    if (group.mobile || group.styles?.mobile) locations.push({ scope: 'mobile', state: 'normal', count: 0, types: ['layout group'] })
    owners.push({ kind: 'group', id: group.id, label: group.name, selector: group.parent.selector, locations })
  }
  return owners
}

/** Each block comes from the same compiler path used by the canonical export. */
export function buildCodeAudit(project: ThemeStudioProject, nativeVariables: Record<string, string> = {}): AuditBlock[] {
  const blocks: AuditBlock[] = []
  const global = compileThemeGlobalLayers(project, nativeVariables)
  if (global) blocks.push({ kind: 'global', ownerId: project.id, label: 'Global fonts and tokens', selector: '', scope: 'base', css: global, states: [] })
  for (const override of project.componentOverrides) {
    const compiled = compileComponentOverrideSections(override)
    for (const scope of ['base', 'mobile'] as const) {
      const stacks = scope === 'base' ? override.states : override.mobileStates
      const states = STYLE_STATES.flatMap((state) => stacks?.[state]?.length ? [{ state, packets: stacks[state]!.length }] : [])
      const css = compiled.sections.find((section) => section.scope === scope)?.css ?? ''
      if (!css && !states.length) continue
      blocks.push({ kind: 'override', ownerId: override.id, label: override.target.label ?? override.target.selector, selector: override.target.selector, scope, css, states })
    }
  }
  for (const group of project.layoutGroups) {
    const compiled = compileLayoutGroupSections(group)
    for (const scope of ['base', 'mobile'] as const) {
      if (scope === 'mobile' && !group.mobile && !group.styles?.mobile) continue
      blocks.push({ kind: 'group', ownerId: group.id, label: group.name, selector: group.parent.selector, scope, css: compiled.find((section) => section.scope === scope)?.css ?? '', states: [] })
    }
  }
  return blocks
}

/** Keep the saved selector identity, even if a newer picker would recommend a different one.
 * An unmounted target still has an editable semantic stack; do not substitute its parent. */
export function resolveAuditSelection(override: ComponentOverride, components: NativeThemeComponent[], root: ParentNode = document): { selection: ResolvedSelection; surface: 'element' | 'before' | 'after' } {
  const target = override.target
  const branches = splitSelectorList(target.selector)
  let selector = target.selector
  let surface: 'element' | 'before' | 'after' = 'element'
  for (const pseudo of ['before', 'after'] as const) {
    if (!branches.length || !branches.every((branch) => branch.endsWith(`::${pseudo}`))) continue
    const base = branches.map((branch) => branch.slice(0, -(`::${pseudo}`).length)).join(',\n')
    if (appendPseudoToSelectorList(base, `::${pseudo}`) === target.selector) { selector = base; surface = pseudo }
  }
  const safeSelector = compileSafeTargetSelector(target)
  const query = splitSelectorList(safeSelector ?? '').map((branch) => branch.replace(/::(?:before|after|placeholder)\s*$/, '')).join(',\n')
  let elements: Element[] = []
  try { if (query) elements = [...root.querySelectorAll(query)].filter((element) => !element.closest('[data-theme-studio-root]')) } catch { /* retained as an unmounted/invalid saved selector */ }
  const element = elements[0]
  const component = components.find((entry) => entry.id === target.nativeComponentId)
  // Do not let a replaced element force a saved pseudo selector back to its base.
  if (element && ['img', 'video', 'canvas', 'iframe', 'object', 'embed'].includes(element.tagName.toLowerCase())) { selector = target.selector; surface = 'element' }
  const mountedSelection = element ? resolveElement(element, components, root) : undefined
  const existing = mountedSelection?.scopeCandidates.find((entry) => entry.selector === selector)
  const scope: SelectionScope = { ...existing, ...target, selector, id: existing?.id ?? `audit:${override.id}`, type: existing?.type ?? 'context-local', componentId: target.nativeComponentId, label: target.label ?? selector, matchCount: elements.length, element }
  // Do not reconcile to a broader/more recently styled candidate on the way in.
  const selection: ResolvedSelection = mountedSelection ? { ...mountedSelection, scopeCandidates: [scope, ...mountedSelection.scopeCandidates.filter((entry) => entry.selector !== selector)], activeScopeId: scope.id } : {
    target: { label: scope.label, candidates: [scope], recommended: scope }, nativeContext: component ? { component, breadcrumb: [component] } : undefined,
    scopeCandidates: [scope], targetLevels: [], activeScopeId: scope.id, component, breadcrumb: component ? [component] : [], candidates: [scope], recommended: scope,
  }
  return { selection, surface }
}
