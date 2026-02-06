import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarPlaceholder: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Luis Lima',
    role: 'Diretor de Estabelecimento',
    company: 'Loja de Conveniência',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt pulvinar metus, eu cursus mi tincidunt at. Tempus ac neque a, lacinia iaculis.',
    avatarPlaceholder: 'LL',
  },
  {
    id: 2,
    name: 'Marcos Silva',
    role: 'Diretor de Mercado',
    company: 'Supermercado Silva',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt pulvinar metus, eu cursus mi tincidunt at. Tempus ac neque a, lacinia iaculis.',
    avatarPlaceholder: 'MS',
  },
  {
    id: 3,
    name: 'Carla Dias',
    role: 'Diretor de Restaurante',
    company: 'Restaurante Sabor',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt pulvinar metus, eu cursus mi tincidunt at. Tempus ac neque a, lacinia iaculis.',
    avatarPlaceholder: 'CD',
  },
  {
    id: 4,
    name: 'Ana Paula',
    role: 'Gerente de Loja',
    company: 'Boutique Fashion',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt pulvinar metus, eu cursus mi tincidunt at. Tempus ac neque a, lacinia iaculis.',
    avatarPlaceholder: 'AP',
  },
  {
    id: 5,
    name: 'Roberto Costa',
    role: 'Proprietário',
    company: 'Padaria do Bairro',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt pulvinar metus, eu cursus mi tincidunt at. Tempus ac neque a, lacinia iaculis.',
    avatarPlaceholder: 'RC',
  },
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const getVisibleIndices = () => {
    if (isMobile) {
      return [currentIndex];
    }
    const prev = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    const next = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    return [prev, currentIndex, next];
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-800">
            Histórias reais de quem já é{' '}
            <span className="text-brand-blue">azulzinha</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-10 h-10 lg:w-12 lg:h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-neutral-600 hover:text-brand-blue hover:shadow-xl transition-all"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-10 h-10 lg:w-12 lg:h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-neutral-600 hover:text-brand-blue hover:shadow-xl transition-all"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Cards Container */}
          <div className="flex items-center justify-center gap-4 lg:gap-6 py-4">
            {isMobile ? (
              // Mobile: Single card
              <div className="w-full max-w-sm bg-white rounded-2xl border border-neutral-200 p-6 shadow-lg">
                <Quote className="w-8 h-8 text-brand-blue/20 mb-4" />
                <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                  {testimonials[currentIndex].content}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-semibold">
                    {testimonials[currentIndex].avatarPlaceholder}
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-xs text-neutral-500">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Desktop: Three cards with opacity
              testimonials.map((testimonial, index) => {
                const isVisible = visibleIndices.includes(index);
                const isCenter = index === currentIndex;
                
                if (!isVisible) return null;
                
                return (
                  <div
                    key={testimonial.id}
                    className={`transition-all duration-500 ${
                      isCenter
                        ? 'w-full max-w-md opacity-100 scale-100 z-10'
                        : 'w-full max-w-sm opacity-40 scale-90 hidden lg:block'
                    }`}
                  >
                    <div
                      className={`bg-white rounded-2xl border p-6 ${
                        isCenter
                          ? 'border-brand-blue shadow-xl'
                          : 'border-neutral-200 shadow-md'
                      }`}
                    >
                      <Quote
                        className={`w-8 h-8 mb-4 ${
                          isCenter ? 'text-brand-blue/20' : 'text-neutral-200'
                        }`}
                      />
                      <p
                        className={`text-sm leading-relaxed mb-6 ${
                          isCenter ? 'text-neutral-600' : 'text-neutral-400'
                        }`}
                      >
                        {testimonial.content}
                      </p>
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                            isCenter
                              ? 'bg-brand-blue/10 text-brand-blue'
                              : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {testimonial.avatarPlaceholder}
                        </div>
                        <div>
                          <h4
                            className={`font-semibold ${
                              isCenter ? 'text-neutral-800' : 'text-neutral-400'
                            }`}
                          >
                            {testimonial.name}
                          </h4>
                          <p
                            className={`text-xs ${
                              isCenter ? 'text-neutral-500' : 'text-neutral-300'
                            }`}
                          >
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-6 bg-brand-blue'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
