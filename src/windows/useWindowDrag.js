import { useRef } from 'react'
import { DESKTOP_QUERY } from './WindowsContext'

// How much of a window must stay on the stage so it can always be grabbed again.
const KEEP_VISIBLE_X = 100
const KEEP_VISIBLE_Y = 40

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

/**
 * Drag a window by its title bar (desktop layout only). Spread the returned
 * handlers on the title bar. The position is written as the --drag-left /
 * --drag-top CSS variables, which the desktop CSS uses for left / top.
 */
export default function useWindowDrag(windowRef) {
  const drag = useRef(null)

  const onPointerDown = (event) => {
    const windowEl = windowRef.current
    const stage = windowEl?.offsetParent
    if (!windowEl || !stage) return
    if (event.button !== 0 || event.target.closest('button')) return
    if (!window.matchMedia(DESKTOP_QUERY).matches) return

    const scale =
      Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-scale')) || 1

    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      left: windowEl.offsetLeft,
      top: windowEl.offsetTop,
      scale,
      stage,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    windowEl.dataset.dragging = 'true'
    event.preventDefault() // no text selection while dragging
  }

  const onPointerMove = (event) => {
    const state = drag.current
    const windowEl = windowRef.current
    if (!state || !windowEl) return

    // Pointer movement is in screen pixels; the stage may be scaled down.
    const left = state.left + (event.clientX - state.startX) / state.scale
    const top = state.top + (event.clientY - state.startY) / state.scale

    windowEl.style.setProperty(
      '--drag-left',
      `${clamp(left, KEEP_VISIBLE_X - windowEl.offsetWidth, state.stage.clientWidth - KEEP_VISIBLE_X)}px`,
    )
    windowEl.style.setProperty(
      '--drag-top',
      `${clamp(top, 0, state.stage.clientHeight - KEEP_VISIBLE_Y)}px`,
    )
  }

  const endDrag = (event) => {
    if (!drag.current) return
    drag.current = null
    delete windowRef.current?.dataset.dragging
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return { onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag }
}
