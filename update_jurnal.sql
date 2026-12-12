-- Daftar akun + jurnal umum (otomatis & manual) + mutasi akun, mengacu struktur laporan SAK EMKM.
-- Jalankan sekali di SQL Editor Supabase.
alter table transactions add column if not exists akun_kode text;

create table if not exists akun(
  kode text primary key, nama text not null, kelompok text not null,
  saldo_normal text not null check (saldo_normal in ('D','K')),
  transaksi text check (transaksi in ('Pemasukan','Pengeluaran')), urut int not null);
insert into akun(kode,nama,kelompok,saldo_normal,transaksi,urut) values
('1-100','Kas','Aset Lancar','D',null,1),
('1-110','Bank','Aset Lancar','D',null,2),
('1-120','Piutang usaha','Aset Lancar','D',null,3),
('1-130','Persediaan','Aset Lancar','D',null,4),
('1-140','Perlengkapan','Aset Lancar','D',null,5),
('1-200','Tanah','Aset Tetap','D',null,6),
('1-210','Bangunan','Aset Tetap','D',null,7),
('1-220','Peralatan','Aset Tetap','D','Pengeluaran',8),
('1-230','Kendaraan','Aset Tetap','D','Pengeluaran',9),
('1-290','Akumulasi penyusutan','Aset Tetap','K',null,10),
('2-100','Utang usaha','Liabilitas Jangka Pendek','K',null,11),
('2-110','Utang gaji','Liabilitas Jangka Pendek','K',null,12),
('2-120','Utang pajak','Liabilitas Jangka Pendek','K',null,13),
('2-200','Utang bank','Liabilitas Jangka Panjang','K',null,14),
('3-100','Modal pemilik','Ekuitas','K',null,15),
('3-200','Prive','Ekuitas','D','Pengeluaran',16),
('3-300','Saldo laba','Ekuitas','K',null,17),
('4-100','Pendapatan penjualan','Pendapatan','K','Pemasukan',18),
('4-200','Pendapatan jasa','Pendapatan','K','Pemasukan',19),
('4-900','Pendapatan lain-lain','Pendapatan','K','Pemasukan',20),
('5-100','Beban pokok penjualan','Beban','D','Pengeluaran',21),
('6-100','Beban gaji','Beban','D','Pengeluaran',22),
('6-200','Beban listrik dan air','Beban','D','Pengeluaran',23),
('6-300','Beban perlengkapan','Beban','D','Pengeluaran',24),
('6-400','Beban sewa','Beban','D','Pengeluaran',25),
('6-500','Beban transportasi','Beban','D','Pengeluaran',26),
('6-600','Beban penyusutan','Beban','D',null,27),
('6-700','Beban bunga','Beban','D','Pengeluaran',28),
('6-800','Beban pajak penghasilan','Beban','D','Pengeluaran',29),
('6-900','Beban lain-lain','Beban','D','Pengeluaran',30)
on conflict (kode) do nothing;

create table if not exists jurnal_manual(
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  tanggal date not null, keterangan text, created_at timestamptz default now());
create table if not exists jurnal_baris(
  id bigserial primary key,
  jurnal_id bigint not null references jurnal_manual(id) on delete cascade,
  akun_kode text not null references akun(kode),
  debit numeric not null default 0 check (debit >= 0),
  kredit numeric not null default 0 check (kredit >= 0));
alter table akun enable row level security;
alter table jurnal_manual enable row level security;
alter table jurnal_baris enable row level security;
drop policy if exists baca on akun;
create policy baca on akun for select using (true);
drop policy if exists baca on jurnal_manual;
create policy baca on jurnal_manual for select using (user_id = auth.uid());
drop policy if exists baca on jurnal_baris;
create policy baca on jurnal_baris for select using (exists (select 1 from jurnal_manual j where j.id = jurnal_id and j.user_id = auth.uid()));
grant select on akun to authenticated;
grant select on jurnal_manual, jurnal_baris to authenticated;

-- Akun lawan untuk transaksi lama yang belum punya akun_kode
create or replace function kode_akun_trx(p_jenis text, p_kategori text, p_kode text) returns text
language sql immutable as $$
  select coalesce(p_kode, case p_kategori
    when 'Penjualan' then '4-100' when 'Gaji' then '6-100' when 'Listrik' then '6-200' when 'Perlengkapan' then '6-300'
    else case p_jenis when 'Pemasukan' then '4-900' else '6-900' end end) $$;

