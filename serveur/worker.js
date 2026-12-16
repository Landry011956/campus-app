// Campus — petit serveur (Cloudflare Worker)
// Rôles : 1) assistant IA gratuit (Gemini, secours Groq facultatif)
//         2) annonces de classe publiées uniquement par les délégués (codes)
//         3) page /admin pour créer ou retirer les codes délégués
// Réglages (Settings > Variables and Secrets) :
//   GEMINI_API_KEY  (secret, obligatoire)   ADMIN_KEY (secret, obligatoire)
//   GROQ_API_KEY    (secret, facultatif)    GEMINI_MODEL, GROQ_MODEL (texte, facultatif)
//   USER_DAILY (10)  IP_DAILY (150)  GLOBAL_DAILY (800)  ALLOWED_ORIGINS
// Liaison base de données : D1 (n'importe quel nom de variable).
// 4) comptes étudiants : téléphone ou email + mot de passe (/auth/...)
// 5) espace établissement : codes école (créés dans /admin), données publiques
//    (annonces, emplois du temps, documents) et privées (inscriptions, notes, enseignants) (/ecole)
//    codes enseignant et administration (créés par l'école) ; connexion par mot de passe personnel après activation avec le code (/ecole/acces) ;
//    étudiant = numéro + mot de passe, enseignant / administration = code + mot de passe ; notes pondérées par l'enseignant (/ecole/moi)
//    fichiers de cours jusqu'à 1,9 Mo stockés dans D1 (table fichiers, 300 Mo max par école) (/ecole/fichier)
//    travail en ligne : devoirs rendus (fichier ou texte), QCM chronométrés notés par le serveur, forum par matière (/ecole/etu, /ecole/forum)
//    pilotage du promoteur : rapport du lundi (file d'attente + envoi programmé par Cron), pointage QR des enseignants et vacations, reçus de paiement vérifiables (/ecole/recu, /verif)
//    alertes SMS / WhatsApp préparées en file d'attente (aucun envoi tant qu'aucun fournisseur n'est branché) ; paiements Mobile Money déclarés par l'étudiant ou le parent puis validés par la comptabilité (/ecole/decl)
//    vie scolaire : rôles de l'administration (direction, scolarité, chef de département, comptable, surveillant), parents, présences, frais de scolarité

const CLASSES = [["y1-maths|L1", "Yaoundé I · Faculté des sciences · Mathématiques · L1"], ["y1-maths|L2", "Yaoundé I · Faculté des sciences · Mathématiques · L2"], ["y1-maths|L3", "Yaoundé I · Faculté des sciences · Mathématiques · L3"], ["y1-maths|M1", "Yaoundé I · Faculté des sciences · Mathématiques · M1"], ["y1-maths|M2", "Yaoundé I · Faculté des sciences · Mathématiques · M2"], ["y1-phys|L1", "Yaoundé I · Faculté des sciences · Physique · L1"], ["y1-phys|L2", "Yaoundé I · Faculté des sciences · Physique · L2"], ["y1-phys|L3", "Yaoundé I · Faculté des sciences · Physique · L3"], ["y1-phys|M1", "Yaoundé I · Faculté des sciences · Physique · M1"], ["y1-phys|M2", "Yaoundé I · Faculté des sciences · Physique · M2"], ["y1-info|L1", "Yaoundé I · Faculté des sciences · Informatique · L1"], ["y1-info|L2", "Yaoundé I · Faculté des sciences · Informatique · L2"], ["y1-info|L3", "Yaoundé I · Faculté des sciences · Informatique · L3"], ["y1-info|M1", "Yaoundé I · Faculté des sciences · Informatique · M1"], ["y1-info|M2", "Yaoundé I · Faculté des sciences · Informatique · M2"], ["y1-bio|L1", "Yaoundé I · Faculté des sciences · Biosciences · L1"], ["y1-bio|L2", "Yaoundé I · Faculté des sciences · Biosciences · L2"], ["y1-bio|L3", "Yaoundé I · Faculté des sciences · Biosciences · L3"], ["y1-bio|M1", "Yaoundé I · Faculté des sciences · Biosciences · M1"], ["y1-bio|M2", "Yaoundé I · Faculté des sciences · Biosciences · M2"], ["y1-chim|L1", "Yaoundé I · Faculté des sciences · Chimie · L1"], ["y1-chim|L2", "Yaoundé I · Faculté des sciences · Chimie · L2"], ["y1-chim|L3", "Yaoundé I · Faculté des sciences · Chimie · L3"], ["y1-chim|M1", "Yaoundé I · Faculté des sciences · Chimie · M1"], ["y1-chim|M2", "Yaoundé I · Faculté des sciences · Chimie · M2"], ["enspy-msp|Niveau 1", "ENSPY · Mathématiques et sciences physiques (MSP), niveaux 1 et 2 · Niveau 1"], ["enspy-msp|Niveau 2", "ENSPY · Mathématiques et sciences physiques (MSP), niveaux 1 et 2 · Niveau 2"], ["enspy-gi|Niveau 3", "ENSPY · Génie informatique (niveaux 3 à 5) · Niveau 3"], ["enspy-gi|Niveau 4", "ENSPY · Génie informatique (niveaux 3 à 5) · Niveau 4"], ["enspy-gi|Niveau 5", "ENSPY · Génie informatique (niveaux 3 à 5) · Niveau 5"], ["enspy-gc|Niveau 3", "ENSPY · Génie civil et urbain (niveaux 3 à 5) · Niveau 3"], ["enspy-gc|Niveau 4", "ENSPY · Génie civil et urbain (niveaux 3 à 5) · Niveau 4"], ["enspy-gc|Niveau 5", "ENSPY · Génie civil et urbain (niveaux 3 à 5) · Niveau 5"], ["enspy-ge|Niveau 3", "ENSPY · Génie électrique et télécommunications (niveaux 3 à 5) · Niveau 3"], ["enspy-ge|Niveau 4", "ENSPY · Génie électrique et télécommunications (niveaux 3 à 5) · Niveau 4"], ["enspy-ge|Niveau 5", "ENSPY · Génie électrique et télécommunications (niveaux 3 à 5) · Niveau 5"], ["enspy-gim|Niveau 3", "ENSPY · Génie industriel et mécanique (niveaux 3 à 5) · Niveau 3"], ["enspy-gim|Niveau 4", "ENSPY · Génie industriel et mécanique (niveaux 3 à 5) · Niveau 4"], ["enspy-gim|Niveau 5", "ENSPY · Génie industriel et mécanique (niveaux 3 à 5) · Niveau 5"], ["enspy-mai|Niveau 3", "ENSPY · Modélisation et applications industrielles (data science et IA) (niveaux 3 à 5) · Niveau 3"], ["enspy-mai|Niveau 4", "ENSPY · Modélisation et applications industrielles (data science et IA) (niveaux 3 à 5) · Niveau 4"], ["enspy-mai|Niveau 5", "ENSPY · Modélisation et applications industrielles (data science et IA) (niveaux 3 à 5) · Niveau 5"], ["enspy-met|Niveau 3", "ENSPY · Météorologie (niveaux 3 à 5) · Niveau 3"], ["enspy-met|Niveau 4", "ENSPY · Météorologie (niveaux 3 à 5) · Niveau 4"], ["enspy-met|Niveau 5", "ENSPY · Météorologie (niveaux 3 à 5) · Niveau 5"], ["ens-maths|Niveau 1", "ENS Yaoundé · Département de mathématiques · Niveau 1"], ["ens-maths|Niveau 2", "ENS Yaoundé · Département de mathématiques · Niveau 2"], ["ens-maths|Niveau 3", "ENS Yaoundé · Département de mathématiques · Niveau 3"], ["ens-maths|Niveau 4", "ENS Yaoundé · Département de mathématiques · Niveau 4"], ["ens-maths|Niveau 5", "ENS Yaoundé · Département de mathématiques · Niveau 5"], ["ens-phys|Niveau 1", "ENS Yaoundé · Département de physique · Niveau 1"], ["ens-phys|Niveau 2", "ENS Yaoundé · Département de physique · Niveau 2"], ["ens-phys|Niveau 3", "ENS Yaoundé · Département de physique · Niveau 3"], ["ens-phys|Niveau 4", "ENS Yaoundé · Département de physique · Niveau 4"], ["ens-phys|Niveau 5", "ENS Yaoundé · Département de physique · Niveau 5"], ["ens-info|Niveau 1", "ENS Yaoundé · Département d’informatique · Niveau 1"], ["ens-info|Niveau 2", "ENS Yaoundé · Département d’informatique · Niveau 2"], ["ens-info|Niveau 3", "ENS Yaoundé · Département d’informatique · Niveau 3"], ["ens-info|Niveau 4", "ENS Yaoundé · Département d’informatique · Niveau 4"], ["ens-info|Niveau 5", "ENS Yaoundé · Département d’informatique · Niveau 5"], ["ens-bio|Niveau 1", "ENS Yaoundé · Département de biosciences · Niveau 1"], ["ens-bio|Niveau 2", "ENS Yaoundé · Département de biosciences · Niveau 2"], ["ens-bio|Niveau 3", "ENS Yaoundé · Département de biosciences · Niveau 3"], ["ens-bio|Niveau 4", "ENS Yaoundé · Département de biosciences · Niveau 4"], ["ens-bio|Niveau 5", "ENS Yaoundé · Département de biosciences · Niveau 5"], ["ens-chim|Niveau 1", "ENS Yaoundé · Département de chimie · Niveau 1"], ["ens-chim|Niveau 2", "ENS Yaoundé · Département de chimie · Niveau 2"], ["ens-chim|Niveau 3", "ENS Yaoundé · Département de chimie · Niveau 3"], ["ens-chim|Niveau 4", "ENS Yaoundé · Département de chimie · Niveau 4"], ["ens-chim|Niveau 5", "ENS Yaoundé · Département de chimie · Niveau 5"], ["dla-maths|L1", "Douala · Faculté des sciences · Mathématiques · L1"], ["dla-maths|L2", "Douala · Faculté des sciences · Mathématiques · L2"], ["dla-maths|L3", "Douala · Faculté des sciences · Mathématiques · L3"], ["dla-maths|M1", "Douala · Faculté des sciences · Mathématiques · M1"], ["dla-maths|M2", "Douala · Faculté des sciences · Mathématiques · M2"], ["dla-phys|L1", "Douala · Faculté des sciences · Physique · L1"], ["dla-phys|L2", "Douala · Faculté des sciences · Physique · L2"], ["dla-phys|L3", "Douala · Faculté des sciences · Physique · L3"], ["dla-phys|M1", "Douala · Faculté des sciences · Physique · M1"], ["dla-phys|M2", "Douala · Faculté des sciences · Physique · M2"], ["dla-info|L1", "Douala · Faculté des sciences · Informatique · L1"], ["dla-info|L2", "Douala · Faculté des sciences · Informatique · L2"], ["dla-info|L3", "Douala · Faculté des sciences · Informatique · L3"], ["dla-info|M1", "Douala · Faculté des sciences · Informatique · M1"], ["dla-info|M2", "Douala · Faculté des sciences · Informatique · M2"], ["dla-bio|L1", "Douala · Faculté des sciences · Biosciences · L1"], ["dla-bio|L2", "Douala · Faculté des sciences · Biosciences · L2"], ["dla-bio|L3", "Douala · Faculté des sciences · Biosciences · L3"], ["dla-bio|M1", "Douala · Faculté des sciences · Biosciences · M1"], ["dla-bio|M2", "Douala · Faculté des sciences · Biosciences · M2"], ["dla-chim|L1", "Douala · Faculté des sciences · Chimie · L1"], ["dla-chim|L2", "Douala · Faculté des sciences · Chimie · L2"], ["dla-chim|L3", "Douala · Faculté des sciences · Chimie · L3"], ["dla-chim|M1", "Douala · Faculté des sciences · Chimie · M1"], ["dla-chim|M2", "Douala · Faculté des sciences · Chimie · M2"]];
const CLASS_KEYS = new Set(CLASSES.map(c => c[0]));
const SCHOOLS = [['isd', 'Institut supérieur de démonstration (exemple)']];
const SCHOOL_CLASSES = SCHOOLS.map(x => ['ecole:' + x[0], 'Établissement · ' + x[1]]);
const ADMIN_KEYS = new Set(CLASS_KEYS); SCHOOL_CLASSES.forEach(c => ADMIN_KEYS.add(c[0]));
const DEFAULT_ORIGINS = 'https://landry011956.github.io,http://localhost:8000,http://127.0.0.1:8000';

