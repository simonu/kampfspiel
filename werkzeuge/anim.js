const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/mx/anim.html');
const files=process.argv.slice(3).map(a=>a.split('='));
const r=await p.evaluate(([g,f])=>go(g,f),[process.argv[2],files]);
r.forEach(c=>console.log(c.err||(c.name+' dur '+c.duration.toFixed(2)+' peak '+c.peak+' tracks '+c.tracks.length)));
fs.writeFileSync('/home/user/mx/anims.json',JSON.stringify(r.filter(c=>!c.err)));await b.close()})();
