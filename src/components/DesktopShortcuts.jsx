import userRound from '../assets/user-round.svg'
import folderOpen from '../assets/folder-open.svg'
import notebookPen from '../assets/notebook-pen.svg'
import mail from '../assets/mail.svg'
import music from '../assets/music.svg'
import palette from '../assets/palette.svg'
import { useWindows } from '../windows/WindowsContext'

const shortcuts = [
  { label: 'About', icon: userRound, color: 'var(--yellow)', size: 31.569, windowId: 'about' },
  { label: 'Experience', icon: folderOpen, color: 'var(--sand)', size: 32.696, windowId: 'experience' },
  { label: 'Projects', icon: notebookPen, color: 'var(--mint)', size: 32.696, windowId: 'projects' },
  { label: 'Contact', icon: mail, color: 'var(--blue)', size: 32.696, windowId: 'contact' },
  {
    label: 'Music',
    icon: music,
    color: 'var(--cream)',
    size: 41,
    iconClass: 'shortcut__icon--music',
    windowId: 'music',
  },
  { label: 'Paint', icon: palette, color: 'var(--cream)', size: 33, windowId: 'paint' },
]

export default function DesktopShortcuts() {
  const { activate } = useWindows()

  return (
    <ul className="shortcuts">
      {shortcuts.map(({ label, icon, color, size, iconClass = '', windowId }) => (
        <li key={label}>
          <button type="button" className="shortcut" onClick={() => activate(windowId)}>
            <div className="shortcut__artwork" style={{ backgroundColor: color }}>
              <span className="shortcut__icon-box" style={{ width: size, height: size }}>
                <img className={`shortcut__icon ${iconClass}`} src={icon} alt="" />
              </span>
            </div>
            <span className="shortcut__label">{label}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
