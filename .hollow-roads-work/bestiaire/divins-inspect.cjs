const fs=require('fs'),path=require('path');
const files=JSON.parse(fs.readFileSync(path.join(__dirname,'sources.json'),'utf8')).filter(f=>f.path.includes('/05 — DIEUX PAÏENS/'));
const sec=(t,h)=>t.match(new RegExp('^## '+h+'\\r?\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))','m'))?.[1].trim();
const seen=new Set();
for(const f of files){
 const title=f.text.match(/^# (.+)$/m)[1].trim(),type=f.text.match(/^type: (.+)$/m)[1].trim();
 if(/^(dieu_paien|alpha_pantheon)$/.test(type)){
  const domain=sec(f.text,'Domaine')?.match(/\*\*(.+)\*\*/)?.[1];
  const cult=sec(f.text,'Culte');
  console.log(title+' | '+domain+' | '+cult?.split(/\r?\n/).slice(0,2).join(' '));
  // Read every paragraph; collapse only templates after replacing all instance fields.
  let normalized=f.text.replace(/\r/g,'').replaceAll(title.replace('Alpha — ',''),'NOM').replaceAll(domain??'', 'DOMAINE').replaceAll((domain??'').toLocaleLowerCase('fr'),'domaine').replace(/Panthéon [\p{L}]+/gu,'PANTHÉON').replace(/aelyriens|skeldrens|khemariens|arqashis|brynnairs|vezdaris|tzalaris|hosharis|orannais|talukais/gi,'CULTURE').replace(/Symbole traditionnel : \*\*.+?\*\*/g,'SYMBOLE').replace(/Animal sacré fréquent : \*\*.+?\*\*/g,'ANIMAL');
  for(const p of normalized.split(/\n\s*\n/)) if(!seen.has(p)){seen.add(p);console.log('MODÈLE '+p);}
 }else if(type==='demi_dieu')console.log('DEMI '+title+' | '+sec(f.text,'Origine'));
 else if(type==='pantheon')console.log('PANTHÉON '+title+' | '+sec(f.text,'Cadre culturel')+' | '+sec(f.text,'Thèmes religieux')+'\n'+sec(f.text,'Demi-dieux connus'));
}
