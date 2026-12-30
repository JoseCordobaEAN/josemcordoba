import adessoLogo from '@/assets/logos/adesso.png'
import apcColombiaLogo from '@/assets/logos/apc-colombia.png'
import blackboardLogo from '@/assets/logos/blackboard.png'
import corpoicaLogo from '@/assets/logos/corpoica.png'
import eanLogo from '@/assets/logos/ean.png'
import epamLogo from '@/assets/logos/epam.png'
import escuelaColombianaLogo from '@/assets/logos/escuela-colombiana.png'
import freecodecampLogo from '@/assets/logos/freecodecamp.png'
import imaginaLogo from '@/assets/logos/imagina.svg'
import moodleLogo from '@/assets/logos/moodle.png'
import ottoGroupLogo from '@/assets/logos/otto-group.png'
import torosLogo from '@/assets/logos/toros.png'
import tunaEanLogo from '@/assets/logos/tuna-ean.svg'
import uniempresarialLogo from '@/assets/logos/uniempresarial.png'
import unilatinaLogo from '@/assets/logos/unilatina.png'

export const linkedInUrl = 'https://www.linkedin.com/in/jose-m-cordoba/'

export const hero = {
  eyebrow: 'Technology and AI leader · Málaga, Spain',
  headline: 'I lead teams through the shift to AI.',
  intro:
    'I help organizations adopt AI in the way they plan, build and deliver products. I lead engineering for Moodle Marketplace and bring 20 years in software, including two as a CEO.',
}

export const journey = [
  'More than 1,000 students reached. Now I teach professionals to work with AI.',
  'I led the technical development of a marketplace with 2,400+ plugins and integrations.',
  'Hiring, budgets, roadmaps. And two years as a CEO.',
  'After work: guitar, double bass and softball.',
  'Let’s talk about what comes next.',
]

export const ai = {
  title: 'AI changes how a whole organization works, so I start with the people.',
  intro:
    'Tools are the easy part. Teams also need shared skills, clear ways of working and people who stay responsible for the result.',
  items: [
    {
      title: 'Adoption that spreads',
      text: 'I created an AI workshop series for one product team. It is now being extended to the whole product organization, from engineering to design.',
    },
    {
      title: 'Training for professionals',
      text: 'I teach advanced AI-assisted development, including a 25-hour course for engineers, QA, architects, technical leads and product managers.',
    },
    {
      title: 'Hands-on practice',
      text: 'I work with AI agents, connected tools and spec-driven development myself, so my decisions come from experience.',
    },
  ],
}

export const impact = [
  {
    figure: '2,400+',
    caption: 'plugins and integrations in one marketplace',
    title: 'A new marketplace for a global community',
    text: 'Led the technical development of Moodle Marketplace through its 2026 launch. It replaced a directory in use since 2011 and lets developers sell their work.',
  },
  {
    figure: '€100,000',
    marked: true,
    caption: 'saved in cloud costs a year, approximately',
    title: 'Modernization that paid off',
    text: 'Helped modernize more than 35 services for a large European company, lowering its cloud bill and making the services more stable.',
  },
]

export const principles = [
  {
    title: 'People first, with technical authority',
    text: 'I listen to the team before I decide, and I know the technology well enough to go into the detail when it matters.',
  },
  {
    title: 'Business goals become results',
    text: 'I translate what the business needs into work a team can own, and I stay with it until it delivers.',
  },
  {
    title: 'Different opinions are welcome',
    text: 'I want to hear disagreement early, while it can still improve the decision.',
  },
  {
    title: 'Bold enough to move fast',
    text: 'When the old way slows us down, I am willing to break with it, learn quickly and adjust.',
  },
]

export const experience = {
  figure: '20+',
  caption: 'years of industry experience: building software, leading teams and teaching,',
  note: 'and counting',
}

export type PlaceKind =
  'Work' | 'Teaching' | 'Studies' | 'Volunteering' | 'Own project' | 'Beyond work'

export interface Place {
  kind: PlaceKind
  name: string
  role: string
  years?: string
  text: string
  /**
   * On a white tile by default. `dark` puts it on a dark one, `square` has its own background and
   * `light` sits directly on a dark card.
   */
  logo?: { src: string; look?: 'square' | 'light' | 'dark' }
}

