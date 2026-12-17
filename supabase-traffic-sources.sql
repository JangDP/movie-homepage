-- 유입 경로 통계 (출처 이름만 기록, IP 수집 없음)
create table if not exists public.traffic_sources (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  visit_date date not null default (timezone('Asia/Seoul', now())::date),
  count integer not null default 0,
  unique (source, visit_date)
);
alter table public.traffic_sources enable row level security;
drop policy if exists "Public read traffic sources" on public.traffic_sources;
create policy "Public read traffic sources" on public.traffic_sources for select using (true);
grant select on public.traffic_sources to anon, authenticated;

create or replace function public.track_traffic_source(input_source text)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.traffic_sources (source, visit_date, count)
  values (left(coalesce(nullif(btrim(input_source), ''), '직접 접속'), 60), timezone('Asia/Seoul', now())::date, 1)
  on conflict (source, visit_date) do update set count = public.traffic_sources.count + 1;
end $$;
grant execute on function public.track_traffic_source(text) to anon, authenticated;
