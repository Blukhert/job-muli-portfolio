export type Project = {
  id: string; title: string; subtitle: string; category: string; filter: string[];
  year: string; role: string; desc: string; type: string; accent: string;
  // Optional per-project case study content. Anything omitted falls back to editable placeholders.
  detail?: Detail
}

export type Detail = {
  challenge?: string; approach?: string; learned?: string; improve?: string
  process?: [string, string][]
  logo?: string
  symbols?: string
  palette?: { name: string; hex: string; use: string }[]
  typeface?: { name: string; sample: string; note: string; family?: string }
  variations?: string[]; listTitle?: string
  embed?: { src: string; title: string; caption?: string }
  images?: { src: string; alt: string; caption?: string; wide?: boolean; narrow?: boolean }[]
  video?: { src: string; poster: string; caption?: string }
}

const agriopenDetail: Detail = {
  challenge: 'Bring agriculture, education and digital innovation together in a single mark: a system for growth and empowerment that turns knowledge into opportunity, and that is institutional enough to stand alongside national and international partners.',
  approach: 'Two intersecting seed forms that also read as a human figure with raised, open arms. The structure is built on circle geometry, with a green and red palette for growth and Kenyan identity, and a clean wordmark in Bahnschrift.',
  learned: 'A logo has to carry several meanings at once without becoming complicated. Building the seed, the human figure and the collaboration shape from one set of circles kept the mark simple and easy to explain. Limiting the palette to green, red, black and white also kept it flexible across digital, print and merchandise.',
  improve: 'Test the mark at small sizes and in one-colour print, and with partners and users, before treating it as final. Extend the identity with a fuller guideline and real application mockups, such as stationery, social media and merchandise.',
  logo: '/agriopen/logo.png',
  symbols: '/agriopen/symbol.png',
  process: [
    ['Concept', 'Fusing agriculture, education, sustainability and openness. Growth in crops, and in knowledge, skills and opportunity.'],
    ['Symbol', 'Three ideas in one form: a seed for agriculture and natural growth, a human figure with open arms for empowerment, and a multi-collaboration shape for transformation.'],
    ['Colour', 'Green for growth and sustainability, red for energy, strength and Kenyan identity, with black and white for clarity and versatility.'],
    ['Typography', 'Bahnschrift, a clean geometric sans-serif chosen for clarity, structure and institutional credibility.'],
    ['Grid and construction', 'Circle geometry, alignment grid and clear space keep the mark balanced and legible at every size.'],
  ],
  palette: [
    { name: 'Green (primary)', hex: '#2E7D32', use: 'Growth, sustainability, agriculture' },
    { name: 'Red', hex: '#C62828', use: 'Energy, strength, Kenyan identity' },
    { name: 'Black', hex: '#000000', use: 'Professionalism, clarity' },
    { name: 'White', hex: '#FFFFFF', use: 'Clarity, versatility' },
  ],
  typeface: { name: 'Bahnschrift', sample: 'AgriOpen', note: 'Readable at all sizes, balanced against the strength of the icon, and forward-thinking in tone.' },
  variations: ['Full-colour primary version', 'Black version for minimal applications', 'Reverse for dark backgrounds', 'Icon-only version for compact use'],
}

