// Central place for site-wide constants: contact, social links, navigation.
// Email is intentionally split into parts and assembled at runtime so it is
// not trivially scrapable as plain text in the HTML source.

export const EMAIL_PARTS = {
  user: 'acearoundthecake',
  domain: 'gmail',
  tld: 'com',
}

export function getEmail(): string {
  return `${EMAIL_PARTS.user}@${EMAIL_PARTS.domain}.${EMAIL_PARTS.tld}`
}

export const SOCIAL = {
  instagram: {
    label: 'Instagram',
    handle: '@acearoundthecake_podcast',
    url: 'https://instagram.com/acearoundthecake_podcast',
  },
  discord: {
    label: 'Discord',
    handle: '#ace-around-the-cake',
    url: 'https://discord.gg/HnkcTgX',
    supportUrl: 'https://aspecgerman.de/',
  },
  youtube: {
    label: 'YouTube',
    handle: 'ACE AROund the Cake',
    url: 'https://www.youtube.com/@acearoundthecake',
  },
} as const

export const PAYPAL_URL = 'https://paypal.me/'

// Primary navigation used in both the header and the footer.
export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/podcast', label: 'Podcast' },
  { to: '/blog', label: 'Blog' },
  { to: '/unterstuetzen', label: 'Unterstützen' },
  { to: '/kontakt', label: 'Kontakt' },
] as const
