import asterisk from '../assets/asterisk.svg'
import volume from '../assets/volume.svg'
import volumeMuted from '../assets/volume-muted.svg'
import { useMusic } from '../music/MusicContext'
import { WINDOWS, useWindows } from '../windows/WindowsContext'

const BAR_LINKS = WINDOWS.filter((w) => w.inBar)
const LINK_ORDER = ['about', 'experience', 'projects', 'contact']
BAR_LINKS.sort((a, b) => LINK_ORDER.indexOf(a.id) - LINK_ORDER.indexOf(b.id))

export default function MenuBar() {
  const { windows, activate } = useWindows()
  const { muted, toggleMuted } = useMusic()

  // Oldest first, so a newly minimized window is always added at the end.
  const minimized = WINDOWS.filter(({ id }) => windows[id].status === 'minimized').sort(
    (a, b) => windows[a.id].minimizedAt - windows[b.id].minimizedAt,
  )

  return (
    <nav className="menubar" aria-label="Main">
      <img className="menubar__logo" src={asterisk} alt="" />
      <span className="menubar__brand">PORTFOLIO</span>

      {/* Phones: no room for links, so every minimized window shows up here. */}
      <div className="menubar__tray" data-dock-tray data-dot-offset="3">
        {minimized.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="menubar__tray-item"
            aria-label={`Restore ${label} window`}
            onClick={() => activate(id)}
          >
            <span className="menubar__dot" data-dock-dot={id} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {BAR_LINKS.map(({ id, label }) => {
        const isMinimized = windows[id].status === 'minimized'
        return (
          <button
            key={id}
            type="button"
            className="menubar__link"
            aria-label={isMinimized ? `Restore ${label} window` : `Open ${label} window`}
            onClick={() => activate(id)}
          >
            <span
              className={`menubar__dot${isMinimized ? ' is-on' : ''}`}
              data-dock-dot={id}
              aria-hidden="true"
            />
            {label}
          </button>
        )
      })}

      {/* Desktop: windows without a permanent link (Music, Paint) appear while minimized. */}
      <div className="menubar__tray menubar__tray--extra" data-dock-tray data-dot-offset="-9">
        {minimized
          .filter(({ inBar }) => !inBar)
          .map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="menubar__link menubar__link--temp"
              aria-label={`Restore ${label} window`}
              onClick={() => activate(id)}
            >
              <span className="menubar__dot is-on menubar__dot--enter" data-dock-dot={id} aria-hidden="true" />
              {label}
            </button>
          ))}
      </div>

      <div className="menubar__status">
        <button
          type="button"
          className="menubar__volume"
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          aria-pressed={muted}
          onClick={toggleMuted}
        >
          <img src={muted ? volumeMuted : volume} alt="" />
        </button>
        <span className="menubar__clock">Sat Nov 7 9:41AM</span>
      </div>
    </nav>
  )
}
