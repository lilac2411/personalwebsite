import { useLayoutEffect, useRef } from 'react'
import minusIcon from '../assets/minus.svg'
import xIcon from '../assets/x.svg'
import { DESKTOP_QUERY, useWindows } from '../windows/WindowsContext'
import useWindowDrag from '../windows/useWindowDrag'

// Another open window closer than this (px) counts as "right on top".
const OVERLAP_DISTANCE = 30
const CASCADE_STEP = { x: 40, y: 36 }
const MAX_CASCADE_STEPS = 6

/**
 * Where a window opens: its normal spot, shifted diagonally while another open
 * window sits right on top of that spot, so the title bars stay visible.
 */
function placeNextToOpenWindows(windowEl) {
  windowEl.style.removeProperty('--open-left')
  windowEl.style.removeProperty('--open-top')

  let left = windowEl.offsetLeft
  let top = windowEl.offsetTop
  const others = [...document.querySelectorAll('.window[data-state="open"]')]
    .filter((other) => other !== windowEl)
    .map((other) => ({ left: other.offsetLeft, top: other.offsetTop }))

  for (
    let step = 0;
    step < MAX_CASCADE_STEPS &&
    others.some(
      (other) => Math.abs(other.left - left) < OVERLAP_DISTANCE && Math.abs(other.top - top) < OVERLAP_DISTANCE,
    );
    step += 1
  ) {
    left += CASCADE_STEP.x
    top += CASCADE_STEP.y
  }

  windowEl.style.setProperty('--open-left', `${left}px`)
  windowEl.style.setProperty('--open-top', `${top}px`)
}

/**
 * Retro window chrome: title bar with icon, title, rule, and minimize / close
 * buttons. `id` ties it to the window manager (open / closed / minimized, stacking
 * order). `variant` switches the colour scheme ("about" = cream, "contact" = blue).
 * Drag the title bar to move the window (desktop layout).
 */
export default function WindowFrame({
  id,
  variant,
  title,
  icon,
  iconFlipped = false,
  className = '',
  children,
}) {
  const { windows, focus, close, minimize } = useWindows()
  const { status, z, target } = windows[id]
  const windowRef = useRef(null)
  const dragHandlers = useWindowDrag(windowRef)
  const wasOpen = useRef(status === 'open')

  // Each time a window opens (desktop only) it avoids sitting exactly on top of
  // another open window, unless the user has moved it themselves.
  useLayoutEffect(() => {
    const opened = status === 'open' && !wasOpen.current
    wasOpen.current = status === 'open'
    const windowEl = windowRef.current
    if (!opened || !windowEl) return
    if (!window.matchMedia(DESKTOP_QUERY).matches) return
    if (windowEl.style.getPropertyValue('--drag-left')) return
    placeNextToOpenWindows(windowEl)
  }, [status])

  return (
    <section
      ref={windowRef}
      className={`window window--${variant} ${className}`}
      data-state={status}
      style={{ zIndex: z, '--min-x': `${target.x}px`, '--min-y': `${target.y}px` }}
      aria-label={`${title} window`}
      onPointerDownCapture={() => focus(id)}
    >
      <header className="window__titlebar" {...dragHandlers}>
        <img
          className={`window__icon${iconFlipped ? ' window__icon--flipped' : ''}`}
          src={icon}
          alt=""
          draggable={false}
        />
        <h2 className="window__title">{title}</h2>
        <div className="window__rule" aria-hidden="true" />
        <div className="window__controls">
          <button
            type="button"
            className="window__control"
            aria-label={`Minimize ${title} window`}
            onClick={() => minimize(id, windowRef.current)}
          >
            <img src={minusIcon} alt="" draggable={false} />
          </button>
          <button
            type="button"
            className="window__control"
            aria-label={`Close ${title} window`}
            onClick={() => close(id)}
          >
            <img src={xIcon} alt="" draggable={false} />
          </button>
        </div>
      </header>
      {children}
    </section>
  )
}
