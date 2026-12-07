function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function inl(l){return l.replace(/ ([:;!?»])/g,'&nbsp;$1').replace(/« /g,'«&nbsp;').replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*\n]+)\*/g,'$1<em>$2</em>');}
function mdDoc(src){src=src.replace(/^---\n[\s\S]*?\n---\n/,'');var M=[];src=src.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g,function(m){M.push(m);return '\u0000'+(M.length-1)+'\u0001';});
var out=[];src.split('\n').forEach(function(l){if(!l.trim()){out.push('<div style="height:6px"></div>');return;}var ind=(l.match(/^ */)||[''])[0].length;l=esc(l.trim());var m;
if((m=l.match(/^# (.*)$/))){out.push('<h2 style="font-size:19px;margin:18px 0 6px;padding-bottom:4px;border-bottom:2px solid #0F6B4F;color:#0B3D2E">'+inl(m[1])+'</h2>');return;}
if((m=l.match(/^## (.*)$/))){out.push('<h3 style="font-size:16px;margin:14px 0 4px;color:#0F6B4F">'+inl(m[1])+'</h3>');return;}
if((m=l.match(/^[-•] (.*)$/))){out.push('<div style="margin-left:'+(ind*6+4)+'px;padding-left:14px;text-indent:-12px">•&nbsp;'+inl(m[1])+'</div>');return;}
out.push('<div style="margin:2px 0 2px '+(ind*6)+'px">'+inl(l)+'</div>');});
return out.join('').replace(/\u0000(\d+)\u0001/g,function(_,i){return esc(M[+i]);});}
