-- Tiến độ và lộ trình riêng của từng người. Mỗi mục (một bài, một bước, ngày tự đặt) một dòng; bản mới hơn thắng.
create table public.tien_do (
  nguoi uuid not null references auth.users on delete cascade,
  mon text not null check (length(mon) <= 60 and mon ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  ma text not null check (length(ma) between 1 and 60),
  gia_tri jsonb not null check (jsonb_typeof(gia_tri) = 'object' and octet_length(gia_tri::text) <= 2000),
  constraint tien_do_co_t check (coalesce(jsonb_typeof(gia_tri -> 't') = 'number', false)),
  luc bigint not null,
  primary key (nguoi, mon, ma)
);
alter table public.tien_do enable row level security;
revoke all on public.tien_do from anon, authenticated;
grant select on public.tien_do to authenticated;
create policy "chi doc cua minh" on public.tien_do for select to authenticated using (nguoi = (select auth.uid()));

-- Ghi nhiều mục một lượt: p_muc = {"b-1-2": {"s":2,"t":1790000000000}, …}. Chỉ ghi cho chính người đang đăng nhập.
create function public.ghi_tien_do(p_mon text, p_muc jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); gio bigint := (extract(epoch from now()) * 1000)::bigint + 300000;
begin
  if u is null then raise exception 'chua dang nhap' using errcode = '42501'; end if;
  if jsonb_typeof(p_muc) <> 'object' or (select count(*) from jsonb_object_keys(p_muc)) > 500 then raise exception 'qua nhieu muc'; end if;
  insert into public.tien_do as c (nguoi, mon, ma, gia_tri, luc)
    select u, p_mon, e.key, e.value, least((e.value ->> 't')::bigint, gio) from jsonb_each(p_muc) e
    on conflict (nguoi, mon, ma) do update set gia_tri = excluded.gia_tri, luc = excluded.luc where excluded.luc > c.luc;
  if (select count(*) from public.tien_do where nguoi = u) > 5000 then raise exception 'qua nhieu muc'; end if;
end $$;
revoke all on function public.ghi_tien_do(text, jsonb) from public, anon;
grant execute on function public.ghi_tien_do(text, jsonb) to authenticated;

-- Người học tự xoá tài khoản; tiến độ xoá theo.
create function public.xoa_tai_khoan() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'chua dang nhap' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.xoa_tai_khoan() from public, anon;
grant execute on function public.xoa_tai_khoan() to authenticated;
