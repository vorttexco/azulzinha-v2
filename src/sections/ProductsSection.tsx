import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef } from 'react';

interface Product {
  id: number;
  name: string;
  description: string;
  features: string[];
  imagePlaceholder: string;
  link: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Clover Flex',
    description: 'Receba pagamentos e gerencie seu negócio com flexibilidade e tenha todos os recursos na palma da mão com um checkout rápido e prático.',
    features: ['Portátil', 'Tela touchscreen', 'Wi-Fi e 4G'],
    imagePlaceholder: 'Clover Flex',
    link: '#',
  },
  {
    id: 2,
    name: 'Clover Mini',
    description: 'Aceite uma variedade de meios de pagamento, tenha uma visão completa do negócio.',
    features: ['Compacto', 'Multiusuário', 'Gestão integrada'],
    imagePlaceholder: 'Clover Mini',
    link: '#',
  },
  {
    id: 3,
    name: 'azulzinha smart',
    description: 'Nossa azulzinha mais completa, moderna, eficiente e com muito mais funcionalidades para multiplicar seu sucesso.',
    features: ['Alta performance', 'Bateria longa', 'Conectividade total'],
    imagePlaceholder: 'azulzinha smart',
    link: '#',
  },
  {
    id: 4,
    name: 'azulzinha pro',
    description: 'Nossa azulzinha mais prática e versátil. Ideal para levar até o cliente e agilizar o atendimento.',
    features: ['Portátil', 'Impressora integrada', 'Bateria de longa duração'],
    imagePlaceholder: 'azulzinha pro',
    link: '#',
  },
];

export function ProductsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.scrollWidth / products.length;
      carouselRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? products.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === products.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = carouselRef.current.scrollWidth / products.length;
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
            Escolha a azulzinha ideal para o seu{' '}
            <span className="text-brand-blue">negócio</span>
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-blue-dark font-medium transition-colors"
          >
            Peça a sua azulzinha
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Products Carousel */}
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
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[calc(25%-18px)] snap-start bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-xl transition-all duration-300 group ${
                  index === currentIndex ? 'ring-2 ring-brand-blue' : ''
                }`}
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-neutral-100 to-neutral-50 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center p-4">
                    <div className="w-20 h-28 mx-auto mb-2 bg-white rounded-lg shadow-md flex items-center justify-center border border-neutral-200">
                      <span className="text-xs text-neutral-400 text-center px-2">
                        {product.imagePlaceholder}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-3">
                    {product.description}
                  </p>
                  
                  {/* Features Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-brand-blue/10 text-brand-blue rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <a
                    href={product.link}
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
            {products.map((_, index) => (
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