const mzingerDetail: Detail = {
  challenge: 'People often want to do something but lack a plan, people to do it with, or timely information about what is already happening. Details scatter across chats, joining feels awkward, hosts have no simple way to find company, and meeting strangers needs clear expectations and usable safety tools.',
  approach: 'Treat a session, a time-bound plan, as the central object, and lead with plans before profiles. Swipe-style discovery keeps browsing quick and playful while a swipe stays a discovery signal and never consent to attend. Approximate public locations, host-controlled joining and safety tools sit in the core mechanics.',
  learned: 'Designing for real-world meetups made the line between interest and commitment the central question. Treating a swipe as a discovery signal, never consent to attend, shaped the card, preview and join states. Safety and privacy, such as approximate public locations, belong in the core mechanics, not in a final polish pass.',
  improve: "Test the swipe flow with real users and give the list view equal weight. Settle the open questions earlier: who can message whom before a join request, how the 18+ rule is enforced, and who sees an I'm Down signal. Design honest empty states for areas where nothing is happening yet.",
  embed: { src: '/mzinger-app/index.html', title: 'Mzinger: interactive prototype', caption: 'Interactive prototype with sample data: explore Discover, swipe, create a session and more' },
  images: [
    { src: '/mzinger/mobile.jpg', alt: 'Mzinger mobile screens: Swipe Discover and Session Coordination', caption: '01 Swipe Discover / 02 Session Coordination', wide: true },
    { src: '/mzinger/desktop.jpg', alt: 'Mzinger on desktop and mobile: Discover home with Starting Soon sessions', caption: 'Discover on web and mobile', wide: true },
  ],
  video: { src: '/mzinger/session.mp4', poster: '/mzinger/session-poster.jpg', caption: 'Session coordination: chat, questions and an explicit Request to Join' },
  process: [
    ['Problem framing', 'Discovery, coordination, social, host and trust friction: five gaps between wanting to do something and actually meeting up.'],
    ['Product principles', 'Plans first, interest is not commitment, local and not invasive, fast to understand, playful and not careless, host and joiner parity.'],
    ['Core model', 'Sessions with NOW, SOON or LATER time windows, plus I\'m Down: a lightweight, expiring availability signal. Five areas: Discover, I\'m Down, Create, Connect, Profile.'],
    ['Signature interaction', 'Swipe right to show interest, left to pass, up or tap for details. The explicit join or request action is always shown and confirmed, and a conventional list view sits alongside.'],
    ['Trust and privacy', 'Approximate areas on public cards, exact meeting details only for accepted participants, an 18+ boundary, and report, block and leave controls.'],
  ],
  palette: [
    { name: 'Terracotta', hex: '#D94E28', use: 'The host, a person with a plan' },
    { name: 'Marigold', hex: '#F59E0B', use: 'The joiner, looking for company' },
    { name: 'Obsidian', hex: '#18181B', use: 'The location pin and base surface' },
  ],
  listTitle: 'Product principles',
  variations: ['Plans first, profiles second', 'Interest is not commitment', 'Local, not invasive', 'Fast to understand', 'Playful, not careless', 'Host and joiner parity'],
}

const mtaaniDetail: Detail = {
  challenge: 'Neighbourhood economies are active, but their digital infrastructure is fragmented across WhatsApp groups, social feeds, phone calls and word of mouth. Independent providers and small shops are hard to find, residents lack organised reviews and clear verification, and local gigs and notices get buried in informal channels.',
  approach: 'One connected platform built on five pillars: Discover, Marketplace, Services, Community and Opportunities. It is designed for ordinary Kenyan residents and small businesses, with a warm, clear interface, in-platform messaging, order requests that confirm availability before payment, and distinct states for payments.',
  learned: 'A platform with four roles, residents, providers, businesses and admins, needs one consistent system more than four separate designs. A warm, clear interface suited ordinary residents and small businesses, and separating order requests from payment, with distinct payment states, keeps trust visible.',
  improve: 'Test with small business owners and residents on low-cost devices and slower connections. Design the provider, business and admin dashboards to the same depth as the resident experience, and plan the M-Pesa payment states and failure messages in detail.',
  logo: '/mtaani/logo.png',
  embed: { src: '/mtaani-app/index.html', title: 'MTAANI: interactive prototype', caption: 'Interactive prototype with sample data: explore the marketplace, services, community board and more' },
  images: [
    { src: '/mtaani/marketplace.jpg', alt: 'MTAANI marketplace on laptop and product detail on mobile', caption: 'Marketplace and product request flow', wide: true },
    { src: '/mtaani/community.jpg', alt: 'MTAANI community board on tablet and bookings on laptop', caption: 'Community board and service bookings', wide: true },
    { src: '/mtaani/opportunities.jpg', alt: 'MTAANI opportunities on desktop and chat on mobile', caption: 'Opportunities and direct messaging', wide: true },
  ],
  process: [
    ['Neighbourhood friction', 'Discoverability, trust, fragmentation, limited digital infrastructure for small businesses, and missed local opportunities.'],
    ['Five pillars', 'Discover, Marketplace, Services, Community and Opportunities: local demand and local supply in one place.'],
    ['Multi-role design', 'Dedicated tools for residents, service providers, local businesses and platform admins.'],
    ['Trust and payments', 'Multi-tier verification, and payment states validated server-side for Safaricom Daraja (M-Pesa), never assumed on the frontend.'],
    ['Visual identity', 'A roofline arch for homes and storefronts interlocks with a location pin and a central community node, on a warm cream canvas with forest green.'],
  ],
  palette: [
    { name: 'Forest Green', hex: '#143D2B', use: 'Trust and civic utility' },
    { name: 'Warm Ochre', hex: '#D9822B', use: 'Warmth, the roofline' },
    { name: 'Warm Cream', hex: '#F6F5F0', use: 'Editorial canvas' },
    { name: 'Charcoal', hex: '#1C1917', use: 'Text and contrast' },
  ],
  listTitle: 'Core pillars',
  variations: ['Discover', 'Marketplace', 'Services', 'Community', 'Opportunities'],
}

