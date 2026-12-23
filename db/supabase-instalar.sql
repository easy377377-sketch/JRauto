create table if not exists settings (key text primary key, value jsonb not null);

create table if not exists services (
  id serial primary key,
  name text not null,
  description text not null,
  icon text not null default 'tools',
  sort int not null default 100,
  active boolean not null default true
);

create table if not exists quotes (
  id serial primary key,
  ref text not null unique,
  created_at timestamptz not null default now(),
  name text not null, phone text not null, email text not null,
  district text not null, locality text not null,
  brand text not null, model text not null, year int not null, engine text not null, plate text,
  services text[] not null, description text not null,
  status text not null default 'novo' check (status in ('novo','em_analise','orcamentado','aceite','concluido')),
  email_sent boolean not null default false
);

create table if not exists quote_photos (
  id serial primary key,
  quote_id int not null references quotes(id) on delete cascade,
  data bytea not null
);

create table if not exists bookings (
  id serial primary key,
  ref text not null unique,
  created_at timestamptz not null default now(),
  name text not null, phone text not null, email text,
  district text not null, locality text not null,
  vehicle text not null, service text not null,
  preferred_date date not null, preferred_time text not null, notes text,
  status text not null default 'pendente' check (status in ('pendente','confirmada','recusada','concluida')),
  email_sent boolean not null default false
);

create table if not exists messages (
  id serial primary key,
  ref text not null unique,
  created_at timestamptz not null default now(),
  name text not null, email text not null, phone text, message text not null,
  email_sent boolean not null default false
);

create table if not exists gallery (
  id serial primary key,
  category text not null,
  caption text not null,
  data bytea not null,
  created_at timestamptz not null default now()
);

create table if not exists rate_limits (key text not null, at timestamptz not null default now());
create index if not exists rate_limits_key_at on rate_limits (key, at);

-- Supabase expõe o esquema "public" por API: RLS ligado e sem políticas = ninguém lê por essa via.
-- O servidor do site liga-se como dono das tabelas e não é afetado.
alter table settings enable row level security;
alter table services enable row level security;
alter table quotes enable row level security;
alter table quote_photos enable row level security;
alter table bookings enable row level security;
alter table messages enable row level security;
alter table gallery enable row level security;
alter table rate_limits enable row level security;

insert into services (name, description, icon, sort)
select * from (values
('Mudança de óleo e filtros', 'Substituição do óleo do motor e dos filtros, de acordo com o seu veículo.', 'oil', 10),
('Líquido de refrigeração', 'Substituição do líquido de refrigeração do motor.', 'coolant', 20),
('Líquido de travões', 'Substituição do líquido do sistema de travagem.', 'brakefluid', 30),
('Discos de travão', 'Substituição de discos de travão gastos ou danificados.', 'disc', 40),
('Pastilhas de travão', 'Substituição de pastilhas de travão.', 'pads', 50),
('Escovas limpa-vidros', 'Substituição de escovas para uma melhor visibilidade.', 'wiper', 60),
('Manutenção geral', 'Verificações e intervenções de manutenção do seu automóvel.', 'battery', 70),
('Diagnóstico básico', 'Primeira análise de avisos no painel e sintomas do veículo.', 'engine', 80),
('Outros serviços de mecânica', 'Descreva o que precisa. Realizados mediante disponibilidade.', 'tools', 90)
) as v(name, description, icon, sort)
where not exists (select 1 from services);
