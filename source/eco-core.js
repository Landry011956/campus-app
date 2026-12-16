// Campus MLF — espace établissement : calculs partagés (application et serveur).
// Moyenne d'une matière = moyenne pondérée des composantes fixées par l'enseignant (par défaut CC 30 %, examen 70 %), notes sur 20.
const ECO_POND = [['cc', 'CC', 30], ['ex', 'Examen', 70]];
function ecoPond(D, cls, sid) { const p = (D.pond || {})[cls + '#' + sid]; return Array.isArray(p) && p.length ? p : ECO_POND; }
function ecoVal(v, k) { if (Array.isArray(v)) return k === 'cc' ? v[0] : k === 'ex' ? v[1] : null; return v && v[k] != null ? v[k] : null; }
function ecoNum(v) { if (v === '' || v == null) return null; const n = Number(String(v).replace(',', '.')); return isNaN(n) ? NaN : Math.max(0, Math.min(20, Math.round(n * 100) / 100)); }
function ecoMoy(v, pond) { pond = pond || ECO_POND; let s = 0, w = 0; for (const c of pond) { const x = ecoVal(v, c[0]); if (x == null) return null; s += x * c[2]; w += c[2]; } return w ? Math.round(s / w * 100) / 100 : null; }
// Règles de passage de l'établissement : seuil de validation, compensation (note éliminatoire), rattrapage plafonné, % de crédits pour passer avec dettes.
const ECO_REGLE = { seuil: 10, comp: 1, elim: 7, plaf: 1, pass: 75, bloq: 0 };
function ecoRegle(D) { return Object.assign({}, ECO_REGLE, D.regle || {}); }
// Moyenne finale d'une matière : la note de rattrapage remplace la moyenne si elle est meilleure (plafonnée au seuil si la règle le dit).
function ecoFinal(v, pond, R) { const m = ecoMoy(v, pond), r = ecoVal(v, 'rat'); if (r == null) return m; const r2 = R.plaf ? Math.min(r, R.seuil) : r; return m == null ? r2 : Math.max(m, r2); }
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
function ecoSubj(D, cls, sid, cache, pubOnly) { const k = cls + '#' + sid + (pubOnly ? '#p' : ''); if (cache && cache[k]) return cache[k];
  const unpub = !!pubOnly && !(D.npub || {})[cls + '#' + sid], N = unpub ? {} : ((((D.notes || {})[cls] || {})[sid]) || {}), pd = ecoPond(D, cls, sid), R = ecoRegle(D), mm = {}; ecoPop(D, cls, sid).forEach(i => { mm[i] = ecoFinal(N[i], pd, R); });
  const rk = ecoRank(mm), r = { moy: mm, rank: rk.r, n: rk.n, unpub }; if (cache) cache[k] = r; return r; }
