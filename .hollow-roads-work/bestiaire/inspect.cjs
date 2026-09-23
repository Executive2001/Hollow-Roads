const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = process.cwd();
const base = path.join(root, '01 — BESTIAIRE');
const backup = path.join(__dirname, 'sources.json');
function walk(dir) { return fs.readdirSync(dir, {withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'fr')).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.name.endsWith('.md')?[path.join(dir,e.name)]:[]); }
if (!fs.existsSync(backup)) fs.writeFileSync(backup, JSON.stringify(walk(base).map(p=>({path:path.relative(root,p).split(path.sep).join('/'),text:fs.readFileSync(p,'utf8'),sha256:crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')})), null, 2));
const files = JSON.parse(fs.readFileSync(backup,'utf8'));
const arg = process.argv[2] || 'stats';
const selected = files.filter(f=>f.path.split('/')[1]?.startsWith(arg) && (!process.argv[4] || f.path.includes(process.argv[4])));
if(arg==='stats') console.log(JSON.stringify({files:files.length,bytes:files.reduce((n,f)=>n+Buffer.byteLength(f.text),0)},null,2));
else if(process.argv[3]==='names') selected.forEach(f=>console.log(f.path));
else {
 const seen = new Map();
 selected.forEach(f=>{
  console.log('\nFILE '+f.path);
  const paragraphs=f.text.replace(/\r/g,'').split(/\n\s*\n/);
  paragraphs.forEach(p=>{if(!seen.has(p)){console.log(p);seen.set(p,path.basename(f.path));}});
 });
}
