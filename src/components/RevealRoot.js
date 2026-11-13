import { createContext } from 'react'

/**
 * Tells <Reveal> which element scrolls. `null` (default) means the page itself.
 * Inside a scrolling window the value is `{ root, active }`:
 * - `root` is the scroll container element (null until it has mounted)
 * - `active` is false while the window is closed or minimized, so reveal
 *   animations wait until the window is actually on screen.
 */
export const RevealRoot = createContext(null)
