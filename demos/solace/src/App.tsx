import { useEffect, useState } from "react";

const concepts = [
  {
    number: "01",
    title: "The world\ncan wait.",
    copy: "A fragrance composed for the space between one moment and the next.",
    image: `${import.meta.env.BASE_URL}images/solace-fragrance.jpg`,
    className: "concept--light",
    label: "Still / 01 — Eau de parfum",
  },
  {
    number: "02",
    title: "Leave the\nnoise behind.",
    copy: "Not an escape from the world. A gentler way to return to it.",
    image: `${import.meta.env.BASE_URL}images/solace-stillness.jpg`,
    className: "concept--human",
    label: "The art of slowing down",
  },
  {
    number: "03",
    title: "Nothing.\nBeautifully.",
    copy: "Light. Breathe. Let the room become your own again.",
    image: `${import.meta.env.BASE_URL}images/solace-candle.jpg`,
    className: "concept--dark",
    label: "Ember / 02 — Scented candle",
  },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`wordmark${light ? " wordmark--light" : ""}`}>
      SOLACE<span className="wordmark__dot">.</span>
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height ? window.scrollY / height : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <main>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="site-header">
        <a href="#top" aria-label="SOLACE home">
          <Wordmark />
        </a>
        <p className="header-project">Campaign case study / 2025</p>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          {menuOpen ? "Close" : "Index"}
          <span className="menu-line" />
        </button>
        <nav id="site-menu" className={`menu-panel${menuOpen ? " is-open" : ""}`}>
          {[
            ["01", "Strategy", "#strategy"],
            ["02", "Campaign", "#campaign"],
            ["03", "Applications", "#applications"],
            ["04", "System", "#system"],
          ].map(([n, label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>{n}</span>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <img
          className="hero__image"
          src={`${import.meta.env.BASE_URL}images/solace-stillness.jpg`}
          alt="A quiet morning moment overlooking a garden and distant city"
        />
        <div className="hero__shade" />
        <div className="hero__topline">
          <span>Integrated campaign</span>
          <span>Premium lifestyle &amp; wellness</span>
        </div>
        <div className="hero__copy">
          <p>SOLACE presents</p>
          <h1>
            Find your own
            <br />
            <em>stillness.</em>
          </h1>
        </div>
        <div className="hero__footer">
          <p>In a world that never stops moving, create a moment that belongs only to you.</p>
          <a href="#strategy">
            Discover the campaign <span>↓</span>
          </a>
        </div>
        <span className="hero__issue">01 / 12</span>
      </section>

      <section className="intro section-pad" id="strategy">
        <div className="intro__label">
          <Eyebrow>01 — The opportunity</Eyebrow>
          <span className="vertical-rule" />
          <p>Strategy before style</p>
        </div>
        <div className="intro__content">
          <h2>Luxury has been loud for long enough.</h2>
          <div className="intro__details">
            <p className="intro__lead">
              SOLACE reframes wellness not as self-improvement, but as self-possession: the rare
              ability to be fully present in an ordinary moment.
            </p>
            <div className="brief-grid">
              <div>
                <span>Challenge</span>
                <p>Build desire in a category crowded with borrowed codes of luxury.</p>
              </div>
              <div>
                <span>Audience</span>
                <p>Design-conscious urbanists seeking substance over status.</p>
              </div>
              <div>
                <span>Strategy</span>
                <p>Make stillness feel not passive, but powerfully intentional.</p>
              </div>
              <div>
                <span>Promise</span>
                <p>Your time, your space, your ritual—returned to you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto__image-wrap">
          <img src={`${import.meta.env.BASE_URL}images/solace-ritual.jpg`} alt="SOLACE fragrance, candle and ritual objects" />
          <span className="image-note">Objects for intentional living</span>
        </div>
        <div className="manifesto__copy">
          <Eyebrow>02 — Creative concept</Eyebrow>
          <p className="manifesto__kicker">The art of slowing down</p>
          <h2>
            The moment
            <br />
            <em>after</em> the noise.
          </h2>
          <p>
            We never picture wellness in performance. Instead, every frame captures its residue: a
            curtain still moving, a candle just extinguished, a body no longer rushing. Motion is
            implied. Stillness is felt.
          </p>
        </div>
      </section>

      <section className="campaign" id="campaign">
        <div className="campaign__heading section-pad">
          <Eyebrow>03 — Hero campaign</Eyebrow>
          <h2>Three ways to pause.</h2>
          <p>One visual narrative, moving from the world outside to the ritual within.</p>
        </div>
        <div className="concepts">
          {concepts.map((concept) => (
            <article className={`concept ${concept.className}`} key={concept.number}>
              <img src={concept.image} alt="" />
              <div className="concept__wash" />
              <div className="concept__meta">
                <span>{concept.number} / 03</span>
                <span>{concept.label}</span>
              </div>
              <div className="concept__copy">
                <h3>
                  {concept.title.split("\n").map((line, i) => (
                    <span key={i}>{line}</span>
                  ))}
                </h3>
                <p>{concept.copy}</p>
              </div>
              <Wordmark light={concept.number !== "01"} />
            </article>
          ))}
        </div>
      </section>

      <section className="print section-pad" id="applications">
        <div className="section-title">
          <Eyebrow>04 — Print / editorial</Eyebrow>
          <h2>Stillness, in sequence.</h2>
          <p>
            A three-page magazine narrative rewards the turn: anticipation, human pause, product
            resolution.
          </p>
        </div>
        <div className="magazines">
          <article className="magazine magazine--type">
            <span>01</span>
            <Wordmark />
            <h3>Before the day asks anything of you.</h3>
            <p>Find your own stillness.</p>
          </article>
          <article className="magazine magazine--image">
            <img src={`${import.meta.env.BASE_URL}images/solace-stillness.jpg`} alt="" />
            <div className="magazine__overlay">
              <Wordmark light />
              <h3>
                The world
                <br />
                can wait.
              </h3>
            </div>
          </article>
          <article className="magazine magazine--product">
            <img src={`${import.meta.env.BASE_URL}images/solace-fragrance.jpg`} alt="" />
            <div className="magazine__product-copy">
              <span>Still / 01</span>
              <h3>A study in quiet.</h3>
              <p>Cedar leaf · Orris · Pale woods</p>
            </div>
          </article>
        </div>
        <p className="format-caption">Full-page magazine series · 210 × 297 mm</p>
      </section>

      <section className="outdoor">
        <div className="outdoor__intro section-pad">
          <Eyebrow>05 — Outdoor</Eyebrow>
          <p>In the most restless places, the quietest message commands the greatest attention.</p>
        </div>
        <div className="billboard billboard--one">
          <img src={`${import.meta.env.BASE_URL}images/solace-candle.jpg`} alt="" />
          <div className="billboard__copy">
            <h2>Leave the noise behind.</h2>
            <p>EMBER / 02</p>
          </div>
          <Wordmark light />
        </div>
        <div className="billboard billboard--two">
          <div className="billboard__color">
            <Wordmark light />
            <h2>
              Make room
              <br />
              for nothing.
            </h2>
            <p>Find your own stillness.</p>
          </div>
          <img src={`${import.meta.env.BASE_URL}images/solace-fragrance.jpg`} alt="" />
        </div>
        <div className="posters-wrap section-pad">
          <article className="poster poster--green">
            <span>01 / Breathe in</span>
            <h3>
              Let the room
              <br />
              exhale.
            </h3>
            <div className="poster__bottom">
              <p>
                EMBER / 02
                <br />
                Scented candle
              </p>
              <Wordmark light />
            </div>
          </article>
          <article className="poster poster--photo">
            <img src={`${import.meta.env.BASE_URL}images/solace-ritual.jpg`} alt="" />
            <div>
              <h3>
                Your time.
                <br />
                Returned to you.
              </h3>
              <Wordmark light />
            </div>
          </article>
          <div className="poster-copy">
            <Eyebrow>Street-level posters</Eyebrow>
            <p>
              At eye level, tactility becomes the invitation. Crops move closer, while language
              becomes more personal.
            </p>
            <span>1189 × 1750 mm / 6-sheet</span>
          </div>
        </div>
      </section>

      <section className="digital section-pad">
        <div className="section-title section-title--light">
          <Eyebrow>06 — Digital ecosystem</Eyebrow>
          <h2>A slower kind of scroll.</h2>
          <p>
            Digital formats preserve the campaign’s pace with restrained reveals and tactile detail.
          </p>
        </div>
        <div className="social-grid">
          <article className="social social--quote">
            <Wordmark light />
            <p>Today’s agenda:</p>
            <h3>Less.</h3>
            <span>Find your own stillness.</span>
          </article>
          <article className="social social--photo">
            <img src={`${import.meta.env.BASE_URL}images/solace-fragrance.jpg`} alt="" />
            <div>
              <span>New / Still 01</span>
              <Wordmark light />
            </div>
          </article>
          <article className="social social--ritual">
            <img src={`${import.meta.env.BASE_URL}images/solace-ritual.jpg`} alt="" />
            <div>
              <h3>
                A ritual
                <br />
                of one.
              </h3>
              <span>Discover the collection →</span>
            </div>
          </article>
        </div>
        <div className="stories">
          <article className="phone-story">
            <img src={`${import.meta.env.BASE_URL}images/solace-stillness.jpg`} alt="" />
            <div className="story-bars">
              <i />
              <i />
              <i />
            </div>
            <Wordmark light />
            <h3>
              Somewhere
              <br />
              between here
              <br />
              and nowhere.
            </h3>
            <span>Hold to pause</span>
          </article>
          <article className="phone-story phone-story--product">
            <img src={`${import.meta.env.BASE_URL}images/solace-fragrance.jpg`} alt="" />
            <Wordmark />
            <div>
              <span>Now introducing</span>
              <h3>STILL / 01</h3>
              <p>Cedar leaf · Orris · Pale woods</p>
              <button>Discover the scent</button>
            </div>
          </article>
          <div className="stories__copy">
            <Eyebrow>Stories / Launch</Eyebrow>
            <h3>Built to interrupt interruption.</h3>
            <p>
              Long dissolves, held frames and deliberately minimal calls to action turn the
              platform’s native urgency into a branded pause.
            </p>
            <span>9:16 / Motion-ready art direction</span>
          </div>
        </div>
        <div className="web-banner">
          <img src={`${import.meta.env.BASE_URL}images/solace-candle.jpg`} alt="" />
          <div className="web-banner__nav">
            <Wordmark light />
            <span>Shop &nbsp; Journal &nbsp; About</span>
          </div>
          <div className="web-banner__copy">
            <span>EMBER / 02</span>
            <h3>Light a quieter room.</h3>
            <button>Explore the ritual</button>
          </div>
          <span className="web-banner__caption">Website hero / 16:9</span>
        </div>
      </section>

      <section className="product section-pad">
        <div className="product__copy">
          <Eyebrow>07 — Product language</Eyebrow>
          <h2>
            Objects with
            <br />
            nothing to prove.
          </h2>
          <p>
            Materials are honest and weighty. Labels read like quiet editorial notes, never
            decoration. Each object earns its place in the frame.
          </p>
          <dl>
            <div>
              <dt>01</dt>
              <dd>Clear architectural glass</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>Forest-glazed ceramic</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>Uncoated ivory stock</dd>
            </div>
            <div>
              <dt>04</dt>
              <dd>Blind-embossed outer cartons</dd>
            </div>
          </dl>
        </div>
        <div className="product__image">
          <img src={`${import.meta.env.BASE_URL}images/solace-ritual.jpg`} alt="SOLACE product collection" />
          <span>Collection No. 01 / The rituals of quiet</span>
        </div>
      </section>

      <section className="system section-pad" id="system">
        <div className="section-title">
          <Eyebrow>08 — Campaign system</Eyebrow>
          <h2>Quiet, made recognisable.</h2>
        </div>
        <div className="system-grid">
          <div className="type-spec">
            <span>Typography</span>
            <p className="type-serif">Aa</p>
            <h3>Editorial contrast</h3>
            <p>Newsreader / Headlines</p>
            <div className="type-sans">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz
            </div>
            <p>Manrope / Utility &amp; detail</p>
          </div>
          <div className="palette">
            <span>Colour</span>
            {[
              ["Warm Ivory", "#ede8dc"],
              ["Sand Beige", "#c8b79f"],
              ["Forest", "#193b32"],
              ["Terracotta", "#9b5945"],
              ["Charcoal", "#222421"],
            ].map(([name, color]) => (
              <div key={name} style={{ background: color }}>
                <span>{name}</span>
                <i>{color}</i>
              </div>
            ))}
          </div>
          <div className="rules">
            <span>Creative rules</span>
            <ol>
              <li>
                <b>Frame the aftermath.</b>
                <p>Suggest motion; photograph the pause that follows.</p>
              </li>
              <li>
                <b>Leave room to breathe.</b>
                <p>Protect at least 30% negative space in every composition.</p>
              </li>
              <li>
                <b>Light naturally.</b>
                <p>One directional source, warm highlights, honest shadow.</p>
              </li>
              <li>
                <b>Say less, precisely.</b>
                <p>One thought per execution. Never explain the image.</p>
              </li>
              <li>
                <b>Place with restraint.</b>
                <p>Wordmark lives on the edge, never at the centre.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="finale">
        <img src={`${import.meta.env.BASE_URL}images/solace-stillness.jpg`} alt="" />
        <div className="finale__shade" />
        <div className="finale__copy">
          <Wordmark light />
          <h2>
            The world keeps moving.
            <br />
            <em>You don’t have to.</em>
          </h2>
          <p>Find your own stillness.</p>
        </div>
        <span>Integrated campaign / 2025</span>
      </section>

      <footer>
        <Wordmark />
        <p>Intentional objects for everyday rituals.</p>
        <a href="#top">Back to the quiet ↑</a>
      </footer>
    </main>
  );
}

export default App;
