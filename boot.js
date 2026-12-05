(function(){
var KEY='campus-test-v1', KEEP=['lang','pid','level','tasks','dl','marks','ann','fcReview','aiLeft','aiDone','autoDone','mi','grp','sgrp','parc','chat'];
var dm=Component.prototype.componentDidMount, du=Component.prototype.componentDidUpdate;
Component.prototype.componentDidMount=function(){
 try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv){var st={};KEEP.forEach(function(k){if(sv[k]!==undefined)st[k]=sv[k];});if(sv.day!==new Date().toDateString()){st.aiLeft=5;st.aiDone=false;}if(sv.started)st.screen='home';this.setState(st);}}catch(e){}
 if(dm)dm.call(this);
};
Component.prototype.componentDidUpdate=function(){
 try{var o={day:new Date().toDateString(),started:(this.state.screen!=='onboarding'&&this.state.screen!=='intro')||!!(JSON.parse(localStorage.getItem(KEY)||'{}').started)};KEEP.forEach(function(k){o[k]=this.state[k];},this);localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}
 if(du)du.apply(this,arguments);
};
preact.render(preact.h(Component,{}),document.getElementById('app'));
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(function(){});}
})();
