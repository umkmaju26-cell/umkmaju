-- UMKMAJU - jalankan seluruh file ini di SQL Editor (Supabase)
create table profiles(
  id uuid primary key references auth.users on delete cascade,
  nama_usaha text, jenis_usaha text, telepon text, alamat text, nama_bank text, atas_nama text, no_rekening text, logo text);
create table transactions(
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  tanggal date not null,
  jenis text not null check (jenis in ('Pemasukan','Pengeluaran')),
  kategori text not null, keterangan text, jumlah numeric not null check (jumlah > 0));
create table esg_scores(
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  periode date not null, nilai int not null, kategori text not null,
  primary key (user_id, periode));
create table point_history(
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  periode date not null, poin int not null,
  primary key (user_id, periode));
create table redemptions(
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  poin int not null check (poin > 0), tipe text not null check (tipe in ('voucher','tunai')),
  merchant text, kode text, berlaku_sampai date,
  created_at timestamptz default now());
create table articles(
  id bigserial primary key, jenis text check (jenis in ('Perkembangan UMKM','Peraturan Perpajakan')),
  judul text, ringkasan text, tanggal date, url text);

alter table profiles enable row level security;
alter table transactions enable row level security;
alter table esg_scores enable row level security;
alter table point_history enable row level security;
alter table redemptions enable row level security;
alter table articles enable row level security;
create policy own on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy own on transactions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own on esg_scores for select using (user_id = auth.uid());
create policy own on point_history for select using (user_id = auth.uid());
create policy baca on redemptions for select using (user_id = auth.uid());
create policy tambah on redemptions for insert with check (user_id = auth.uid());
create policy baca on articles for select using (true);

-- Profil dibuat otomatis saat daftar
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles(id, nama_usaha) values (new.id, new.raw_user_meta_data->>'nama_usaha');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();


insert into articles(jenis,judul,ringkasan,tanggal) values
 ('Perkembangan UMKM','[JUDUL BERITA]','[RINGKASAN SINGKAT]',current_date),
 ('Peraturan Perpajakan','[JUDUL BERITA]','[RINGKASAN SINGKAT]',current_date);

-- Izin akses API (wajib di proyek Supabase baru)
grant usage on schema public to anon, authenticated;
grant select on articles to anon, authenticated;
grant select, insert, update, delete on profiles, transactions to authenticated;
grant select, insert on redemptions to authenticated;
grant select on esg_scores, point_history to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Penilaian ESG: 12 indikator, self assessment + bukti, nilai 0-5 dari admin.
-- Nilai ESG = round(total nilai / 60 x 100). Jalankan sekali di SQL Editor Supabase.
drop function if exists hitung_esg(date);   -- rumus lama dihapus

create table if not exists indikator(kode text primary key, aspek text not null, nama text not null, bukti text not null, urut int not null);
insert into indikator(kode,aspek,nama,bukti,urut) values
('E1','Environmental','Penggunaan listrik','Foto tagihan atau meteran listrik',1),
('E2','Environmental','Penggunaan air','Foto tagihan atau meteran air',2),
('E3','Environmental','Penggunaan kemasan ramah lingkungan','Foto kemasan, nota pembelian kemasan',3),
('E4','Environmental','Pengelolaan limbah','Foto tempat pilah atau penyaluran limbah',4),
('S1','Social','Pemenuhan gaji karyawan','Bukti transfer atau slip gaji',5),
('S2','Social','Penyerapan tenaga kerja lokal','Daftar karyawan',6),
('S3','Social','Pelatihan karyawan','Foto kegiatan, daftar hadir, atau sertifikat',7),
('S4','Social','Keselamatan dan kesehatan kerja','Foto perlengkapan (P3K, APD, alat pemadam)',8),
('G1','Governance','Kerajinan pencatatan transaksi','Otomatis dari data transaksi sistem',9),
('G2','Governance','Kepatuhan pembayaran pajak','Bukti setor pajak',10),
('G3','Governance','Legalitas usaha','NIB dan NPWP',11),
('G4','Governance','Pemisahan keuangan pribadi dan usaha','Mutasi rekening usaha atau buku kas',12)
on conflict (kode) do nothing;

create table if not exists admins(user_id uuid primary key references auth.users on delete cascade);
create table if not exists penilaian(
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  periode date not null,
  kode text not null references indikator(kode),
  swa text check (swa in ('Sudah','Sebagian','Belum')),
  keterangan text, bukti_nama text, bukti_data text,
  nilai int check (nilai between 0 and 5), catatan_admin text, dinilai_at timestamptz,
  updated_at timestamptz default now(),
  unique (user_id, periode, kode));
alter table indikator enable row level security;
alter table admins enable row level security;
alter table penilaian enable row level security;

create or replace function is_admin() returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid()) $$;

drop policy if exists baca on indikator;
create policy baca on indikator for select using (true);
drop policy if exists baca on penilaian;
create policy baca on penilaian for select using (user_id = auth.uid() or is_admin());