// Matières d'un étudiant : celles de sa classe + ses matières hors classe ; sem = 1 ou 2 pour un semestre, 0 pour l'année.
function ecoMatsFor(ins, matsOf, sem) {
  const own = (matsOf(ins.cls) || []).map(m => [m[0], m[1], m[2], ecoSem(m), ins.cls]);
  const ex = (ins.extra || []).map(k => { const p = String(k).split('#'), m = (matsOf(p[0]) || []).find(y => y[0] === p[1]); return m && p[0] !== ins.cls ? [m[0], m[1], m[2], ecoSem(m), p[0]] : null; }).filter(Boolean);
  return own.concat(ex).filter(m => !sem || m[3] === sem);
}
function ecoReport(D, cls, iid, mats, opt) {
  opt = opt || {}; const sem = Number(opt.sem) || 0, po = !!opt.pubOnly, matsOf = opt.matsOf || (c => c === cls ? mats : ((D.mat || {})[c] || [])), cache = {}, R = ecoRegle(D);
  const me = String(iid), cl = (D.ins || []).filter(x => x.cls === cls && x.st === 'ok'), ins = (D.ins || []).find(x => String(x.id) === me) || { cls, extra: [] };
  const wavg = L => { let s = 0, c = 0; L.forEach(x => { if (x[0] != null) { s += x[0] * x[1]; c += x[1]; } }); return c ? Math.round(s / c * 100) / 100 : null; };
  const gen = x => wavg(ecoMatsFor(x, matsOf, sem).map(m => [ecoSubj(D, m[4], m[0], cache, po).moy[String(x.id)], m[2]]));
  const gm = {}; cl.forEach(x => { gm[String(x.id)] = gen(x); }); const gr = ecoRank(gm);
  const all = ecoMatsFor(Object.assign({}, ins, { cls }), matsOf, 0).map(m => { const c2 = m[4], S = ecoSubj(D, c2, m[0], cache, po), v = S.unpub ? null : (((((D.notes || {})[c2] || {})[m[0]]) || {})[me] || null);
    return { sid: m[0], name: m[1], cr: m[2], sem: m[3], cls: c2, extra: c2 !== cls, unpub: S.unpub, rat: ecoVal(v, 'rat'), comps: ecoPond(D, c2, m[0]).map(q => ({ k: q[0], name: q[1], w: q[2], v: ecoVal(v, q[0]) })), moy: S.moy[me] == null ? null : S.moy[me], rank: S.rank[me] || null, n: S.n }; });
  const semMoy = { 1: wavg(all.filter(r => r.sem === 1).map(r => [r.moy, r.cr])), 2: wavg(all.filter(r => r.sem === 2).map(r => [r.moy, r.cr])) };
  all.forEach(r => { r.st = r.moy == null ? null : r.moy >= R.seuil ? 'V' : (R.comp && r.moy >= R.elim && semMoy[r.sem] != null && semMoy[r.sem] >= R.seuil) ? 'C' : 'NV'; });
  const rows = all.filter(r => !sem || r.sem === sem), done = rows.filter(r => r.moy != null), complete = rows.length > 0 && done.length === rows.length;
  const crOk = rows.filter(r => r.st === 'V' || r.st === 'C').reduce((a, r) => a + r.cr, 0), crTot = rows.reduce((a, r) => a + r.cr, 0);
  const dec = !sem && complete ? (crOk >= crTot ? 'adm' : crOk * 100 >= R.pass * crTot ? 'dettes' : 'ajourne') : null;
  return { insName: ins.insName || '', mat: ins.mat || '', cls, sem, rows, gen: { moy: gm[me] == null ? null : gm[me], rank: gr.r[me] || null, n: gr.n, complete, crOk, crTot, dec } };
}
// Modification élémentaire. ens = enseignant connecté (null pour l'établissement) : il n'agit que sur ses matières.
function ecoApply(D, op, ens, who) {
  const mine = (cls, sid) => !ens || (ens.cours || []).some(c => sid ? c === cls + '#' + sid : c.indexOf(cls + '#') === 0);
  const by = ens ? ens.name : String(who || '').slice(0, 80), k = op && op[0];
  D.ann = D.ann || []; D.docs = D.docs || []; D.notes = D.notes || {};
  if (k === 'ann') { const a = op[1] || {}, tx = String(a.atext || '').trim().slice(0, 280); if (!tx || !a.cls || (a.cls === '*' ? !!ens : !mine(a.cls))) return false; D.ann.unshift({ id: a.id, ts: a.ts || Date.now(), cls: a.cls, atext: tx, by }); D.ann = D.ann.slice(0, 60); return true; }
  if (k === 'delAnn' || k === 'delDoc') { const L = k === 'delAnn' ? D.ann : D.docs, x = L.find(y => y.id === op[1]); if (!x || (ens && x.by !== by)) return false; L.splice(L.indexOf(x), 1); return true; }
  if (k === 'doc') { const d = op[1] || {}, ti = String(d.dtitle || '').trim().slice(0, 100), u = String(d.url || '').trim(); if (!ti || !d.cls || !mine(d.cls, d.sid || '') || (ens && !d.sid)) return false; if (u && !/^https:\/\/\S+$/.test(u)) return false;
    D.docs.push({ id: d.id, cls: d.cls, sid: d.sid || '', kind: ['cours', 'td', 'sujet'].indexOf(d.kind) >= 0 ? d.kind : 'td', dtitle: ti, url: u.slice(0, 400), by }); return true; }
  if (k === 'note') { const cls = op[1], sid = op[2], iid = String(op[3]), key = String(op[4] || ''), n = ecoNum(op[5]); if (!mine(cls, sid) || Number.isNaN(n) || !(key === 'rat' || ecoPond(D, cls, sid).some(q => q[0] === key))) return false;
    if (!(D.ins || []).some(x => String(x.id) === iid && (x.cls === cls || (x.extra || []).indexOf(cls + '#' + sid) >= 0))) return false;
    D.notes[cls] = D.notes[cls] || {}; D.notes[cls][sid] = D.notes[cls][sid] || {}; const cur = D.notes[cls][sid][iid], o = Array.isArray(cur) ? { cc: cur[0], ex: cur[1] } : Object.assign({}, cur || {}), old = o[key] == null ? null : o[key]; if (old === n) return false; o[key] = n; D.notes[cls][sid][iid] = o;
    const pk = cls + '#' + sid; if ((D.npub || {})[pk]) { D.nhist = D.nhist || {}; const H = D.nhist[pk] = (D.nhist[pk] || []); H.unshift({ ts: Date.now(), by: by || 'Administration', iid, k: key, o: old, n }); D.nhist[pk] = H.slice(0, 300); } return true; }
  if (k === 'pubNotes') { const key = String(op[1] || ''), p = key.split('#'); if (p.length !== 2 || !mine(p[0], p[1])) return false; D.npub = D.npub || {}; if (op[2]) D.npub[key] = { ts: Date.now(), by: by || 'Administration' }; else delete D.npub[key]; return true; }
  if (k === 'pond') { const key = String(op[1] || ''), p = key.split('#'), L = op[2]; if (p.length !== 2 || !mine(p[0], p[1]) || !Array.isArray(L) || !L.length || L.length > 6) return false;
    const seen = {}, out = []; for (const q of L) { const kk = String(q && q[0] || ''), nm = String(q && q[1] || '').trim().slice(0, 20), w = Math.round(Number(q && q[2])); if (!/^[a-z0-9]{1,8}$/.test(kk) || seen[kk] || !nm || !(w >= 1 && w <= 100)) return false; seen[kk] = 1; out.push([kk, nm, w]); }
    if (out.reduce((a, q) => a + q[2], 0) !== 100) return false; D.pond = D.pond || {}; D.pond[key] = out; return true; }
  // Présences : un appel par classe, date et matière ; présent = pas d'entrée ; « _ » garde qui a fait l'appel.
  if (k === 'pres') { const cls = String(op[1] || ''), dt = String(op[2] || ''), sid = String(op[3] || ''), iid = String(op[4]), v = op[5] || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dt) || !sid || !mine(cls, sid) || ['', 'P', 'A', 'R', 'J'].indexOf(v) < 0 || ecoPop(D, cls, sid).indexOf(iid) < 0) return false;
    D.pres = D.pres || {}; const pk = cls + '#' + dt + '#' + sid, E = Object.assign({}, D.pres[pk]); if (v && v !== 'P') E[iid] = v; else delete E[iid]; E._ = { by: by || 'Administration', ts: Date.now() }; D.pres[pk] = E;
    const ks = Object.keys(D.pres); if (ks.length > 3000) ks.sort((x, y) => x.split('#')[1].localeCompare(y.split('#')[1])).slice(0, ks.length - 3000).forEach(x => { delete D.pres[x]; }); return true; }
  // Frais de scolarité : tranches par classe, paiements par étudiant. Un paiement n'est jamais effacé : il est annulé (qui, quand).
  if (k === 'fraisConf' || k === 'pay' || k === 'delPay') { if (ens) return false; const F = D.frais = D.frais || {}; F.conf = F.conf || {}; F.pay = F.pay || {};
    if (k === 'fraisConf') { const cls = String(op[1] || ''), L = op[2]; if (cls.indexOf('|') < 1 || !Array.isArray(L) || L.length > 8) return false; const out = [];
      for (const x of L) { const lbl = String(x && x.lbl || '').trim().slice(0, 30), amt = Math.round(Number(x && x.amt)), due = String(x && x.due || ''); if (!lbl || !(amt >= 1 && amt <= 1e8) || !/^\d{4}-\d{2}-\d{2}$/.test(due)) return false; out.push({ lbl, amt, due }); }
      if (out.length) F.conf[cls] = out; else delete F.conf[cls]; return true; }
    const iid = String(op[1]); if (!(D.ins || []).some(x => String(x.id) === iid)) return false;
    if (k === 'delPay') { const x = (F.pay[iid] || []).find(y => y.id === op[2] && !y.del); if (!x) return false; x.del = { by: by || 'Administration', ts: Date.now() }; return true; }
    const p = op[2] || {}, amt = Math.round(Number(p.amt)), date = String(p.date || ''), mode = ['esp', 'mtn', 'om', 'bq', 'autre'].indexOf(p.mode) >= 0 ? p.mode : 'esp';
    if (!(amt >= 1 && amt <= 1e8) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || p.id == null) return false; const L = F.pay[iid] = F.pay[iid] || []; if (L.length >= 80 || L.some(x => x.id === p.id)) return false;
    L.push({ id: p.id, amt, date, mode, ref: String(p.ref || '').trim().slice(0, 40), by: by || 'Administration', ts: Date.now() }); return true; }
  // Devoirs et QCM (définis par l'enseignant d'une matière) ; notes et commentaires des devoirs.
  if (k === 'dev' || k === 'delDev' || k === 'qcm' || k === 'delQcm' || k === 'devNote') { const key = String(op[1] || ''), p = key.split('#'); if (p.length !== 2 || !p[1] || !mine(p[0], p[1])) return false;
    const F = k === 'dev' || k === 'delDev' ? 'dev' : 'qcm'; D[F] = D[F] || {};
    if (k === 'delDev' || k === 'delQcm') { const L = D[F][key] || [], n = L.length; D[F][key] = L.filter(x => x.id !== op[2]); return D[F][key].length !== n; }
    if (k === 'devNote') { if (!(D.dev[key] || []).some(x => x.id === op[2])) return false; const iid = String(op[3]), n = ecoNum(op[4]); if (Number.isNaN(n) || ecoPop(D, p[0], p[1]).indexOf(iid) < 0) return false;
      D.dnote = D.dnote || {}; const M = D.dnote[op[2]] = D.dnote[op[2]] || {}; M[iid] = { note: n, com: String(op[5] || '').trim().slice(0, 300), by: by || 'Administration', ts: Date.now() }; return true; }
    const x = op[2] || {}, ti = String(x.title || '').trim().slice(0, 100); if (!ti || x.id == null || (D[F][key] || []).length >= 40 || (D[F][key] || []).some(y => y.id === x.id)) return false;
    if (k === 'dev') { const due = String(x.due || ''); if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(due)) return false; (D.dev[key] = D.dev[key] || []).push({ id: x.id, title: ti, txt: String(x.txt || '').trim().slice(0, 1500), due, by, ts: Date.now() }); return true; }
    const dur = Math.round(Number(x.dur)), from = String(x.from || ''), to = String(x.to || ''), qs = Array.isArray(x.qs) ? x.qs : [];
    if (!(dur >= 1 && dur <= 180) || !/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || to < from || !qs.length || qs.length > 40) return false; const out = [];
    for (const q of qs) { const tx = String(q && q.q || '').trim().slice(0, 300), o = Array.isArray(q && q.o) ? q.o.map(z => String(z || '').trim().slice(0, 150)) : [], a = Math.round(Number(q && q.a));
      if (!tx || o.length < 2 || o.length > 6 || o.some(z => !z) || !(a >= 0 && a < o.length)) return false; out.push({ q: tx, o, a }); }
    (D.qcm[key] = D.qcm[key] || []).push({ id: x.id, title: ti, dur, from, to, qs: out, by, ts: Date.now() }); return true; }
  // Pointage des enseignants par QR de salle (heure du serveur) : arrivée puis départ ; la direction valide les heures, corrige ou ajoute un oubli.
  if (k === 'pointe') { if (!ens || ens.id == null) return false; const S = (D.salles || []).find(x => String(x.id) === String(op[1]) && !!x.tok && x.tok === String(op[2] || '')); if (!S) return false;
    const now = Date.now(), day = ecoDay(now), P = D.pointe = D.pointe || [], open = P.find(x => x.eid === ens.id && x.date === day && !x.out && !x.del && !x.man);
    if (op[3] === 'out') { if (!open) return false; open.out = now; open.sout = S.name; open.h = Math.min(8, Math.max(0, Math.round((now - open.in) / 9e5) / 4)); return true; }
    if (open) return false; P.unshift({ id: now, eid: ens.id, ename: String(ens.name || '').slice(0, 80), salle: S.name, date: day, in: now }); D.pointe = P.slice(0, 3000); return true; }
  if (k === 'pointeVal' || k === 'pointeDel') { if (ens) return false; const x = (D.pointe || []).find(y => y.id === op[1] && !y.del); if (!x) return false;
    if (k === 'pointeDel') { x.del = { by: by || 'Administration', ts: Date.now() }; return true; }
    const h = Math.round(Number(op[2]) * 4) / 4; if (!(h >= 0 && h <= 12)) return false; x.hv = h; x.val = { by: by || 'Administration', ts: Date.now() }; return true; }
  if (k === 'pointeAdd') { if (ens) return false; const x = op[1] || {}, e = (D.ens || []).find(y => y.id === x.eid), h = Math.round(Number(x.h) * 4) / 4, dt = String(x.date || '');
    if (!e || x.id == null || !(h > 0 && h <= 12) || !/^\d{4}-\d{2}-\d{2}$/.test(dt) || (D.pointe || []).some(y => y.id === x.id)) return false;
    D.pointe = D.pointe || []; D.pointe.unshift({ id: x.id, eid: e.id, ename: e.name, salle: String(x.salle || '').trim().slice(0, 40) || '—', date: dt, man: 1, h, hv: h, val: { by: by || 'Administration', ts: Date.now() } }); D.pointe = D.pointe.slice(0, 3000); return true; }
  // Rapport du lundi mis en file d'attente pour le promoteur (envoi réel quand un fournisseur SMS / WhatsApp est branché).
  if (k === 'rapport') { if (ens) return false; const tel = String(op[1] || '').replace(/[^0-9+]/g, ''), tx = String(op[2] || '').trim(); if (tel.length < 8 || !tx || tx.length > 3000) return false;
    D.pilot = Object.assign({}, D.pilot, { last: Date.now(), lastBy: by || 'Administration' }); return true; }
  // Paiements déclarés par un étudiant ou un parent : la comptabilité les valide (devient un paiement) ou les rejette.
  if (k === 'declOk' || k === 'declKo') { if (ens) return false; const x = (D.decl || []).find(y => y.id === op[1] && y.st === 'wait'); if (!x) return false;
    x.st = k === 'declOk' ? 'ok' : 'ko'; x.done = { by: by || 'Administration', ts: Date.now() };
    if (k === 'declOk') { const F = D.frais = D.frais || {}; F.pay = F.pay || {}; const L = F.pay[String(x.iid)] = F.pay[String(x.iid)] || []; L.push({ id: 'd' + x.id, amt: x.amt, date: x.date, mode: x.mode, ref: x.ref, by: (by || 'Administration') + ' (déclaré en ligne)', ts: Date.now() }); } return true; }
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
// Absences d'un étudiant (A non justifiée, R retard, J justifiée), les plus récentes d'abord.
function ecoAbs(D, iid, nameOf) { const me = String(iid), c = { A: 0, R: 0, J: 0 }, rows = [];
  Object.keys(D.pres || {}).forEach(k => { const v = (D.pres[k] || {})[me]; if (!c.hasOwnProperty(v)) return; const p = k.split('#'); c[v]++; rows.push({ date: p[1], cls: p[0], sid: p[2], name: nameOf ? nameOf(p[0], p[2]) : p[2], v }); });
  rows.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0); return { n: c, rows: rows.slice(0, 40) }; }
