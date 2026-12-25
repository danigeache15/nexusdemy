-- Student area (/students). Students sign in with a code sent to their email and see
-- the published materials of the levels opened for them. They can only read.
-- Daniela manages both tables and the files in the Supabase dashboard.
--
-- Access goes by email address, so in Authentication > Sign In / Providers keep
-- "Confirm email" on (nobody can use an address they don't own) and new sign-ups off.

create table public.student_access (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null check (email = lower(btrim(email)) and email like '%_@_%'),
  name text check (char_length(name) <= 80),
  level smallint not null check (level between 1 and 3),
  active boolean not null default true,
  unique (email, level)
);

create table public.materials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  level smallint not null check (level between 1 and 3),
  week smallint not null check (week between 1 and 6),
  position smallint not null default 0,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  note text check (char_length(note) <= 300),
  url text check (url ~ '^https://'),
  file_path text,
  published boolean not null default false,
  -- Each material is a link or a file in the "materials" bucket, never both.
  constraint link_or_file check (num_nonnulls(url, file_path) = 1)
);
create index materials_level_week on public.materials (level, week, position);
create index materials_file_path on public.materials (file_path);

alter table public.student_access enable row level security;
alter table public.materials enable row level security;

revoke all on public.student_access, public.materials from anon, authenticated;
grant select on public.student_access, public.materials to authenticated;

create policy "Students see their own access" on public.student_access
  for select to authenticated
  using (email = (select lower(auth.jwt() ->> 'email')));

create policy "Students see published materials of their open levels" on public.materials
  for select to authenticated
  using (published and level in (
    select a.level from public.student_access a
    where a.active and a.email = (select lower(auth.jwt() ->> 'email'))
  ));

insert into storage.buckets (id, name, public) values ('materials', 'materials', false);

-- A file opens only if the student can see the material that points to it.
create policy "Students open files of materials they can see" on storage.objects
  for select to authenticated
  using (bucket_id = 'materials' and exists (
    select 1 from public.materials m where m.file_path = objects.name
  ));
