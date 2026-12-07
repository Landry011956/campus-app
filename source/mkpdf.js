// usage: node mkpdf.js <texdir> <outdir> <katexdir>
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const [texd,outd,kx]=process.argv.slice(2);
const md=fs.readFileSync(__dirname+'/mddoc.js','utf8');
const UE={alg:'STI 1071 · Algèbre générale',ana:'STI 1081 · Analyse réelle 1',em:'STI 1031 · Électromagnétisme 1',meca:'STI 1041 · Mécanique du point matériel',chim:'STI 1051 · Éléments de chimie générale',info:'STI 1021 · Informatique 1',tp:'STI 1061 · TP Laboratoire de physique 1',ang:'Communication I · Anglais',ecm:'E.C.M.'};
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of fs.readdirSync(texd).filter(f=>f.endsWith('.md')).sort()){
 const id=f.slice(0,-3);let src=fs.readFileSync(path.join(texd,f),'utf8');
 const title=(src.match(/^titre:\s*(.*)$/m)||[,id])[1];
 const html=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="file://${kx}/katex.min.css"><script src="file://${kx}/katex.min.js"></script><script src="file://${kx}/auto-render.min.js"></script>
<style>@page{size:A4;margin:18mm 16mm 18mm 16mm}body{font-family:'Latin Modern Roman','CMU Serif','DejaVu Serif',Georgia,serif;font-size:11pt;line-height:1.45;color:#111}h2{font-size:15pt}h3{font-size:12.5pt}.hd{border-bottom:2px solid #0F6B4F;padding-bottom:6px;margin-bottom:6px}.hd b{color:#0F6B4F;font-size:13pt}.hd small{color:#555}.katex-display{margin:6px 0;overflow:visible}h2,h3{break-after:avoid}</style></head>
<body><div class="hd"><b>${title}</b><br><small>${UE[id.split('-')[0]]||''} · ENSPY, MSP Niveau 1 · Campus</small></div><div id="d"></div>
<script>${md}
document.getElementById('d').innerHTML=mdDoc(${JSON.stringify(src)});
renderMathInElement(document.getElementById('d'),{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});document.title=${JSON.stringify(title)};</script></body></html>`;
 const tmp='/tmp/mkpdf-'+id+'.html';fs.writeFileSync(tmp,html);
 await p.goto('file://'+tmp);await p.waitForTimeout(300);
 const err=await p.locator('.katex-error').count();
 await p.pdf({path:path.join(outd,id+'.pdf'),format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#777">Campus · <span class="pageNumber"></span>/<span class="totalPages"></span></div>',margin:{top:'16mm',bottom:'18mm',left:'16mm',right:'16mm'}});
 console.log(id,'errors',err,fs.statSync(path.join(outd,id+'.pdf')).size);
}
await b.close();})();
