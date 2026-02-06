import { 
  CreditCard, 
  Zap, 
  Smartphone, 
  TrendingUp, 
  RefreshCw, 
  Settings 
} from 'lucide-react';

interface Advantage {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const advantages: Advantage[] = [
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: 'Trabalhe com as principais bandeiras, vouchers e carteiras digitais.',
    description: '',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Receba suas vendas em até 1 dia útil.',
    description: '',
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Aceite pagamentos com débito, crédito, aproximação e QR Code.',
    description: '',
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: 'Transforme celulares em maquininhas.',
    description: '',
  },
  {
    icon: <RefreshCw className="w-8 h-8" />,
    title: 'Integre, centralize e concilie as vendas num lugar só.',
    description: '',
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: 'Controle suas vendas de forma simples e rápida.',
    description: '',
  },
];

export function AdvantagesSection() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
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
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-5 bg-white rounded-xl hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {advantage.icon}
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
          ))}
        </div>
      </div>
    </section>
  );
}
