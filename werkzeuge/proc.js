const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('C',m.text()));
await p.goto('file:///home/user/mx/proc.html');
const all=JSON.parse(fs.readFileSync('/home/user/mx/anims-mixamo.json'));const idle=all.find(c=>c.name==='idle');
const r=await p.evaluate(([g,i])=>go(g,i),['k1.glb',idle]);
r.forEach(c=>console.log(c.name,c.duration,c.peak,c.tracks.length));
const names=new Set(r.map(c=>c.name));fs.writeFileSync('/home/user/mx/anims.json',JSON.stringify(all.filter(c=>!names.has(c.name)).concat(r)));await b.close()})();
