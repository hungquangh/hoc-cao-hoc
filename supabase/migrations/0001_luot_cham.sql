-- Đếm lượt chấm theo ngày (giờ Việt Nam). Không lưu bài làm, không lưu IP gốc.
create table public.luot_cham (
  ngay date not null,
  khoa text not null,
  so int not null default 0,
  primary key (ngay, khoa)
);
alter table public.luot_cham enable row level security;
revoke all on public.luot_cham from anon, authenticated;

-- Trả 'ok', 'het_rieng' (người này hết lượt) hoặc 'het_chung' (cả trang hết lượt)
create function public.xin_luot(p_khoa text, p_rieng int, p_chung int) returns text
language plpgsql security invoker set search_path = '' as $$
declare d date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; n int;
begin
  delete from public.luot_cham where ngay < d - 7;
  insert into public.luot_cham values (d, '*', 0), (d, p_khoa, 0) on conflict do nothing;
  select so into n from public.luot_cham where ngay = d and khoa = '*' for update;
  if n >= p_chung then return 'het_chung'; end if;
  update public.luot_cham set so = so + 1 where ngay = d and khoa = p_khoa and so < p_rieng;
  if not found then return 'het_rieng'; end if;
  update public.luot_cham set so = so + 1 where ngay = d and khoa = '*';
  return 'ok';
end $$;
revoke all on function public.xin_luot(text, int, int) from public, anon, authenticated;
grant select, insert, update, delete on public.luot_cham to service_role;
grant execute on function public.xin_luot(text, int, int) to service_role;
