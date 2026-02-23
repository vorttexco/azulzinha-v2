import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { HeroData } from '@/data/types'

export function HeroSection({ data }: { data: HeroData }) {
  const titleLines = data.title.split('\n')

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 via-brand-blue/85 to-brand-blue/60">
        <Image
          src={data.backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover mix-blend-overlay opacity-40"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            {titleLines.map((line, i) => (
              <span key={i}>
                {line}
                {i < titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-xl">
            {data.subtitle}
          </p>

          <ul className="space-y-3 mb-10">
            {data.benefits.map((benefit, index) => (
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
              {data.ctaText}
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
