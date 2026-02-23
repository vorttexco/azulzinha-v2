import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingUp } from 'lucide-react'
import type { CTAData } from '@/data/types'

export function CTASection({ data }: { data: CTAData }) {
  const titleLines = data.title.split('\n')

  return (
    <section className="py-16 lg:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="relative bg-brand-blue rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="p-8 lg:p-12 xl:p-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                {titleLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < titleLines.length - 1 && <br />}
                  </span>
                ))}
              </h2>

              <p className="text-white/80 mb-8 max-w-md">
                {data.subtitle}
              </p>

              <Button
                size="lg"
                className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-6 text-base group"
              >
                {data.ctaText}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {/* Right Image Placeholder */}
            <div className="relative h-64 lg:h-full min-h-[300px] lg:min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-l from-brand-blue/50 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <TrendingUp className="w-12 h-12 text-white/60" />
                  </div>
                  <span className="text-white/60 text-sm">Imagem: Empreendedor de sucesso</span>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-brand-orange/20 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
