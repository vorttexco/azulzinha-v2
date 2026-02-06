import type { Metadata } from 'next'
import { inter } from '@/lib/fonts'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Azulzinha - Soluções de Pagamento',
    template: '%s | Azulzinha',
  },
  description:
    'Gestão simplificada, segurança, mais vendas e pagamentos rápidos com a azulzinha. Soluções CAIXA em parceria com a Visa.',
  openGraph: {
    title: 'Azulzinha - Soluções de Pagamento',
    description:
      'Gestão simplificada, segurança, mais vendas e pagamentos rápidos com a azulzinha.',
    siteName: 'Azulzinha',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Azulzinha - Soluções de Pagamento',
    description:
      'Gestão simplificada, segurança, mais vendas e pagamentos rápidos com a azulzinha.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
