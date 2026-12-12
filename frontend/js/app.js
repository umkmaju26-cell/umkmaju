const LOGO = 'data:image/png;base64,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';
const $ = (s, e = document) => e.querySelector(s);
const rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const PAGES = [['dashboard', 'Dashboard'], ['transaksi', 'Transaksi'], ['jurnal', 'Jurnal Umum'], ['laporan', 'Laporan'], ['pajak', 'Pajak'], ['akun', 'Daftar Akun'], ['penilaian', 'Penilaian ESG'], ['grafik', 'Grafik ESG'], ['poin', 'Poin Reward'], ['edukasi', 'Edukasi'], ['profil', 'Profil']];
const REK = [['Plastik ramah lingkungan', 'Ganti kemasan plastik sekali pakai dengan bahan ramah lingkungan.'], ['Evaluasi upah pekerja', 'Tinjau kesesuaian upah pekerja dengan ketentuan yang berlaku.'], ['Perbaiki pencatatan keuangan', 'Catat pemasukan dan pengeluaran secara rutin dan terpisah dari kas pribadi.'], ['Hemat listrik', 'Kurangi pemakaian listrik tanpa mengganggu operasional usaha.']];
const VIDEO_TUTORIAL = ''; // isi URL video embed (mis. YouTube embed) bila sudah ada
const KAT = n => n >= 85 ? 'Outstanding' : n >= 65 ? 'Excellent' : n >= 45 ? 'Good' : n >= 25 ? 'Partial' : 'Poor';
const bl = ym => BLN[+ym.slice(5, 7) - 1] + ' ' + ym.slice(0, 4);

let VC = [], ADMIN = null, AU = null, AUN = '';
// tautan reset dari email berbentuk .../#access_token=...&type=recovery
const HASH = new URLSearchParams(location.hash.slice(1));
let RTOK = HASH.get('type') === 'recovery' ? HASH.get('access_token') : null, PESAN = '';
if (HASH.get('error')) PESAN = 'Tautan reset tidak valid atau sudah kedaluwarsa. Klik "Lupa kata sandi?" untuk meminta tautan baru.';
if (RTOK || PESAN) history.replaceState(null, '', location.pathname);   // hapus token dari address bar
addEventListener('hashchange', () => { if (/type=recovery|error=/.test(location.hash)) location.reload() });
const BANKS = ['BCA', 'BRI', 'BNI', 'Mandiri', 'BSI (Bank Syariah Indonesia)', 'CIMB Niaga', 'Permata', 'Danamon', 'BTN', 'OCBC', 'Maybank', 'Panin', 'BTPN / Jenius', 'SeaBank', 'Bank Jago', 'Neo Commerce (BNC)', 'Allo Bank', 'Bank DKI', 'BJB', 'Bank Jateng', 'Bank Jatim', 'Bank Mega'];
const resizeImg = file => new Promise((ok, no) => {
  if (!file.type.startsWith('image/') || file.size > 10e6) return no(new Error('Pilih file gambar (maksimal 10 MB)'));
  const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => { const s = 256, c = document.createElement('canvas'), m = Math.min(img.width, img.height); c.width = c.height = s;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
    URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .85)) };
  img.onerror = () => no(new Error('File gambar tidak dapat dibaca')); img.src = u;
});
const SYARAT_VOUCHER = ['Simpan atau tunjukkan kode voucher ini.', 'Voucher dapat dilihat lagi di menu Poin Reward → Voucher Saya.']; // ubah sesuai ketentuan voucher Anda
const tgl = d => d ? new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';
let tok = localStorage.getItem('tok'), page = tok ? 'dashboard' : 'landing', bulan = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0'), tab = 'laba', etab = 'edukasi';
const api = async (p, m = 'GET', b) => {
  const r = await fetch('/api' + p, { method: m, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: b ? JSON.stringify(b) : undefined });
  const d = await r.json().catch(() => null);
  if (!r.ok) { if (r.status === 401 && tok) logout(); throw new Error(d?.msg || d?.message || d?.error_description || 'Terjadi kesalahan') }
  return d;
};
const logout = () => { tok = null; ADMIN = null; localStorage.removeItem('tok'); page = 'landing'; render() };
const monthSel = () => {
  const y = +bulan.slice(0, 4), m = bulan.slice(5, 7), cy = new Date().getFullYear();
  const yrs = Array.from({ length: 6 }, (_, k) => cy - k); if (!yrs.includes(y)) yrs.push(y); yrs.sort((a, b) => b - a);
  const mo = BLN.map((n, k) => { const v = String(k + 1).padStart(2, '0'); return `<option value="${v}" ${v === m ? 'selected' : ''}>${n}</option>` }).join('');
  const yo = yrs.map(v => `<option value="${v}" ${v === y ? 'selected' : ''}>${v}</option>`).join('');
  return `<span class="noprint" style="display:inline-flex;gap:8px"><select data-act="bln" style="width:auto">${mo}</select><select data-act="thn" style="width:auto">${yo}</select></span>`;
};

// ---- akuntansi (SAK EMKM): daftar akun, jenis transaksi, jurnal ----
let COA = [];
const coa = async () => COA.length ? COA : (COA = await api('/akun'));
const an = k => COA.find(a => a.kode === k)?.nama || '';
const nm = k => k + ' ' + an(k);
const ac = n => n < 0 ? '(' + rp(-n) + ')' : rp(n);
const POS = { aset_lancar: 'Aset lancar', aset_tetap: 'Aset tetap', liab_pendek: 'Liabilitas jangka pendek', liab_panjang: 'Liabilitas jangka panjang', ekuitas: 'Ekuitas', pendapatan: 'Pendapatan usaha', pendapatan_lain: 'Pendapatan lain-lain', beban_pokok: 'Beban pokok penjualan', beban_usaha: 'Beban usaha', beban_keuangan: 'Beban keuangan', beban_lain: 'Beban lain-lain', pajak: 'Beban pajak penghasilan' };
const KB = ['1101', '1102'], BEBAN = ['6101', '6102', '6103', '6104', '6105', '6106', '6107', '6108', '6109', '7101', '7102'];
// jenis transaksi: [label, akun debit, akun kredit]; teks = kode tetap, larik = pilihan, null = semua akun
const TRX = {
  jual_tunai: ['Penjualan / pendapatan tunai', KB, ['4101', '4102', '4201', '4202']],
  jual_kredit: ['Penjualan kredit (pelanggan belum membayar)', '1103', ['4101', '4102', '4202']],
  terima_piutang: ['Pelanggan membayar piutang', KB, '1103'],
  beli_tunai: ['Pembelian barang dagang / bahan baku (tunai)', ['5101', '5102'], KB],
  beli_kredit: ['Pembelian barang dagang / bahan baku (utang)', ['5101', '5102'], '2101'],
  beli_lancar: ['Pembelian persediaan / perlengkapan (tunai)', ['1104', '1105'], KB],
  beban_tunai: ['Pembayaran beban usaha (tunai)', BEBAN, KB],
  beban_utang: ['Beban yang belum dibayar', BEBAN, ['2102', '2101']],
  bayar_utang: ['Pembayaran utang / cicilan pokok', ['2101', '2102', '2103', '2201', '2202'], KB],
  pinjaman: ['Pinjaman diterima', KB, ['2201', '2202']],
  modal: ['Setoran modal pemilik / saldo awal kas', KB, '3101'],
  prive: ['Pengambilan pribadi pemilik (prive)', '3102', KB],
  beli_aset: ['Pembelian aset tetap', ['1201', '1202', '1203'], KB],
  susut: ['Penyusutan aset tetap', '6105', '1204'],
  pajak: ['Pembayaran pajak penghasilan final', '8101', KB],
  manual: ['Jurnal manual / penyesuaian (pilih sendiri akunnya)', null, null],
};
const opsi = (name, v, ak) => {
  const L = v === null ? ak.filter(a => a.posting) : [].concat(v).map(k => ak.find(a => a.kode === k)).filter(Boolean);
  return L.length === 1 ? `<input type="hidden" name="${name}" value="${L[0].kode}"><input value="${esc(L[0].kode + ' ' + L[0].nama)}" disabled>`
    : `<select name="${name}">${L.map(a => `<option value="${a.kode}">${esc(a.kode + ' ' + a.nama)}</option>`).join('')}</select>`;
};
const akunBox = (tipe, ak) => `<label>Akun didebit</label>${opsi('akun_debit', TRX[tipe][1], ak)}<label>Akun dikredit</label>${opsi('akun_kredit', TRX[tipe][2], ak)}`;
const jurnal = trx => trx.flatMap(t => { const j = +t.jumlah, d = +t.tanggal.slice(8) + ' ' + SHORT[+t.tanggal.slice(5, 7) - 1];
  return [{ d, tg: t.tanggal, a: t.akun_debit, k: t.keterangan, db: j }, { a: t.akun_kredit, kr: j, in: 1 }] });
