const $ = (s, e = document) => e.querySelector(s);
const rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const PAGES = [['dashboard', 'Dashboard'], ['transaksi', 'Transaksi'], ['jurnal', 'Jurnal Umum'], ['akun', 'Daftar Akun'], ['laporan', 'Laporan'], ['pajak', 'Pajak'], ['penilaian', 'Penilaian ESG'], ['grafik', 'Grafik ESG'], ['poin', 'Poin Reward'], ['edukasi', 'Edukasi'], ['profil', 'Profil']];
const REK = [['Plastik ramah lingkungan', 'Ganti kemasan plastik sekali pakai dengan bahan ramah lingkungan.'], ['Evaluasi upah pekerja', 'Tinjau kesesuaian upah pekerja dengan ketentuan yang berlaku.'], ['Perbaiki pencatatan keuangan', 'Catat pemasukan dan pengeluaran secara rutin dan terpisah dari kas pribadi.'], ['Hemat listrik', 'Kurangi pemakaian listrik tanpa mengganggu operasional usaha.']];
const VIDEO_TUTORIAL = ''; // isi URL video embed (mis. YouTube embed) bila sudah ada
const KAT = n => n >= 85 ? 'Outstanding' : n >= 65 ? 'Excellent' : n >= 45 ? 'Good' : n >= 25 ? 'Partial' : 'Poor';
const bl = ym => BLN[+ym.slice(5, 7) - 1] + ' ' + ym.slice(0, 4);

let AK = [], VC = [], ADMIN = null, AU = null, AUN = '';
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
const tglAkhir = ym => new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5), 0)).toISOString().slice(0, 10);
const akunOpt = jenis => AK.filter(a => a.transaksi === jenis).map(a => `<option value="${esc(a.kode)}">${esc(a.kode)} · ${esc(a.nama)}</option>`).join('');
const barisJM = () => `<div class="two" style="grid-template-columns:2fr 1fr 1fr;margin-bottom:8px"><select name="akun">${AK.map(a => `<option value="${esc(a.kode)}">${esc(a.kode)} · ${esc(a.nama)}</option>`).join('')}</select><input name="debit" type="number" min="0" step="any" placeholder="Debit"><input name="kredit" type="number" min="0" step="any" placeholder="Kredit"></div>`;
let RESET = null, HASHERR = '';
const PJ = { bentuk: 'badan', tahun: String(new Date().getFullYear()) };
const PAJAK = { badan: .22, diskon: .5, batas31E: 4.8e9, batas50M: 5e10, final: .005, batasFinal: 4.8e9, op500: 5e8 }; // tarif sesuai UU PPh & PP 20/2026; periksa ulang bila aturan berubah
let tok = localStorage.getItem('tok'), page = tok ? 'dashboard' : 'landing', bulan = new Date().toISOString().slice(0, 7), tab = 'laba', etab = 'edukasi';
const api = async (p, m = 'GET', b) => {
  const r = await fetch('/api' + p, { method: m, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: b ? JSON.stringify(b) : undefined });
  const d = await r.json().catch(() => null);
  if (!r.ok) { if (r.status === 401 && tok) logout(); throw new Error(d?.msg || d?.message || d?.error_description || 'Terjadi kesalahan') }
  return d;
};
const logout = () => { tok = null; ADMIN = null; localStorage.removeItem('tok'); page = 'landing'; render() };
const monthSel = () => `<select class="noprint" data-act="bulan" style="width:auto">${Array.from({ length: 12 }, (_, i) => { const d = new Date(); d.setMonth(d.getMonth() - i, 1); const v = d.toISOString().slice(0, 7); return `<option value="${v}" ${v === bulan ? 'selected' : ''}>${bl(v)}</option>` }).join('')}</select>`;

// ---- logika akuntansi sederhana ----
const akun = (t) => t.jenis === 'Pemasukan' ? (t.kategori === 'Penjualan' ? 'Pendapatan penjualan' : 'Pendapatan ' + t.kategori.toLowerCase()) : (['Perlengkapan'].includes(t.kategori) ? 'Perlengkapan' : 'Beban ' + t.kategori.toLowerCase());
const jurnal = trx => trx.flatMap(t => { const a = akun(t), j = t.jumlah, d = t.tanggal.slice(8).replace(/^0/, '') + ' ' + SHORT[+t.tanggal.slice(5, 7) - 1];
  return t.jenis === 'Pemasukan' ? [{ d, a: 'Kas', k: t.keterangan, db: j }, { a, kr: j, in: 1 }] : [{ d, a, k: t.keterangan, db: j }, { a: 'Kas', kr: j, in: 1 }] });
const hitung = trx => { const sm = f => trx.filter(f).reduce((x, t) => x + +t.jumlah, 0); const masuk = sm(t => t.jenis === 'Pemasukan'), keluar = sm(t => t.jenis === 'Pengeluaran');
  const beban = {}; trx.filter(t => t.jenis === 'Pengeluaran').forEach(t => beban[akun(t)] = (beban[akun(t)] || 0) + +t.jumlah); return { masuk, keluar, laba: masuk - keluar, beban } };

