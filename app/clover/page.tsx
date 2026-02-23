import type { Metadata } from 'next'
import { Navbar } from '@/sections/client/navbar'
import { HeroSection } from '@/sections/server/hero-section'
import { CloverDiscovery } from '@/sections/server/clover-discovery'
import { Footer } from '@/sections/server/footer'
import {
  getNavLinks,
  getHeroData,
  getCloverDiscoveryData,
  getFooterData,
} from '@/data/services/content.service'

export const metadata: Metadata = {
  title: 'Clover',
  description: 'Soluções Clover para o seu negócio.',
}

export default async function CloverPage() {
  const [navLinks, heroData, cloverDiscoveryData, footerData] =
    await Promise.all([
      getNavLinks(),
      getHeroData(),
      getCloverDiscoveryData(),
      getFooterData(),
    ])

  return (
    <div className="min-h-screen bg-white">
      <Navbar navLinks={navLinks} />
      <main>
        <HeroSection data={heroData} />
        <CloverDiscovery data={cloverDiscoveryData} />
      </main>
      <Footer data={footerData} />
    </div>
  )
}
