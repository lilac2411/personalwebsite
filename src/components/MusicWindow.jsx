import { useEffect, useRef, useState } from 'react'
import WindowFrame from './WindowFrame'
import musicIcon from '../assets/music-title.svg'
import pauseIcon from '../assets/pause.svg'
import playIcon from '../assets/play.svg'
import skipBack from '../assets/skip-back.svg'
import skipForward from '../assets/skip-forward.svg'
import { TRACKS } from '../data/tracks'
import { useMusic } from '../music/MusicContext'
import { useWindows } from '../windows/WindowsContext'

const SEEK_STEP = 5 // seconds, for the arrow keys on the progress bar
const RESTART_THRESHOLD = 3 // "previous" restarts the song if it is past this point

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

export default function MusicWindow() {
  const { windows } = useWindows()
  const { muted } = useMusic()
  const status = windows.music.status
  const audioRef = useRef(null)
  const barRef = useRef(null)
  const seeking = useRef(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const track = TRACKS[index]
  const hasTracks = TRACKS.length > 0

  // The volume button in the menu bar mutes / unmutes without stopping playback.
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted
  }, [muted, index])

  // Closing the window stops the music; minimizing keeps it playing.
  useEffect(() => {
    if (status === 'closed') audioRef.current?.pause()
  }, [status])

  // When the track changes, keep playing if music was already on.
  const resumeOnLoad = useRef(false)

  const changeTrack = (next) => {
    resumeOnLoad.current = playing
    setTime(0)
    setDuration(0)
    setIndex((next + TRACKS.length) % TRACKS.length)
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }

  const previous = () => {
    const audio = audioRef.current
    if (audio && audio.currentTime > RESTART_THRESHOLD) {
      audio.currentTime = 0
    } else {
      changeTrack(index - 1)
    }
  }

  const seekTo = (seconds) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    audio.currentTime = Math.min(Math.max(seconds, 0), duration)
    setTime(audio.currentTime)
  }

  const seekFromPointer = (event) => {
    const rect = barRef.current.getBoundingClientRect()
    seekTo(((event.clientX - rect.left) / rect.width) * duration)
  }

  const onBarKeyDown = (event) => {
    const keys = {
      ArrowLeft: time - SEEK_STEP,
      ArrowDown: time - SEEK_STEP,
      ArrowRight: time + SEEK_STEP,
      ArrowUp: time + SEEK_STEP,
      Home: 0,
      End: duration,
    }
    if (event.key in keys) {
      event.preventDefault()
      seekTo(keys[event.key])
    }
  }

  const progress = duration ? Math.min(time / duration, 1) : 0

  return (
    <WindowFrame id="music" variant="music" title="Music" icon={musicIcon} className="music">
      <div className="music__body">
        {hasTracks && (
          <audio
            ref={audioRef}
            src={track.src}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => !seeking.current && setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration)
              if (resumeOnLoad.current) {
                resumeOnLoad.current = false
                e.currentTarget.play().catch(() => setPlaying(false))
              }
            }}
            onEnded={() => {
              resumeOnLoad.current = true
              setTime(0)
              setDuration(0)
              setIndex((i) => (i + 1) % TRACKS.length)
            }}
          />
        )}

        <div className="music__player">
          <div className="music__track">
            <p className="music__title">{hasTracks ? track.title : 'No songs yet'}</p>
            <p className="music__artist">{hasTracks ? track.artist : 'coming soon'}</p>
          </div>

          <div className="music__controls">
            <button
              type="button"
              className="music__button"
              onClick={previous}
              disabled={!hasTracks}
              aria-label="Previous song"
            >
              <img src={skipBack} alt="" />
            </button>
            <button
              type="button"
              className="music__button music__button--main"
              onClick={togglePlay}
              disabled={!hasTracks}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              <img src={playing ? pauseIcon : playIcon} alt="" />
            </button>
            <button
              type="button"
              className="music__button"
              onClick={() => changeTrack(index + 1)}
              disabled={!hasTracks}
              aria-label="Next song"
            >
              <img src={skipForward} alt="" />
            </button>
          </div>

          <p className="music__time" aria-hidden="true">
            {formatTime(time)} / {formatTime(duration)}
          </p>
        </div>

        <div
          ref={barRef}
          className="music__progress"
          role="slider"
          tabIndex={hasTracks ? 0 : -1}
          aria-label="Song position"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          aria-disabled={!hasTracks}
          onKeyDown={onBarKeyDown}
          onPointerDown={(event) => {
            if (!duration) return
            seeking.current = true
            event.currentTarget.setPointerCapture(event.pointerId)
            seekFromPointer(event)
          }}
          onPointerMove={(event) => seeking.current && seekFromPointer(event)}
          onPointerUp={() => (seeking.current = false)}
          onPointerCancel={() => (seeking.current = false)}
        >
          <div className="music__progress-fill" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </WindowFrame>
  )
}