// ---- tampilan ----
async function render() {
  if (tok && ADMIN === null) { try { ADMIN = (await api('/me')).admin } catch { ADMIN = false } }
  if (tok && !AK.length) { try { AK = await api('/akun') } catch { } }
  $('#top').innerHTML = '<b class="logo">UMKMAJU</b>' + (tok && !RESET ? (ADMIN ? [...PAGES, ['admin', 'Admin']] : PAGES).map(([k, t]) => `<button class="nav ${k === page ? 'on' : ''}" data-act="go" data-p="${k}">${t}</button>`).join('') + '<span class="sp"></span><button class="btn out" data-act="logout">Keluar</button>'
    : '<span class="sp"></span><button class="btn out" data-act="go" data-p="auth">Masuk</button><button class="btn" data-act="go" data-p="auth">Daftar</button>');
  $('#app').innerHTML = '<p class="muted">Memuat…</p>';
  try { $('#app').innerHTML = await V[RESET ? 'reset' : tok ? page : (page === 'auth' ? 'auth' : 'landing')]() } catch (e) { $('#app').innerHTML = `<div class="alert">${esc(e.message)}</div>` }
}
const chart = esg => `<div class="bars">${esg.slice(-6).map(e => `<div class="bar"><b>${e.nilai}</b><i class="${e.nilai < 45 ? 'low' : ''}" style="height:${e.nilai * 1.6}px"></i><span>${SHORT[+e.periode.slice(5, 7) - 1]}</span></div>`).join('')}</div>`;
const news = a => a.map(x => `<p><span class="tag">${esc(x.jenis)}</span><br><b>${esc(x.judul)}</b><br><small class="muted">${esc(x.tanggal)} · ${esc(x.ringkasan)}</small></p>`).join('');
const fitur = [['Input transaksi dan laporan otomatis', 'Catat transaksi sebulan, jurnal umum dan laporan keuangan dibuat otomatis.'], ['Grafik ESG bulanan', 'Pantau nilai ESG tiap akhir bulan dan bandingkan dengan bulan sebelumnya.'], ['Poin reward ESG', 'Nilai ESG yang baik menghasilkan poin untuk voucher belanja atau uang tunai.'], ['Pusat edukasi dan informasi', 'Video tutorial, panduan pembukuan dan pajak, serta berita UMKM terbaru.']];

