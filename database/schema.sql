-- ============================================================================
-- ALTIVA — estrutura de banco de dados (PostgreSQL)
-- Cobre: site público (blog, leads), operação (famílias, pessoas atendidas,
-- escolas, profissionais, contratos, acompanhamento) e acesso administrativo.
--
-- Fluxo do negócio espelhado no modelo (seção "Como funciona" do site):
--   Conversamos  -> leads
--   Compreendemos-> assisted_people + service_requests (necessidades e contexto)
--   Selecionamos -> matches (compatibilidade) entre request e professional
--   Acompanhamos -> engagements + follow_ups
--   Evoluímos    -> goals + goal_progress
--
-- DADOS SENSÍVEIS (LGPD): assisted_people trata dados de crianças/adolescentes e
-- informações de saúde. Veja consent_records e criptografe/limite acesso a
-- colunas marcadas com [SENSÍVEL].
-- ============================================================================

create extension if not exists "pgcrypto";   -- gen_random_uuid()
create extension if not exists "citext";     -- e-mails case-insensitive

-- ----------------------------------------------------------------------------
-- Tipos
-- ----------------------------------------------------------------------------
create type service_kind        as enum ('school_facilitator', 'autonomy_facilitator');
create type lead_status         as enum ('new', 'contacted', 'qualified', 'converted', 'archived');
create type lead_source         as enum ('site_form', 'whatsapp', 'instagram', 'referral', 'school', 'other');
create type lead_interest       as enum ('school_facilitator', 'autonomy_facilitator', 'school_partnership', 'other');
create type request_status      as enum ('open', 'assessing', 'matching', 'matched', 'active', 'paused', 'closed');
create type professional_status as enum ('applicant', 'in_review', 'approved', 'active', 'inactive', 'rejected');
create type engagement_status   as enum ('scheduled', 'active', 'paused', 'ended');
create type match_status        as enum ('suggested', 'presented', 'accepted', 'declined');
create type post_status         as enum ('draft', 'published', 'archived');
create type admin_role          as enum ('owner', 'coordinator', 'editor');
create type document_kind       as enum ('identity', 'criminal_record', 'education', 'certificate', 'reference_letter', 'contract', 'other');
create type consent_kind        as enum ('privacy_policy', 'terms_of_use', 'data_processing_minor', 'image_use', 'health_data');

-- updated_at automático
create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

-- ----------------------------------------------------------------------------
-- 1) SITE PÚBLICO
-- ----------------------------------------------------------------------------

