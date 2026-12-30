import { impact, places, type Place } from '@/content/home'

export type RoleType = 'startup' | 'leadership' | 'engineering' | 'teaching'

export const roleTypes: { type: RoleType; label: string }[] = [
  { type: 'leadership', label: 'Leadership' },
  { type: 'startup', label: 'Startup' },
  { type: 'engineering', label: 'Engineering' },
  { type: 'teaching', label: 'Teaching' },
]

/** The drawing on a tape, see `TapeArt.vue`. */
export type Art =
  | 'bars'
  | 'blocks'
  | 'code'
  | 'dots'
  | 'grid'
  | 'mane'
  | 'orbit'
  | 'peaks'
  | 'pulse'
  | 'sprout'
  | 'sun'
  | 'waves'

export interface Role extends Place {
  types: RoleType[]
  art: Art
  /** For the narrow back of the tape, when the name is too long. */
  short?: string
  /** Longer text, one paragraph each. The role can only be opened when it has some. */
  details?: string[]
  /** The organization's website, or something from the role that anyone can open. */
  link?: { label: string; url: string }
}

/**
 * What this page adds to the cards of the home page, by the name in `places`. Texts, dates and
 * logos stay in `home.ts`, so they never differ between the two pages.
 */
export const additions: Record<string, Omit<Role, keyof Place>> = {
  Moodle: {
    art: 'blocks',
    types: ['leadership', 'engineering'],
    details: [
      ...impact.filter(({ text }) => text.includes('Moodle Marketplace')).map((i) => i.text),
      'I manage the engineering team and work closely with product, design and research. We moved the existing plugins to the new platform with their versions, usage statistics and maintainers, and kept the free ones free.',
      'I also built AI agents that help the team with the backlog, code reviews and frontend work.',
    ],
    link: { label: 'Moodle Marketplace', url: 'https://marketplace.moodle.com/' },
  },
  'Imagina Formación': {
    art: 'code',
    types: ['teaching'],
    details: [
      'I taught it in English to engineers, QA, architects, technical leads and product managers. It covered spec-driven development, AI agents, connected tools, security, evaluation and automated delivery.',
    ],
    link: { label: 'Imagina Formación', url: 'https://imaginaformacion.com/' },
  },
  'Applied AI for Engineering Managers': {
    art: 'orbit',
    short: 'Applied AI',
    types: ['teaching'],
    details: [
      'The tutorial builds a small service that lets an AI assistant answer a manager’s questions about status, progress and planning.',
    ],
    link: {
      label: 'Slides, tutorial and code on GitLab',
      url: 'https://gitlab.com/joseCordobaCourses/ai-for-engineer-managers-2025',
    },
  },
  'Otto Group Solution Provider': {
    art: 'waves',
    short: 'Otto Group',
    types: ['engineering'],
    details: [
      'I moved services to Java 21, fixed database connection leaks that made them less stable, and worked on lowering cloud costs. I also mentored engineers in agile teams.',
    ],
    link: { label: 'Otto Group one.O, its name today', url: 'https://www.og1o.com/' },
  },
  'IT Formación': {
    art: 'grid',
    types: ['teaching'],
    details: [
      'In the 24-hour AI course, participants wrote user stories from wireframes, generated tests and compared AI models. The DevOps course went from the first pipeline in GitLab to running and monitoring an application on AWS.',
    ],
    link: {
      label: 'JUnit course material on GitLab',
      url: 'https://gitlab.com/joseCordobaCourses/junit2024',
    },
  },
  Adesso: {
    art: 'blocks',
    types: ['engineering'],
    details: [
      'The application moved from Java 8 to Java 21 and Spring Boot. I designed how the new services work together, and set up the automated quality checks and the deployment to AWS.',
      'I also presented the progress to stakeholders and joined sales meetings.',
    ],
    link: { label: 'adesso Spain', url: 'https://www.adesso.es/' },
  },
  'EPAM Systems': {
    art: 'pulse',
    types: ['engineering'],
    details: [
      'In healthcare, I worked on a data migration project with FHIR, a standard for exchanging medical records. In finance, I worked on processing and transforming financial data.',
      'I also worked with clients on architecture and new features, reviewed code and mentored junior engineers.',
    ],
    link: { label: 'EPAM Systems', url: 'https://www.epam.com/' },
  },
  Blackboard: {
    art: 'dots',
    types: ['engineering'],
    details: [
      'I fixed problems in products built with Java, Angular, React and several databases, without causing new ones: a regression rate of 0%.',
    ],
    link: { label: 'Blackboard', url: 'https://www.blackboard.com/' },
  },
  Teletriage: {
    types: ['leadership', 'engineering'],
    details: [
      'We were volunteers and built diagnostic software for COVID-19 with Laravel and Vue.',
    ],
    art: 'pulse',
  },
  'Universidad EAN': {
    art: 'sun',
    types: ['teaching'],
    details: [
      'I taught programming, web development, databases and knowledge management, online and in person, using Java, Python and PHP. I also created and updated courses for the Systems Engineering degree.',
    ],
    link: { label: 'Universidad EAN', url: 'https://universidadean.edu.co/' },
  },
  Uniempresarial: {
    art: 'peaks',
    types: ['teaching'],
    details: ['I taught software architecture, design patterns and data structures.'],
    link: { label: 'Uniempresarial', url: 'https://uniempresarial.edu.co/' },
  },
  'Presidential Agency of International Cooperation': {
    art: 'orbit',
    short: 'APC-Colombia',
    types: ['engineering'],
    details: [
      'I started as a consultant, preparing prototypes and the requirements for hiring a software supplier. Later I built and adapted the agency’s systems with PHP and .NET, and trained the people using them.',
    ],
    link: { label: 'APC-Colombia', url: 'https://www.apccolombia.gov.co/' },
  },
  Expending: {
    art: 'grid',
    types: ['startup', 'leadership', 'engineering'],
    details: [
      'The machines were installed and people bought from them. I led the development from start to finish, with a system in the cloud built with .NET, SQL Server and Azure.',
    ],
  },
  // Community work that fits none of the filters, so it only shows under "All".
  'Free Software Installation Festival': {
    art: 'dots',
    short: 'Software Festival',
    types: [],
    details: [
      'I gave talks and organized the event from start to finish: the venue, the sponsors and the speakers.',
    ],
    link: { label: 'About the festival, FLISoL', url: 'https://flisol.info/' },
  },
  'Moodle administration': {
    art: 'waves',
    types: ['engineering'],
    details: ['I also became certified as an internal quality auditor and carried out audits.'],
  },
  Unilatina: {
    art: 'bars',
    types: ['teaching'],
    details: [
      'Students learned to value a company and project its future, using accounting and fundamental analysis.',
    ],
    link: { label: 'Unilatina', url: 'https://unilatina.edu.co/' },
  },
  LionCoder: {
    art: 'mane',
    types: ['startup', 'leadership'],
    details: [
      'We built software for clients. I managed the company, coordinated sales and secured resources.',
    ],
  },
  'Independent projects': {
    art: 'code',
    types: ['startup', 'engineering'],
    details: ['Another project was an educational platform about the secondary bond market.'],
  },
  'C.I. Promotora de Intercambio': {
    art: 'peaks',
    short: 'C.I. Promotora',
    types: ['leadership'],
    details: ['I bought and supported the technology for the company’s internal processes.'],
  },
  Corpoica: {
    art: 'sprout',
    types: ['engineering'],
    details: ['I developed software and helped the staff with their computers and programs.'],
    link: { label: 'AGROSAVIA', url: 'https://www.agrosavia.co/' },
  },
}

/** Newest first, like `places`. Studies and life beyond work are not roles. */
export const roles: Role[] = places
  .filter(({ kind }) => kind !== 'Studies' && kind !== 'Beyond work')
  .map((place) => ({ ...place, ...additions[place.name]! }))
