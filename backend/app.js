// Jalankan: node backend/app.js  (Node 18+, tanpa package.json / dependensi)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { hitungPajak, BENTUK } = require('./pajak.js');
const SUPABASE_URL = 'https://xzchokdicbqkztgxvpnl.supabase.co';      // contoh: https://xxxx.supabase.co
const SUPABASE_KEY = 'sb_publishable_iOhuMrcCoO2VeV8hoUVIow_tZ4zchf9';  // publishable (anon) key
const PORT = process.env.PORT || 3000, FE = path.join(__dirname, '..', 'frontend');
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

const sb = async (p, { method = 'GET', token, body, prefer } = {}) => {
  const r = await fetch(SUPABASE_URL + p, { method, body: body && JSON.stringify(body), headers: {
    apikey: SUPABASE_KEY, Authorization: 'Bearer ' + (token || SUPABASE_KEY),
    'Content-Type': 'application/json', ...(prefer && { Prefer: prefer }) } });
  const t = await r.text(); let data; try { data = t ? JSON.parse(t) : null } catch { data = { message: t } }
  return { status: r.status, data };
};
const kodeVoucher = () => 'SI-' + crypto.randomBytes(4).toString('hex').toUpperCase() + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
const uidOf = t => { try { const s = JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString()).sub; return /^[0-9a-f-]{36}$/.test(s) ? s : null } catch { return null } };
const rpc = (n, body, t) => sb('/rest/v1/rpc/' + n, { method: 'POST', token: t, body });
const done = r => r.status < 300 ? { status: 200, data: { ok: true } } : r;
const bad = m => ({ status: 400, data: { message: m } });
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
const okBulan = m => /^\d{4}-(0[1-9]|1[0-2])$/.test(m || '');
const nx = m => { const [y, mo] = m.split('-').map(Number); return mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, '0')}` };
const sum = a => (a || []).reduce((x, y) => x + y.poin, 0);
const poinData = async t => {
  const [h, r] = await Promise.all([sb('/rest/v1/point_history?select=*&order=periode', { token: t }), sb('/rest/v1/redemptions?select=poin', { token: t })]);
  return { history: h.data || [], saldo: sum(h.data) - sum(r.data) };
};

let AK = null, akT = 0;   // cache daftar akun (kode -> boleh diposting)
const akunMap = async () => {
  if (!AK || Date.now() - akT > 6e5) { const r = await sb('/rest/v1/akun?select=kode,posting'); if (r.status < 300 && Array.isArray(r.data)) { AK = Object.fromEntries(r.data.map(x => [x.kode, x.posting])); akT = Date.now() } }
  return AK || {};
};

const PUBLIC = ['POST /api/register', 'POST /api/login', 'POST /api/lupa', 'GET /api/articles'];
const R = {
  'POST /api/register': b => sb('/auth/v1/signup', { method: 'POST', body: { email: b.email, password: b.password, data: { nama_usaha: b.nama_usaha } } }),
  'POST /api/login': b => sb('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: b.email, password: b.password } }),
  'POST /api/lupa': async b => {
    if (!/^\S+@\S+\.\S+$/.test(b.email || '')) return bad('Isi email yang valid');
    const tujuan = /^https?:\/\/[^\s?#]+$/.test(b.redirect || '') ? '?redirect_to=' + encodeURIComponent(b.redirect) : '';   // Supabase hanya menerima alamat yang didaftarkan di Redirect URLs
    return done(await sb('/auth/v1/recover' + tujuan, { method: 'POST', body: { email: b.email } }));
  },
  'PUT /api/sandi': async (b, t) => {
    if (String(b.password || '').length < 8) return bad('Kata sandi minimal 8 karakter');
    return done(await sb('/auth/v1/user', { method: 'PUT', token: t, body: { password: b.password } }));
  },
  'GET /api/profile': async (b, t) => { const r = await sb('/rest/v1/profiles?select=*', { token: t }); return { status: r.status, data: r.data?.[0] || {} } },
  'PUT /api/profile': (b, t) => {
    const x = pick(b, ['nama_usaha', 'jenis_usaha', 'telepon', 'alamat', 'nama_bank', 'atas_nama', 'no_rekening', 'logo']);
    if (x.no_rekening && !/^\d{5,20}$/.test(x.no_rekening)) return bad('Nomor rekening harus berupa angka (5-20 digit)');
    if (x.logo && (!/^data:image\/(jpeg|png|webp);base64,/.test(x.logo) || x.logo.length > 300000)) return bad('Format atau ukuran logo tidak valid');
    return sb('/rest/v1/profiles?id=not.is.null', { method: 'PATCH', token: t, prefer: 'return=representation', body: x });
  },
  'GET /api/transactions': (b, t, q) => okBulan(q.bulan) ? sb(`/rest/v1/transactions?select=*&tanggal=gte.${q.bulan}-01&tanggal=lt.${nx(q.bulan)}-01&order=tanggal,id`, { token: t }) : bad('Bulan tidak valid'),
  'GET /api/akun': () => sb('/rest/v1/akun?select=*&order=urut'),
  'GET /api/ringkasan': (b, t, q) => okBulan(q.bulan) ? rpc('ringkas_akun', { p_bulan: q.bulan + '-01' }, t) : bad('Bulan tidak valid'),
  'POST /api/transactions': async (b, t) => {
    const x = pick(b, ['tanggal', 'tipe', 'akun_debit', 'akun_kredit', 'keterangan', 'jumlah']), ak = await akunMap();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.tanggal || '') || !(Number(x.jumlah) > 0)) return bad('Lengkapi tanggal dan jumlah');
    if (!ak[x.akun_debit] || !ak[x.akun_kredit]) return bad('Pilih akun debit dan kredit yang valid');
    if (x.akun_debit === x.akun_kredit) return bad('Akun debit dan kredit tidak boleh sama');
    x.jumlah = Number(x.jumlah); x.keterangan = String(x.keterangan || '').slice(0, 200) || null; x.tipe = String(x.tipe || '').slice(0, 30) || null;
    return sb('/rest/v1/transactions', { method: 'POST', token: t, body: x, prefer: 'return=representation' });
  },
  'DELETE /api/transactions': (b, t, q) => /^\d+$/.test(q.id) ? sb('/rest/v1/transactions?id=eq.' + q.id, { method: 'DELETE', token: t }) : bad('ID tidak valid'),
  'GET /api/me': async (b, t) => ({ status: 200, data: { admin: (await rpc('is_admin', {}, t)).data === true } }),
  'GET /api/indikator': () => sb('/rest/v1/indikator?select=*&order=urut'),
  'GET /api/penilaian': (b, t, q) => {
    if (!okBulan(q.bulan)) return bad('Bulan tidak valid');
    const u = /^[0-9a-f-]{36}$/.test(q.user || '') ? q.user : uidOf(t);
    return sb(`/rest/v1/penilaian?select=id,kode,swa,keterangan,bukti_nama,nilai,catatan_admin&periode=eq.${q.bulan}-01&user_id=eq.${u}&order=kode`, { token: t });
  },
  'GET /api/bukti': async (b, t, q) => {
    if (!/^\d+$/.test(q.id || '')) return bad('ID tidak valid');
    const r = await sb('/rest/v1/penilaian?select=bukti_nama,bukti_data&id=eq.' + q.id, { token: t });
    return { status: r.status, data: r.data?.[0] || {} };
  },
  'POST /api/penilaian': async (b, t) => {
    if (!okBulan(b.bulan)) return bad('Bulan tidak valid');
    if (b.bukti_data && (b.bukti_data.length > 1500000 || !/^data:(image\/(jpeg|png|webp)|application\/pdf);base64,/.test(b.bukti_data))) return bad('Bukti harus berupa foto atau PDF (maksimal sekitar 1 MB)');
    return done(await rpc('kirim_penilaian', { p_periode: b.bulan + '-01', p_kode: b.kode, p_swa: b.swa || 'Sudah', p_ket: String(b.keterangan || '').slice(0, 500), p_nama: String(b.bukti_nama || '').slice(0, 120) || null, p_data: b.bukti_data || null }, t));
  },
  'GET /api/admin-pengguna': (b, t, q) => okBulan(q.bulan) ? rpc('admin_pengguna', { p_periode: q.bulan + '-01' }, t) : bad('Bulan tidak valid'),
  'POST /api/admin-nilai': async (b, t) => {
    const n = b.nilai === '' || b.nilai == null ? null : Number(b.nilai);
    if (!/^\d+$/.test(String(b.id)) || (n !== null && !(Number.isInteger(n) && n >= 0 && n <= 5))) return bad('Nilai harus 0 sampai 5');
    return done(await rpc('beri_nilai', { p_id: Number(b.id), p_nilai: n, p_catatan: String(b.catatan || '').slice(0, 500) || null }, t));
  },
  'GET /api/esg': (b, t) => sb('/rest/v1/esg_scores?select=periode,nilai,kategori&order=periode', { token: t }),
  'GET /api/pajak': async (b, t, q) => {
    if (!/^20\d{2}$/.test(q.tahun || '')) return bad('Tahun tidak valid');
    const tahun = Number(q.tahun);
    const [p, ak] = await Promise.all([sb('/rest/v1/profiles?select=pajak', { token: t }), sb('/rest/v1/akun?select=kode,pos')]);
    if (p.status >= 300) return p;
    if (ak.status >= 300) return ak;
    const trx = [];   // ambil bertahap karena Supabase membatasi 1000 baris per permintaan
    for (let off = 0; ; off += 1000) {
      const r = await sb(`/rest/v1/transactions?select=tanggal,akun_debit,akun_kredit,keterangan,jumlah&tanggal=gte.${tahun - 1}-01-01&tanggal=lt.${tahun + 2}-01-01&order=tanggal,id&limit=1000&offset=${off}`, { token: t });
      if (r.status >= 300) return r;
      trx.push(...r.data);
      if (r.data.length < 1000) break;
    }
    return { status: 200, data: hitungPajak({ tahun, trx, akunOmzet: ak.data.filter(a => a.pos === 'pendapatan').map(a => a.kode), atur: p.data?.[0]?.pajak || {} }) };
  },
  'PUT /api/pajak': async (b, t) => {
    if (!/^20\d{2}$/.test(String(b.tahun))) return bad('Tahun tidak valid');
    if (!BENTUK.includes(b.bentuk)) return bad('Pilih bentuk usaha');
    const angka = v => Math.max(0, Math.floor(Number(v) || 0));
    const p = await sb('/rest/v1/profiles?select=pajak', { token: t });
    if (p.status >= 300) return p;
    const lama = p.data?.[0]?.pajak || {};
    const pajak = { bentuk: b.bentuk, bebas: !!b.bebas, daftar: angka(b.daftar), sampai: angka(b.sampai),
      tahun: { ...lama.tahun, [b.tahun]: { awal: angka(b.awal), lalu: angka(b.lalu) } } };
    return done(await sb('/rest/v1/profiles?id=not.is.null', { method: 'PATCH', token: t, body: { pajak } }));
  },
  'GET /api/points': async (b, t) => ({ status: 200, data: await poinData(t) }),
  'POST /api/redeem': async (b, t) => {
    const poin = parseInt(b.poin);
    if (!(poin > 0)) return bad('Jumlah poin tidak valid');
    if (!['voucher', 'tunai'].includes(b.tipe)) return bad('Jenis penukaran tidak valid');
    if (b.tipe === 'tunai') {
      if (new Date().getMonth() !== 11) return bad('Pencairan uang hanya tersedia di akhir tahun (Desember)');
      const p = await sb('/rest/v1/profiles?select=nama_bank,atas_nama,no_rekening', { token: t });
      if (!p.data?.[0]?.nama_bank || !p.data[0].atas_nama || !p.data[0].no_rekening) return bad('Lengkapi data rekening di menu Profil');
    }
    if (poin > (await poinData(t)).saldo) return bad('Saldo poin tidak cukup');
    const body = { poin, tipe: b.tipe };
    if (b.tipe === 'voucher') Object.assign(body, { merchant: 'Superindo', kode: kodeVoucher(), berlaku_sampai: new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10) });
    return sb('/rest/v1/redemptions', { method: 'POST', token: t, body, prefer: 'return=representation' });
  },
  'GET /api/vouchers': (b, t) => sb('/rest/v1/redemptions?select=*&tipe=eq.voucher&order=created_at.desc', { token: t }),
  'GET /api/articles': () => sb('/rest/v1/articles?select=*&order=tanggal.desc&limit=10'),
};

const handler = async (req, res) => {
  const u = new URL(req.url, 'http://localhost'), key = req.method + ' ' + u.pathname;
  const json = (s, d) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(d)) };
  if (u.pathname.startsWith('/api/')) {
    const h = R[key]; if (!h) return json(404, { message: 'Not found' });
    const t = (req.headers.authorization || '').replace('Bearer ', '');
    const token = t && t !== 'null' ? t : null;
    if (!token && !PUBLIC.includes(key)) return json(401, { message: 'Silakan masuk terlebih dahulu' });
    let b = {};
    try {
      if (req.body !== undefined) b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); // Vercel sudah membaca body
      else { let raw = ''; for await (const c of req) raw += c; b = raw ? JSON.parse(raw) : {} }
    } catch { }
    try { const r = await h(b, token, Object.fromEntries(u.searchParams)); return json(r.status, r.data) }
    catch (e) { return json(500, { message: e.message }) }
  }
  const f = path.join(FE, path.normalize(u.pathname === '/' ? '/index.html' : u.pathname));
  if (!f.startsWith(FE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('Not found') }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(res);
};
module.exports = handler; // dipakai Vercel lewat api/[...path].js
if (require.main === module) http.createServer(handler).listen(PORT, () => console.log('UMKMAJU berjalan di http://localhost:' + PORT));
