import { resolveIcon } from '@/lib/icon-resolver'
import type { Advantage } from '@/data/types'

export function AdvantagesSection({ advantages }: { advantages: Advantage[] }) {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800 max-w-3xl mx-auto leading-relaxed">
            Tenha muito mais tranquilidade para transformar o seu
            comércio e impulsionar as vendas com{' '}
            <span className="text-brand-blue">agilidade e segurança.</span>
          </h2>
        </div>

        {/* Advantages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {advantages.map((advantage, index) => {
            const Icon = resolveIcon(advantage.iconName)
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-5 bg-white rounded-xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-neutral-800 text-sm leading-relaxed">
                    {advantage.title}
                  </h3>
                  {advantage.description && (
                    <p className="text-sm text-neutral-600 mt-1">
                      {advantage.description}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
