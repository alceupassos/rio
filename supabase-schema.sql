-- ================================================================
-- Rio ao Vivo — Schema Supabase
-- Execute este SQL no SQL Editor do Supabase
-- ================================================================

-- Alertas COR-Rio (cache 2 min)
create table if not exists alertas_rio (
  id          text primary key,
  estagio     text not null check (estagio in ('normal','atencao','alerta','crise')),
  descricao   text not null,
  detalhes    text,
  bairros_afetados text[] default '{}',
  tipo        text not null check (tipo in ('chuva','alagamento','deslizamento','ventania','calor')),
  inicio      timestamptz not null,
  fim         timestamptz,
  link        text,
  fonte       text default 'COR.Rio',
  criado_em   timestamptz default now()
);

-- Histórico climático (para gráficos)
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
  imagem_url   text,
  publicada_em timestamptz not null,
  criado_em    timestamptz default now()
);

-- Qualidade das praias (atualização diária INEA)
create table if not exists qualidade_praias (
  id              uuid primary key default gen_random_uuid(),
  nome            text not null,
  zona            text,
  qualidade_agua  text check (qualidade_agua in ('propria','impropria','regular')),
  bandeira        text check (bandeira in ('verde','amarela','vermelha')),
  temperatura_agua numeric(4,1),
  altura_ondas    numeric(4,2),
  coleta_em       date not null,
  criado_em       timestamptz default now()
);

-- Índices de segurança ISP (mensal)
create table if not exists indices_seguranca (
  id                  uuid primary key default gen_random_uuid(),
  zona                text not null,
  mes                 integer not null check (mes between 1 and 12),
  ano                 integer not null,
  homicidios_dolosos  integer default 0,
  roubos_transeunte   integer default 0,
  roubos_veiculo      integer default 0,
  furtos_veiculo      integer default 0,
  roubos_residencia   integer default 0,
  nivel_risco         text check (nivel_risco in ('baixo','medio','alto','critico')),
  criado_em           timestamptz default now(),
  unique(zona, mes, ano)
);

-- Ocorrências de trânsito
create table if not exists ocorrencias_transito (
  id          uuid primary key default gen_random_uuid(),
  via         text not null,
  status      text check (status in ('livre','lento','congestionado','parado')),
  causa       text,
  extensao_km numeric(5,2),
  sentido     text,
  ativo       boolean default true,
  inicio      timestamptz default now(),
  fim         timestamptz
);

-- Preferências do usuário (widgets favoritos, bairro padrão)
create table if not exists user_preferences (
  id          uuid primary key default gen_random_uuid(),
  user_id     text not null unique,
  bairro      text default 'Toda a cidade',
  widgets     text[] default '{"clima","alertas","transporte","seguranca","praias"}',
  tema        text default 'light',
  criado_em   timestamptz default now(),
  atualizado_em timestamptz default now()
);

-- ─── Políticas RLS ──────────────────────────────────────────────────────────

alter table alertas_rio          enable row level security;
alter table clima_historico      enable row level security;
alter table noticias_cache       enable row level security;
alter table qualidade_praias     enable row level security;
alter table indices_seguranca    enable row level security;
alter table ocorrencias_transito enable row level security;
alter table user_preferences     enable row level security;

-- Leitura pública para dados da cidade
create policy "Leitura pública — alertas"      on alertas_rio          for select using (true);
create policy "Leitura pública — clima"        on clima_historico      for select using (true);
create policy "Leitura pública — noticias"     on noticias_cache       for select using (true);
create policy "Leitura pública — praias"       on qualidade_praias     for select using (true);
create policy "Leitura pública — seguranca"    on indices_seguranca    for select using (true);
create policy "Leitura pública — transito"     on ocorrencias_transito for select using (true);

-- Preferências apenas para o dono
create policy "User vê suas preferências" on user_preferences for select using (user_id = current_setting('app.user_id', true));
create policy "User edita suas preferências" on user_preferences for all using (user_id = current_setting('app.user_id', true));

-- ─── Índices ────────────────────────────────────────────────────────────────

create index if not exists idx_alertas_criado on alertas_rio(criado_em desc);
create index if not exists idx_clima_registrado on clima_historico(registrado_em desc);
create index if not exists idx_noticias_publicada on noticias_cache(publicada_em desc);
create index if not exists idx_noticias_categoria on noticias_cache(categoria);
create index if not exists idx_praias_coleta on qualidade_praias(coleta_em desc);
create index if not exists idx_seguranca_zona_mes on indices_seguranca(zona, mes, ano);

-- ─── View útil: estado atual da cidade ─────────────────────────────────────

create or replace view estado_cidade as
select
  (select estagio from alertas_rio order by criado_em desc limit 1) as estagio_atual,
  (select temperatura from clima_historico order by registrado_em desc limit 1) as temperatura_atual,
  (select count(*) from alertas_rio where estagio in ('alerta','crise') and fim is null) as alertas_ativos,
  (select count(*) from ocorrencias_transito where ativo = true and status in ('congestionado','parado')) as vias_congestionadas,
  (select count(*) from qualidade_praias where coleta_em = current_date and qualidade_agua = 'propria') as praias_proprias,
  now() as consultado_em;
