(function(){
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
