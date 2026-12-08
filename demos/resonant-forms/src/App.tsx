import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'

const chapters = [
  {
    id: '01',
    name: 'Pulse',
    kicker: 'A study in pressure',
    title: ['RESONANT', 'FORMS'],
    note: 'Rhythm becomes mass. Each beat compresses the field, then releases it into orbit.',
  },
  {
    id: '02',
    name: 'Tension',
    kicker: 'A study in resistance',
    title: ['BEND THE', 'SIGNAL'],
    note: 'Opposing frequencies pull the composition apart. Hold the field to increase resistance.',
  },
  {
    id: '03',
    name: 'Release',
    kicker: 'A study in afterimage',
    title: ['LET IT', 'ECHO'],
    note: 'The signal leaves, but its shape remains. A closing loop returns every fragment to silence.',
  },
]

const waveform = Array.from({ length: 34 }, (_, index) => {
  const value = Math.abs(Math.sin(index * 0.73) * Math.cos(index * 0.19))
  return Math.round(12 + value * 74)
})

function Arrow({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 32 16" aria-hidden="true" className={direction === 'left' ? 'flip' : ''}>
      <path d="M1 8h28M22 1l7 7-7 7" />
    </svg>
  )
}

function OrbitalInstrument({
  scene,
  intensity,
  playing,
  onIntensity,
}: {
  scene: number
  intensity: number
  playing: boolean
  onIntensity: (value: number) => void
}) {
  const ringRef = useRef<HTMLDivElement>(null)

  const setFromPointer = (clientX: number, clientY: number) => {
    const bounds = ringRef.current?.getBoundingClientRect()
    if (!bounds) return
    const x = clientX - bounds.left - bounds.width / 2
    const y = clientY - bounds.top - bounds.height / 2
    let degrees = (Math.atan2(y, x) * 180) / Math.PI + 90
    if (degrees < 0) degrees += 360
    onIntensity(Math.round((degrees / 360) * 100))
  }

  return (
    <div
      ref={ringRef}
      className={`instrument scene-${scene} ${playing ? 'is-playing' : ''}`}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setFromPointer(event.clientX, event.clientY)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          setFromPointer(event.clientX, event.clientY)
        }
      }}
      role="slider"
      aria-label="Signal intensity"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={intensity}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') onIntensity(Math.min(100, intensity + 5))
        if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') onIntensity(Math.max(0, intensity - 5))
      }}
    >
      <div className="orbit orbit-a">
        <i />
      </div>
      <div className="orbit orbit-b">
        <i />
      </div>
      <div className="orbit orbit-c" />
      <div className="crosshair crosshair-x" />
      <div className="crosshair crosshair-y" />
      <div className="core">
        <span className="core-number">{String(intensity).padStart(2, '0')}</span>
        <span className="core-label">INTENSITY</span>
      </div>
      <div className="dial-marker" style={{ transform: `rotate(${intensity * 3.6}deg)` }}>
        <span />
      </div>
      <span className="axis-label north">N</span>
      <span className="axis-label east">E</span>
      <span className="axis-label south">S</span>
      <span className="axis-label west">W</span>
    </div>
  )
}

