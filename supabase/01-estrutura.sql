-- Aventure-ser · banco do painel de conteúdo
-- Rode uma vez no SQL Editor do Supabase (ou como migração).

-- Quem pode editar o site
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "admins veem a lista" on public.admins
  for select to authenticated using (public.is_admin());

-- Textos soltos do site (títulos, contato, fotos de destaque)
create table if not exists public.textos (
  chave text primary key,
  valor text not null default '',
  atualizado_em timestamptz not null default now()
);
alter table public.textos enable row level security;

-- Listas do site (agenda, experiências, equipe, depoimentos, dúvidas, galeria...)
create table if not exists public.itens (
  id uuid primary key default gen_random_uuid(),
  secao text not null check (secao in ('destaques','agenda','experiencias','metodo','equipe','depoimentos','faq','galeria')),
  ordem integer not null default 0,
  visivel boolean not null default true,
  dados jsonb not null default '{}'::jsonb,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index if not exists itens_secao_ordem on public.itens (secao, ordem);
alter table public.itens enable row level security;

-- Cadastros da Lista VIP
create table if not exists public.lista_vip (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(btrim(nome)) between 1 and 120),
  whatsapp text not null check (whatsapp ~ '^[0-9 ()+.-]{8,25}$'),
  criado_em timestamptz not null default now()
);
alter table public.lista_vip enable row level security;

create or replace function public.tocar_atualizado()
returns trigger language plpgsql set search_path = '' as $$
begin new.atualizado_em = now(); return new; end; $$;
create trigger textos_atualizado before update on public.textos for each row execute function public.tocar_atualizado();
create trigger itens_atualizado before update on public.itens for each row execute function public.tocar_atualizado();

-- Permissões
grant select on public.textos, public.itens to anon, authenticated;
grant insert, update, delete on public.textos, public.itens to authenticated;
grant insert on public.lista_vip to anon, authenticated;
grant select, delete on public.lista_vip to authenticated;
grant select on public.admins to authenticated;

create policy "todos leem textos" on public.textos for select to anon, authenticated using (true);
create policy "admins criam textos" on public.textos for insert to authenticated with check (public.is_admin());
create policy "admins editam textos" on public.textos for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins apagam textos" on public.textos for delete to authenticated using (public.is_admin());

create policy "todos leem itens visiveis" on public.itens for select to anon, authenticated using (visivel or public.is_admin());
create policy "admins criam itens" on public.itens for insert to authenticated with check (public.is_admin());
create policy "admins editam itens" on public.itens for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins apagam itens" on public.itens for delete to authenticated using (public.is_admin());

create policy "qualquer pessoa entra na lista" on public.lista_vip for insert to anon, authenticated with check (true);
create policy "admins veem a lista vip" on public.lista_vip for select to authenticated using (public.is_admin());
create policy "admins apagam da lista vip" on public.lista_vip for delete to authenticated using (public.is_admin());

-- Fotos enviadas pelo painel (públicas para o site, só admins enviam)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 8388608, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "admins enviam fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.is_admin());
create policy "admins trocam fotos" on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and public.is_admin());
create policy "admins apagam fotos" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and public.is_admin());

-- Acessos ao painel
insert into public.admins (email) values ('nftsaman@gmail.com') on conflict do nothing;
-- insert into public.admins (email) values ('email-da-monica@exemplo.com') on conflict do nothing;
