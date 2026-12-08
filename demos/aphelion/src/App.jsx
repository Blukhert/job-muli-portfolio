import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

/**
 * ============================================================================
 * APHELION // 00 — AN INTERACTIVE STUDY IN ORBITAL MECHANICS & KINETIC TYPOGRAPHY
 * ============================================================================
 * Creative Direction: Swiss Modernist Print × Optical Telemetry Instrument
 * Inspired by: DIA Studio, Pentagram, ManvsMachine, Active Theory
 *
 * Color System:
 *   #F2EFE9 — Warm Cotton Archival Paper (Primary Surface)
 *   #111110 — Carbon Ink (Primary Typography & 1px Hairline Rules)
 *   #6E6D68 — Graphite Slate (Annotations, Coordinates, Axis Ticks)
 *   #E63926 — International Vermilion (Active Vectors, Aphelion Markers, Reticle)
 *   #0E0E0D — Darkroom Chamber (Act III Slit-Scan Surface)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. MATHEMATICAL & MOTION ENGINE UTILITIES
// ----------------------------------------------------------------------------

/**
 * Exact Newton-Raphson & bisection Cubic-Bezier solver (identical to browser CSS timing).
 * Given control points (x1, y1, x2, y2) and normalized progress t in [0, 1],
 * returns the eased output y(t) and its instantaneous derivative dy/dt.
 */
function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3.0 * x1;
  const bx = 3.0 * (x2 - x1) - cx;
  const ax = 1.0 - cx - bx;

  const cy = 3.0 * y1;
  const by = 3.0 * (y2 - y1) - cy;
  const ay = 1.0 - cy - by;

  const sampleCurveX = (u) => ((ax * u + bx) * u + cx) * u;
  const sampleCurveY = (u) => ((ay * u + by) * u + cy) * u;
  const sampleCurveDerivativeX = (u) => (3.0 * ax * u + 2.0 * bx) * u + cx;
  const sampleCurveDerivativeY = (u) => (3.0 * ay * u + 2.0 * by) * u + cy;

  const solveCurveX = (x) => {
    let t2 = x;
    // Newton-Raphson iterations
    for (let i = 0; i < 8; i++) {
      const x2Est = sampleCurveX(t2) - x;
      if (Math.abs(x2Est) < 1e-6) return t2;
      const d2 = sampleCurveDerivativeX(t2);
      if (Math.abs(d2) < 1e-6) break;
      t2 -= x2Est / d2;
    }
    // Fallback bisection
    let t0 = 0.0;
    let t1 = 1.0;
    t2 = x;
    while (t0 < t1) {
      const x2Est = sampleCurveX(t2);
      if (Math.abs(x2Est - x) < 1e-6) return t2;
      if (x > x2Est) t0 = t2;
      else t1 = t2;
      t2 = (t1 - t0) * 0.5 + t0;
    }
    return t2;
  };

  return (x) => {
    if (x <= 0) return { y: 0, velocity: sampleCurveDerivativeY(0) / Math.max(0.05, sampleCurveDerivativeX(0)) };
    if (x >= 1) return { y: 1, velocity: 0 };
    const u = solveCurveX(x);
    const y = sampleCurveY(u);
    const dx = Math.max(0.05, sampleCurveDerivativeX(u));
    const dy = sampleCurveDerivativeY(u);
    return { y, velocity: dy / dx };
  };
}

/**
 * Generates closed SVG paths with identical vertex counts (N = 96) for seamless
 * mathematical topology morphing without topological artifacts.
 */
function generateMorphVertices(shapeType, count = 96, radius = 64) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    let x = 0;
    let y = 0;

    if (shapeType === 'circle') {
      x = Math.cos(theta) * radius;
      y = Math.sin(theta) * radius;
    } else if (shapeType === 'astroid') {
      // 4-point hypocycloid astroid: x = R cos^3(t), y = R sin^3(t)
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      x = Math.sign(c) * Math.pow(Math.abs(c), 2.4) * (radius * 1.15);
      y = Math.sign(s) * Math.pow(Math.abs(s), 2.4) * (radius * 1.15);
    } else if (shapeType === 'superellipse') {
      // Piet Hein squircle / superellipse (n = 4.5)
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      const exp = 2 / 4.8;
      x = Math.sign(c) * Math.pow(Math.abs(c), exp) * (radius * 0.92);
      y = Math.sign(s) * Math.pow(Math.abs(s), exp) * (radius * 0.92);
    } else if (shapeType === 'star') {
      // 8-point precision meridian star
      const rMod = radius * (0.76 + 0.34 * Math.cos(8 * theta));
      x = Math.cos(theta) * rMod;
      y = Math.sin(theta) * rMod;
    }
    pts.push({ x, y });
  }
  return pts;
}

function verticesToPath(pts) {
  if (!pts.length) return '';
  return (
    pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ') + ' Z'
  );
}

const BEZIER_PRESETS = [
  { id: 'expo', label: 'EXPO OUT', coords: [0.19, 1.0, 0.22, 1.0], note: 'Architectural deceleration' },
  { id: 'back', label: 'ANTICIPATION BACK', coords: [0.34, 1.56, 0.64, 1.0], note: 'Elastic overshoot & settle' },
  { id: 'quint', label: 'QUINTIC IN-OUT', coords: [0.83, 0.0, 0.17, 1.0], note: 'Symmetrical kinetic tension' },
  { id: 'snap', label: 'CRISP SNAP', coords: [0.16, 1.0, 0.3, 1.0], note: 'Optical shutter impulse' },
];

const CHAPTERS = [
  { id: 'act-01', num: '01', label: 'CALIBRATION' },
  { id: 'act-02', num: '02', label: 'ORBITAL TYPE' },
  { id: 'act-03', num: '03', label: 'SLIT-SCAN' },
  { id: 'act-04', num: '04', label: 'BEZIER LAB' },
  { id: 'act-05', num: '05', label: 'EQUILIBRIUM' },
];

// ----------------------------------------------------------------------------
// 2. CUSTOM CRITICALLY-DAMPED MAGNETIC RETICLE (DESKTOP POINTER)
// ----------------------------------------------------------------------------

