import { useLinksStore } from './linksStore'

beforeEach(() => {
  useLinksStore.setState({ links: [], sections: [] })
})

function addBasic(label = 'IG') {
  useLinksStore.getState().addLink({
    category: 'social', platform: 'instagram', label, url: 'https://instagram.com/x',
    icon: 'instagram', section: null,
  })
}

describe('linksStore', () => {
  it('adds a link with generated id, order, active=true, clicks=0', () => {
    addBasic()
    const link = useLinksStore.getState().links[0]
    expect(link.id).toBeTruthy()
    expect(link.order).toBe(0)
    expect(link.active).toBe(true)
    expect(link.clicks).toBe(0)
  })
  it('assigns incrementing order to new links', () => {
    addBasic('a'); addBasic('b')
    const [a, b] = useLinksStore.getState().links
    expect(a.order).toBe(0)
    expect(b.order).toBe(1)
  })
  it('edits a link', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().updateLink(id, { label: 'New' })
    expect(useLinksStore.getState().links[0].label).toBe('New')
  })
  it('deletes a link', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().deleteLink(id)
    expect(useLinksStore.getState().links).toHaveLength(0)
  })
  it('toggles active', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().toggleActive(id)
    expect(useLinksStore.getState().links[0].active).toBe(false)
  })
  it('increments clicks', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().incrementClicks(id)
    useLinksStore.getState().incrementClicks(id)
    expect(useLinksStore.getState().links[0].clicks).toBe(2)
  })
  it('reorders links and rewrites order fields', () => {
    addBasic('a'); addBasic('b'); addBasic('c')
    const ids = useLinksStore.getState().links.map((l) => l.id)
    useLinksStore.getState().reorder([ids[2], ids[0], ids[1]])
    const after = useLinksStore.getState().links
    expect(after.map((l) => l.label)).toEqual(['c', 'a', 'b'])
    expect(after.map((l) => l.order)).toEqual([0, 1, 2])
  })
})
