-- Jalankan sekali di SQL Editor Supabase (untuk database yang sudah dibuat sebelumnya)
alter table profiles add column if not exists no_rekening text;
alter table profiles add column if not exists logo text;
