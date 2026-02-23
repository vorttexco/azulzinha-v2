import { navLinks } from '@/data/navbar.data'
import { heroData } from '@/data/hero.data'
import { features } from '@/data/features.data'
import { explanationTitle, explanationDescription, explanationAdvantages } from '@/data/explanation.data'
import { products } from '@/data/products.data'
import { advantages } from '@/data/advantages.data'
import { cardFlags } from '@/data/card-flags.data'
import { testimonials } from '@/data/testimonials.data'
import { footerData } from '@/data/footer.data'
import { cloverDiscoveryData } from '@/data/clover-discovery.data'
import type {
  NavLink,
  HeroData,
  FeatureCard,
  ExplanationAdvantage,
  Product,
  Advantage,
  CardFlag,
  Testimonial,
  FooterData,
  CloverDiscoveryData,
  CTAData,
} from '@/data/types'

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

export async function getFooterData(): Promise<FooterData> {
  return footerData
}

export async function getCloverDiscoveryData(): Promise<CloverDiscoveryData> {
  return cloverDiscoveryData
}

export async function getCTAData(): Promise<CTAData> {
  return {
    title: 'Com azulzinha da\nCAIXA você pode\nmuito mais!',
    subtitle: 'Conte com as melhores taxas e condições para crescer, gerir e prosperar com seu negócio.',
    ctaText: 'Peça já a sua',
  }
}
