import { useEffect, useState } from 'react'

type Cover = {
  issue: string
  season: string
  title: string
  image: string
  lines: string[]
  mode: string
}

const covers: Cover[] = [
  {
    issue: '001',
    season: 'SPRING 2026',
    title: 'THE UNIVERSE WITHIN',
    image: '/images/issue-001.png',
    lines: ['The stellar origin of us', 'A field guide to consciousness', 'Matter remembers'],
    mode: 'dark',
  },
  {
    issue: '002',
    season: 'SUMMER 2026',
    title: 'THE SHAPE OF TIME',
    image: '/images/issue-002.png',
    lines: ['Why clocks disagree', 'Entropy in twelve movements', 'The architecture of now'],
    mode: 'light',
  },
  {
    issue: '003',
    season: 'AUTUMN 2026',
    title: 'BEYOND HUMAN',
    image: '/images/issue-003.png',
    lines: ['After artificial intelligence', 'Who owns imagination?', 'A new anatomy of work'],
    mode: 'light',
  },
  {
    issue: '004',
    season: 'WINTER 2026',
    title: 'THE SILENCE OF SPACE',
    image: '/images/issue-004.png',
    lines: ['Listening for other worlds', 'Notes from the lunar night', 'The beauty of nothing'],
    mode: 'dark',
  },
]

function Masthead({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`masthead ${compact ? 'masthead--compact' : ''}`}>
      <span>Æ</span>THER
    </div>
  )
}

function CoverDesign({ cover, index }: { cover: Cover; index: number }) {
  return (
    <article className={`cover cover--${index + 1} cover--${cover.mode}`}>
      <img src={cover.image} alt="" />
      <div className="cover__veil" />
      <div className="cover__topline">
        <span>INDEPENDENT SCIENCE / ART / CULTURE</span>
        <span>ISSUE {cover.issue}</span>
      </div>
      <Masthead />
      <div className="cover__title">
        <span>{cover.issue}</span>
        <h3>{cover.title}</h3>
      </div>
      <ul className="cover__lines">
        {cover.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="cover__foot">
        <span>{cover.season}</span>
        <span>VOL. I / €18 / £16 / $20</span>
        <i aria-hidden="true" />
      </div>
    </article>
  )
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <p>{children}</p>
    </div>
  )
}