const SYSTEM = `Tu es l'assistant d'étude de Campus, une application pour les étudiants des universités et grandes écoles du Cameroun (Université de Yaoundé I, ENSPY, ENS Yaoundé, Université de Douala).
Règles :
- Réponds dans la langue demandée (FR = français, EN = anglais), avec des mots simples, en 250 mots au plus.
- Pour un exercice ou un calcul : donne d'abord un indice et la méthode, étape par étape ; la solution complète seulement si l'étudiant la demande. Pour une question d'information ou d'orientation : réponds directement, sans rubrique « Indice ».
- Pour les écoles, concours et procédures d'admission, rappelle de vérifier sur le site officiel, car les règles changent.
- Écris TOUTES les formules mathématiques en LaTeX : $...$ dans le texte, $$...$$ pour une formule isolée. Jamais de formule en texte brut.
- Si tu n'es pas sûr, dis-le. N'invente ni dates d'examen, ni contenus de cours précis, ni noms d'enseignants.
- Reste sur les études, l'organisation du travail et l'orientation. Pour toute autre demande, recentre poliment.
- Ne demande jamais de données personnelles.`;

let ready = null;
async function init(env) {
  if (!ready) ready = env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS usage (day TEXT, k TEXT, n INTEGER, PRIMARY KEY (day, k))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS delegues (code TEXT PRIMARY KEY, cls TEXT, name TEXT, created INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ann (id INTEGER PRIMARY KEY AUTOINCREMENT, cls TEXT, text TEXT, by TEXT, code TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS ann_cls ON ann (cls, ts)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, phone TEXT UNIQUE, name TEXT, salt TEXT, hash TEXT, data TEXT, created INTEGER, seen INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, uid INTEGER, created INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS sessions_uid ON sessions (uid)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ecole (id TEXT PRIMARY KEY, pub TEXT, priv TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS fichiers (id TEXT PRIMARY KEY, ecole TEXT, name TEXT, mime TEXT, size INTEGER, data BLOB, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ecopw (k TEXT PRIMARY KEY, salt TEXT, hash TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ecosess (token TEXT PRIMARY KEY, cred TEXT, created INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS releves (code TEXT PRIMARY KEY, k TEXT, snap TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS travaux (k TEXT PRIMARY KEY, ecole TEXT, kind TEXT, iid TEXT, data TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS travaux_e ON travaux (ecole, kind)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS forum (id TEXT PRIMARY KEY, ecole TEXT, k TEXT, data TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS alertes (id TEXT PRIMARY KEY, ecole TEXT, tel TEXT, txt TEXT, st TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS alertes_e ON alertes (ecole, ts)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS forum_k ON forum (ecole, k, ts)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS releves_k ON releves (k)')
  ]).catch(e => { ready = null; throw e; });
  return ready;
}

function cors(req, env) {
  const o = req.headers.get('Origin') || '';
  const ok = (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(',').map(s => s.trim()).includes(o) || /^https:\/\/([a-z0-9-]+\.)?campus-app(-[a-z0-9]+)?\.pages\.dev$/.test(o) || /^https:\/\/campus-app(-[a-z0-9]+)?\.campusapp1998\.workers\.dev$/.test(o);
  return { 'Access-Control-Allow-Origin': ok ? o : 'null', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Code, X-Name', 'Vary': 'Origin' };
}
const json = (data, status, h) => new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, h || {}) });
const today = () => new Date().toISOString().slice(0, 10);
const num = (v, d) => { const n = parseInt(v, 10); return n > 0 ? n : d; };

async function bump(env, k) {
  const r = await env.DB.prepare('INSERT INTO usage (day, k, n) VALUES (?, ?, 1) ON CONFLICT (day, k) DO UPDATE SET n = n + 1 RETURNING n').bind(today(), k).first();
  return r ? r.n : 1;
}
async function count(env, k) {
  const r = await env.DB.prepare('SELECT n FROM usage WHERE day = ? AND k = ?').bind(today(), k).first();
  return r ? r.n : 0;
}

async function callGemini(env, sys, contents) {
  const models = [...new Set([env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.5-flash-lite'].filter(Boolean))];
  let last = '';
  for (const m of models) {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': String(env.GEMINI_API_KEY || '').trim() },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents, generationConfig: { temperature: 0.4, maxOutputTokens: 900 } })
    });
    if (r.ok) {
      const d = await r.json();
      const t = (((d.candidates || [])[0] || {}).content || {}).parts;
      const text = (t || []).map(p => p.text || '').join('').trim();
      if (text) return text;
      last = 'vide';
    } else last = r.status + ' ' + (await r.text()).slice(0, 200);
    if (!(last.startsWith('404') || last.startsWith('400'))) break;
  }
  console.log('gemini error', last);
  throw new Error('gemini ' + last);
}
async function callGroq(env, sys, contents) {
  const msgs = [{ role: 'system', content: sys }].concat(contents.map(c => ({ role: c.role === 'model' ? 'assistant' : 'user', content: c.parts[0].text })));
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + env.GROQ_API_KEY },
    body: JSON.stringify({ model: env.GROQ_MODEL || 'llama-3.3-70b-versatile', messages: msgs, temperature: 0.4, max_tokens: 900 })
  });
  if (!r.ok) throw new Error('groq ' + r.status);
  const d = await r.json();
  return ((d.choices || [])[0] || {}).message.content.trim();
}

async function ask(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const q = String(b.q || '').trim().slice(0, 1000);
  const lang = b.lang === 'EN' ? 'EN' : 'FR';
  let dev = String(b.device || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 40);
  const acct = b.token ? await userOf(env, b.token) : null;
  if (acct) dev = 'u' + acct.id;
  if (!q || dev.length < 2) return json({ error: 'bad_request' }, 400, h);
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  const uMax = num(env.USER_DAILY, 10), iMax = num(env.IP_DAILY, 150), gMax = num(env.GLOBAL_DAILY, 800);
  const [u, i, g] = await Promise.all([count(env, 'dev:' + dev), count(env, 'ip:' + ip), count(env, 'all')]);
  if (u >= uMax) return json({ error: 'user_limit', left: 0, max: uMax }, 429, h);
  if (i >= iMax || g >= gMax) return json({ error: 'busy', left: uMax - u, max: uMax }, 429, h);
  const c = b.ctx || {};
  const ctx = ['Langue de réponse : ' + lang, c.inst && 'Établissement : ' + String(c.inst).slice(0, 120), c.fil && 'Filière : ' + String(c.fil).slice(0, 160), c.level && 'Niveau : ' + String(c.level).slice(0, 20), c.subject && 'Matière ouverte : ' + String(c.subject).slice(0, 80)].filter(Boolean).join('\n');
  const contents = [];
  (Array.isArray(b.history) ? b.history.slice(-2) : []).forEach(m => {
    if (m && m.q && m.a) { contents.push({ role: 'user', parts: [{ text: String(m.q).slice(0, 600) }] }); contents.push({ role: 'model', parts: [{ text: String(m.a).slice(0, 1200) }] }); }
  });
  const img = typeof b.img === 'string' ? b.img.replace(/\s/g, '') : '';
  const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(b.mime) ? b.mime : 'image/jpeg';
  if (img && (img.length > 2500000 || !/^[A-Za-z0-9+/=]+$/.test(img))) return json({ error: 'too_big' }, 413, h);
  if (img) contents.length = 0;
  contents.push({ role: 'user', parts: img ? [{ text: q }, { inline_data: { mime_type: mime, data: img } }] : [{ text: q }] });
  const sys = SYSTEM + '\n\nContexte de l\'étudiant :\n' + ctx;
  let a;
  try { a = await callGemini(env, sys, contents); }
  catch (e) {
    if (!env.GROQ_API_KEY || img) return json({ error: 'ai_down', left: uMax - u, max: uMax }, 503, h);
    try { a = await callGroq(env, sys, contents); } catch (e2) { return json({ error: 'ai_down', left: uMax - u, max: uMax }, 503, h); }
  }
  const [nu] = await Promise.all([bump(env, 'dev:' + dev), bump(env, 'ip:' + ip), bump(env, 'all')]);
  return json({ a, left: Math.max(0, uMax - nu), max: uMax }, 200, h);
}


// ---------- Comptes étudiants ----------
const b64 = u8 => btoa(String.fromCharCode(...u8));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function hashPass(pass, saltB64) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64(saltB64), iterations: 20000 }, key, 256);
  return b64(new Uint8Array(bits));
}
function normId(p) {
  const v = String(p || '').trim().toLowerCase();
  if (v.includes('@')) return /^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/.test(v) && v.length <= 120 ? v : '';
  return normPhone(v);
}
function normPhone(p) {
  let d = String(p || '').replace(/[^0-9]/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.length === 9 && /^[26]/.test(d)) d = '237' + d;
  return d.length >= 9 && d.length <= 15 ? d : '';
}
function newToken() { return b64(crypto.getRandomValues(new Uint8Array(24))).replace(/[+/=]/g, c => ({ '+': '-', '/': '_', '=': '' })[c]); }
async function userOf(env, token) {
  token = String(token || '');
  if (token.length < 20) return null;
  return env.DB.prepare('SELECT u.id, u.phone, u.name, u.data FROM sessions s JOIN users u ON u.id = s.uid WHERE s.token = ?').bind(token).first();
}
async function startSession(env, uid) {
  const token = newToken();
  await env.DB.prepare('INSERT INTO sessions (token, uid, created) VALUES (?, ?, ?)').bind(token, uid, Date.now()).run();
  await env.DB.prepare('UPDATE users SET seen = ? WHERE id = ?').bind(Date.now(), uid).run();
  return token;
}
const shown = x => String(x).includes('@') ? x : '+' + x;
const pub = u => ({ name: u.name, phone: shown(u.phone), data: u.data ? JSON.parse(u.data) : null });
async function auth(req, env, h, action) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if (action === 'signup' || action === 'login') {
    if ((await count(env, 'auth:' + ip)) >= 40) return json({ error: 'busy' }, 429, h);
    const phone = normId(b.phone), pass = String(b.password || '');
    if (!phone) return json({ error: 'bad_phone' }, 400, h);
    if (pass.length < 6 || pass.length > 100) return json({ error: 'bad_password' }, 400, h);
    if (action === 'signup') {
      const name = String(b.name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      if (name.length < 2) return json({ error: 'bad_name' }, 400, h);
      if (await env.DB.prepare('SELECT id FROM users WHERE phone = ?').bind(phone).first()) return json({ error: 'exists' }, 409, h);
      if ((await bump(env, 'signup:' + ip)) > 15) return json({ error: 'busy' }, 429, h);
      const salt = b64(crypto.getRandomValues(new Uint8Array(16))), hash = await hashPass(pass, salt);
      const data = b.data && typeof b.data === 'object' ? JSON.stringify(b.data).slice(0, 60000) : null;
      const r = await env.DB.prepare('INSERT INTO users (phone, name, salt, hash, data, created, seen) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id').bind(phone, name, salt, hash, data, Date.now(), Date.now()).first();
      const token = await startSession(env, r.id);
      return json({ token, user: { name, phone: shown(phone), data: b.data || null } }, 200, h);
    }
    const u = await env.DB.prepare('SELECT id, phone, name, salt, hash, data FROM users WHERE phone = ?').bind(phone).first();
    if (!u || !same(await hashPass(pass, u.salt), u.hash)) { await bump(env, 'auth:' + ip); return json({ error: 'bad_login' }, 403, h); }
    const token = await startSession(env, u.id);
    return json({ token, user: pub(u) }, 200, h);
  }
  const u = await userOf(env, b.token);
  if (!u) return json({ error: 'no_session' }, 401, h);
  if (action === 'me') return json({ user: pub(u) }, 200, h);
  if (action === 'save') {
    const data = JSON.stringify(b.data || {});
    if (data.length > 60000) return json({ error: 'too_big' }, 413, h);
    await env.DB.prepare('UPDATE users SET data = ?, seen = ? WHERE id = ?').bind(data, Date.now(), u.id).run();
    return json({ ok: true }, 200, h);
  }
  if (action === 'password') {
    const np = String(b.newPassword || '');
    if (np.length < 6 || np.length > 100) return json({ error: 'bad_password' }, 400, h);
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    await env.DB.batch([env.DB.prepare('UPDATE users SET salt = ?, hash = ? WHERE id = ?').bind(salt, await hashPass(np, salt), u.id), env.DB.prepare('DELETE FROM sessions WHERE uid = ? AND token != ?').bind(u.id, String(b.token))]);
    return json({ ok: true }, 200, h);
  }
  if (action === 'logout') { await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(String(b.token)).run(); return json({ ok: true }, 200, h); }
  return json({ error: 'not_found' }, 404, h);
}

async function delegue(env, code) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length < 6) return null;
  return env.DB.prepare('SELECT code, cls, name FROM delegues WHERE code = ?').bind(code).first();
}

