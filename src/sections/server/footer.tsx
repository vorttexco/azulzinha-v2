import type { FooterData } from '@/data/types'

export function Footer({ data }: { data: FooterData }) {
  const leftColumns = data.columns.slice(0, 4)
  const middleColumns = data.columns.slice(4)

  return (
    <footer className="bg-white">
      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 xl:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {/* Left Column — Link Groups */}
          <div className="space-y-8">
            {leftColumns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-2 text-sm font-semibold text-brand-blue">
                  {column.title}
                </h3>
                <ul className="space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-neutral-600 transition-colors hover:text-brand-blue"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Middle Column — Link Groups */}
          <div className="space-y-8">
            {middleColumns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-2 text-sm font-semibold text-brand-blue">
                  {column.title}
                </h3>
                <ul className="space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-neutral-600 transition-colors hover:text-brand-blue"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Column — Contact Info */}
          <div className="space-y-6">
            {/* WhatsApp */}
            <div className="flex items-start gap-3">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-sky-100">
                <span className="text-xl font-bold text-brand-blue">Z</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-blue">
                  {data.whatsapp.label}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <svg
                    className="h-4 w-4 text-neutral-500"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-sm text-neutral-700">
                    {data.whatsapp.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* Central de Relacionamento */}
            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-blue">
                {data.centralRelacionamento.title}
              </h4>
              {data.centralRelacionamento.phones.map((phone) => (
                <div key={phone.number} className="mb-1">
                  <p className="text-sm font-medium text-neutral-800">
                    {phone.number}
                  </p>
                  <p className="text-xs text-neutral-500">{phone.label}</p>
                </div>
              ))}
              <p className="mt-2 text-xs text-neutral-400">
                {data.centralRelacionamento.schedule}
              </p>
            </div>

            {/* Azulzinha no CAIXA Tem */}
            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-blue">
                {data.caixaTem.title}
              </h4>
              <p className="text-sm text-neutral-600">
                {data.caixaTem.description}
              </p>
            </div>

            {/* Ouvidoria */}
            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-blue">
                {data.ouvidoria.title}
              </h4>
              <p className="text-sm font-medium text-neutral-800">
                {data.ouvidoria.phone}
              </p>
              <p className="mt-1 text-xs text-neutral-400">
                {data.ouvidoria.schedule}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-8 xl:px-12">
          {/* CAIXA Cartões */}
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold tracking-tight text-brand-blue">
              CAIXA
            </span>
            <span className="text-lg font-light text-neutral-400">
              Cartões
            </span>
          </div>

          {/* Copyright & SAC */}
          <div className="text-center">
            <p className="text-xs text-neutral-500">
              {data.bottomBar.copyright}
            </p>
            <p className="text-xs text-neutral-500">
              {data.bottomBar.sacLabel}{' '}
              <a
                href={`tel:${data.bottomBar.sacPhone.replace(/\s/g, '')}`}
                className="underline transition-colors hover:text-brand-blue"
              >
                {data.bottomBar.sacPhone}
              </a>
            </p>
          </div>

          {/* Fiserv & Dúvidas */}
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-neutral-700">fiserv.</span>
            <a
              href="#"
              className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-600 transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              Dúvidas?
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue">
                <svg
                  className="h-3.5 w-3.5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
