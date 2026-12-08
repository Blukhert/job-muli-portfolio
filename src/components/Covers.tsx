/* Original, code-drawn project cover mockups (no stock imagery). */
export function Cover({ id }: { id: string }) {
  const C = { aether: Aether, mzinger: Mzinger, mtaani: Mtaani, agriopen: AgriOpen, 'kazi-radar': KaziRadar, chronos: Chronos, 'resonant-forms': Resonant, aphelion: Aphelion, nocturne: Nocturne, vanta: Vanta, solace: Solace }[id] ?? Mzinger
  return <div className="absolute inset-0 overflow-hidden"><C /></div>
}

function Aether() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#10100f] text-[#e9e5da]">
      <img src="/images/issue-001.png" alt="ÆTHER magazine cover artwork" className="absolute inset-0 size-full object-cover object-[50%_44%] opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#10100f]/20 via-transparent to-[#10100f]/75" />
      <div className="absolute inset-x-[5%] top-[6%] flex justify-between border-b border-white/50 pb-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] sm:text-[0.65rem]">
        <span>Independent Science / Art / Culture</span><span>Issue 001</span>
      </div>
      <p className="absolute inset-x-[4%] top-[12%] font-serif text-[clamp(3.5rem,14vw,11rem)] leading-none tracking-[-0.09em]">ÆTHER</p>
      <div className="absolute bottom-[7%] left-[5%]">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em]">The universe within</span>
        <p className="mt-2 max-w-[70%] font-serif text-[clamp(1.5rem,5vw,4rem)] leading-[0.86] tracking-[-0.04em]">THE ART OF SEEING BEYOND.</p>
      </div>
      <span className="absolute bottom-[7%] right-[5%] size-3 rounded-full bg-[#e6402c]" />
    </div>
  )
}

function Mzinger() {
  return <img src="/mzinger/mobile.jpg" alt="Mzinger app screens" className="absolute inset-0 size-full object-cover" />
}

function Mtaani() {
  return <img src="/mtaani/marketplace.jpg" alt="MTAANI marketplace" className="absolute inset-0 size-full object-cover" />
}

function AgriOpen() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-white">
      <img src="/agriopen/logo.png" alt="AgriOpen logo" className="w-[70%] max-w-[560px] object-contain" />
    </div>
  )
}

function KaziRadar() {
  return <img src="/kazi-radar/mockup.jpg" alt="Kazi Radar on desktop, laptop and phone" className="absolute inset-0 size-full object-cover object-[58%_50%]" />
}

function Chronos() {
  return (
    <div className="absolute inset-0 bg-[#08090d]">
      <div className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2, 3].map(i => <div key={i} className="absolute rounded-full border border-[#b99aff]/30" style={{ inset: `${-i * 22}%` }} />)}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,#f3f1ec,#b99aff_38%,#1a1536_72%)] shadow-[0_0_80px_rgba(185,154,255,0.35)]" />
        <i className="absolute -top-[3%] left-[48%] size-2 rounded-full bg-[#70d6e8]" />
        <i className="absolute -right-[22%] top-[58%] size-1.5 rounded-full bg-[#f3f1ec]" />
      </div>
      <p className="absolute bottom-[8%] left-[6%] font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#f3f1ec]/60">Chronos / Interactive study</p>
    </div>
  )
}

