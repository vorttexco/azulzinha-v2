import { TrendingUp } from 'lucide-react'
import { resolveIcon } from '@/lib/icon-resolver'
import type { ExplanationAdvantage } from '@/data/types'

interface ExplanationBlockProps {
  data: {
    title: string
    description: string
    advantages: ExplanationAdvantage[]
  }
}

export function ExplanationBlock({ data }: ExplanationBlockProps) {
  const titleParts = data.title.split('\n')

  return (
    <section className="py-16 lg:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
              {titleParts.map((part, i) => (
                <span key={i}>
                  {i === titleParts.length - 1 ? (
                    <>
                      para <span className="text-brand-blue">{part.replace('para ', '')}</span>
                    </>
                  ) : (
                    part
                  )}
                  {i < titleParts.length - 1 && <br />}
                </span>
              ))}
            </h2>

            <p className="text-neutral-600 mb-8 max-w-lg">
              {data.description}
            </p>

            {/* Advantages Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {data.advantages.map((item, index) => {
                const Icon = resolveIcon(item.iconName)
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center text-brand-blue">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-800 text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-blue/20 to-brand-blue/5 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 mx-auto mb-4 bg-brand-blue/10 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-12 h-12 text-brand-blue/40" />
                </div>
                <span className="text-neutral-400 text-sm">Imagem: Empreendedor usando azulzinha</span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-orange/20 rounded-full blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
