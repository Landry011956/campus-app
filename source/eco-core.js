// Campus MLF — espace établissement : calculs partagés (application et serveur).
// Moyenne d'une matière = moyenne pondérée des composantes fixées par l'enseignant (par défaut CC 30 %, examen 70 %), notes sur 20.
const ECO_POND = [['cc', 'CC', 30], ['ex', 'Examen', 70]];
function ecoPond(D, cls, sid) { const p = (D.pond || {})[cls + '#' + sid]; return Array.isArray(p) && p.length ? p : ECO_POND; }
function ecoVal(v, k) { if (Array.isArray(v)) return k === 'cc' ? v[0] : k === 'ex' ? v[1] : null; return v && v[k] != null ? v[k] : null; }
function ecoNum(v) { if (v === '' || v == null) return null; const n = Number(String(v).replace(',', '.')); return isNaN(n) ? NaN : Math.max(0, Math.min(20, Math.round(n * 100) / 100)); }
function ecoMoy(v, pond) { pond = pond || ECO_POND; let s = 0, w = 0; for (const c of pond) { const x = ecoVal(v, c[0]); if (x == null) return null; s += x * c[2]; w += c[2]; } return w ? Math.round(s / w * 100) / 100 : null; }
function ecoRank(map) {
  const v = Object.keys(map).filter(k => map[k] != null).map(k => [k, map[k]]).sort((a, b) => b[1] - a[1]);
  const r = {}; v.forEach((x, i) => { r[x[0]] = i > 0 && x[1] === v[i - 1][1] ? r[v[i - 1][0]] : i + 1; });
  return { r, n: v.length };
}
function ecoCalc(D, cls, mats, ids) {
  const N = (D.notes && D.notes[cls]) || {}, out = { m: {}, g: {} };
  mats.forEach(m => { const mm = {}, pd = ecoPond(D, cls, m[0]); ids.forEach(i => { mm[i] = ecoMoy((N[m[0]] || {})[i], pd); }); const rk = ecoRank(mm); out.m[m[0]] = { moy: mm, rank: rk.r, n: rk.n }; });
  const gm = {}; ids.forEach(i => { let s = 0, c = 0; mats.forEach(m => { const v = out.m[m[0]].moy[i]; if (v != null) { s += v * m[2]; c += m[2]; } }); gm[i] = c ? Math.round(s / c * 100) / 100 : null; });
  const gr = ecoRank(gm); out.g = { moy: gm, rank: gr.r, n: gr.n };
  return out;
}
// Semestre d'une matière [sid, nom, crédits, semestre] (1 par défaut).
function ecoSem(m) { return m && (m[3] === 2 || m[3] === '2') ? 2 : 1; }
// Étudiants classés dans une matière : ceux de la classe + ceux qui la suivent hors classe (options, rattrapages).
function ecoPop(D, cls, sid) { const k = cls + '#' + sid; return (D.ins || []).filter(x => x.st === 'ok' && (x.cls === cls || (x.extra || []).indexOf(k) >= 0)).map(x => String(x.id)); }
function ecoSubj(D, cls, sid, cache) { const k = cls + '#' + sid; if (cache && cache[k]) return cache[k];
  const N = (((D.notes || {})[cls] || {})[sid]) || {}, pd = ecoPond(D, cls, sid), mm = {}; ecoPop(D, cls, sid).forEach(i => { mm[i] = ecoMoy(N[i], pd); });
  const rk = ecoRank(mm), r = { moy: mm, rank: rk.r, n: rk.n }; if (cache) cache[k] = r; return r; }