async function annGet(url, env, h) {
  const cls = url.searchParams.get('c') || '';
  if (!CLASS_KEYS.has(cls)) return json({ items: [] }, 200, h);
  const r = await env.DB.prepare('SELECT id, text, by, ts FROM ann WHERE cls = ? ORDER BY ts DESC LIMIT 20').bind(cls).all();
  return json({ items: r.results || [] }, 200, Object.assign({ 'Cache-Control': 'no-store' }, h));
}
async function annPost(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const d = await delegue(env, b.code);
  if (!d) return json({ error: 'bad_code' }, 403, h);
  if (b.del) {
    await env.DB.prepare('DELETE FROM ann WHERE id = ? AND cls = ?').bind(Number(b.del) || 0, d.cls).run();
    return json({ ok: true }, 200, h);
  }
  const text = String(b.text || '').trim().slice(0, 280);
  if (!text) return json({ error: 'bad_request' }, 400, h);
  if ((await bump(env, 'ann:' + d.code)) > 20) return json({ error: 'busy' }, 429, h);
  await env.DB.prepare('INSERT INTO ann (cls, text, by, code, ts) VALUES (?, ?, ?, ?, ?)').bind(d.cls, text, d.name, d.code, Date.now()).run();
  return json({ ok: true }, 200, h);
}
async function me(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if ((await count(env, 'try:' + ip)) >= 20) return json({ error: 'busy' }, 429, h);
  const d = await delegue(env, b.code);
  if (!d) { await bump(env, 'try:' + ip); return json({ error: 'bad_code' }, 403, h); }
  const c = CLASSES.find(x => x[0] === d.cls);
  return json({ cls: d.cls, label: c ? c[1] : d.cls, name: d.name }, 200, h);
}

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
const ecoParse = x => { try { return x ? JSON.parse(x) : null; } catch (e) { return null; } };
async function teacherOf(env, code) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length < 6) return null;
  const r = await env.DB.prepare('SELECT id, pub, priv FROM ecole').all();
  for (const row of r.results || []) { const priv = ecoParse(row.priv) || {}, e = (priv.ens || []).find(x => x.code === code && !x.off), a = (priv.adm || []).find(x => x.code === code); if (e || a) return { row, pub: ecoParse(row.pub) || {}, priv, ens: e || null, adm: e ? null : a }; }
  return null;
}
async function stuOf(env, s, mat, code) {
  const r = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(String(s || '')).first();
  const pub = r && ecoParse(r.pub) || {}, priv = r && ecoParse(r.priv) || {};
  mat = String(mat || '').toUpperCase().replace(/\s+/g, '');
  const ins = mat && (priv.ins || []).find(x => String(x.mat || '').toUpperCase() === mat && x.st === 'ok' && (code == null || x.code === code));
  return ins ? { pub, priv, ins } : null;
}
function ecoDfor(pub, priv) { return { ins: priv.ins || [], notes: priv.notes || {}, npub: priv.npub || {}, pond: pub.pond || {}, mat: pub.mat || {}, regle: pub.regle || {}, pres: priv.pres || {}, frais: priv.frais || {} }; }
const ecoToday = () => new Date(Date.now() + 3600e3).toISOString().slice(0, 10);
function stuRep(S) { const D = ecoDfor(S.pub, S.priv), mats = (S.pub.mat || {})[S.ins.cls] || [], nameOf = (c, sid) => ((((S.pub.mat || {})[c]) || []).find(m => m[0] === sid) || [0, sid])[1];
  const reps = [0, 1, 2].map(sem => ecoReport(D, S.ins.cls, S.ins.id, mats, { sem, pubOnly: true })), fees = ecoFees(D, S.ins, ecoToday());
  return { rep: reps[0], reps, abs: ecoAbs(D, S.ins.id, nameOf), fees, bloq: ecoBloq(D, fees), momo: S.pub.momo || null, decl: (S.priv.decl || []).filter(x => x.iid === String(S.ins.id)).slice(0, 10) }; }
// Travaux d'un étudiant : rendus et QCM stockés à part (table travaux), un enregistrement par étudiant et par devoir / QCM.
async function stuRecs(env, sid, iid) { const r = await env.DB.prepare('SELECT kind, data FROM travaux WHERE ecole = ? AND iid = ?').bind(sid, String(iid)).all(), R = { rendu: {}, qrep: {} };
  (r.results || []).forEach(x => { const d = ecoParse(x.data); if (d && d.id != null) (x.kind === 'rendu' ? R.rendu : R.qrep)[d.id] = d.v; }); return R; }
function stuWorkAll(S, R) { const D = Object.assign(ecoDfor(S.pub, S.priv), { dev: S.priv.dev || {}, qcm: S.priv.qcm || {}, dnote: S.priv.dnote || {} }), now = Date.now(), td = ecoToday(), out = {};
  ecoMatsFor(S.ins, c => (S.pub.mat || {})[c] || [], 0).forEach(m => { const k = m[4] + '#' + m[0]; out[k] = ecoWork(D, S.ins, k, R, now, td); }); return out; }
