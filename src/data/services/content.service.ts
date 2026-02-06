import { navLinks } from '../navbar.data'
import { heroData } from '../hero.data'
import { features } from '../features.data'
import { explanationTitle, explanationDescription, explanationAdvantages } from '../explanation.data'
import { products } from '../products.data'
import { advantages } from '../advantages.data'
import { cardFlags } from '../card-flags.data'
import { testimonials } from '../testimonials.data'
import { footerColumns } from '../footer.data'
import type {
  NavLink,
  HeroData,
  FeatureCard,
  ExplanationAdvantage,
  Product,
  Advantage,
  CardFlag,
  Testimonial,
  FooterColumn,
  CTAData,
} from '../types'

export async function getNavLinks(): Promise<NavLink[]> {
  return navLinks
}

export async function getHeroData(): Promise<HeroData> {
  return heroData
}

export async function getFeatures(): Promise<FeatureCard[]> {
  return features
}

export async function getExplanationData(): Promise<{
  title: string
  description: string
  advantages: ExplanationAdvantage[]
}> {
  return {
    title: explanationTitle,
    description: explanationDescription,
    advantages: explanationAdvantages,
  }
}

export async function getProducts(): Promise<Product[]> {
  return products
}

export async function getAdvantages(): Promise<Advantage[]> {
  return advantages
}

export async function getCardFlags(): Promise<CardFlag[]> {
  return cardFlags
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials
}

export async function getFooterColumns(): Promise<FooterColumn[]> {
  return footerColumns
}

export async function getCTAData(): Promise<CTAData> {
  return {
    title: 'Com azulzinha da\nCAIXA você pode\nmuito mais!',
    subtitle: 'Conte com as melhores taxas e condições para crescer, gerir e prosperar com seu negócio.',
    ctaText: 'Peça já a sua',
  }
}
