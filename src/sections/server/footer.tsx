import Link from 'next/link'
import { Phone, MessageCircle, ExternalLink } from 'lucide-react'
import type { FooterColumn } from '@/data/types'

export function Footer({ columns }: { columns: FooterColumn[] }) {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 lg:gap-12">
          {/* Logo & Contact */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">a</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight text-white">
                  azulzinha
                </span>
                <span className="text-[10px] leading-tight text-white/60">
                  powered by VISA
                </span>
              </div>
            </Link>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-brand-orange" />
                <div>
                  <p className="text-xs text-white/60">Fale com a Zulu pelo WhatsApp</p>
                  <p className="text-sm">(11) 94147-3336</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-white/60 mb-2">CENTRAL DE RELACIONAMENTO</p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <p className="text-sm">3003 5365</p>
                </div>
                <p className="text-xs text-white/60 mt-1">
                  Capitais e Grandes Centros
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-orange" />
                <p className="text-sm">0800 729 5365</p>
              </div>

              <div>
                <p className="text-xs text-white/60 mb-1">AZULZINHA NO CAIXA TEM</p>
                <p className="text-xs text-white/60">
                  Atendimento somente via chatbot pelo App CAIXA Tem
                </p>
              </div>

              <div>
                <p className="text-xs text-white/60 mb-1">OUVIDORIA</p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <p className="text-sm">0800 727 4655</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Columns */}
          {columns.map((column, index) => (
            <div key={index}>
              <h3 className="font-semibold text-sm mb-4 text-white">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-brand-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xl font-bold text-white">CAIXA</span>
              <span className="text-xs text-white/60">
                © 2025 Banco do Brasil Instituição de Pagamento Ltda. Todos os direitos reservados.
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-lg font-bold text-white">fiserv.</span>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
              >
                Dúvidas?
                <ExternalLink className="w-4 h-4 text-brand-orange" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
