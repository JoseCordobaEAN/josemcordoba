import { impact, places, type Place } from '@/content/home'

export type RoleType = 'startup' | 'leadership' | 'engineering' | 'teaching'

export const roleTypes: { type: RoleType; label: string }[] = [
  { type: 'leadership', label: 'Leadership' },
  { type: 'startup', label: 'Startup' },
  { type: 'engineering', label: 'Engineering' },
  { type: 'teaching', label: 'Teaching' },
]

export interface Role extends Place {
  types: RoleType[]
  /** Longer text, one paragraph each. The role can only be opened when it has some. */
  details?: string[]
}

/**
 * What this page adds to the cards of the home page, by the name in `places`. Texts, dates and
 * logos stay in `home.ts`, so they never differ between the two pages.
 */
export const additions: Record<string, Pick<Role, 'types' | 'details'>> = {
  Moodle: {
    types: ['leadership', 'engineering'],
    details: impact.filter(({ text }) => text.includes('Moodle Marketplace')).map((i) => i.text),
  },
  'Imagina Formación': { types: ['teaching'] },
  'Applied AI for Engineering Managers': { types: ['teaching'] },
  'Otto Group Solution Provider': { types: ['engineering'] },
  'IT Formación': { types: ['teaching'] },
  Adesso: { types: ['engineering'] },
  'EPAM Systems': { types: ['engineering'] },
  Blackboard: { types: ['engineering'] },
  Teletriage: { types: ['leadership', 'engineering'] },
  'Universidad EAN': { types: ['teaching'] },
  Uniempresarial: { types: ['teaching'] },
  'Presidential Agency of International Cooperation': { types: ['engineering'] },
  Expending: { types: ['startup', 'leadership', 'engineering'] },
  // Community work that fits none of the filters, so it only shows under "All".
  'Free Software Installation Festival': { types: [] },
  'Moodle administration': { types: ['engineering'] },
  Unilatina: { types: ['teaching'] },
  LionCoder: { types: ['startup', 'leadership'] },
  'Independent projects': { types: ['startup', 'engineering'] },
  'C.I. Promotora de Intercambio': { types: ['leadership'] },
  Corpoica: { types: ['engineering'] },
}

/** Newest first, like `places`. Studies and life beyond work are not roles. */
export const roles: Role[] = places
  .filter(({ kind }) => kind !== 'Studies' && kind !== 'Beyond work')
  .map((place) => ({ ...place, ...(additions[place.name] ?? { types: [] }) }))
