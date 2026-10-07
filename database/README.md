# Banco de dados — Altiva

`schema.sql` é o modelo completo em PostgreSQL. **Ainda não está ligado ao site**: hoje o site lê conteúdo estático de `src/lib/data.ts`.

## Como ligar depois

1. Crie o banco (Neon, Supabase, Postgres local…) e rode `schema.sql`.
2. Em `src/lib/data.ts`, troque o corpo de cada função pela consulta indicada no comentário `SQL:`:
   - `getPosts` / `getPost` → tabela `posts`
   - `createLead` → tabela `leads` (já é chamada pela Server Action em `src/app/actions.ts`)
3. Guarde a string de conexão em `.env.local` (`DATABASE_URL`). Nada mais nas páginas precisa mudar.

## Mapa do negócio → tabelas

| Etapa do site            | Tabelas |
| ------------------------ | ------- |
| Conversamos              | `leads`, `lead_notes` |
| Compreendemos            | `guardians`, `assisted_people`, `schools`, `service_requests`, `consent_records` |
| Selecionamos             | `professionals`, `professional_documents`, `professional_references`, `professional_trainings`, `matches` |
| Acompanhamos             | `engagements`, `sessions`, `follow_ups` |
| Evoluímos                | `goals`, `goal_progress` |
| Blog                     | `posts`, `post_categories` |
| Parcerias com escolas    | `schools`, `school_partnerships` |
| Configurações / acesso   | `site_settings`, `admin_users` |

## Atenção (LGPD)

`assisted_people` guarda dados de crianças, adolescentes e saúde. Antes de ir ao ar: política de privacidade revisada por advogado, registro de consentimento (`consent_records`), acesso restrito por papel e criptografia/backup adequados.
