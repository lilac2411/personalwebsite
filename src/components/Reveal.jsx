import { useContext, useEffect, useRef, useState } from 'react'
import { RevealRoot } from './RevealRoot'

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
      // Reveal as soon as any part is inside the (slightly shrunk) scroll area, so a
      // block that is only peeking in at the bottom edge still shows up.
      { root, threshold: 0, rootMargin: '0px 0px -12px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [root, waitingForRoot])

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
