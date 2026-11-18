import { useContext, useEffect, useRef, useState } from 'react'
import { RevealRoot } from './RevealRoot'

// A block must be this far (px) inside the bottom edge before it starts to appear.
const REVEAL_INSET = 12

/** The slide-up distance of `.reveal` blocks, from the --reveal-distance CSS variable. */
function slideDistance() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--reveal-distance')
  return Number.parseFloat(value) || 0
}

/**
 * Reveals its content the first time it scrolls into view.
 *
 * - `fade` (default): the element itself fades and slides up (`.reveal`).
 *   With `fade={false}` it only gets the `is-visible` class, so children can
 *   animate themselves (e.g. highlight wipes via `.marker` / `.reveal-child`).
 * - `delay` (ms) staggers elements that are already on screen when the page
 *   loads. Elements revealed later by scrolling appear immediately.
 * - Inside a <ScrollArea>, visibility is measured against that scroll container
 *   instead of the page, and only starts once the window is open.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  fade = true,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const scrollRoot = useContext(RevealRoot)
  // Wait for the scroll container, and for its window to be open.
  const waitingForRoot = scrollRoot !== null && (scrollRoot.root === null || !scrollRoot.active)
  const root = scrollRoot ? scrollRoot.root : null
  const [visible, setVisible] = useState(false)
  const [staggered, setStaggered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || waitingForRoot) return undefined

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }

    // The first callback fires right after observe(), so an element that is
    // intersecting then was already on screen at load.
    let firstCallback = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStaggered(firstCallback)
          setVisible(true)
          observer.disconnect()
        }
        firstCallback = false
      },
      // Reveal once the block's real position is inside the scroll area by at least
      // REVEAL_INSET. Until it has faded in, a `.reveal` block is drawn `distance` px
      // lower than that, and the observer goes by what is drawn, so allow for it.
      { root, threshold: 0, rootMargin: `0px 0px ${(fade ? slideDistance() : 0) - REVEAL_INSET}px 0px` },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [root, waitingForRoot, fade])

  const classes = [fade ? 'reveal' : 'reveal-root', visible ? 'is-visible' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ ...style, '--reveal-delay': `${staggered ? delay : 0}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
