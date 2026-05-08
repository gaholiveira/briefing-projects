# Briefing Site — E-commerce

Aplicação web para captura estruturada de escopo em projetos de loja virtual. O formulário funciona como roteiro em reuniões de Discovery ou como questionário para preenchimento posterior, com exportação para arquivo e persistência local no navegador.

## Funcionalidades

- Questionário organizado por seções (negócio, catálogo, pagamentos, logística, jurídico, prazos, entre outras).
- Rascunho automático no navegador (`localStorage`).
- Exportação do relatório em JSON e importação para retomar sessões.
- Metadados para SEO e compartilhamento (Open Graph), `robots.txt` e `sitemap.xml`.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Requisitos

- Node.js 20 ou superior (recomendado para alinhar aos tipos e às ferramentas do ecossistema atual).

## Como executar

Clone o repositório, instale dependências e suba o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Com [pnpm](https://pnpm.io/) ou [Bun](https://bun.sh/), use os comandos equivalentes (`pnpm install` / `pnpm dev`, etc.).

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Variáveis de ambiente

Copie o modelo e ajuste conforme o ambiente:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_SITE_URL` | URL canônica pública do site (sem barra no final), por exemplo `https://briefing.seudominio.com`. Usada para Open Graph, canonical e URLs do sitemap. Em desenvolvimento local, pode ser omitida ou definida como `http://localhost:3000`. |

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | Servidor de desenvolvimento com hot reload. |
| `npm run build` | Build de produção. |
| `npm run start` | Servidor após `build`. |
| `npm run lint` | ESLint. |

## Onde alterar conteúdo e layout

- **Perguntas e seções do briefing:** `src/data/ecommerce-briefing.ts`
- **Formulário, exportação/importação e índice lateral:** `src/components/briefing-form.tsx`
- **Cabeçalho, texto introdutório e rodapé:** `src/app/page.tsx`
- **Marca do site e textos para metadados:** `src/lib/site.ts`

## Implantação

O projeto é estático quando gerado pela rota principal; hospede em qualquer plataforma compatível com Next.js (por exemplo [Vercel](https://vercel.com/docs)). Configure `NEXT_PUBLIC_SITE_URL` no ambiente de produção com o domínio real para garantir previews corretos em redes sociais e URLs absolutas no sitemap.

## Privacidade e dados

As respostas **não** são enviadas automaticamente para um servidor: permanecem no armazenamento local do navegador até você **exportar** o JSON ou limpar o rascunho. Trate arquivos exportados conforme a LGPD e a política da sua empresa.

## Licença

Repositório privado — uso interno conforme a política do mantenedor.
