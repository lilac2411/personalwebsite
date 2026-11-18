import AboutWindow from './components/AboutWindow'
import ContactWindow from './components/ContactWindow'
import DesktopShortcuts from './components/DesktopShortcuts'
import ExperienceWindow from './components/ExperienceWindow'
import MenuBar from './components/MenuBar'
import { MusicProvider } from './music/MusicContext'
import MusicWindow from './components/MusicWindow'
import PaintWindow from './components/PaintWindow'
import ProjectsWindow from './components/ProjectsWindow'
import useStageScale from './useStageScale'
import { WindowsProvider } from './windows/WindowsContext'

export default function App() {
  useStageScale()

  return (
    <WindowsProvider>
      <MusicProvider>
        <main className="desktop">
          <div className="desktop__grid" aria-hidden="true" />

          <div className="stage">
            <AboutWindow />
            <DesktopShortcuts />
            <ExperienceWindow />
            <ContactWindow />
            <ProjectsWindow />
            <MusicWindow />
            <PaintWindow />
          </div>

          <MenuBar />
        </main>
      </MusicProvider>
    </WindowsProvider>
  )
}