const kaziDetail: Detail = {
  challenge: 'Finding work in Kenya means piecing together vacancies from company sites, LinkedIn, Telegram, WhatsApp, agencies and noticeboards. Listings expire unnoticed, fraudulent adverts circulate, and students searching for attachments scroll past senior roles that have nothing to do with them.',
  approach: 'One searchable hub that collects, reviews and organises opportunities into five clear streams, with a visible source-checked status and an honest rule: missing salary, deadline or employer details are never invented. Optional Telegram alerts and career resources support the directory.',
  learned: "Trust is the product. A source-checked status, deadlines and days left make it quick to judge a listing, and refusing to invent missing details keeps the interface honest. Splitting listings into five streams stops students, graduates and professionals from scrolling past each other's roles.",
  improve: 'Replace the demo data with real listings and check how the indicators read to first-time visitors. Explain clearly what source checked does and does not mean, so it is never read as a guarantee against fraud. Design the saved-opportunity and application-tracker flows, and test the Telegram alert format.',
  embed: { src: '/kazi-radar-app/index.html', title: 'Kazi Radar: interactive UI demo', caption: 'Interactive UI demo with fictional data: browse, filter, save and explore every page' },
  logo: '/kazi-radar/logo.png',
  images: [
    { src: '/kazi-radar/mockup.jpg', alt: 'Kazi Radar landing page, opportunity detail with Radar Score, and Telegram alert on desktop, laptop and phone', caption: 'Landing page, opportunity detail and Telegram alert', wide: true },
    { src: '/kazi-radar/visual-brief.jpg', alt: 'Kazi Radar visual brief and design system', caption: 'Visual brief and design system', wide: true, narrow: true },
    { src: '/kazi-radar/streams.jpg', alt: 'Kazi Radar: Five radars, one clear signal', caption: 'Five radar streams', wide: true },
    { src: '/kazi-radar/featured.jpg', alt: 'Kazi Radar featured opportunity cards with source-checked status and days left', caption: 'Opportunity cards (demo data)', wide: true },
    { src: '/kazi-radar/how-it-works.jpg', alt: 'Kazi Radar how it works: we discover, we review, you act', caption: 'How it works', wide: true },
    { src: '/kazi-radar/telegram.jpg', alt: 'Kazi Radar Telegram alerts section', caption: 'Telegram alerts', wide: true },
    { src: '/kazi-radar/resources.jpg', alt: 'Kazi Radar career resources page', caption: 'Career resources', wide: true },
    { src: '/kazi-radar/guides.jpg', alt: 'Kazi Radar career guides grid', caption: 'Guides', wide: true },
  ],
  process: [
    ['Problem', 'Fragmented information, expired and fraudulent vacancies, poor categorisation, and limited time to monitor many sources.'],
    ['Structure', 'Five streams: Kazi Fresh, Student Radar, Remote Radar, Professional Radar and Quick Gigs.'],
    ['Trust', 'A review workflow from discovery to publication and monitoring, with indicators such as Source Checked and Closing Soon, and an explanation of what each means.'],
    ['Distribution', 'A searchable website as the hub, with optional Telegram alerts carrying the title, employer, location, deadline and official link.'],
    ['Career resources', 'Guides for CVs, cover letters, interviews, online application safety, remote work and internships.'],
  ],
  palette: [
    { name: 'Obsidian Navy', hex: '#081426', use: 'Structure and primary typography' },
    { name: 'Signal Lime', hex: '#B6F216', use: 'Verification, action and alerts' },
    { name: 'Emerald Green', hex: '#047857', use: 'Verified status and trust' },
    { name: 'Alabaster Cream', hex: '#F8F7F3', use: 'Platform canvas' },
    { name: 'Steel Blue', hex: '#1E293B', use: 'Secondary surfaces' },
  ],
  listTitle: 'Radar streams',
  variations: ['Kazi Fresh', 'Student Radar', 'Remote Radar', 'Professional Radar', 'Quick Gigs'],
}

