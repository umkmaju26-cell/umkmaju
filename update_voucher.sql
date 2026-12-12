-- Jalankan sekali di SQL Editor Supabase (untuk database yang sudah dibuat sebelumnya)
alter table redemptions add column if not exists merchant text;
alter table redemptions add column if not exists kode text;
alter table redemptions add column if not exists berlaku_sampai date;
-- Pengamanan: pengguna tidak boleh mengubah/menghapus riwayat penukaran (agar saldo poin tidak bisa dikembalikan)
revoke update, delete on redemptions from authenticated;
