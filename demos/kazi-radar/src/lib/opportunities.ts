export type OpportunityView = {
  id: string
  slug: string
  title: string
  organisation: string
  location: string
  county?: string | null
  category: string
  employmentType: string
  workMode: string
  industry: string
  experienceLevel: string
  salary?: string | null
  summary: string
  description: string
  responsibilities?: string | null
  requirements?: string | null
  qualifications?: string | null
  applicationInstructions: string
  applicationURL: string
  sourceURL: string
  employerWebsite?: string | null
  deadline: string
  dateDiscovered: string
  lastVerifiedAt?: string | null
  verificationStage: string
  featured?: boolean | null
  demoData?: boolean | null
  createdAt: string
}

// All employers, roles and figures below are fictional demonstration data.
const DAY = 86400000
const at = (days: number) => new Date(Date.now() + days * DAY).toISOString()

type Row = [string, string, string, string, string, string, string, string, string, string, string | null, string, number, number, boolean]

const rows: Row[] = [
  ["pamoja-remote-customer-success", "Remote Customer Success Associate", "Pamoja Cloud Works", "Remote \u2014 Kenya", "Remote", "remote-radar", "Full-time", "Remote", "Technology", "Entry level", "KES 70,000\u201390,000", "Help East African small businesses onboard, learn and succeed with a cloud bookkeeping product.", 33, 6, true],
  ["lakeview-communications-intern", "Communications Intern", "Lakeview Public Health Initiative", "Kisumu, Kenya", "Kisumu", "student-radar", "Internship", "Onsite", "Non-profit", "Student", null, "Support digital content, community stories and programme communication during a four-month internship.", 5, 7, true],
  ["savannah-graduate-operations", "Graduate Operations Associate", "Savannah Route Logistics", "Nairobi, Kenya", "Nairobi", "kazi-fresh", "Full-time", "Hybrid", "Logistics", "Entry level", "KES 45,000\u201360,000", "Support routing, partner coordination and operational reporting in a structured graduate programme.", 11, 8, true],
  ["northstar-field-enumerators", "Field Enumerators", "Northstar Social Research", "Multiple counties", "Multiple", "quick-gigs", "Temporary", "Onsite", "Research", "Entry level", "KES 3,200 per field day", "Collect household survey data over a two-week fieldwork period, with training provided.", 1, 1, false],
  ["tulia-retail-team-lead", "Retail Team Lead", "Tulia Home Stores", "Mombasa, Kenya", "Mombasa", "professional-radar", "Full-time", "Onsite", "Retail", "Mid level", null, "Lead a floor team, manage stock and deliver a consistent customer experience at a busy branch.", 21, 2, false],
  ["ealp-remote-content-editor", "Remote Content Editor", "East Africa Learning Press", "Remote \u2014 Kenya", "Remote", "remote-radar", "Contract", "Remote", "Education", "Mid level", "KES 80,000 monthly contract", "Edit and quality-check learning content for regional secondary-school publications.", 26, 3, false],
  ["jua-software-quality-intern", "Software Quality Intern", "Jua Digital Studio", "Nairobi, Kenya", "Nairobi", "student-radar", "Internship", "Hybrid", "Technology", "Student", null, "Test web and mobile products, write clear bug reports and learn modern QA practice.", 9, 4, false],
  ["mara-hospitality-trainee", "Hospitality Management Trainee", "Mara Ridge Lodges", "Nakuru, Kenya", "Nakuru", "kazi-fresh", "Full-time", "Onsite", "Hospitality", "Entry level", "KES 38,000\u201348,000", "Rotate through front office, food and beverage and guest experience in a twelve-month trainee programme.", 17, 9, false],
  ["kibo-finance-attachment", "Finance Industrial Attachment", "Kibo Microfinance", "Nairobi, Kenya", "Nairobi", "student-radar", "Attachment", "Onsite", "Finance", "Student", null, "Support the finance team with reconciliations, reporting and loan portfolio analysis during a three-month attachment.", 14, 10, false],
  ["baraka-senior-data-analyst", "Senior Data Analyst", "Baraka Energy", "Nairobi, Kenya", "Nairobi", "professional-radar", "Full-time", "Hybrid", "Energy", "Senior", "KES 260,000\u2013320,000", "Turn field and billing data into decisions for a growing solar distribution business.", 24, 11, false],
  ["tamu-festival-ushers", "Festival Weekend Assistants", "Tamu Festival", "Uasin Gishu, Kenya", "Uasin Gishu", "quick-gigs", "Gig", "Onsite", "Events", "Entry level", "KES 2,500 per day", "Assist with registration, guiding and attendee support over a festival weekend.", 6, 12, false],
  ["nia-fresh-photographer", "Product Photographer", "Nia Fresh Market", "Nairobi, Kenya", "Nairobi", "quick-gigs", "Gig", "Onsite", "Retail", "Mid level", "KES 8,000 fixed", "Photograph around sixty fresh-produce products for a new online catalogue.", 12, 13, false],
  ["lami-support-agent-remote", "Remote Support Agent (Swahili/English)", "Lami Telehealth", "Remote \u2014 Kenya", "Remote", "remote-radar", "Part-time", "Remote", "Health", "Entry level", "KES 35,000 monthly", "Answer patient enquiries by chat and email in Swahili and English during evening shifts.", 19, 14, false],
  ["uasin-agri-extension-officer", "Agribusiness Extension Officer", "Rift Harvest Co-op", "Eldoret, Kenya", "Uasin Gishu", "professional-radar", "Full-time", "Onsite", "Agriculture", "Mid level", "KES 85,000\u2013110,000", "Train member farmers on post-harvest handling and market linkages across the county.", 29, 15, false],
]

const all: OpportunityView[] = rows.map(([slug, title, organisation, location, county, category, employmentType, workMode, industry, experienceLevel, salary, summary, deadlineDays, agoDays, featured]) => ({
  id: slug,
  slug,
  title,
  organisation,
  location,
  county,
  category,
  employmentType,
  workMode,
  industry,
  experienceLevel,
  salary,
  summary,
  description: `${summary} This is a demonstration listing created to show how a published KAZI RADAR opportunity reads. The employer and details are fictional.`,
  responsibilities: "Deliver the core duties of the role to a high standard\nWork closely with colleagues and report progress regularly\nFollow the employer's policies and safeguarding standards",
  requirements: 'Strong written and spoken communication\nReliability and attention to detail\nComfort with basic digital tools',
  qualifications: 'Relevant certificate, diploma or degree, or equivalent practical experience',
  applicationInstructions: "Apply through the employer's official application page. Never pay a fee to apply.",
  applicationURL: 'https://example.com/careers',
  sourceURL: 'https://example.com/careers',
  employerWebsite: 'https://example.com',
  deadline: at(deadlineDays),
  dateDiscovered: at(-agoDays - 1),
  lastVerifiedAt: at(-agoDays),
  verificationStage: 'published',
  featured,
  demoData: true,
  createdAt: at(-agoDays),
}))

export function getOpportunities(): OpportunityView[] {
  return [...all].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
}

export function getOpportunity(slug: string): OpportunityView | null {
  return all.find((item) => item.slug === slug) ?? null
}