const chronosDetail: Detail = {
  challenge: 'Time is abstract. The challenge was to make it felt rather than explained: a single scrolling study where motion, scale and light do the work, and where visitors can reach out and interact with the ideas instead of reading about them.',
  approach: 'Five chapters, from the present to the continuum, each driven by one idea: a sphere that responds to scroll, a flow of light across scales, celestial objects you identify by hovering, and a human signal set against billions of years. Parallax follows the pointer, and content reveals as you reach it.',
  learned: 'Motion carries meaning best when each movement has one job. Tying the hero to scroll, the cosmos to the pointer and the reveals to arrival kept the piece readable, and a restrained palette let movement lead.',
  improve: 'Add a reduced-motion mode and keyboard access to the celestial objects, and test performance on low-end phones. Rework the layout for small screens and consider optional sound.',
  embed: { src: '/chronos/index.html', title: 'CHRONOS: an interactive motion study (live)', caption: 'Live and interactive: scroll inside the frame, hover the celestial objects' },
  process: [
    ['01 The Present', 'A responsive hero sphere with orbit rings that spread as you scroll, and a live local clock.'],
    ['02 The Flow', 'An abstract diagram of time passing, with a light runner and orbiting markers, and three facts about the speeds we cannot feel.'],
    ['03 The Cosmos', 'A star field with pointer parallax and three observed objects revealed on hover, each framed by its distance back in time.'],
    ['04 The Human Element', 'A pulse-like human signal, with rings, set against a finite lifespan.'],
    ['05 The Continuum', 'Concentric rings and a closing line, with a link back to the beginning.'],
  ],
  palette: [
    { name: 'Ink', hex: '#08090D', use: 'Background' },
    { name: 'Paper', hex: '#F3F1EC', use: 'Text' },
    { name: 'Violet', hex: '#B99AFF', use: 'Accent' },
    { name: 'Cyan', hex: '#70D6E8', use: 'Secondary accent' },
  ],
  typeface: { name: 'Manrope + DM Mono', sample: 'CHRONOS', note: 'Manrope for headings and body, DM Mono for data and labels.', family: 'Manrope, sans-serif' },
  listTitle: 'Chapters',
  variations: ['The Present', 'The Flow', 'The Cosmos', 'The Human Element', 'The Continuum'],
}

const resonantDetail: Detail = {
  challenge: 'Rhythm and pressure are usually felt through sound. The challenge was to make them visible and controllable on screen: to express three states of a signal, building, resisting and fading, as one composition that a visitor can steer rather than just watch.',
  approach: 'Three full-screen chapters, Pulse, Tension and Release, each with its own colour world and headline. A central orbital instrument carries the interaction: dragging its ring sets the signal intensity, which drives the waveform, the orbit motion and a live frequency readout. Oversized condensed type, mono labels and map coordinates give it the tone of an instrument panel.',
  learned: 'One strong control beats many small ones. Making a single dial drive the waveform, the orbits and the readout together made the piece feel like one instrument, and giving each chapter its own colour kept the story clear without extra text.',
  improve: 'Add real audio so the waveform and the dial answer to sound, and tune the layout for small phone screens. Test it with keyboard-only and screen-reader users, and check performance on low-end devices.',
  embed: { src: '/resonant-forms/index.html', title: 'Resonant Forms: interactive motion study (live)', caption: 'Live and interactive: drag the orbit, press Space to pause, use the arrow keys to change chapter' },
  process: [
    ['01 Pulse', 'Acid-lime field. Rhythm becomes mass: each beat compresses the composition, then releases it into orbit.'],
    ['02 Tension', 'Bone-white field. Opposing frequencies pull the layout apart, and the dial increases resistance.'],
    ['03 Release', 'Graphite field with a violet accent. The signal leaves but its shape remains, and a closing loop returns every fragment to silence.'],
    ['The instrument', 'A draggable orbital dial with crosshairs, compass labels and a live intensity and frequency readout, linked to the waveform bars.'],
    ['Controls and access', 'Arrow keys change chapter, Space pauses motion, the dial works with the keyboard, there is a skip link, and reduced-motion preferences are respected.'],
  ],
  palette: [
    { name: 'Acid', hex: '#D8FF3E', use: 'Chapter 01 field' },
    { name: 'Ink', hex: '#181713', use: 'Type and lines' },
    { name: 'Signal orange', hex: '#FF4D21', use: 'Accent in chapters 01 and 02' },
    { name: 'Bone', hex: '#F2EEE4', use: 'Chapter 02 field' },
    { name: 'Graphite', hex: '#19191A', use: 'Chapter 03 field' },
    { name: 'Violet', hex: '#9D77FF', use: 'Accent in chapter 03' },
  ],
  typeface: { name: 'Manrope + DM Mono', sample: 'RESONANT', note: 'Tight, oversized Manrope for headlines, DM Mono for labels, coordinates and readouts.', family: 'Manrope, sans-serif' },
  listTitle: 'Chapters',
  variations: ['01 Pulse', '02 Tension', '03 Release'],
}