function Resonant() {
  return (
    <div className="absolute inset-0 bg-[#d8ff3e] text-[#181713]">
      <div className="absolute inset-x-0 top-1/2 h-px bg-[#181713]/25" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-[#181713]/25" />
      <p className="absolute left-[6%] top-[22%] font-display text-[clamp(1.6rem,7vw,5.4rem)] font-bold leading-none tracking-[-0.06em]">RESONANT</p>
      <p className="absolute bottom-[22%] right-[6%] font-display text-[clamp(1.6rem,7vw,5.4rem)] font-bold leading-none tracking-[-0.06em]">FORMS</p>
      <div className="absolute left-1/2 top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2].map(i => <div key={i} className="absolute rounded-full border border-[#181713]" style={{ inset: `${i * 16}%`, opacity: 1 - i * 0.25 }} />)}
        <div className="absolute inset-[34%] grid place-items-center rounded-full bg-[#181713] font-display text-[clamp(0.9rem,3vw,2.2rem)] font-bold text-[#d8ff3e]">64</div>
        <i className="absolute left-[2%] top-[56%] size-[7%] rounded-full bg-[#ff4d21]" />
      </div>
      <p className="absolute bottom-[7%] left-[6%] font-mono text-[0.6rem] uppercase tracking-[0.3em] opacity-70">01 Pulse / 02 Tension / 03 Release</p>
    </div>
  )
}

function Aphelion() {
  return (
    <div className="absolute inset-0 bg-[#f2efe9] text-[#111110]">
      <div className="absolute inset-x-[5%] top-[10%] flex items-center justify-between border-b border-[#111110] pb-2 font-mono text-[0.6rem] uppercase tracking-[0.25em]">
        <span><b className="mr-2 inline-block size-1.5 bg-[#e63926]" />Aphelion // 00</span><span>Act 01 / 05</span>
      </div>
      <p className="absolute left-[5%] top-[24%] font-display text-[clamp(2.4rem,11vw,8.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.06em]">Aphelion</p>
      <p className="absolute left-[5%] top-[56%] font-display text-[clamp(1.2rem,5vw,3.6rem)] font-bold uppercase leading-none tracking-[-0.05em]"><span className="text-[#e63926]">// 00</span> Orbital study</p>
      <svg viewBox="0 0 200 120" className="absolute bottom-[8%] right-[5%] w-[34%]" aria-hidden="true">
        <ellipse cx="100" cy="60" rx="92" ry="44" transform="rotate(-18 100 60)" fill="none" stroke="#111110" strokeWidth="0.8" />
        <line x1="22" y1="86" x2="178" y2="34" stroke="#e63926" strokeWidth="0.6" />
        <circle cx="100" cy="60" r="3" fill="none" stroke="#111110" strokeWidth="0.8" />
        <circle cx="170" cy="36" r="6" fill="#e63926" />
      </svg>
      <p className="absolute bottom-[8%] left-[5%] font-mono text-[0.6rem] uppercase tracking-[0.25em] opacity-70">Kinetic type / Physics / Timing</p>
    </div>
  )
}

function Nocturne() {
  return (
    <div className="absolute inset-0 bg-[#10110f] text-[#e9e4d8]">
      <div className="absolute inset-x-[5%] top-[9%] flex justify-between font-mono text-[0.6rem] uppercase tracking-[0.25em] opacity-70"><span>Institute for Culture after Dark</span><span>N°001</span></div>
      <div className="absolute left-[60%] top-[18%] aspect-square w-[34%]">
        <div className="absolute inset-0 rounded-full border border-[#e9e4d8]/70" />
        <div className="absolute inset-[18%] rounded-full border border-[#e9e4d8]/40" />
        <i className="absolute left-[46%] top-[8%] size-[8%] rounded-full bg-[#c7ff1a]" />
      </div>
      <p className="absolute bottom-[14%] left-[5%] font-display text-[clamp(2.2rem,10.5vw,8rem)] font-bold uppercase leading-[0.85] tracking-[-0.05em]">
        Noctu<span className="inline-block rotate-90 text-[#c7ff1a]">R</span>ne
      </p>
      <p className="absolute bottom-[6%] left-[5%] font-mono text-[0.6rem] uppercase tracking-[0.25em] opacity-70">Art / Science / Sound / Imagination</p>
    </div>
  )
}

function Vanta() {
  const bars = [62, 78, 54, 90, 70, 84, 58, 76]
  return (
    <div className="absolute inset-0 bg-[#101010] text-[#ebe9e1]">
      <div className="absolute inset-x-[5%] top-[9%] flex justify-between font-mono text-[0.6rem] uppercase tracking-[0.25em] opacity-70"><span>A cultural operating system</span><span>Issue 001</span></div>
      <div className="absolute right-[6%] top-[22%] flex h-[42%] items-end gap-[3%]">
        {bars.map((h, i) => <i key={i} className={`block w-[0.55rem] sm:w-3 ${i === 4 ? 'bg-[#c7ff18]' : 'bg-[#ebe9e1]/80'}`} style={{ height: `${h}%`, transform: i === 4 ? 'translateY(-14%)' : undefined }} />)}
      </div>
      <p className="absolute bottom-[15%] left-[5%] font-display text-[clamp(2.6rem,12.5vw,9.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em]">Vanta</p>
      <p className="absolute bottom-[6%] left-[5%] font-mono text-[0.6rem] uppercase tracking-[0.25em] text-[#c7ff18]">Culture without permission</p>
    </div>
  )
}

function Solace() {
  return <img src="/solace/images/solace-ritual.jpg" alt="SOLACE fragrance, candle and ritual objects on stone" className="absolute inset-0 size-full object-cover" />
}
