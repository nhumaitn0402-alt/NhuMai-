const {chromium}=require('playwright'),fs=require('fs');const D=__dirname+'/',[,,mode,a,b]=process.argv;
(async()=>{const br=await chromium.launch({args:['--allow-file-access-from-files']}),p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
const f=D+`_c${process.pid}.html`;fs.writeFileSync(f,fs.readFileSync(D+'canh.html','utf8').replace('{{TL}}',fs.readFileSync(D+'tl.json')).replace('{{O}}',fs.readFileSync(D+'o.json')));await p.goto('file://'+f);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
if(mode=='thu'){fs.writeFileSync(D+'moc.json',JSON.stringify(await p.evaluate(()=>MOC)));let i=0;for(const t of a.split(',')){await p.evaluate(t=>ve(t),+t);await p.screenshot({path:D+`t${String(i++).padStart(2,'0')}.jpg`,type:'jpeg',quality:85})}}
else for(let i=+a;i<+b;i++){await p.evaluate(t=>ve(t),i/30);await p.screenshot({path:D+`ra/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:94})}
fs.unlinkSync(f);await br.close()})().catch(e=>{console.error(e);process.exit(1)});