// Life beyond work first, then newest to oldest. The carousel opens on the first `Work` card.
export const places: Place[] = [
  {
    kind: 'Beyond work',
    name: 'Tuna de la EAN',
    logo: { src: tunaEanLogo, look: 'dark' },
    role: 'Musician and former president',
    years: 'Since 2006',
    text: 'The student musical group of Universidad EAN, on guitar and double bass.',
  },
  {
    kind: 'Beyond work',
    name: 'Toros',
    logo: { src: torosLogo, look: 'square' },
    role: 'Player, organizer and treasurer',
    years: 'Since 2025',
    text: 'A softball team I help run. We are turning it into a federated non-profit that gives back to our community.',
  },
  {
    kind: 'Work',
    name: 'Moodle',
    logo: { src: moodleLogo },
    role: 'Engineering Manager',
    years: '2025 – now',
    text: 'Leading engineering for Moodle Marketplace, and AI workshops for the product organization.',
  },
  {
    kind: 'Teaching',
    name: 'Imagina Formación',
    logo: { src: imaginaLogo, look: 'light' },
    role: 'Trainer',
    years: '2026',
    text: 'A 25-hour advanced course on AI-assisted development for software professionals.',
  },
  {
    kind: 'Own project',
    name: 'Applied AI for Engineering Managers',
    role: 'Creator',
    years: '2025',
    text: 'A talk and hands-on tutorial, from prompting to an assistant connected to Jira and GitLab.',
  },
  {
    kind: 'Work',
    name: 'Otto Group Solution Provider',
    logo: { src: ottoGroupLogo },
    role: 'Senior Software Engineer',
    years: '2024 – 2025',
    text: 'Moved services to modern Java, and gave internal talks on AI in software development.',
  },
  {
    kind: 'Teaching',
    name: 'IT Formación',
    role: 'Instructor',
    years: '2024 – 2025',
    text: 'Courses on AI-assisted development, testing with JUnit, and DevOps on AWS.',
  },
  {
    kind: 'Work',
    name: 'Adesso',
    logo: { src: adessoLogo },
    role: 'Senior Software Engineer',
    years: '2023 – 2024',
    text: 'Led the change from one large Java application to microservices.',
  },
  {
    kind: 'Work',
    name: 'EPAM Systems',
    logo: { src: epamLogo },
    role: 'Senior Software Engineer',
    years: '2021 – 2023',
    text: 'Built microservices for healthcare and financial clients.',
  },
  {
    kind: 'Work',
    name: 'Blackboard',
    logo: { src: blackboardLogo },
    role: 'Senior Software Engineer',
    years: '2020 – 2021',
    text: 'Maintained products for education and mentored teammates.',
  },
  {
    kind: 'Volunteering',
    name: 'Teletriage',
    role: 'Volunteer Tech Lead',
    years: '2020 – 2021',
    text: 'Coordinated a remote team of developers on a COVID-19 response project.',
  },
  {
    kind: 'Teaching',
    name: 'Universidad EAN',
    logo: { src: eanLogo, look: 'square' },
    role: 'Professor',
    years: '2016 – 2021',
    text: 'Software development courses that reached more than 1,000 students.',
  },
  {
    kind: 'Teaching',
    name: 'Uniempresarial',
    logo: { src: uniempresarialLogo },
    role: 'Professor',
    years: '2018 – 2020',
    text: 'Data structures, software engineering and architecture for software engineering students.',
  },
  {
    kind: 'Work',
    name: 'Presidential Agency of International Cooperation',
    logo: { src: apcColombiaLogo },
    role: 'IT Professional',
    years: '2018 – 2019',
    text: 'Software for the Colombian government and partners such as the European Union.',
  },
  {
    kind: 'Work',
    name: 'Expending',
    role: 'Chief Technology Officer',
    years: '2012 – 2020',
    text: 'Vending machines that recognize the buyer by biometrics, from the software to the partnerships.',
  },
  {
    kind: 'Volunteering',
    name: 'Free Software Installation Festival',
    role: 'Organizer and speaker',
    years: 'From 2018',
    text: 'Free software events in Bogotá. Also an organizer of Software Freedom Day.',
  },
  {
    kind: 'Studies',
    name: 'freeCodeCamp',
    logo: { src: freecodecampLogo, look: 'square' },
    role: 'Certification',
    years: '2018',
    text: 'Full stack web development.',
  },
  {
    kind: 'Work',
    name: 'Moodle administration',
    role: 'Operations and Moodle admin',
    years: '2014 – 2016',
    text: 'Installed, customized and ran a company’s Moodle platform, and trained the people using it.',
  },
  {
    kind: 'Teaching',
    name: 'Unilatina',
    logo: { src: unilatinaLogo },
    role: 'Professor',
    years: '2013',
    text: 'Project evaluation and company valuation, with the course run on Moodle.',
  },
  {
    kind: 'Studies',
    name: 'Universidad EAN',
    logo: { src: eanLogo, look: 'square' },
    role: 'Graduate',
    years: '2006 – 2023',
    text: 'Systems Engineering, a postgraduate degree in investment, and an MSc in Information Systems.',
  },
  {
    kind: 'Work',
    name: 'LionCoder',
    role: 'CEO',
    years: '2010 – 2012',
    text: 'Ran a software company in Bogotá.',
  },
  {
    kind: 'Own project',
    name: 'Independent projects',
    role: 'Developer and entrepreneur',
    years: '2006 – 2016',
    text: 'Accounting for small companies, document management for government agencies, animal nutrition statistics and more.',
  },
  {
    kind: 'Work',
    name: 'C.I. Promotora de Intercambio',
    role: 'Deputy Head of Systems',
    years: '2007 – 2008',
    text: 'An early step into leading technology, in Bogotá.',
  },
  {
    kind: 'Work',
    name: 'Corpoica',
    logo: { src: corpoicaLogo },
    role: 'Systems Assistant',
    years: '2006 – 2007',
    text: 'Where it started: Colombia’s agricultural research corporation, now called AGROSAVIA.',
  },
  {
    kind: 'Studies',
    name: 'Escuela Colombiana de Ingeniería',
    logo: { src: escuelaColombianaLogo },
    role: 'Systems Engineering',
    years: '2004 – 2006',
    text: 'First years of the degree, and first place in two programming marathons.',
  },
]