-- Pelaku usaha mengirim / memperbarui self assessment (selama belum dinilai admin)
create or replace function kirim_penilaian(p_periode date, p_kode text, p_swa text, p_ket text, p_nama text, p_data text)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); p date := date_trunc('month', p_periode)::date; lama penilaian;
begin
  if uid is null then raise exception 'Silakan masuk terlebih dahulu'; end if;
  select * into lama from penilaian where user_id = uid and periode = p and kode = p_kode;
  if lama.nilai is not null then raise exception 'Indikator ini sudah dinilai admin dan tidak dapat diubah'; end if;
  if p_data is not null and (length(p_data) > 1500000 or p_data !~ '^data:(image/(jpeg|png|webp)|application/pdf);base64,[A-Za-z0-9+/=]+$') then
    raise exception 'Format bukti tidak valid (gunakan foto atau PDF maksimal sekitar 1 MB)'; end if;
  if p_kode = 'G1' then   -- G1 otomatis dari data transaksi
    p_swa := 'Sudah'; p_nama := null; p_data := null;
    p_ket := (select count(*) || ' transaksi tercatat pada periode ini (otomatis dari sistem)' from transactions where user_id = uid and date_trunc('month', tanggal) = p);
  elsif coalesce(p_data, lama.bukti_data) is null then
    raise exception 'Unggah bukti terlebih dahulu';
  end if;
  insert into penilaian(user_id, periode, kode, swa, keterangan, bukti_nama, bukti_data)
    values (uid, p, p_kode, p_swa, p_ket, p_nama, p_data)
  on conflict (user_id, periode, kode) do update set
    swa = excluded.swa, keterangan = excluded.keterangan,
    bukti_nama = case when excluded.bukti_data is not null then excluded.bukti_nama else penilaian.bukti_nama end,
    bukti_data = coalesce(excluded.bukti_data, penilaian.bukti_data), updated_at = now();
end $$;

-- Hitung nilai ESG + poin; hanya jika semua indikator sudah dinilai. Fungsi internal.
create or replace function hitung_esg_user(p_user uuid, p_periode date) returns void
language plpgsql security definer set search_path = public as $$
declare n int; tot int; jml int; v int; kat text; poin int;
begin
  select count(*) filter (where nilai is not null), coalesce(sum(nilai), 0) into n, tot
    from penilaian where user_id = p_user and periode = p_periode;
  select count(*) into jml from indikator;
  if n < jml then return; end if;
  v := round(tot * 100.0 / (jml * 5));   -- total / 60 x 100, dibulatkan
  kat := case when v>=85 then 'Outstanding' when v>=65 then 'Excellent' when v>=45 then 'Good' when v>=25 then 'Partial' else 'Poor' end;
  poin := case kat when 'Outstanding' then 100 when 'Excellent' then 75 when 'Good' then 50 else 0 end;
  insert into esg_scores(user_id, periode, nilai, kategori) values (p_user, p_periode, v, kat)
    on conflict (user_id, periode) do update set nilai = excluded.nilai, kategori = excluded.kategori;
  insert into point_history(user_id, periode, poin) values (p_user, p_periode, poin)
    on conflict (user_id, periode) do update set poin = excluded.poin;
end $$;

-- Admin memberi nilai 0-5 (null = buka kembali)
create or replace function beri_nilai(p_id bigint, p_nilai int, p_catatan text) returns void
language plpgsql security definer set search_path = public as $$
declare r penilaian;
begin
  if not is_admin() then raise exception 'Hanya admin yang dapat memberi nilai'; end if;
  update penilaian set nilai = p_nilai, catatan_admin = p_catatan,
    dinilai_at = case when p_nilai is null then null else now() end
    where id = p_id returning * into r;
  if r.id is null then raise exception 'Data tidak ditemukan'; end if;
  perform hitung_esg_user(r.user_id, r.periode);
end $$;

-- Daftar pelaku usaha yang sudah mengisi pada satu bulan (khusus admin)
create or replace function admin_pengguna(p_periode date)
returns table(pengguna_id uuid, usaha text, terisi bigint, dinilai bigint, total bigint)
language sql security definer stable set search_path = public as $$
  select p.user_id, pr.nama_usaha, count(*), count(p.nilai), coalesce(sum(p.nilai), 0)
  from penilaian p left join profiles pr on pr.id = p.user_id
  where is_admin() and p.periode = date_trunc('month', p_periode)::date
  group by p.user_id, pr.nama_usaha order by pr.nama_usaha $$;

grant select on indikator to anon, authenticated;
grant select on penilaian to authenticated;
revoke execute on function is_admin(), admin_pengguna(date), beri_nilai(bigint, int, text),
  kirim_penilaian(date, text, text, text, text, text) from public, anon;
grant execute on function is_admin(), admin_pengguna(date), beri_nilai(bigint, int, text),
  kirim_penilaian(date, text, text, text, text, text) to authenticated;
revoke execute on function hitung_esg_user(uuid, date) from public, anon, authenticated;

-- JADIKAN ANDA ADMIN (ganti email, jalankan setelah akun Anda terdaftar):
-- insert into admins(user_id) select id from auth.users where email = 'EMAIL_ANDA@gmail.com';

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