function App() {
  const [intro, setIntro] = useState(true)
  const [scene, setScene] = useState(0)
  const [intensity, setIntensity] = useState(64)
  const [playing, setPlaying] = useState(true)
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const transitionTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 2900)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const move = (event: PointerEvent) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const goTo = useCallback(
    (next: number) => {
      if (next === scene || transitioning) return
      setTransitioning(true)
      window.clearTimeout(transitionTimer.current)
      transitionTimer.current = window.setTimeout(() => {
        setScene((next + chapters.length) % chapters.length)
        setTransitioning(false)
      }, 380)
    },
    [scene, transitioning],
  )

  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') goTo(scene + 1)
      if (event.key === 'ArrowLeft') goTo(scene - 1)
      if (event.key === ' ') {
        event.preventDefault()
        setPlaying((current) => !current)
      }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [goTo, scene])

  const current = chapters[scene]
  const style = {
    '--intensity': intensity / 100,
    '--cursor-x': `${cursor.x}px`,
    '--cursor-y': `${cursor.y}px`,
  } as CSSProperties

  return (
    <main
      className={`experience theme-${scene} ${playing ? 'playing' : 'paused'} ${transitioning ? 'transitioning' : ''}`}
      style={style}
      onPointerOver={(event) => setHovering(Boolean((event.target as HTMLElement).closest('button, [role="slider"]')))}
      onPointerOut={(event) => {
        if (!(event.relatedTarget as HTMLElement | null)?.closest?.('button, [role="slider"]')) setHovering(false)
      }}
    >
      <a className="skip-link" href="#experience-content">Skip introduction</a>
      <div className={`cursor ${hovering ? 'cursor-active' : ''}`} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className={`intro ${intro ? '' : 'intro-complete'}`} aria-hidden={!intro}>
        <div className="intro-rule" />
        <p className="intro-index">RF—001 / AUDIOVISUAL STUDY</p>
        <div className="intro-word">
          <span>RE</span>
          <span>SO</span>
          <span>NANCE</span>
        </div>
        <div className="intro-progress">
          <span />
        </div>
        <p className="intro-status">CALIBRATING SIGNAL</p>
      </div>

      <header className="topbar">
        <button className="brand" onClick={() => goTo(0)} aria-label="Return to first chapter">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>RESONANT<br />FORMS</span>
        </button>
        <div className="top-meta">
          <span>INTERACTIVE STUDY</span>
          <span className="live-dot">LIVE SIGNAL</span>
        </div>
        <button className="sound-toggle" onClick={() => setPlaying((value) => !value)} aria-pressed={playing}>
          <span className="wave-mini" aria-hidden="true">
            {waveform.slice(0, 7).map((height, index) => <i key={index} style={{ height: `${Math.max(4, height / 4)}px` }} />)}
          </span>
          {playing ? 'PAUSE MOTION' : 'PLAY MOTION'}
        </button>
      </header>

      <section className="stage" id="experience-content" aria-live="polite">
        <div className="coordinate coordinate-left">43° 04' 21.2" N</div>
        <div className="coordinate coordinate-right">79° 03' 35.1" W</div>

        <div className="chapter-info">
          <div className="chapter-line"><span>{current.id}</span><i /></div>
          <p>{current.kicker}</p>
        </div>

        <div className="title-wrap">
          <div className="title-row">
            <h1>{current.title[0]}</h1>
            <span className="title-asterisk">✳</span>
          </div>
          <div className="title-row title-row-bottom">
            <span className="edition">VOL.<br />{current.id}</span>
            <h1>{current.title[1]}</h1>
          </div>
        </div>

        <div className="instrument-wrap">
          <OrbitalInstrument scene={scene} intensity={intensity} playing={playing} onIntensity={setIntensity} />
        </div>

        <div className="waveform" aria-hidden="true">
          {waveform.map((height, index) => (
            <i key={index} style={{ '--bar-height': `${height}%`, '--delay': `${index * -0.045}s` } as CSSProperties} />
          ))}
        </div>

        <div className="scene-copy">
          <p>{current.note}</p>
          <span>DRAG ORBIT TO MODULATE</span>
        </div>

        <div className="signal-readout">
          <span>FREQ.</span>
          <strong>{(42.1 + intensity * 0.37).toFixed(1)}</strong>
          <span>HZ</span>
        </div>
      </section>

      <footer className="controls">
        <div className="chapter-nav" aria-label="Chapters">
          {chapters.map((chapter, index) => (
            <button key={chapter.name} className={scene === index ? 'active' : ''} onClick={() => goTo(index)}>
              <span>{chapter.id}</span>
              <i />
              <b>{chapter.name}</b>
            </button>
          ))}
        </div>
        <div className="step-controls">
          <button onClick={() => goTo(scene - 1)} aria-label="Previous chapter"><Arrow direction="left" /></button>
          <span>{scene + 1} / {chapters.length}</span>
          <button onClick={() => goTo(scene + 1)} aria-label="Next chapter"><Arrow /></button>
        </div>
      </footer>
    </main>
  )
}

export default App
