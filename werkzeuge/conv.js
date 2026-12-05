const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/mx/conv.html');
const r=await p.evaluate(([f,d])=>go(f,d),[process.argv[2],process.argv[3].split(',')]);
fs.writeFileSync(process.argv[4],Buffer.from(r.b64,'base64'));console.log(r.info.join('\n'));await b.close()})();
