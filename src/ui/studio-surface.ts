/** Own the stable inspector chrome. Workspace controls still receive fresh
 * bindings when their markup is replaced; no generic DOM diffing of inputs. */
export class StudioSurface {
  private shell?: HTMLElement
  private projectMarkup = ''
  private project?: HTMLElement
  private tabs?: HTMLElement
  private scroll?: HTMLElement
  private body?: HTMLElement

  constructor(private readonly root: HTMLElement) {}

  updateToolbar(markup: string): boolean {
    if (!this.shell || this.shell.parentElement !== this.root) return false
    while (this.tabs!.nextElementSibling && this.tabs!.nextElementSibling !== this.scroll) this.tabs!.nextElementSibling.remove()
    if (markup) this.scroll!.insertAdjacentHTML('beforebegin', markup)
    return true
  }

  update(workspace: string, projectMarkup: string, tabMarkup: string, toolbarMarkup: string, bodyMarkup: string): { project: HTMLElement | undefined; tabs: HTMLElement | undefined } {
    let newTabs: HTMLElement | undefined
    let newProject: HTMLElement | undefined
    if (!this.shell || this.shell.parentElement !== this.root) {
      this.root.innerHTML = `<div class="ts-shell">${projectMarkup}${tabMarkup}<main class="ts-scroll"><div class="ts-inspector-density"></div></main></div>`
      this.shell = this.root.querySelector<HTMLElement>('.ts-shell')!
      this.project = this.shell.querySelector<HTMLElement>('.ts-project-bar')!
      this.tabs = this.shell.querySelector<HTMLElement>('.ts-tabbar')!
      this.scroll = this.shell.querySelector<HTMLElement>('.ts-scroll')!
      this.body = this.scroll.querySelector<HTMLElement>('.ts-inspector-density')!
      this.projectMarkup = projectMarkup
      newProject = this.project
      newTabs = this.tabs
    } else if (this.projectMarkup !== projectMarkup) {
      // The bar includes history state and project identity. Only replace it
      // when that data changes, not on property-panel or workspace navigation.
      this.project!.outerHTML = projectMarkup
      this.project = this.shell.querySelector<HTMLElement>('.ts-project-bar')!
      this.projectMarkup = projectMarkup
      newProject = this.project
    }
    this.shell.dataset.workspaceView = workspace
    this.tabs!.querySelectorAll<HTMLElement>('[data-workspace]').forEach(tab => {
      const selected = String(tab.dataset.workspace === workspace)
      if (tab.getAttribute('aria-selected') !== selected) tab.setAttribute('aria-selected', selected)
    })
    // Toolbar and workspace content are intentionally rebound as a unit. Their
    // handlers can capture peer inputs and transient selection references.
    this.updateToolbar(toolbarMarkup)
    this.body!.innerHTML = bodyMarkup
    return { project: newProject, tabs: newTabs }
  }
}
