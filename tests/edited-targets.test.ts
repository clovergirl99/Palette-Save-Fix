import { describe, expect, test } from 'bun:test'
import { createProject, createStylePacket, type StudioTarget, type LayoutGroup } from '../src/project/model'
import { savedAuditOwners } from '../src/ui/code-audit'

const target: StudioTarget = { selector: '.saved', label: 'Saved target', strategy: 'exact-class', stability: 'medium', persistence: 'persistent', source: 'dom-scoped' }

describe('edited surface navigation index', () => {
  test('groups saved packets by owner and preserves responsive and state locations without mounting a DOM', () => {
    const project = createProject('Edited surfaces')
    project.componentOverrides = [
      { id: 'base', target, states: { normal: [createStylePacket('opacity')], hover: [createStylePacket('background')] }, mobileStates: { normal: [], focusVisible: [createStylePacket('spacing')] } },
      { id: 'mobile-pseudo', target: { ...target, selector: '.missing::after' }, states: { normal: [] }, mobileStates: { normal: [], hover: [createStylePacket('opacity')] } },
      { id: 'empty', target, states: { normal: [] } },
    ]
    const before = JSON.stringify(project)
    const owners = savedAuditOwners(project)
    expect(owners.map(owner => owner.id)).toEqual(['base', 'mobile-pseudo'])
    expect(owners[0].locations).toEqual([
      { scope: 'base', state: 'normal', count: 1, types: ['opacity'] },
      { scope: 'base', state: 'hover', count: 1, types: ['background'] },
      { scope: 'mobile', state: 'focusVisible', count: 1, types: ['spacing'] },
    ])
    expect(owners[1].selector).toBe('.missing::after')
    expect(owners[1].locations[0].scope).toBe('mobile')
    expect(JSON.stringify(project)).toBe(before)
  })
  test('lists saved layout groups and mobile locations separately from ordinary selectors', () => {
    const project = createProject('Groups')
    const group: LayoutGroup = { id: 'group', name: 'Saved group', parent: target, members: [], base: { mode: 'row', columns: 2, gap: { mode: 'fixed', value: 8, unit: 'px' }, align: 'stretch', justify: 'stretch', otherSiblings: 'full-width' } }
    project.layoutGroups.push(group)
    expect(savedAuditOwners(project)[0].locations.map(location => location.scope)).toEqual(['base'])
    group.mobile = { ...group.base, mode: 'column' }
    const owner = savedAuditOwners(project)[0]
    expect(owner.kind).toBe('group')
    expect(owner.locations.map(location => location.scope)).toEqual(['base', 'mobile'])
  })
})
