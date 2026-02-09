# Project Rules — Azulzinha Web

> Regras universais do projeto. Aplicam-se independentemente de módulo ou tecnologia.
> Regras de frontend (componentes, estilização) → `.claude/rules/frontend.md`

---

## 1. Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript ~5.9**
- ESM project (`"type": "module"` em `package.json`) — configs usam `.mjs` quando necessário (ex: `postcss.config.mjs`)
- shadcn/ui (new-york, RSC, Lucide icons) · Tailwind CSS 3 · `tailwindcss-animate`
- Scripts: `npm run dev` | `npm run build` | `npm run lint`

---

## 2. Estrutura de Pastas

```
app/                        # App Router (layout, page, error, global-error, not-found, loading, robots, sitemap)
src/
  sections/server/          # Server Components (default — sem 'use client')
  sections/client/          # Client Components ('use client' obrigatório)
  components/ui/            # shadcn/ui (reutilizáveis)
  data/
    types.ts                # Interfaces e tipos compartilhados
    *.data.ts               # Dados estáticos tipados (um por domínio)
    services/               # Camada async (content.service.ts)
  lib/                      # Utilitários puros (utils.ts, fonts.ts, icon-resolver.tsx)
  hooks/                    # Custom hooks React
  styles/                   # CSS global + design tokens
```

- **Nunca** criar pastas fora dessa hierarquia sem justificativa explícita.
- Novo domínio de dados → `*.data.ts` + função em `content.service.ts` + interface em `types.ts`.
- Sem diretórios avulsos `utils/`, `helpers/`, `shared/` — utilitários vão em `src/lib/`.

---

## 3. Convenções de Nomenclatura

### Arquivos

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Componente | `kebab-case.tsx` | `hero-section.tsx` |
| Dados | `kebab-case.data.ts` | `card-flags.data.ts` |
| Serviço | `kebab-case.service.ts` | `content.service.ts` |
| Tipos | `types.ts` (centralizado) | `src/data/types.ts` |
| Hook | `use-kebab-case.ts` | `use-mobile.ts` |
| Utilitário | `kebab-case.ts` | `utils.ts` |

### Código

- Componentes: `PascalCase` named export — `export function HeroSection()`
- Interfaces/Types: `PascalCase` — `FeatureCard`, `NavLink`
- Funções de serviço: `camelCase` com prefixo `get`/`create`/`update`/`delete`
- Constantes de dados: `camelCase` — `heroData`, `navLinks`
- CSS variables: `--kebab-case` — `--font-inter`

### Regras rígidas

- **Named exports sempre.** `export default` apenas em convenções App Router (`page.tsx`, `layout.tsx`, etc.).
- Nome do arquivo reflete o export: `hero-section.tsx` → `HeroSection`.
- Sufixos obrigatórios: `.data.ts` (dados), `.service.ts` (serviços), `.test.ts` (testes).

---

## 4. Camada de Dados

- Dados são **serializáveis** — sem JSX, funções ou referências a componentes.
- Ícones como strings (`iconName: "Shield"`), resolvidos em runtime por `icon-resolver.tsx`.
- Service layer **async** — `Promise<T>` sempre (pronto para API/CMS).
- Fluxo: `page.tsx → content.service.ts → *.data.ts` — page nunca importa `.data.ts` direto.
- Toda estrutura tem interface em `types.ts`. Nunca `any` ou `object` genérico.

---

## 5. TypeScript

- `"strict": true` — sem exceções.
- Nunca `any`. Usar `unknown` + type guards quando necessário.
- Nunca `@ts-ignore`/`@ts-expect-error` sem comentário justificando.
- `interface` para shapes/props. `type` para unions/intersections/utilitários.
- Path alias: `@/` → `src/`. Sempre usar `@/` para imports de `src/`. Imports relativos (`./`) apenas entre arquivos do mesmo diretório.
- `import type` quando importar apenas tipos.

---

## 6. Imports — Ordem

```
1. Diretivas ('use client', 'use server')
2. Módulos externos (react, next, libs)
3. Componentes internos (@/components/...)
4. Dados e serviços (@/data/...)
5. Libs e utilitários (@/lib/...)
6. Tipos (import type { ... })
7. Estilos
```

- Sempre `@/` para imports de `src/`. Nunca importar de `node_modules` por caminho direto.
- Não re-exportar desnecessariamente (barrel files só quando justificado).

---

## 7. Qualidade e Segurança

- ESLint flat config (`eslint.config.js`). Rodar `npm run lint` antes de PRs.
- Build sem erros: `npm run build`.
- Sem `console.log` commitado. Sem secrets hardcoded (`.env` no `.gitignore`).
- Imagens externas allowlistadas em `next.config.ts` (`remotePatterns`).

---

## 8. Git

- Branch principal: `main`.
- Commits em inglês, imperativo: `add hero section`, `fix navbar scroll`.
- Um commit = uma mudança lógica. Não misturar refactor com feature.
- Nunca commitar: `node_modules/`, `.next/`, `.env`, arquivos de IDE.

---

## 9. Princípios

1. **Simplicidade** — a solução mais simples que resolve o problema é a correta.
2. **Consistência** — seguir os padrões existentes. Em dúvida, olhar código adjacente.
3. **Separação** — dados vs apresentação, lógica vs UI, server vs client.
4. **Tipagem forte** — TypeScript strict, sem atalhos. Tipos documentam intenção.
5. **Serialização** — dados trafegam como objetos simples. Resolução de componentes na camada de apresentação.