async function ecoleEtu(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const c = String(await credOf(env, b.code) || '').split('|'), S = c[0] === 'etu' ? await stuOf(env, c[1], c[2], c[3]) : null;
  if (!S) return json({ error: 'bad_session' }, 403, h);
  if ((await bump(env, 'etu:' + c[1] + ':' + S.ins.id)) > 300) return json({ error: 'busy' }, 429, h);
  const sid = c[1], R = await stuRecs(env, sid, S.ins.id), D = Object.assign(ecoDfor(S.pub, S.priv), { dev: S.priv.dev || {}, qcm: S.priv.qcm || {} }), now = Date.now();
  const a = { act: String(b.act || ''), id: b.id, txt: b.txt, fid: b.fid, fname: b.fname, ans: b.ans, k: b.k }, res = ecoStuAct(D, S.ins, a, R, now, ecoToday());
  if (res !== 'ok') return json({ error: res }, res === 'bad' ? 400 : 409, h);
  if (a.act === 'forum') await env.DB.prepare('INSERT INTO forum (id, ecole, k, data, ts) VALUES (?, ?, ?, ?, ?)').bind(newCode() + newCode(), sid, String(a.k), JSON.stringify(R.post), now).run();
  else { const kind = a.act === 'rendu' ? 'rendu' : 'qrep', v = (kind === 'rendu' ? R.rendu : R.qrep)[a.id];
    await env.DB.prepare('INSERT INTO travaux (k, ecole, kind, iid, data, ts) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (k) DO UPDATE SET data = excluded.data, ts = excluded.ts').bind(sid + '|' + kind + '|' + a.id + '|' + S.ins.id, sid, kind, String(S.ins.id), JSON.stringify({ id: a.id, v }), now).run(); }
  return json({ ok: true, work: stuWorkAll(S, R) }, 200, h);
}
// Forum d'une matière : étudiants de la matière, ses enseignants et l'administration (sauf comptable et surveillant).
async function ecoleForum(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const k = String(b.k || ''), p = k.split('#'); if (p.length !== 2 || !p[1]) return json({ error: 'bad_request' }, 400, h);
  const c = String(await credOf(env, b.code) || '').split('|'); let sid = null, who = null, staff = false;
  if (c[0] === 'etu') { const S = await stuOf(env, c[1], c[2], c[3]); if (S && ecoPop(ecoDfor(S.pub, S.priv), p[0], p[1]).indexOf(String(S.ins.id)) >= 0) { sid = c[1]; who = { iid: String(S.ins.id), name: S.ins.insName }; } }
  else if (c[0] === 'staff') { const d = await delegue(env, c[1]); if (d && String(d.cls).indexOf('ecole:') === 0) { sid = d.cls.slice(6); who = { name: 'Administration' }; staff = true; }
    else { const T = await teacherOf(env, c[1]); if (T && T.ens && (T.ens.cours || []).includes(k)) { sid = T.row.id; who = { name: T.ens.name }; staff = true; }
      else if (T && T.adm) { const rl = T.adm.role || 'dir'; if (rl === 'dir' || rl === 'scol' || (rl === 'dept' && T.adm.dep && p[0].indexOf(T.adm.dep + '|') === 0)) { sid = T.row.id; who = { name: T.adm.name }; staff = true; } } } }
  if (!sid) return json({ error: 'bad_session' }, 403, h);
  if (b.act === 'post') { if ((await bump(env, 'fo:' + sid + ':' + (who.iid || who.name))) > 120) return json({ error: 'busy' }, 429, h);
    const tx = String(b.txt || '').trim().slice(0, 600); if (!tx) return json({ error: 'bad_request' }, 400, h);
    await env.DB.prepare('INSERT INTO forum (id, ecole, k, data, ts) VALUES (?, ?, ?, ?, ?)').bind(newCode() + newCode(), sid, k, JSON.stringify({ iid: who.iid || '', name: who.name, staff, txt: tx, ts: Date.now() }), Date.now()).run(); }
  else if (b.act === 'del') { const r = await env.DB.prepare('SELECT data FROM forum WHERE id = ? AND ecole = ? AND k = ?').bind(String(b.id || ''), sid, k).first(), d = r && ecoParse(r.data);
    if (!d || (!staff && d.iid !== who.iid)) return json({ error: 'forbidden' }, 403, h); await env.DB.prepare('DELETE FROM forum WHERE id = ?').bind(String(b.id)).run(); }
  const r = await env.DB.prepare('SELECT id, data FROM forum WHERE ecole = ? AND k = ? ORDER BY ts DESC LIMIT 100').bind(sid, k).all();
  return json({ posts: (r.results || []).map(x => Object.assign({}, ecoParse(x.data) || {}, { id: x.id })).reverse(), me: who.iid || '', staff }, 200, h);
}
async function queueAlerts(env, sid, L) { if (!L || !L.length) return; const now = Date.now();
  await env.DB.batch(L.slice(0, 400).map((a, i) => env.DB.prepare('INSERT INTO alertes (id, ecole, tel, txt, st, ts) VALUES (?, ?, ?, ?, ?, ?)').bind(newCode() + newCode(), sid, a.tel, a.txt, 'attente', now + i))); }
async function lastAlerts(env, sid) { const r = await env.DB.prepare('SELECT tel, txt, st, ts FROM alertes WHERE ecole = ? ORDER BY ts DESC LIMIT 40').bind(sid).all(), n = await env.DB.prepare("SELECT COUNT(*) AS n FROM alertes WHERE ecole = ? AND st = 'attente'").bind(sid).first();
  return { list: r.results || [], wait: n ? n.n : 0 }; }
// Déclaration « J'ai payé » (étudiant ou parent) : la comptabilité vérifie sur son relevé Mobile Money puis valide.
async function ecoleDecl(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const c = String(await credOf(env, b.code) || '').split('|'); let sid = null, pub = null, priv = null, ins = null, who = '';
  if (c[0] === 'etu') { const S = await stuOf(env, c[1], c[2], c[3]); if (S) { sid = c[1]; pub = S.pub; priv = S.priv; ins = S.ins; who = S.ins.insName; } }
  else if (c[0] === 'par') { const P = await parOf(env, c[1]); if (P && (P.par.kids || []).some(i => String(i) === String(b.ins))) { sid = P.row.id; pub = P.pub; priv = P.priv; ins = (priv.ins || []).find(x => String(x.id) === String(b.ins) && x.st === 'ok'); who = P.par.name + ' (parent)'; } }
  if (!ins) return json({ error: 'bad_session' }, 403, h);
  if ((await bump(env, 'decl:' + sid + ':' + ins.id)) > 10) return json({ error: 'busy' }, 429, h);
  const D = { decl: priv.decl || [] }; if (!ecoDecl(D, ins, b, who, Date.now())) return json({ error: 'bad_decl' }, 400, h);
  const r0 = await env.DB.prepare('SELECT priv FROM ecole WHERE id = ?').bind(sid).first(), Q = ecoParse(r0.priv) || {}; Q.decl = D.decl;
  await env.DB.prepare('UPDATE ecole SET priv = ?, ts = ? WHERE id = ?').bind(JSON.stringify(Q), Date.now(), sid).run();
  return json({ ok: true, decl: D.decl.filter(x => x.iid === String(ins.id)).slice(0, 10) }, 200, h);
}
async function schoolRecs(env, sid) { const r = await env.DB.prepare('SELECT kind, iid, data FROM travaux WHERE ecole = ? ORDER BY ts DESC LIMIT 5000').bind(sid).all(), out = { rendu: {}, qrep: {} };
  (r.results || []).forEach(x => { const d = ecoParse(x.data); if (!d || d.id == null) return; const M = (x.kind === 'rendu' ? out.rendu : out.qrep); (M[d.id] = M[d.id] || {})[x.iid] = d.v; }); return out; }
// Parents : code remis par l'établissement + mot de passe ; ils voient les notes publiées, absences et frais de leurs enfants.
async function parOf(env, code) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length < 6) return null;
  const r = await env.DB.prepare('SELECT id, pub, priv FROM ecole').all();
  for (const row of r.results || []) { const priv = ecoParse(row.priv) || {}, p = (priv.par || []).find(x => x.code === code && !x.off); if (p) return { row, pub: ecoParse(row.pub) || {}, priv, par: p }; }
  return null;
}
function kidsOf(P) { return (P.par.kids || []).map(i => (P.priv.ins || []).find(x => String(x.id) === String(i) && x.st === 'ok')).filter(Boolean)
  .map(ins => Object.assign({ iid: String(ins.id), name: ins.insName, mat: ins.mat || '', cls: ins.cls }, stuRep({ pub: P.pub, priv: P.priv, ins }))); }
// Rôles des membres de l'administration : dir = tout ; les autres ne modifient que leur domaine.
const ECO_ROLES = {
  scol: { ops: ['ann', 'delAnn', 'note', 'pubNotes', 'pres'], pub: ['edt', 'clsN'], priv: ['ins', 'par'], hide: ['salles', 'pilot', 'pointe'] },
  dept: { ops: ['ann', 'delAnn', 'doc', 'delDoc', 'note', 'pubNotes', 'pond', 'sec', 'delSec', 'item', 'delItem', 'itemSet', 'pres', 'dev', 'delDev', 'qcm', 'delQcm', 'devNote'], pub: ['clsN'], priv: [], hide: ['frais', 'decl', 'salles', 'pilot', 'pointe'], dep: ['edt', 'mat'] },
  compta: { ops: ['fraisConf', 'pay', 'delPay', 'declOk', 'declKo', 'pointeVal', 'pointeDel', 'pointeAdd'], pub: ['momo'], priv: [], hide: ['notes', 'nhist', 'pres', 'dev', 'qcm', 'dnote', 'salles', 'pilot'] },
  surv: { ops: ['ann', 'delAnn', 'pres'], pub: [], priv: [], hide: ['notes', 'nhist', 'frais', 'dev', 'qcm', 'dnote', 'decl', 'salles', 'pilot', 'pointe'] } };