-- Formulário "Falar com a Altiva" (e contatos vindos de outros canais)
create table leads (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  phone         text not null,
  email         citext,
  interest      lead_interest not null,
  message       text,
  source        lead_source not null default 'site_form',
  status        lead_status not null default 'new',
  assigned_to   uuid,                          -- fk admin_users (adicionada abaixo)
  utm           jsonb not null default '{}',   -- utm_source, utm_campaign...
  consented_at  timestamptz,                   -- aceite da política de privacidade
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index leads_status_created_idx on leads (status, created_at desc);
create trigger leads_updated before update on leads for each row execute function set_updated_at();

create table lead_notes (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references leads(id) on delete cascade,
  author_id  uuid,                             -- fk admin_users
  body       text not null,
  created_at timestamptz not null default now()
);
create index lead_notes_lead_idx on lead_notes (lead_id, created_at);

-- Blog "Olhares sobre inclusão e autonomia"
create table post_categories (
  id    smallserial primary key,
  slug  text not null unique,
  name  text not null
);

create table posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  excerpt       text not null,
  body          jsonb not null,                -- [{ "heading"?: "...", "text": "..." }] ou markdown em campo próprio
  category_id   smallint references post_categories(id),
  cover_url     text,
  read_minutes  smallint,
  seo_title     text,
  seo_description text,
  status        post_status not null default 'draft',
  author_id     uuid,                          -- fk admin_users
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index posts_published_idx on posts (status, published_at desc);
create trigger posts_updated before update on posts for each row execute function set_updated_at();

-- Configurações editáveis do site (contatos, textos institucionais curtos)
create table site_settings (
  key         text primary key,                -- ex.: 'whatsapp', 'instagram', 'email', 'city'
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2) ADMINISTRAÇÃO
-- ----------------------------------------------------------------------------
create table admin_users (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  email         citext not null unique,
  role          admin_role not null default 'coordinator',
  password_hash text,                          -- ou use provedor de auth externo e guarde só o subject
  auth_subject  text unique,
  active        boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger admin_users_updated before update on admin_users for each row execute function set_updated_at();

alter table leads      add constraint leads_assigned_fk      foreign key (assigned_to) references admin_users(id) on delete set null;
alter table lead_notes add constraint lead_notes_author_fk   foreign key (author_id)   references admin_users(id) on delete set null;
alter table posts      add constraint posts_author_fk        foreign key (author_id)   references admin_users(id) on delete set null;

-- ----------------------------------------------------------------------------
-- 3) CLIENTES: famílias / responsáveis, pessoas atendidas, escolas
-- ----------------------------------------------------------------------------
create table guardians (                       -- quem contrata (família ou a própria pessoa adulta)
  id          uuid primary key default gen_random_uuid(),
  lead_id     uuid references leads(id) on delete set null,
  name        text not null,
  phone       text not null,
  email       citext,
  cpf         text unique,                     -- [SENSÍVEL]
  address     jsonb,                           -- logradouro, bairro, cidade, cep
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger guardians_updated before update on guardians for each row execute function set_updated_at();

create table schools (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  cnpj          text unique,
  contact_name  text,
  contact_phone text,
  contact_email citext,
  address       jsonb,
  is_partner    boolean not null default false,  -- "Parcerias com escolas"
  partner_since date,
  notes         text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger schools_updated before update on schools for each row execute function set_updated_at();

create table assisted_people (                 -- pessoa que recebe o suporte
  id               uuid primary key default gen_random_uuid(),
  guardian_id      uuid not null references guardians(id) on delete restrict,
  full_name        text not null,
  birth_date       date,
  school_id        uuid references schools(id) on delete set null,
  school_grade     text,                       -- série/turma
  profile_summary  text,                       -- [SENSÍVEL] perfil, interesses, potencialidades (linguagem centrada na pessoa)
  support_needs    text,                       -- [SENSÍVEL] necessidades de suporte
  routine_notes    text,                       -- rotina, previsibilidade, preferências
  health_notes     text,                       -- [SENSÍVEL] restringir acesso
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index assisted_people_guardian_idx on assisted_people (guardian_id);
create trigger assisted_people_updated before update on assisted_people for each row execute function set_updated_at();

-- Registro de consentimentos (LGPD)
create table consent_records (
  id            uuid primary key default gen_random_uuid(),
  guardian_id   uuid references guardians(id) on delete cascade,
  person_id     uuid references assisted_people(id) on delete cascade,
  kind          consent_kind not null,
  granted       boolean not null,
  document_url  text,
  ip            inet,
  recorded_at   timestamptz not null default now(),
  check (guardian_id is not null or person_id is not null)
);

-- ----------------------------------------------------------------------------
-- 4) PROFISSIONAIS ("Profissionais selecionados com critério")
-- ----------------------------------------------------------------------------
create table professionals (
  id            uuid primary key default gen_random_uuid(),
  full_name     text not null,
  phone         text not null,
  email         citext unique,
  cpf           text unique,                   -- [SENSÍVEL]
  birth_date    date,
  photo_url     text,
  bio           text,
  education     text,                          -- formação
  specialties   text[] not null default '{}',  -- ex.: {'TEA','TDAH','comunicação alternativa'}
  services      service_kind[] not null default '{}',
  neighborhoods text[] not null default '{}',  -- áreas de atuação em João Pessoa
  availability  jsonb not null default '{}',   -- {"mon":["07:00-12:00"], ...}
  status        professional_status not null default 'applicant',
  approved_at   timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index professionals_status_idx on professionals (status);
create trigger professionals_updated before update on professionals for each row execute function set_updated_at();

create table professional_documents (          -- documentação, certificados, antecedentes
  id               uuid primary key default gen_random_uuid(),
  professional_id  uuid not null references professionals(id) on delete cascade,
  kind             document_kind not null,
  title            text not null,
  file_url         text not null,
  issued_at        date,
  expires_at       date,
  verified_by      uuid references admin_users(id) on delete set null,
  verified_at      timestamptz,
  created_at       timestamptz not null default now()
);
create index professional_documents_prof_idx on professional_documents (professional_id, kind);

create table professional_references (
  id               uuid primary key default gen_random_uuid(),
  professional_id  uuid not null references professionals(id) on delete cascade,
  referee_name     text not null,
  referee_contact  text,
  relationship     text,
  feedback         text,
  checked_by       uuid references admin_users(id) on delete set null,
  checked_at       timestamptz
);

create table professional_trainings (          -- "Formação" e "Treinamento"
  id               uuid primary key default gen_random_uuid(),
  professional_id  uuid not null references professionals(id) on delete cascade,
  title            text not null,
  provider         text,
  hours            numeric(6,1),
  completed_at     date
);

-- ----------------------------------------------------------------------------
-- 5) DEMANDAS, COMPATIBILIDADE E CONTRATOS
-- ----------------------------------------------------------------------------
create table service_requests (                -- "Compreendemos": mapa de rotina, contexto e objetivos
  id                  uuid primary key default gen_random_uuid(),
  person_id           uuid not null references assisted_people(id) on delete cascade,
  service             service_kind not null,
  status              request_status not null default 'open',
  context_summary     text,                    -- rotina, ambiente, desafios
  objectives          text,                    -- objetivos iniciais
  schedule_needs      jsonb not null default '{}',
  location            jsonb,                   -- escola, endereço, bairros
  desired_start       date,
  assessed_by         uuid references admin_users(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index service_requests_status_idx on service_requests (status);
create trigger service_requests_updated before update on service_requests for each row execute function set_updated_at();

create table matches (                         -- "Selecionamos": compatibilidade profissional x demanda
  id               uuid primary key default gen_random_uuid(),
  request_id       uuid not null references service_requests(id) on delete cascade,
  professional_id  uuid not null references professionals(id) on delete cascade,
  status           match_status not null default 'suggested',
  compatibility    smallint check (compatibility between 0 and 100),
  rationale        text,                       -- por que este profissional
  suggested_by     uuid references admin_users(id) on delete set null,
  created_at       timestamptz not null default now(),
  unique (request_id, professional_id)
);

create table engagements (                     -- trabalho em andamento
  id               uuid primary key default gen_random_uuid(),
  request_id       uuid not null references service_requests(id) on delete restrict,
  professional_id  uuid not null references professionals(id) on delete restrict,
  status           engagement_status not null default 'scheduled',
  starts_on        date not null,
  ends_on          date,
  weekly_hours     numeric(5,1),
  monthly_fee      numeric(10,2),              -- valor cobrado da família/escola
  professional_pay numeric(10,2),              -- repasse ao profissional
  contract_url     text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index engagements_status_idx on engagements (status);
create trigger engagements_updated before update on engagements for each row execute function set_updated_at();

-- ----------------------------------------------------------------------------
-- 6) ACOMPANHAMENTO E EVOLUÇÃO
-- ----------------------------------------------------------------------------
create table follow_ups (                      -- "Acompanhamos": visitas, reuniões, ajustes
  id             uuid primary key default gen_random_uuid(),
  engagement_id  uuid not null references engagements(id) on delete cascade,
  kind           text not null check (kind in ('visit','family_meeting','school_meeting','professional_supervision','adjustment','other')),
  happened_at    timestamptz not null default now(),
  summary        text not null,
  next_steps     text,
  author_id      uuid references admin_users(id) on delete set null
);
create index follow_ups_engagement_idx on follow_ups (engagement_id, happened_at desc);

create table goals (                           -- "Evoluímos": metas de autonomia/participação
  id             uuid primary key default gen_random_uuid(),
  engagement_id  uuid not null references engagements(id) on delete cascade,
  title          text not null,
  description    text,
  target_date    date,
  achieved_at    date,
  created_at     timestamptz not null default now()
);

create table goal_progress (
  id         uuid primary key default gen_random_uuid(),
  goal_id    uuid not null references goals(id) on delete cascade,
  noted_on   date not null default current_date,
  level      smallint check (level between 0 and 5),   -- 0 = ainda não, 5 = consolidado
  note       text,
  author_id  uuid references admin_users(id) on delete set null
);

-- Registro de sessões/atendimentos (base para faturamento e repasse)
create table sessions (
  id             uuid primary key default gen_random_uuid(),
  engagement_id  uuid not null references engagements(id) on delete cascade,
  starts_at      timestamptz not null,
  ends_at        timestamptz not null,
  report         text,                          -- relato do profissional
  confirmed_by_guardian boolean not null default false,
  check (ends_at > starts_at)
);
create index sessions_engagement_idx on sessions (engagement_id, starts_at desc);

-- Parcerias com escolas (vínculos comerciais e capacitações)
create table school_partnerships (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id) on delete cascade,
  scope       text[] not null default '{}',     -- {'facilitadores','capacitacao','orientacao'}
  starts_on   date,
  ends_on     date,
  contract_url text,
  notes       text
);

-- ----------------------------------------------------------------------------
-- Dados iniciais
-- ----------------------------------------------------------------------------
insert into post_categories (slug, name) values
  ('facilitador-escolar', 'Facilitador Escolar'),
  ('familias', 'Famílias'),
  ('autonomia', 'Autonomia'),
  ('escolas', 'Escolas');

insert into site_settings (key, value) values
  ('city',      '"João Pessoa – PB"'),
  ('tagline',   '"Inclusão que amplia possibilidades."'),
  ('whatsapp',  '"https://wa.me/55DDDNUMERO"'),
  ('instagram', '"https://instagram.com/altiva"'),
  ('email',     '"contato@altiva.com.br"');
