-- Testimonials about Daniela as a teacher, written by visitors on the website.
-- Visitors can add one and read approved ones. Only the project owner can approve
-- (Supabase dashboard > Table Editor > testimonials > set "approved" to true).
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  relation text check (char_length(relation) <= 120),
  message text not null check (char_length(btrim(message)) between 20 and 1200),
  consent boolean not null check (consent),
  approved boolean not null default false
);

alter table public.testimonials enable row level security;

-- Column grants: visitors can't set "approved", and can't read "consent" or "approved".
revoke all on public.testimonials from anon, authenticated;
grant insert (name, relation, message, consent) on public.testimonials to anon;
grant select (id, created_at, name, relation, message) on public.testimonials to anon;

create policy "Visitors can send a testimonial" on public.testimonials
  for insert to anon with check (consent and not approved);
create policy "Visitors can read approved testimonials" on public.testimonials
  for select to anon using (approved);