const ringkasTrx = (trx, A) => { let pen = 0, beb = 0;
  trx.forEach(t => { const j = +t.jumlah, d = A[t.akun_debit]?.kelompok, k = A[t.akun_kredit]?.kelompok;
    if (k === 'Pendapatan') pen += j; if (d === 'Pendapatan') pen -= j; if (d === 'Beban') beb += j; if (k === 'Beban') beb -= j });
  return { pen, beb, laba: pen - beb } };

// ---- tampilan ----
async function render() {
  if (RTOK) {
    $('#top').innerHTML = '<b class="logo">UMKMAJU</b>';
    $('#app').innerHTML = `<div class="auth" style="max-width:420px"><h1>Buat kata sandi baru</h1><div id="msg"></div><form class="card" data-form="sandi"><label>Kata sandi baru</label><input name="password" type="password" minlength="8" autocomplete="new-password" required><label>Ulangi kata sandi baru</label><input name="ulang" type="password" minlength="8" autocomplete="new-password" required><br><br><button class="btn" style="width:100%">Simpan kata sandi</button><br><br><button type="button" class="btn out" style="width:100%" data-act="batalSandi">Batal</button></form></div>`;
    return;
  }
  if (PESAN) page = 'auth';
  if (tok && ADMIN === null) { try { ADMIN = (await api('/me')).admin } catch { ADMIN = false } }
  $('#top').innerHTML = '<b class="logo">UMKMAJU</b>' + (tok ? (ADMIN ? [...PAGES, ['admin', 'Admin']] : PAGES).map(([k, t]) => `<button class="nav ${k === page ? 'on' : ''}" data-act="go" data-p="${k}">${t}</button>`).join('') + '<span class="sp"></span><button class="btn out" data-act="logout">Keluar</button>'
    : '<span class="sp"></span><button class="btn out" data-act="go" data-p="auth">Masuk</button><button class="btn" data-act="go" data-p="auth">Daftar</button>');
  $('#app').innerHTML = '<p class="muted">Memuat…</p>';
  try { $('#app').innerHTML = await V[tok ? page : (page === 'auth' ? 'auth' : 'landing')]() } catch (e) { $('#app').innerHTML = `<div class="alert">${esc(e.message)}</div>` }
  if (PESAN && $('#msg')) { note(PESAN, 1); PESAN = '' }
}
const chart = esg => `<div class="bars">${esg.slice(-6).map(e => `<div class="bar"><b>${e.nilai}</b><i class="${e.nilai < 45 ? 'low' : ''}" style="height:${e.nilai * 1.6}px"></i><span>${SHORT[+e.periode.slice(5, 7) - 1]}</span></div>`).join('')}</div>`;
const news = a => a.map(x => `<p><span class="tag">${esc(x.jenis)}</span><br><b>${esc(x.judul)}</b><br><small class="muted">${esc(x.tanggal)} · ${esc(x.ringkasan)}</small></p>`).join('');
const fitur = [['Input transaksi dan laporan otomatis', 'Catat transaksi sebulan, jurnal umum dan laporan keuangan dibuat otomatis.'], ['Grafik ESG bulanan', 'Pantau nilai ESG tiap akhir bulan dan bandingkan dengan bulan sebelumnya.'], ['Poin reward ESG', 'Nilai ESG yang baik menghasilkan poin untuk voucher belanja atau uang tunai.'], ['Pusat edukasi dan informasi', 'Video tutorial, panduan pembukuan dan pajak, serta berita UMKM terbaru.']];

