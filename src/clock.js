// Always US English, so the clock keeps the design's format ("Sat Nov 7 9:41AM")
// whatever language the visitor's browser uses. The time itself is the visitor's local time.
const formatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

/** "Sat Nov 7 9:41AM" */
export function formatClock(date) {
  const part = Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, value]))
  return `${part.weekday} ${part.month} ${part.day} ${part.hour}:${part.minute}${part.dayPeriod}`
}
