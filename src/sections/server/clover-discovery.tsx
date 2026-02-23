import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { CloverDiscoveryData } from '@/data/types'

export function CloverDiscovery({ data }: { data: CloverDiscoveryData }) {
  const titleLines = data.title.split('\n')

  return (
    <section className="bg-neutral-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left — Text */}
          <div>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-brand-blue sm:text-4xl lg:text-[2.5rem]">
              {titleLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < titleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>

            <div className="mb-8 space-y-4">
              {data.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="text-sm leading-relaxed text-neutral-700 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="space-y-3">
              {data.highlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="flex items-start gap-3 text-sm sm:text-base"
                >
                  <ArrowRight className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-orange" />
                  <p className="text-neutral-700">
                    <span className="font-semibold text-brand-blue">
                      {highlight.label}
                    </span>{' '}
                    {highlight.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full overflow-hidden rounded-2xl bg-white p-8 shadow-sm">
              <Image
                src="/images/clover/maquina-clover.png"
                alt={data.imagePlaceholder}
                width={600}
                height={450}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