const aphelionDetail: Detail = {
  challenge: 'Motion design is usually shown as a reel you watch. The challenge was to make motion something you operate: to test how far physics, timing curves and typography can be coupled, so that moving one object reshapes the page, while keeping it calm and editorial like an exhibition.',
  approach: 'A five-act exhibition. It opens with a calibration sequence, then moves through a draggable orbital mass that compresses and releases a field of type, a slit-scan typography chamber, and a Bezier lab that shows each timing curve as live CSS. It closes with a resolved composition. Colour is held to paper, ink and one vermilion, so the movement carries the design.',
  learned: 'Coupling is what makes motion feel physical. When one input moves the type, the rings and the readouts together, it reads as a single system. The same distance can feel architectural or elastic depending only on the easing curve, so timing deserves as much care as layout.',
  improve: 'Tune the canvas work for low-end phones using the built-in frame-rate readout as a guide, and design a lighter layout for small screens. Test it with keyboard-only and screen-reader users, and publish the four timing presets as a reusable CSS snippet.',
  embed: { src: '/aphelion/index.html', title: 'Aphelion: orbital study (live)', caption: 'Live and interactive: drag the vermilion mass, switch the wave modes, drag the Bezier handles' },
  process: [
    ['Act 01: Calibration', 'An opening sequence of hairlines, a monumental headline and an orbital diagram with a live timecode. It can be replayed from the header.'],
    ['Act 02: Orbital type', 'A physics stage with a draggable mass. Dragging it compresses and releases the words behind it, with a live telemetry panel for radial distance, velocity and potential.'],
    ['Act 03: Slit-scan', 'A dark chamber where lines of type are displaced by a wave. Switch between harmonic sine, gravitational well and sawtooth pulse, or freeze the field.'],
    ['Act 04: Bezier lab', 'Draggable control handles with a live cubic-bezier value, four presets (Expo Out, Anticipation Back, Quintic In-Out, Crisp Snap), a morphing shape and a staggered text cascade.'],
    ['Act 05: Equilibrium', 'A closing composition, "Motion is structure in time", with a colophon and a return to the start.'],
  ],
  palette: [
    { name: 'Cotton Paper', hex: '#F2EFE9', use: 'Canvas' },
    { name: 'Carbon Ink', hex: '#111110', use: 'Type and the darkroom act' },
    { name: 'Vermilion', hex: '#E63926', use: 'The single accent' },
    { name: 'Warm Grey', hex: '#6E6D68', use: 'Secondary text' },
  ],
  listTitle: 'The five acts',
  variations: ['01 Calibration', '02 Orbital type', '03 Slit-scan', '04 Bezier lab', '05 Equilibrium'],
}

const nocturneDetail: Detail = {
  challenge: 'A self-initiated brief: build a complete identity for an experimental cultural institution exploring art, science, music and human imagination. It had to be distinctive, scalable and recognisable, avoid generic symbols and predictable geometry, and hold together across posters, print, objects and social.',
  approach: 'The identity starts from one idea: darkness is not an absence, it is a condition for discovery. A wordmark interrupted by a single rotated R, an aperture symbol that is neither moon nor eye, and typography that carries the voice. Images behave like found scientific records, and a strict grid keeps every format consistent while one deliberate interruption keeps each piece alive.',
  learned: 'A strong identity is a small set of rules applied with discipline. Giving typography the main voice, treating images as evidence and allowing one deliberate interruption per layout made the system easy to extend, and writing the rules down as guidelines made it repeatable.',
  improve: 'Test the logo at very small sizes and in real print, and produce physical proofs of the stationery and packaging. Extend the system to motion and signage, and test the colour pairings for accessibility in digital use.',
  embed: { src: '/nocturne/index.html', title: 'NOCTURNE: brand identity presentation (live)', caption: 'Concept brand, self-initiated. Scroll the full presentation or open the index (top right) to jump between sections' },
  process: [
    ['01 The premise', 'Brand philosophy, position, audience and voice: a nocturnal laboratory for the culturally curious, radical, exacting, enigmatic and generous.'],
    ['02 Identity', 'The wordmark interrupted at its centre by a rotated R, the aperture symbol, and responsive lockups from the full name down to the NCTRN monogram.'],
    ['03 Type, colour and image', 'A type system of expressive display, editorial text and technical mono. A four-colour palette with defined jobs, and an image language of high-contrast, tightly cropped evidence.'],
    ['04 Applications', 'Three exhibition posters on one grid, an editorial publication, institutional matter, objects and editions, and a coordinated social campaign.'],
    ['05 Guidelines', 'Four rules: begin with restraint, break one expectation, let type carry meaning, annotate precisely.'],
  ],
  palette: [
    { name: 'Night Ink', hex: '#10110F', use: 'Carries information' },
    { name: 'Archive', hex: '#E9E4D8', use: 'Paper and information' },
    { name: 'Signal', hex: '#C7FF1A', use: 'Marks moments of discovery' },
    { name: 'Infrared', hex: '#FF4B35', use: 'Temporal data and calls to action' },
  ],
  listTitle: 'Deliverables',
  variations: ['Brand strategy and logo system', 'Typographic and chromatic system', 'Three exhibition posters', 'Editorial publication', 'Institutional matter and objects', 'Social campaign and guidelines'],
}

