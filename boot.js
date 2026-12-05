(function(){
var KEY='campus-test-v1', KEEP=['lang','pid','level','tasks','dl','marks','ann','fcReview','aiLeft','aiDone','autoDone','mi','grp','sgrp','parc','chat','aiMax','delegCode','delegCls','delegLabel','delegName'];
var dm=Component.prototype.componentDidMount, du=Component.prototype.componentDidUpdate;
Component.prototype.componentDidMount=function(){
 try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv){var st={};KEEP.forEach(function(k){if(sv[k]!==undefined)st[k]=sv[k];});if(sv.day!==new Date().toDateString()){st.aiLeft=window.CAMPUS_AI_MAX||5;st.aiDone=false;}st.aiBusy=false;if(sv.started)st.screen='home';this.setState(st);}}catch(e){}
 if(dm)dm.call(this);
};
Component.prototype.componentDidUpdate=function(){
 try{var o={day:new Date().toDateString(),started:(this.state.screen!=='onboarding'&&this.state.screen!=='intro')||!!(JSON.parse(localStorage.getItem(KEY)||'{}').started)};KEEP.forEach(function(k){o[k]=this.state[k];},this);localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}
 if(du)du.apply(this,arguments);
};
preact.render(preact.h(Component,{}),document.getElementById('app'));
function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function md(x){return esc(x).split('\n').map(function(l){l=l.replace(/^\s*#{1,4}\s+(.*)$/,'<strong>$1</strong>').replace(/^(\s*)[*-]\s+/,'$1• ');return l.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');}).join('\n');}
function tex(){if(!window.renderMathInElement)return;document.documentElement.classList.add('katex-on');var els=document.querySelectorAll('.ai-tex');for(var i=0;i<els.length;i++){var el=els[i],src=el.getAttribute('data-tex')||'';if(el.__src===src)continue;el.__src=src;el.innerHTML=md(src);try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}],throwOnError:false});}catch(e){}}}
new MutationObserver(tex).observe(document.getElementById('app'),{subtree:true,childList:true,attributes:true,attributeFilter:['data-tex']});
window.addEventListener('load',tex);tex();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(function(){});}
})();
