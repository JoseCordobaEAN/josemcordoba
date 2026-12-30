import { roles, type Role } from '@/content/experience'

// Blank tapes used to come in bold stripes. These are the colours of the site.
const looks = [
  { '--tape-bg': '#006272', '--tape-text': '#ffffff', '--one': '#9fd3d8', '--two': '#ffc94d' },
  { '--tape-bg': '#f6ecd6', '--tape-text': '#08262c', '--one': '#006272', '--two': '#f0b429' },
  { '--tape-bg': '#08262c', '--tape-text': '#ffffff', '--one': '#2a8d9c', '--two': '#ffc94d' },
  { '--tape-bg': '#ffc94d', '--tape-text': '#08262c', '--one': '#08262c', '--two': '#ffffff' },
  { '--tape-bg': '#b9d8dc', '--tape-text': '#08262c', '--one': '#006272', '--two': '#ffffff' },
]
const blank = {
  '--tape-bg': '#ffffff',
  '--tape-text': '#08262c',
  '--one': '#006272',
  '--two': '#006272',
}

export interface Tape {
  name: string
  title: string
  subtitle: string
  years: string
  look: Record<string, string>
  /** Missing on the last tape, which is still empty. */
  role?: Role
}

/** From the oldest role to the newest, and then one for whatever comes next. */
export const tapes: Tape[] = [
  ...roles
    .map((role, index) => ({
      name: role.short ?? role.name,
      title: role.name,
      subtitle: role.role,
      years: role.years ?? '',
      look: looks[index % looks.length]!,
      role,
    }))
    .reverse(),
  { name: 'Next', title: 'What comes next?', subtitle: 'Not recorded yet', years: '', look: blank },
]

export const newest = tapes.length - 2