// Situation des frais d'un étudiant à une date (AAAA-MM-JJ) : payé, reste, tranches échues non couvertes = en retard.
function ecoFees(D, ins, today) { const F = D.frais || {}, T = (((F.conf || {})[ins.cls]) || []).slice().sort((a, b) => String(a.due).localeCompare(String(b.due))), P = ((F.pay || {})[String(ins.id)]) || [];
  const ok = P.filter(x => !x.del), total = T.reduce((a, x) => a + x.amt, 0), paid = ok.reduce((a, x) => a + x.amt, 0), dueNow = T.filter(x => x.due <= today).reduce((a, x) => a + x.amt, 0);
  let cum = 0; const tr = T.map(x => { cum += x.amt; return { lbl: x.lbl, amt: x.amt, due: x.due, st: paid >= cum ? 'ok' : x.due <= today ? 'late' : 'next' }; });
  return { on: T.length > 0, total, paid, rest: Math.max(0, total - paid), late: paid < dueNow, lateAmt: Math.max(0, dueNow - paid), tr, pays: P.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 30) }; }
// Relevé bloqué : seulement si l'établissement l'a décidé (règle « bloq ») et qu'une tranche échue n'est pas payée.
function ecoBloq(D, fees) { return !!ecoRegle(D).bloq && !!fees && !!fees.late; }
// QCM : note sur 20 = bonnes réponses / nombre de questions.
function ecoQcmScore(Q, ans) { const A = Array.isArray(ans) ? ans : []; let ok = 0; Q.qs.forEach((q, i) => { if (Number(A[i]) === q.a && A[i] !== null && A[i] !== '') ok++; }); return { ok, n: Q.qs.length, score: Math.round(ok / Q.qs.length * 2000) / 100 }; }
// Action d'un étudiant (rendu de devoir, début / envoi de QCM, message au forum). R = { rendu, qrep, forum } de l'étudiant ; now en ms.
function ecoStuAct(D, ins, a, R, now, today) { const me = String(ins.id), mats = k => { const p = String(k || '').split('#'); return ecoPop(D, p[0], p[1]).indexOf(me) >= 0; };
  const findIn = (F, id) => { for (const k of Object.keys(D[F] || {})) { const x = (D[F][k] || []).find(y => y.id === id); if (x) return [k, x]; } return null; };
  if (a.act === 'rendu') { const f = findIn('dev', a.id); if (!f || !mats(f[0])) return 'bad'; const tx = String(a.txt || '').trim().slice(0, 2000); if (!tx && !a.fid && !a.data) return 'bad';
    const nowS = new Date(now + 3600e3).toISOString().slice(0, 16); R.rendu[a.id] = { txt: tx, fid: String(a.fid || '').slice(0, 40), fname: String(a.fname || '').slice(0, 120), ts: now, late: nowS > f[1].due }; if (a.data) R.rendu[a.id].data = a.data; return 'ok'; }
  if (a.act === 'qStart' || a.act === 'qSend') { const f = findIn('qcm', a.id); if (!f || !mats(f[0])) return 'bad'; const Q = f[1], r = R.qrep[a.id];
    if (a.act === 'qStart') { if (r) return 'already'; if (today < Q.from || today > Q.to) return 'closed'; R.qrep[a.id] = { start: now }; return 'ok'; }
    if (!r || r.end) return 'bad'; const sc = ecoQcmScore(Q, a.ans); R.qrep[a.id] = Object.assign(r, { end: now, ans: (Array.isArray(a.ans) ? a.ans : []).slice(0, Q.qs.length).map(z => z == null || z === '' ? null : Number(z)), late: now > r.start + Q.dur * 60000 + 60000 }, sc); return 'ok'; }
  if (a.act === 'forum') { if (!mats(a.k)) return 'bad'; const tx = String(a.txt || '').trim().slice(0, 600); if (!tx) return 'bad'; R.post = { id: a.pid || now, k: a.k, iid: me, name: ins.insName, txt: tx, ts: now }; return 'ok'; }
  return 'bad'; }