// Matières d'un étudiant : celles de sa classe + ses matières hors classe ; sem = 1 ou 2 pour un semestre, 0 pour l'année.
function ecoMatsFor(ins, matsOf, sem) {
  const own = (matsOf(ins.cls) || []).map(m => [m[0], m[1], m[2], ecoSem(m), ins.cls]);
  const ex = (ins.extra || []).map(k => { const p = String(k).split('#'), m = (matsOf(p[0]) || []).find(y => y[0] === p[1]); return m && p[0] !== ins.cls ? [m[0], m[1], m[2], ecoSem(m), p[0]] : null; }).filter(Boolean);
  return own.concat(ex).filter(m => !sem || m[3] === sem);
}
function ecoReport(D, cls, iid, mats, opt) {
  opt = opt || {}; const sem = Number(opt.sem) || 0, matsOf = opt.matsOf || (c => c === cls ? mats : ((D.mat || {})[c] || [])), cache = {};
  const me = String(iid), cl = (D.ins || []).filter(x => x.cls === cls && x.st === 'ok'), ins = (D.ins || []).find(x => String(x.id) === me) || { cls, extra: [] };
  const gen = x => { let s = 0, c = 0; ecoMatsFor(x, matsOf, sem).forEach(m => { const v = ecoSubj(D, m[4], m[0], cache).moy[String(x.id)]; if (v != null) { s += v * m[2]; c += m[2]; } }); return c ? Math.round(s / c * 100) / 100 : null; };
  const gm = {}; cl.forEach(x => { gm[String(x.id)] = gen(x); }); const gr = ecoRank(gm);
  const rows = ecoMatsFor(Object.assign({}, ins, { cls }), matsOf, sem).map(m => { const c2 = m[4], S = ecoSubj(D, c2, m[0], cache), v = ((((D.notes || {})[c2] || {})[m[0]]) || {})[me] || null;
    return { sid: m[0], name: m[1], cr: m[2], sem: m[3], cls: c2, extra: c2 !== cls, comps: ecoPond(D, c2, m[0]).map(q => ({ k: q[0], name: q[1], w: q[2], v: ecoVal(v, q[0]) })), moy: S.moy[me] == null ? null : S.moy[me], rank: S.rank[me] || null, n: S.n }; });
  const done = rows.filter(r => r.moy != null);
  return { insName: ins.insName || '', cls, sem, rows, gen: { moy: gm[me] == null ? null : gm[me], rank: gr.r[me] || null, n: gr.n, complete: rows.length > 0 && done.length === rows.length, crOk: done.filter(r => r.moy >= 10).reduce((a, r) => a + r.cr, 0), crTot: rows.reduce((a, r) => a + r.cr, 0) } };
}
// Modification élémentaire. ens = enseignant connecté (null pour l'établissement) : il n'agit que sur ses matières.
function ecoApply(D, op, ens) {
  const mine = (cls, sid) => !ens || (ens.cours || []).some(c => sid ? c === cls + '#' + sid : c.indexOf(cls + '#') === 0);
  const by = ens ? ens.name : '', k = op && op[0];
  D.ann = D.ann || []; D.docs = D.docs || []; D.notes = D.notes || {};
  if (k === 'ann') { const a = op[1] || {}, tx = String(a.atext || '').trim().slice(0, 280); if (!tx || !a.cls || (a.cls === '*' ? !!ens : !mine(a.cls))) return false; D.ann.unshift({ id: a.id, ts: a.ts || Date.now(), cls: a.cls, atext: tx, by }); D.ann = D.ann.slice(0, 60); return true; }
  if (k === 'delAnn' || k === 'delDoc') { const L = k === 'delAnn' ? D.ann : D.docs, x = L.find(y => y.id === op[1]); if (!x || (ens && x.by !== by)) return false; L.splice(L.indexOf(x), 1); return true; }
  if (k === 'doc') { const d = op[1] || {}, ti = String(d.dtitle || '').trim().slice(0, 100), u = String(d.url || '').trim(); if (!ti || !d.cls || !mine(d.cls, d.sid || '') || (ens && !d.sid)) return false; if (u && !/^https:\/\/\S+$/.test(u)) return false;
    D.docs.push({ id: d.id, cls: d.cls, sid: d.sid || '', kind: ['cours', 'td', 'sujet'].indexOf(d.kind) >= 0 ? d.kind : 'td', dtitle: ti, url: u.slice(0, 400), by }); return true; }
  if (k === 'note') { const cls = op[1], sid = op[2], iid = String(op[3]), key = String(op[4] || ''), n = ecoNum(op[5]); if (!mine(cls, sid) || Number.isNaN(n) || !ecoPond(D, cls, sid).some(q => q[0] === key)) return false;
    if (!(D.ins || []).some(x => String(x.id) === iid && (x.cls === cls || (x.extra || []).indexOf(cls + '#' + sid) >= 0))) return false;
    D.notes[cls] = D.notes[cls] || {}; D.notes[cls][sid] = D.notes[cls][sid] || {}; const cur = D.notes[cls][sid][iid], o = Array.isArray(cur) ? { cc: cur[0], ex: cur[1] } : Object.assign({}, cur || {}); o[key] = n; D.notes[cls][sid][iid] = o; return true; }
  if (k === 'pond') { const key = String(op[1] || ''), p = key.split('#'), L = op[2]; if (p.length !== 2 || !mine(p[0], p[1]) || !Array.isArray(L) || !L.length || L.length > 6) return false;
    const seen = {}, out = []; for (const q of L) { const kk = String(q && q[0] || ''), nm = String(q && q[1] || '').trim().slice(0, 20), w = Math.round(Number(q && q[2])); if (!/^[a-z0-9]{1,8}$/.test(kk) || seen[kk] || !nm || !(w >= 1 && w <= 100)) return false; seen[kk] = 1; out.push([kk, nm, w]); }
    if (out.reduce((a, q) => a + q[2], 0) !== 100) return false; D.pond = D.pond || {}; D.pond[key] = out; return true; }
  const ck = key => { const p = String(key || '').split('#'); return p.length === 2 && !!p[1] && mine(p[0], p[1]); };
  D.crs = D.crs || {};
  if (k === 'sec') { const key = op[1], x = op[2] || {}, nm = String(x.name || '').trim().slice(0, 40); if (!nm || !ck(key)) return false; const C = D.crs[key] = D.crs[key] || { secs: [] }; if (C.secs.length >= 20) return false; C.secs.push({ id: x.id, name: nm, items: [] }); return true; }
  if (k === 'delSec') { const C = D.crs[op[1]]; if (!C || !ck(op[1])) return false; C.secs = C.secs.filter(x => x.id !== op[2]); return true; }
  if (k === 'item' || k === 'delItem' || k === 'itemSet') { const C = D.crs[op[1]]; if (!C || !ck(op[1])) return false; const sec = C.secs.find(y => y.id === op[2]); if (!sec) return false;
    if (k === 'delItem') { sec.items = sec.items.filter(y => y.id !== op[3]); return true; }
    if (k === 'itemSet') { const it = sec.items.find(y => y.id === op[3]), x = op[4] || {}; if (!it) return false; const f = String(x.from || ''); if (f && !/^\d{4}-\d{2}-\d{2}$/.test(f)) return false; it.hid = !!x.hid; if (f) it.from = f; else delete it.from; return true; }
    const x = op[3] || {}, ti = String(x.title || '').trim().slice(0, 100); if (!ti || sec.items.length >= 50) return false;
    if (x.kind === 'link') { if (!/^https:\/\/\S+$/.test(String(x.url || ''))) return false; sec.items.push({ id: x.id, kind: 'link', title: ti, url: String(x.url).slice(0, 400), ts: x.ts || Date.now(), by }); return true; }
    if (x.kind === 'file') { const dataOk = typeof x.data === 'string' && x.data.indexOf('data:') === 0 && x.data.length < 600000; if (!x.fid && !dataOk) return false;
      const it = { id: x.id, kind: 'file', title: ti, fid: String(x.fid || '').slice(0, 40), fname: String(x.fname || ti).slice(0, 120), size: Number(x.size) || 0, mime: String(x.mime || '').slice(0, 80), ts: x.ts || Date.now(), by }; if (dataOk) it.data = x.data; sec.items.push(it); return true; }
    return false; }
  return false;
}
// Contenu visible par les étudiants à une date donnée (AAAA-MM-JJ) : ni masqué, ni programmé plus tard.
function ecoVisible(it, today) { return !it.hid && !(it.from && it.from > today); }
