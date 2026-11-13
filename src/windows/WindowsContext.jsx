import { createContext, useCallback, useContext, useMemo, useState } from 'react'

/** Matches the CSS breakpoint where the desktop (draggable) layout starts. */
export const DESKTOP_QUERY = '(min-width: 1152px)'

/**
 * Every window, in stacking order on desktop (first = furthest back).
 * `inBar` windows have a permanent item in the menu bar; the others only show
 * up there while minimized.
 */
export const WINDOWS = [
  { id: 'about', label: 'About', inBar: true },
  { id: 'experience', label: 'Experience', inBar: true },
  { id: 'contact', label: 'Contact', inBar: true },
  { id: 'projects', label: 'Projects', inBar: true },
  { id: 'music', label: 'Music', inBar: false },
  { id: 'paint', label: 'Paint', inBar: false },
]

const WindowsContext = createContext(null)

const ORIGIN = { x: 0, y: 0 }

function createInitialState() {
  const isDesktop = window.matchMedia(DESKTOP_QUERY).matches
  // Open on load: About, plus Contact on desktop. Everything else is opened
  // from its shortcut (on phones Contact is a popup too).
  const openAtStart = isDesktop ? ['about', 'contact'] : ['about']
  return Object.fromEntries(
    WINDOWS.map(({ id }, index) => [
      id,
      {
        status: openAtStart.includes(id) ? 'open' : 'closed',
        z: index + 1,
        target: ORIGIN,
        minimizedAt: 0,
      },
    ]),
  )
}

const topZ = (windows) => Math.max(...Object.values(windows).map((w) => w.z))

function stageScale() {
  const value = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--stage-scale'),
  )
  return value > 0 ? value : 1
}

/**
 * Screen position of the dot a minimizing window flies to.
 * Uses layout positions (offsetLeft/Top) because the dot itself is scaled to 0
 * until the window arrives, so its bounding box would be empty.
 */
function findDockCenter(id) {
  // The window already has an item in the bar (desktop links).
  for (const dot of document.querySelectorAll(`[data-dock-dot="${id}"]`)) {
    const parent = dot.offsetParent // null while hidden (display: none)
    if (!parent) continue
    const rect = parent.getBoundingClientRect()
    return {
      x: rect.left + dot.offsetLeft + dot.offsetWidth / 2,
      y: rect.top + dot.offsetTop + dot.offsetHeight / 2,
    }
  }

  // No item yet: one is about to be added at the end of the visible tray.
  for (const tray of document.querySelectorAll('[data-dock-tray]')) {
    if (!tray.offsetParent) continue
    const rect = tray.getBoundingClientRect()
    const gap = tray.children.length ? Number.parseFloat(getComputedStyle(tray).columnGap) || 0 : 0
    return {
      x: rect.right + gap + Number(tray.dataset.dotOffset || 0),
      y: rect.top + rect.height / 2,
    }
  }

  const bar = document.querySelector('.menubar')?.getBoundingClientRect()
  return bar
    ? { x: bar.left + bar.width / 2, y: bar.top + bar.height / 2 }
    : { x: window.innerWidth / 2, y: window.innerHeight }
}

export function WindowsProvider({ children }) {
  const [windows, setWindows] = useState(createInitialState)

  const update = useCallback((id, change) => {
    setWindows((current) => ({ ...current, [id]: { ...current[id], ...change(current) } }))
  }, [])

  /** Bring a window in front of the others. */
  const focus = useCallback(
    (id) =>
      setWindows((current) =>
        current[id].z === topZ(current)
          ? current
          : { ...current, [id]: { ...current[id], z: topZ(current) + 1 } },
      ),
    [],
  )

  const close = useCallback((id) => update(id, () => ({ status: 'closed' })), [update])

  /** Shrink toward its dot in the menu bar. `element` is the window's DOM node. */
  const minimize = useCallback(
    (id, element) => {
      const rect = element.getBoundingClientRect()
      const dock = findDockCenter(id)
      const scale = stageScale()
      const target = {
        x: (dock.x - (rect.left + rect.width / 2)) / scale,
        y: (dock.y - (rect.top + rect.height / 2)) / scale,
      }
      update(id, () => ({ status: 'minimized', target, minimizedAt: Date.now() }))
    },
    [update],
  )

  /** Open, restore or raise a window; never closes it (menu bar items). */
  const activate = useCallback(
    (id) => update(id, (current) => ({ status: 'open', z: topZ(current) + 1 })),
    [update],
  )

  /** Shortcut click: opens a closed or minimized window, closes an open one. */
  const toggle = useCallback(
    (id) =>
      update(id, (current) =>
        current[id].status === 'open'
          ? { status: 'closed' }
          : { status: 'open', z: topZ(current) + 1 },
      ),
    [update],
  )

  const value = useMemo(
    () => ({ windows, focus, close, minimize, activate, toggle }),
    [windows, focus, close, minimize, activate, toggle],
  )

  return <WindowsContext.Provider value={value}>{children}</WindowsContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWindows() {
  const context = useContext(WindowsContext)
  if (!context) throw new Error('useWindows must be used inside <WindowsProvider>')
  return context
}