// Vue étudiant des devoirs et QCM d'une matière (sans les bonnes réponses tant que le QCM est ouvert).
function ecoWork(D, ins, key, R, now, today) { const me = String(ins.id), dn = D.dnote || {};
  const devs = ((D.dev || {})[key] || []).map(x => ({ id: x.id, title: x.title, txt: x.txt, due: x.due, by: x.by, mine: (R.rendu || {})[x.id] || null, grade: (dn[x.id] || {})[me] || null }));
  const qcms = ((D.qcm || {})[key] || []).map(Q => { const r = (R.qrep || {})[Q.id] || null, closed = today > Q.to, running = !!r && !r.end, left = running ? Math.max(0, r.start + Q.dur * 60000 - now) : 0;
    return { id: Q.id, title: Q.title, dur: Q.dur, from: Q.from, to: Q.to, n: Q.qs.length, by: Q.by, state: r ? (r.end ? 'done' : 'running') : today < Q.from ? 'soon' : closed ? 'closed' : 'open', left, start: r ? r.start : null,
      score: r && r.end ? r.score : null, ok: r && r.end ? r.ok : null, late: !!(r && r.late), qs: running || (r && r.end) || closed ? Q.qs.map((q, i) => ({ q: q.q, o: q.o, a: closed ? q.a : null, mine: r && r.ans ? r.ans[i] : null })) : [] }; });
  return { devs, qcms }; }
