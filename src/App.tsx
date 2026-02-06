import { Navbar } from './sections/Navbar';
import { HeroSection } from './sections/HeroSection';
import { FeaturesCarousel } from './sections/FeaturesCarousel';
import { ExplanationBlock } from './sections/ExplanationBlock';
import { ProductsSection } from './sections/ProductsSection';
import { AdvantagesSection } from './sections/AdvantagesSection';
import { CardFlagsSection } from './sections/CardFlagsSection';
import { TestimonialsCarousel } from './sections/TestimonialsCarousel';
import { CTASection } from './sections/CTASection';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesCarousel />
        <ExplanationBlock />
        <ProductsSection />
        <AdvantagesSection />
        <CardFlagsSection />
        <TestimonialsCarousel />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
