import type { FooterData } from './types'

export const footerData: FooterData = {
  columns: [
    {
      title: 'Para sua Empresa',
      links: [
        { label: 'Maquininhas', href: '#' },
        { label: 'Vendas Online', href: '#' },
        { label: 'Gestão', href: '#' },
      ],
    },
    {
      title: 'Para sua Lotérica',
      links: [
        { label: 'Serviços de Conveniência', href: '#' },
      ],
    },
    {
      title: 'Para sua MEI',
      links: [
        { label: 'App CAIXA Tem', href: '#' },
      ],
    },
    {
      title: 'Para Você',
      links: [
        { label: 'Serviços de Conveniência', href: '#' },
      ],
    },
    {
      title: 'Conteúdo',
      links: [
        { label: 'Blog da azulzinha', href: '#' },
      ],
    },
    {
      title: 'Suporte',
      links: [
        { label: 'Central de Ajuda', href: '#' },
        { label: 'Taxas', href: '#' },
      ],
    },
    {
      title: 'Avisos Legais',
      links: [
        { label: 'Contrato de Credenciamento azulzinha', href: '#' },
        { label: 'Contrato de Credenciamento CAIXA Tem', href: '#' },
        { label: 'Política de Privacidade', href: '#' },
        { label: 'Política de Cookies', href: '#' },
        { label: 'LGPD', href: '#' },
      ],
    },
  ],
  whatsapp: {
    label: 'Fale com a Zuli pelo WhatsApp',
    phone: '(11) 94147-3336',
  },
  centralRelacionamento: {
    title: 'CENTRAL DE RELACIONAMENTO',
    phones: [
      { number: '3003 5365', label: 'Capital e Grande São Paulo' },
      { number: '0800 729 5365', label: 'Demais localidades' },
    ],
    schedule: 'Segunda a Domingo das 08h00 às 22h00 (exceto feriados)',
  },
  caixaTem: {
    title: 'AZULZINHA NO CAIXA TEM',
    description: 'Atendimento somente via chatbot pelo App CAIXA Tem',
  },
  ouvidoria: {
    title: 'OUVIDORIA',
    phone: '0800 727 4655',
    schedule: 'Segunda a Sexta das 09h00 às 18h00 (exceto feriados)',
  },
  bottomBar: {
    copyright: '© 2025 Fiserv do Brasil Instituição de Pagamento Ltda. Todos os direitos reservados.',
    sacLabel: 'SAC Fiserv (24h):',
    sacPhone: '0800 770 6207',
  },
}