const vantaDetail: Detail = {
  challenge: 'A self-initiated brief: create the identity for an independent cultural platform that is part publisher, part label and part temporary institution. It needed to feel underground without relying on cliches, and work across print, objects, clothing and a fast social release.',
  approach: 'The position is culture without permission. A custom-drawn wordmark with compressed terminals and deliberately unresolved spacing, a split V signal mark, and one graphic idea: the open signal. Parallel frequency bars create repetition, and a single displaced segment is the signature. Signal lime is used as punctuation, never as a fill.',
  learned: 'Constraint makes a bold identity usable. One graphic idea, an interrupted structure, and a rule that lime stays between five and fifteen percent of a layout let posters, a magazine, objects and social all feel like one voice without looking identical.',
  improve: 'Print real proofs of the magazine and packaging on the intended stocks, and test the wordmark at very small sizes and on dark photography. Extend the system to motion for the campaign teasers, and replace the placeholder photography with commissioned documentary images.',
  embed: { src: '/vanta/index.html', title: 'VANTA: brand identity presentation (live)', caption: 'Concept brand, self-initiated. Scroll the full presentation or use the menu to jump between chapters' },
  process: [
    ['01 Position', 'A cultural operating system: part publisher, part label, part temporary institution. Three principles: reject the default, make tension useful, leave the system open.'],
    ['02 Identity', 'A custom-drawn wordmark, the split V signal mark, a display and text type pairing, and the open signal graphic language.'],
    ['03 Posters', 'Four poster approaches on one system, from type-led statements to image-led compositions.'],
    ['04 Editorial', 'Issue No. 001: 152 pages, offset printed with exposed binding, in an edition of 500 at 240 x 320 mm.'],
    ['05 Objects', 'A signal tee, an open signal hood and edition packaging in uncoated board, black glassine and fluorescent closure tape.'],
    ['06 Campaign', 'A 48-hour release sequence across social, street and space, where each format reveals a fragment and the whole message exists only at the event.'],
  ],
  palette: [
    { name: 'Black', hex: '#101010', use: 'Base' },
    { name: 'Bone', hex: '#EBE9E1', use: 'Paper and text' },
    { name: 'Grey', hex: '#999A96', use: 'Secondary information' },
    { name: 'Signal Lime', hex: '#C7FF18', use: 'Punctuation, 5 to 15 percent of a layout' },
  ],
  listTitle: 'Chapters',
  variations: ['Position', 'Identity', 'Posters', 'Editorial', 'Objects', 'Campaign'],
}

const solaceDetail: Detail = {
  challenge: 'A self-initiated brief for a home fragrance and candle brand: build desire in a category crowded with borrowed codes of luxury, for design-conscious urbanists who want substance over status, and make stillness feel powerfully intentional rather than passive.',
  approach: 'The strategy is that luxury has been loud for long enough. One campaign idea, "Find your own stillness", told as three ways to pause, from the world outside to the ritual within, across a magazine page, an outdoor poster and a vertical social sequence. Warm natural light, generous negative space and a wordmark that lives on the edge keep every execution quiet and recognisable.',
  learned: 'In a loud category, restraint is the differentiator. Fixing a few rules, one thought per execution, at least thirty percent negative space and a single directional light, made it easy to adapt one idea across formats without it ever feeling repetitive.',
  improve: 'Test the work in real placements: a printed magazine page and an outdoor mock-up at scale. Develop the social sequence as finished motion and add a packaging and in-store system so the campaign and the product feel like one world.',
  embed: { src: '/solace/index.html', title: 'SOLACE: campaign case study (live)', caption: 'Concept brand, self-initiated. Scroll the full campaign case study' },
  process: [
    ['Strategy', 'Luxury has been loud for long enough. Build desire in a crowded category for design-conscious urbanists seeking substance over status.'],
    ['Idea', '"Find your own stillness": a gentler way to return to the world, shown in three ways to pause.'],
    ['Print', 'A full-page magazine series at 210 x 297 mm: "Before the day asks anything of you", and "A study in quiet" for Still / 01.'],
    ['Outdoor', 'A 6-sheet poster at 1189 x 1750 mm for Ember / 02: "Leave the noise behind."'],
    ['Social', 'A 9:16 motion-ready sequence: "A slower kind of scroll", built to interrupt interruption.'],
    ['System', 'Editorial contrast between serif headlines and a clean utility sans, and guidelines for motion, negative space, light and wordmark placement.'],
  ],
  palette: [
    { name: 'Ivory', hex: '#EDE8DC', use: 'Canvas' },
    { name: 'Sand', hex: '#C8B79F', use: 'Warm neutral' },
    { name: 'Forest', hex: '#193B32', use: 'Depth and the candle vessel' },
    { name: 'Terracotta', hex: '#9B5945', use: 'Accent' },
    { name: 'Charcoal', hex: '#222421', use: 'Type and dark executions' },
  ],
  listTitle: 'Campaign formats',
  variations: ['Magazine series, 210 x 297 mm', 'Outdoor 6-sheet, 1189 x 1750 mm', 'Social, 9:16 motion-ready', 'Brand and art direction guidelines'],
}

