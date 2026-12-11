// Builds sources/<YYYY-MM>.md and sources/README.md from the data inside Dashboard_fr.html.
// Usage: node tools/build_sources.js <YYYY-MM-DD state date>
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'Dashboard_fr.html'),'utf8');
const js=html.match(/<script>\s*\{([\s\S]*?)const esc=/)[1];
const {P,STOP,UP,S}=new Function(js+';return {P,STOP,UP,S};')();
const date=process.argv[2]||new Date().toISOString().slice(0,10);
const CAT=[
 ['1. Official: Confederation, cantons, communes, courts',/(^|\.)(admin\.ch|parlament\.ch|bger\.ch|ai\.ch|jura\.ch|ne\.ch|sg\.ch|sh\.ch|so\.ch|vd\.ch|lausanne\.ch|martigny\.ch|obergoms\.ch|be\.ch|vs\.ch|lu\.ch|zh\.ch|ag\.ch|bl\.ch|tg\.ch|gr\.ch)$/],
 ['2. Industry associations',/(^|\.)(strom\.ch|suisse-eole\.ch)$/],
 ['3. Project developers and utilities',/(^|\.)(alpiq\.com|bkw\.ch|sig-ge\.ch|gree-suisse\.ch|ckw\.ch|axpo\.com|ewz\.ch)$/],
 ['4. Media',/./],
];
const ADV=/(^|\.)(birdlife\.ch|wildbeimwild\.com|pronatura\.ch|wwf\.ch)$/;
const host=u=>new URL(u).hostname.replace(/^www\./,'');
const cat=u=>{const h=host(u);if(ADV.test(h))return '5. NGOs and campaign sites';return CAT.find(c=>c[1].test(h))[0]};
const m=new Map(); // url -> {label,uses:Set}
const add=(u,label,use)=>{if(!u)return;const e=m.get(u)||{label,uses:new Set()};e.uses.add(use);m.set(u,e)};
for(const p of [...P,...STOP]){
 for(const s of p.src||[])add(s[1],s[0],`${p.n} (${p.c.join('/')}): project status`);
 for(const v of p.v)add(v.u,`Vote ${v.d}, ${v.w}`,`${p.n} (${p.c.join('/')}): vote result ${v.d}`);
}
for(const u of UP)for(const l of u.l)add(l[1],l[0],`Upcoming: ${u.t}`);
for(const k of ['aes','vdi'])add(S[k][1],S[k][0],'Page-wide: method and totals');
const groups={};for(const [u,e] of m){(groups[cat(u)]??=[]).push([u,e])}
let out=`# Sources, state of ${date}\n\nGenerated from the data of \`Dashboard_fr.html\` (identical in \`Dashboard_de.html\`) by \`tools/build_sources.js\`. ${m.size} distinct sources.\nPriority order and rules: see the repository README.\n`;
for(const g of Object.keys(groups).sort()){
 out+=`\n## ${g} (${groups[g].length})\n\n| Source | Used for |\n|---|---|\n`;
 for(const [u,e] of groups[g].sort((a,b)=>a[1].label.localeCompare(b[1].label)))
  out+=`| [${e.label.replace(/\|/g,'/')}](${u}) | ${[...e.uses].join('<br>').replace(/\|/g,'/')} |\n`;
}
fs.mkdirSync(path.join(root,'sources'),{recursive:true});
fs.writeFileSync(path.join(root,'sources',date.slice(0,7)+'.md'),out);
const files=fs.readdirSync(path.join(root,'sources')).filter(f=>/^\d{4}-\d{2}\.md$/.test(f)).sort().reverse();
fs.writeFileSync(path.join(root,'sources','README.md'),`# Source lists by update\n\nOne file per monthly update. Each file lists every source the dashboards rely on at that date. Compare two months with the git history or by opening both files.\n\n${files.map(f=>`- [${f.slice(0,7)}](${f})`).join('\n')}\n`);
console.log('sources:',m.size,Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length])));
