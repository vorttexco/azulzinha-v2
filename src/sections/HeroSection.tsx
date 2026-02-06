import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';

export function HeroSection() {
  const benefits = [
    'Receba suas vendas no crédito em até 30 dias',
    'Aceite as principais bandeiras e carteiras digitais',
    'Acompanhe seus recebimentos em tempo real',
  ];

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 via-brand-blue/85 to-brand-blue/60">
        {/* Placeholder for hero background image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            Com azulzinha você
            <br />
            pode muito mais.
          </h1>
          
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-xl">
            Gestão simplificada, segurança, mais vendas e pagamentos rápidos com a azulzinha.
          </p>

          <ul className="space-y-3 mb-10">
            {benefits.map((benefit, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-white/90"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-orange flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </span>
                <span className="text-sm sm:text-base">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-6 text-base group"
            >
              Peça sua azulzinha
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