// Déclaration de paiement (étudiant ou parent) : en attente de vérification par la comptabilité.
function ecoDecl(D, ins, x, who, now) { const amt = Math.round(Number(x && x.amt)), date = String(x && x.date || ''), mode = ['mtn', 'om', 'bq', 'esp', 'autre'].indexOf(x && x.mode) >= 0 ? x.mode : 'mtn', ref = String(x && x.ref || '').trim().slice(0, 40);
  if (!(amt >= 100 && amt <= 1e8) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || ref.length < 3) return false; D.decl = D.decl || [];
  if (D.decl.filter(y => String(y.iid) === String(ins.id) && y.st === 'wait').length >= 5 || D.decl.some(y => y.ref === ref && y.st !== 'ko')) return false;
  D.decl.unshift({ id: now, iid: String(ins.id), amt, date, mode, ref, who: String(who || '').slice(0, 80), ts: now, st: 'wait' }); D.decl = D.decl.slice(0, 500); return true; }
// Alertes SMS / WhatsApp préparées après une opération (envoyées seulement quand un fournisseur est branché).
// Renvoie [{ tel, txt }] selon les réglages D.alert = { on, notes, abs, dev }.
function ecoAlerts(D, op, schoolName, nameOf) { if (Array.isArray(op) && op[0] === 'rapport') { const tel = String(op[1] || '').replace(/[^0-9+]/g, ''); return tel.length >= 8 ? [{ tel, txt: String(op[2] || '').slice(0, 3000) }] : []; }
  const A = D.alert || {}; if (!A.on || !Array.isArray(op)) return []; const k = op[0], out = [], sn0 = String(schoolName || '').trim(), sn = sn0.length > 32 ? sn0.slice(0, 30).replace(/\s+\S*$/, '') + '…' : sn0;
  const parsOf = iid => (D.par || []).filter(p => !p.off && p.tel && (p.kids || []).some(z => String(z) === String(iid)));
  const stu = iid => (D.ins || []).find(x => String(x.id) === String(iid)), subj = (cls, sid) => nameOf ? nameOf(cls, sid) : ((((D.mat || {})[cls]) || []).find(m => m[0] === sid) || [0, sid])[1];
  const add = (tel, txt) => { tel = String(tel || '').replace(/[^0-9+]/g, ''); if (tel.length >= 8 && !out.some(x => x.tel === tel && x.txt === txt)) out.push({ tel, txt: (sn ? sn + ' : ' : '') + txt }); };
  if (k === 'pubNotes' && op[2] && A.notes) { const p = String(op[1]).split('#'); ecoPop(D, p[0], p[1]).forEach(iid => { const x = stu(iid); if (!x) return; const t = 'notes publiées en ' + subj(p[0], p[1]) + '. Voir l’application Campus MLF.'; if (x.tel) add(x.tel, t); parsOf(iid).forEach(q => add(q.tel, 'notes publiées en ' + subj(p[0], p[1]) + ' pour ' + x.insName + '. Voir Campus MLF.')); }); }
  if (k === 'pres' && op[5] === 'A' && A.abs) { const x = stu(op[4]); if (x) parsOf(op[4]).forEach(q => add(q.tel, 'absence signalée pour ' + x.insName + ' en ' + subj(op[1], op[3]) + ' le ' + String(op[2]).split('-').reverse().join('/') + '.')); }
  if (k === 'dev' && A.dev) { const p = String(op[1]).split('#'), d = op[2] || {}; ecoPop(D, p[0], p[1]).forEach(iid => { const x = stu(iid); if (x && x.tel) add(x.tel, 'nouveau devoir en ' + subj(p[0], p[1]) + ' : ' + String(d.title || '').slice(0, 50) + ', à rendre avant le ' + String(d.due || '').replace('T', ' ').split(' ')[0].split('-').reverse().join('/') + '.'); }); }
  return out.slice(0, 400); }
