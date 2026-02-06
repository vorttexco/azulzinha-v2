import { ArrowRight } from 'lucide-react';

interface CardFlag {
  name: string;
  color: string;
}

const cardFlags: CardFlag[] = [
  { name: 'ELO', color: '#FF6B00' },
  { name: 'Mastercard', color: '#EB001B' },
  { name: 'VISA', color: '#1A1F71' },
  { name: 'Hipercard', color: '#B3121D' },
  { name: 'AMEX', color: '#006FCF' },
  { name: 'Diners', color: '#004E94' },
];

export function CardFlagsSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Card Flags */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 lg:gap-6">
            {cardFlags.map((flag, index) => (
              <div
                key={index}
                className="flex items-center justify-center px-4 py-2 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer"
                title={flag.name}
              >
                <span
                  className="font-bold text-sm"
                  style={{ color: flag.color }}
                >
                  {flag.name}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Link */}
          <a
            href="#bandeiras"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-blue-dark font-medium transition-colors group whitespace-nowrap"
          >
            Consulte todas as bandeiras
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
