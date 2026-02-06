# Azulzinha Web

Landing page institucional da **azulzinha** — soluções de pagamento CAIXA em parceria com a Visa.

**Equipe**: Vorttex (Fiserv)

## Overview

Site que apresenta os produtos de maquininhas azulzinha (Clover Flex, Clover Mini, azulzinha smart, azulzinha pro), funcionalidades de pagamento e benefícios para comerciantes. Construído com Next.js 15 App Router, usando Server Components por padrão e Client Components apenas onde necessário (carrosséis, navbar com scroll).

## Setup Local

### Pré-requisitos

- Node.js 18.17+
- npm 9+

### Instalação

```bash
npm install
```

### Rodando

```bash
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000).

### Build de produção

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Arquitetura

```
app/                          # Next.js App Router
├── layout.tsx                # Root layout (font Inter, metadata, globals.css)
├── page.tsx                  # Home — busca dados e monta as 10 seções
├── loading.tsx               # Loading state
├── error.tsx                 # Error boundary
├── not-found.tsx             # 404
├── robots.ts                 # robots.txt
└── sitemap.ts                # sitemap.xml

src/
├── sections/
│   ├── server/               # Server Components (sem hooks)
│   │   ├── hero-section.tsx
│   │   ├── explanation-block.tsx
│   │   ├── advantages-section.tsx
│   │   ├── card-flags-section.tsx
│   │   ├── cta-section.tsx
│   │   └── footer.tsx
│   └── client/               # Client Components ('use client')
│       ├── navbar.tsx
│       ├── features-carousel.tsx
│       ├── products-section.tsx
│       └── testimonials-carousel.tsx
├── data/
│   ├── types.ts              # Interfaces TypeScript
│   ├── *.data.ts             # Dados estáticos por seção
│   └── services/
│       └── content.service.ts  # Funções async (swap fácil para API)
├── components/ui/            # shadcn/ui (New York style)
├── lib/
│   ├── fonts.ts              # next/font/google (Inter)
│   ├── icon-resolver.tsx     # Mapeia string → componente Lucide
│   └── utils.ts              # cn() helper
├── hooks/
│   └── use-mobile.ts         # Detecção de breakpoint mobile
└── styles/
    ├── globals.css            # Tailwind directives + CSS variables
    └── design-system.ts       # Design tokens
```

### Arquivos-chave

| Path | Função |
|------|--------|
| `app/page.tsx` | Orquestra todas as seções, busca dados via `Promise.all()` |
| `src/data/services/content.service.ts` | Camada de dados — funções async prontas para trocar por fetch/API |
| `src/lib/icon-resolver.tsx` | Resolve nomes de ícone (string) para componentes Lucide |
| `src/lib/fonts.ts` | Configuração da font Inter via `next/font/google` |
| `tailwind.config.js` | Cores brand (blue/orange), font via CSS variable |

### Fluxo de dados

1. `app/page.tsx` (Server Component) chama `content.service.ts`
2. O serviço retorna dados estáticos tipados (hoje) — preparado para `fetch()` no futuro
3. Server Components importam dados diretamente ou recebem via props
4. Client Components recebem apenas dados serializáveis via props (sem JSX, ícones como strings)

## Stack

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Next.js | 15.x | Framework, App Router, SSG |
| React | 19.x | UI |
| TypeScript | 5.9 | Tipagem |
| Tailwind CSS | 3.4 | Estilos |
| shadcn/ui | New York | Componentes base |
| Lucide React | 0.562 | Ícones |

## Troubleshooting

### Warning "Next.js plugin was not detected in your ESLint configuration"

**Sintoma**: Aviso no build sobre ESLint plugin.
**Causa**: ESLint flat config (`eslint.config.js`) não é detectado pelo plugin Next.js.
**Fix**: Ignorar — é inofensivo. O lint funciona normalmente.

### `postcss.config` não encontrado

**Sintoma**: Tailwind não processa.
**Causa**: Projeto usa `"type": "module"` no package.json.
**Fix**: O arquivo deve ser `postcss.config.mjs` (não `.js`).
