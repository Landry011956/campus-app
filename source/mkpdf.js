// usage: node mkpdf.js <srcdir with id.md> <outdir> <katexdir>
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const [texd,outd,kx]=process.argv.slice(2);
const lib=fs.readFileSync(__dirname+'/mddoc.js','utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:665,height:1000}});let bad=0;
for(const f of fs.readdirSync(texd).filter(f=>f.endsWith('.md')).sort()){
 const id=f.slice(0,-3);const src=fs.readFileSync(path.join(texd,f),'utf8');
 for(const part of ['sujet','corrige']){ if(part==='corrige'&&!/\n# Corrigé/.test(src)) continue;
 const html=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="file://${kx}/katex.min.css"><script src="file://${kx}/katex.min.js"></script><script src="file://${kx}/auto-render.min.js"></script>
<style>body{margin:0;font-size:11.5pt;line-height:1.5}.wm{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-35deg);font:700 82pt Arial,sans-serif;color:rgba(15,107,79,.075);white-space:nowrap;pointer-events:none}</style><script>var KD_BASE=${JSON.stringify('file://'+path.resolve(texd)+'/')};${lib}</script></head><body><div class="wm">Campus MLF</div><div class="kd" id="d"></div>
<script>document.head.insertAdjacentHTML('beforeend','<style>'+KD_CSS+'</style>');var r=mdSplit(${JSON.stringify(src)});var part=${JSON.stringify(part)};
document.getElementById('d').innerHTML=mdHeader(r.meta,part)+mdBody(part==='sujet'?r.sujet:r.corrige)+mdFoot(r.meta,part);
renderMathInElement(document.getElementById('d'),{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});kdFit(document.getElementById('d'));</script></body></html>`;
 const tmp='/tmp/mkpdf-'+id+'-'+part+'.html';fs.writeFileSync(tmp,html);
 await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.evaluate(()=>kdFit(document.getElementById('d')));const ovf=await p.evaluate(()=>[...document.querySelectorAll('.katex-display')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).length);if(ovf)console.log(id,part,'OVERFLOW',ovf);
 const err=await p.locator('.katex-error').count();bad+=err;
 const out=path.join(outd,id+'-'+part+'.pdf');
 await p.pdf({path:out,format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#777;font-family:sans-serif">Campus MLF · page <span class="pageNumber"></span>/<span class="totalPages"></span></div>',margin:{top:'15mm',bottom:'17mm',left:'17mm',right:'17mm'}});
 console.log(id,part,'errors',err,fs.statSync(out).size);
 }}
await b.close();if(bad)process.exit(2);})();
