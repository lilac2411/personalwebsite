import { useEffect } from 'react'

const DESKTOP_MIN_WIDTH = 1152
const STAGE_WIDTH = 1440
// Height the desktop layout needs above the menu bar: the Music window ends at
// 916px, plus its shadow and a little breathing room.
const STAGE_MIN_HEIGHT = 936
const MENUBAR_HEIGHT = 44

// The window group in the Figma frame: About starts at x 248, Contact ends at
// x 1396, and the shortcut column's icons end at x 122.
const GROUP_LEFT = 248
const GROUP_RIGHT = 1396
const SHORTCUTS_RIGHT = 122

/**
 * On desktop the page is a 1440px-wide canvas. When the window is smaller than
 * that (narrower or shorter), shrink the canvas so everything still fits.
 * The factor is exposed to CSS as --stage-scale.
 *
 * On screens wider than the design the shortcuts stay at the left edge, and the
 * windows are moved right by --stage-shift so the empty space between the
 * shortcuts and the windows equals the empty space right of the windows.
 */
export default function useStageScale() {
  useEffect(() => {
    const root = document.documentElement

    const update = () => {
      const { innerWidth, innerHeight } = window
      const scale =
        innerWidth >= DESKTOP_MIN_WIDTH
          ? Math.min(1, innerWidth / STAGE_WIDTH, (innerHeight - MENUBAR_HEIGHT) / STAGE_MIN_HEIGHT)
          : 1
      // Screen width in stage units (equals 1440 when the width limits the scale).
      const stageWidth = innerWidth / scale
      const gapLeft = GROUP_LEFT - SHORTCUTS_RIGHT
      const shift = Math.max(0, (stageWidth - GROUP_RIGHT - gapLeft) / 2)

      root.style.setProperty('--stage-scale', scale.toFixed(4))
      root.style.setProperty('--stage-width', `${stageWidth.toFixed(2)}px`)
      root.style.setProperty('--stage-shift', `${shift.toFixed(2)}px`)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
}
