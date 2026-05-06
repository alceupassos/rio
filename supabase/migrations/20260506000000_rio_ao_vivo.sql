-- ================================================================
-- Rio ao Vivo — Migration inicial
-- ================================================================

-- Alertas COR-Rio
create table if not exists alertas_rio (
  id                text primary key,
  estagio           text not null,
  descricao         text not null,
  detalhes          text,
  bairros_afetados  text[] default '{}',
  tipo              text not null,
  inicio            timestamptz not null,
  fim               timestamptz,
  link              text,
  fonte             text default 'COR.Rio',
  criado_em         timestamptz default now()
);

-- Histórico climático
create table if not exists clima_historico (
  id            uuid primary key default gen_random_uuid(),
  temperatura   numeric(4,1) not null,
  sensacao      numeric(4,1),
  humidade      integer,
  precipitacao  numeric(6,2) default 0,
  vento_kmh     numeric(5,1),
  indice_uv     integer,
  condicao      text,
  registrado_em timestamptz default now()
);

-- Cache de notícias RSS
create table if not exists noticias_cache (
  id           text primary key,
  titulo       text not null,
  resumo       text,
  fonte        text not null,
  categoria    text not null,
  url          text,
  publicada_em timestamptz not null,
  criado_em    timestamptz default now()
);

-- Qualidade das praias
create table if not exists qualidade_praias (
  id              uuid primary key default gen_random_uuid(),
  nome            text not null,
  zona            text,
  qualidade_agua  text,
  bandeira        text,
  temperatura_agua numeric(4,1),
  altura_ondas    numeric(4,2),
  coleta_em       date not null,
  criado_em       timestamptz default now()
);

-- Índices de segurança ISP
create table if not exists indices_seguranca (
  id                  uuid primary key default gen_random_uuid(),
  zona                text not null,
  mes                 integer not null,
  ano                 integer not null,
  homicidios_dolosos  integer default 0,
  roubos_transeunte   integer default 0,
  roubos_veiculo      integer default 0,
  furtos_veiculo      integer default 0,
  roubos_residencia   integer default 0,
  nivel_risco         text,
  criado_em           timestamptz default now(),
  unique(zona, mes, ano)
);

-- Ocorrências de trânsito
create table if not exists ocorrencias_transito (
  id          uuid primary key default gen_random_uuid(),
  via         text not null,
  status      text,
  causa       text,
  extensao_km numeric(5,2),
  sentido     text,
  ativo       boolean default true,
  inicio      timestamptz default now(),
  fim         timestamptz
);

-- Eventos
create table if not exists event (
  id bigserial primary key,
  name varchar(300) not null,
  type varchar(50) not null,
  venue varchar(300),
  neighborhood varchar(100),
  borough_id integer,
  address text,
  latitude numeric(9,6),
  longitude numeric(9,6),
  start_datetime timestamptz not null,
  end_datetime timestamptz not null,
  estimated_attendance integer,
  access_type varchar(50),
  organizer_name varchar(200),
  organizer_phone varchar(20),
  website_url text,
  ticket_url text,
  is_large boolean default false,
  is_street boolean default false,
  status varchar(20) default 'confirmed',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ─── RLS: leitura pública ───────────────────────────────────────

alter table alertas_rio          enable row level security;
alter table clima_historico      enable row level security;
alter table noticias_cache       enable row level security;
alter table qualidade_praias     enable row level security;
alter table indices_seguranca    enable row level security;
alter table ocorrencias_transito enable row level security;
alter table event                enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='alertas_rio' and policyname='pub_read') then
    create policy pub_read on alertas_rio for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='clima_historico' and policyname='pub_read') then
    create policy pub_read on clima_historico for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='noticias_cache' and policyname='pub_read') then
    create policy pub_read on noticias_cache for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='qualidade_praias' and policyname='pub_read') then
    create policy pub_read on qualidade_praias for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='indices_seguranca' and policyname='pub_read') then
    create policy pub_read on indices_seguranca for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='ocorrencias_transito' and policyname='pub_read') then
    create policy pub_read on ocorrencias_transito for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='event' and policyname='pub_read') then
    create policy pub_read on event for select using (true);
  end if;
end $$;

-- ─── Índices ────────────────────────────────────────────────────

create index if not exists idx_alertas_criado       on alertas_rio(criado_em desc);
create index if not exists idx_clima_registrado     on clima_historico(registrado_em desc);
create index if not exists idx_noticias_publicada   on noticias_cache(publicada_em desc);
create index if not exists idx_noticias_categoria   on noticias_cache(categoria);
create index if not exists idx_praias_coleta        on qualidade_praias(coleta_em desc);
create index if not exists idx_seguranca_zona       on indices_seguranca(zona, mes, ano);
create index if not exists idx_event_neighborhood   on event(neighborhood);
create index if not exists idx_event_datetime       on event(start_datetime, end_datetime);
create index if not exists idx_event_type           on event(type);

-- ─── Seed inicial ───────────────────────────────────────────────

insert into alertas_rio (id, estagio, descricao, bairros_afetados, tipo, inicio, fonte)
values
  ('seed-1', 'atencao', 'Possibilidade de chuva forte na Zona Norte e Tijuca', '{"Tijuca","Méier","Madureira"}', 'chuva', now(), 'COR.Rio'),
  ('seed-2', 'normal',  'Condições climáticas estáveis nas demais regiões',    '{}',                             'chuva', now(), 'COR.Rio')
on conflict (id) do nothing;

insert into ocorrencias_transito (via, status, causa, extensao_km)
values
  ('Av. Brasil (sentido Centro)', 'congestionado', 'Acidente na km 14', 4.2),
  ('Linha Amarela (saída Fundão)', 'lento', null, 2.1),
  ('Túnel Santa Bárbara', 'livre', null, null),
  ('Av. das Américas', 'lento', 'Obras na faixa da direita', 1.8),
  ('Via Expressa — Flamengo', 'livre', null, null)
on conflict do nothing;

insert into event (
  name, type, venue, neighborhood, address, latitude, longitude,
  start_datetime, end_datetime, estimated_attendance, access_type,
  organizer_name, website_url, ticket_url, is_large, is_street, status
)
values
  ('Baile Funk da Lapa Connection', 'funk', 'Circuito da Lapa', 'Lapa', 'Arcos da Lapa, Centro, Rio de Janeiro', -22.913700, -43.182500, now() + interval '6 hours', now() + interval '12 hours', 9000, 'publico livre', 'Coletivo cultural Lapa', 'https://www.dancefloor.com.br/', 'https://www.dancefloor.com.br/', true, true, 'confirmed'),
  ('Show internacional na Praça da Apoteose', 'show', 'Praça da Apoteose', 'Cidade Nova', 'Praça da Apoteose, Centro, Rio de Janeiro', -22.911400, -43.198100, now() + interval '30 hours', now() + interval '35 hours', 22000, 'com ingresso', 'Produtora Arena Rio', 'https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro', 'https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro', true, false, 'confirmed')
on conflict do nothing;