const aetherDetail: Detail = {
  challenge: 'Create a complete identity and editorial system for an independent publication that treats science as culture: rigorous enough to respect evidence, but expressive enough to hold wonder, imagination and the inner life.',
  approach: 'A flexible visual grammar built around the tension between precision and wonder. Bodoni Moda gives the publication an expansive editorial voice, Inter handles evidence and utility, and a restrained system of ink, mineral, deep blue and signal red moves across covers, long reads, interviews, data stories and photo essays.',
  learned: 'A magazine identity becomes convincing through systems rather than isolated spreads. Repeating the same typographic roles, grid logic, caption language and colour behaviour across very different content made the publication feel coherent while still giving every story its own atmosphere.',
  improve: 'Develop the remaining three issues beyond their covers, test the 210 × 280 mm layouts as physical print proofs, and refine small text, paper stock and image reproduction after a press test. A future digital edition could also translate the editorial pacing into responsive reading modes.',
  embed: { src: '/aether/index.html', title: 'ÆTHER Magazine: full editorial case study', caption: 'Interactive case study: explore the identity, covers, Issue 001 spreads and design system' },
  images: [
    { src: '/images/issue-001.png', alt: 'ÆTHER Issue 001: The Universe Within cover artwork', caption: 'Issue 001 / The Universe Within' },
    { src: '/images/issue-002.png', alt: 'ÆTHER Issue 002: The Shape of Time cover artwork', caption: 'Issue 002 / The Shape of Time' },
    { src: '/images/issue-003.png', alt: 'ÆTHER Issue 003: Beyond Human cover artwork', caption: 'Issue 003 / Beyond Human' },
    { src: '/images/issue-004.png', alt: 'ÆTHER Issue 004: The Silence of Space cover artwork', caption: 'Issue 004 / The Silence of Space' },
  ],
  process: [
    ['Premise', 'Position science as culture: evidence-led, visually expansive and interested in the space between what is known and what is felt.'],
    ['Editorial identity', 'Build a recognisable ÆTHER masthead and a cover system that moves with each image rather than behaving like a fixed stamp.'],
    ['Issue architecture', 'Shape a 20-page first issue across an editor’s letter, contents, feature, long read, information design, interview, photo essay and closing essay.'],
    ['Visual system', 'Use a 12-column editorial grid, a 4 mm baseline rhythm, Bodoni Moda for display and Inter for utility, supported by four disciplined colours.'],
    ['Digital presentation', 'Translate the publication into an interactive, responsive case study where covers can be selected and every spread can be examined in sequence.'],
  ],
  palette: [
    { name: 'ÆTHER Ink', hex: '#10100F', use: 'Primary field and type' },
    { name: 'Mineral', hex: '#E9E5DA', use: 'Paper and reading surfaces' },
    { name: 'Deep Field', hex: '#153DCC', use: 'Cosmic depth and structure' },
    { name: 'Signal', hex: '#E6402C', use: 'Navigation and emphasis' },
  ],
  typeface: { name: 'Bodoni Moda + Inter', sample: 'ÆTHER', note: 'Bodoni Moda carries wonder and editorial scale; Inter brings precision to labels, data and navigation.', family: "'Bodoni Moda', Didot, serif" },
  listTitle: 'Editorial formats',
  variations: ['Four issue covers', 'Long-form editorial spreads', 'Interview and photo essay', 'Information design', 'Print and digital presentation'],
}

