import {
  getHeroData,
  getFeatures,
  getExplanationData,
  getProducts,
  getAdvantages,
  getCardFlags,
  getTestimonials,
  getFooterColumns,
  getCTAData,
  getNavLinks,
} from '@/data/services/content.service'

import { Navbar } from '@/sections/client/navbar'
import { HeroSection } from '@/sections/server/hero-section'
import { FeaturesCarousel } from '@/sections/client/features-carousel'
import { ExplanationBlock } from '@/sections/server/explanation-block'
import { ProductsSection } from '@/sections/client/products-section'
import { AdvantagesSection } from '@/sections/server/advantages-section'
import { CardFlagsSection } from '@/sections/server/card-flags-section'
import { TestimonialsCarousel } from '@/sections/client/testimonials-carousel'
import { CTASection } from '@/sections/server/cta-section'
import { Footer } from '@/sections/server/footer'

export default async function HomePage() {
  const [
    navLinks,
    heroData,
    features,
    explanationData,
    products,
    advantages,
    cardFlags,
    testimonials,
    footerColumns,
    ctaData,
  ] = await Promise.all([
    getNavLinks(),
    getHeroData(),
    getFeatures(),
    getExplanationData(),
    getProducts(),
    getAdvantages(),
    getCardFlags(),
    getTestimonials(),
    getFooterColumns(),
    getCTAData(),
  ])

  return (
    <div className="min-h-screen bg-white">
      <Navbar navLinks={navLinks} />
      <main>
        <HeroSection data={heroData} />
        <FeaturesCarousel features={features} />
        <ExplanationBlock data={explanationData} />
        <ProductsSection products={products} />
        <AdvantagesSection advantages={advantages} />
        <CardFlagsSection cardFlags={cardFlags} />
        <TestimonialsCarousel testimonials={testimonials} />
        <CTASection data={ctaData} />
      </main>
      <Footer columns={footerColumns} />
    </div>
  )
}
