(function(){
var KEY='campus-test-v1', KEEP=['lang','pid','level','tasks','dl','marks','ann','fcReview','aiLeft','aiDone','autoDone','mi','grp','sgrp','parc','chat','aiMax','delegCode','delegCls','delegLabel','delegName'];
var dm=Component.prototype.componentDidMount, du=Component.prototype.componentDidUpdate;
var AK='campus-auth', API=window.CAMPUS_API||'', lastSync='', syncT=null; window.CAMPUS_KEEP=KEEP;
function syncNow(c,body){fetch(API+'/auth/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(r.status===401){c.setState({authTok:'',authName:'',authPhone:'',authMode:'login',screen:'account',wasStarted:true});}}).catch(function(){lastSync='';});}
Component.prototype.componentDidMount=function(){
 try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv){var st={};KEEP.forEach(function(k){if(sv[k]!==undefined)st[k]=sv[k];});if(sv.day!==new Date().toDateString()){st.aiLeft=window.CAMPUS_AI_MAX||5;st.aiDone=false;}st.aiBusy=false;if(sv.started)st.screen='home';st.wasStarted=!!sv.started;this.setState(st);}var au=JSON.parse(localStorage.getItem(AK)||'{}');if(au.tok)this.setState({authTok:au.tok,authName:au.name||'',authPhone:au.phone||''});else if(API){var c0=this,was=!!(sv&&sv.started);if(was)this.setState({screen:'account',authMode:'signup'});fetch(API+'/auth/me',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}).then(function(r){if(r.status===404)off();}).catch(off);function off(){c0.setState(function(S){return {authOff:true,screen:S.screen==='account'?(was?'home':'intro'):S.screen};});}}}catch(e){}
 if(dm)dm.call(this);
};
Component.prototype.componentDidUpdate=function(){
 try{if(this.__scr!==this.state.screen){this.__scr=this.state.screen;var mm=document.querySelector('.app-main');if(mm)mm.scrollTop=0;}}catch(e){}
 try{var o={day:new Date().toDateString(),started:(this.state.screen!=='onboarding'&&this.state.screen!=='intro')||!!(JSON.parse(localStorage.getItem(KEY)||'{}').started)};KEEP.forEach(function(k){o[k]=this.state[k];},this);localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}
 try{var S=this.state;localStorage.setItem(AK,JSON.stringify({tok:S.authTok||'',name:S.authName||'',phone:S.authPhone||''}));if(API&&S.authTok&&['account','intro','onboarding'].indexOf(S.screen)<0){var d={};KEEP.forEach(function(k){if(S[k]!==undefined)d[k]=S[k];});if(d.chat)d.chat=d.chat.slice(-4);var js=JSON.stringify(d);if(js!==lastSync){lastSync=js;clearTimeout(syncT);var c=this,tok=S.authTok;syncT=setTimeout(function(){syncNow(c,{token:tok,data:d});},4000);}}}catch(e){}
 if(du)du.apply(this,arguments);
};
preact.render(preact.h(Component,{}),document.getElementById('app'));
function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function md(x){return esc(x).split('\n').map(function(l){l=l.replace(/^\s*#{1,4}\s+(.*)$/,'<strong>$1</strong>').replace(/^(\s*)[*-]\s+/,'$1• ');return l.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');}).join('\n');}
function tex(){if(!window.renderMathInElement)return;document.documentElement.classList.add('katex-on');var els=document.querySelectorAll('.ai-tex');for(var i=0;i<els.length;i++){var el=els[i],src=el.getAttribute('data-tex')||'';if(el.__src===src)continue;el.__src=src;el.innerHTML=md(src);try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}],throwOnError:false});}catch(e){}}}
function inl(l){return l.replace(/ ([:;!?»])/g,'&nbsp;$1').replace(/« /g,'«&nbsp;').replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*\n]+)\*/g,'$1<em>$2</em>');}
function mdDoc(src){src=src.replace(/^---\n[\s\S]*?\n---\n/,'');var M=[];src=src.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g,function(m){M.push(m);return '\u0000'+(M.length-1)+'\u0001';});
var out=[];src.split('\n').forEach(function(l){if(!l.trim()){out.push('<div style="height:6px"></div>');return;}var ind=(l.match(/^ */)||[''])[0].length;l=esc(l.trim());var m;
if((m=l.match(/^# (.*)$/))){out.push('<h2 style="font-size:19px;margin:18px 0 6px;padding-bottom:4px;border-bottom:2px solid #0F6B4F;color:#0B3D2E">'+inl(m[1])+'</h2>');return;}
if((m=l.match(/^## (.*)$/))){out.push('<h3 style="font-size:16px;margin:14px 0 4px;color:#0F6B4F">'+inl(m[1])+'</h3>');return;}
if((m=l.match(/^[-•] (.*)$/))){out.push('<div style="margin-left:'+(ind*6+4)+'px;padding-left:14px;text-indent:-12px">•&nbsp;'+inl(m[1])+'</div>');return;}
out.push('<div style="margin:2px 0 2px '+(ind*6)+'px">'+inl(l)+'</div>');});
return out.join('').replace(/\u0000(\d+)\u0001/g,function(_,i){return esc(M[+i]);});}
var KDOC={};
function kdoc(){var els=document.querySelectorAll('.k-doc');for(var i=0;i<els.length;i++){(function(el){var u=el.getAttribute('data-src')||'';if(!u||el.__src===u)return;el.__src=u;el.textContent='Chargement…';var go=function(t){if(el.__src!==u)return;el.innerHTML=mdDoc(t);if(window.renderMathInElement){try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});}catch(e){}}};if(KDOC[u]){go(KDOC[u]);return;}fetch(u).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){KDOC[u]=t;go(t);}).catch(function(){if(el.__src===u){el.__src='';el.textContent='Texte indisponible hors ligne. Télécharge le document ou consulte le scan.';}});})(els[i]);}}
new MutationObserver(function(){tex();kdoc();}).observe(document.getElementById('app'),{subtree:true,childList:true,attributes:true,attributeFilter:['data-tex','data-src']});
window.addEventListener('load',function(){tex();kdoc();});tex();kdoc();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(function(){});}
})();
