/** Single source of truth for identity, links and navigation. All values come from the existing
 *  portfolio (index.html) and the resume PDF — nothing here is invented. */
export const SITE = {
  name: 'Rahul Sharma',
  role: 'Software Engineer',
  url: 'https://3d-portfolio-zeta-roan.vercel.app',
  email: 'rahulsharmajan20@gmail.com',
  phone: '+91-9105989864',
  phoneHref: 'tel:+919105989864',
  github: 'https://github.com/rahu-ul',
  githubRepos: 'https://github.com/rahu-ul/',
  linkedin: 'https://www.linkedin.com/in/rahu-ul',
  leetcode: 'https://leetcode.com/u/rahulsharmaglb',
  resume: '/Rahul_Sharma_Resume.pdf',
  description:
    'Rahul Sharma — software engineer building scalable backend systems, AI-powered applications and full-stack products. Creator of RapidKV, a Redis-inspired key-value store in Java.',
} as const

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

/** Every section id the scroll-spy should track, in page order. */
export const SECTION_IDS = ['top', 'impact', 'work', 'lab', 'about', 'skills', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]
