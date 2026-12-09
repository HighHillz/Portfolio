import type { NavItem, Profile, SocialLink } from '../types/profile'

/**
 * Single source of truth for personal information.
 * Social links left empty are hidden across the site, so no broken links ship.
 */
export const profile: Profile = {
  name: 'Annamalai',
  brand: 'annamalai',
  description:
    'Student, developer and technology enthusiast. Building, experimenting and learning along the way.',
  interests: ['Software development', 'Artificial intelligence', 'Automation'],
  socials: {
    github: 'HighHillz',
    linkedin: 'annamalai-a-7a2b12375/',
    email: 'annamalai.2006.a@gmail.com',
  },
}

export const navItems: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

const { github, linkedin, email } = profile.socials

export const githubUrl = github ? `https://github.com/${github}` : null

/** Only the social links that have been configured, in display order. */
export const socialLinks: SocialLink[] = [
  githubUrl && { platform: 'github', label: 'GitHub', href: githubUrl },
  linkedin && {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: `https://www.linkedin.com/in/${linkedin}`,
  },
  email && { platform: 'email', label: 'Email', href: `mailto:${email}` },
].filter((link): link is SocialLink => Boolean(link))
