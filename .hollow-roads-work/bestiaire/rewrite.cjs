const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sources=JSON.parse(fs.readFileSync(path.join(__dirname,'sources.json'),'utf8'));
const journalPath=path.join(__dirname,'journal.json');
let journal=fs.existsSync(journalPath)?JSON.parse(fs.readFileSync(journalPath,'utf8')):{};
const morts=require('./morts.cjs');
const variantes=require('./variantes.cjs');
const ordres=require('./ordres.cjs');
const divinites=require('./divinites.cjs');
const singuliers=require('./singuliers.cjs');
const heritiers=require('./heritiers.cjs');
const profiles={...require('./humanoides.cjs'),...require('./betes.cjs'),...morts.profiles};
function sha(t){return crypto.createHash('sha256').update(t).digest('hex');}
function title(f){return f.text.match(/^# (.+)$/m)[1].trim();}
function put(f,text){
 const p=path.resolve(f.path),base=path.resolve('01 — BESTIAIRE')+path.sep;
 if(!p.startsWith(base))throw Error('Hors bestiaire: '+p);
 const current=fs.readFileSync(p,'utf8');
 if(sha(current)!==f.sha256 && sha(current)!==journal[f.path]?.sha256)throw Error('Modification extérieure: '+f.path);
 fs.writeFileSync(p,text,'utf8');
 journal[f.path]={sha256:sha(text),beforeBytes:Buffer.byteLength(f.text),afterBytes:Buffer.byteLength(text),sourcePreserved:true};
}
function baseText(f){
 let text=f.text.replace(/\r/g,'').trimEnd();
 text=text.replace(/^(status: .+)$/m,'$1\ndeveloppement: draft\nrevision_bestiaire: 2026-09-22');
 return text;
}
function render(p){return '\n\n## Formes et apparence détaillée\n\n### État de repos et présence discrète\n\n'+p.repos+'\n\n### Apparence horrifique\n\n'+p.horreur+'\n\n### Passage entre les états\n\n'+p.passage+'\n\n## Physiologie et contraintes quotidiennes\n\n'+p.quotidien+'\n\n## Signes de présence et enquête\n\n'+p.indices+'\n\n## Exemple de rencontre\n\n*Situation proposée pour le jeu, sans événement historique ajouté au canon.*\n\n'+p.rencontre+'\n';}
function deity(f,name,d){
 const symbol=f.text.match(/Symbole traditionnel : \*\*(.+?)\*\*/)?.[1];
 return baseText(f)+'\n\n## Avatar et proximité humaine\n\n'+name+' peut employer un avatar anthropomorphe pour parler aux mortels. Sa tenue et son rôle apparent appartiennent à l’époque de la scène ; aucune identité civile historique supplémentaire n’est fixée ici. Le symbole « '+symbol+' » peut relier l’apparition à un culte, mais reste reproductible par des humains et ne constitue pas une preuve suffisante.\n\n## Manifestation déployée — proposition visuelle\n\n'+d[0]+'\n\nLe déploiement rend le domaine sensible ; il ne donne pas automatiquement une fonction biologique à chaque détail visible. L’avatar, le signe perçu et l’apparition matérielle doivent être distingués. Une forme plus terrifiante n’indique pas à elle seule une intention hostile.\n\n## Rencontre et conséquences dans le monde réel\n\n*Situation de travail, sans nouvel événement historique fixé.*\n\n'+d[1]+'\n';
}
let count=0;
for(const f of sources){const name=title(f),v=heritiers.hybrides[name]||heritiers.demi[name];if(v){put(f,baseText(f)+'\n\n## Apparence humaine et manifestation de l’héritage\n\n'+v[0]+'\n\n## Expression concrète et limites individuelles\n\n'+v[1]+'\n\nLa manifestation ne fixe pas la morale de la personne. Sa maîtrise, son histoire et ses besoins de récupération doivent être établis pour la rencontre ; l’apparence au repos peut rester entièrement humaine. Les détails proposés ne fixent pas une nouvelle date, un parent supplémentaire ou un statut contemporain.\n');count++;}}
for(const f of sources){const name=title(f),type=f.text.match(/^type: (.+)$/m)?.[1].trim();if(type==='dieu_paien'){if(!divinites[name])throw Error('Divinité non traitée: '+name);put(f,deity(f,name,divinites[name]));count++;}else if(singuliers[name]){const v=singuliers[name];put(f,baseText(f)+'\n\n## Présence et manifestation horrifique\n\n'+v[0]+'\n\n## Fonctionnement et limites à préserver\n\n'+v[1]+'\n\n## Situation de rencontre proposée\n\n'+v[2]+'\n');count++;}}
for(const f of sources){const name=title(f),p=profiles[name],v=morts.variants[name],sub=variantes[name],o=ordres[name];if(p){put(f,baseText(f)+render(p));count++;}else if(v){put(f,baseText(f)+'\n\n## Apparence et présence\n\n'+v[0]+'\n\n## Comportement et conditions de manifestation\n\n'+v[1]+'\n\n## Enquête et limites de résolution\n\n'+v[2]+'\n');count++;}else if(sub){const parent=f.text.match(/^espece: "(.+)"/m)?.[1];put(f,baseText(f)+'\n\n## Formes et singularité visuelle\n\n'+sub[0]+'\n\nLes possibilités de repos, de dissimulation et de déploiement restent celles de [['+parent+']]. Les caractères décrits ici précisent cette variante ; ils ne lui accordent pas toutes les adaptations des autres sous-types.\n\n## Fonctionnement, coût et indices propres\n\n'+sub[1]+'\n');count++;}else if(o){put(f,baseText(f)+'\n\n## Présence contenue\n\n'+o[0]+'\n\n## Déploiement horrifique\n\n'+o[1]+'\n\n## Fonctionnement et contraintes\n\n'+o[2]+'\n\n## Traces et rencontre dans le monde matériel\n\n'+o[3]+'\n');count++;}}
fs.writeFileSync(journalPath,JSON.stringify(journal,null,2));
console.log(JSON.stringify({fichesReprises:count,totalJournal:Object.keys(journal).length}));