const V = {
  landing: async () => `<section class="hero"><div><h1>Catat keuangan usaha, pantau ESG, dapatkan poin reward</h1><p class="muted">Web untuk UMKM yang membuat laporan keuangan dari transaksi Anda dan mengubah nilai ESG yang baik menjadi manfaat ekonomi</p><button class="btn" data-act="go" data-p="auth">Daftar</button> <button class="btn out" data-act="go" data-p="auth">Masuk</button></div>
    <div class="card"><p class="muted">Contoh tampilan, nilai ESG akhir bulan</p><h2 class="big">62<small>/100</small> <span class="tag">Good</span></h2><p>Poin bulan ini: <b>50 poin</b> (Rp50.000)</p></div></section>
    <h2>Fitur utama</h2><div class="grid4">${fitur.map(f => `<div class="card"><h3>${f[0]}</h3><p class="muted">${f[1]}</p></div>`).join('')}</div>`,
  reset: async () => `<div class="auth"><h1 style="text-align:center">Atur kata sandi baru</h1><div id="msg"></div><form class="card" data-form="reset" style="max-width:460px;margin:0 auto"><label>Kata sandi baru</label><input type="password" name="password" minlength="8" placeholder="Minimal 8 karakter" required><label>Ulangi kata sandi baru</label><input type="password" name="ulang" minlength="8" required><br><br><button class="btn" style="width:100%">Simpan kata sandi</button><p style="text-align:center"><a href="#" data-act="go" data-p="auth">Batal</a></p></form></div>`,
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
    const trx = await api('/transactions?bulan=' + bulan), h = hitung(trx), today = new Date().toISOString().slice(0, 10);
    return `<div style="display:flex;justify-content:space-between;align-items:center"><div><h1>Input Transaksi Manual</h1><p class="muted">Catat transaksi selama satu bulan. Jurnal umum dan laporan keuangan dibuat otomatis.</p></div>${monthSel()}</div><div id="msg"></div>
    <div class="two" style="grid-template-columns:1fr 2fr"><form class="card" data-form="trx"><h3>Tambah Transaksi</h3><label>Tanggal</label><input type="date" name="tanggal" value="${bulan === today.slice(0, 7) ? today : bulan + '-01'}" required>
      <label>Jenis</label><select name="jenis"><option>Pemasukan</option><option>Pengeluaran</option></select><label>Akun</label><select name="akun_kode" id="akunTrx" required>${akunOpt('Pemasukan')}</select>
      <label>Keterangan</label><input name="keterangan" placeholder="Penjualan tunai"><label>Jumlah (Rp)</label><input type="number" name="jumlah" min="1" required><br><br><button class="btn" style="width:100%">Simpan Transaksi</button></form>
      <div class="card"><h3>Daftar transaksi ${BLN[+bulan.slice(5) - 1]}</h3><table><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jenis</th><th class="r">Jumlah</th><th></th></tr>
      ${trx.map(t => `<tr><td>${+t.tanggal.slice(8)} ${SHORT[+t.tanggal.slice(5, 7) - 1]}</td><td>${esc(t.keterangan)}</td><td>${esc(t.kategori)}</td><td><span class="tag ${t.jenis === 'Pengeluaran' ? 'out' : ''}">${t.jenis}</span></td><td class="r"><b>${rp(t.jumlah)}</b></td><td><button class="btn out sm" data-act="del" data-id="${t.id}" aria-label="Hapus">×</button></td></tr>`).join('') || '<tr><td colspan="6" class="muted">Belum ada transaksi bulan ini.</td></tr>'}</table></div></div>
    <div class="grid3"><div class="card"><p class="muted">Total pemasukan</p><div class="val">${rp(h.masuk)}</div></div><div class="card"><p class="muted">Total pengeluaran</p><div class="val">${rp(h.keluar)}</div></div><div class="card"><p class="muted">Selisih bulan ini</p><div class="val">${rp(h.laba)}</div></div></div>
    <div class="ok"><div><b>Semua transaksi bulan ini sudah dicatat?</b><br>Jurnal umum dan laporan keuangan ${BLN[+bulan.slice(5) - 1]} akan dibuat dari ${trx.length} transaksi di atas.</div><button class="btn" data-act="go" data-p="jurnal">Buat jurnal</button></div>`;
  },

  jurnal: async () => {
    const L = await api('/jurnal-umum?bulan=' + bulan), M = new Map();
    L.forEach(r => { if (!M.has(r.nomor)) M.set(r.nomor, { ...r, baris: [] }); M.get(r.nomor).baris.push(r) });
    const td = L.reduce((x, r) => x + +r.debit, 0), tk = L.reduce((x, r) => x + +r.kredit, 0), sh = d => +d.slice(8) + ' ' + SHORT[+d.slice(5, 7) - 1];
    return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Jurnal Umum</h1><p class="muted">${bl(bulan)}. Jurnal transaksi dibuat otomatis; gunakan jurnal manual untuk modal, utang, penyusutan, dan penyesuaian.</p></div><div class="noprint">${monthSel()} <button class="btn out" data-act="csv">Unduh Excel</button> <button class="btn out" data-act="print">Unduh PDF</button></div></div><div id="msg"></div>
    <div class="card"><table><tr><th>Tanggal</th><th>Nomor</th><th>Akun</th><th>Keterangan</th><th class="r">Debit</th><th class="r">Kredit</th><th class="noprint"></th></tr>
    ${[...M.values()].map(j => j.baris.map((r, i) => `<tr><td>${i ? '' : sh(r.tgl)}</td><td>${i ? '' : esc(r.nomor)}</td><td class="${+r.kredit > 0 ? 'ind' : ''}">${esc(r.kode)} · ${esc(r.nama)}</td><td>${i ? '' : esc(r.ket)}</td><td class="r">${+r.debit ? rp(+r.debit) : ''}</td><td class="r">${+r.kredit ? rp(+r.kredit) : ''}</td><td class="noprint">${!i && j.sumber === 'manual' ? `<button class="btn out sm" data-act="hapusjm" data-id="${j.ref}">Hapus</button>` : ''}</td></tr>`).join('')).join('') || '<tr><td colspan="7" class="muted">Belum ada jurnal bulan ini.</td></tr>'}
    <tr><td colspan="4"><b>Total</b></td><td class="r"><b>${rp(td)}</b></td><td class="r"><b>${rp(tk)}</b></td><td>${Math.abs(td - tk) < .005 ? '✓ seimbang' : '⚠ tidak seimbang'}</td></tr></table></div>
    <div class="ok noprint"><div><b>Jurnal manual</b><br>Catat modal awal, pinjaman, penyusutan, atau penyesuaian. Total debit harus sama dengan total kredit.</div><button class="btn" data-act="jmtoggle">Tambah jurnal manual</button></div>
    <div id="jm" class="card noprint" hidden><form data-form="jm"><div class="two"><div><label>Tanggal</label><input type="date" name="tanggal" value="${bulan}-01" required></div><div><label>Keterangan</label><input name="keterangan" placeholder="Contoh: Modal awal pemilik" required></div></div>
    <label>Baris jurnal (akun, debit, kredit)</label><div id="barisJM">${barisJM()}${barisJM()}</div><br><button type="button" class="btn out sm" data-act="tambahbaris">+ Tambah baris</button><br><br><button class="btn">Simpan jurnal</button>
    <p class="muted"><small>Modal awal: debit Kas, kredit Modal pemilik. Pinjaman bank: debit Kas, kredit Utang bank. Penyusutan: debit Beban penyusutan, kredit Akumulasi penyusutan.</small></p></form></div>`;
  },

  akun: async () => {
    const ak = await api('/akun'), kel = [...new Set(ak.map(a => a.kelompok))];
    return `<h1>Daftar Akun</h1><p class="muted">Bagan akun sederhana untuk UMKM, mengikuti struktur laporan SAK EMKM. Dipakai di menu Transaksi dan Jurnal Umum.</p>${kel.map(k => `<div class="card"><h3>${esc(k)}</h3><table><tr><th>Kode</th><th>Nama akun</th><th>Saldo normal</th><th>Dipakai di</th></tr>${ak.filter(a => a.kelompok === k).map(a => `<tr><td>${esc(a.kode)}</td><td>${esc(a.nama)}</td><td>${a.saldo_normal === 'D' ? 'Debit' : 'Kredit'}</td><td>${a.transaksi ? 'Transaksi ' + a.transaksi.toLowerCase() + ' dan jurnal manual' : 'Jurnal manual'}</td></tr>`).join('')}</table></div>`).join('')}`;
  },

  laporan: async () => {
    const dari = bulan + '-01', sampai = tglAkhir(bulan);
    const [mb, mk, ak, pf] = await Promise.all([api(`/mutasi?dari=${dari}&sampai=${sampai}`), api(`/mutasi?dari=1900-01-01&sampai=${sampai}`), api('/akun'), api('/profile')]);
    const net = (m, a, s) => { const r = m.find(x => x.kode === a.kode), d = r ? +r.debit : 0, k = r ? +r.kredit : 0; return s === 'D' ? d - k : k - d };
    const R = (m, kel, s) => ak.filter(a => a.kelompok === kel).map(a => [a.nama, net(m, a, s)]).filter(x => Math.abs(x[1]) > .004);
    const S = r => r.reduce((x, y) => x + y[1], 0), N = v => v < 0 ? '(' + rp(-v) + ')' : rp(v);
    const tr = (a, v, b) => `<tr><td>${b ? '<b>' + esc(a) + '</b>' : esc(a)}</td><td class="r">${b ? '<b>' + N(v) + '</b>' : N(v)}</td></tr>`, hd = a => `<tr><td colspan="2"><b>${a}</b></td></tr>`, ls = r => r.map(x => tr(x[0], x[1])).join('');
    const pend = R(mb, 'Pendapatan', 'K'), beb = R(mb, 'Beban', 'D'), laba = S(pend) - S(beb);
    const lc = R(mk, 'Aset Lancar', 'D'), at = R(mk, 'Aset Tetap', 'D'), lp = R(mk, 'Liabilitas Jangka Pendek', 'K'), lj = R(mk, 'Liabilitas Jangka Panjang', 'K'), eq = R(mk, 'Ekuitas', 'K');
    const lk = S(R(mk, 'Pendapatan', 'K')) - S(R(mk, 'Beban', 'D')), aset = S(lc) + S(at), liab = S(lp) + S(lj), ekt = S(eq) + lk;
    const kas = ak.filter(a => ['1-100', '1-110'].includes(a.kode)), masuk = kas.reduce((x, a) => x + (+(mb.find(m => m.kode === a.kode)?.debit || 0)), 0), keluar = kas.reduce((x, a) => x + (+(mb.find(m => m.kode === a.kode)?.kredit || 0)), 0), akhir = kas.reduce((x, a) => x + net(mk, a, 'D'), 0);
    const T = {
      laba: `<h3>Laporan laba rugi</h3><p class="muted">Periode ${bl(bulan)}</p><table>${hd('Pendapatan')}${ls(pend)}${tr('Total pendapatan', S(pend), 1)}${hd('Beban')}${ls(beb)}${tr('Total beban', S(beb), 1)}${tr('Laba (rugi) bersih', laba, 1)}</table>`,
      posisi: `<h3>Laporan posisi keuangan</h3><p class="muted">Per ${tgl(sampai)}</p><table>${hd('ASET')}${hd('Aset lancar')}${ls(lc)}${tr('Total aset lancar', S(lc), 1)}${hd('Aset tetap')}${ls(at)}${tr('Total aset tetap (neto)', S(at), 1)}${tr('TOTAL ASET', aset, 1)}${hd('LIABILITAS')}${hd('Liabilitas jangka pendek')}${ls(lp)}${hd('Liabilitas jangka panjang')}${ls(lj)}${tr('Total liabilitas', liab, 1)}${hd('EKUITAS')}${ls(eq)}${tr('Laba (rugi) berjalan dan ditahan', lk)}${tr('Total ekuitas', ekt, 1)}${tr('TOTAL LIABILITAS DAN EKUITAS', liab + ekt, 1)}</table><p class="muted">${Math.abs(aset - liab - ekt) < .005 ? '✓ Aset sama dengan liabilitas ditambah ekuitas.' : '⚠ Neraca tidak seimbang, periksa jurnal.'}</p>`,
      calk: `<h3>Catatan atas laporan keuangan</h3><ol><li><b>Informasi umum.</b> ${esc(pf.nama_usaha || '-')}${pf.jenis_usaha ? ', bergerak di bidang ' + esc(pf.jenis_usaha) : ''}${pf.alamat ? ', beralamat di ' + esc(pf.alamat) : ''}.</li><li><b>Pernyataan kepatuhan.</b> Laporan keuangan ini disusun dengan mengacu pada SAK EMKM, terdiri dari laporan posisi keuangan, laporan laba rugi, dan catatan atas laporan keuangan.</li><li><b>Dasar penyusunan.</b> Laporan disajikan dalam Rupiah dengan dasar biaya historis, disusun dari transaksi dan jurnal manual yang dicatat dalam sistem.</li><li><b>Kebijakan akuntansi.</b> Pendapatan diakui saat penjualan dicatat; beban diakui saat terjadi; aset tetap dicatat sebesar harga perolehan dan penyusutannya dicatat melalui jurnal manual.</li><li><b>Rincian akun per ${tgl(sampai)}.</b> Kas dan bank ${N(akhir)}; aset tetap (neto) ${N(S(at))}; total liabilitas ${N(liab)}; total ekuitas ${N(ekt)}.</li></ol>`,
      kas: `<h3>Arus kas (informasi tambahan)</h3><p class="muted">Tidak wajib menurut SAK EMKM. Dihitung dari mutasi akun Kas dan Bank.</p><table>${tr('Saldo awal kas dan bank', akhir - (masuk - keluar))}${tr('Kas masuk', masuk)}${tr('Kas keluar', -keluar)}${tr('Kenaikan (penurunan) kas bersih', masuk - keluar, 1)}${tr('Saldo akhir kas dan bank', akhir, 1)}</table>`,
    };
    return `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><h1>Laporan Keuangan</h1><p class="muted">Periode ${bl(bulan)}, dihasilkan dari jurnal umum dan mengacu pada SAK EMKM.</p></div><div class="noprint">${monthSel()} <button class="btn out" data-act="print">Unduh PDF</button></div></div><div id="msg"></div>
    <p class="noprint">${[['laba', 'Laba Rugi'], ['posisi', 'Posisi Keuangan'], ['calk', 'Catatan (CaLK)'], ['kas', 'Arus Kas']].map(([k, t]) => `<button class="btn ${tab === k ? '' : 'out'}" data-act="tab" data-t="${k}">${t}</button>`).join(' ')}</p>
    <div class="card">${T[tab] || T.laba}</div><div class="grid3"><div class="card"><p class="muted">Pendapatan bulan ini</p><div class="val">${rp(S(pend))}</div></div><div class="card"><p class="muted">Beban bulan ini</p><div class="val">${rp(S(beb))}</div></div><div class="card"><p class="muted">Laba (rugi) bersih</p><div class="val">${N(laba)}</div></div></div>`;
  },

  pajak: async () => {
    const th = +PJ.tahun, P = PAJAK, data = await api('/ringkasan-tahun?tahun=' + th), mm = Object.fromEntries(data.map(r => [r.bulan, r]));
    const per = x => (x * 100).toFixed(2).replace('.', ',') + '%', opt = (v, t) => `<option value="${v}" ${PJ.bentuk === v ? 'selected' : ''}>${t}</option>`;
    const tarifBadan = () => P.badan * (1 - P.diskon);
    const badan = PJ.bentuk === 'badan', td = x => `<td class="r">${rp(x)}</td>`;
    let co = 0, cl = 0, prev = 0, body = '', total = 0;
    for (let b = 1; b <= 12; b++) {
      const r = mm[b] || { masuk: 0, keluar: 0 }, o = +r.masuk, k = +r.keluar; co += o; cl += o - k;
      if (badan) { total = Math.round(Math.floor(Math.max(cl, 0) / 1000) * 1000 * tarifBadan(co)); body += `<tr><td>${BLN[b - 1]}</td>${td(o)}${td(k)}${td(o - k)}${td(cl)}<td class="r"><b>${rp(total)}</b></td></tr>` }
      else { const dpp = Math.max(co - (PJ.bentuk === 'op' ? P.op500 : 0), 0), pk = Math.round(dpp * P.final); body += `<tr><td>${BLN[b - 1]}</td>${td(o)}${td(co)}${td(dpp)}<td class="r"><b>${rp(pk - prev)}</b></td></tr>`; prev = pk; total = pk }
    }
    const luar = co > P.batasFinal;
    const yr = [new Date().getFullYear(), new Date().getFullYear() - 1, new Date().getFullYear() - 2];
    return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><h1>Perhitungan Pajak UMKM</h1><p class="muted">Estimasi pajak dari data transaksi Anda tahun ${th}. Khusus UMKM kecil dengan omzet sampai Rp4,8 miliar setahun.</p></div>
      <div class="noprint"><select data-act="pjset" name="tahun" style="width:auto">${yr.map(y => `<option ${y === th ? 'selected' : ''}>${y}</option>`).join('')}</select> <button class="btn out" data-act="print">Unduh PDF</button></div></div>
    <div class="card noprint"><label>Bentuk usaha / wajib pajak</label><select data-act="pjset" name="bentuk">${opt('badan', 'PT, CV, atau Firma (PPh Badan atas laba)')}${opt('op', 'Orang pribadi (PPh final 0,5% dari omzet)')}${opt('ptp', 'PT Perorangan atau koperasi (PPh final 0,5% dari omzet)')}</select></div>
    <div class="grid4"><div class="card"><p class="muted">Peredaran bruto (omzet)</p><div class="val">${rp(co)}</div></div><div class="card"><p class="muted">Laba (pemasukan − pengeluaran)</p><div class="val">${rp(cl)}</div></div><div class="card"><p class="muted">Tarif ${badan ? 'efektif' : 'final'}</p><div class="val">${luar ? '-' : per(badan ? tarifBadan() : P.final)}</div></div><div class="card"><p class="muted">Estimasi pajak setahun</p><div class="val">${luar ? '-' : rp(total)}</div></div></div>
    ${luar ? '<div class="alert">Omzet tahun ini melebihi Rp4,8 miliar. Halaman ini khusus UMKM kecil (omzet sampai Rp4,8 miliar setahun), jadi pajak tidak dihitung. Gunakan perhitungan resmi atau konsultan pajak.</div>' : ''}
    ${luar ? '' : `<div class="card"><table><tr>${badan ? '<th>Bulan</th><th class="r">Omzet</th><th class="r">Beban</th><th class="r">Laba</th><th class="r">Laba kumulatif</th><th class="r">PPh Badan kumulatif</th>' : '<th>Bulan</th><th class="r">Omzet</th><th class="r">Omzet kumulatif</th><th class="r">Omzet kena pajak (kumulatif)</th><th class="r">PPh final bulan ini</th>'}</tr>${body}</table></div>`}
    <div class="card"><h3>Dasar perhitungan</h3><ul class="muted">${badan ? `<li>PPh Badan = penghasilan kena pajak × tarif. Laba dari laporan keuangan dipakai sebagai penghasilan kena pajak (koreksi fiskal diabaikan), dibulatkan ke bawah ribuan.</li><li>Tarif umum 22%. Badan dengan omzet sampai Rp4,8 miliar mendapat potongan 50% (Pasal 31E), sehingga tarif efektifnya 11% atas seluruh laba.</li>`
      : `<li>PPh final = 0,5% × omzet kena pajak. Dihitung dari omzet, bukan dari laba, dan hanya untuk omzet sampai Rp4,8 miliar setahun.</li>${PJ.bentuk === 'op' ? '<li>Omzet orang pribadi sampai Rp500 juta setahun tidak dikenai pajak, jadi pajak baru muncul setelah omzet kumulatif melewatinya.</li>' : '<li>PT Perorangan dan koperasi tidak mendapat pembebasan Rp500 juta, jadi seluruh omzet dikenai 0,5%.</li>'}`}
      <li>PT biasa, CV, dan Firma tidak lagi memakai PPh final 0,5% sejak PP 20/2026 (22 April 2026), kecuali yang masih dalam masa transisi.</li></ul>
      <p class="muted"><small>Hanya estimasi. Pajak sebenarnya dihitung setahun penuh lewat SPT Tahunan, dan aturan bisa berubah. Konsultasikan dengan konsultan pajak untuk keperluan resmi.</small></p></div>`;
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
    <div class="card"><h3>Aturan Poin</h3><table><tr><td>Good 45-64</td><td class="r"><b>50 poin</b></td></tr><tr><td>Excellent 65-84</td><td class="r"><b>75 poin</b></td></tr><tr><td>Outstanding 85-100</td><td class="r"><b>100 poin</b></td></tr><tr><td>Partial 0-44</td><td class="r"><b>0 poin</b></td></tr></table></div></div></div>
    <div class="card"><h3>Voucher Saya</h3><table><tr><th>Voucher</th><th>Kode</th><th>Berlaku sampai</th><th class="r">Nilai</th><th></th></tr>${vc.map((v, i) => `<tr><td>${esc(v.merchant || 'Superindo')}</td><td><b>${esc(v.kode)}</b></td><td>${tgl(v.berlaku_sampai)}</td><td class="r">${rp(v.poin * 1000)}</td><td><button class="btn out sm" data-act="lihatv" data-i="${i}">Lihat</button></td></tr>`).join('') || '<tr><td colspan="5" class="muted">Belum ada voucher. Tukar poin untuk mendapatkan voucher belanja.</td></tr>'}</table></div>`;
  },

  edukasi: async () => {
    const art = await api('/articles'), vids = [['Tutorial penggunaan web', 'Pengenalan fitur untuk pengguna baru'], ['Panduan pencatatan laporan keuangan', 'Mencatat pemasukan dan pengeluaran usaha'], ['Kewajiban perpajakan UMKM', 'Memahami pajak yang perlu dipenuhi']];
    return `<h1>Pusat Edukasi dan Informasi UMKM</h1><p class="muted">Belajar menggunakan web, mencatat keuangan, memahami pajak, dan ikuti kabar terbaru.</p>
    <p><button class="btn ${etab === 'edukasi' ? '' : 'out'}" data-act="etab" data-t="edukasi">Edukasi</button> <button class="btn ${etab === 'info' ? '' : 'out'}" data-act="etab" data-t="info">Informasi</button></p>
    ${etab === 'edukasi' ? `<div class="ok card"><div><b>Selamat datang di ESG UMKM</b><br>Mulai dengan video tutorial penggunaan web.</div><button class="btn" data-act="video">Tonton tutorial</button></div><div class="grid3">${vids.map(v => `<div class="card"><div class="video" data-act="video" style="cursor:pointer">▶</div><h3>${v[0]}</h3><p class="muted">${v[1]}</p></div>`).join('')}</div>`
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
        ${f('Nomor rekening', 'no_rekening', p.no_rekening, 'required inputmode="numeric" pattern="[0-9]{5,20}" title="Hanya angka, 5-20 digit"')}${f('Atas nama', 'atas_nama', p.atas_nama, 'required')}<br><button class="btn out">Simpan data rekening</button></form></div>
      <form class="card" data-form="profil"><h2>Data usaha</h2>${f('Nama usaha', 'nama_usaha', p.nama_usaha)}${f('Jenis usaha', 'jenis_usaha', p.jenis_usaha)}${f('Nomor telepon', 'telepon', p.telepon)}${f('Alamat usaha', 'alamat', p.alamat)}<br><button class="btn">Simpan perubahan</button></form></div>`;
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
  nilaiu: a => { AU = a.dataset.id; AUN = a.dataset.n; render() }, kembali: () => { AU = null; render() },
  lihatb: async a => { try { const b = await api('/bukti?id=' + a.dataset.id);
    if (b.bukti_data.startsWith('data:application/pdf')) open(URL.createObjectURL(await (await fetch(b.bukti_data)).blob()));
    else { const m = $('#modal'); m.hidden = false; m.innerHTML = `<div><img src="${esc(b.bukti_data)}" alt="Bukti" style="max-width:100%"><br><br><button class="btn" data-act="tutup">Tutup</button></div>` } } catch (e) { note(e.message, 1) } },
  foto: () => $('#logoFile').click(),
  hapusfoto: async () => { try { await api('/profile', 'PUT', { logo: null }); render() } catch (e) { note(e.message, 1) } },
  lihatv: a => showVoucher(VC[+a.dataset.i]),
  salin: async a => { try { await navigator.clipboard.writeText(a.dataset.k); a.textContent = 'Kode tersalin ✓' } catch { a.textContent = a.dataset.k } },
  go: a => { RESET = null; page = a.dataset.p; render() }, logout, tab: a => { tab = a.dataset.t; render() }, etab: a => { etab = a.dataset.t; render() },
  print: () => print(), lupa: () => { const m = $('#modal'); m.hidden = false; m.innerHTML = `<div role="dialog" aria-label="Lupa kata sandi"><h2>Lupa kata sandi</h2><p class="muted">Masukkan email akun Anda. Kami kirim tautan untuk membuat kata sandi baru.</p><form data-form="lupa"><label>Email</label><input type="email" name="email" placeholder="nama@email.com" required><br><br><button class="btn">Kirim tautan</button> <button type="button" class="btn out" data-act="tutup">Batal</button></form></div>` },
  video: () => { const m = $('#modal'); m.hidden = false; m.innerHTML = `<div>${VIDEO_TUTORIAL ? `<iframe src="${esc(VIDEO_TUTORIAL)}" style="width:100%;height:340px;border:0" allowfullscreen></iframe>` : '<div class="video">▶</div><p class="muted">Video tutorial belum diisi. Isi VIDEO_TUTORIAL di js/app.js.</p>'}<br><button class="btn" data-act="tutup">Tutup</button></div>` },
  tutup: () => { $('#modal').hidden = true },
  del: async a => { await api('/transactions?id=' + a.dataset.id, 'DELETE'); render() },
  csv: async () => { const L = await api('/jurnal-umum?bulan=' + bulan), q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = '\ufeffTanggal,Nomor,Akun,Keterangan,Debit,Kredit\n' + L.map(r => [r.tgl, r.nomor, r.kode + ' ' + r.nama, r.ket, r.debit, r.kredit].map(q).join(',')).join('\n');
    Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `jurnal-${bulan}.csv` }).click() },
  jmtoggle: () => { const x = $('#jm'); x.hidden = !x.hidden },
  tambahbaris: () => $('#barisJM').insertAdjacentHTML('beforeend', barisJM()),
  hapusjm: async a => { if (!confirm('Hapus jurnal manual ini?')) return; try { await api('/jurnal?id=' + a.dataset.id, 'DELETE'); render() } catch (e) { note(e.message, 1) } },
};
document.addEventListener('click', e => { const a = e.target.closest('[data-act]'); if (a && !['SELECT', 'INPUT'].includes(a.tagName)) { e.preventDefault(); ACT[a.dataset.act]?.(a) } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.act === 'bulan') { bulan = t.value; render() }
  else if (t.dataset.act === 'pjset') { PJ[t.name] = t.value; render() }
  else if (t.name === 'jenis') $('#akunTrx').innerHTML = akunOpt(t.value);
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
    } else if (f === 'trx') { const a = AK.find(x => x.kode === d.akun_kode); await api('/transactions', 'POST', { ...d, kategori: a ? a.nama : d.akun_kode }); render() }
    else if (f === 'redeem') { const r = await api('/redeem', 'POST', { poin: d.poin, tipe }); await render(); if (tipe === 'voucher' && r?.[0]) showVoucher(r[0]); else note('Permintaan pencairan uang berhasil dicatat.') }
    else if (f === 'jm') {
      const fd = new FormData(e.target), ak = fd.getAll('akun'), db = fd.getAll('debit'), kr = fd.getAll('kredit');
      const baris = ak.map((a, i) => ({ akun_kode: a, debit: +db[i] || 0, kredit: +kr[i] || 0 })).filter(b => b.debit || b.kredit);
      const sd = baris.reduce((x, b) => x + b.debit, 0), sk = baris.reduce((x, b) => x + b.kredit, 0);
      if (baris.length < 2 || baris.some(b => b.debit && b.kredit)) return note('Isi minimal dua baris, dan tiap baris hanya debit atau kredit.', 1);
      if (Math.abs(sd - sk) > .004) return note(`Jurnal tidak seimbang: debit ${rp(sd)}, kredit ${rp(sk)}.`, 1);
      await api('/jurnal', 'POST', { tanggal: d.tanggal, keterangan: d.keterangan, baris }); await render(); note('Jurnal manual tersimpan.');
    }
    else if (f === 'lupa') { await api('/lupa', 'POST', { email: d.email, redirect: location.origin }); $('#modal').hidden = true; note('Jika email terdaftar, tautan untuk membuat kata sandi baru sudah dikirim. Periksa kotak masuk atau folder spam.') }
    else if (f === 'reset') {
      if (d.password !== d.ulang) return note('Kata sandi dan pengulangannya tidak sama.', 1);
      await api('/reset-sandi', 'POST', { token: RESET, password: d.password });
      RESET = null; tok = null; ADMIN = null; localStorage.removeItem('tok'); page = 'auth'; await render(); note('Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.');
    }
    else if (f === 'swa') {
      const x = { bulan, kode: e.target.dataset.k, swa: d.swa, keterangan: d.keterangan };
      if (d.berkas && d.berkas.size) { x.bukti_data = await bukti(d.berkas); x.bukti_nama = d.berkas.name }
      await api('/penilaian', 'POST', x); await render(); note('Penilaian terkirim, menunggu dinilai admin.');
    }
    else if (f === 'nilai') { await api('/admin-nilai', 'POST', { id: e.target.dataset.id, nilai: d.nilai, catatan: d.catatan }); await render(); note('Nilai tersimpan.') }
    else if (f === 'profil') {
      if (d.nama_bank === '__lain') d.nama_bank = (d.bank_lain || '').trim();
      delete d.bank_lain;
      if ('nama_bank' in d && !d.nama_bank) return note('Isi nama bank terlebih dahulu.', 1);
      await api('/profile', 'PUT', d); note('Perubahan tersimpan.');
    }
  } catch (err) { note(err.message, 1) }
});
{ const H = new URLSearchParams(location.hash.slice(1));
  if (H.get('type') === 'recovery' && H.get('access_token')) { RESET = H.get('access_token'); history.replaceState(null, '', location.pathname) }
  else if (H.get('error_description')) { HASHERR = 'Tautan tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru lewat "Lupa kata sandi".'; page = 'auth'; history.replaceState(null, '', location.pathname) } }
render().then(() => HASHERR && note(HASHERR, 1));
