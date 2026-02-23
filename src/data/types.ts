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

export interface FooterPhone {
  number: string
  label: string
}

export interface FooterData {
  columns: FooterColumn[]
  whatsapp: {
    label: string
    phone: string
  }
  centralRelacionamento: {
    title: string
    phones: FooterPhone[]
    schedule: string
  }
  caixaTem: {
    title: string
    description: string
  }
  ouvidoria: {
    title: string
    phone: string
    schedule: string
  }
  bottomBar: {
    copyright: string
    sacLabel: string
    sacPhone: string
  }
}

export interface HeroData {
  title: string
  subtitle: string
  benefits: string[]
  ctaText: string
  backgroundImage: string
}

export interface CloverDiscoveryHighlight {
  label: string
  description: string
}

export interface CloverDiscoveryData {
  title: string
  paragraphs: string[]
  highlights: CloverDiscoveryHighlight[]
  imagePlaceholder: string
}

export interface CTAData {
  title: string
  subtitle: string
  ctaText: string
}
