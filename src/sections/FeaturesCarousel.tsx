import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Link2, Smartphone, Wallet, Phone } from 'lucide-react';

interface FeatureCard {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  imagePlaceholder: string;
  link: string;
}

const features: FeatureCard[] = [
  {
    id: 1,
    title: 'Link de Pagamento',
    description: 'Venda muito mais pela internet, redes sociais e aplicativos de mensagens com links seguros e ilimitados.',
    icon: <Link2 className="w-6 h-6" />,
    imagePlaceholder: 'Link de Pagamento',
    link: '#',
  },
  {
    id: 2,
    title: 'Pix por aproximação',
    description: 'Agora é só aproximar e pagar via carteira digital ou pelo App do banco.',
    icon: <Smartphone className="w-6 h-6" />,
    imagePlaceholder: 'Pix por aproximação',
    link: '#',
  },
  {
    id: 3,
    title: 'App azulzinha aproxima',
    description: 'Controle suas vendas, antecipe recebíveis, crie links de pagamento e muito mais.',
    icon: <Wallet className="w-6 h-6" />,
    imagePlaceholder: 'App azulzinha',
    link: '#',
  },
  {
    id: 4,
    title: 'Recarga e telefonia',
    description: 'Habilite o serviço sem custo na sua maquininha e tenha uma oportunidade extra de receita.',
    icon: <Phone className="w-6 h-6" />,
    imagePlaceholder: 'Recarga e telefonia',
    link: '#',
  },
];

export function FeaturesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.scrollWidth / features.length;
      carouselRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? features.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === features.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = carouselRef.current.scrollWidth / features.length;
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
      }
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
            Transforme o dia a dia do seu{' '}
            <span className="text-brand-blue">negócio</span>
            <br className="hidden sm:block" />
            {' '}com a <span className="text-brand-blue">azulzinha</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <button
            onClick={handlePrev}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full items-center justify-center text-neutral-600 hover:text-brand-blue hover:shadow-xl transition-all"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full items-center justify-center text-neutral-600 hover:text-brand-blue hover:shadow-xl transition-all"
            aria-label="Próximo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Cards */}
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 lg:overflow-visible"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[calc(25%-18px)] snap-start bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-xl transition-all duration-300 group ${
                  index === currentIndex ? 'ring-2 ring-brand-blue' : ''
                }`}
              >
                {/* Image Placeholder */}
                <div className="h-40 bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue">
                        {feature.icon}
                      </div>
                      <span className="text-xs text-neutral-400">{feature.imagePlaceholder}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-3">
                    {feature.description}
                  </p>
                  <a
                    href={feature.link}
                    className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue hover:text-brand-blue-dark transition-colors group/link"
                  >
                    Saiba mais
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator - Mobile */}
          <div className="flex justify-center gap-2 mt-6 lg:hidden">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  scrollToIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-6 bg-brand-blue'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
