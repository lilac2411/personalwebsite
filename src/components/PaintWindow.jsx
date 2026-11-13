import { useEffect, useRef, useState } from 'react'
import WindowFrame from './WindowFrame'
import arrowLeft from '../assets/arrow-left.svg'
import brushIcon from '../assets/brush.svg'
import eraserIcon from '../assets/eraser.svg'
import paletteIcon from '../assets/palette-title.svg'
import trashIcon from '../assets/trash.svg'

const PAPER = '#fffbf0'
const COLORS = [
  { value: '#6b80e1', name: 'Blue' },
  { value: '#f0cd53', name: 'Yellow' },
  { value: '#c2e9d4', name: 'Mint' },
  { value: '#dce4f1', name: 'Light blue' },
  { value: '#292720', name: 'Black' },
  { value: '#fffbf0', name: 'Cream' },
]
// Drawing resolution: 2x the 232 x 164 canvas in the design, so lines stay sharp.
const CANVAS_WIDTH = 464
const CANVAS_HEIGHT = 328
const BRUSH_WIDTH = 6
const ERASER_WIDTH = 28

export default function PaintWindow() {
  const canvasRef = useRef(null)
  const stroke = useRef(null)
  const [view, setView] = useState('paint')
  const [tool, setTool] = useState('brush')
  const [color, setColor] = useState(COLORS[4].value)
  const [note, setNote] = useState(null)

  const context = () => canvasRef.current.getContext('2d')

  const clear = () => {
    const ctx = context()
    ctx.fillStyle = PAPER
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
  }

  useEffect(clear, [])

  // Hide the "coming soon" note after a moment.
  useEffect(() => {
    if (!note) return undefined
    const timer = setTimeout(() => setNote(null), 2500)
    return () => clearTimeout(timer)
  }, [note])

  /** Pointer position in canvas pixels (works with the scaled desktop too). */
  const toCanvas = (event) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    }
  }

  const startStroke = (event) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = toCanvas(event)
    const ctx = context()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = tool === 'eraser' ? PAPER : color
    ctx.fillStyle = ctx.strokeStyle
    ctx.lineWidth = tool === 'eraser' ? ERASER_WIDTH : BRUSH_WIDTH
    // A dot, so a single tap leaves a mark.
    ctx.beginPath()
    ctx.arc(point.x, point.y, ctx.lineWidth / 2, 0, Math.PI * 2)
    ctx.fill()
    stroke.current = { last: point, mid: point }
  }

  const continueStroke = (event) => {
    if (!stroke.current) return
    const ctx = context()
    // Smooth the line by curving through the midpoints of the pointer samples.
    const events = event.nativeEvent.getCoalescedEvents?.() ?? [event.nativeEvent]
    for (const sample of events) {
      const point = toCanvas(sample)
      const { last, mid } = stroke.current
      const nextMid = { x: (last.x + point.x) / 2, y: (last.y + point.y) / 2 }
      ctx.beginPath()
      ctx.moveTo(mid.x, mid.y)
      ctx.quadraticCurveTo(last.x, last.y, nextMid.x, nextMid.y)
      ctx.stroke()
      stroke.current = { last: point, mid: nextMid }
    }
  }

  const endStroke = () => {
    stroke.current = null
  }

  const tools = [
    { id: 'brush', label: 'Brush', icon: brushIcon },
    { id: 'eraser', label: 'Eraser', icon: eraserIcon },
  ]

  return (
    <WindowFrame
      id="paint"
      variant="paint"
      title={view === 'gallery' ? 'Gallery' : 'Paint'}
      icon={paletteIcon}
      className="paint"
    >
      {/* Both views stay mounted, so the drawing survives a trip to the gallery. */}
      <div className="paint__body" hidden={view !== 'paint'}>
        <div className="paint__tools" role="toolbar" aria-label="Paint tools">
          {tools.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              className="paint__tool"
              aria-label={label}
              aria-pressed={tool === id}
              onClick={() => setTool(id)}
            >
              <img src={icon} alt="" />
            </button>
          ))}
          <button type="button" className="paint__tool" aria-label="Clear the canvas" onClick={clear}>
            <img src={trashIcon} alt="" />
          </button>
        </div>

        <canvas
          ref={canvasRef}
          className={`paint__canvas paint__canvas--${tool}`}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          aria-label="Drawing canvas"
          onPointerDown={startStroke}
          onPointerMove={continueStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />

        <button type="button" className="paint__button paint__save" onClick={() => setNote('Saving is coming soon!')}>
          Save
        </button>

        <div className="paint__palette" role="radiogroup" aria-label="Colour">
          {COLORS.map(({ value, name }) => (
            <button
              key={value}
              type="button"
              role="radio"
              className="paint__swatch"
              style={{ backgroundColor: value }}
              aria-label={name}
              aria-checked={color === value}
              onClick={() => {
                setColor(value)
                setTool('brush')
              }}
            />
          ))}
        </div>

        <div className="paint__footer">
          <button type="button" className="paint__button paint__nav" onClick={() => setView('gallery')}>
            <img src={arrowLeft} alt="" />
            Gallery
          </button>
          <p className="paint__hint" aria-live="polite">
            {note ?? 'Make your mark & visit the gallery to see what others have drawn!'}
          </p>
        </div>
      </div>

      <div className="paint__body paint__body--gallery" hidden={view !== 'gallery'}>
        <div className="paint__gallery">
          <p className="paint__empty">No drawings yet. Yours could be the first!</p>
        </div>
        <button type="button" className="paint__button paint__nav" onClick={() => setView('paint')}>
          <img src={arrowLeft} alt="" />
          Back to painting
        </button>
      </div>
    </WindowFrame>
  )
}
