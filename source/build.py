import os, re, shutil, json
SRC='/home/user/proto/project/Main.dc.html'
OUT='/home/user/campus-app'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT+'/img')
s=open(SRC,encoding='utf-8').read()
BLOBS={'71d9418b8cd47d667372e8f07fb08835':'m1','84ffb787899ebce936e760f291016c2a':'m2','a2f584b12c554698ace2742a45a80092':'m3','b2c07a143d8be2bddb86a66160bedc3e':'m4','2def7b3cec7e4fcd8c773d0c975dfa45':'m4b','91735247dc7c798de9c8f42b2f07b3fc':'m5','793112d251b610ae634b4a2709c34cd9':'m7','4ea874c892b9040bdc69aa3a0c86e251':'m8','0fb4a4fe9120e9be88f7de655318e5ce':'m9','ab8a773ab056813af52b7521f3338dc0':'m10','abc1636d765d449c50ef8bc275e57d99':'euler','48398073ec14d537d3958038216e66ba':'fc1','73a94c76a679c80222466fdc141c5109':'fc2','0c3b338a64adeadcabc15f3b34077040':'fc3','4bc4d63fa3582719bdce158c1b7f9426':'hint'}
for bid,name in BLOBS.items():
    src='/home/user/proto/latex/%s.svg'%name
    if not os.path.exists(src): src='/home/user/proto/latex2/%s.svg'%name
    shutil.copy(src, OUT+'/img/%s.svg'%name)
    import base64
    s=s.replace('/_blob/'+bid, 'data:image/svg+xml;base64,'+base64.b64encode(open(src,'rb').read()).decode())
assert '/_blob/' not in s
xa=s.index('<x-dc>')+6; xb=s.index('</x-dc>')
inner=s[xa:xb]
ha=inner.index('<helmet>'); hb=inner.index('</helmet>')+9
helmet=inner[ha+8:hb-9]; body=inner[:ha]+inner[hb:]
body=body.replace('width: 390px; height: 844px;','width: 100%; max-width: 520px; margin: 0 auto; height: 100vh; height: 100dvh;',1)
body=body.replace('<header class="no-print"','<header class="no-print app-header"',1).replace('<nav class="no-print"','<nav class="no-print app-nav"',1)
body=body.replace('dans ce prototype','dans cette version test').replace('in this prototype','in this test version')
# test banner on home
anchor='<sc-if value="{{ isHome }}" hint-placeholder-val="{{ true }}">\n<div style="display: flex; flex-direction: column; gap: 16px">\n'
assert anchor in body
body=body.replace(anchor, anchor+'<div style="background: #FFF4D6; color: #6B4800; border-radius: 10px; padding: 8px 12px; font-size: 12px; line-height: 1.4">{{ t.testBanner }}</div>\n',1)
sa=s.index('data-dc-script'); sa=s.index('>',sa)+1; sb=s.index('</script>',sa)
logic=s[sa:sb]
TEXD='/mnt/project-files/campus/sujets/tex'
KT=sorted(f[:-3] for f in os.listdir(TEXD) if f.endswith('.md')) if os.path.isdir(TEXD) else []
UEMAP={'alg':'STI 1071','ana':'STI 1081','em':'STI 1031','meca':'STI 1041','chim':'STI 1051','info':'STI 1021','tp':'STI 1061','ang':'Communication I','ecm':'E.C.M.'}
SPDF='/tmp/sujets-pdf'
shutil.rmtree(SPDF,ignore_errors=True); os.makedirs(SPDF)
SUJ=[]
assert 'const SUJETS = [];' in logic
shutil.copy('/tmp/mj/node_modules/preact/dist/preact.min.umd.js', OUT+'/preact.min.js'); shutil.copy(os.path.dirname(os.path.abspath(__file__))+'/qr.js', OUT+'/qr.js'); shutil.copy(os.path.dirname(os.path.abspath(__file__))+'/logo.svg', OUT+'/logo.svg')
KX='/tmp/mj/node_modules/katex/dist'
os.makedirs(OUT+'/katex/fonts')
for f in ['katex.min.css','katex.min.js','contrib/auto-render.min.js']: shutil.copy(KX+'/'+f, OUT+'/katex/'+os.path.basename(f))
for f in os.listdir(KX+'/fonts'):
    if f.endswith('.woff2'): shutil.copy(KX+'/fonts/'+f, OUT+'/katex/fonts/'+f)