// Date du jour au Cameroun (UTC+1), AAAA-MM-JJ.
function ecoDay(now) { return new Date((now || Date.now()) + 3600e3).toISOString().slice(0, 10); }
// Heures et vacations d'un mois (AAAA-MM) par enseignant : heures validées, à valider, pointages ouverts (départ non pointé), montant = heures validées × taux horaire.
function ecoVac(D, ym) { const out = (D.ens || []).filter(e => !e.off).map(e => ({ eid: e.id, name: e.name, vac: !!e.vac, taux: Math.max(0, Math.round(Number(e.taux) || 0)), hv: 0, hw: 0, open: 0, n: 0, amt: 0 }));
  (D.pointe || []).forEach(x => { if (x.del || String(x.date).slice(0, 7) !== ym) return; const r = out.find(y => y.eid === x.eid); if (!r) return; r.n++;
    if (x.val) r.hv += Number(x.hv) || 0; else if (x.out) r.hw += Number(x.h) || 0; else r.open++; });
  out.forEach(r => { r.hv = Math.round(r.hv * 100) / 100; r.hw = Math.round(r.hw * 100) / 100; r.amt = Math.round(r.hv * r.taux); }); return out; }
// Pilotage de l'établissement à une date : argent (encaissé, reste dû, retards, rentrées prévues), étudiants à relancer, filières, absences, décrochage, vacations.
// opt = { clsName(cls), filName(fk, cls), matsOf(cls) }.
function ecoPilot(D, today, opt) { opt = opt || {}; const cn = opt.clsName || (c => String(c).replace('|', ' · ')), fn = opt.filName || (fk => fk), matsOf = opt.matsOf || (c => ((D.mat || {})[c]) || []), R = ecoRegle(D);
  const T0 = Date.parse(today + 'T12:00:00Z'), ago = d => Math.round((T0 - Date.parse(String(d).slice(0, 10) + 'T12:00:00Z')) / 864e5), plus = k => new Date(T0 + k * 864e5).toISOString().slice(0, 10);
  const ins = (D.ins || []).filter(x => x.st === 'ok'), PAY = (D.frais || {}).pay || {}, G = {}, telOf = x => { const p = (D.par || []).find(q => !q.off && q.tel && (q.kids || []).some(z => String(z) === String(x.id))); return p ? p.tel : x.tel || ''; };
  const P = { today, from: plus(-6), n: ins.length, wait: (D.ins || []).filter(x => x.st === 'wait').length, got7: 0, gotAll: 0, rest: 0, lateAmt: 0, lateN: 0, dueNow: 0, paidDue: 0, tres30: 0, late: [], relance: [], fil: [], abs7: 0, ret7: 0, decro: [], weak: [], decl: (D.decl || []).filter(x => x.st === 'wait').length, notesMiss: 0, mats: 0, vac: [], vacDue: 0, vacW: 0, vacOpen: 0, feesOn: false };
  const st = {}; ins.forEach(x => { st[String(x.id)] = x; });
  ins.forEach(x => { const f = ecoFees(D, x, today), fk = String(x.cls).split('|')[0], g = G[fk] = G[fk] || { k: fk, name: fn(fk, x.cls), n: 0, due: 0, paid: 0, late: 0, A: 0, moyS: 0, moyN: 0, fail: 0 }; g.n++;
    (PAY[String(x.id)] || []).forEach(p => { if (p.del) return; P.gotAll += p.amt; const a = ago(p.date); if (a >= 0 && a < 7) P.got7 += p.amt; });
    if (!f.on) return; P.feesOn = true; const dueNow = f.tr.filter(t => t.due <= today).reduce((a, t) => a + t.amt, 0); P.dueNow += dueNow; P.paidDue += Math.min(f.paid, dueNow); g.due += dueNow; g.paid += Math.min(f.paid, dueNow); P.rest += f.rest;
    let cum = 0; f.tr.forEach(t => { const cov = Math.max(0, Math.min(t.amt, f.paid - cum)); cum += t.amt; if (t.due > today && t.due <= plus(30)) P.tres30 += t.amt - cov; });
    if (f.late) { P.lateN++; P.lateAmt += f.lateAmt; g.late++; const t1 = f.tr.find(t => t.st === 'late'), days = t1 ? ago(t1.due) : 0; P.late.push({ iid: x.id, name: x.insName, cls: x.cls, clsName: cn(x.cls), amt: f.lateAmt, days, tel: telOf(x) }); } });
  P.late.sort((a, b) => b.days > 60 && a.days <= 60 ? 1 : a.days > 60 && b.days <= 60 ? -1 : b.amt - a.amt || b.days - a.days); P.relance = P.late.filter(r => r.days > 60).slice(0, 10);
  const A30 = {}; Object.keys(D.pres || {}).forEach(k => { const p = k.split('#'), a = ago(p[1]); if (!(a >= 0 && a < 30)) return; const E = D.pres[k] || {};
    Object.keys(E).forEach(i => { if (i === '_' || !st[i]) return; if (E[i] === 'A') { A30[i] = (A30[i] || 0) + 1; if (a < 7) { P.abs7++; const g = G[String(st[i].cls).split('|')[0]]; if (g) g.A++; } } else if (E[i] === 'R' && a < 7) P.ret7++; }); });
  P.decro = Object.keys(A30).filter(i => A30[i] >= 3).map(i => ({ iid: st[i].id, name: st[i].insName, cls: st[i].cls, clsName: cn(st[i].cls), n: A30[i], tel: telOf(st[i]) })).sort((a, b) => b.n - a.n);
  [...new Set(ins.map(x => x.cls))].forEach(c => { const mats = matsOf(c) || [], cache = {}, g = G[String(c).split('|')[0]];
    mats.forEach(m => { P.mats++; const S = ecoSubj(D, c, m[0], cache); if (!Object.keys(S.moy).some(i => S.moy[i] != null)) P.notesMiss++; });
    ins.filter(x => x.cls === c).forEach(x => { let s = 0, w = 0; mats.forEach(m => { const v = ecoSubj(D, c, m[0], cache).moy[String(x.id)]; if (v != null) { s += v * (m[2] || 1); w += (m[2] || 1); } });
      if (!w) return; const moy = Math.round(s / w * 100) / 100; g.moyS += moy; g.moyN++; if (moy < R.seuil) g.fail++; if (moy < 8) P.weak.push({ iid: x.id, name: x.insName, clsName: cn(c), moy }); }); });
  P.weak.sort((a, b) => a.moy - b.moy);
  P.fil = Object.values(G).map(g => ({ k: g.k, name: g.name, n: g.n, taux: g.due ? Math.round(g.paid / g.due * 100) : null, moy: g.moyN ? Math.round(g.moyS / g.moyN * 100) / 100 : null, fail: g.fail, moyN: g.moyN, late: g.late, A: g.A }));
  const bad = P.fil.filter(g => (g.taux != null && g.taux < 80) || (g.moy != null && g.moy < R.seuil)).sort((a, b) => ((a.taux == null ? 100 : a.taux) + (a.moy == null ? 20 : a.moy) * 5) - ((b.taux == null ? 100 : b.taux) + (b.moy == null ? 20 : b.moy) * 5));
  P.worst = bad[0] || null; P.taux = P.dueNow ? Math.round(P.paidDue / P.dueNow * 100) : null; P.seuil = R.seuil;
  P.vac = ecoVac(D, today.slice(0, 7)); P.vac.forEach(v => { P.vacDue += v.amt; P.vacW += v.hw; P.vacOpen += v.open; });
  return P; }
