import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const MusicContext = createContext(null)

/**
 * Sound settings shared by the Music window and the volume button in the menu
 * bar. Starts unmuted. Nothing plays until the visitor presses play.
 */
export function MusicProvider({ children }) {
  const [muted, setMuted] = useState(false)
  const toggleMuted = useCallback(() => setMuted((current) => !current), [])
  const value = useMemo(() => ({ muted, toggleMuted }), [muted, toggleMuted])

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMusic() {
  const context = useContext(MusicContext)
  if (!context) throw new Error('useMusic must be used inside <MusicProvider>')
  return context
}
