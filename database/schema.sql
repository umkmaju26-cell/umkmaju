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