-- Jurnal umum satu periode: transaksi (otomatis, lawan akun Kas) + jurnal manual
create or replace function jurnal_umum(p_dari date, p_sampai date)
returns table(tgl date, nomor text, ket text, kode text, nama text, debit numeric, kredit numeric, sumber text, ref bigint)
language sql stable security invoker set search_path = public as $$
  with t as (
    select id, tanggal, jenis, coalesce(nullif(keterangan, ''), kategori) as uraian, jumlah,
           kode_akun_trx(jenis, kategori, akun_kode) as lawan
    from transactions where user_id = auth.uid() and tanggal between p_dari and p_sampai),
  u as (
    select tanggal as tg, 'TRX-' || id as nmr, uraian as kt, case when jenis = 'Pemasukan' then '1-100' else lawan end as kd,
           jumlah as db, 0::numeric as kr, 'transaksi' as sb, id as rf, 1::bigint as ur from t
    union all
    select tanggal, 'TRX-' || id, uraian, case when jenis = 'Pemasukan' then lawan else '1-100' end,
           0::numeric, jumlah, 'transaksi', id, 2::bigint from t
    union all
    select j.tanggal, 'JM-' || j.id, j.keterangan, b.akun_kode, b.debit, b.kredit, 'manual', j.id, b.id
    from jurnal_manual j join jurnal_baris b on b.jurnal_id = j.id
    where j.user_id = auth.uid() and j.tanggal between p_dari and p_sampai)
  select u.tg, u.nmr, u.kt, u.kd, a.nama, u.db, u.kr, u.sb, u.rf
  from u left join akun a on a.kode = u.kd
  order by u.tg, u.sb, u.rf, u.ur $$;

-- Total debit/kredit per akun pada rentang tanggal (dasar laporan keuangan)
create or replace function mutasi_akun(p_dari date, p_sampai date)
returns table(kode text, debit numeric, kredit numeric)
language sql stable security invoker set search_path = public as $$
  select j.kode, sum(j.debit), sum(j.kredit) from jurnal_umum(p_dari, p_sampai) j group by j.kode $$;

-- Simpan jurnal manual (wajib seimbang)
create or replace function buat_jurnal(p_tanggal date, p_ket text, p_baris jsonb) returns bigint
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); jid bigint; r jsonb; d numeric := 0; k numeric := 0; vd numeric; vk numeric;
begin
  if uid is null then raise exception 'Silakan masuk terlebih dahulu'; end if;
  if p_tanggal is null then raise exception 'Tanggal wajib diisi'; end if;
  if jsonb_typeof(p_baris) <> 'array' or jsonb_array_length(p_baris) < 2 then raise exception 'Jurnal minimal terdiri dari dua baris'; end if;
  for r in select value from jsonb_array_elements(p_baris) loop
    vd := coalesce((r->>'debit')::numeric, 0); vk := coalesce((r->>'kredit')::numeric, 0);
    if vd < 0 or vk < 0 then raise exception 'Nilai tidak boleh negatif'; end if;
    if (vd > 0) = (vk > 0) then raise exception 'Setiap baris harus diisi debit atau kredit (salah satu)'; end if;
    if not exists (select 1 from akun where kode = r->>'akun_kode') then raise exception 'Akun tidak dikenal'; end if;
    d := d + vd; k := k + vk;
  end loop;
  if d <> k then raise exception 'Jurnal tidak seimbang: total debit harus sama dengan total kredit'; end if;
  insert into jurnal_manual(user_id, tanggal, keterangan) values (uid, p_tanggal, left(p_ket, 200)) returning id into jid;
  insert into jurnal_baris(jurnal_id, akun_kode, debit, kredit)
    select jid, e->>'akun_kode', coalesce((e->>'debit')::numeric, 0), coalesce((e->>'kredit')::numeric, 0)
    from jsonb_array_elements(p_baris) e;
  return jid;
end $$;

create or replace function hapus_jurnal(p_id bigint) returns void
language sql security definer set search_path = public as $$
  delete from jurnal_manual where id = p_id and user_id = auth.uid() $$;

revoke execute on function kode_akun_trx(text, text, text), jurnal_umum(date, date), mutasi_akun(date, date),
  buat_jurnal(date, text, jsonb), hapus_jurnal(bigint) from public, anon;
grant execute on function kode_akun_trx(text, text, text), jurnal_umum(date, date), mutasi_akun(date, date),
  buat_jurnal(date, text, jsonb), hapus_jurnal(bigint) to authenticated;
