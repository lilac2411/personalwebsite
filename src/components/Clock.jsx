import { useEffect, useState } from 'react'
import { formatClock } from '../clock'

const MINUTE = 60_000

/** The menu bar clock: the visitor's local time, updated right as each minute changes. */
export default function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer

    const tick = () => {
      setNow(new Date())
      // Wake up just after the next minute starts, so the display is never a minute behind.
      timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50)
    }

    timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50)

    // Background tabs slow timers down, so catch up as soon as the tab is visible again.
    const catchUp = () => {
      if (document.hidden) return
      clearTimeout(timer)
      tick()
    }
    document.addEventListener('visibilitychange', catchUp)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', catchUp)
    }
  }, [])

  return (
    <time className="menubar__clock" dateTime={now.toISOString()}>
      {formatClock(now)}
    </time>
  )
}