function App() {
  const [activeCover, setActiveCover] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main>
      <div className="progress" style={{ width: `${progress}%` }} />
      <nav className="nav">
        <a href="#top" aria-label="Æther home"><Masthead compact /></a>
        <div className="nav__links">
          <a href="#covers">Covers</a>
          <a href="#issue">Issue 001</a>
          <a href="#system">System</a>
        </div>
        <a className="nav__edition" href="#colophon">Edition / 01</a>
      </nav>

      <header id="top" className="hero">
        <div className="hero__index">A / 001—004</div>
        <div className="hero__orb" aria-hidden="true">
          <div className="hero__orbit" />
          <span>THE ART<br />OF SEEING<br />BEYOND</span>
        </div>
        <div className="hero__title">
          <p>INDEPENDENT SCIENCE, ART &amp; CULTURE</p>
          <h1><span>Æ</span>THER</h1>
        </div>
        <div className="hero__bottom">
          <p>A new publication for the space<br />between what is known and felt.</p>
          <span>EDITORIAL IDENTITY / 2026</span>
          <a href="#covers">EXPLORE THE PUBLICATION <b>↓</b></a>
        </div>
      </header>

      <section className="manifesto">
        <SectionLabel number="00">THE PREMISE</SectionLabel>
        <div className="manifesto__copy">
          <p className="eyebrow">KNOWLEDGE, REFRAMED</p>
          <h2>We look past the visible, toward the structures that quietly shape us.</h2>
          <div className="manifesto__notes">
            <p>ÆTHER is an independent magazine about science as culture: rigorous in evidence, expansive in imagination.</p>
            <p>Each issue begins with one essential question and follows it across laboratories, studios, observatories and inner worlds.</p>
          </div>
        </div>
      </section>

      <section id="covers" className="covers-section">
        <div className="section-head">
          <SectionLabel number="01">THE COVERS</SectionLabel>
          <p>FOUR QUESTIONS.<br />ONE CONTINUOUS INQUIRY.</p>
        </div>
        <div className="cover-stage">
          <div className="cover-stage__meta">
            <span>ISSUE / {covers[activeCover].issue}</span>
            <h2>{covers[activeCover].title}</h2>
            <p>{covers[activeCover].season}</p>
            <div className="cover-picker" aria-label="Choose a cover">
              {covers.map((cover, i) => (
                <button
                  className={activeCover === i ? 'active' : ''}
                  key={cover.issue}
                  onClick={() => setActiveCover(i)}
                  aria-label={`Show issue ${cover.issue}`}
                >
                  {cover.issue}
                </button>
              ))}
            </div>
          </div>
          <div className="cover-feature">
            <CoverDesign cover={covers[activeCover]} index={activeCover} />
            <span className="cover-feature__shadow" />
          </div>
          <p className="cover-stage__note">A recognisable masthead moves with each image—never a stamp, always part of the composition.</p>
        </div>
        <div className="cover-grid">
          {covers.map((cover, i) => (
            <button key={cover.issue} onClick={() => setActiveCover(i)}>
              <CoverDesign cover={cover} index={i} />
              <span>0{i + 1} / {cover.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="issue" className="issue-intro">
        <div className="issue-intro__image">
          <img src="/images/issue-001.png" alt="A human silhouette containing a spiral galaxy" />
        </div>
        <div className="issue-intro__copy">
          <SectionLabel number="02">INSIDE ISSUE 001</SectionLabel>
          <span className="issue-no">ISSUE ONE / 20 PAGES</span>
          <h2>THE<br /><i>UNIVERSE</i><br />WITHIN</h2>
          <p>We are not separate from the cosmos. The calcium in our bones, the oxygen in every breath and the iron moving through our blood were forged by processes that began long before Earth existed.</p>
          <div><span>SPRING 2026</span><span>READING TIME / 47 MIN</span></div>
        </div>
      </section>

      <section className="spreads">
        <div className="spread-caption"><span>PP. 02—03</span><b>OPENING / EDITOR’S LETTER</b><span>ÆTHER 001</span></div>
        <article className="spread spread--editor">
          <div className="page page--dark">
            <Masthead compact />
            <p className="vertical">THE UNIVERSE WITHIN / SPRING 2026</p>
            <div className="editor-quote">“To look inward is not to retreat. It is to discover scale.”</div>
            <span className="page-no">02</span>
          </div>
          <div className="page page--paper editor-letter">
            <p className="kicker">LETTER FROM THE EDITOR</p>
            <h3>Dear<br />curious mind,</h3>
            <div className="columns">
              <p>There is a habit of placing the human on one side and the universe on the other. This issue begins by removing that line. The elements in us carry a history written in stars; the patterns we find in nature return at radically different scales.</p>
              <p>But resemblance is not proof. Throughout these pages, we distinguish the poetic image from the measured fact—because wonder is strongest when it does not need invention. Welcome to ÆTHER.</p>
            </div>
            <p className="signature">Mara Venn <span>EDITOR IN CHIEF</span></p>
            <span className="page-no">03</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 04—05</span><b>CONTENTS / CONTRIBUTORS</b><span>ÆTHER 001</span></div>
        <article className="spread spread--contents">
          <div className="page page--blue">
            <p className="kicker">ISSUE 001</p>
            <h3>CONTENTS</h3>
            <ol>
              <li><span>06</span><b>The Stellar Origin of Us</b><em>Essay / Dr. Amina Vale</em></li>
              <li><span>12</span><b>Conversations in the Dark</b><em>Interview / Ren Okafor</em></li>
              <li><span>16</span><b>A Field Guide to Scale</b><em>Visual Essay / Ilya Moor</em></li>
              <li><span>19</span><b>After the Last Photon</b><em>Closing / N. Salcedo</em></li>
            </ol>
            <span className="page-no">04</span>
          </div>
          <div className="page contents-photo">
            <img src="/images/issue-001.png" alt="" />
            <div className="image-tag">FIG. 001 / INNER COSMOS<br />ILLUSTRATIVE COMPOSITE</div>
            <p>Human scale is not the measure of reality. It is one vantage point among many.</p>
            <span className="page-no light">05</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 06—07</span><b>MAIN FEATURE / OPENING</b><span>ÆTHER 001</span></div>
        <article className="spread spread--feature">
          <div className="page feature-image">
            <img src="/images/issue-001.png" alt="" />
            <div className="feature-image__label">01 / ASTROBIOLOGY</div>
            <span className="page-no light">06</span>
          </div>
          <div className="page page--ink feature-title">
            <p className="kicker">MATTER / MEMORY / SELF</p>
            <h3>THE<br /><i>STELLAR</i><br />ORIGIN<br />OF US</h3>
            <p>How ancient stars became thinking matter.</p>
            <div><span>WORDS / DR. AMINA VALE</span><span>IMAGES / ILYA MOOR</span></div>
            <span className="page-no">07</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 08—09</span><b>FEATURE / LONG READ</b><span>ÆTHER 001</span></div>
        <article className="spread spread--article">
          <div className="page page--paper article-page">
            <header><span>THE UNIVERSE WITHIN</span><span>ÆTHER / 001</span></header>
            <h3>WE CARRY AN ANCIENT CHEMISTRY.</h3>
            <p className="deck">The phrase “we are stardust” is not merely metaphor—but its real story is more precise, and more interesting.</p>
            <div className="text-columns">
              <p><span className="dropcap">H</span>ydrogen, the most abundant element in the human body by number of atoms, formed in the early universe. Carbon and oxygen were later built through nuclear fusion inside stars. Iron was forged in stellar processes and dispersed into space by explosive events.</p>
              <p>Over billions of years, enriched clouds of gas and dust gathered into new stars and planets. On at least one of those worlds, chemistry became biology—and biology eventually became capable of asking where it came from.</p>
              <aside><b>13.8</b><span>BILLION YEARS</span><p>Current best estimate for the age of the universe.</p></aside>
            </div>
            <span className="page-no">08</span>
          </div>
          <div className="page page--paper article-page article-page--annotated">
            <header><span>STELLAR NUCLEOSYNTHESIS</span><span>FACT / 01</span></header>
            <div className="atom-figure" aria-label="Illustrative atomic orbital diagram">
              <span className="nucleus">C</span><i /><i /><i />
              <b className="electron e1" /><b className="electron e2" /><b className="electron e3" />
            </div>
            <div className="annotation a1"><span>01</span> CARBON<br />ATOMIC NO. 6</div>
            <div className="annotation a2"><span>02</span> DIAGRAM IS<br />ILLUSTRATIVE</div>
            <blockquote>“The astonishing fact is not that we resemble the universe. It is that we are continuous with it.”</blockquote>
            <p className="caption">The orbit-like symbol above is a graphic abstraction, not a scale model of electron behaviour.</p>
            <span className="page-no">09</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 10—11</span><b>INFORMATION DESIGN / ELEMENTS</b><span>ÆTHER 001</span></div>
        <article className="spread spread--data">
          <div className="page page--ivory element-page">
            <p className="kicker">ANATOMY OF ORIGIN</p>
            <h3>FOUR ELEMENTS.<br />FOUR HISTORIES.</h3>
            <p className="deck">Approximate fraction of human body mass. Values vary by person and source.</p>
            <div className="element-list">
              <div><b>O</b><span><i style={{ width: '65%' }} />OXYGEN</span><strong>~65%</strong></div>
              <div><b>C</b><span><i style={{ width: '18.5%' }} />CARBON</span><strong>~18.5%</strong></div>
              <div><b>H</b><span><i style={{ width: '9.5%' }} />HYDROGEN</span><strong>~9.5%</strong></div>
              <div><b>N</b><span><i style={{ width: '3.2%' }} />NITROGEN</span><strong>~3.2%</strong></div>
            </div>
            <span className="source">SOURCE: STANDARD PHYSIOLOGY REFERENCES / ROUNDED</span>
            <span className="page-no">10</span>
          </div>
          <div className="page page--red origin-map">
            <p className="kicker">A VERY SHORT HISTORY OF MATTER</p>
            <div className="timeline">
              <div><span>13.8 BYA</span><i /><b>HYDROGEN</b><p>Light nuclei form in the early universe.</p></div>
              <div><span>STELLAR ERAS</span><i /><b>CARBON / OXYGEN</b><p>Fusion builds heavier elements inside stars.</p></div>
              <div><span>4.6 BYA</span><i /><b>SOLAR SYSTEM</b><p>Enriched material gathers around the young Sun.</p></div>
              <div><span>NOW</span><i /><b>YOU, READING</b><p>Ancient matter briefly considers its history.</p></div>
            </div>
            <p className="timeline-note">BYA = BILLION YEARS AGO<br />SEQUENCE SIMPLIFIED FOR EDITORIAL CLARITY</p>
            <span className="page-no">11</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 12—13</span><b>INTERVIEW / CONSCIOUSNESS</b><span>ÆTHER 001</span></div>
        <article className="spread spread--interview">
          <div className="page interview-portrait">
            <img src="/images/issue-003.png" alt="Conceptual synthetic portrait" />
            <div className="interview-name"><span>THE INTERVIEW</span><h3>REN<br />OKAFOR</h3><p>NEUROSCIENTIST / ARTIST</p></div>
            <span className="page-no light">12</span>
          </div>
          <div className="page page--paper interview-copy">
            <header><span>CONVERSATIONS IN THE DARK</span><span>12 / 04 / 2026</span></header>
            <h3>“CONSCIOUSNESS MAY BE LESS LIKE A THING, AND MORE LIKE AN ACT.”</h3>
            <div>
              <p><b>ÆTHER</b> Where does scientific description end and lived experience begin?</p>
              <p><b>OKAFOR</b> The line moves. Science can correlate report, behaviour and neural activity. It can refine the questions. But the first-person fact of experience remains part of what any complete account must explain.</p>
              <p><b>ÆTHER</b> Does art help?</p>
              <p><b>OKAFOR</b> Art does not solve the measurement problem. It lets us hold ambiguity without pretending ambiguity is evidence.</p>
            </div>
            <span className="page-no">13</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 14—15</span><b>DATA / ORDERS OF SCALE</b><span>ÆTHER 001</span></div>
        <article className="spread spread--scale">
          <div className="page page--ink scale-title">
            <p className="kicker">FROM CELL TO COSMOS</p>
            <h3>ORDERS<br />OF <i>SCALE</i></h3>
            <p>Each step right represents a change in characteristic length. Positions are approximate and logarithmic.</p>
            <span className="page-no">14</span>
          </div>
          <div className="page page--ink scale-chart">
            <div className="scale-axis">
              {[
                ['ATOM', '10⁻¹⁰ m', 8],
                ['DNA WIDTH', '2 × 10⁻⁹ m', 18],
                ['CELL', '≈ 10⁻⁵ m', 37],
                ['HUMAN', '≈ 10⁰ m', 57],
                ['EARTH', '1.27 × 10⁷ m', 75],
                ['MILKY WAY', '≈ 10²¹ m', 96],
              ].map(([name, value, left]) => (
                <div key={name as string} style={{ left: `${left}%` }}>
                  <i /><b>{name}</b><span>{value}</span>
                </div>
              ))}
            </div>
            <div className="scale-rings"><i /><i /><i /><i /><i /></div>
            <p>Not to scale visually. Distances are representative, shown to compare orders of magnitude.</p>
            <span className="page-no">15</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 16—17</span><b>PHOTO ESSAY / OBSERVATION</b><span>ÆTHER 001</span></div>
        <article className="spread spread--photoessay">
          <div className="page photoessay-left">
            <img src="/images/issue-004.png" alt="Observatory beneath the Milky Way" />
            <div className="photoessay-title"><span>VISUAL ESSAY / ILYA MOOR</span><h3>THE<br />NIGHT<br /><i>LOOKS</i><br />BACK</h3></div>
            <span className="page-no light">16</span>
          </div>
          <div className="page photoessay-right">
            <img src="/images/issue-004.png" alt="" />
            <p><b>PLATE 04</b> A solitary observatory beneath a constructed night sky. The image is an editorial artwork, not a scientific record.</p>
            <span className="page-no light">17</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 18—19</span><b>SHORT FORM / CLOSING ESSAY</b><span>ÆTHER 001</span></div>
        <article className="spread spread--closing">
          <div className="page page--blue closing-figure">
            <div className="eclipse"><i /></div>
            <p>LIGHT TAKES ABOUT 8 MINUTES 20 SECONDS TO TRAVEL FROM THE SUN TO EARTH.</p>
            <span className="page-no">18</span>
          </div>
          <div className="page page--ivory closing-copy">
            <p className="kicker">THE LAST WORD / N. SALCEDO</p>
            <h3>AFTER THE<br />LAST PHOTON</h3>
            <p className="lead">Every act of seeing is an encounter with the past.</p>
            <div className="text-columns">
              <p>Light requires time. The Moon we see is roughly a second old; the Sun, more than eight minutes. The nearest star beyond it appears as it was over four years ago.</p>
              <p>To observe the universe is to receive a record of departures. Yet this delay is not absence. It is the condition that makes vision possible: the world reaching us, one photon at a time.</p>
            </div>
            <footer>NEXT ISSUE / THE SHAPE OF TIME <span>→</span></footer>
            <span className="page-no">19</span>
          </div>
        </article>

        <div className="spread-caption"><span>PP. 20</span><b>BACK COVER</b><span>ÆTHER 001</span></div>
        <article className="back-cover">
          <div className="back-cover__mark">Æ</div>
          <p>THE ART OF<br />SEEING BEYOND.</p>
          <div className="barcode" aria-label="Decorative barcode"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <small>ÆTHER JOURNAL / ISSUE 001 / PRINTED IN THE EU<br />ISSN 3099–0146 / AETHER-JOURNAL.COM</small>
        </article>
      </section>

      <section id="system" className="system">
        <SectionLabel number="03">THE SYSTEM</SectionLabel>
        <div className="system__title"><h2>PRECISION<br />MEETS <i>WONDER.</i></h2><p>A flexible visual grammar built for evidence, imagination and the productive space between them.</p></div>
        <div className="type-specimen">
          <div><span>DISPLAY / BODONI MODA</span><p>Aa</p><b>THE UNIVERSE<br /><i>WITHIN</i></b></div>
          <div><span>UTILITY / INTER</span><p>Aa</p><b>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />0123456789 / → ↘ +</b></div>
        </div>
        <div className="palette">
          <div className="ink"><span>ÆTHER INK</span><b>#10100F</b></div>
          <div className="ivory"><span>MINERAL</span><b>#E9E5DA</b></div>
          <div className="blue"><span>DEEP FIELD</span><b>#153DCC</b></div>
          <div className="red"><span>SIGNAL</span><b>#E6402C</b></div>
        </div>
        <div className="grid-spec">
          <div className="grid-spec__diagram">{Array.from({ length: 12 }).map((_, i) => <i key={i} />)}<b>12</b><span>COLUMN<br />EDITORIAL GRID</span></div>
          <div><h3>THE PAGE IS<br />A FIELD, NOT<br />A CONTAINER.</h3><p>210 × 280 mm<br />3 mm bleed<br />12-column flexible grid<br />15 mm inner / 18 mm outer margin<br />Baseline rhythm: 4 mm</p></div>
        </div>
      </section>

      <footer id="colophon" className="colophon">
        <Masthead />
        <div><p>CONCEPT / ART DIRECTION / EDITORIAL DESIGN</p><p>ÆTHER STUDIO, 2026</p></div>
        <p>PRINT NOTES<br />CMYK / FOGRA39<br />UNCOATED TEXT / 120 GSM<br />COVER / 270 GSM</p>
        <a href="#top">RETURN TO ORBIT ↑</a>
      </footer>
    </main>
  )
}

export default App
