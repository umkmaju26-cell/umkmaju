-- Ringkasan omzet dan beban per bulan untuk halaman Pajak. Jalankan sekali di SQL Editor Supabase.
create or replace function ringkasan_tahun(p_tahun int)
returns table(bulan int, masuk numeric, keluar numeric)
language sql stable security invoker set search_path = public as $$
  select extract(month from tanggal)::int,
         coalesce(sum(jumlah) filter (where jenis = 'Pemasukan'), 0),
         coalesce(sum(jumlah) filter (where jenis = 'Pengeluaran'), 0)
  from transactions
  where user_id = auth.uid() and tanggal >= make_date(p_tahun, 1, 1) and tanggal < make_date(p_tahun + 1, 1, 1)
  group by 1 order by 1 $$;
revoke execute on function ringkasan_tahun(int) from public, anon;
grant execute on function ringkasan_tahun(int) to authenticated;