# katex css: only woff2 shipped
css=open(OUT+'/katex/katex.min.css').read()
css=re.sub(r',url\(fonts/[^)]+\.woff\) format\("woff"\),url\(fonts/[^)]+\.ttf\) format\("truetype"\)','',css)
open(OUT+'/katex/katex.min.css','w').write(css)
API_URL=(open('/home/user/campus-build/api-url.txt').read().strip() if os.path.exists('/home/user/campus-build/api-url.txt') else '')
open(OUT+'/config.js','w').write('window.CAMPUS_API=%s;window.CAMPUS_AI_MAX=%d;\n'%(json.dumps(API_URL.rstrip('/')), 10 if API_URL else 5))
runtime=r"""(function(){
var P=window.preact, h=P.h;
var HOLE=/\{\{\s*([^}]+?)\s*\}\}/g;
function look(path,scope){path=path.trim();if(path==='true')return true;if(path==='false')return false;if(/^-?\d+(\.\d+)?$/.test(path))return Number(path);if(/^'.*'$/.test(path))return path.slice(1,-1);var v=scope,ks=path.split('.');for(var i=0;i<ks.length;i++){if(v==null)return undefined;v=v[ks[i]];}return v;}
function whole(str){var m=str&&str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);return m?m[1]:null;}
function interp(str,scope){return str.replace(HOLE,function(_,p){var v=look(p,scope);return v==null?'':String(v);});}
var MAP={onclick:'onClick',onchange:'onInput',oninput:'onInput',viewbox:'viewBox'};
function nodes(list,scope){var out=[];for(var i=0;i<list.length;i++){var r=node(list[i],scope,i);if(Array.isArray(r))out.push.apply(out,r);else if(r!=null)out.push(r);}return out;}
function node(n,scope,key){
 if(n.nodeType===3){var t=n.nodeValue;return t.indexOf('{{')<0?t:interp(t,scope);}
 if(n.nodeType!==1)return null;
 var tag=n.localName;
 if(tag==='sc-if'){return look(whole(n.getAttribute('value')),scope)?nodes(n.childNodes,scope):null;}
 if(tag==='sc-for'){var list=look(whole(n.getAttribute('list')),scope)||[],as=n.getAttribute('as'),out=[];list.forEach(function(item,idx){var s2=Object.create(scope);s2[as]=item;s2.$index=idx;out.push(h(P.Fragment,{key:idx},nodes(n.childNodes,s2)));});return out;}
 var props={key:key};
 for(var i=0;i<n.attributes.length;i++){var a=n.attributes[i],name=a.name;if(name.indexOf('hint-')===0)continue;name=MAP[name]||name;var w=whole(a.value);var val=w!==null?look(w,scope):(a.value.indexOf('{{')>=0?interp(a.value,scope):a.value);if(name==='disabled'&&!val)continue;props[name]=val;}
 var kids=n.localName==='template'?[]:nodes(n.childNodes,scope);
 return h(tag,props,kids);
}
var TPL=null;
window.DCLogic=class extends P.Component{render(){if(!TPL)TPL=document.getElementById('tpl').content;return h(P.Fragment,null,nodes(TPL.childNodes,this.renderVals()));}};
})();
"""
open(OUT+'/runtime.js','w',encoding='utf-8').write(runtime)
open(OUT+'/app.js','w',encoding='utf-8').write(logic)
boot=r"""(function(){
var KEY='campus-test-v1', KEEP=['lang','pid','level','tasks','dl','marks','ann','fcReview','aiLeft','aiDone','autoDone','mi','grp','sgrp','parc','chat','aiMax','delegCode','delegCls','delegLabel','delegName','eco','ecoAuth','ecoCode','ecoLive','ecoPrev','ecoRole','ecoEnsId','ecoStuCode','ecoStuSchool','ecoStuLocal','ecoStuMat','ecoMember','ecoPw','espRole','secteur','ecoMRole','ecoDep','ecoParCode','ecoParSchool','ecoParLocal','ecoParKid','crsRub','ptPend'], LOC=['ecoRemote','ecoMine','ecoMineS','ecoMineX','ecoWork','ecoWorkAt','ecoParKids','ecoOutbox','ecoSyncAt'];
var dm=Component.prototype.componentDidMount, du=Component.prototype.componentDidUpdate;
var AK='campus-auth', API=window.CAMPUS_API||'', lastSync='', syncT=null; window.CAMPUS_KEEP=KEEP;
function syncNow(c,body){fetch(API+'/auth/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(r.status===401){c.setState({authTok:'',authName:'',authPhone:'',authMode:'login',screen:'account',wasStarted:true});}}).catch(function(){lastSync='';});}
Component.prototype.componentDidMount=function(){
 try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv){var st={};KEEP.concat(LOC).forEach(function(k){if(sv[k]!==undefined)st[k]=sv[k];});if(sv.day!==new Date().toDateString()){st.aiLeft=window.CAMPUS_AI_MAX||5;st.aiDone=false;}st.aiBusy=false;if(sv.started)st.screen='home';st.wasStarted=!!sv.started;this.setState(st);}var au=JSON.parse(localStorage.getItem(AK)||'{}');if(au.tok)this.setState({authTok:au.tok,authName:au.name||'',authPhone:au.phone||''});else if(API){var c0=this,was=!!(sv&&sv.started);if(was)this.setState({screen:'account',authMode:'signup'});fetch(API+'/auth/me',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}).then(function(r){if(r.status===404)off();}).catch(off);function off(){c0.setState(function(S){return {authOff:true,screen:S.screen==='account'?(was?'home':'intro'):S.screen};});}}}catch(e){}
 if(dm)dm.call(this);
};
Component.prototype.componentDidUpdate=function(){
 try{var nk=this.navKey?this.navKey():this.state.screen;if(this.__scr!==nk){this.__scr=nk;var mm=document.querySelector('.app-main');if(mm)mm.scrollTop=0;}}catch(e){}
 try{window.__app=this;var sc=this.navKey?this.navKey():this.state.screen,S=window.__stk||(window.__stk=[]);if(this.__hs!==sc){this.__hs=sc;if(window.__popping){window.__popping=false;}else if(!S.length){S.push(sc);history.replaceState({n:0,scr:sc},'');}else if(['intro','onboarding','account','secteur'].indexOf(sc)>=0){S[S.length-1]=sc;history.replaceState({n:S.length-1,scr:sc},'');}else if(S.length>1&&S[S.length-2]===sc){S.pop();window.__skipPop=true;history.back();}else if(sc==='home'||(S.length>1&&sc===S[0])){var k=S.length-1;if(k>0){S.length=1;S[0]=sc;window.__skipPop=true;history.go(-k);}else{S[0]=sc;history.replaceState({n:0,scr:sc},'');}}else{S.push(sc);history.pushState({n:S.length-1,scr:sc},'');}}}catch(e){}
 try{var o={day:new Date().toDateString(),started:(this.state.screen!=='onboarding'&&this.state.screen!=='intro'&&this.state.screen!=='secteur'&&this.state.screen!=='account')||!!(JSON.parse(localStorage.getItem(KEY)||'{}').started)};KEEP.concat(LOC).forEach(function(k){o[k]=this.state[k];},this);try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e2){LOC.forEach(function(k){delete o[k];});localStorage.setItem(KEY,JSON.stringify(o));}}catch(e){}
 try{var S=this.state;localStorage.setItem(AK,JSON.stringify({tok:S.authTok||'',name:S.authName||'',phone:S.authPhone||''}));if(API&&S.authTok&&['account','intro','onboarding'].indexOf(S.screen)<0){var d={};KEEP.forEach(function(k){if(S[k]!==undefined)d[k]=S[k];});if(d.chat)d.chat=d.chat.slice(-4);var js=JSON.stringify(d);if(js!==lastSync){lastSync=js;clearTimeout(syncT);var c=this,tok=S.authTok;syncT=setTimeout(function(){syncNow(c,{token:tok,data:d});},4000);}}}catch(e){}
 if(du)du.apply(this,arguments);
};
preact.render(preact.h(Component,{}),document.getElementById('app'));
window.addEventListener('popstate',function(e){if(window.__skipPop){window.__skipPop=false;return;}var c=window.__app,S=window.__stk||(window.__stk=[]);if(!c)return;if(c.state.openDd){c.setState({openDd:null});try{history.pushState(e.state&&e.state.n!=null?{n:e.state.n+1,scr:c.state.screen}:{n:S.length-1,scr:c.state.screen},'');}catch(x){}return;}var n=e.state&&typeof e.state.n==='number'?e.state.n:0,sc=(e.state&&e.state.scr)||'home';S.length=n+1;S[n]=sc;var cur=c.navKey?c.navKey():c.state.screen;if(sc!==cur){window.__popping=true;if(c.navTo)c.navTo(sc);else c.setState({screen:sc,openDd:null});}});
function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function md(x){return esc(x).split('\n').map(function(l){l=l.replace(/^\s*#{1,4}\s+(.*)$/,'<strong>$1</strong>').replace(/^(\s*)[*-]\s+/,'$1• ');return l.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');}).join('\n');}
function tex(){if(!window.renderMathInElement)return;document.documentElement.classList.add('katex-on');var els=document.querySelectorAll('.ai-tex');for(var i=0;i<els.length;i++){var el=els[i],src=el.getAttribute('data-tex')||'';if(el.__src===src)continue;el.__src=src;el.innerHTML=md(src);try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}],throwOnError:false});}catch(e){}}}
"""+open('/home/user/campus-build/mddoc.js',encoding='utf-8').read().replace('function esc(x)','function esc0(x)')+r"""
document.head.insertAdjacentHTML('beforeend','<style>'+KD_CSS+'</style>');
var KDOC={};
function kdoc(){var els=document.querySelectorAll('.k-doc');for(var i=0;i<els.length;i++){(function(el){var u=el.getAttribute('data-src')||'';var key=u+'#'+(el.getAttribute('data-part')||'');if(!u||el.__key===key)return;el.__key=key;el.__src=u;el.textContent='Chargement…';var go=function(t){if(el.__src!==u)return;var r=mdSplit(t),pt=el.getAttribute('data-part')||'sujet';el.innerHTML=mdHeader(r.meta,pt)+mdBody(pt==='corrige'?r.corrige:r.sujet)+mdFoot(r.meta,pt);if(window.renderMathInElement){try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});}catch(e){}}try{kdFit(el);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){kdFit(el);});}catch(e){}};if(KDOC[u]){go(KDOC[u]);return;}fetch(u).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){KDOC[u]=t;go(t);}).catch(function(){if(el.__src===u){el.__src='';el.textContent='Texte indisponible hors ligne. Télécharge le document ou consulte le scan.';}});})(els[i]);}}
function rawh(){var E=document.querySelectorAll('.imp-doc[data-html]');for(var i=0;i<E.length;i++){var h=E[i].getAttribute('data-html')||'';if(E[i].__h!==h){E[i].__h=h;E[i].innerHTML=h;}}}
new MutationObserver(function(){tex();kdoc();rawh();}).observe(document.getElementById('app'),{subtree:true,childList:true,attributes:true,attributeFilter:['data-tex','data-src','data-part','data-html']});
window.addEventListener('load',function(){tex();kdoc();rawh();});var kdT;window.addEventListener('resize',function(){clearTimeout(kdT);kdT=setTimeout(function(){var E=document.querySelectorAll('.k-doc');for(var i=0;i<E.length;i++)try{kdFit(E[i]);}catch(e){}},150);});tex();kdoc();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(function(){});}
})();
"""
open(OUT+'/boot.js','w',encoding='utf-8').write(boot)
helmet_clean=helmet.replace('<style>','<style>\nhtml,body{background:#E9EEEA}\n@media (min-width: 900px){.app-root{max-width:none !important;display:grid !important;grid-template-columns:232px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.app-header{grid-column:1 / 3;padding:16px 32px !important}.app-nav{grid-column:1;grid-row:2;display:flex !important;flex-direction:column;gap:4px;padding:16px 12px;border-top:none !important;border-right:1px solid #DDE3DE;align-self:stretch}.app-nav button{text-align:left;padding:0 16px !important;min-height:48px !important;font-size:15px !important;border-radius:10px;box-shadow:none !important}.app-main{grid-column:2;grid-row:2;padding:32px 48px !important}.app-root:not(:has(.app-nav)) .app-main{grid-column:1 / 3}.app-main > *{max-width:960px;margin-left:auto;margin-right:auto}}\n')
index=f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<script>try{{if(!/[?&]app=1/.test(location.search)&&!localStorage.getItem('campus-test-v1')&&!localStorage.getItem('campus-auth'))location.replace('decouvrir/');}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Campus MLF (version test)</title>
<meta name="description" content="Cours, TD et anciens sujets corrigés pour les étudiants camerounais. Version test.">
<meta name="theme-color" content="#0F6B4F">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" type="image/svg+xml" href="./logo.svg">
<link rel="icon" href="./icon-192.png">
<link rel="apple-touch-icon" href="./icon-192.png">
{helmet_clean}
</head>
<body>
<div id="app"></div>
<template id="tpl">{body}</template>
<link rel="stylesheet" href="./katex/katex.min.css">
<style>@media print{{.imp-doc{{border:none !important;padding:0 !important}}}}.katex-on [data-hide="1"]{{display:none}}.ai-tex .katex-display,.k-doc .katex-display{{overflow-x:auto;overflow-y:hidden;margin:6px 0}}.ai-tex:empty{{display:none}}</style>
<script src="./config.js"></script>
<script src="./qr.js"></script>
<script src="./preact.min.js"></script>
<script src="./runtime.js"></script>
<script src="./app.js"></script>
<script src="./katex/katex.min.js" defer></script>
<script src="./katex/auto-render.min.js" defer></script>
<script src="./boot.js"></script>
</body>
</html>
"""
open(OUT+'/index.html','w',encoding='utf-8').write(index)
if KT:
    import subprocess
    os.makedirs(OUT+'/sujets',exist_ok=True)
    for k in KT:
        src=open(TEXD+'/'+k+'.md',encoding='utf-8').read()
        if k.endswith('.en'):
            _fr=open(TEXD+'/'+k[:-3]+'.md',encoding='utf-8').read().split('\n')
            src=re.sub(r'(?m)^@@ (\d+)(?:-(\d+))?((?: /[^/\n]*/[^/\n]*/)*)$',lambda m:(lambda t:[t:=t.replace(a,b) for a,b in re.findall(r' /([^/\n]*)/([^/\n]*)/',m.group(3))] and t or t)('\n'.join(_fr[int(m.group(1))-1:int(m.group(2) or m.group(1))])),src)
            assert '@@' not in src, k
        src=re.sub(r'(?m)^source:.*\n','',src)
        assert 'KAPPA' not in src and 'COPA' not in src, k
        open(SPDF+'/'+k+'.md','w',encoding='utf-8').write(src)
        open(OUT+'/sujets/'+k+'.md','w',encoding='utf-8').write(src)
    if os.path.isdir(TEXD+'/fig'):
        shutil.copytree(TEXD+'/fig',OUT+'/sujets/fig',dirs_exist_ok=True); shutil.copytree(TEXD+'/fig',SPDF+'/fig',dirs_exist_ok=True)
    subprocess.run(['node','/home/user/campus-build/mkpdf.js',SPDF,OUT+'/sujets',OUT+'/katex'],check=True)
    def _fm(k):
        t=open(SPDF+'/'+k+'.md',encoding='utf-8').read().split('---')[1].strip().split('\n')
        return {l.split(':',1)[0].strip():l.split(':',1)[1].strip() for l in t if ':' in l}
    for k in KT:
        if k.endswith('.en'): continue
        src=open(SPDF+'/'+k+'.md',encoding='utf-8').read()
        fm=dict(l.split(':',1) for l in src.split('---')[1].strip().split('\n'))
        fm={a.strip():b.strip() for a,b in fm.items()}
        SUJ.append({'id':k,'ue':fm['ue'],'matiere':fm['matiere'],'type':fm['type'],'annee':fm['annee'],'kbS':max(1,os.path.getsize(OUT+'/sujets/'+k+'-sujet.pdf')//1024),**({'kbC':max(1,os.path.getsize(OUT+'/sujets/'+k+'-corrige.pdf')//1024)} if os.path.exists(OUT+'/sujets/'+k+'-corrige.pdf') else {'nc':1}),**({k2:fm[k2] for k2 in ('num','titre') if k2 in fm}),**({'en':1,'matiereEn':_fm(k+'.en').get('matiere',''),'titreEn':_fm(k+'.en').get('titre','')} if k+'.en' in KT else {})})
    aj=open(OUT+'/app.js',encoding='utf-8').read()
    assert 'const SUJETS = [];' in aj
    open(OUT+'/app.js','w',encoding='utf-8').write(aj.replace('const SUJETS = [];','const SUJETS = '+json.dumps(SUJ,ensure_ascii=False)+';',1))
files=['./','./index.html','./config.js','./katex/katex.min.css','./katex/katex.min.js','./katex/auto-render.min.js','./preact.min.js','./qr.js','./runtime.js','./app.js','./boot.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo.svg']+['./img/%s.svg'%n for n in BLOBS.values()]
import hashlib
_h=hashlib.sha1(b''.join(open(OUT+'/'+f,'rb').read() for f in ['index.html','app.js','runtime.js','boot.js','config.js']+['sujets/'+k+'.md' for k in KT] if os.path.exists(OUT+'/'+f))).hexdigest()[:10]
sw="""const C='campus-'+%s;const F=%s;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);const core=u.origin===self.location.origin&&(e.request.mode==='navigate'||/\/(index\.html|app\.js|runtime\.js|boot\.js|config\.js)?$/.test(u.pathname));if(core){e.respondWith(new Promise(res=>{let done=false;const fb=()=>caches.match(e.request).then(r=>r||caches.match('./index.html')).then(r=>{if(!done&&r){done=true;res(r);}});const t=setTimeout(fb,4000);fetch(e.request,{cache:'no-cache'}).then(r=>{clearTimeout(t);if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}if(!done){done=true;res(r);}}).catch(()=>{clearTimeout(t);fb();});}));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g'))){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;}).catch(()=>caches.match('./index.html'))));});
"""%(json.dumps(_h),json.dumps(files))
open(OUT+'/sw.js','w').write(sw)
man={"name":"Campus MLF (version test)","short_name":"Campus MLF","start_url":"./?app=1","scope":"./","display":"standalone","background_color":"#F6F7F4","theme_color":"#0F6B4F","lang":"fr","icons":[{"src":"./icon-192.png","sizes":"192x192","type":"image/png"},{"src":"./icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
open(OUT+'/manifest.webmanifest','w').write(json.dumps(man,ensure_ascii=False))
from PIL import Image, ImageDraw, ImageFont
for sz in (192,512):
    _src=os.path.dirname(os.path.abspath(__file__))+'/icon-%d.png'%sz
    if os.path.exists(_src): shutil.copy(_src, OUT+'/icon-%d.png'%sz); continue
    im=Image.new('RGB',(sz,sz),'#0F6B4F'); d=ImageDraw.Draw(im)
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(sz*0.55))
    bb=d.textbbox((0,0),'C',font=f); w=bb[2]-bb[0]; hh=bb[3]-bb[1]
    d.text(((sz-w)/2-bb[0],(sz-hh)/2-bb[1]),'C',font=f,fill='#F2B705')
    im.save(OUT+'/icon-%d.png'%sz)
print('built', os.listdir(OUT))
