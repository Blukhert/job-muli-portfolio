import { useEffect, useState } from 'react'

const chapters = [
  ['01', 'Position'],
  ['02', 'Identity'],
  ['03', 'Posters'],
  ['04', 'Editorial'],
  ['05', 'Objects'],
  ['06', 'Campaign'],
]

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wordmark ${compact ? 'wordmark--compact' : ''}`} aria-label="Vanta">
      <span>V</span><span>A</span><span>N</span><span>T</span><span>A</span>
    </div>
  )
}

function Mark({ dark = false }: { dark?: boolean }) {
  return (
    <svg className="mark" viewBox="0 0 100 100" aria-label="Vanta split V mark">
      <path fill={dark ? '#101010' : 'currentColor'} d="M8 9h31l11 43L61 9h31L62 91H38z" />
      <path fill="#c7ff18" d="M44 9h12L50 52z" />
    </svg>
  )
}

function SectionHead({ index, title, note }: { index: string; title: string; note: string }) {
  return (
    <div className="section-head">
      <span className="section-index">{index}</span>
      <h2>{title}</h2>
      <p>{note}</p>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="topbar">
        <a href="#top" className="nav-brand" onClick={closeMenu}>VANTA®</a>
        <div className="nav-meta">Independent cultural platform<br />Est. 2025 / Everywhere</div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          {menuOpen ? 'CLOSE' : 'INDEX'} <span>{menuOpen ? '×' : '+'}</span>
        </button>
      </header>

      <nav className={`menu-panel ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        {chapters.map(([number, label]) => (
          <a key={number} href={`#${label.toLowerCase()}`} onClick={closeMenu}>
            <span>{number}</span>{label}
          </a>
        ))}
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span>Culture / Art / Sound / Objects</span>
          <span>Issue 001—∞</span>
        </div>
        <Wordmark />
        <div className="hero-grid">
          <div className="hero-statement">
            <p className="eyebrow">A cultural operating system</p>
            <h1>CULTURE<br />WITHOUT<br /><i>PERMISSION.</i></h1>
            <div className="hero-footer">
              <Mark />
              <p>VANTA occupies the space between a publication, a label and a live signal—built for those who refuse inherited categories.</p>
            </div>
          </div>
          <figure className="hero-image">
            <img src={`${import.meta.env.BASE_URL}images/vanta-portrait.jpg`} alt="Figure in black technical clothing in a concrete passage" />
            <figcaption><span>Field study 01</span><span>44.498° N / 11.342° E</span></figcaption>
          </figure>
        </div>
        <div className="ticker" aria-hidden="true">
          <div>CULTURE IS NOT STATIC <b>✦</b> NO FIXED FREQUENCY <b>✦</b> BREAK THE PATTERN <b>✦</b> THE NEW UNDERGROUND <b>✦</b>&nbsp;</div>
          <div>CULTURE IS NOT STATIC <b>✦</b> NO FIXED FREQUENCY <b>✦</b> BREAK THE PATTERN <b>✦</b> THE NEW UNDERGROUND <b>✦</b>&nbsp;</div>
        </div>
      </section>

      <section className="position cream-section" id="position">
        <SectionHead index="01" title="Position" note="A platform without a fixed medium." />
        <div className="position-grid">
          <p className="position-lead">VANTA exists to create the conditions for <span>independent culture</span> to happen—not to define what it should become.</p>
          <div className="position-copy">
            <p>Part publisher, part label, part temporary institution. VANTA commissions work across sound, image, clothing and physical space. Every release is limited. Every collaboration changes the system.</p>
            <div className="principles">
              <div><span>01</span><b>Reject the default</b></div>
              <div><span>02</span><b>Make tension useful</b></div>
              <div><span>03</span><b>Leave the system open</b></div>
            </div>
          </div>
        </div>
        <div className="manifesto">
          <span>WE ARE NOT</span>
          <div className="strike">A TREND</div>
          <div className="strike">A CATEGORY</div>
          <div className="strike">A FINISHED FORM</div>
        </div>
      </section>

      <section className="identity black-section" id="identity">
        <SectionHead index="02" title="Identity system" note="A rigid container for unstable content." />
        <div className="logo-stage">
          <div className="logo-stage__main">
            <span className="label">Primary wordmark / Positive</span>
            <Wordmark />
            <p>Custom-drawn proportions. Compressed terminals. Deliberately unresolved spacing.</p>
          </div>
          <div className="logo-stage__mark">
            <span className="label">Signal mark / V–01</span>
            <Mark />
            <p>The split V is both aperture and interruption.</p>
          </div>
        </div>

        <div className="type-system">
          <div className="type-display">
            <span className="label">Display / Archivo Black</span>
            <strong>Aa</strong>
            <p>ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789</p>
          </div>
          <div className="type-body">
            <span className="label">Text / Space Grotesk</span>
            <h3>Clarity can still make noise.</h3>
            <p>Functional typography carries the system between large acts of expression. The voice is direct, economical and never neutral.</p>
            <div className="type-meta">IBM PLEX MONO / DATA, CAPTIONS, CREDITS / 10—14 PX</div>
          </div>
        </div>

        <div className="palette">
          <div className="swatch black"><span>Obsidian</span><b>#101010</b></div>
          <div className="swatch bone"><span>Bone</span><b>#EBE9E1</b></div>
          <div className="swatch grey"><span>Industrial</span><b>#999A96</b></div>
          <div className="swatch lime"><span>Signal</span><b>#C7FF18</b></div>
        </div>

        <div className="graphic-language">
          <div className="signal-bars" aria-hidden="true">{Array.from({ length: 18 }).map((_, i) => <i key={i} />)}</div>
          <div>
            <span className="label">Graphic language / The open signal</span>
            <h3>Structure.<br /><em>Interrupted.</em></h3>
            <p>Parallel frequency bars establish repetition. One displaced segment creates the signature: culture does not travel in a straight line.</p>
          </div>
        </div>
      </section>

      <section className="poster-section cream-section" id="posters">
        <SectionHead index="03" title="Poster studies" note="One system. Four frequencies." />
        <div className="poster-grid">
          <article className="poster poster-one">
            <div className="poster-no">P—01 / 2025</div>
            <h3>CULTURE<br />IS NOT<br /><i>STATIC.</i></h3>
            <div className="orbit">VANTA / OPEN SIGNAL / 01</div>
            <div className="poster-foot"><span>A temporary cultural transmission</span><Mark dark /></div>
          </article>
          <article className="poster poster-two">
            <div className="poster-no">P—02</div>
            <div className="pattern" aria-hidden="true">{Array.from({ length: 70 }).map((_, i) => <span key={i}>{i === 42 ? '×' : '+'}</span>)}</div>
            <h3>BREAK<br />THE<br />PATTERN</h3>
            <p>VANTA ASSEMBLY<br />FRI 24.10 / 22:00—LATE<br />LOCATION RELEASED 24H PRIOR</p>
          </article>
          <article className="poster poster-three">
            <img src={`${import.meta.env.BASE_URL}images/vanta-crowd.jpg`} alt="Crowd in motion at an underground music event" />
            <div className="frequency-lines" aria-hidden="true">{Array.from({ length: 9 }).map((_, i) => <span key={i} />)}</div>
            <h3>NO FIXED<br /><i>FREQUENCY</i></h3>
            <div className="poster-no">SOUND / IMAGE / MOVEMENT<br />TRANSMISSION 003</div>
          </article>
          <article className="poster poster-four">
            <div className="poster-no">VANTA PRESENTS / 004</div>
            <h3>THE NEW<br />UNDER—<br />GROUND</h3>
            <div className="underground-v"><Mark dark /></div>
            <p>NOT A PLACE.<br />A POSITION.</p>
          </article>
        </div>
      </section>

      <section className="editorial black-section" id="editorial">
        <SectionHead index="04" title="VANTA Journal" note="Independent culture in printed form." />
        <div className="publication-intro">
          <h3>ISSUE<br /><span>NO. 001</span></h3>
          <p>152 pages / offset printed / exposed binding<br />Edition of 500 / 240 × 320 mm</p>
          <div className="issue-stack">
            <div className="magazine-back">V—J<br />001</div>
            <div className="magazine-cover">
              <img src={`${import.meta.env.BASE_URL}images/vanta-portrait.jpg`} alt="" />
              <Wordmark compact />
              <strong>THE<br />UNFINISHED<br />CITY</strong>
              <small>PEOPLE / SOUND / SPACE<br />ISSUE 001 — 2025</small>
            </div>
          </div>
        </div>
        <div className="spreads">
          <div className="spread spread-one">
            <div className="page feature-copy">
              <span>04—17 / FIELD NOTES</span>
              <h4>THE CITY<br />AFTER<br /><i>DARK</i></h4>
              <p>When formal venues disappear, culture finds other rooms. A report from the spaces operating between permission and possibility.</p>
              <small>Words: M. Adebayo<br />Photography: Lina Ko</small>
            </div>
            <div className="page full-image"><img src={`${import.meta.env.BASE_URL}images/vanta-crowd.jpg`} alt="Crowd in motion" /><b>“NIGHT IS A MATERIAL.”</b></div>
          </div>
          <div className="spread spread-two">
            <div className="page materials"><img src={`${import.meta.env.BASE_URL}images/vanta-materials.jpg`} alt="Black textile, paper, metal and signal-lime acrylic arranged as a still life" /></div>
            <div className="page essay">
              <span>28—39 / OBJECTS</span>
              <h4>THINGS WITH<br />A SECOND LIFE</h4>
              <div className="columns">
                <p>Objects hold evidence: pressure, use, repair. We asked six designers to choose one material they believe will outlive the culture that produced it.</p>
                <p>The answers move from salvaged aluminium to deadstock nylon, from paper waste to hand-worked steel. Not a forecast. A record of intent.</p>
              </div>
              <blockquote>“A material becomes radical when its use is reconsidered.”</blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="objects cream-section" id="objects">
        <SectionHead index="05" title="Objects in circulation" note="The identity leaves the page." />
        <div className="merch-stage">
          <div className="tee-card">
            <div className="garment tee">
              <div className="sleeve left" /><div className="sleeve right" />
              <Mark />
              <strong>NO FIXED<br />FREQUENCY</strong>
              <small>VANTA® / TRANSMISSION 001</small>
            </div>
            <p><b>01 / SIGNAL TEE</b><br />420GSM recycled cotton<br />Oversized / Edition 100</p>
          </div>
          <div className="hoodie-card">
            <div className="garment hoodie">
              <div className="hood" />
              <div className="sleeve left" /><div className="sleeve right" />
              <div className="hoodie-bars">{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div>
              <span>VANTA / 001</span>
            </div>
            <p><b>02 / OPEN SIGNAL HOOD</b><br />Brushed black fleece<br />Reflective transfer</p>
          </div>
          <div className="object-details">
            <div className="tote">
              <div className="handle" />
              <Wordmark compact />
              <b>CULTURE<br />WITHOUT<br />PERMISSION.</b>
            </div>
            <div className="stickers">
              <span className="sticker-round">V</span>
              <span className="sticker-long">BREAK THE PATTERN</span>
              <span className="sticker-v">VANTA®</span>
            </div>
          </div>
        </div>
        <div className="packaging">
          <img src={`${import.meta.env.BASE_URL}images/vanta-materials.jpg`} alt="Packaging material palette" />
          <div className="package-copy">
            <span className="label">Edition packaging / 001—100</span>
            <h3>MADE TO BE<br />OPENED.<br /><i>NOT KEPT.</i></h3>
            <p>Uncoated board, black glassine, fluorescent closure tape and a numbered object card. No lamination. No unnecessary permanence.</p>
          </div>
          <div className="package-label"><Mark dark /><span>OBJECT 01<br />EDITION 043 / 100<br />OPEN SIGNAL SERIES</span></div>
        </div>
      </section>

      <section className="campaign black-section" id="campaign">
        <SectionHead index="06" title="Launch transmission" note="A campaign designed to mutate." />
        <div className="campaign-lead">
          <div><span>48H / CITYWIDE</span><h3>THE SIGNAL<br />IS <i>OPEN.</i></h3></div>
          <p>A release sequence across social, street and space. Each format reveals a fragment. The complete message only exists at the event.</p>
        </div>
        <div className="social-grid">
          <div className="social social-type"><span>@VANTA.WORLD</span><h4>NO<br />FIXED<br />FREQ—<br />UENCY</h4><small>24.10.25 / 22:00</small></div>
          <div className="social social-image"><img src={`${import.meta.env.BASE_URL}images/vanta-crowd.jpg`} alt="" /><Wordmark compact /><b>TRANSMISSION<br />BEGINS IN 48H</b></div>
          <div className="social social-mark"><Mark /><div className="signal-mini">{Array.from({ length: 12 }).map((_, i) => <i key={i} />)}</div><b>LOCATION<br />UNLOCKED<br />21:00</b></div>
          <div className="story">
            <img src={`${import.meta.env.BASE_URL}images/vanta-portrait.jpg`} alt="" />
            <div className="story-ui"><span>VANTA / 00:12</span><b>THIS IS<br />NOT AN<br />INVITATION.</b><small>SWIPE TO INTERRUPT →</small></div>
          </div>
        </div>
      </section>

      <section className="guidelines cream-section">
        <SectionHead index="07" title="Operating principles" note="Consistency without uniformity." />
        <div className="rules">
          <article><span>01 / LOGO</span><div className="clearspace"><Mark dark /></div><h3>Give it room.</h3><p>Minimum clear space equals the width of the signal cut. Never stretch, outline or contain the mark.</p></article>
          <article><span>02 / COMPOSITION</span><div className="rule-grid"><i /><i /><i /><i /><i /><i /></div><h3>Use the grid.<br />Then interrupt it.</h3><p>Build on six or twelve columns. Break one alignment only when it creates meaning.</p></article>
          <article><span>03 / PHOTOGRAPHY</span><div className="rule-photo"><img src={`${import.meta.env.BASE_URL}images/vanta-portrait.jpg`} alt="" /><b>HUMAN<br />DIRECT<br />UNPOLISHED</b></div><h3>Document, don’t decorate.</h3><p>Hard light, real spaces, direct presence. Never use lifestyle gloss or imitation nostalgia.</p></article>
          <article><span>04 / SIGNAL COLOUR</span><div className="lime-field">5—15%</div><h3>Lime is punctuation.</h3><p>Use signal lime at five to fifteen percent of a composition. It should direct, not dominate.</p></article>
        </div>
      </section>

      <footer>
        <div className="footer-top"><Wordmark /><Mark /></div>
        <div className="footer-message">CULTURE DOESN’T ASK.<br /><i>NEITHER DO WE.</i></div>
        <div className="footer-meta"><span>VANTA® / INDEPENDENT CULTURAL PLATFORM</span><span>CREATIVE DIRECTION / IDENTITY / CAMPAIGN / 2025</span><a href="#top">BACK TO SIGNAL ↑</a></div>
      </footer>
    </main>
  )
}

export default App