// Montant lisible : 1 250 000 FCFA.
function ecoFcfa(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA'; }
// Texte du rapport du lundi (WhatsApp : *gras* et pictogrammes ; plain = SMS sans pictogrammes).
function ecoLundiTxt(P, schoolName, o) { o = o || {}; const EN = o.lang === 'EN', pl = !!o.plain, ic = x => pl ? '' : x + ' ', b = x => pl ? x : '*' + x + '*', m = ecoFcfa, d = s => String(s).split('-').reverse().join('/'), L = [];
  const n1 = x => String(x).replace('.', EN ? '.' : ',');
  L.push(b((EN ? 'Monday report' : 'Rapport du lundi') + ' — ' + schoolName)); L.push((EN ? 'Week from ' : 'Semaine du ') + d(P.from) + (EN ? ' to ' : ' au ') + d(P.today)); L.push('');
  L.push(ic('💰') + b(EN ? 'Money' : 'Argent'));
  L.push('• ' + (EN ? 'Collected this week: ' : 'Encaissé cette semaine : ') + m(P.got7)); L.push('• ' + (EN ? 'Collected since the start of the year: ' : 'Encaissé depuis la rentrée : ') + m(P.gotAll));
  if (P.feesOn) L.push('• ' + (EN ? 'Still due (whole year): ' : 'Reste dû (toute l’année) : ') + m(P.rest) + (P.lateN ? (EN ? ', of which ' + m(P.lateAmt) + ' overdue (' + P.lateN + ' students)' : ', dont ' + m(P.lateAmt) + ' déjà en retard (' + P.lateN + ' étudiant' + (P.lateN > 1 ? 's' : '') + ')') : (EN ? ', nothing overdue' : ', aucun retard')));
  else L.push('• ' + (EN ? 'Fees are not set up yet in the app.' : 'Les frais de scolarité ne sont pas encore saisis dans l’application.'));
  if (P.decl) L.push('• ' + (EN ? P.decl + ' Mobile Money payment(s) declared, to check by accounts.' : P.decl + ' paiement(s) Mobile Money déclaré(s), à vérifier par la comptabilité.'));
  L.push(''); L.push(ic('📞') + b(EN ? 'To call (unpaid for more than 60 days)' : 'À relancer (impayés de plus de 60 jours)'));
  if (!P.relance.length) L.push('• ' + (EN ? 'Nobody: no fee unpaid for more than 60 days.' : 'Personne : aucun impayé de plus de 60 jours.'));
  P.relance.forEach((r, i) => L.push((i + 1) + '. ' + r.name + ' (' + r.clsName + ') : ' + m(r.amt) + ', ' + r.days + (EN ? ' days' : ' jours') + (r.tel ? ' — ' + r.tel : '')));
  L.push(''); L.push(ic('⚠️') + b(EN ? 'Programme to watch' : 'Filière qui va mal'));
  if (!P.worst) L.push('• ' + (EN ? 'None: every programme is above 80 % of fees due and the pass mark.' : 'Aucune : toutes les filières sont au-dessus de 80 % des frais échus et de la moyenne.'));
  else { const w = P.worst, bits = []; if (w.taux != null) bits.push(EN ? w.taux + ' % of fees due collected' : w.taux + ' % des frais échus encaissés'); if (w.moy != null) bits.push((EN ? 'average ' : 'moyenne ') + n1(w.moy) + '/20' + (w.fail ? (EN ? ', ' + w.fail + ' below the pass mark' : ', ' + w.fail + ' sous la moyenne') : '')); L.push('• ' + w.name + ' : ' + bits.join(', ') + '.'); }
  L.push(''); L.push(ic('🎓') + b(EN ? 'Attendance' : 'Absences'));
  L.push('• ' + (EN ? P.abs7 + ' unexcused absence(s) and ' + P.ret7 + ' late arrival(s) this week.' : P.abs7 + ' absence(s) non justifiée(s) et ' + P.ret7 + ' retard(s) cette semaine.'));
  if (P.decro.length) L.push('• ' + (EN ? P.decro.length + ' student(s) dropping out (3+ absences in 30 days): ' : P.decro.length + ' étudiant(s) en décrochage (3 absences ou plus en 30 jours) : ') + P.decro.slice(0, 5).map(x => x.name).join(', ') + '.');
  L.push(''); L.push(ic('📅') + b(EN ? 'Expected cash (next 30 days)' : 'Trésorerie prévue (30 prochains jours)'));
  L.push('• ' + (EN ? 'Expected fee income: ' : 'Rentrées attendues (tranches à échéance) : ') + m(P.tres30));
  L.push('• ' + (EN ? 'Part-time teaching to pay this month: ' : 'Vacations du mois à payer : ') + m(P.vacDue) + (P.vacW ? (EN ? ' (+ ' + n1(P.vacW) + ' h to validate)' : ' (+ ' + n1(P.vacW) + ' h à valider)') : ''));
  L.push(''); L.push(EN ? 'Sent by Campus MLF' : 'Envoyé par Campus MLF'); return L.join('\n'); }