// Editable placeholders: replace copy, years and roles with real project details.
export const projects: Project[] = [
  { id: 'aether', title: 'ÆTHER', subtitle: 'Independent Science, Art & Culture Magazine', category: 'Graphic Design · Editorial', filter: ['Graphic Design'], year: '2026', role: 'Concept, Art Direction, Editorial Design', desc: 'An independent magazine about science as culture, developed as a complete editorial identity with four covers, a 20-page first issue and a flexible visual system built for evidence and imagination.', type: 'Editorial identity', accent: '#153DCC', detail: aetherDetail },
  { id: 'mzinger', title: 'Mzinger', subtitle: 'Social Discovery Platform', category: 'UI/UX · Development', filter: ['UI/UX', 'Development'], year: '2025', role: 'Product Design, Front-end', desc: 'A social discovery platform for spontaneous meetups, shared interests and real-world experiences across Kenya. It answers one question: what\'s happening, who\'s going, and can I join?', type: 'Web + Android', accent: '#D94E28', detail: mzingerDetail },
  { id: 'mtaani', title: 'MTAANI', subtitle: 'The Neighbourhood Operating System', category: 'UI/UX · Product Design', filter: ['UI/UX', 'Development'], year: '2025', role: 'Product Design, Front-end', desc: 'A hyperlocal platform connecting residents with trusted businesses, skilled service providers, local commerce, communities and opportunities. Your Neighbourhood. Connected.', type: 'Web application', accent: '#143D2B', detail: mtaaniDetail },
  { id: 'agriopen', title: 'AgriOpen', subtitle: 'Brand Identity Design', category: 'Graphic Design · Branding', filter: ['Graphic Design'], year: '2026', role: 'Brand Identity', desc: 'A logo and visual identity for AgriOpen, a platform where knowledge, innovation and agriculture come together to empower society.', type: 'Brand identity', accent: '#2E7D32', detail: agriopenDetail },
  { id: 'kazi-radar', title: 'Kazi Radar', subtitle: 'Opportunity Discovery Platform', category: 'UI/UX · Development', filter: ['UI/UX', 'Development'], year: '2025', role: 'Product Design, Front-end', desc: 'A Kenya-focused platform that collects, checks and organises jobs, internships, attachments, remote work and short-term gigs into one place, so people spend less time searching and more time applying.', type: 'Web application', accent: '#C9FF38', detail: kaziDetail },
  { id: 'chronos', title: 'CHRONOS', subtitle: 'An Interactive Motion Study', category: 'Motion · Creative Technology', filter: ['Motion', 'Development'], year: '2025', role: 'Concept, Motion Design, Development', desc: 'An interactive scrolling study of time, from the present to the cosmos, built with scroll-driven motion, pointer parallax and hover-revealed celestial objects.', type: 'Interactive experience', accent: '#B99AFF', detail: chronosDetail },
  { id: 'resonant-forms', title: 'Resonant Forms', subtitle: 'A Study in Pulse, Tension and Release', category: 'Motion · Creative Technology', filter: ['Motion', 'Development'], year: '2025', role: 'Concept, Motion Design, Development', desc: 'An interactive motion study that turns rhythm into form: three chapters, one draggable orbital instrument, and a signal you can bend.', type: 'Interactive experience', accent: '#D8FF3E', detail: resonantDetail },
  { id: 'aphelion', title: 'Aphelion', subtitle: 'An Orbital Study in Kinetic Type', category: 'Motion · Creative Technology', filter: ['Motion', 'Development'], year: '2025', role: 'Concept, Motion Design, Development', desc: 'A five-act interactive exhibition on physics, timing and typography: drag an orbital mass to bend a field of type, scan it through a slit, and shape the easing curves yourself.', type: 'Interactive experience', accent: '#E63926', detail: aphelionDetail },
  { id: 'nocturne', title: 'NOCTURNE', subtitle: 'Identity for an Institute of Culture after Dark', category: 'Graphic Design · Branding', filter: ['Graphic Design'], year: '2026', role: 'Art Direction, Brand Identity, Graphic Design', desc: 'A concept brand identity for an experimental cultural institution exploring art, science, music and imagination: strategy, logo, typography, colour, posters, editorial, objects, social and guidelines.', type: 'Brand identity (concept)', accent: '#C7FF1A', detail: nocturneDetail },
  { id: 'vanta', title: 'VANTA', subtitle: 'Identity for a Cultural Operating System', category: 'Graphic Design · Branding', filter: ['Graphic Design'], year: '2026', role: 'Art Direction, Brand Identity, Graphic Design', desc: 'A concept identity for an independent culture platform that is part publisher, part label and part temporary institution: wordmark, signal mark, posters, magazine, objects, packaging and campaign.', type: 'Brand identity (concept)', accent: '#C7FF18', detail: vantaDetail },
  { id: 'solace', title: 'SOLACE', subtitle: 'Find Your Own Stillness: A Campaign', category: 'Graphic Design · Branding', filter: ['Graphic Design'], year: '2025', role: 'Art Direction, Campaign Design, Graphic Design', desc: 'A concept campaign for a home fragrance and candle brand, built on quiet luxury: strategy, a three-part visual narrative, magazine, outdoor and social executions, and art direction guidelines.', type: 'Campaign (concept)', accent: '#9B5945', detail: solaceDetail },
]

export const filters = ['All', 'UI/UX', 'Graphic Design', 'Development', 'Motion']

export const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/job-muli-b8a551333' }, { name: 'GitHub', href: 'https://github.com/Blukhert' },
]