const V = {
  landing: async () => `<section class="hero"><div><img src="${LOGO}" alt="Logo UMKMAJU" width="180" style="display:block;max-width:100%;height:auto;margin-bottom:16px"><h1>Catat keuangan usaha, pantau ESG, dapatkan poin reward</h1><p class="muted">Web untuk UMKM yang membuat laporan keuangan dari transaksi Anda dan mengubah nilai ESG yang baik menjadi manfaat ekonomi</p><button class="btn" data-act="go" data-p="auth">Daftar</button> <button class="btn out" data-act="go" data-p="auth">Masuk</button></div>
    <div class="card"><p class="muted">Contoh tampilan, nilai ESG akhir bulan</p><h2 class="big">62<small>/100</small> <span class="tag">Good</span></h2><p>Poin bulan ini: <b>50 poin</b> (Rp50.000)</p></div></section>
    <h2>Fitur utama</h2><div class="grid4">${fitur.map(f => `<div class="card"><h3>${f[0]}</h3><p class="muted">${f[1]}</p></div>`).join('')}</div>`,
  auth: async () => `<div class="auth"><h1 style="text-align:center">Masuk atau buat akun UMKM</h1><p class="muted" style="text-align:center">Satu akun untuk satu usaha.</p><div id="msg"></div><div class="two">
    <form class="card" data-form="login"><h2>Masuk</h2><label>Email</label><input name="email" type="email" placeholder="nama@email.com" required><label>Kata Sandi</label><input name="password" type="password" placeholder="Masukkan kata sandi" required><p><a href="#" data-act="lupa">Lupa kata sandi?</a></p><button class="btn" style="width:100%">Masuk</button></form>
    <form class="card" data-form="register"><h2>Daftar</h2><label>Nama usaha</label><input name="nama_usaha" placeholder="Nama UMKM Anda" required><label>Email</label><input name="email" type="email" placeholder="nama@email.com" required><label>Kata Sandi</label><input name="password" type="password" minlength="8" placeholder="Minimal 8 karakter" required><br><br><button class="btn" style="width:100%">Buat akun</button><p class="muted"><small>Setelah mendaftar, Anda akan diperkenalkan dengan video tutorial penggunaan web</small></p></form></div></div>`,

  dashboard: async () => {
    const [esg, pt, art, trx] = await Promise.all([api('/esg'), api('/points'), api('/articles'), api('/transactions?bulan=' + bulan)]);
    const last = esg.at(-1), prev = esg.at(-2);
    if (!last) return `<h1>Selamat datang di ESG UMKM</h1><p class="muted">Akun Anda sudah dibuat dan datanya masih kosong. Ikuti tiga langkah berikut untuk memulai</p>
      <div class="ok card"><div class="video" style="width:240px">▶</div><div style="flex:1"><span class="tag">Video Pengantar</span><h2>Tonton tutorial penggunaan web</h2><p class="muted">Pelajari cara mencatat transaksi dan membaca laporan. Video ini tetap bisa dibuka kapan saja lewat menu Edukasi.</p><button class="btn" data-act="video">Tonton sekarang</button></div></div>
      <div class="grid3"><div class="card"><h3>1 Tonton tutorial</h3><p class="muted">Kenali fitur web dalam beberapa menit.</p><button class="btn" data-act="video">Mulai tutorial</button></div><div class="card"><h3>2 Input transaksi pertama</h3><p class="muted">Catat pemasukan dan pengeluaran usaha bulan ini.</p><button class="btn out" data-act="go" data-p="transaksi">Tambah transaksi</button></div><div class="card"><h3>3 Buat jurnal dan laporan</h3><p class="muted">Jurnal umum dan laporan keuangan dibuat otomatis dari transaksi Anda.</p><button class="btn out" data-act="go" data-p="laporan">Lihat laporan</button></div></div>
      <div class="grid3"><div class="card"><p class="muted">Nilai ESG</p><div class="val">-</div><small class="muted">Belum ada nilai. Isi penilaian ESG, nilai terbit setelah dinilai admin.</small></div><div class="card"><p class="muted">Saldo poin reward</p><div class="val">${pt.saldo}</div><small class="muted">Poin didapat mulai dari nilai kategori Good (45).</small></div><div class="card"><p class="muted">Transaksi bulan ini</p><div class="val">${trx.length}</div><small class="muted">${trx.length ? 'Transaksi tercatat.' : 'Belum ada transaksi yang dicatat.'}</small></div></div>
      <div class="two"><div class="card"><h3>Grafik ESG bulanan</h3><p class="muted">Grafik perbandingan nilai antarbulan akan tampil setelah nilai ESG pertama Anda terbit.</p></div><div class="card"><h3>Informasi terbaru</h3>${news(art)}</div></div>`;
    const low = last.nilai < 45, diff = prev ? last.nilai - prev.nilai : 0, lbl = bl(last.periode.slice(0, 7));
    return `<h1>Dashboard</h1><p class="muted">Ringkasan ESG usaha Anda per akhir ${lbl}.</p>
      ${low ? `<div class="alert"><b>Nilai ESG ${prev ? `turun dari ${prev.nilai} menjadi ${last.nilai}` : 'berada di bawah standar'}.</b><br>Nilai di bawah standar minimal Good (45). Poin bulan ini tidak diperoleh.</div>` : ''}
      <div class="grid3"><div class="card"><p class="muted">Nilai ESG ${BLN[+last.periode.slice(5, 7) - 1]}</p><div class="val">${last.nilai}/100</div><span class="tag ${last.kategori}">${last.kategori}</span></div>
      <div class="card"><p class="muted">Saldo poin reward</p><div class="val">${pt.saldo}</div><small>Setara ${rp(pt.saldo * 1000)}</small></div>
      <div class="card"><p class="muted">Perubahan dari bulan lalu</p><div class="val" style="color:${diff < 0 ? 'var(--rt)' : 'var(--d)'}">${diff > 0 ? '+' : ''}${diff}</div>${prev ? `<small>${BLN[+prev.periode.slice(5, 7) - 1]}: ${prev.nilai} (${prev.kategori})</small>` : ''}</div></div>
      <div class="two"><div class="card"><h3>Tren nilai ESG</h3>${chart(esg)}<p><a href="#" data-act="go" data-p="grafik">Lihat grafik lengkap</a></p></div>
      <div class="card"><h3>Saran Perbaikan ${low ? '<span class="tag out">Nilai di bawah 45</span>' : ''}</h3>${low ? `<ul>${REK.map(r => `<li>${r[0]}</li>`).join('')}</ul>` : '<p class="muted">Pertahankan nilai ESG Anda.</p>'}</div></div>
      <div class="grid3"><div class="card"><h3>Poin reward</h3><p class="muted">Tukar poin jadi voucher belanja atau cairkan akhir tahun.</p><button class="btn" data-act="go" data-p="poin">Tukar poin</button></div><div class="card"><h3>Edukasi</h3><p class="muted">Video tutorial, pencatatan keuangan, dan perpajakan UMKM.</p><button class="btn out" data-act="go" data-p="edukasi">Buka edukasi</button></div><div class="card"><h3>Informasi terbaru</h3>${news(art.slice(0, 2))}</div></div>`;
  },

  transaksi: async () => {
    const [trx, ak] = await Promise.all([api('/transactions?bulan=' + bulan), coa()]), A = Object.fromEntries(ak.map(a => [a.kode, a])), h = ringkasTrx(trx, A), today = new Date().toLocaleDateString('sv-SE');
    return `<div style="display:flex;justify-content:space-between;align-items:center"><div><h1>Input Transaksi</h1><p class="muted">Pilih jenis transaksi, akun debit dan kredit terisi sesuai daftar akun SAK EMKM. Jurnal umum dan laporan keuangan dibuat otomatis.</p></div>${monthSel()}</div><div id="msg"></div>
    <div class="two" style="grid-template-columns:1fr 2fr"><form class="card" data-form="trx"><h3>Tambah Transaksi</h3><label>Tanggal</label><input type="date" name="tanggal" value="${bulan === today.slice(0, 7) ? today : bulan + '-01'}" required>
      <label>Jenis transaksi</label><select name="tipe">${Object.entries(TRX).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select><div id="akunBox">${akunBox('jual_tunai', ak)}</div>
      <label>Keterangan</label><input name="keterangan" placeholder="Contoh: penjualan kue ke pelanggan"><label>Jumlah (Rp)</label><input type="number" name="jumlah" min="1" required><br><br><button class="btn" style="width:100%">Simpan Transaksi</button></form>
      <div class="card"><h3>Daftar transaksi ${BLN[+bulan.slice(5) - 1]}</h3><table><tr><th>Tanggal</th><th>Keterangan</th><th>Debit</th><th>Kredit</th><th class="r">Jumlah</th><th></th></tr>
      ${trx.map(t => `<tr><td>${+t.tanggal.slice(8)} ${SHORT[+t.tanggal.slice(5, 7) - 1]}</td><td>${esc(t.keterangan)}<br><small class="muted">${esc(TRX[t.tipe]?.[0] || 'Transaksi')}</small></td><td>${esc(nm(t.akun_debit))}</td><td>${esc(nm(t.akun_kredit))}</td><td class="r"><b>${rp(t.jumlah)}</b></td><td><button class="btn out sm" data-act="del" data-id="${t.id}" aria-label="Hapus">×</button></td></tr>`).join('') || '<tr><td colspan="6" class="muted">Belum ada transaksi bulan ini.</td></tr>'}</table></div></div>
    <div class="grid3"><div class="card"><p class="muted">Pendapatan bulan ini</p><div class="val">${rp(h.pen)}</div></div><div class="card"><p class="muted">Beban bulan ini</p><div class="val">${rp(h.beb)}</div></div><div class="card"><p class="muted">Laba (rugi) sementara</p><div class="val">${rp(h.laba)}</div></div></div>
    <div class="ok"><div><b>Semua transaksi bulan ini sudah dicatat?</b><br>Jurnal umum dan laporan keuangan ${BLN[+bulan.slice(5) - 1]} akan dibuat dari ${trx.length} transaksi di atas.</div><button class="btn" data-act="go" data-p="jurnal">Buat jurnal</button></div>`;
  },

  jurnal: async () => {
    const [trx] = await Promise.all([api('/transactions?bulan=' + bulan), coa()]), rows = jurnal(trx), D = rows.reduce((x, r) => x + (r.db || 0), 0), K = rows.reduce((x, r) => x + (r.kr || 0), 0);
    return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Jurnal Umum</h1><p class="muted">Dibuat otomatis dari ${trx.length} transaksi ${bl(bulan)}. ${rows.length ? (D === K ? '<span class="tag">Debit = Kredit (seimbang)</span>' : '<span class="tag out">Debit dan kredit belum seimbang</span>') : ''}</p></div><div class="noprint">${monthSel()} <button class="btn out" data-act="csv">Unduh Excel</button> <button class="btn out" data-act="print">Unduh PDF</button></div></div>
    <div class="card"><table><tr><th>Tanggal</th><th>Akun</th><th>Keterangan</th><th class="r">Debit</th><th class="r">Kredit</th></tr>${rows.map(r => `<tr><td>${r.d || ''}</td><td class="${r.in ? 'ind' : ''}">${esc(nm(r.a))}</td><td>${esc(r.k || '')}</td><td class="r">${r.db ? rp(r.db) : ''}</td><td class="r">${r.kr ? rp(r.kr) : ''}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">Belum ada transaksi.</td></tr>'}
    ${rows.length ? `<tr><td colspan="3"><b>Jumlah</b></td><td class="r"><b>${rp(D)}</b></td><td class="r"><b>${rp(K)}</b></td></tr>` : ''}</table></div>
    <div class="ok noprint"><div><b>Jurnal umum sudah dibuat</b><br>Lanjutkan untuk melihat laporan keuangan usaha.</div><button class="btn" data-act="go" data-p="laporan">Buat laporan</button></div>`;
  },

  laporan: async () => {
    const [ak, rs, trx, p] = await Promise.all([coa(), api('/ringkasan?bulan=' + bulan), api('/transactions?bulan=' + bulan), api('/profile')]);
    const A = Object.fromEntries(ak.map(a => [a.kode, a])), R = Object.fromEntries(rs.map(r => [r.kode, r])), y = bulan.slice(0, 4), mn = BLN[+bulan.slice(5) - 1], akhir = new Date(+y, +bulan.slice(5), 0).getDate() + ' ' + mn + ' ' + y;
    // saldo per akun: per = 'bln' (bulan ini), 'thn' (Januari s.d. bulan ini), 'sd' (kumulatif), 'awal' (awal bulan)
    const dk = (k, per) => { const r = R[k] || {}; return per === 'awal' ? [(+r.d_sd || 0) - (+r.d_bln || 0), (+r.k_sd || 0) - (+r.k_bln || 0)] : [+r['d_' + per] || 0, +r['k_' + per] || 0] };
    const sal = (a, per) => { const [d, k] = dk(a.kode, per); return a.normal === 'D' ? d - k : k - d };
    const sg = (a, per) => (a.normal === (['Aset', 'Beban'].includes(a.kelompok) ? 'D' : 'K') ? 1 : -1) * sal(a, per); // akun pengurang (akumulasi penyusutan, prive) bernilai negatif
    const tot = (pos, per) => ak.filter(a => a.pos === pos).reduce((x, a) => x + sg(a, per), 0);
    const LR = per => { const pen = tot('pendapatan', per), pl = tot('pendapatan_lain', per), pok = tot('beban_pokok', per), us = tot('beban_usaha', per), ke = tot('beban_keuangan', per), lb = tot('beban_lain', per), px = tot('pajak', per), kotor = pen - pok, usaha = kotor - us, sbp = usaha + pl - ke - lb; return { pen, pl, pok, us, ke, lb, px, kotor, usaha, sbp, bersih: sbp - px } };
    const L = { bln: LR('bln'), thn: LR('thn'), sd: LR('sd') };
    const r1 = (l, v, bold, ind) => `<tr><td class="${ind ? 'ind' : ''}">${bold ? '<b>' + esc(l) + '</b>' : esc(l)}</td><td class="r">${v === '' ? '' : bold ? '<b>' + ac(v) + '</b>' : ac(v)}</td></tr>`;
    const r2 = (l, v1, v2, bold, ind) => { const c = v => v === '' ? '' : bold ? '<b>' + ac(v) + '</b>' : ac(v); return `<tr><td class="${ind ? 'ind' : ''}">${bold ? '<b>' + esc(l) + '</b>' : esc(l)}</td><td class="r">${c(v1)}</td><td class="r">${c(v2)}</td></tr>` };
    const blokLR = (jdl, pos, key) => { const d = ak.filter(a => a.pos === pos && (sal(a, 'bln') || sal(a, 'thn'))); return d.length ? r2(jdl, '', '', 1) + d.map(a => r2(a.nama, sg(a, 'bln'), sg(a, 'thn'), 0, 1)).join('') + r2('Total ' + jdl.toLowerCase(), L.bln[key], L.thn[key], 1) : '' };
    const lr2 = (l, key) => r2(l, L.bln[key], L.thn[key], 1);
    const bk = (jdl, pos) => { const d = ak.filter(a => a.pos === pos && sal(a, 'sd')); return r1(jdl, '', 1) + d.map(a => r1(a.nama, sg(a, 'sd'), 0, 1)).join('') + r1('Total ' + jdl.toLowerCase(), tot(pos, 'sd'), 1) };
    const aset = tot('aset_lancar', 'sd') + tot('aset_tetap', 'sd'), liab = tot('liab_pendek', 'sd') + tot('liab_panjang', 'sd'), labaThn = L.thn.bersih, labaLalu = L.sd.bersih - labaThn, ekuitas = tot('ekuitas', 'sd') + labaLalu + labaThn;
    // arus kas (metode langsung): kas = akun 1101 + 1102, dikelompokkan menurut akun lawan
    const KAS = ['1101', '1102'], gr = a => a.pos === 'aset_tetap' ? 'Aktivitas investasi' : ['liab_panjang', 'ekuitas'].includes(a.pos) ? 'Aktivitas pendanaan' : 'Aktivitas operasi', G = { 'Aktivitas operasi': {}, 'Aktivitas investasi': {}, 'Aktivitas pendanaan': {} };
    trx.forEach(t => { const d = KAS.includes(t.akun_debit), k = KAS.includes(t.akun_kredit); if (d === k) return; const l = A[d ? t.akun_kredit : t.akun_debit]; if (!l) return; const g = G[gr(l)]; g[l.nama] = (g[l.nama] || 0) + (d ? 1 : -1) * +t.jumlah });
    const kasNet = (per) => KAS.reduce((x, k) => x + dk(k, per)[0] - dk(k, per)[1], 0), net = Object.values(G).reduce((x, g) => x + Object.values(g).reduce((y2, v) => y2 + v, 0), 0);
    // neraca saldo
    const NS = ak.filter(a => a.posting).map(a => { const [d, k] = dk(a.kode, 'sd'), n = d - k; return { a, d: n > 0 ? n : 0, k: n < 0 ? -n : 0 } }).filter(x => x.d || x.k), ND = NS.reduce((x, r) => x + r.d, 0), NK = NS.reduce((x, r) => x + r.k, 0);
    // buku besar (transaksi bulan terpilih + saldo awal)
    const bb = ak.filter(a => a.posting).map(a => { const aw = sal(a, 'awal'), ls = trx.filter(t => t.akun_debit === a.kode || t.akun_kredit === a.kode); if (!ls.length && !aw) return ''; let s = aw;
      return `<h4>${esc(nm(a.kode))} <span class="muted">(saldo normal ${a.normal === 'D' ? 'debit' : 'kredit'})</span></h4><table><tr><th>Tanggal</th><th>Keterangan</th><th class="r">Debit</th><th class="r">Kredit</th><th class="r">Saldo</th></tr><tr><td></td><td>Saldo awal</td><td></td><td></td><td class="r">${ac(aw)}</td></tr>${ls.map(t => { const d = t.akun_debit === a.kode, j = +t.jumlah; s += d === (a.normal === 'D') ? j : -j;
        return `<tr><td>${+t.tanggal.slice(8)} ${SHORT[+t.tanggal.slice(5, 7) - 1]}</td><td>${esc(t.keterangan)}</td><td class="r">${d ? rp(j) : ''}</td><td class="r">${d ? '' : rp(j)}</td><td class="r">${ac(s)}</td></tr>` }).join('')}</table>` }).join('');
    const rin = (kel, per) => { const d = ak.filter(a => a.kelompok === kel && a.posting && sal(a, per)); return d.length ? `<table>${d.map(a => r1(nm(a.kode), sg(a, per), 0)).join('')}</table>` : '<p class="muted">Tidak ada saldo.</p>' };
    const kepala = j => `<h3>${j}</h3><p class="muted">${esc(p.nama_usaha || 'Usaha')} · `;
    const T = {
      laba: `${kepala('Laporan Laba Rugi')}bulan ${bl(bulan)} dan kumulatif Januari sampai ${mn} ${y}</p><table><tr><th></th><th class="r">${mn} ${y}</th><th class="r">Jan s.d. ${SHORT[+bulan.slice(5) - 1]} ${y}</th></tr>${blokLR('Pendapatan usaha', 'pendapatan', 'pen')}${blokLR('Beban pokok penjualan', 'beban_pokok', 'pok')}${lr2('Laba kotor', 'kotor')}${blokLR('Beban usaha', 'beban_usaha', 'us')}${lr2('Laba usaha', 'usaha')}${blokLR('Pendapatan lain-lain', 'pendapatan_lain', 'pl')}${blokLR('Beban keuangan', 'beban_keuangan', 'ke')}${blokLR('Beban lain-lain', 'beban_lain', 'lb')}${lr2('Laba sebelum pajak', 'sbp')}${blokLR('Pajak penghasilan final', 'pajak', 'px')}${lr2('Laba (rugi) bersih', 'bersih')}</table>`,
      posisi: `${kepala('Laporan Posisi Keuangan')}per ${akhir} ${Math.round(aset) === Math.round(liab + ekuitas) ? '<span class="tag">Seimbang</span>' : '<span class="tag out">Tidak seimbang</span>'}</p><table>${r1('ASET', '', 1)}${bk('Aset lancar', 'aset_lancar')}${bk('Aset tetap', 'aset_tetap')}${r1('Total aset', aset, 1)}${r1('LIABILITAS', '', 1)}${bk('Liabilitas jangka pendek', 'liab_pendek')}${bk('Liabilitas jangka panjang', 'liab_panjang')}${r1('Total liabilitas', liab, 1)}${r1('EKUITAS', '', 1)}${ak.filter(a => a.pos === 'ekuitas' && sal(a, 'sd')).map(a => r1(a.nama, sg(a, 'sd'), 0, 1)).join('')}${r1('Saldo laba tahun-tahun sebelumnya', labaLalu, 0, 1)}${r1('Laba (rugi) tahun berjalan', labaThn, 0, 1)}${r1('Total ekuitas', ekuitas, 1)}${r1('Total liabilitas dan ekuitas', liab + ekuitas, 1)}</table>`,
      calk: `${kepala('Catatan atas Laporan Keuangan')}per ${akhir}</p>
        <h4>1. Gambaran umum</h4><p>${esc(p.nama_usaha || 'Usaha ini')} adalah usaha ${esc(p.jenis_usaha || '(jenis usaha belum diisi di menu Profil)')}${p.alamat ? ', beralamat di ' + esc(p.alamat) : ''}.</p>
        <h4>2. Pernyataan kepatuhan</h4><p>Laporan keuangan disusun berdasarkan Standar Akuntansi Keuangan untuk Entitas Mikro, Kecil, dan Menengah (SAK EMKM). Laporan keuangan terdiri atas laporan posisi keuangan, laporan laba rugi, dan catatan atas laporan keuangan ini.</p>
        <h4>3. Ikhtisar kebijakan akuntansi</h4><ul><li>Laporan disusun dengan dasar akrual, menggunakan biaya historis dan mata uang Rupiah.</li><li>Kas dan setara kas terdiri atas kas dan saldo rekening bank usaha.</li><li>Piutang usaha dicatat sebesar jumlah tagihan kepada pelanggan.</li><li>Persediaan dicatat sebesar biaya perolehan. Pembelian barang atau bahan dicatat pada beban pokok penjualan dan persediaan akhir disesuaikan melalui jurnal manual.</li><li>Aset tetap dicatat sebesar biaya perolehan dikurangi akumulasi penyusutan.</li><li>Pendapatan diakui saat barang diserahkan atau jasa diberikan. Penjualan kredit dicatat sebagai piutang.</li><li>Pajak penghasilan final dicatat sebagai beban pajak penghasilan.</li></ul>
        <h4>4. Rincian pos laporan</h4><b>Aset</b>${rin('Aset', 'sd')}<b>Liabilitas</b>${rin('Liabilitas', 'sd')}<b>Ekuitas</b>${rin('Ekuitas', 'sd')}<b>Pendapatan (Januari s.d. ${mn} ${y})</b>${rin('Pendapatan', 'thn')}<b>Beban (Januari s.d. ${mn} ${y})</b>${rin('Beban', 'thn')}
        <p class="muted"><small>Catatan ini dibuat otomatis sebagai templat. Sesuaikan dengan kondisi usaha sebelum dipakai untuk pengajuan kredit atau pelaporan resmi.</small></p>`,
      kas: `${kepala('Laporan Arus Kas')}bulan ${bl(bulan)}. Laporan tambahan, SAK EMKM tidak mewajibkan laporan arus kas.</p><table>${Object.entries(G).map(([g, m]) => { const e = Object.entries(m); return r1(g, '', 1) + e.map(([n, v]) => r1(n, v, 0, 1)).join('') + r1('Kas bersih dari ' + g.toLowerCase(), e.reduce((x, [, v]) => x + v, 0), 1) }).join('')}${r1('Kenaikan (penurunan) kas bersih', net, 1)}${r1('Saldo kas awal bulan', kasNet('awal'))}${r1('Saldo kas akhir bulan', kasNet('sd'), 1)}</table>`,
      saldo: `${kepala('Neraca Saldo')}per ${akhir}. Akun pendapatan dan beban masih berisi saldo kumulatif sejak pencatatan pertama.</p><table><tr><th>Kode</th><th>Nama akun</th><th class="r">Debit</th><th class="r">Kredit</th></tr>${NS.map(x => `<tr><td>${x.a.kode}</td><td>${esc(x.a.nama)}</td><td class="r">${x.d ? rp(x.d) : ''}</td><td class="r">${x.k ? rp(x.k) : ''}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">Belum ada transaksi.</td></tr>'}<tr><td colspan="2"><b>Jumlah</b></td><td class="r"><b>${rp(ND)}</b></td><td class="r"><b>${rp(NK)}</b></td></tr></table>`,
      besar: `${kepala('Buku Besar')}bulan ${bl(bulan)}</p>${bb || '<p class="muted">Belum ada transaksi.</p>'}`,
    };
    const lb = L.bln;
    return `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><h1>Laporan Keuangan</h1><p class="muted">Periode ${bl(bulan)}, disusun mengikuti SAK EMKM dari jurnal umum.</p></div><div class="noprint">${monthSel()} <button class="btn out" data-act="print">Unduh PDF</button></div></div><div id="msg"></div>
    <p class="noprint">${[['laba', 'Laba Rugi'], ['posisi', 'Posisi Keuangan'], ['calk', 'Catatan (CALK)'], ['kas', 'Arus Kas'], ['saldo', 'Neraca Saldo'], ['besar', 'Buku Besar']].map(([k, t]) => `<button class="btn ${tab === k ? '' : 'out'}" data-act="tab" data-t="${k}">${t}</button>`).join(' ')}</p>
    <div class="card">${T[tab] || T.laba}</div><div class="grid3 noprint"><div class="card"><p class="muted">Pendapatan bulan ini</p><div class="val">${rp(lb.pen + lb.pl)}</div></div><div class="card"><p class="muted">Beban bulan ini</p><div class="val">${rp(lb.pok + lb.us + lb.ke + lb.lb + lb.px)}</div></div><div class="card"><p class="muted">Laba (rugi) bersih bulan ini</p><div class="val">${rp(lb.bersih)}</div></div></div>
    <div class="ok noprint"><div><b>Penilaian ESG</b><br>Isi penilaian mandiri ESG untuk ${bl(bulan)}. Nilai terbit setelah dinilai admin.</div><button class="btn" data-act="go" data-p="penilaian">Isi penilaian ESG</button></div>`;
  },

  pajak: async () => {
    const y = +bulan.slice(0, 4), d = await api('/pajak?tahun=' + y), a = d.atur, today = new Date().toLocaleDateString('sv-SE'), ini = today.slice(0, 7), cy = +today.slice(0, 4);
    const thn = [...new Set([y, ...Array.from({ length: 4 }, (_, k) => cy - k)])].sort((p, q) => q - p);
    const rows = d.bulan.filter(m => m.masa <= ini);
    const status = m => {
      if (!d.berhak) return '-';
      if (!m.pajak) return '<span class="tag">Nihil</span>';
      if (m.disetor >= m.pajak) return '<span class="tag">Sudah disetor</span>';
      if (m.masa === ini) return '<span class="muted">Bulan berjalan</span>';
      const lewat = today > m.jatuhTempo;
      return `<span class="tag ${lewat ? 'out' : ''}">${lewat ? 'Lewat jatuh tempo' : 'Belum disetor'}</span> <button class="btn out sm noprint" data-act="setor" data-masa="${m.masa}" data-j="${m.pajak - m.disetor}">Catat setoran</button>`;
    };
    const terutang = rows.reduce((x, m) => x + m.pajak, 0), kurang = rows.reduce((x, m) => x + Math.max(0, m.pajak - m.disetor), 0);
    const opt = [['op', 'Orang pribadi'], ['pt_perorangan', 'PT Perorangan'], ['koperasi', 'Koperasi'], ['badan_lama', 'CV / Firma / PT / BUMDes (masa peralihan)']];
    const num = (n, l, v) => `<label>${l}</label><input type="number" name="${n}" min="0" step="1" value="${v || ''}">`;
    return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Pajak UMKM</h1><p class="muted">PPh Final 0,5% dari omzet (PP 55/2022 jo. PP 20/2026), dihitung dari akun pendapatan usaha.</p></div>
      <div class="noprint"><select data-act="thn" style="width:auto">${thn.map(t => `<option ${t === y ? 'selected' : ''}>${t}</option>`).join('')}</select> <button class="btn out" data-act="print">Unduh PDF</button></div></div><div id="msg"></div>
    ${d.berhak ? '' : `<div class="alert">${esc(d.alasan)}</div>`}
    ${y < 2026 ? '<div class="alert">Perhitungan memakai aturan yang berlaku sekarang. Untuk tahun sebelum 2026, periksa ketentuan yang berlaku saat itu.</div>' : ''}
    <div class="grid3"><div class="card"><p class="muted">Omzet ${y}</p><div class="val">${rp(d.omzetTahun)}</div><small class="muted">Batas Rp4,8 miliar${d.omzetTahun > 4.8e9 ? '. Terlampaui: tahun depan memakai tarif umum.' : ''}</small></div>
      <div class="card"><p class="muted">PPh final terutang</p><div class="val">${rp(terutang)}</div>${a.bentuk === 'op' ? `<small class="muted">Sisa omzet bebas pajak: ${rp(Math.max(0, 5e8 - d.omzetTahun))}</small>` : ''}</div>
      <div class="card"><p class="muted">Belum disetor</p><div class="val">${rp(kurang)}</div><small class="muted">Termasuk bulan berjalan</small></div></div>
    <div class="card" style="overflow-x:auto"><table><tr><th>Masa</th><th class="r">Omzet</th><th class="r">Kena pajak</th><th class="r">PPh 0,5%</th><th>Jatuh tempo</th><th>Status</th></tr>
      ${rows.map(m => `<tr><td>${bl(m.masa)}</td><td class="r">${rp(m.omzet)}</td><td class="r">${rp(m.kena)}</td><td class="r"><b>${rp(m.pajak)}</b></td><td>${tgl(m.jatuhTempo)}</td><td>${status(m)}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">Belum ada masa pajak.</td></tr>'}</table></div>
    <div class="two noprint"><form class="card" data-form="pajak"><h3>Pengaturan pajak ${y}</h3><input type="hidden" name="tahun" value="${y}">
      <label>Bentuk usaha (wajib pajak)</label><select name="bentuk" required><option value="">Pilih bentuk usaha</option>${opt.map(([v, t]) => `<option value="${v}" ${a.bentuk === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <label><input type="checkbox" name="bebas" style="width:auto" ${a.bebas ? 'checked' : ''}> Usaha saya jasa pekerjaan bebas (dokter, konsultan, notaris, kreator konten, dan sejenisnya)</label>
      ${num('awal', `Omzet ${y} yang belum dicatat di UMKMAJU (Rp)`, a.awal)}
      ${num('lalu', `Total omzet ${y - 1} (Rp), termasuk pasangan, anak belum dewasa, dan PT perorangan milik keluarga`, a.lalu)}
      ${num('daftar', 'Khusus koperasi: tahun terdaftar sebagai wajib pajak', a.daftar)}
      ${num('sampai', 'Khusus CV/Firma/PT/BUMDes: tahun terakhir fasilitas 0,5%', a.sampai)}<br><br><button class="btn">Simpan pengaturan</button></form>
    <div class="card"><h3>Cara setor</h3><ol><li>Masuk ke Coretax, pilih Pembayaran → Layanan Mandiri Kode Billing.</li><li>Pilih KAP-KJS <b>411128-420</b>, masa dan tahun pajak, lalu isi jumlahnya.</li><li>Bayar sebelum kode billing kedaluwarsa, paling lambat tanggal 15 bulan berikutnya.</li><li>Setelah membayar, klik <b>Catat setoran</b> agar masuk ke pembukuan. Jika mencatat lewat menu Transaksi, tulis keterangan "PPh Final UMKM masa ${y}-01" (sesuaikan bulannya).</li></ol>
      <p class="muted"><small>Ini estimasi, bukan konsultasi pajak. Belum memperhitungkan PPh yang sudah dipotong pembeli, PPN, hari libur nasional, atau penghasilan yang dikenai pajak tersendiri. Pastikan ke KPP atau konsultan pajak.</small></p></div></div>`;
  },

  akun: async () => {
    const ak = await coa();
    return `<h1>Daftar Akun</h1><p class="muted">Daftar akun (chart of accounts) disusun mengikuti struktur laporan SAK EMKM: laporan posisi keuangan, laporan laba rugi, dan catatan atas laporan keuangan. Akun dipakai otomatis pada setiap jenis transaksi.</p>
    ${['Aset', 'Liabilitas', 'Ekuitas', 'Pendapatan', 'Beban'].map(g => `<div class="card"><h3>${g}</h3><table><tr><th>Kode</th><th>Nama akun</th><th>Pos laporan</th><th>Saldo normal</th><th>Keterangan</th></tr>${ak.filter(a => a.kelompok === g).map(a => `<tr><td><b>${esc(a.kode)}</b></td><td>${esc(a.nama)}${a.posting ? '' : ' <span class="tag">otomatis</span>'}</td><td>${esc(POS[a.pos] || a.pos)}</td><td>${a.normal === 'D' ? 'Debit' : 'Kredit'}</td><td class="muted">${esc(a.keterangan)}</td></tr>`).join('')}</table></div>`).join('')}`;
  },

  penilaian: async () => {
    const [ind, rows, trx] = await Promise.all([api('/indikator'), api('/penilaian?bulan=' + bulan), api('/transactions?bulan=' + bulan)]);
    const m = Object.fromEntries(rows.map(r => [r.kode, r])), dn = rows.filter(r => r.nilai != null), tot = dn.reduce((x, r) => x + r.nilai, 0), max = ind.length * 5, esg = Math.round(tot * 100 / max);
    return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Penilaian ESG</h1><p class="muted">Isi penilaian mandiri (self assessment) untuk ${bl(bulan)} dan unggah buktinya. Nilai diberikan oleh admin.</p></div>${monthSel()}</div><div id="msg"></div>
    <div class="grid3"><div class="card"><p class="muted">Indikator terisi</p><div class="val">${rows.length}/${ind.length}</div></div><div class="card"><p class="muted">Sudah dinilai admin</p><div class="val">${dn.length}/${ind.length}</div></div>
    <div class="card"><p class="muted">Total nilai indikator</p><div class="val">${tot}/${max}</div>${dn.length === ind.length ? `<span class="tag ${KAT(esg)}">Nilai ESG ${esg}/100 · ${KAT(esg)}</span>` : '<small class="muted">Nilai ESG terbit setelah semua indikator dinilai.</small>'}</div></div>
    ${ind.map(i => { const r = m[i.kode], lock = r && r.nilai != null;
      return `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><h3>${i.kode} · ${esc(i.nama)} <span class="tag">${i.aspek}</span></h3>${!r ? '<span class="tag out">Belum diisi</span>' : lock ? `<span class="tag">Nilai ${r.nilai}/5</span>` : '<span class="tag">Menunggu penilaian</span>'}</div>
      <p class="muted">Bukti yang diunggah: ${esc(i.bukti)}</p>${r?.bukti_nama ? `<p>Bukti terkirim: <a href="#" data-act="lihatb" data-id="${r.id}">${esc(r.bukti_nama)}</a></p>` : ''}${r?.catatan_admin ? `<p><b>Catatan admin:</b> ${esc(r.catatan_admin)}</p>` : ''}
      ${lock ? '<p class="muted">Sudah dinilai admin dan tidak dapat diubah.</p>' : i.kode === 'G1' ? `<form data-form="swa" data-k="G1"><p class="muted">Diisi otomatis dari data transaksi: ${trx.length} transaksi tercatat bulan ini.</p><button class="btn">${r ? 'Perbarui' : 'Kirim'}</button></form>`
      : `<form data-form="swa" data-k="${i.kode}"><div class="two"><div><label>Penilaian mandiri</label><select name="swa"><option value="Sudah" ${r?.swa === 'Sudah' ? 'selected' : ''}>Sudah memenuhi</option><option value="Sebagian" ${r?.swa === 'Sebagian' ? 'selected' : ''}>Sebagian memenuhi</option><option value="Belum" ${r?.swa === 'Belum' ? 'selected' : ''}>Belum memenuhi</option></select></div><div><label>Keterangan</label><input name="keterangan" value="${esc(r?.keterangan)}" placeholder="Penjelasan singkat"></div></div>
      <label>Unggah bukti (foto atau PDF maks. 1 MB)</label><input type="file" name="berkas" accept="image/*,application/pdf"><br><br><button class="btn">${r ? 'Perbarui' : 'Kirim'}</button></form>`}</div>`; }).join('')}`;
  },

  admin: async () => {
    if (!ADMIN) return '<div class="alert">Halaman ini hanya untuk admin.</div>';
    const head = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Admin: Penilaian ESG</h1><p class="muted">Beri nilai 0-5 pada tiap indikator (5 = baik). Nilai ESG = total ÷ 60 × 100, dibulatkan.</p></div>${monthSel()}</div><div id="msg"></div>`;
    if (!AU) { const us = await api('/admin-pengguna?bulan=' + bulan);
      return head + `<div class="card"><h3>Pelaku usaha yang mengisi ${bl(bulan)}</h3><table><tr><th>Usaha</th><th>Terisi</th><th>Dinilai</th><th>Total nilai</th><th></th></tr>${us.map(u => `<tr><td>${esc(u.usaha)}</td><td>${u.terisi}</td><td>${u.dinilai}</td><td>${u.total}</td><td><button class="btn out sm" data-act="nilaiu" data-id="${u.pengguna_id}" data-n="${esc(u.usaha)}">Nilai</button></td></tr>`).join('') || '<tr><td colspan="5" class="muted">Belum ada pengisian bulan ini.</td></tr>'}</table></div>`; }
    const [ind, rows] = await Promise.all([api('/indikator'), api('/penilaian?bulan=' + bulan + '&user=' + AU)]);
    const m = Object.fromEntries(rows.map(r => [r.kode, r])), dn = rows.filter(r => r.nilai != null), tot = dn.reduce((x, r) => x + r.nilai, 0), max = ind.length * 5;
    return head + `<p><button class="btn out" data-act="kembali">← Kembali</button></p><div class="card"><h2>${esc(AUN)}</h2><p>Dinilai ${dn.length}/${ind.length} indikator · total <b>${tot}/${max}</b>${dn.length === ind.length ? ` · <b>Nilai ESG ${Math.round(tot * 100 / max)}/100</b>` : ''}</p></div>
    ${ind.map(i => { const r = m[i.kode]; return `<form class="card" data-form="nilai" data-id="${r?.id || ''}"><h3>${i.kode} · ${esc(i.nama)} <span class="tag">${i.aspek}</span></h3>${!r ? '<p class="muted">Belum diisi pelaku usaha.</p>' : `<p>Penilaian mandiri: <b>${esc(r.swa)}</b> · ${esc(r.keterangan)}</p>${r.bukti_nama ? `<p>Bukti: <a href="#" data-act="lihatb" data-id="${r.id}">${esc(r.bukti_nama)}</a></p>` : ''}
      <div class="two"><div><label>Nilai (0-5)</label><select name="nilai"><option value="">Belum dinilai</option>${[5, 4, 3, 2, 1, 0].map(n => `<option ${r.nilai === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label>Catatan</label><input name="catatan" value="${esc(r.catatan_admin)}" placeholder="Opsional"></div></div><br><button class="btn">Simpan nilai</button>`}</form>`; }).join('')}`;
  },

  grafik: async () => {
    const esg = await api('/esg'), last = esg.at(-1), prev = esg.at(-2);
    if (!last) return '<h1>Grafik ESG Bulanan</h1><div class="card"><p class="muted">Grafik akan tampil setelah nilai ESG pertama terbit. Isi penilaian di menu Penilaian ESG.</p></div>';
    const low = last.nilai < 45;
    return `<h1>Grafik ESG Bulanan</h1><p class="muted">Perbandingan nilai ESG di akhir setiap bulan.</p>${low ? `<div class="alert"><b>Nilai ESG ${prev ? `turun ${prev.nilai - last.nilai} poin dari bulan lalu (${prev.nilai} menjadi ${last.nilai})` : 'di bawah standar'}.</b><br>Nilai Anda berada di bawah standar minimal Good (45). Lihat rekomendasi perbaikan di bawah.</div>` : ''}
    <div class="two" style="grid-template-columns:2fr 1fr"><div class="card"><h3>Nilai ESG per bulan</h3>${chart(esg)}<small class="muted">Garis putus-putus: batas minimal Good (45)</small></div>
    <div><div class="card"><h3>${bl(last.periode.slice(0, 7))}</h3><div class="val">${last.nilai}/100 <span class="tag ${last.kategori}">${last.kategori}</span></div>${prev ? `<p class="muted">Bulan lalu: ${prev.nilai} (${prev.kategori})</p>` : ''}${low ? '<p>Naik ke kategori Good dibutuhkan minimal 45.</p>' : ''}</div>
    <div class="card"><h3>Kategori nilai ESG</h3><p><span class="tag Poor">Poor 0-24</span> <span class="tag Partial">Partial 25-44</span> <span class="tag">Good 45-64</span> <span class="tag">Excellent 65-84</span> <span class="tag">Outstanding 85-100</span></p></div></div></div>
    ${low ? `<div class="card"><h3>Rekomendasi perbaikan</h3><p class="muted">Muncul karena nilai di bawah 45</p><div class="grid4">${REK.map(r => `<div class="card" style="background:#f5f5f5"><b>${r[0]}</b><p class="muted">${r[1]}</p></div>`).join('')}</div></div>` : ''}`;
  },

  poin: async () => {
    const [pt, esg, vc] = await Promise.all([api('/points'), api('/esg'), api('/vouchers')]), pm = Object.fromEntries(pt.history.map(h => [h.periode, h.poin])), last = esg.at(-1), _ = (VC = vc);
    return `<h1>Poin Reward ESG</h1><p class="muted">Poin diberikan setiap akhir bulan sesuai kategori nilai ESG. 1 poin = Rp1.000.</p><div id="msg"></div>
    <div class="grid3"><div class="card"><p class="muted">Saldo poin</p><div class="val">${pt.saldo}</div>setara ${rp(pt.saldo * 1000)}</div><div class="card"><p class="muted">Poin bulan terakhir</p><div class="val">${last ? pm[last.periode] ?? 0 : 0}</div>${last ? `Nilai ${last.nilai}${last.nilai < 45 ? ', di bawah Good' : ''}` : 'Belum ada nilai'}</div><div class="card"><p class="muted">Jika Outstanding 12 bulan</p><div class="val">1200</div>setara Rp1.200.000</div></div>
    <div class="two"><div class="card"><h3>Riwayat Poin</h3><table><tr><th>Bulan</th><th>Nilai</th><th>Kategori</th><th class="r">Poin</th></tr>${esg.map(e => `<tr><td>${bl(e.periode.slice(0, 7))}</td><td>${e.nilai}</td><td><span class="tag ${e.kategori}">${e.kategori}</span></td><td class="r">${pm[e.periode] ? '+' : ''}${pm[e.periode] ?? 0}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">Belum ada riwayat.</td></tr>'}</table></div>
    <div><form class="card" data-form="redeem"><h3>Tukar Poin</h3><p class="muted">Saldo berkurang otomatis setiap penukaran.</p><label>Jumlah poin</label><input type="number" name="poin" min="1" max="${pt.saldo}" value="${Math.min(100, pt.saldo) || ''}" required><br><br><button class="btn" name="tipe" value="voucher">Tukar voucher belanja</button> <button class="btn out" name="tipe" value="tunai">Cairkan uang (akhir tahun)</button></form>
    <div class="card"><h3>Aturan Poin</h3><table><tr><td>Good 45-64</td><td class="r"><b>50 poin</b></td></tr><tr><td>Excellent 65-84</td><td class="r"><b>75 poin</b></td></tr><tr><td>Outstanding 85-100</td><td class="r"><b>100 poin</b></td></tr><tr><td>Partial 25-44</td><td class="r"><b>0 poin</b></td></tr><tr><td>Poor 0-24</td><td class="r"><b>0 poin</b></td></tr></table></div></div></div>
    <div class="card"><h3>Voucher Saya</h3><table><tr><th>Voucher</th><th>Kode</th><th>Berlaku sampai</th><th class="r">Nilai</th><th></th></tr>${vc.map((v, i) => `<tr><td>${esc(v.merchant || 'Superindo')}</td><td><b>${esc(v.kode)}</b></td><td>${tgl(v.berlaku_sampai)}</td><td class="r">${rp(v.poin * 1000)}</td><td><button class="btn out sm" data-act="lihatv" data-i="${i}">Lihat</button></td></tr>`).join('') || '<tr><td colspan="5" class="muted">Belum ada voucher. Tukar poin untuk mendapatkan voucher belanja.</td></tr>'}</table></div>`;
  },

  edukasi: async () => {
    const art = await api('/articles'), vids = [['Tutorial penggunaan web', 'Pengenalan fitur untuk pengguna baru', ''], ['Panduan pencatatan laporan keuangan', 'Mencatat pemasukan dan pengeluaran usaha', 'MuthkNHjt_A'], ['Kewajiban perpajakan UMKM', 'Memahami pajak yang perlu dipenuhi', 'IYDND_TWXsg']];
    return `<h1>Pusat Edukasi dan Informasi UMKM</h1><p class="muted">Belajar menggunakan web, mencatat keuangan, memahami pajak, dan ikuti kabar terbaru.</p>
    <p><button class="btn ${etab === 'edukasi' ? '' : 'out'}" data-act="etab" data-t="edukasi">Edukasi</button> <button class="btn ${etab === 'info' ? '' : 'out'}" data-act="etab" data-t="info">Informasi</button></p>
    ${etab === 'edukasi' ? `<div class="ok card"><div><b>Selamat datang di ESG UMKM</b><br>Mulai dengan video tutorial penggunaan web.</div><button class="btn" data-act="video">Tonton tutorial</button></div><div class="grid3">${vids.map(v => `<div class="card"><div class="video" data-act="video" data-v="${v[2]}" style="cursor:pointer">▶</div><h3>${v[0]}</h3><p class="muted">${v[1]}</p></div>`).join('')}</div>`
      : `<div class="card"><h3>Informasi</h3><p class="muted">Berita dan peraturan yang diperbarui secara berkala</p>${art.map(a => `<div style="border-bottom:1px solid #ccc;padding:8px 0">${news([a])}${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">Baca</a>` : ''}</div>`).join('')}</div>`}`;
  },

  profil: async () => {
    const p = await api('/profile'), f = (l, n, v, x = '') => `<label>${l}</label><input name="${n}" value="${esc(v)}" placeholder="${l}" ${x}>`;
    const lain = p.nama_bank && !BANKS.includes(p.nama_bank);
    return `<h1>Profil</h1><p class="muted">Kelola data usaha dan akun Anda.</p><div id="msg"></div><div class="two" style="grid-template-columns:1fr 1.4fr"><div>
      <div class="card" style="text-align:center">${p.logo ? `<img class="avatar" src="${esc(p.logo)}" alt="Logo usaha">` : `<div class="avatar">${esc((p.nama_usaha || 'U').slice(0, 2).toUpperCase())}</div>`}<b>${esc(p.nama_usaha)}</b><br><br>
        <button class="btn out" data-act="foto">Ubah foto</button> ${p.logo ? '<button class="btn out sm" data-act="hapusfoto">Hapus</button>' : ''}<input type="file" id="logoFile" accept="image/png,image/jpeg,image/webp" hidden><p class="muted"><small>Format JPG, PNG, atau WebP. Gambar dipangkas persegi dan dikecilkan otomatis.</small></p></div>
      <form class="card" data-form="profil"><h3>Pencairan poin</h3><p class="muted">Data rekening untuk pencairan poin menjadi uang di akhir tahun.</p>
        <label>Nama bank</label><select name="nama_bank" required><option value="">Pilih bank</option>${BANKS.map(x => `<option ${x === p.nama_bank ? 'selected' : ''}>${x}</option>`).join('')}<option value="__lain" ${lain ? 'selected' : ''}>Bank lain…</option></select>
        <div id="bankLain" ${lain ? '' : 'hidden'}><label>Nama bank lain</label><input name="bank_lain" value="${lain ? esc(p.nama_bank) : ''}" placeholder="Tulis nama bank"></div>
        ${f('Nomor rekening', 'no_rekening', p.no_rekening, 'required inputmode="numeric" pattern="[0-9]{5,20}" title="Hanya angka, 5-20 digit"')}${f('Atas nama', 'atas_nama', p.atas_nama, 'required')}<br><br><button class="btn out">Simpan data rekening</button></form></div>
      <form class="card" data-form="profil"><h2>Data usaha</h2>${f('Nama usaha', 'nama_usaha', p.nama_usaha)}${f('Jenis usaha', 'jenis_usaha', p.jenis_usaha)}${f('Nomor telepon', 'telepon', p.telepon)}${f('Alamat usaha', 'alamat', p.alamat)}<br><br><button class="btn">Simpan perubahan</button></form></div>`;
  },
};

// ---- aksi ----
const note = (t, bad) => { const m = $('#msg'); if (m) m.innerHTML = `<div class="${bad ? 'alert' : 'ok'}" style="margin:8px 0">${esc(t)}</div>`; scrollTo(0, 0) };
const showVoucher = v => { const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div role="dialog" aria-label="Voucher belanja"><div class="vch"><small>VOUCHER BELANJA</small><h2>${esc(v.merchant || 'Superindo')}</h2><div class="val">${rp(v.poin * 1000)}</div><p class="muted">Ditukar dengan ${v.poin} poin</p><div class="kode">${esc(v.kode)}</div><p class="muted">Berlaku sampai ${tgl(v.berlaku_sampai)}</p></div><ul class="muted">${SYARAT_VOUCHER.map(s => `<li>${esc(s)}</li>`).join('')}</ul><button class="btn" data-act="salin" data-k="${esc(v.kode)}">Salin kode</button> <button class="btn out" data-act="tutup">Tutup</button></div>`;
};
const bukti = file => new Promise((ok, no) => {
  if (file.type === 'application/pdf') { if (file.size > 1e6) return no(new Error('PDF maksimal 1 MB')); const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(new Error('File tidak dapat dibaca')); return r.readAsDataURL(file) }
  if (!file.type.startsWith('image/')) return no(new Error('Bukti harus berupa foto atau PDF'));
  const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => { const k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .75)) };
  img.onerror = () => no(new Error('Gambar tidak dapat dibaca (gunakan JPG/PNG/WebP)')); img.src = u;
});
const ACT = {
  setor: a => {
    const masa = a.dataset.masa, j = +a.dataset.j, m = $('#modal'); m.hidden = false;
    m.innerHTML = `<div role="dialog" aria-label="Catat setoran pajak" style="width:min(420px,92vw)"><form data-form="setor" data-masa="${esc(masa)}" data-j="${j}">
      <h2>Catat setoran pajak</h2><p class="muted">PPh Final masa ${bl(masa)}. Isi hanya jika pajaknya sudah dibayar.</p><div class="val">${rp(j)}</div>
      <label>Tanggal bayar</label><input type="date" name="tanggal" value="${new Date().toLocaleDateString('sv-SE')}" required>
      <label>Dibayar dari</label><select name="akun"><option value="1102">Rekening bank usaha</option><option value="1101">Kas tunai</option></select>
      <div id="msgSetor"></div><br><button class="btn" style="width:100%">Sudah disetor</button><br><br><button type="button" class="btn out" style="width:100%" data-act="tutup">Batal</button></form></div>`;
  },
  nilaiu: a => { AU = a.dataset.id; AUN = a.dataset.n; render() }, kembali: () => { AU = null; render() },
  lihatb: async a => { try { const b = await api('/bukti?id=' + a.dataset.id);
    if (b.bukti_data.startsWith('data:application/pdf')) open(URL.createObjectURL(await (await fetch(b.bukti_data)).blob()));
    else { const m = $('#modal'); m.hidden = false; m.innerHTML = `<div><img src="${esc(b.bukti_data)}" alt="Bukti" style="max-width:100%"><br><br><button class="btn" data-act="tutup">Tutup</button></div>` } } catch (e) { note(e.message, 1) } },
  foto: () => $('#logoFile').click(),
  hapusfoto: async () => { try { await api('/profile', 'PUT', { logo: null }); render() } catch (e) { note(e.message, 1) } },
  lihatv: a => showVoucher(VC[+a.dataset.i]),
  salin: async a => { try { await navigator.clipboard.writeText(a.dataset.k); a.textContent = 'Kode tersalin ✓' } catch { a.textContent = a.dataset.k } },
  go: a => { page = a.dataset.p; render() }, logout, tab: a => { tab = a.dataset.t; render() }, etab: a => { etab = a.dataset.t; render() },
  print: () => print(),
  lupa: async () => {
    const email = $('[data-form="login"] input[name="email"]');
    if (!email.value || !email.checkValidity()) { email.focus(); return note('Isi email Anda di kolom Masuk, lalu klik "Lupa kata sandi?" lagi.', 1) }
    try { await api('/lupa', 'POST', { email: email.value, redirect: location.origin + '/' }); note('Jika email terdaftar, tautan reset sudah dikirim. Periksa kotak masuk dan folder spam.') } catch (e) { note(e.message, 1) }
  },
  batalSandi: () => { RTOK = null; page = 'auth'; render() },
  video: a => { const m = $('#modal'), url = a.dataset.v ? 'https://www.youtube.com/embed/' + a.dataset.v : VIDEO_TUTORIAL; m.hidden = false; m.innerHTML = `<div>${url ? `<iframe src="${esc(url)}" style="width:100%;height:340px;border:0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : '<div class="video">▶</div><p class="muted">Video belum tersedia.</p>'}<br><button class="btn" data-act="tutup">Tutup</button></div>` },
  tutup: () => { const m = $('#modal'); m.hidden = true; m.innerHTML = '' },
  del: async a => { await api('/transactions?id=' + a.dataset.id, 'DELETE'); render() },
  csv: async () => { await coa(); const rows = jurnal(await api('/transactions?bulan=' + bulan)), q = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
    const csv = '\ufeffTanggal,Kode Akun,Nama Akun,Keterangan,Debit,Kredit\n' + rows.map(r => [r.tg, r.a, an(r.a), r.k, r.db, r.kr].map(q).join(',')).join('\n');
    Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `jurnal-${bulan}.csv` }).click() },
};
document.addEventListener('click', e => { const a = e.target.closest('[data-act]'); if (a && a.tagName !== 'SELECT') { e.preventDefault(); ACT[a.dataset.act]?.(a) } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.act === 'bln') { bulan = bulan.slice(0, 4) + '-' + t.value; render() }
  else if (t.dataset.act === 'thn') { bulan = t.value + '-' + bulan.slice(5, 7); render() }
  else if (t.dataset.act === 'bulan') { bulan = t.value; render() }
  else if (t.name === 'tipe') $('#akunBox').innerHTML = akunBox(t.value, COA);
  else if (t.name === 'nama_bank') $('#bankLain').hidden = t.value !== '__lain';
  else if (t.id === 'logoFile' && t.files[0]) { try { await api('/profile', 'PUT', { logo: await resizeImg(t.files[0]) }); render() } catch (err) { note(err.message, 1) } }
});
document.addEventListener('submit', async e => {
  const f = e.target.dataset.form; if (!f) return; e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target)), tipe = e.submitter?.value;
  try {
    if (f === 'login' || f === 'register') {
      const r = await api('/' + f, 'POST', d), t = r.access_token || (f === 'register' && r.session?.access_token);
      if (!t) return note('Akun dibuat. Periksa email Anda untuk konfirmasi, lalu masuk.');
      tok = t; ADMIN = null; localStorage.setItem('tok', t); page = 'dashboard'; render();
    } else if (f === 'sandi') {
      if (d.password !== d.ulang) return note('Kedua kata sandi tidak sama.', 1);
      const r = await fetch('/api/sandi', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + RTOK }, body: JSON.stringify({ password: d.password }) });
      const x = await r.json().catch(() => null);
      if (!r.ok) return note(x?.msg || x?.message || x?.error_description || 'Gagal menyimpan kata sandi', 1);
      RTOK = null; tok = null; ADMIN = null; localStorage.removeItem('tok'); page = 'auth'; await render(); note('Kata sandi diperbarui. Silakan masuk.');
    } else if (f === 'setor') {
      const el = e.target, btn = e.submitter; btn.disabled = true;   // cegah tercatat dua kali
      try {
        await api('/transactions', 'POST', { tanggal: d.tanggal, tipe: 'pajak', akun_debit: '8101', akun_kredit: d.akun, keterangan: 'PPh Final UMKM masa ' + el.dataset.masa, jumlah: +el.dataset.j });
      } catch (err) { btn.disabled = false; $('#msgSetor').innerHTML = `<div class="alert">${esc(err.message)}</div>`; return }
      ACT.tutup(); await render(); note('Setoran dicatat.');
    } else if (f === 'trx') { await api('/transactions', 'POST', d); render() }
    else if (f === 'redeem') { const r = await api('/redeem', 'POST', { poin: d.poin, tipe }); await render(); if (tipe === 'voucher' && r?.[0]) showVoucher(r[0]); else note('Permintaan pencairan uang berhasil dicatat.') }
    else if (f === 'swa') {
      const x = { bulan, kode: e.target.dataset.k, swa: d.swa, keterangan: d.keterangan };
      if (d.berkas && d.berkas.size) { x.bukti_data = await bukti(d.berkas); x.bukti_nama = d.berkas.name }
      await api('/penilaian', 'POST', x); await render(); note('Penilaian terkirim, menunggu dinilai admin.');
    }
    else if (f === 'pajak') { await api('/pajak', 'PUT', d); await render(); note('Pengaturan pajak tersimpan.') }
    else if (f === 'nilai') { await api('/admin-nilai', 'POST', { id: e.target.dataset.id, nilai: d.nilai, catatan: d.catatan }); await render(); note('Nilai tersimpan.') }
    else if (f === 'profil') {
      if (d.nama_bank === '__lain') d.nama_bank = (d.bank_lain || '').trim();
      delete d.bank_lain;
      if ('nama_bank' in d && !d.nama_bank) return note('Isi nama bank terlebih dahulu.', 1);
      await api('/profile', 'PUT', d); note('Perubahan tersimpan.');
    }
  } catch (err) { note(err.message, 1) }
});
render();