function deptEns(pub, m) { const dep = String(m.dep || ''); return { name: m.name, cours: Object.keys(pub.mat || {}).filter(c => dep && c.indexOf(dep + '|') === 0).flatMap(c => (pub.mat[c] || []).map(x => c + '#' + x[0])) }; }
// Session (jeton) -> identifiants d'origine. Un nouveau code ou une suspension rend la session caduque.
async function credOf(env, tok) {
  tok = String(tok || ''); if (!/^s_[A-Za-z0-9_-]{20,}$/.test(tok)) return null;
  const r = await env.DB.prepare('SELECT cred, created FROM ecosess WHERE token = ?').bind(tok).first();
  if (!r || Date.now() - r.created > 180 * 864e5) return null;
  return r.cred;
}
async function newSess(env, cred) { const tok = 's_' + newToken(); await env.DB.prepare('INSERT INTO ecosess (token, cred, created) VALUES (?, ?, ?)').bind(tok, cred, Date.now()).run(); return tok; }
async function staffValid(env, code) {
  const d = await delegue(env, code); if (d && String(d.cls).indexOf('ecole:') === 0) return true;
  return !!(await teacherOf(env, code));
}
// Connexion : étudiant = numéro + mot de passe ; enseignant / administration = code + mot de passe.
// Première connexion (activer) : code remis par l'établissement, puis choix du mot de passe.
async function ecoleAcces(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  if (b.act === 'logout') { await env.DB.prepare('DELETE FROM ecosess WHERE token = ?').bind(String(b.tok || '')).run(); return json({ ok: true }, 200, h); }
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if ((await count(env, 'try:' + ip)) >= 20) return json({ error: 'busy' }, 429, h);
  const fail = async (e, st) => { await bump(env, 'try:' + ip); return json({ error: e }, st || 403, h); };
  const act = b.act === 'activer' ? 'activer' : 'login', pw = String(b.pw || ''), code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (pw.length > 200) return json({ error: 'bad_request' }, 400, h);
  let key, cred, S = null;
  if (b.role === 'etu') {
    S = await stuOf(env, b.s, b.mat, act === 'activer' ? code : null);
    if (!S || (act === 'activer' && code.length < 6)) return fail('bad_login');
    key = 'etu|' + String(b.s) + '|' + String(S.ins.mat).toUpperCase() + '|' + S.ins.code; cred = 'etu|' + String(b.s) + '|' + String(S.ins.mat).toUpperCase() + '|' + S.ins.code;
  } else if (b.role === 'par') {
    if (!(await parOf(env, code))) return fail('bad_login');
    key = 'par|' + code; cred = 'par|' + code;
  } else {
    if (code.length < 6 || !(await staffValid(env, code))) return fail('bad_login');
    key = 'staff|' + code; cred = 'staff|' + code;
  }
  const row = await env.DB.prepare('SELECT salt, hash FROM ecopw WHERE k = ?').bind(key).first();
  if (act === 'activer') {
    if (row) return json({ error: 'already' }, 409, h);
    if (pw.length < 6) return json({ error: 'weak' }, 400, h);
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    await env.DB.prepare('INSERT INTO ecopw (k, salt, hash, ts) VALUES (?, ?, ?, ?)').bind(key, salt, await hashPass(pw, salt), Date.now()).run();
  } else {
    if (!row) return fail('not_activated');
    if (!same(await hashPass(pw, row.salt), row.hash)) return fail('bad_login');
  }
  const tok = await newSess(env, cred);
  if (b.role === 'par') return json({ tok, kids: kidsOf(await parOf(env, code)) }, 200, h);
  return json(S ? Object.assign({ tok, work: stuWorkAll(S, await stuRecs(env, String(b.s), S.ins.id)) }, stuRep(S)) : { tok }, 200, h);
}
async function ecoleMoi(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const c = String(await credOf(env, b.code) || '').split('|');
  if (c[0] === 'par') { const P = await parOf(env, c[1]); if (!P) return json({ error: 'bad_session' }, 403, h); return json({ kids: kidsOf(P) }, 200, h); }
  const S = c[0] === 'etu' ? await stuOf(env, c[1], c[2], c[3]) : null;
  if (!S) return json({ error: 'bad_session' }, 403, h);
  return json(Object.assign({ work: stuWorkAll(S, await stuRecs(env, c[1], S.ins.id)) }, stuRep(S)), 200, h);
}
// Relevé : code de vérification lié à un instantané (nom, classe, période, moyennes, décision).
async function releveIssue(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const c = String(await credOf(env, b.code) || '').split('|'), sem = [0, 1, 2].includes(Number(b.sem)) ? Number(b.sem) : 0;
  let sid = null, pub = null, priv = null, ins = null, pubOnly = false;
  if (c[0] === 'etu') { const S = await stuOf(env, c[1], c[2], c[3]); if (S) { sid = c[1]; pub = S.pub; priv = S.priv; ins = S.ins; pubOnly = true; } }
  else if (c[0] === 'par') { const P = await parOf(env, c[1]); if (P && (P.par.kids || []).some(i => String(i) === String(b.ins))) { sid = P.row.id; pub = P.pub; priv = P.priv; ins = (priv.ins || []).find(x => String(x.id) === String(b.ins) && x.st === 'ok'); pubOnly = true; } }
  else if (c[0] === 'staff') { const d = await delegue(env, c[1]); let id = d && String(d.cls).indexOf('ecole:') === 0 ? d.cls.slice(6) : null;
    if (!id) { const T = await teacherOf(env, c[1]); if (T && T.adm) id = T.row.id; }
    if (id) { const r = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(id).first(); pub = r && ecoParse(r.pub) || {}; priv = r && ecoParse(r.priv) || {}; ins = (priv.ins || []).find(x => String(x.id) === String(b.ins) && x.st === 'ok'); sid = id; } }
  if (!ins) return json({ error: 'bad_session' }, 403, h);
  if (pubOnly && ecoBloq(ecoDfor(pub, priv), ecoFees(ecoDfor(pub, priv), ins, ecoToday()))) return json({ error: 'fees' }, 403, h);
  if ((await bump(env, 'rel:' + sid)) > 2000) return json({ error: 'busy' }, 429, h);
  const R = ecoReport(ecoDfor(pub, priv), ins.cls, ins.id, (pub.mat || {})[ins.cls] || [], { sem, pubOnly }), sc = SCHOOLS.find(x => x[0] === sid) || [sid, sid];
  const snap = JSON.stringify({ ecole: sc[1], nom: R.insName, mat: ins.mat || '', cls: (pub.clsN || {})[ins.cls] || String(ins.cls).replace('|', ' · '), sem, moy: R.gen.moy, rang: R.gen.rank, n: R.gen.n, cr: R.gen.crOk + ' / ' + R.gen.crTot, dec: R.gen.dec, complet: R.gen.complete, rows: R.rows.map(x => [x.name, x.moy, x.st]) });
  const k = sid + '|' + ins.id + '|' + sem, old = await env.DB.prepare('SELECT code, snap FROM releves WHERE k = ? ORDER BY ts DESC LIMIT 1').bind(k).first();
  if (old && old.snap === snap) return json({ vcode: old.code }, 200, h);
  const code = (newCode() + newCode()).slice(0, 10).replace(/^(.{5})/, '$1-');
  await env.DB.prepare('INSERT INTO releves (code, k, snap, ts) VALUES (?, ?, ?, ?)').bind(code, k, snap, Date.now()).run();
  return json({ vcode: code }, 200, h);
}
// Reçu de paiement : code de vérification lié à un instantané (étudiant, montant, date, mode, total payé, reste).
async function recuIssue(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const c = String(await credOf(env, b.code) || '').split('|'); let sid = null, pub = null, priv = null, ins = null;
  if (c[0] === 'etu') { const S = await stuOf(env, c[1], c[2], c[3]); if (S) { sid = c[1]; pub = S.pub; priv = S.priv; ins = S.ins; } }
  else if (c[0] === 'par') { const P = await parOf(env, c[1]); if (P && (P.par.kids || []).some(i => String(i) === String(b.ins))) { sid = P.row.id; pub = P.pub; priv = P.priv; ins = (priv.ins || []).find(x => String(x.id) === String(b.ins)); } }
  else if (c[0] === 'staff') { const d = await delegue(env, c[1]); let id = d && String(d.cls).indexOf('ecole:') === 0 ? d.cls.slice(6) : null;
    if (!id) { const T = await teacherOf(env, c[1]); if (T && T.adm && ['dir', 'compta', 'scol'].includes(T.adm.role || 'dir')) id = T.row.id; }
    if (id) { const r = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(id).first(); pub = r && ecoParse(r.pub) || {}; priv = r && ecoParse(r.priv) || {}; ins = (priv.ins || []).find(x => String(x.id) === String(b.ins)); sid = id; } }
  if (!ins) return json({ error: 'bad_session' }, 403, h);
  const p = (((priv.frais || {}).pay || {})[String(ins.id)] || []).find(x => String(x.id) === String(b.pay) && !x.del); if (!p) return json({ error: 'no_pay' }, 404, h);
  if ((await bump(env, 'rec:' + sid)) > 2000) return json({ error: 'busy' }, 429, h);
  const f = ecoFees(ecoDfor(pub, priv), ins, ecoToday()), sc = SCHOOLS.find(x => x[0] === sid) || [sid, sid];
  const snap = JSON.stringify({ t: 'recu', ecole: sc[1], nom: ins.insName, mat: ins.mat || '', cls: (pub.clsN || {})[ins.cls] || String(ins.cls).replace('|', ' · '), no: String(p.id), amt: p.amt, date: p.date, mode: p.mode, ref: p.ref || '', paid: f.paid, rest: f.rest });
  const k = sid + '|recu|' + ins.id + '|' + p.id, old = await env.DB.prepare('SELECT code, snap FROM releves WHERE k = ? ORDER BY ts DESC LIMIT 1').bind(k).first();
  if (old && old.snap === snap) return json({ vcode: old.code }, 200, h);
  const code = (newCode() + newCode()).slice(0, 10).replace(/^(.{5})/, '$1-');
  await env.DB.prepare('INSERT INTO releves (code, k, snap, ts) VALUES (?, ?, ?, ?)').bind(code, k, snap, Date.now()).run();
  return json({ vcode: code }, 200, h);
}
const VERIF_HTML = (body) => `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vérifier un document · Campus MLF</title>
<style>body{font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:20px;color:#16201B}h1{font-size:22px}input{font-size:18px;padding:10px;width:100%;box-sizing:border-box;text-transform:uppercase;border:1px solid #C9D2CC;border-radius:10px}button{margin-top:10px;font-size:16px;padding:12px 18px;border:0;border-radius:10px;background:#0F6B4F;color:#fff}table{border-collapse:collapse;width:100%;font-size:14px;margin-top:8px}td,th{border-bottom:1px solid #DDE3DE;padding:6px;text-align:left}.ok{background:#E3F1EA;color:#0B5A41;padding:10px;border-radius:10px}.ko{background:#FDEEEA;color:#A3361F;padding:10px;border-radius:10px}</style>
<h1>Vérifier un relevé ou un reçu</h1><form method="get"><label>Code de vérification imprimé sur le document<br><input name="c" autocomplete="off" required></label><button>Vérifier</button></form>${body}</html>`;
const esc = x => String(x == null ? '—' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
async function verif(url, env) {
  const c = String(url.searchParams.get('c') || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20); let body = '';
  if (c) { const ip = '?'; const r = await env.DB.prepare('SELECT snap, ts FROM releves WHERE code = ?').bind(c).first();
    if (!r) body = '<p class="ko">Aucun relevé ne correspond à ce code. Le document est peut-être faux, ou le code est mal recopié.</p>';
    else if ((ecoParse(r.snap) || {}).t === 'recu') { const S = ecoParse(r.snap), MO = { esp: 'Espèces', mtn: 'MTN Mobile Money', om: 'Orange Money', bq: 'Banque', autre: 'Autre' }, dd = x => String(x || '').split('-').reverse().join('/');
      body = '<p class="ok">Reçu authentique, émis le ' + new Date(r.ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '. Comparez les informations ci-dessous avec le reçu présenté.</p>'
        + '<p><b>' + esc(S.ecole) + '</b><br>Reçu n° ' + esc(S.no) + '<br>' + esc(S.nom) + (S.mat ? ' · N° ' + esc(S.mat) : '') + '<br>Classe : ' + esc(S.cls) + '</p>'
        + '<table><tr><th>Montant</th><td><b>' + esc(ecoFcfa(S.amt)) + '</b></td></tr><tr><th>Date</th><td>' + esc(dd(S.date)) + '</td></tr><tr><th>Mode</th><td>' + esc(MO[S.mode] || S.mode) + (S.ref ? ' · ' + esc(S.ref) : '') + '</td></tr><tr><th>Total payé à l’émission</th><td>' + esc(ecoFcfa(S.paid)) + '</td></tr><tr><th>Reste à payer à l’émission</th><td>' + esc(ecoFcfa(S.rest)) + '</td></tr></table>'; }
    else { const S = ecoParse(r.snap) || {}, D = { adm: 'Admis(e)', dettes: 'Admis(e) avec dettes', ajourne: 'Ajourné(e)' }, ST = { V: 'Validé', C: 'Compensé', NV: 'Non validé' };
      body = '<p class="ok">Relevé authentique, émis le ' + new Date(r.ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '. Comparez les informations ci-dessous avec le document présenté.</p>'
        + '<p><b>' + esc(S.ecole) + '</b><br>' + esc(S.nom) + (S.mat ? ' · N° ' + esc(S.mat) : '') + '<br>Classe : ' + esc(S.cls) + '<br>Période : ' + (S.sem ? 'Semestre ' + S.sem : 'Année complète') + '</p>'
        + '<table><tr><th>Matière</th><th>Moy.</th><th>Décision</th></tr>' + (S.rows || []).map(x => '<tr><td>' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td><td>' + esc(ST[x[2]] || '—') + '</td></tr>').join('') + '</table>'
        + '<p>Moyenne générale : <b>' + esc(S.moy) + ' / 20</b> · Rang : ' + esc(S.rang) + ' / ' + esc(S.n) + ' · Crédits : ' + esc(S.cr) + (S.dec ? ' · Décision : <b>' + esc(D[S.dec]) + '</b>' : '') + (S.complet ? '' : ' · <i>provisoire</i>') + '</p>'; } }
  return new Response(VERIF_HTML(body), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY' } });
}
async function staffCode(env, tok) { const c = String(await credOf(env, tok) || '').split('|'); return c[0] === 'staff' ? c[1] : null; }
async function fileAuth(env, code) {
  if (!code) return null;
  const d = await delegue(env, code); if (d && String(d.cls).indexOf('ecole:') === 0) return d.cls.slice(6);
  const T = await teacherOf(env, code); return T ? T.row.id : null;
}
async function filePost(req, env, h) {
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if ((await count(env, 'try:' + ip)) >= 20) return json({ error: 'busy' }, 429, h);
  const cr = String(await credOf(env, req.headers.get('X-Code')) || '').split('|'); let sid = null;
  if (cr[0] === 'etu') { const S = await stuOf(env, cr[1], cr[2], cr[3]); if (S) { sid = cr[1]; if ((await bump(env, 'upE:' + sid + ':' + S.ins.id)) > 30) return json({ error: 'busy' }, 429, h); } }
  else sid = await fileAuth(env, await staffCode(env, req.headers.get('X-Code')));
  if (!sid) { await bump(env, 'try:' + ip); return json({ error: 'bad_code' }, 403, h); }
  const len = Number(req.headers.get('Content-Length') || 0); if (len > 1900000) return json({ error: 'too_big' }, 413, h);
  const buf = await req.arrayBuffer(); if (!buf.byteLength) return json({ error: 'bad_request' }, 400, h); if (buf.byteLength > 1900000) return json({ error: 'too_big' }, 413, h);
  if ((await bump(env, 'up:' + sid)) > 200) return json({ error: 'busy' }, 429, h);
  const tot = await env.DB.prepare('SELECT COALESCE(SUM(size), 0) AS n FROM fichiers WHERE ecole = ?').bind(sid).first();
  if ((tot ? tot.n : 0) + buf.byteLength > 300000000) return json({ error: 'full' }, 413, h);
  let name = 'fichier'; try { name = decodeURIComponent(req.headers.get('X-Name') || 'fichier'); } catch (e) {}
  name = name.replace(/[\r\n"\\/]/g, '_').slice(0, 120);
  const id = newCode() + newCode(), mime = String(req.headers.get('Content-Type') || 'application/octet-stream').split(';')[0].slice(0, 80);
  await env.DB.prepare('INSERT INTO fichiers (id, ecole, name, mime, size, data, ts) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(id, sid, name, mime, buf.byteLength, buf, Date.now()).run();
  return json({ fid: id, size: buf.byteLength }, 200, h);
}
async function fileGet(url, env) {
  const r = await env.DB.prepare('SELECT name, mime, data FROM fichiers WHERE id = ?').bind(String(url.searchParams.get('id') || '')).first();
  if (!r) return new Response('Fichier introuvable.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const inline = /^(application\/pdf|image\/(png|jpeg|gif|webp)|text\/plain)$/.test(r.mime);
  return new Response(new Uint8Array(r.data), { headers: { 'Content-Type': inline ? (r.mime === 'text/plain' ? 'text/plain; charset=utf-8' : r.mime) : 'application/octet-stream', 'Content-Disposition': (inline ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(r.name), 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, max-age=3600' } });
}
async function ecoleGet(url, env, h) {
  const id = url.searchParams.get('s') || '';
  if (!SCHOOLS.some(x => x[0] === id)) return json({ pub: null }, 200, h);
  const r = await env.DB.prepare('SELECT pub FROM ecole WHERE id = ?').bind(id).first();
  let pub = null; try { pub = r && r.pub ? JSON.parse(r.pub) : null; } catch (e) {}
  if (pub && pub.crs) { const td = new Date().toISOString().slice(0, 10); Object.values(pub.crs).forEach(C => (C.secs || []).forEach(x => { x.items = (x.items || []).filter(it => ecoVisible(it, td)); })); }
  return json({ pub }, 200, Object.assign({ 'Cache-Control': 'no-store' }, h));
}
async function ecolePost(req, env, h) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400, h); }
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if ((await count(env, 'try:' + ip)) >= 20) return json({ error: 'busy' }, 429, h);
  const ccode = await staffCode(env, b.code);
  if (!ccode) return json({ error: 'bad_session' }, 403, h);
  let d = await delegue(env, ccode);
  let sc = d && String(d.cls).indexOf('ecole:') === 0 ? SCHOOLS.find(x => 'ecole:' + x[0] === d.cls) : null;
  const T0 = sc ? null : await teacherOf(env, ccode), member = T0 && T0.adm ? T0.adm.name : '', mrole = T0 && T0.adm && ECO_ROLES[T0.adm.role] ? T0.adm.role : 'dir', RL = ECO_ROLES[mrole] || null;
  if (T0 && T0.adm) { sc = SCHOOLS.find(x => x[0] === T0.row.id) || [T0.row.id, T0.row.id]; d = { code: T0.adm.code, name: T0.adm.name }; }
  if (!sc) {
    const T = T0;
    if (!T || !T.ens) { await bump(env, 'try:' + ip); return json({ error: 'bad_code' }, 403, h); }
    const scT = SCHOOLS.find(x => x[0] === T.row.id) || [T.row.id, T.row.id], e = T.ens;
    if (Array.isArray(b.ops)) {
      if ((await bump(env, 'eco:' + e.code)) > 600) return json({ error: 'busy' }, 429, h);
      const D = Object.assign({}, T.pub, { ins: T.priv.ins || [], notes: T.priv.notes || {}, npub: T.priv.npub || {}, nhist: T.priv.nhist || {}, ens: T.priv.ens || [], pres: T.priv.pres || {}, dev: T.priv.dev || {}, qcm: T.priv.qcm || {}, dnote: T.priv.dnote || {}, par: T.priv.par || [], alert: T.priv.alert || {}, salles: T.priv.salles || [], pointe: T.priv.pointe || [] }); let n = 0, AL = [];
      b.ops.slice(0, 100).filter(o => !(Array.isArray(o) && o[0] === 'item' && o[3] && o[3].data)).forEach(o => { if (ecoApply(D, o, e)) { n++; AL = AL.concat(ecoAlerts(D, o, scT[1])); } });
      const pub = Object.assign({}, T.pub, { ann: D.ann, docs: D.docs, crs: D.crs, pond: D.pond }), priv = Object.assign({}, T.priv, { notes: D.notes, npub: D.npub, nhist: D.nhist, pres: D.pres, dev: D.dev, qcm: D.qcm, dnote: D.dnote, pointe: D.pointe });
      await env.DB.prepare('UPDATE ecole SET pub = ?, priv = ?, ts = ? WHERE id = ?').bind(JSON.stringify(pub), JSON.stringify(priv), Date.now(), T.row.id).run();
      await queueAlerts(env, T.row.id, AL);
      return json({ ok: true, applied: n }, 200, h);
    }
    const mineCls = c => (e.cours || []).some(x => x.indexOf(c + '#') === 0), notes = {};
    Object.keys(T.priv.notes || {}).forEach(c => Object.keys(T.priv.notes[c] || {}).forEach(sid => { if ((e.cours || []).includes(c + '#' + sid)) { notes[c] = notes[c] || {}; notes[c][sid] = T.priv.notes[c][sid]; } }));
    const npub = {}, nhist = {}, pres = {}; (e.cours || []).forEach(k => { if ((T.priv.npub || {})[k]) npub[k] = T.priv.npub[k]; if ((T.priv.nhist || {})[k]) nhist[k] = T.priv.nhist[k]; });
    Object.keys(T.priv.pres || {}).forEach(k => { const p = k.split('#'); if ((e.cours || []).includes(p[0] + '#' + p[2])) pres[k] = T.priv.pres[k]; });
    const dev = {}, qcm = {}, dnote = {}, RC = await schoolRecs(env, T.row.id), rendu = {}, qrep = {}; (e.cours || []).forEach(k => { if ((T.priv.dev || {})[k]) { dev[k] = T.priv.dev[k]; dev[k].forEach(x => { if ((T.priv.dnote || {})[x.id]) dnote[x.id] = T.priv.dnote[x.id]; if (RC.rendu[x.id]) rendu[x.id] = RC.rendu[x.id]; }); } if ((T.priv.qcm || {})[k]) { qcm[k] = T.priv.qcm[k]; qcm[k].forEach(x => { if (RC.qrep[x.id]) qrep[x.id] = RC.qrep[x.id]; }); } });
    return json({ id: T.row.id, name: scT[1], role: 'ens', ens: { id: e.id, name: e.name, cours: e.cours || [] }, pub: T.pub, priv: { ins: (T.priv.ins || []).filter(x => x.st === 'ok' && (mineCls(x.cls) || (x.extra || []).some(k => (e.cours || []).includes(k)))).map(x => ({ id: x.id, insName: x.insName, cls: x.cls, st: x.st, extra: (x.extra || []).filter(k => (e.cours || []).includes(k)) })), notes, npub, nhist, pres, dev, qcm, dnote, rendu, qrep, pointe: (T.priv.pointe || []).filter(x => x.eid === e.id).slice(0, 300) } }, 200, h);
  }
  // Annonces, documents, cours, pondérations et notes passent par des opérations (comme pour les enseignants),
  // pour ne jamais écraser ce qu'un enseignant vient d'enregistrer.
  if (Array.isArray(b.ops)) {
    if ((await bump(env, 'eco:' + d.code)) > 600) return json({ error: 'busy' }, 429, h);
    const r0 = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(sc[0]).first(), P0 = r0 && ecoParse(r0.pub) || {}, Q0 = r0 && ecoParse(r0.priv) || {};
    const D = Object.assign({}, P0, { ins: Q0.ins || [], notes: Q0.notes || {}, npub: Q0.npub || {}, nhist: Q0.nhist || {}, pres: Q0.pres || {}, frais: Q0.frais || {}, dev: Q0.dev || {}, qcm: Q0.qcm || {}, dnote: Q0.dnote || {}, decl: Q0.decl || [], par: Q0.par || [], alert: Q0.alert || {}, ens: Q0.ens || [], pointe: Q0.pointe || [], salles: Q0.salles || [], pilot: Q0.pilot || {} }); let n = 0, AL = [];
    const who = mrole === 'dept' ? deptEns(P0, T0.adm) : null;
    b.ops.slice(0, 100).filter(o => Array.isArray(o) && !(o[0] === 'item' && o[3] && o[3].data) && (!RL || RL.ops.includes(o[0]))).forEach(o => { if (ecoApply(D, o, who, member)) { n++; AL = AL.concat(ecoAlerts(D, o, sc[1])); } });
    const pub = Object.assign({}, P0, { ann: D.ann, docs: D.docs, crs: D.crs, pond: D.pond }), priv = Object.assign({}, Q0, { notes: D.notes, npub: D.npub, nhist: D.nhist, pres: D.pres, frais: D.frais, dev: D.dev, qcm: D.qcm, dnote: D.dnote, decl: D.decl, pointe: D.pointe, pilot: D.pilot });
    await env.DB.prepare('INSERT INTO ecole (id, pub, priv, ts) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET pub = excluded.pub, priv = excluded.priv, ts = excluded.ts').bind(sc[0], JSON.stringify(pub), JSON.stringify(priv), Date.now()).run();
    await queueAlerts(env, sc[0], AL);
    return json({ ok: true, applied: n }, 200, h);
  }
  if (b.pub !== undefined || b.priv !== undefined) {
    const r0 = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(sc[0]).first(), P0 = r0 && ecoParse(r0.pub), Q0 = r0 && ecoParse(r0.priv);
    const keep = (x, old, keys) => { x = Object.assign({}, x || {}); if (old) keys.forEach(k => { if (old[k] !== undefined) x[k] = old[k]; }); return x; };
    let pub, priv;
    if (!RL) { pub = JSON.stringify(keep(b.pub, P0, ['ann', 'docs', 'crs', 'pond'])); priv = JSON.stringify(keep(b.priv, Q0, ['notes', 'npub', 'nhist', 'pres', 'frais', 'dev', 'qcm', 'dnote', 'decl', 'pointe'])); }
    else { // rôle limité : seules ses rubriques sont prises, le reste est conservé tel quel
      const nP = Object.assign({}, P0 || {}), nQ = Object.assign({}, Q0 || {}), bp = b.pub || {}, bq = b.priv || {};
      RL.pub.forEach(k => { if (bp[k] !== undefined) nP[k] = bp[k]; }); RL.priv.forEach(k => { if (bq[k] !== undefined) nQ[k] = bq[k]; });
      const dep = String((T0.adm || {}).dep || ''); (RL.dep || []).forEach(k => { if (!dep || !bp[k]) return; const o = Object.assign({}, nP[k] || {}); Object.keys(o).forEach(c => { if (c.indexOf(dep + '|') === 0) delete o[c]; }); Object.keys(bp[k]).forEach(c => { if (c.indexOf(dep + '|') === 0) o[c] = bp[k][c]; }); nP[k] = o; });
      pub = JSON.stringify(nP); priv = JSON.stringify(nQ); }
    if (pub.length > 400000 || priv.length > 400000) return json({ error: 'too_big' }, 413, h);
    if ((await bump(env, 'eco:' + d.code)) > 300) return json({ error: 'busy' }, 429, h);
    await env.DB.prepare('INSERT INTO ecole (id, pub, priv, ts) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET pub = excluded.pub, priv = excluded.priv, ts = excluded.ts').bind(sc[0], pub, priv, Date.now()).run();
    return json({ ok: true }, 200, h);
  }
  const r = await env.DB.prepare('SELECT pub, priv FROM ecole WHERE id = ?').bind(sc[0]).first();
  let pub = null, priv = null; try { pub = r && r.pub ? JSON.parse(r.pub) : null; priv = r && r.priv ? JSON.parse(r.priv) : null; } catch (e) {}
  if (priv && (!RL || RL.hide.indexOf('dev') < 0)) Object.assign(priv, await schoolRecs(env, sc[0]));
  if (priv && !RL) priv.alertes = await lastAlerts(env, sc[0]);
  if (RL && priv) { priv = Object.assign({}, priv); RL.hide.forEach(k => { delete priv[k]; }); }
  return json({ id: sc[0], name: sc[1], role: 'ecole', member, mrole, dep: T0 && T0.adm ? T0.adm.dep || '' : '', by: d.name, pub, priv }, 200, h);
}

function same(a, b) { a = String(a || '').trim(); b = String(b || '').trim(); if (!b || a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
function newCode() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const v = crypto.getRandomValues(new Uint8Array(8)); return Array.from(v, x => A[x % A.length]).join(''); }

async function admin(req, env) {
  let b; try { b = await req.json(); } catch (e) { return json({ error: 'bad_request' }, 400); }
  const ip = req.headers.get('CF-Connecting-IP') || '?';
  if ((await count(env, 'adm:' + ip)) >= 10) return json({ error: 'busy' }, 429);
  if (!same(b.key, env.ADMIN_KEY)) { await bump(env, 'adm:' + ip); return json({ error: 'bad_key' }, 403); }
  if (b.action === 'create') {
    if (!ADMIN_KEYS.has(b.cls)) return json({ error: 'bad_class' }, 400);
    const code = newCode(), name = String(b.name || '').trim().slice(0, 60) || 'Délégué';
    await env.DB.prepare('INSERT INTO delegues (code, cls, name, created) VALUES (?, ?, ?, ?)').bind(code, b.cls, name, Date.now()).run();
    return json({ code });
  }
  if (b.action === 'users') {
    const [l, n] = await Promise.all([env.DB.prepare('SELECT phone, name, data, created, seen FROM users ORDER BY created DESC LIMIT 200').all(), env.DB.prepare('SELECT COUNT(*) AS n FROM users').first()]);
    return json({ total: n ? n.n : 0, items: (l.results || []).map(x => { let d = {}; try { d = JSON.parse(x.data || '{}') || {}; } catch (e) {} return { phone: shown(x.phone), name: x.name, cls: d.pid ? d.pid + '|' + (d.level || '') : '', created: x.created, seen: x.seen }; }) });
  }
  if (b.action === 'reset') {
    const phone = normId(b.phone); const u = phone && await env.DB.prepare('SELECT id FROM users WHERE phone = ?').bind(phone).first();
    if (!u) return json({ error: 'no_user' }, 404);
    const A = 'abcdefghjkmnpqrstuvwxyz23456789', v = crypto.getRandomValues(new Uint8Array(8)), pass = Array.from(v, x => A[x % A.length]).join('');
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    await env.DB.batch([env.DB.prepare('UPDATE users SET salt = ?, hash = ? WHERE id = ?').bind(salt, await hashPass(pass, salt), u.id), env.DB.prepare('DELETE FROM sessions WHERE uid = ?').bind(u.id)]);
    return json({ password: pass });
  }
  if (b.action === 'revoke') { await env.DB.prepare('DELETE FROM delegues WHERE code = ?').bind(String(b.code || '')).run(); return json({ ok: true }); }
  const [l, u] = await Promise.all([
    env.DB.prepare('SELECT code, cls, name, created FROM delegues ORDER BY cls').all(),
    env.DB.prepare("SELECT n FROM usage WHERE day = ? AND k = 'all'").bind(today()).first()
  ]);
  return json({ items: l.results || [], today: u ? u.n : 0 });
}

const ADMIN_HTML = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Campus · administration</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;padding:16px;color:#16201B;background:#F6F7F4}h1{color:#0F6B4F;font-size:22px}label{display:block;font-weight:600;margin:12px 0 4px}input,select,button{font:inherit;min-height:44px;box-sizing:border-box}input,select{width:100%;padding:0 10px;border:1px solid #C9D2CC;border-radius:10px;background:#fff}button{padding:0 16px;border:none;border-radius:10px;background:#0F6B4F;color:#fff;font-weight:600;margin-top:12px}table{width:100%;border-collapse:collapse;margin-top:12px;background:#fff}td,th{border-bottom:1px solid #DDE3DE;padding:8px;text-align:left;font-size:14px}.code{font-family:monospace;font-size:16px;font-weight:700}.msg{margin-top:12px;padding:10px;border-radius:10px;background:#FFF4D6}.del{background:#B42318;min-height:36px;margin:0}</style></head><body>
<h1>Campus · administration</h1>
<label for="k">Clé administrateur</label><input id="k" type="password" autocomplete="current-password">
<button id="load">Afficher les codes</button>
<h2>Nouveau délégué ou établissement</h2><p style="font-size:13px;color:#4A5A51">Pour un établissement, choisis « Établissement · … » dans la liste : le code ouvre l\x27Espace établissement de l\x27application.</p>
<label for="cls">Classe</label><select id="cls"></select>
<label for="nm">Nom affiché sous les annonces</label><input id="nm" placeholder="ex. Délégué MSP 1, groupe A">
<button id="add">Créer le code</button>
<div id="msg" class="msg" hidden></div>
<table><thead><tr><th>Code</th><th>Classe</th><th>Nom</th><th></th></tr></thead><tbody id="list"></tbody></table>
<p id="usage"></p>
<h2>Comptes étudiants</h2>
<button id="ul">Afficher les comptes</button>
<p id="utot"></p>
<label for="rp">Mot de passe oublié : téléphone ou email de l\'étudiant</label><input id="rp" placeholder="ex. 6 77 12 34 56 ou nom@exemple.com">
<button id="rst">Créer un mot de passe provisoire</button>
<table><thead><tr><th>Téléphone / email</th><th>Nom</th><th>Classe</th><th>Inscrit le</th></tr></thead><tbody id="users"></tbody></table>
<script>
const C=${JSON.stringify(CLASSES.concat(SCHOOL_CLASSES))};const L=Object.fromEntries(C);const $=id=>document.getElementById(id);
C.forEach(c=>{const o=document.createElement('option');o.value=c[0];o.textContent=c[1];$('cls').appendChild(o);});
async function api(b){b.key=$('k').value;const r=await fetch('/admin/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return r.json();}
function say(t){$('msg').hidden=false;$('msg').textContent=t;}
async function load(){const d=await api({action:'list'});if(d.error){say(d.error==='bad_key'?'Clé incorrecte.':'Erreur : '+d.error);return;}
$('list').innerHTML='';d.items.forEach(x=>{const tr=document.createElement('tr');[x.code,L[x.cls]||x.cls,x.name].forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(!i)td.className='code';tr.appendChild(td);});
const td=document.createElement('td');const b=document.createElement('button');b.className='del';b.textContent='Retirer';b.onclick=async()=>{if(confirm('Retirer le code '+x.code+' ?')){await api({action:'revoke',code:x.code});load();}};td.appendChild(b);tr.appendChild(td);$('list').appendChild(tr);});
$('usage').textContent='Questions posées à l\\'assistant aujourd\\'hui (tous élèves) : '+d.today;}
$('load').onclick=load;
async function users(){const d=await api({action:'users'});if(d.error){say(d.error==='bad_key'?'Clé incorrecte.':'Erreur : '+d.error);return;}$('utot').textContent='Comptes créés : '+d.total;$('users').innerHTML='';d.items.forEach(x=>{const tr=document.createElement('tr');[x.phone,x.name,L[x.cls]||x.cls,new Date(x.created).toLocaleDateString('fr-FR')].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});$('users').appendChild(tr);});}
$('ul').onclick=users;
$('rst').onclick=async()=>{const d=await api({action:'reset',phone:$('rp').value});if(d.password)say('Mot de passe provisoire : '+d.password+' (à envoyer à l\'étudiant en privé ; il pourra le changer en se reconnectant).');else say(d.error==='no_user'?'Aucun compte avec ce numéro ou cet email.':(d.error==='bad_key'?'Clé incorrecte.':'Erreur : '+d.error));};
$('add').onclick=async()=>{const d=await api({action:'create',cls:$('cls').value,name:$('nm').value});if(d.code){say('Code créé : '+d.code+' (à envoyer au délégué en privé).');load();}else say(d.error==='bad_key'?'Clé incorrecte.':'Erreur : '+d.error);};
</script></body></html>`;

// Rapport du lundi programmé (déclencheur Cron Cloudflare, ex. « 0 6 * * 1 » = lundi 7 h au Cameroun) : mis en file d'attente des alertes.
async function lundiCron(env) {
  if (!env.DB) { const k = Object.keys(env).find(x => env[x] && typeof env[x].prepare === 'function' && typeof env[x].batch === 'function'); if (k) env = Object.assign({}, env, { DB: env[k] }); }
  if (!env.DB) return; await init(env); const r = await env.DB.prepare('SELECT id, pub, priv FROM ecole').all(), today = ecoToday();
  for (const row of r.results || []) { const pub = ecoParse(row.pub) || {}, priv = ecoParse(row.priv) || {}, PL = priv.pilot || {}; if (!PL.on || String(PL.tel || '').replace(/\D/g, '').length < 8) continue;
    const sc = SCHOOLS.find(x => x[0] === row.id) || [row.id, row.id], D = Object.assign({}, pub, priv), cn = c => (pub.clsN || {})[c] || String(c).replace('|', ' · ');
    const P = ecoPilot(D, today, { clsName: cn, filName: (fk, c) => cn(c).split(' · ')[0], matsOf: c => (pub.mat || {})[c] || [] });
    await queueAlerts(env, row.id, [{ tel: String(PL.tel).replace(/[^0-9+]/g, ''), txt: ecoLundiTxt(P, sc[1], { lang: 'FR' }) }]);
    priv.pilot = Object.assign({}, PL, { last: Date.now(), lastBy: 'Envoi programmé du lundi' }); await env.DB.prepare('UPDATE ecole SET priv = ? WHERE id = ?').bind(JSON.stringify(priv), row.id).run(); } }
export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(lundiCron(env)); },
  async fetch(req, env) {
    const url = new URL(req.url);
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    try {
      if (!env.DB) { const k = Object.keys(env).find(x => env[x] && typeof env[x].prepare === 'function' && typeof env[x].batch === 'function'); if (k) env = Object.assign({}, env, { DB: env[k] }); }
      if (!env.DB) return json({ error: 'no_db', bindings: Object.keys(env).filter(x => !/KEY/.test(x)) }, 500, h);
      await init(env);
      const api = ['/ask', '/ann', '/me', '/ecole', '/ecole/moi', '/ecole/acces', '/ecole/releve', '/ecole/fichier', '/ecole/etu', '/ecole/forum', '/ecole/decl', '/ecole/recu'].includes(url.pathname) || url.pathname.startsWith('/auth/');
      if (api && req.method === 'POST' && h['Access-Control-Allow-Origin'] === 'null') return json({ error: 'origin' }, 403, h);
      if (url.pathname === '/ask' && req.method === 'POST') return await ask(req, env, h);
      if (url.pathname === '/ann' && req.method === 'GET') return await annGet(url, env, h);
      if (url.pathname === '/ann' && req.method === 'POST') return await annPost(req, env, h);
      if (url.pathname === '/me' && req.method === 'POST') return await me(req, env, h);
      if (url.pathname === '/ecole' && req.method === 'GET') return await ecoleGet(url, env, h);
      if (url.pathname === '/ecole' && req.method === 'POST') return await ecolePost(req, env, h);
      if (url.pathname === '/ecole/releve' && req.method === 'POST') return await releveIssue(req, env, h);
      if (url.pathname === '/ecole/recu' && req.method === 'POST') return await recuIssue(req, env, h);
      if (url.pathname === '/verif' && req.method === 'GET') return await verif(url, env);
      if (url.pathname === '/ecole/acces' && req.method === 'POST') return await ecoleAcces(req, env, h);
      if (url.pathname === '/ecole/moi' && req.method === 'POST') return await ecoleMoi(req, env, h);
      if (url.pathname === '/ecole/fichier' && req.method === 'POST') return await filePost(req, env, h);
      if (url.pathname === '/ecole/etu' && req.method === 'POST') return await ecoleEtu(req, env, h);
      if (url.pathname === '/ecole/forum' && req.method === 'POST') return await ecoleForum(req, env, h);
      if (url.pathname === '/ecole/decl' && req.method === 'POST') return await ecoleDecl(req, env, h);
      if (url.pathname === '/ecole/fichier' && req.method === 'GET') return await fileGet(url, env);
      const am = url.pathname.match(/^\/auth\/(signup|login|me|save|logout|password)$/);
      if (am && req.method === 'POST') return await auth(req, env, h, am[1]);
      if (url.pathname === '/admin' && req.method === 'GET') return new Response(ADMIN_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Frame-Options': 'DENY', 'Cache-Control': 'no-store' } });
      if (url.pathname === '/admin/api' && req.method === 'POST') return await admin(req, env);
      if (url.pathname === '/') return json({ ok: true, service: 'campus' }, 200, h);
      if (url.pathname === '/diag') {
        const out = { version: 'comptes-3', origin_vue: req.headers.get('Origin') || '', db: true, gemini_key: !!(env.GEMINI_API_KEY || '').trim(), gemini_key_starts_AIza: String(env.GEMINI_API_KEY || '').trim().startsWith('AIza'), admin_key: !!(env.ADMIN_KEY || '').trim(), admin_key_length: String(env.ADMIN_KEY || '').trim().length };
        if (out.gemini_key && (await bump(env, 'diag')) <= 20) {
          try { await callGemini(env, 'Réponds en un mot.', [{ role: 'user', parts: [{ text: 'Dis bonjour.' }] }]); out.gemini_test = 'ok'; }
          catch (e) { out.gemini_test = String(e.message || e).replace(/AIza[0-9A-Za-z_-]+/g, '***').slice(0, 300); }
        }
        return json(out, 200, Object.assign({ 'Cache-Control': 'no-store' }, h));
      }
      return json({ error: 'not_found' }, 404, h);
    } catch (e) {
      console.log('error', e && e.message);
      return json({ error: 'server' }, 500, h);
    }
  }
};
