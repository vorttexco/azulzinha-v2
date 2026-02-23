import { ArrowRight } from 'lucide-react'
import type { CardFlag } from '@/data/types'

export function CardFlagsSection({ cardFlags }: { cardFlags: CardFlag[] }) {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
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
  )
}
