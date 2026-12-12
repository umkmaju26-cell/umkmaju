// PPh Final UMKM 0,5% — PP 55/2022 sebagaimana diubah PP 20/2026
const TARIF_PERMIL = 5, BEBAS_OP = 500e6, BATAS = 4.8e9;
const BENTUK = ['op', 'pt_perorangan', 'koperasi', 'badan_lama'];
const dua = n => String(n).padStart(2, '0');

// tanggal 15 bulan berikutnya; Sabtu/Minggu bergeser ke Senin (hari libur nasional tidak dicek)
const jatuhTempo = (tahun, bln) => {
  const d = new Date(Date.UTC(tahun, bln, 15));
  while (d.getUTCDay() % 6 === 0) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

// trx: transaksi tahun-1 s.d. tahun+1; akunOmzet: daftar kode akun pendapatan usaha
function hitungPajak({ tahun, trx, akunOmzet, atur = {} }) {
  const th = atur.tahun?.[tahun] || {}, bentuk = BENTUK.includes(atur.bentuk) ? atur.bentuk : '';
  const omzet = {}, setor = {};
  for (const t of trx) {
    const m = t.tanggal.slice(0, 7), j = Number(t.jumlah);
    if (akunOmzet.includes(t.akun_kredit)) omzet[m] = (omzet[m] || 0) + j;
    if (akunOmzet.includes(t.akun_debit)) omzet[m] = (omzet[m] || 0) - j;   // retur / koreksi
    const s = t.akun_debit === '8101' && /PPh Final UMKM masa (\d{4}-\d{2})/.exec(t.keterangan || '');
    if (s) setor[s[1]] = (setor[s[1]] || 0) + j;
  }
  const total = y => Object.entries(omzet).filter(([m]) => m.startsWith(y + '-')).reduce((x, [, v]) => x + v, 0);
  const lalu = Math.max(Number(th.lalu) || 0, total(tahun - 1)), awal = Number(th.awal) || 0;

  let alasan = '';
  if (!bentuk) alasan = 'Pilih bentuk usaha terlebih dahulu.';
  else if (atur.bebas) alasan = 'Penghasilan jasa pekerjaan bebas (dan PT perorangan milik tenaga ahli sejenis) tidak boleh memakai tarif final 0,5%.';
  else if (lalu > BATAS) alasan = `Omzet tahun ${tahun - 1} melebihi Rp4,8 miliar, sehingga tahun ${tahun} memakai tarif umum PPh.`;
  else if (bentuk === 'koperasi' && !(tahun >= atur.daftar && tahun < atur.daftar + 4)) alasan = 'Koperasi hanya dapat memakai tarif final 4 tahun pajak sejak terdaftar. Periksa tahun terdaftar.';
  else if (bentuk === 'badan_lama' && !(tahun <= atur.sampai)) alasan = 'Masa peralihan untuk CV, firma, PT, atau BUMDes sudah berakhir atau tahun berakhirnya belum diisi.';

  let kumulatif = awal;
  const bulan = Array.from({ length: 12 }, (_, i) => {
    const masa = tahun + '-' + dua(i + 1), o = Math.max(0, omzet[masa] || 0), sebelum = kumulatif;
    kumulatif += o;
    // hanya orang pribadi yang mendapat Rp500 juta pertama bebas pajak
    const kena = bentuk === 'op' ? Math.max(0, kumulatif - BEBAS_OP) - Math.max(0, sebelum - BEBAS_OP) : o;
    const pajak = alasan ? 0 : Math.floor(kena * TARIF_PERMIL / 1000);
    return { masa, omzet: o, kena: alasan ? 0 : kena, pajak, disetor: setor[masa] || 0, jatuhTempo: jatuhTempo(tahun, i + 1) };
  });
  return { tahun, berhak: !alasan, alasan, omzetTahun: kumulatif, bulan, atur: { bentuk, bebas: !!atur.bebas, daftar: atur.daftar || '', sampai: atur.sampai || '', awal, lalu: Number(th.lalu) || 0 } };
}
module.exports = { hitungPajak, BENTUK };