function CustomReticle({ label, reducedMotion }) {
  const reticleRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const stateRef = useRef({
    targetX: -200,
    targetY: -200,
    x: -200,
    y: -200,
    vx: 0,
    vy: 0,
    visible: false,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || reducedMotion) return;

    const handleMove = (e) => {
      stateRef.current.targetX = e.clientX;
      stateRef.current.targetY = e.clientY;
      if (!stateRef.current.visible) {
        stateRef.current.x = e.clientX;
        stateRef.current.y = e.clientY;
        stateRef.current.visible = true;
      }
    };

    const handleLeave = () => {
      stateRef.current.visible = false;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    let rafId;
    const stiffness = 0.24;
    const damping = 0.72;

    const tick = () => {
      const s = stateRef.current;
      const ax = (s.targetX - s.x) * stiffness;
      const ay = (s.targetY - s.y) * stiffness;
      s.vx = (s.vx + ax) * damping;
      s.vy = (s.vy + ay) * damping;
      s.x += s.vx;
      s.y += s.vy;

      const speed = Math.hypot(s.vx, s.vy);
      const scale = Math.min(2.1, 1 + speed * 0.032);

      if (reticleRef.current) {
        reticleRef.current.style.opacity = s.visible ? '1' : '0';
        reticleRef.current.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(16px, 14px)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block opacity-0 transition-opacity duration-200"
      style={{ willChange: 'transform' }}
    >
      {/* Dynamic Velocity Ring */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 w-9 h-9 rounded-full border border-[#E63926]/80"
        style={{ transform: 'translate(-50%, -50%) scale(1)' }}
      />
      {/* Precision Optical Crosshair */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 overflow-visible"
      >
        <line x1="12" y1="2" x2="12" y2="8" stroke="#E63926" strokeWidth="1.25" />
        <line x1="12" y1="16" x2="12" y2="22" stroke="#E63926" strokeWidth="1.25" />
        <line x1="2" y1="12" x2="8" y2="12" stroke="#E63926" strokeWidth="1.25" />
        <line x1="16" y1="12" x2="22" y2="12" stroke="#E63926" strokeWidth="1.25" />
        <circle cx="12" cy="12" r="1.75" fill="#E63926" />
      </svg>
      {/* Contextual Telemetry Micro-Label */}
      <div
        ref={labelRef}
        className="font-mono text-[10px] tracking-[0.14em] uppercase px-1.5 py-0.5 bg-[#111110] text-[#F2EFE9] whitespace-nowrap border border-[#6E6D68]/40"
      >
        {label}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 3. TOP PERSISTENT TELEMETRY HUD
// ----------------------------------------------------------------------------

function TelemetryHUD({
  activeAct,
  fps,
  reducedMotion,
  onToggleMotion,
  onReplayIntro,
  onSetCursorLabel,
}) {
  const scrollToAct = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#111110] bg-[#F2EFE9]/95 backdrop-blur-none"
      onMouseEnter={() => onSetCursorLabel('[NAVIGATE]')}
      onMouseLeave={() => onSetCursorLabel('[EXPLORE]')}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 h-12 flex items-center justify-between gap-2 text-xs font-mono">
        {/* Left: Emblem & Active Act Indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollToAct('act-01')}
            className="flex items-center gap-2 font-medium tracking-[0.12em] text-[#111110] hover:text-[#E63926] transition-colors cursor-pointer"
          >
            <span className="inline-block w-2 h-2 bg-[#E63926]" />
            <span>APHELION // 00</span>
          </button>
          <span className="hidden sm:inline text-[#6E6D68]">|</span>
          <span className="hidden sm:inline text-[#6E6D68] tabular-nums tracking-wider">
            ACT 0{activeAct} / 05
          </span>
        </div>

        {/* Center: Chapter Navigation Pills */}
        <nav aria-label="Exhibition Chapters" className="hidden lg:flex items-center gap-1">
          {CHAPTERS.map((chap, idx) => {
            const isActive = activeAct === idx + 1;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => scrollToAct(chap.id)}
                className={`px-2.5 py-1 text-[11px] tracking-[0.08em] transition-colors border cursor-pointer ${
                  isActive
                    ? 'bg-[#111110] text-[#F2EFE9] border-[#111110]'
                    : 'bg-transparent text-[#111110] border-transparent hover:border-[#111110]'
                }`}
              >
                <span className={isActive ? 'text-[#E63926] mr-1.5' : 'text-[#6E6D68] mr-1.5'}>
                  {chap.num}
                </span>
                {chap.label}
              </button>
            );
          })}
        </nav>

        {/* Right: FPS Telemetry, Replay Intro, Motion Accessibility Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="hidden md:flex items-center gap-1.5 px-2 py-0.5 border border-[#111110]/25 text-[11px] tabular-nums"
            title="Real-time frame rate monitor"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E63926]" />
            <span className="text-[#111110]">{fps} FPS</span>
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden sm:block px-2.5 py-1 border border-[#111110] text-[#111110] hover:bg-[#E63926] hover:border-[#E63926] hover:text-[#F2EFE9] transition-colors text-[11px] tracking-[0.08em] uppercase cursor-pointer"
          >
            REPLAY INTRO
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            className={`px-2.5 py-1 border text-[11px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
              reducedMotion
                ? 'bg-[#E63926] border-[#E63926] text-[#F2EFE9]'
                : 'border-[#111110] text-[#111110] hover:bg-[#111110] hover:text-[#F2EFE9]'
            }`}
          >
            <span className="hidden sm:inline">MOTION: </span>{reducedMotion ? 'REDUCED' : 'FULL'}
          </button>
        </div>
      </div>
      <nav
        aria-label="Mobile exhibition chapters"
        className="lg:hidden h-8 border-t border-[#111110]/20 grid grid-cols-5 bg-[#F2EFE9]"
      >
        {CHAPTERS.map((chap, idx) => {
          const isActive = activeAct === idx + 1;
          return (
            <button
              key={chap.id}
              type="button"
              aria-label={`Go to act ${chap.num}: ${chap.label}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => scrollToAct(chap.id)}
              className={`font-mono text-[10px] border-r last:border-r-0 border-[#111110]/20 ${
                isActive ? 'bg-[#111110] text-[#F2EFE9]' : 'text-[#6E6D68]'
              }`}
            >
              <span className={isActive ? 'text-[#E63926]' : ''}>{chap.num}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}

// ----------------------------------------------------------------------------
// 4. ACT I — OPENING SEQUENCE ("THE CALIBRATION")
// ----------------------------------------------------------------------------

function ActOneCalibration({ replayKey, reducedMotion, onSetCursorLabel }) {
  const [stage, setStage] = useState(0);
  const [timecode, setTimecode] = useState('00:00:00:00');
  const [vernierAngle, setVernierAngle] = useState(0);

  // Staggered choreographic sequence triggered on mount & REPLAY INTRO
  useEffect(() => {
    if (reducedMotion) {
      setStage(4);
      setTimecode('00:04:18:24');
      return;
    }

    setStage(0);
    const t1 = setTimeout(() => setStage(1), 60);   // Draw structural hairlines
    const t2 = setTimeout(() => setStage(2), 340);  // Reveal monumental headline
    const t3 = setTimeout(() => setStage(3), 680);  // Reveal editorial subtitle & orbital SVG
    const t4 = setTimeout(() => setStage(4), 1050); // Lock calibration telemetry

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [replayKey, reducedMotion]);

  // Live optical timecode & vernier rotation
  useEffect(() => {
    if (reducedMotion) return;
    let rafId;
    const start = performance.now();

    const loop = (now) => {
      const elapsed = now - start;
      const totalFrames = Math.floor((elapsed / 1000) * 60);
      const ff = String(totalFrames % 60).padStart(2, '0');
      const ss = String(Math.floor(totalFrames / 60) % 60).padStart(2, '0');
      const mm = String(Math.floor(totalFrames / 3600) % 60).padStart(2, '0');
      setTimecode(`00:${mm}:${ss}:${ff}`);
      setVernierAngle((elapsed * 0.012) % 360);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [replayKey, reducedMotion]);

  const expoEase = 'cubic-bezier(0.19, 1, 0.22, 1)';

  return (
    <section
      id="act-01"
      className="relative min-h-screen pt-12 flex flex-col justify-between bg-[#F2EFE9] text-[#111110] border-b border-[#111110] overflow-hidden"
      onMouseEnter={() => onSetCursorLabel('[CALIBRATE]')}
    >
      {/* Top Technical Coordinate Strip */}
      <div className="relative border-b border-[#111110]/20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#6E6D68] tracking-[0.1em]">
          <span>FIG 01.A — KEPLERIAN POTENTIAL FIELD</span>
          <span className="text-[#111110] tabular-nums">TC // {timecode}</span>
          <span>LAT 01°17&apos;S / LON 36°49&apos;E — OPTICS: 60HZ</span>
        </div>
        {/* Animated center-outward 1px hairline */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#111110] origin-center"
          style={{
            transform: stage >= 1 ? 'scaleX(1)' : 'scaleX(0)',
            transition: reducedMotion ? 'none' : `transform 900ms ${expoEase}`,
          }}
        />
      </div>

      {/* Main Asymmetric Swiss 12-Column Grid */}
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center flex-1 relative">
        {/* Center Vertical Hairline Divider on Desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 bottom-0 left-[58.3333%] w-[1px] bg-[#111110] origin-top"
          style={{
            transform: stage >= 1 ? 'scaleY(1)' : 'scaleY(0)',
            transition: reducedMotion ? 'none' : `transform 1050ms ${expoEase}`,
          }}
        />

        {/* Left Column (7 cols): Monumental Kinetic Typography */}
        <div className="lg:col-span-7 lg:pr-12 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6 font-mono text-xs tracking-[0.14em] uppercase">
            <span className="px-2 py-0.5 bg-[#E63926] text-[#F2EFE9] font-medium">ACT 01</span>
            <span className="text-[#6E6D68]">OPENING SEQUENCE // THE CALIBRATION</span>
          </div>

          {/* Masked Line Reveal 1: APHELION */}
          <div className="overflow-hidden py-1">
            <h1
              className="font-syne font-extrabold text-[clamp(3.3rem,8.8vw,8.4rem)] leading-[0.88] tracking-[-0.04em] uppercase text-[#111110]"
              style={{
                transform:
                  stage >= 2
                    ? 'translate3d(0, 0%, 0) skewY(0deg)'
                    : 'translate3d(0, 110%, 0) skewY(4deg)',
                transition: reducedMotion ? 'none' : `transform 950ms ${expoEase}`,
              }}
            >
              APHELION
            </h1>
          </div>

          {/* Masked Line Reveal 2: INDEX // 00 */}
          <div className="overflow-hidden py-1 mb-8">
            <div
              className="font-syne font-bold text-[clamp(2rem,5vw,4.8rem)] leading-[0.94] tracking-[-0.04em] uppercase flex items-center gap-4"
              style={{
                transform:
                  stage >= 2
                    ? 'translate3d(0, 0%, 0) skewY(0deg)'
                    : 'translate3d(0, 115%, 0) skewY(3deg)',
                transition: reducedMotion ? 'none' : `transform 1050ms ${expoEase} 90ms`,
              }}
            >
              <span className="text-[#E63926]">// 00</span>
              <span className="text-[#111110]">ORBITAL STUDY</span>
            </div>
          </div>

          {/* Editorial Statement in Instrument Serif Italic */}
          <div className="overflow-hidden max-w-2xl border-l-2 border-[#E63926] pl-5 py-1">
            <p
              className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.22] text-[#111110]"
              style={{
                opacity: stage >= 3 ? 1 : 0,
                transform: stage >= 3 ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
                transition: reducedMotion
                  ? 'none'
                  : `opacity 800ms ${expoEase}, transform 850ms ${expoEase}`,
              }}
            >
              &ldquo;Where velocity approaches zero, potential reaches its peak.&rdquo;
            </p>
          </div>

          {/* Analytical Footnote */}
          <div
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#111110]/25 font-mono text-xs"
            style={{
              opacity: stage >= 4 ? 1 : 0,
              transition: reducedMotion ? 'none' : `opacity 700ms ${expoEase}`,
            }}
          >
            <div>
              <span className="block text-[10px] text-[#6E6D68] mb-1">DISCIPLINE</span>
              <span className="text-[#111110]">KINETIC TYPOGRAPHY</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68] mb-1">PHYSICAL LAW</span>
              <span className="text-[#111110]">KEPLER II // AREA VELOCITY</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-[10px] text-[#6E6D68] mb-1">EXHIBITION INDEX</span>
              <span className="text-[#E63926]">FIVE-ACT TELEMETRY</span>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Precision Optical Calibration Diagram */}
        <div className="lg:col-span-5 lg:pl-12 flex flex-col items-center justify-center">
          <div className="w-full max-w-[440px] aspect-square relative border border-[#111110] p-4 bg-[#F2EFE9]">
            {/* Corner Calibration Crosshairs */}
            <span className="absolute top-2 left-2 font-mono text-[10px] text-[#6E6D68]">+00</span>
            <span className="absolute top-2 right-2 font-mono text-[10px] text-[#6E6D68]">90°</span>
            <span className="absolute bottom-2 left-2 font-mono text-[10px] text-[#6E6D68]">270°</span>
            <span className="absolute bottom-2 right-2 font-mono text-[10px] text-[#E63926]">180°</span>

            <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
              {/* Outer Vernier Degree Ring */}
              <g transform={`rotate(${vernierAngle.toFixed(2)} 200 200)`}>
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="#111110"
                  strokeWidth="0.75"
                  strokeDasharray="2 6"
                />
                {Array.from({ length: 36 }).map((_, idx) => {
                  const deg = idx * 10;
                  const rad = (deg * Math.PI) / 180;
                  const r1 = idx % 3 === 0 ? 162 : 167;
                  const r2 = 174;
                  return (
                    <line
                      key={deg}
                      x1={200 + Math.cos(rad) * r1}
                      y1={200 + Math.sin(rad) * r1}
                      x2={200 + Math.cos(rad) * r2}
                      y2={200 + Math.sin(rad) * r2}
                      stroke={idx === 0 ? '#E63926' : '#111110'}
                      strokeWidth={idx % 3 === 0 ? '1.2' : '0.6'}
                    />
                  );
                })}
              </g>

              {/* Orthogonal Axis Lines */}
              <line x1="20" y1="200" x2="380" y2="200" stroke="#6E6D68" strokeWidth="0.6" strokeDasharray="3 3" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="#6E6D68" strokeWidth="0.6" strokeDasharray="3 3" />

              {/* Eccentric Keplerian Ellipse with Animated Stroke-Dashoffset */}
              <g transform="rotate(-24 200 200)">
                <ellipse
                  cx="200"
                  cy="200"
                  rx="145"
                  ry="88"
                  fill="none"
                  stroke="#111110"
                  strokeWidth="1.5"
                  strokeDasharray="760"
                  strokeDashoffset={stage >= 2 ? 0 : 760}
                  style={{
                    transition: reducedMotion ? 'none' : `stroke-dashoffset 1300ms ${expoEase} 250ms`,
                  }}
                />
                {/* Major Axis Line */}
                <line x1="55" y1="200" x2="345" y2="200" stroke="#E63926" strokeWidth="0.9" />

                {/* Focal Barycenter (Perihelion Focus) */}
                <circle cx="112" cy="200" r="5" fill="#111110" />
                <circle cx="112" cy="200" r="11" fill="none" stroke="#111110" strokeWidth="0.8" />
                <text x="92" y="224" fill="#111110" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  F1 // MASS
                </text>

                {/* Aphelion Apex Marker (Farthest Point, Lowest Velocity, Max Tension) */}
                <circle
                  cx="345"
                  cy="200"
                  r="6"
                  fill="#E63926"
                  style={{
                    transform: stage >= 3 ? 'scale(1)' : 'scale(0)',
                    transformOrigin: '345px 200px',
                    transition: reducedMotion ? 'none' : `transform 600ms ${expoEase} 600ms`,
                  }}
                />
                <circle cx="345" cy="200" r="13" fill="none" stroke="#E63926" strokeWidth="1" />
                <text x="275" y="182" fill="#E63926" fontSize="9.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">
                  APHELION (V→0)
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="border-t border-[#111110] px-4 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] bg-[#F2EFE9]">
        <span className="text-[#6E6D68]">SCROLL TO ENGAGE GRAVITATIONAL FIELD</span>
        <a
          href="#act-02"
          className="text-[#111110] hover:text-[#E63926] transition-colors tracking-[0.1em]"
        >
          ACT 02 // ORBITAL TYPE ↓
        </a>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// 5. ACT II — MAIN EXPERIENCE ("ORBITAL TENSION & KINETIC TYPOGRAPHY")
// ----------------------------------------------------------------------------

function ActTwoOrbitalEngine({ reducedMotion, onSetCursorLabel }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const tensionWordRef = useRef(null);
  const suspensionWordRef = useRef(null);
  const releaseWordRef = useRef(null);

  // Physics controls state
  const [eccentricity, setEccentricity] = useState(0.68);
  const [gravityPull, setGravityPull] = useState(1.15);
  const [damping, setDamping] = useState(0.9985);
  const [telemetry, setTelemetry] = useState({
    r: 184,
    v: 2.41,
    force: 0.62,
    phase: 'ASCENDING',
    dragging: false,
  });

  // Mutable physics state stored in ref for deterministic 60FPS simulation
  const simRef = useRef({
    x: 190,
    y: -40,
    vx: 0.45,
    vy: 2.35,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    trail: [],
    lastUiSync: 0,
  });

  // Apply orbital preset impulses
  const applyPreset = useCallback((type) => {
    const s = simRef.current;
    s.trail = [];
    if (type === 'aphelion') {
      // High aphelion release: far distance, near-zero tangential velocity -> maximum tension
      setEccentricity(0.84);
      setGravityPull(1.25);
      setDamping(0.999);
      s.x = 240;
      s.y = -20;
      s.vx = 0.05;
      s.vy = 1.15;
    } else if (type === 'perihelion') {
      // Close perihelion slingshot: high speed sweep
      setEccentricity(0.75);
      setGravityPull(1.35);
      setDamping(0.9985);
      s.x = -75;
      s.y = 10;
      s.vx = 0.2;
      s.vy = -5.6;
    } else if (type === 'circular') {
      // Balanced circular harmonic lock
      setEccentricity(0.05);
      setGravityPull(1.1);
      setDamping(1.0);
      const r0 = 155;
      const vCircular = Math.sqrt((1.1 * 950) / r0);
      s.x = r0;
      s.y = 0;
      s.vx = 0;
      s.vy = vCircular;
    }
  }, []);

  // Main Canvas + Coupled Kinetic Typography Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const step = (now) => {
      const s = simRef.current;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxRadius = Math.min(width, height) * 0.42;

      // Gravitational physics integration (sub-stepped for orbital stability)
      if (!s.dragging && !reducedMotion) {
        const subSteps = 3;
        const dt = 0.34;
        const mu = gravityPull * 980;

        for (let i = 0; i < subSteps; i++) {
          const rSq = s.x * s.x + s.y * s.y;
          const r = Math.max(38, Math.sqrt(rSq));
          // Central inverse-square attraction + subtle eccentricity harmonic modulation
          const accelMag = -mu / (r * r);
          const ax = accelMag * (s.x / r);
          const ay = accelMag * (s.y / r);

          s.vx = (s.vx + ax * dt) * Math.pow(damping, dt);
          s.vy = (s.vy + ay * dt) * Math.pow(damping, dt);
          s.x += s.vx * dt;
          s.y += s.vy * dt;

          // Soft containment boundary so user never loses the mass off-screen
          const dist = Math.hypot(s.x, s.y);
          if (dist > maxRadius) {
            const nx = s.x / dist;
            const ny = s.y / dist;
            s.x = nx * maxRadius;
            s.y = ny * maxRadius;
            // Reflect radial velocity inward
            const vr = s.vx * nx + s.vy * ny;
            if (vr > 0) {
              s.vx -= 1.65 * vr * nx;
              s.vy -= 1.65 * vr * ny;
            }
          }
        }
      }

      // Record orbital trajectory trail
      if (!reducedMotion) {
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 90) s.trail.shift();
      }

      const dist = Math.hypot(s.x, s.y);
      const speed = Math.hypot(s.vx, s.vy);
      const normalizedDist = Math.min(1, dist / Math.max(120, maxRadius));
      const normalizedSpeed = Math.min(1, speed / 6.5);
      const tensionNorm = Math.min(1, normalizedDist * (0.65 + eccentricity * 0.45));

      // Couple Kinetic Typography directly to instantaneous orbital physics (60FPS DOM transforms)
      if (tensionWordRef.current && suspensionWordRef.current && releaseWordRef.current) {
        // Near Aphelion (high dist, low speed): TENSION compresses tracking & tightens scale
        const tensionTracking = (-0.05 + (1 - tensionNorm) * 0.06).toFixed(4);
        const tensionScaleX = (0.88 + (1 - tensionNorm) * 0.16).toFixed(3);
        tensionWordRef.current.style.letterSpacing = `${tensionTracking}em`;
        tensionWordRef.current.style.transform = `scaleX(${tensionScaleX}) translate3d(${(-s.x * 0.04).toFixed(1)}px, 0, 0)`;

        // SUSPENSION floats inversely to radial velocity
        const radialVel = (s.x * s.vx + s.y * s.vy) / Math.max(1, dist);
        const skewDeg = Math.max(-14, Math.min(14, radialVel * 2.6)).toFixed(2);
        suspensionWordRef.current.style.transform = `skewX(${skewDeg}deg) translate3d(${(s.x * 0.06).toFixed(1)}px, 0, 0)`;

        // Near Perihelion (high speed): RELEASE expands tracking and stretches horizontally
        const releaseTracking = (-0.04 + normalizedSpeed * 0.16).toFixed(4);
        const releaseScaleX = (0.95 + normalizedSpeed * 0.22).toFixed(3);
        releaseWordRef.current.style.letterSpacing = `${releaseTracking}em`;
        releaseWordRef.current.style.transform = `scaleX(${releaseScaleX}) translate3d(${(-s.x * 0.05).toFixed(1)}px, 0, 0)`;
      }

      // Clear & Render High-DPI Optical Telemetry Canvas
      ctx.clearRect(0, 0, width, height);

      // 1. Concentric Reference Range Rings
      ctx.save();
      ctx.strokeStyle = 'rgba(17, 17, 16, 0.12)';
      ctx.lineWidth = 1;
      [0.33, 0.66, 1.0].forEach((ratio) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxRadius * ratio, 0, Math.PI * 2);
        ctx.stroke();
      });

      // 2. Central Barycenter Crosshair & Gravitational Well
      ctx.strokeStyle = '#111110';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy);
      ctx.lineTo(cx + 24, cy);
      ctx.moveTo(cx, cy - 24);
      ctx.lineTo(cx, cy + 24);
      ctx.stroke();

      ctx.fillStyle = '#111110';
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#111110';
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + gravityPull * 4, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Orbital Path Trail (Tapered Graphite Hairline)
      if (s.trail.length > 2) {
        for (let i = 1; i < s.trail.length; i++) {
          const alpha = (i / s.trail.length) * 0.55;
          ctx.strokeStyle = `rgba(17, 17, 16, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx + s.trail[i - 1].x, cy + s.trail[i - 1].y);
          ctx.lineTo(cx + s.trail[i].x, cy + s.trail[i].y);
          ctx.stroke();
        }
      }

      // 4. Radial Tension Vector Line (Barycenter -> Orb)
      const orbX = cx + s.x;
      const orbY = cy + s.y;
      ctx.strokeStyle = '#E63926';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(orbX, orbY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 5. Velocity Tangent Vector Arrow
      const vScale = 14;
      const tipX = orbX + s.vx * vScale;
      const tipY = orbY + s.vy * vScale;
      ctx.strokeStyle = '#111110';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(orbX, orbY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      // 6. Tactile Vermilion Mass (Squash & Stretch aligned to velocity vector)
      const angle = Math.atan2(s.vy, s.vx);
      const stretch = s.dragging ? 1.25 : 1 + Math.min(0.32, normalizedSpeed * 0.32);
      const squash = 1 / Math.sqrt(stretch);

      ctx.save();
      ctx.translate(orbX, orbY);
      ctx.rotate(angle);
      ctx.scale(stretch, squash);

      // Outer optical calibration halo
      ctx.strokeStyle = '#E63926';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, s.dragging ? 26 : 21, 0, Math.PI * 2);
      ctx.stroke();

      // Solid International Vermilion Core
      ctx.fillStyle = '#E63926';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();

      // Center pinprick
      ctx.fillStyle = '#F2EFE9';
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 7. Canvas Live Coordinate Tag next to Orb
      ctx.fillStyle = '#111110';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillText(`R:${Math.round(dist)}PX  V:${speed.toFixed(2)}`, orbX + 26, orbY - 12);
      if (normalizedDist > 0.78) {
        ctx.fillStyle = '#E63926';
        ctx.fillText('▲ APHELION ZONE', orbX + 26, orbY + 4);
      }

      ctx.restore();

      // Sync React HUD telemetry at ~12Hz to avoid React re-render overhead
      if (now - s.lastUiSync > 85) {
        s.lastUiSync = now;
        const radialVel = (s.x * s.vx + s.y * s.vy) / Math.max(1, dist);
        let phase = 'ORBITING';
        if (s.dragging) phase = 'MANUAL TENSION';
        else if (normalizedDist > 0.78 && Math.abs(radialVel) < 0.7) phase = 'APHELION APEX';
        else if (normalizedDist < 0.36) phase = 'PERIHELION SURGE';
        else if (radialVel > 0) phase = 'ASCENDING';
        else phase = 'ACCELERATING';

        setTelemetry({
          r: Math.round(dist),
          v: Number(speed.toFixed(2)),
          force: Number(tensionNorm.toFixed(2)),
          phase,
          dragging: s.dragging,
        });
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [eccentricity, gravityPull, damping, reducedMotion]);

  // Pointer & Touch Direct Manipulation Handlers
  const getLocalCoords = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left - rect.width * 0.5,
      y: clientY - rect.top - rect.height * 0.5,
    };
  };

  const handlePointerDown = (e) => {
    const pt = getLocalCoords(e);
    const s = simRef.current;
    // Allow grabbing near orb or clicking anywhere on field to place & sling mass
    s.dragging = true;
    s.x = pt.x;
    s.y = pt.y;
    s.vx = 0;
    s.vy = 0;
    s.dragStartX = pt.x;
    s.dragStartY = pt.y;
    s.trail = [];
    onSetCursorLabel('[RELEASE TO SLING]');
  };

  const handlePointerMove = (e) => {
    const s = simRef.current;
    if (!s.dragging) return;
    const pt = getLocalCoords(e);
    // Compute tangential throw impulse from drag motion
    s.vx = (pt.x - s.x) * 0.25;
    s.vy = (pt.y - s.y) * 0.25;
    s.x = pt.x;
    s.y = pt.y;
  };

  const handlePointerUp = () => {
    const s = simRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    // Give clean orbital tangential velocity if user simply dropped it without flicking
    if (Math.hypot(s.vx, s.vy) < 0.35) {
      const dist = Math.max(40, Math.hypot(s.x, s.y));
      const perpX = -s.y / dist;
      const perpY = s.x / dist;
      const baseSpeed = Math.max(0.8, 3.2 * (1 - eccentricity * 0.55));
      s.vx = perpX * baseSpeed;
      s.vy = perpY * baseSpeed;
    }
    onSetCursorLabel('[DRAG MASS]');
  };

  return (
    <section
      id="act-02"
      className="relative bg-[#F2EFE9] text-[#111110] border-b border-[#111110]"
      onMouseEnter={() => onSetCursorLabel('[DRAG MASS]')}
    >
      {/* Act II Header Bar */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-6 border-b border-[#111110] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] mb-2">
            <span className="px-2 py-0.5 bg-[#111110] text-[#F2EFE9]">ACT 02</span>
            <span className="text-[#E63926]">MAIN EXPERIENCE // COUPLED PHYSICS</span>
          </div>
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase">
            ORBITAL TENSION &amp; KINETIC TYPE
          </h2>
        </div>
        <p className="font-serif italic text-xl sm:text-2xl text-[#111110] max-w-md">
          Drag the vermilion mass across the gravitational plane to compress and release the typographic field.
        </p>
      </div>

      {/* Interactive Physics Stage + Coupled Kinetic Typography */}
      <div
        ref={containerRef}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        className="relative w-full h-[540px] sm:h-[640px] select-none cursor-grab active:cursor-grabbing overflow-hidden border-b border-[#111110]"
      >
        {/* Background Monumental Kinetic Typography Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 overflow-hidden"
        >
          <div
            ref={tensionWordRef}
            className="font-syne font-extrabold text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.86] uppercase text-[#111110]/[0.11] whitespace-nowrap will-change-transform"
          >
            TENSION
          </div>
          <div
            ref={suspensionWordRef}
            className="font-syne font-extrabold text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.86] uppercase text-[#111110]/[0.14] whitespace-nowrap will-change-transform"
          >
            SUSPENSION
          </div>
          <div
            ref={releaseWordRef}
            className="font-syne font-extrabold text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.86] uppercase text-[#E63926]/[0.16] whitespace-nowrap will-change-transform"
          >
            RELEASE
          </div>
        </div>

        {/* Live Telemetry Overlay Corners */}
        <div className="pointer-events-none absolute top-4 left-4 sm:left-8 font-mono text-[11px] space-y-1 bg-[#F2EFE9]/90 border border-[#111110] p-3">
          <div className="text-[#6E6D68] tracking-widest">LIVE TELEMETRY</div>
          <div className="tabular-nums">
            RADIAL DIST <span className="text-[#111110] font-medium">r = {telemetry.r} px</span>
          </div>
          <div className="tabular-nums">
            VELOCITY <span className="text-[#111110] font-medium">v = {telemetry.v} u/f</span>
          </div>
          <div className="tabular-nums">
            POTENTIAL <span className="text-[#E63926] font-medium">F = {telemetry.force}</span>
          </div>
        </div>

        <div className="pointer-events-none absolute top-4 right-4 sm:right-8 font-mono text-[11px] bg-[#111110] text-[#F2EFE9] px-3 py-2 tracking-[0.12em]">
          PHASE // <span className="text-[#E63926]">{telemetry.phase}</span>
        </div>

        {/* High-DPI Interactive Orbital Canvas */}
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Tactile Swiss Instrument Control Deck */}
      <div
        className="max-w-[1600px] mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        onMouseEnter={() => onSetCursorLabel('[ADJUST]')}
        onMouseLeave={() => onSetCursorLabel('[DRAG MASS]')}
      >
        {/* Sliders */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <label className="block font-mono text-xs">
            <div className="flex justify-between mb-2">
              <span className="text-[#6E6D68]">ECCENTRICITY (e)</span>
              <span className="tabular-nums font-medium">{eccentricity.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.92"
              step="0.01"
              value={eccentricity}
              onChange={(e) => setEccentricity(parseFloat(e.target.value))}
              className="w-full accent-[#E63926] cursor-pointer"
            />
          </label>

          <label className="block font-mono text-xs">
            <div className="flex justify-between mb-2">
              <span className="text-[#6E6D68]">GRAVITY PULL (μ)</span>
              <span className="tabular-nums font-medium">{gravityPull.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="2.2"
              step="0.05"
              value={gravityPull}
              onChange={(e) => setGravityPull(parseFloat(e.target.value))}
              className="w-full accent-[#E63926] cursor-pointer"
            />
          </label>

          <label className="block font-mono text-xs">
            <div className="flex justify-between mb-2">
              <span className="text-[#6E6D68]">DAMPING</span>
              <span className="tabular-nums font-medium">{damping.toFixed(4)}</span>
            </div>
            <input
              type="range"
              min="0.990"
              max="1.000"
              step="0.0005"
              value={damping}
              onChange={(e) => setDamping(parseFloat(e.target.value))}
              className="w-full accent-[#E63926] cursor-pointer"
            />
          </label>
        </div>

        {/* Preset Impulse Triggers */}
        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => applyPreset('aphelion')}
            className="px-3.5 py-2.5 border border-[#111110] bg-[#E63926] text-[#F2EFE9] hover:bg-[#111110] transition-colors tracking-[0.08em] cursor-pointer"
          >
            INJECT APHELION
          </button>
          <button
            type="button"
            onClick={() => applyPreset('perihelion')}
            className="px-3.5 py-2.5 border border-[#111110] text-[#111110] hover:bg-[#111110] hover:text-[#F2EFE9] transition-colors tracking-[0.08em] cursor-pointer"
          >
            PERIHELION SLINGSHOT
          </button>
          <button
            type="button"
            onClick={() => applyPreset('circular')}
            className="px-3.5 py-2.5 border border-[#111110] text-[#111110] hover:bg-[#111110] hover:text-[#F2EFE9] transition-colors tracking-[0.08em] cursor-pointer"
          >
            CIRCULAR LOCK
          </button>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// 6. ACT III — SUPPORTING SEQUENCE ("DIA-INSPIRED SLIT-SCAN & PHASE DISPLACEMENT")
// ----------------------------------------------------------------------------

const SLIT_SCAN_LINES = [
  'FORM FOLLOWS FORCE',
  'TIMING IS MEANING',
  'WEIGHT CREATES GRAVITY',
  'STILLNESS FRAMES MOTION',
  'RHYTHM DRIVES PERCEPTION',
];

function ActThreeSlitScan({ reducedMotion, onSetCursorLabel }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const [waveMode, setWaveMode] = useState('sine'); // 'sine' | 'well' | 'sawtooth'
  const [frozen, setFrozen] = useState(false);

  const stateRef = useRef({
    scanX: 0.5, // Normalized [0, 1]
    targetScanX: 0.5,
    phase: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId;

    // Offscreen typography buffer for crisp 60FPS slit-scan vertical slicing
    const bufferCanvas = document.createElement('canvas');
    const bCtx = bufferCanvas.getContext('2d');

    const renderTypographyBuffer = () => {
      if (width === 0 || height === 0) return;
      bufferCanvas.width = Math.floor(width * dpr);
      bufferCanvas.height = Math.floor(height * dpr);
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bCtx.fillStyle = '#0E0E0D';
      bCtx.fillRect(0, 0, width, height);

      const bandHeight = height / SLIT_SCAN_LINES.length;
      const fontSize = Math.max(22, Math.min(width * 0.056, bandHeight * 0.62));

      bCtx.font = `800 ${fontSize}px "Syne", sans-serif`;
      bCtx.textAlign = 'center';
      bCtx.textBaseline = 'middle';

      SLIT_SCAN_LINES.forEach((line, idx) => {
        const yCenter = bandHeight * (idx + 0.5);

        // Horizontal 1px architectural divider rule between bands
        if (idx > 0) {
          bCtx.strokeStyle = 'rgba(242, 239, 233, 0.16)';
          bCtx.lineWidth = 1;
          bCtx.beginPath();
          bCtx.moveTo(0, bandHeight * idx);
          bCtx.lineTo(width, bandHeight * idx);
          bCtx.stroke();
        }

        // Alternate subtle bone vs vermilion index marker
        bCtx.fillStyle = idx === 2 ? '#E63926' : '#F2EFE9';
        bCtx.fillText(line, width * 0.5, yCenter);
      });
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderTypographyBuffer();
    };

    resize();
    window.addEventListener('resize', resize);

    // Ensure buffer re-renders once custom web fonts finish loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(renderTypographyBuffer);
    }

    const animate = () => {
      const s = stateRef.current;
      s.scanX += (s.targetScanX - s.scanX) * 0.14;
      if (!frozen && !reducedMotion) {
        s.phase += 0.045;
      }

      ctx.fillStyle = '#0E0E0D';
      ctx.fillRect(0, 0, width, height);

      const sliceWidth = 4; // 4px optical slit columns for razor-sharp 60FPS performance
      const numSlices = Math.ceil(width / sliceWidth);
      const lensCenterPx = s.scanX * width;
      const lensRadius = Math.max(130, width * 0.22);

      for (let i = 0; i < numSlices; i++) {
        const sx = i * sliceWidth;
        const distFromLens = Math.abs(sx - lensCenterPx);
        const influence = Math.max(0, 1 - distFromLens / lensRadius);
        // Smooth cubic envelope around the vermilion scanline
        const envelope = influence * influence * (3 - 2 * influence);

        let wave = 0;
        if (waveMode === 'sine') {
          wave = Math.sin(sx * 0.032 - s.phase * 1.4);
        } else if (waveMode === 'well') {
          const signed = (sx - lensCenterPx) / lensRadius;
          wave = Math.sin(signed * Math.PI * 2.5 - s.phase) * (1 - Math.abs(signed));
        } else if (waveMode === 'sawtooth') {
          const raw = ((sx * 0.018 - s.phase * 0.4) % 1 + 1) % 1;
          wave = raw * 2 - 1;
        }

        const amplitude = reducedMotion ? 10 : 34;
        const yOffset = envelope * wave * amplitude;
        const scaleY = 1 + envelope * Math.abs(wave) * 0.22;

        const destH = height * scaleY;
        const destY = (height - destH) * 0.5 + yOffset;

        ctx.drawImage(
          bufferCanvas,
          sx * dpr,
          0,
          sliceWidth * dpr,
          height * dpr,
          sx,
          destY,
          sliceWidth,
          destH
        );
      }

      // Vertical Vermilion Optical Scanline & Reticle Markers
      ctx.strokeStyle = '#E63926';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lensCenterPx, 0);
      ctx.lineTo(lensCenterPx, height);
      ctx.stroke();

      // Scanline Header Readout Badge
      ctx.fillStyle = '#E63926';
      ctx.fillRect(lensCenterPx - 36, 0, 72, 18);
      ctx.fillStyle = '#0E0E0D';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`PHASE ${(s.scanX * 360).toFixed(0)}°`, lensCenterPx, 12);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [waveMode, frozen, reducedMotion]);

  const updateScanFromPointer = (e) => {
    const rect = wrapperRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const norm = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    stateRef.current.targetScanX = norm;
  };

  return (
    <section
      id="act-03"
      className="bg-[#0E0E0D] text-[#F2EFE9] border-b border-[#111110]"
      onMouseEnter={() => onSetCursorLabel('[DISTORT FIELD]')}
    >
      {/* Darkroom Header */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-6 border-b border-[#F2EFE9]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] mb-2">
            <span className="px-2 py-0.5 bg-[#E63926] text-[#F2EFE9]">ACT 03</span>
            <span className="text-[#F2EFE9]/70">DARKROOM CHAMBER // SLIT-SCAN TYPOGRAPHY</span>
          </div>
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase">
            PHASE DISPLACEMENT STUDY
          </h2>
        </div>

        {/* Waveform Mode & Freeze Controls */}
        <div
          className="flex flex-wrap items-center gap-2 font-mono text-xs"
          onMouseEnter={() => onSetCursorLabel('[SELECT WAVE]')}
          onMouseLeave={() => onSetCursorLabel('[DISTORT FIELD]')}
        >
          {[
            { id: 'sine', label: 'HARMONIC SINE' },
            { id: 'well', label: 'GRAVITATIONAL WELL' },
            { id: 'sawtooth', label: 'SAWTOOTH PULSE' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setWaveMode(mode.id)}
              className={`px-3 py-2 border transition-colors tracking-[0.08em] cursor-pointer ${
                waveMode === mode.id
                  ? 'bg-[#F2EFE9] text-[#0E0E0D] border-[#F2EFE9]'
                  : 'bg-transparent text-[#F2EFE9] border-[#F2EFE9]/30 hover:border-[#F2EFE9]'
              }`}
            >
              {mode.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setFrozen((prev) => !prev)}
            className={`px-3 py-2 border transition-colors tracking-[0.08em] cursor-pointer ${
              frozen
                ? 'bg-[#E63926] border-[#E63926] text-[#F2EFE9]'
                : 'border-[#E63926] text-[#E63926] hover:bg-[#E63926] hover:text-[#F2EFE9]'
            }`}
          >
            {frozen ? 'RESUME PHASE' : 'FREEZE PHASE'}
          </button>
        </div>
      </div>

      {/* Interactive Slit-Scan Canvas Stage */}
      <div
        ref={wrapperRef}
        onMouseMove={updateScanFromPointer}
        onTouchMove={updateScanFromPointer}
        onTouchStart={updateScanFromPointer}
        className="relative w-full h-[460px] sm:h-[560px] cursor-crosshair select-none overflow-hidden"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Bottom Darkroom Caption */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-3 border-t border-[#F2EFE9]/20 flex flex-wrap justify-between gap-2 font-mono text-[11px] text-[#F2EFE9]/60">
        <span>SWEEP CURSOR HORIZONTALLY TO DISPLACE OPTICAL SLIT-SCAN LENS</span>
        <span>5 BANDS // REAL-TIME RASTER COLUMN INTERPOLATION</span>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// 7. ACT IV — INTERACTIVE MOMENT ("MORPHOGENESIS // BEZIER & EASE LAB")
// ----------------------------------------------------------------------------

function ActFourBezierLab({ reducedMotion, onSetCursorLabel }) {
  // Control points [x1, y1, x2, y2]
  const [coords, setCoords] = useState([0.19, 1.0, 0.22, 1.0]);
  const [activePreset, setActivePreset] = useState('expo');
  const [draggingHandle, setDraggingHandle] = useState(null); // 'p1' | 'p2' | null
  const [impulseNonce, setImpulseNonce] = useState(0);

  const svgRef = useRef(null);
  const morphPathRef = useRef(null);
  const squashBlockRef = useRef(null);
  const glyphRefs = useRef([]);

  // Precompute 96-vertex morph targets for smooth mathematical interpolation
  const morphShapes = useMemo(
    () => [
      generateMorphVertices('circle', 96, 62),
      generateMorphVertices('astroid', 96, 62),
      generateMorphVertices('superellipse', 96, 62),
      generateMorphVertices('star', 96, 62),
    ],
    []
  );

  // Compile exact cubic-bezier solver whenever control points change
  const bezierEvaluator = useMemo(
    () => createCubicBezier(coords[0], coords[1], coords[2], coords[3]),
    [coords]
  );

  // SVG Graph coordinate mapping (ViewBox 300 x 300, Graph area [45..255] x [45..255])
  const graphPad = 45;
  const graphSize = 210;
  const toSvgX = (x) => graphPad + x * graphSize;
  const toSvgY = (y) => graphPad + (1 - y) * graphSize;

  const handleSvgPointerMove = useCallback(
    (e) => {
      if (!draggingHandle || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      const normX = ((clientX - rect.left) / rect.width) * 300;
      const normY = ((clientY - rect.top) / rect.height) * 300;

      // X is clamped to [0, 1] per CSS cubic-bezier specification; Y allows overshoot [-0.5, 1.65]
      const bx = Math.max(0, Math.min(1, (normX - graphPad) / graphSize));
      const by = Math.max(-0.5, Math.min(1.65, 1 - (normY - graphPad) / graphSize));

      setActivePreset('custom');
      setCoords((prev) =>
        draggingHandle === 'p1'
          ? [Number(bx.toFixed(2)), Number(by.toFixed(2)), prev[2], prev[3]]
          : [prev[0], prev[1], Number(bx.toFixed(2)), Number(by.toFixed(2))]
      );
    },
    [draggingHandle]
  );

  useEffect(() => {
    if (!draggingHandle) return;
    const stopDrag = () => setDraggingHandle(null);
    window.addEventListener('pointermove', handleSvgPointerMove);
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('touchmove', handleSvgPointerMove);
    window.addEventListener('touchend', stopDrag);
    return () => {
      window.removeEventListener('pointermove', handleSvgPointerMove);
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('touchmove', handleSvgPointerMove);
      window.removeEventListener('touchend', stopDrag);
    };
  }, [draggingHandle, handleSvgPointerMove]);

  // 60FPS Synchronized 3-Track Choreographic Stage driven by the live Cubic-Bezier curve
  useEffect(() => {
    let rafId;
    const cycleDuration = 2200; // ms per cycle
    const startTime = performance.now();
    const glyphs = 'MOTION//04'.split('');

    const tick = (now) => {
      const elapsed = now - startTime;
      const cycleIndex = Math.floor(elapsed / cycleDuration);
      const rawT = reducedMotion ? 0.5 : (elapsed % cycleDuration) / cycleDuration;

      // Ping-pong or forward impulse evaluation
      const { y: eased, velocity } = bezierEvaluator(rawT);

      // TRACK 1: SVG Topology Morph (cycles sequentially through 4 geometric states)
      if (morphPathRef.current) {
        const fromIdx = cycleIndex % morphShapes.length;
        const toIdx = (cycleIndex + 1) % morphShapes.length;
        const shapeA = morphShapes[fromIdx];
        const shapeB = morphShapes[toIdx];
        const interpolated = shapeA.map((pt, i) => ({
          x: pt.x + (shapeB[i].x - pt.x) * eased,
          y: pt.y + (shapeB[i].y - pt.y) * eased,
        }));
        morphPathRef.current.setAttribute('d', verticesToPath(interpolated));
        morphPathRef.current.setAttribute(
          'transform',
          `translate(100, 90) rotate(${(eased * 90).toFixed(2)})`
        );
      }

      // TRACK 2: Squash & Stretch Kinematic Mass
      if (squashBlockRef.current) {
        const travelPx = 220;
        // Alternate direction every cycle for continuous spatial continuity
        const forward = cycleIndex % 2 === 0;
        const pos = forward ? eased * travelPx : (1 - eased) * travelPx;
        const absVel = Math.min(2.6, Math.abs(velocity));
        const stretchX = reducedMotion ? 1 : 1 + absVel * 0.24;
        const squashY = 1 / Math.sqrt(stretchX);

        squashBlockRef.current.style.transform = `translate3d(${pos.toFixed(1)}px, 0, 0) scale(${stretchX.toFixed(
          3
        )}, ${squashY.toFixed(3)})`;
      }

      // TRACK 3: 10-Glyph Staggered Cascade (Overlapping Action)
      glyphs.forEach((_, idx) => {
        const el = glyphRefs.current[idx];
        if (!el) return;
        const staggerOffset = idx * 0.032;
        const localT = Math.max(0, Math.min(1, (rawT - staggerOffset) / (1 - glyphs.length * 0.032)));
        const { y: glyphEased } = bezierEvaluator(localT);
        // Wave lifts upward at mid-transition and settles cleanly
        const liftY = reducedMotion ? 0 : -Math.sin(glyphEased * Math.PI) * 26;
        const rot = reducedMotion ? 0 : Math.sin(glyphEased * Math.PI) * 8;
        el.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [bezierEvaluator, morphShapes, impulseNonce, reducedMotion]);

  const p0 = { x: toSvgX(0), y: toSvgY(0) };
  const p1 = { x: toSvgX(coords[0]), y: toSvgY(coords[1]) };
  const p2 = { x: toSvgX(coords[2]), y: toSvgY(coords[3]) };
  const p3 = { x: toSvgX(1), y: toSvgY(1) };

  const bezierCssString = `cubic-bezier(${coords.map((n) => n.toFixed(2)).join(', ')})`;

  return (
    <section
      id="act-04"
      className="bg-[#F2EFE9] text-[#111110] border-b border-[#111110]"
      onMouseEnter={() => onSetCursorLabel('[DRAG HANDLE]')}
    >
      {/* Header */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-6 border-b border-[#111110] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] mb-2">
            <span className="px-2 py-0.5 bg-[#111110] text-[#F2EFE9]">ACT 04</span>
            <span className="text-[#E63926]">INTERACTIVE INSTRUMENT // BEZIER LAB</span>
          </div>
          <h2 className="font-syne font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase">
            MORPHOGENESIS &amp; TIMING CURVES
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <code className="px-3 py-2 bg-[#111110] text-[#F2EFE9] tracking-wide">
            {bezierCssString}
          </code>
          <button
            type="button"
            onClick={() => setImpulseNonce((n) => n + 1)}
            className="px-4 py-2 bg-[#E63926] text-[#F2EFE9] hover:bg-[#111110] transition-colors tracking-[0.1em] cursor-pointer"
          >
            TRIGGER IMPULSE
          </button>
        </div>
      </div>

      {/* Main Split Studio Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left 5 Cols: Interactive Cubic-Bezier Curve Editor */}
        <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#111110] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#6E6D68] mb-4">
              <span>TIMING FUNCTION EDITOR</span>
              <span>DRAG P1 / P2 HANDLES</span>
            </div>

            {/* Interactive SVG Graph */}
            <div className="w-full max-w-[360px] mx-auto aspect-square border border-[#111110] bg-[#F2EFE9] relative select-none">
              <svg
                ref={svgRef}
                viewBox="0 0 300 300"
                className="w-full h-full touch-none overflow-visible"
              >
                {/* Reference Grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((step) => (
                  <g key={step}>
                    <line
                      x1={toSvgX(step)}
                      y1={toSvgY(0)}
                      x2={toSvgX(step)}
                      y2={toSvgY(1)}
                      stroke="rgba(17,17,16,0.12)"
                      strokeWidth="1"
                    />
                    <line
                      x1={toSvgX(0)}
                      y1={toSvgY(step)}
                      x2={toSvgX(1)}
                      y2={toSvgY(step)}
                      stroke="rgba(17,17,16,0.12)"
                      strokeWidth="1"
                    />
                  </g>
                ))}

                {/* Unit Bounding Box */}
                <rect
                  x={graphPad}
                  y={graphPad}
                  width={graphSize}
                  height={graphSize}
                  fill="none"
                  stroke="#111110"
                  strokeWidth="1"
                />

                {/* Linear Reference Diagonal */}
                <line
                  x1={p0.x}
                  y1={p0.y}
                  x2={p3.x}
                  y2={p3.y}
                  stroke="#6E6D68"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Control Handle Tangent Tethers */}
                <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#E63926" strokeWidth="1.25" />
                <line x1={p3.x} y1={p3.y} x2={p2.x} y2={p2.y} stroke="#E63926" strokeWidth="1.25" />

                {/* Cubic Bezier Curve */}
                <path
                  d={`M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`}
                  fill="none"
                  stroke="#111110"
                  strokeWidth="2.75"
                />

                {/* Endpoints */}
                <circle cx={p0.x} cy={p0.y} r="4" fill="#111110" />
                <circle cx={p3.x} cy={p3.y} r="4" fill="#111110" />

                {/* Draggable P1 Handle */}
                <g
                  onPointerDown={() => setDraggingHandle('p1')}
                  onTouchStart={() => setDraggingHandle('p1')}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <circle cx={p1.x} cy={p1.y} r="16" fill="transparent" />
                  <circle cx={p1.x} cy={p1.y} r="7" fill="#E63926" stroke="#F2EFE9" strokeWidth="1.5" />
                  <text
                    x={p1.x + 10}
                    y={p1.y - 8}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#111110"
                  >
                    P1
                  </text>
                </g>

                {/* Draggable P2 Handle */}
                <g
                  onPointerDown={() => setDraggingHandle('p2')}
                  onTouchStart={() => setDraggingHandle('p2')}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <circle cx={p2.x} cy={p2.y} r="16" fill="transparent" />
                  <circle cx={p2.x} cy={p2.y} r="7" fill="#E63926" stroke="#F2EFE9" strokeWidth="1.5" />
                  <text
                    x={p2.x + 10}
                    y={p2.y + 14}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#111110"
                  >
                    P2
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Studio Easing Presets */}
          <div className="mt-6 grid grid-cols-2 gap-2 font-mono text-xs">
            {BEZIER_PRESETS.map((preset) => {
              const isSelected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setActivePreset(preset.id);
                    setCoords([...preset.coords]);
                  }}
                  className={`p-2.5 text-left border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#111110] text-[#F2EFE9] border-[#111110]'
                      : 'bg-transparent text-[#111110] border-[#111110]/30 hover:border-[#111110]'
                  }`}
                >
                  <div className="font-medium tracking-wider">{preset.label}</div>
                  <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-[#E63926]' : 'text-[#6E6D68]'}`}>
                    {preset.note}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 7 Cols: Synchronized 3-Track Choreographic Stage */}
        <div
          className="lg:col-span-7 divide-y divide-[#111110]"
          onMouseEnter={() => onSetCursorLabel('[OBSERVE CURVE]')}
          onMouseLeave={() => onSetCursorLabel('[DRAG HANDLE]')}
        >
          {/* Track 1: SVG Topology Morph */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="max-w-xs">
              <span className="font-mono text-[11px] text-[#E63926] tracking-[0.12em]">
                TRACK 01 // TOPOLOGY MORPH
              </span>
              <h3 className="font-syne font-bold text-xl uppercase mt-1">
                96-VERTEX POLYGON INTERPOLATION
              </h3>
              <p className="font-mono text-xs text-[#6E6D68] mt-2 leading-relaxed">
                Continuous vertex correspondence morphing Circle → Astroid → Superellipse → Meridian Star.
              </p>
            </div>

            <div className="w-[200px] h-[180px] border border-[#111110] flex items-center justify-center bg-[#F2EFE9] shrink-0">
              <svg viewBox="0 0 200 180" className="w-full h-full">
                <line x1="100" y1="10" x2="100" y2="170" stroke="rgba(17,17,16,0.12)" strokeWidth="1" />
                <line x1="10" y1="90" x2="190" y2="90" stroke="rgba(17,17,16,0.12)" strokeWidth="1" />
                <path
                  ref={morphPathRef}
                  d={verticesToPath(morphShapes[0])}
                  transform="translate(100, 90)"
                  fill="none"
                  stroke="#E63926"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
          </div>

          {/* Track 2: Squash & Stretch Kinematic Mass */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap justify-between items-baseline gap-2 mb-5">
              <div>
                <span className="font-mono text-[11px] text-[#E63926] tracking-[0.12em]">
                  TRACK 02 // VELOCITY DERIVATIVE
                </span>
                <h3 className="font-syne font-bold text-xl uppercase mt-1">
                  SQUASH &amp; STRETCH KINEMATICS
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#6E6D68]">
                SCALE X ∝ dy/dt (INSTANTANEOUS DERIVATIVE)
              </span>
            </div>

            <div className="relative h-20 border border-[#111110] px-6 flex items-center bg-[#F2EFE9] overflow-hidden">
              {/* Baseline Rule */}
              <div className="absolute left-6 right-6 h-[1px] bg-[#111110]/20" />
              <div
                ref={squashBlockRef}
                className="relative z-10 w-11 h-11 bg-[#111110] border-2 border-[#E63926] flex items-center justify-center will-change-transform"
              >
                <span className="w-2 h-2 bg-[#E63926]" />
              </div>
            </div>
          </div>

          {/* Track 3: 10-Glyph Staggered Cascade */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap justify-between items-baseline gap-2 mb-6">
              <div>
                <span className="font-mono text-[11px] text-[#E63926] tracking-[0.12em]">
                  TRACK 03 // OVERLAPPING ACTION
                </span>
                <h3 className="font-syne font-bold text-xl uppercase mt-1">
                  10-GLYPH STAGGERED CASCADE
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#6E6D68]">Δt = 32MS PER GLYPH</span>
            </div>

            <div className="h-24 border border-[#111110] flex items-center justify-center gap-1.5 sm:gap-3 px-4 bg-[#F2EFE9]">
              {'MOTION//04'.split('').map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    glyphRefs.current[idx] = el;
                  }}
                  className={`inline-block font-syne font-extrabold text-3xl sm:text-5xl tracking-tight will-change-transform ${
                    char === '/' ? 'text-[#E63926]' : 'text-[#111110]'
                  }`}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------------
// 8. ACT V — CLOSING SEQUENCE ("EQUILIBRIUM & EXHIBITION COLOPHON")
// ----------------------------------------------------------------------------

function ActFiveEquilibrium({ reducedMotion, onSetCursorLabel }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [phaseTime, setPhaseTime] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle harmonic pendulum convergence
  useEffect(() => {
    if (reducedMotion || !inView) return;
    let rafId;
    const start = performance.now();

    const loop = (now) => {
      const t = (now - start) / 1000;
      setPhaseTime(t);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  // Damped oscillation amplitude that converges to 0 (Equilibrium) over ~5 seconds
  const dampingEnvelope = reducedMotion ? 0 : Math.exp(-phaseTime * 0.65);

  return (
    <footer
      id="act-05"
      ref={sectionRef}
      className="bg-[#F2EFE9] text-[#111110]"
      onMouseEnter={() => onSetCursorLabel('[EQUILIBRIUM]')}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-[#111110]">
        {/* Left 5 Cols: Harmonic Pendulum Converger SVG Sculpture */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[380px] aspect-square border border-[#111110] p-6 relative bg-[#F2EFE9]">
            <div className="flex justify-between font-mono text-[10px] text-[#6E6D68] mb-2">
              <span>FIG 05 // HARMONIC CONVERGER</span>
              <span className="text-[#E63926]">ΔE → 0</span>
            </div>

            <svg viewBox="0 0 300 280" className="w-full h-full overflow-visible">
              {/* Top Pivot Beam */}
              <line x1="30" y1="24" x2="270" y2="24" stroke="#111110" strokeWidth="2" />

              {/* 11 Coupled Pendulums Settling into Symmetric Emblem */}
              {Array.from({ length: 11 }).map((_, idx) => {
                const offset = idx - 5; // -5 .. +5
                const xAnchor = 150 + offset * 20;
                const length = 195 - Math.abs(offset) * 14;
                const freq = 2.4 + Math.abs(offset) * 0.25;
                const angle =
                  Math.sin(phaseTime * freq + offset * 0.4) * 0.34 * dampingEnvelope;

                const bobX = xAnchor + Math.sin(angle) * length;
                const bobY = 24 + Math.cos(angle) * length;
                const isCenter = offset === 0;

                return (
                  <g key={idx}>
                    <line
                      x1={xAnchor}
                      y1="24"
                      x2={bobX}
                      y2={bobY}
                      stroke={isCenter ? '#E63926' : '#111110'}
                      strokeWidth={isCenter ? '1.5' : '0.85'}
                      strokeOpacity={isCenter ? 1 : 0.55}
                    />
                    <circle
                      cx={bobX}
                      cy={bobY}
                      r={isCenter ? 6.5 : 4}
                      fill={isCenter ? '#E63926' : '#111110'}
                    />
                  </g>
                );
              })}

              {/* Equilibrium Datum Line */}
              <line
                x1="40"
                y1="219"
                x2="260"
                y2="219"
                stroke="#E63926"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
            </svg>
          </div>
        </div>

        {/* Right 7 Cols: Editorial Statement & Colophon */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] mb-4">
            <span className="px-2 py-0.5 bg-[#E63926] text-[#F2EFE9]">ACT 05</span>
            <span className="text-[#6E6D68]">CLOSING SEQUENCE // EQUILIBRIUM</span>
          </div>

          <h2 className="font-syne font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] uppercase leading-[0.92] mb-6">
            MOTION IS STRUCTURE IN TIME.
          </h2>

          <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#111110] mb-10 max-w-2xl">
            &ldquo;True choreography resolves kinetic tension into architectural stillness—leaving only the clarity of intention.&rdquo;
          </p>

          {/* Exhibition Colophon Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#111110] font-mono text-xs">
            <div>
              <span className="block text-[10px] text-[#6E6D68] mb-1.5">TYPOGRAPHIC SYSTEM</span>
              <p className="text-[#111110] leading-relaxed">
                Syne 700/800 Display
                <br />
                Instrument Serif Italic
                <br />
                JetBrains Mono Tabular
              </p>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68] mb-1.5">PHYSICS &amp; INTERPOLATION</span>
              <p className="text-[#111110] leading-relaxed">
                Newton-Raphson Cubic-Bezier
                <br />
                2D Inverse-Square Integrator
                <br />
                High-DPI Raster Slit-Scan
              </p>
            </div>
            <div>
              <span className="block text-[10px] text-[#6E6D68] mb-1.5">ARCHIVAL PALETTE</span>
              <p className="text-[#111110] leading-relaxed">
                #F2EFE9 Cotton Paper
                <br />
                #111110 Carbon Ink
                <br />
                #E63926 Int. Vermilion
              </p>
            </div>
          </div>

          {/* Return to Apex Trigger */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="px-6 py-3.5 bg-[#111110] text-[#F2EFE9] hover:bg-[#E63926] transition-colors font-mono text-xs tracking-[0.14em] uppercase cursor-pointer"
            >
              RETURN TO APEX ↑
            </button>
            <span className="font-mono text-[11px] text-[#6E6D68]">
              APHELION // 00 — INTERACTIVE MOTION EXHIBITION
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ----------------------------------------------------------------------------
// 9. MAIN APPLICATION SHELL
// ----------------------------------------------------------------------------

export default function App() {
  const [activeAct, setActiveAct] = useState(1);
  const [fps, setFps] = useState(60);
  const [replayKey, setReplayKey] = useState(0);
  const [cursorLabel, setCursorLabel] = useState('[EXPLORE]');
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Listen to OS reduced-motion preference changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Live 60 FPS Performance Telemetry Counter
  useEffect(() => {
    let rafId;
    let frames = 0;
    let lastTime = performance.now();

    const measure = (now) => {
      frames++;
      if (now - lastTime >= 500) {
        const currentFps = Math.min(60, Math.round((frames * 1000) / (now - lastTime)));
        setFps(currentFps);
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(measure);
    };

    rafId = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Active Act Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.38;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveAct(i + 1);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#111110] selection:bg-[#E63926] selection:text-[#F2EFE9]">
      <a href="#main-content" className="skip-to-content">
        SKIP TO EXHIBITION
      </a>

      {/* Custom Critically-Damped Spring Reticle */}
      <CustomReticle label={cursorLabel} reducedMotion={reducedMotion} />

      {/* Persistent Top Telemetry HUD */}
      <TelemetryHUD
        activeAct={activeAct}
        fps={fps}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
        onReplayIntro={handleReplayIntro}
        onSetCursorLabel={setCursorLabel}
      />

      {/* Five-Act Choreographed Exhibition */}
      <main id="main-content">
        <ActOneCalibration
          replayKey={replayKey}
          reducedMotion={reducedMotion}
          onSetCursorLabel={setCursorLabel}
        />
        <ActTwoOrbitalEngine
          reducedMotion={reducedMotion}
          onSetCursorLabel={setCursorLabel}
        />
        <ActThreeSlitScan
          reducedMotion={reducedMotion}
          onSetCursorLabel={setCursorLabel}
        />
        <ActFourBezierLab
          reducedMotion={reducedMotion}
          onSetCursorLabel={setCursorLabel}
        />
        <ActFiveEquilibrium
          reducedMotion={reducedMotion}
          onSetCursorLabel={setCursorLabel}
        />
      </main>
    </div>
  );
}
