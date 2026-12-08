import { useEffect, useState } from "react";

const navItems = [
  ["01", "Premise", "premise"],
  ["02", "Identity", "identity"],
  ["03", "System", "system"],
  ["04", "Applications", "applications"],
  ["05", "Guidelines", "guidelines"],
];

function Mark({ inverse = false }: { inverse?: boolean }) {
  return (
    <svg aria-label="Nocturne aperture symbol" className="mark" viewBox="0 0 100 100" role="img">
      <circle cx="50" cy="50" r="43" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M30 87.2A43 43 0 0 0 30 12.8C47 30 47 70 30 87.2Z"
        fill={inverse ? "var(--ink)" : "currentColor"}
      />
      <circle cx="50" cy="50" r="2.8" fill="var(--acid)" />
    </svg>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
      <span>NOCTURNE® / 2025</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <button className="header-brand" onClick={() => scrollTo("top")} aria-label="Back to top">
          N<sup>●</sup>
        </button>
        <div className="header-meta">
          <span>Institute for Culture after Dark</span>
          <span>45.5019° N / 73.5674° W</span>
        </div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Index"} <span>{menuOpen ? "×" : "+"}</span>
        </button>
      </header>

      <nav className={`menu-panel ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-mark">
          <Mark inverse />
        </div>
        {navItems.map(([num, label, id]) => (
          <button key={id} onClick={() => scrollTo(id)}>
            <span>{num}</span>
            <strong>{label}</strong>
            <span>↘</span>
          </button>
        ))}
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker">Experimental institution / Montréal — Est. MMXXV</div>
        <div className="hero-orbit" aria-hidden="true" />
        <h1>
          NOCTU<span>R</span>NE
        </h1>
        <div className="hero-bottom">
          <p>Art / Science / Sound / Imagination</p>
          <p>
            A visual identity for the hours
            <br />
            in which certainty dissolves.
          </p>
          <span className="scroll-cue">Scroll to enter ↓</span>
        </div>
      </section>

      <section className="premise section-pad" id="premise">
        <SectionLabel number="01">The premise</SectionLabel>
        <div className="premise-grid">
          <h2>We study what becomes visible in the dark.</h2>
          <div className="premise-copy">
            <p>
              NOCTURNE is an experimental cultural institution where artists, scientists, musicians
              and the public examine the unknown together.
            </p>
            <p>
              The identity rejects the familiar language of the future. Instead, it finds tension
              between precision and intuition: the observatory and the dream, the archive and the
              afterimage.
            </p>
          </div>
        </div>
        <div className="strategy-grid">
          <article>
            <span>Philosophy</span>
            <h3>Darkness is not an absence. It is a condition for discovery.</h3>
          </article>
          <article>
            <span>Position</span>
            <h3>A nocturnal laboratory for the culturally curious.</h3>
          </article>
          <article>
            <span>Audience</span>
            <h3>Restless minds, boundary-crossers, and seekers of new sensation.</h3>
          </article>
          <article>
            <span>Voice</span>
            <h3>Radical, exacting, enigmatic, and generous.</h3>
          </article>
        </div>
      </section>

      <section className="identity" id="identity">
        <SectionLabel number="02">Identity</SectionLabel>
        <div className="logo-stage">
          <div className="logo-title">
            <span>Primary wordmark</span>
            <div className="wordmark">
              NOCTU<span>R</span>NE
            </div>
          </div>
          <div className="logo-rationale">
            <span className="big-num">04:17</span>
            <p>
              The wordmark is interrupted at its centre. The rotated R acts as a visual hinge: a
              familiar form crossing into an altered state.
            </p>
          </div>
        </div>
        <div className="mark-system">
          <div className="mark-large">
            <Mark />
          </div>
          <div className="mark-notes">
            <h3>The aperture</h3>
            <p>
              Neither moon nor eye. The symbol records the threshold between observation and
              imagination. A single signal point remains fixed while the surrounding form changes.
            </p>
            <div className="mark-sizes">
              {[72, 48, 24].map((size) => (
                <div key={size}>
                  <Mark />
                  <span>{size}px</span>
                </div>
              ))}
            </div>
          </div>
          <div className="responsive-marks">
            <div className="lockup vertical">
              <Mark />
              <b>NOCTURNE</b>
              <small>Institute for Culture after Dark</small>
            </div>
            <div className="lockup compact">
              <Mark />
              <b>NCTRN</b>
            </div>
          </div>
        </div>
      </section>

      <section className="type-section section-pad" id="system">
        <SectionLabel number="03A">Typographic system</SectionLabel>
        <div className="type-display">
          <span className="type-caption">Display / Instrument Serif</span>
          <div className="specimen">
            After
            <br />
            <i>dark,</i>
            <br />
            ideas glow.
          </div>
          <div className="type-details">
            <span>72–180 pt</span>
            <span>−4% tracking</span>
            <span>90% leading</span>
          </div>
        </div>
        <div className="type-lower">
          <div className="alphabet">
            <span>Editorial / Source Serif 4</span>
            <p>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</p>
          </div>
          <div className="technical-type">
            <span>Technical / IBM Plex Mono</span>
            <p>OBSERVATION 028</p>
            <p>21:00—04:00 UTC−04</p>
            <p>LIGHT / MATTER / SIGNAL</p>
          </div>
        </div>
      </section>

      <section className="colour-section">
        <SectionLabel number="03B">Chromatic system</SectionLabel>
        <div className="colour-grid">
          <div className="swatch swatch-ink">
            <b>Night Ink</b>
            <span>#10110F</span>
          </div>
          <div className="swatch swatch-paper">
            <b>Archive</b>
            <span>#E9E4D8</span>
          </div>
          <div className="swatch swatch-acid">
            <b>Signal</b>
            <span>#C7FF1A</span>
          </div>
          <div className="swatch swatch-red">
            <b>Infrared</b>
            <span>#FF4B35</span>
          </div>
        </div>
        <p className="colour-note">
          Archive and Night Ink carry information. Signal marks moments of discovery. Infrared is
          reserved for temporal data and calls to action.
        </p>
      </section>

      <section className="image-language">
        <div className="image-panel">
          <img src={`${import.meta.env.BASE_URL}assets/nocturne-photogram.jpg`} alt="Orbital scientific photogram" />
          <div className="image-data">FIG. 01 / CELESTIAL AFTERIMAGE / SILVER GELATIN</div>
        </div>
        <div className="image-copy">
          <SectionLabel number="03C">Image language</SectionLabel>
          <h2>
            Evidence,
            <br />
            not decoration.
          </h2>
          <p>
            Images behave like found records: high contrast, tightly cropped and materially present.
            Technical captions anchor the intangible in observable fact.
          </p>
          <div className="treatment-list">
            <span>01 / Monochrome source</span>
            <span>02 / Hard crop</span>
            <span>03 / Visible grain</span>
            <span>04 / Data annotation</span>
          </div>
        </div>
      </section>

      <section className="poster-section section-pad" id="applications">
        <SectionLabel number="04A">Exhibition posters</SectionLabel>
        <div className="section-intro">
          <h2>
            One system.
            <br />
            Three frequencies.
          </h2>
          <p>
            Each poster changes rhythm without changing voice. The grid remains constant while
            image, scale, and typographic pressure shift with the subject.
          </p>
        </div>
        <div className="poster-grid">
          <article className="poster poster-one">
            <div className="poster-top">
              NOCTURNE <span>N°001</span>
            </div>
            <h3>
              THE
              <br />
              SHAPE
              <br />
              OF
              <br />
              DARK
            </h3>
            <div className="poster-orbit" />
            <p>
              GROUP EXHIBITION
              <br />
              22.09—17.12.25
              <br />
              21:00 UNTIL LATE
            </p>
          </article>
          <article className="poster poster-two">
            <img src={`${import.meta.env.BASE_URL}assets/nocturne-photogram.jpg`} alt="" />
            <div className="poster-top">
              NOCTURNE <span>N°002</span>
            </div>
            <h3>
              OTHER
              <br />
              SUNS
            </h3>
            <p>
              LIGHT AS MATTER
              <br />
              ANA MENDIETA / JAMES TURRELL
              <br />
              RINKO KAWAUCHI + MORE
            </p>
          </article>
          <article className="poster poster-three">
            <div className="poster-top">
              NOCTURNE <span>N°003</span>
            </div>
            <div className="signal-dot" />
            <h3>
              LISTENING
              <br />
              TO THE
              <br />
              <i>VOID</i>
            </h3>
            <p>
              SPATIAL SOUND / 7 ACTS
              <br />
              FRIDAY 31 OCTOBER
              <br />
              DOORS 23:30
            </p>
          </article>
        </div>
      </section>

      <section className="publication-section">
        <SectionLabel number="04B">Editorial publication</SectionLabel>
        <div className="book-scene">
          <div className="book-shadow" />
          <article className="book-page book-left">
            <span className="folio">06</span>
            <h3>
              Notes on
              <br />
              <i>dark matter</i>
            </h3>
            <div className="book-columns">
              <p>
                The universe is full of things we cannot see. The visible is simply a fraction, a
                brief concession made by matter to the eye.
              </p>
              <p>
                We build instruments to extend our senses, then discover that certainty retreats at
                precisely the speed of our approach.
              </p>
            </div>
            <span className="book-credit">Essay / Dr. Salomé Park</span>
          </article>
          <article className="book-page book-right">
            <img src={`${import.meta.env.BASE_URL}assets/nocturne-photogram.jpg`} alt="Photogram in editorial spread" />
            <div className="book-overlay">96%</div>
            <span className="folio">07</span>
            <span className="book-caption">Est. invisible mass / Observation 04</span>
          </article>
        </div>
        <div className="publication-meta">
          <span>Issue N°01 / 168 × 240 mm</span>
          <span>112 pages / uncoated stock / exposed binding</span>
        </div>
      </section>

      <section className="ephemera-section section-pad">
        <SectionLabel number="04C">Institutional matter</SectionLabel>
        <div className="ephemera-stage">
          <div className="letterhead">
            <b>NOCTURNE</b>
            <span>
              INSTITUTE FOR
              <br />
              CULTURE AFTER DARK
            </span>
            <Mark />
            <p>
              14, rue de l’Aube
              <br />
              Montréal, QC H2X 2T4
              <br />
              <br />
              nocturne.institute
              <br />
              +1 514 555 0417
            </p>
          </div>
          <div className="business-card card-front">
            <Mark />
            <b>N</b>
          </div>
          <div className="business-card card-back">
            <b>ÉLISE MORIN</b>
            <p>
              ARTISTIC DIRECTOR
              <br />
              E.MORIN@NOCTURNE.INSTITUTE
            </p>
            <span>
              45.5019° N<br />
              73.5674° W
            </span>
          </div>
          <div className="ticket">
            <div className="ticket-main">
              <span>ADMIT / 01</span>
              <h3>
                LISTENING
                <br />
                TO THE VOID
              </h3>
              <p>
                31.10.25 / 23:30
                <br />
                HALL 02 / ENTRY C
              </p>
            </div>
            <div className="ticket-stub">
              N°
              <br />
              <b>0417</b>
              <span>NOCTURNE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="merch-section">
        <SectionLabel number="04D">Objects and editions</SectionLabel>
        <div className="merch-grid">
          <div className="tote">
            <div className="tote-handle" />
            <div className="tote-body">
              <Mark />
              <span>
                CARRY
                <br />
                THE
                <br />
                UNKNOWN
              </span>
            </div>
          </div>
          <div className="vinyl">
            <div className="record" />
            <div className="sleeve">
              <small>NOCTURNE EDITIONS / N°01</small>
              <h3>
                FIELD
                <br />
                <i>RECORDINGS</i>
                <br />
                FROM
                <br />
                NOWHERE
              </h3>
              <span>33⅓ RPM</span>
            </div>
          </div>
          <div className="box">
            <div className="box-top">
              <Mark />
              <b>NOCTURNE</b>
            </div>
            <div className="box-side">AN EXPERIMENT IN ATTENTION / EDITION OF 250</div>
          </div>
        </div>
      </section>

      <section className="social-section section-pad">
        <SectionLabel number="04E">Social campaign</SectionLabel>
        <div className="social-grid">
          <article className="social-card social-a">
            <span>LIVE / 23:47</span>
            <div className="pulse" />
            <h3>
              TUNE
              <br />
              INTO
              <br />
              THE
              <br />
              <i>DARK</i>
            </h3>
            <small>NOCTURNE.RADIO</small>
          </article>
          <article className="social-card social-b">
            <img src={`${import.meta.env.BASE_URL}assets/nocturne-photogram.jpg`} alt="" />
            <span>
              LOOK
              <br />
              AGAIN.
            </span>
            <small>NEW EXHIBITION / 22.09.25</small>
          </article>
          <article className="social-card social-c">
            <span className="social-num">03</span>
            <h3>
              NIGHT
              <br />
              SCHOOL
            </h3>
            <p>What can darkness teach us about seeing?</p>
            <small>LECTURE / THURSDAY / 20:00</small>
          </article>
          <article className="social-card social-d">
            <Mark inverse />
            <span>
              OPEN
              <br />
              21:00—04:00
            </span>
          </article>
        </div>
      </section>

      <section className="guidelines-section" id="guidelines">
        <SectionLabel number="05">Guidelines</SectionLabel>
        <div className="guidelines-head">
          <h2>
            Control the system.
            <br />
            <i>Keep the mystery.</i>
          </h2>
          <span>IDENTITY STANDARD / v1.0</span>
        </div>
        <div className="rules-grid">
          <article>
            <span>01</span>
            <h3>Begin with restraint.</h3>
            <p>Use empty space as an active element, never as an area to fill.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Break one expectation.</h3>
            <p>Every composition needs one deliberate interruption: a crop, a turn, a signal.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Let type carry meaning.</h3>
            <p>Typography is the primary voice. Image is evidence, not atmosphere.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Annotate precisely.</h3>
            <p>Dates, locations, credits and data are always factual, ordered and aligned.</p>
          </article>
        </div>
        <div className="clearspace">
          <div className="measure measure-top">1×</div>
          <div className="measure measure-side">1×</div>
          <div className="clearspace-mark">
            <Mark />
            <b>NOCTURNE</b>
          </div>
          <span>MINIMUM CLEAR SPACE = SYMBOL RADIUS</span>
        </div>
      </section>

      <footer>
        <div className="footer-logo">
          NOCTU<span>R</span>NE
        </div>
        <div className="footer-grid">
          <p>
            A cultural institution
            <br />
            for the unknowable.
          </p>
          <p>
            Montréal, Québec
            <br />
            45.5019° N / 73.5674° W
          </p>
          <p>
            Identity concept
            <br />
            2025 / Edition 01
          </p>
          <button onClick={() => scrollTo("top")}>Return to darkness ↑</button>
        </div>
      </footer>
    </main>
  );
}

export default App;
