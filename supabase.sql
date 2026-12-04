-- One durable alpha snapshot, writable only by the server's privileged key.
-- Single Render instance only; revision compare-and-swap prevents lost writes.
create table if not exists public.rod_state (
  id text primary key,
  revision bigint not null default 0,
  payload jsonb not null
);
alter table public.rod_state enable row level security;
revoke all on public.rod_state from anon, authenticated;
grant usage on schema public to service_role;
grant select, insert, update on public.rod_state to service_role;
insert into public.rod_state (id, revision, payload)
values ('alpha', 0, '{"schema":1,"users":{},"sessions":{},"rooms":{}}'::jsonb)
on conflict (id) do nothing;

notify pgrst, 'reload schema';
