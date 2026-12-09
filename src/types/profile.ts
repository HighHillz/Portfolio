export type SocialPlatform = 'github' | 'linkedin' | 'email'

export interface SocialLinks {
  /** GitHub username, e.g. "octocat". Leave empty to hide. */
  github: string
  /** LinkedIn profile slug (the part after linkedin.com/in/). Leave empty to hide. */
  linkedin: string
  /** Public contact email. Leave empty to hide. */
  email: string
}

export interface Profile {
  name: string
  /** Lowercase brand mark shown in the navbar and footer. */
  brand: string
  /** Short list of focus areas, shown in the hero. */
  interests: string[]
  description: string
  socials: SocialLinks
}

export interface SocialLink {
  platform: SocialPlatform
  label: string
  href: string
}

export interface NavItem {
  label: string
  /** Matches the `id` of the target section. */
  id: string
}
