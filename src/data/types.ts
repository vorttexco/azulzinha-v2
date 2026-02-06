export interface NavLink {
  label: string
  href: string
}

export interface FeatureCard {
  id: number
  title: string
  description: string
  iconName: string
  imagePlaceholder: string
  link: string
}

export interface Product {
  id: number
  name: string
  description: string
  features: string[]
  imagePlaceholder: string
  link: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  avatarPlaceholder: string
}

export interface Advantage {
  iconName: string
  title: string
  description: string
}

export interface ExplanationAdvantage {
  iconName: string
  title: string
  description: string
}

export interface CardFlag {
  name: string
  color: string
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface HeroData {
  title: string
  subtitle: string
  benefits: string[]
  ctaText: string
  backgroundImage: string
}

export interface CTAData {
  title: string
  subtitle: string
  ctaText: string
}
