# Altiva — site institucional

Next.js (App Router) + design system da marca. Por enquanto só o visual; o banco ainda não está ligado.

```bash
npm install
npm run dev   # http://localhost:3000
```

- `src/` — site (páginas, componentes, `lib/data.ts` com conteúdo estático)
- `design-system/` — tokens, README da marca e componentes de referência (fonte: Manual de Marca Altiva)
- `database/` — `schema.sql` (PostgreSQL) e guia para ligar ao site
- `public/logos`, `public/fonts` — logos e fontes oficiais

Pendências: fotos editoriais reais, contatos reais em `src/lib/site.ts`, textos jurídicos (LGPD), conteúdo final do blog.
