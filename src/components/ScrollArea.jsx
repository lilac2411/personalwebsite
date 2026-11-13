import { useMemo, useState } from 'react'
import { RevealRoot } from './RevealRoot'
import { useWindows } from '../windows/WindowsContext'

/**
 * The scrolling body of a window (the title bar stays put). <Reveal> elements
 * inside it appear as they scroll into view, once the window is open.
 */
export default function ScrollArea({ windowId, label, children }) {
  const { windows } = useWindows()
  const [root, setRoot] = useState(null)
  const active = windows[windowId].status === 'open'
  const revealRoot = useMemo(() => ({ root, active }), [root, active])

  return (
    <div className="window__scroll" ref={setRoot} tabIndex={0} role="region" aria-label={label}>
      <RevealRoot.Provider value={revealRoot}>{children}</RevealRoot.Provider>
    </div>
  )
}
