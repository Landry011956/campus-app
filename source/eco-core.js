// Campus MLF — espace établissement : calculs partagés (application et serveur).
// Moyenne d'une matière = 30 % contrôle continu + 70 % examen (notes sur 20).
const ECO_W = [0.3, 0.7];
function ecoNum(v) { if (v === '' || v == null) return null; const n = Number(String(v).replace(',', '.')); return isNaN(n) ? NaN : Math.max(0, Math.min(20, Math.round(n * 100) / 100)); }
function ecoMoy(v) { if (!v || v[0] == null || v[1] == null) return null; return Math.round((ECO_W[0] * v[0] + ECO_W[1] * v[1]) * 100) / 100; }
function ecoRank(map) {
  const v = Object.keys(map).filter(k => map[k] != null).map(k => [k, map[k]]).sort((a, b) => b[1] - a[1]);
  const r = {}; v.forEach((x, i) => { r[x[0]] = i > 0 && x[1] === v[i - 1][1] ? r[v[i - 1][0]] : i + 1; });
  return { r, n: v.length };
}
function ecoCalc(D, cls, mats, ids) {
  const N = (D.notes && D.notes[cls]) || {}, out = { m: {}, g: {} };
  mats.forEach(m => { const mm = {}; ids.forEach(i => { mm[i] = ecoMoy((N[m[0]] || {})[i]); }); const rk = ecoRank(mm); out.m[m[0]] = { moy: mm, rank: rk.r, n: rk.n }; });
  const gm = {}; ids.forEach(i => { let s = 0, c = 0; mats.forEach(m => { const v = out.m[m[0]].moy[i]; if (v != null) { s += v * m[2]; c += m[2]; } }); gm[i] = c ? Math.round(s / c * 100) / 100 : null; });
  const gr = ecoRank(gm); out.g = { moy: gm, rank: gr.r, n: gr.n };
  return out;
}
function ecoReport(D, cls, iid, mats) {
  const me = String(iid), ids = (D.ins || []).filter(x => x.cls === cls && x.st === 'ok').map(x => String(x.id));
  const c = ecoCalc(D, cls, mats, ids), ins = (D.ins || []).find(x => String(x.id) === me) || {};
  const rows = mats.map(m => { const v = ((((D.notes || {})[cls] || {})[m[0]]) || {})[me] || [null, null], k = c.m[m[0]]; return { sid: m[0], name: m[1], cr: m[2], cc: v[0], ex: v[1], moy: k.moy[me], rank: k.rank[me] || null, n: k.n }; });
  const done = rows.filter(r => r.moy != null);
  return { insName: ins.insName || '', cls, rows, gen: { moy: c.g.moy[me], rank: c.g.rank[me] || null, n: c.g.n, complete: rows.length > 0 && done.length === rows.length, crOk: done.filter(r => r.moy >= 10).reduce((a, r) => a + r.cr, 0), crTot: rows.reduce((a, r) => a + r.cr, 0) } };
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
  if (k === 'note') { const cls = op[1], sid = op[2], iid = String(op[3]), cc = ecoNum(op[4]), ex = ecoNum(op[5]); if (!mine(cls, sid) || Number.isNaN(cc) || Number.isNaN(ex)) return false;
    if (!(D.ins || []).some(x => String(x.id) === iid && x.cls === cls)) return false;
    D.notes[cls] = D.notes[cls] || {}; D.notes[cls][sid] = D.notes[cls][sid] || {}; D.notes[cls][sid][iid] = [cc, ex]; return true; }
  const ck = key => { const p = String(key || '').split('#'); return p.length === 2 && !!p[1] && mine(p[0], p[1]); };
  D.crs = D.crs || {};
  if (k === 'sec') { const key = op[1], x = op[2] || {}, nm = String(x.name || '').trim().slice(0, 40); if (!nm || !ck(key)) return false; const C = D.crs[key] = D.crs[key] || { secs: [] }; if (C.secs.length >= 20) return false; C.secs.push({ id: x.id, name: nm, items: [] }); return true; }
  if (k === 'delSec') { const C = D.crs[op[1]]; if (!C || !ck(op[1])) return false; C.secs = C.secs.filter(x => x.id !== op[2]); return true; }
  if (k === 'item' || k === 'delItem') { const C = D.crs[op[1]]; if (!C || !ck(op[1])) return false; const sec = C.secs.find(y => y.id === op[2]); if (!sec) return false;
    if (k === 'delItem') { sec.items = sec.items.filter(y => y.id !== op[3]); return true; }
    const x = op[3] || {}, ti = String(x.title || '').trim().slice(0, 100); if (!ti || sec.items.length >= 50) return false;
    if (x.kind === 'link') { if (!/^https:\/\/\S+$/.test(String(x.url || ''))) return false; sec.items.push({ id: x.id, kind: 'link', title: ti, url: String(x.url).slice(0, 400), ts: x.ts || Date.now(), by }); return true; }
    if (x.kind === 'file') { const dataOk = typeof x.data === 'string' && x.data.indexOf('data:') === 0 && x.data.length < 600000; if (!x.fid && !dataOk) return false;
      const it = { id: x.id, kind: 'file', title: ti, fid: String(x.fid || '').slice(0, 40), fname: String(x.fname || ti).slice(0, 120), size: Number(x.size) || 0, mime: String(x.mime || '').slice(0, 80), ts: x.ts || Date.now(), by }; if (dataOk) it.data = x.data; sec.items.push(it); return true; }
    return false; }
  return false;
}
