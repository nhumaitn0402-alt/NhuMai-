const {chromium}=require('playwright'),fs=require('fs');const D=__dirname+'/';
const F={'cay-mai':['n4','n2','n3','n1','n5','n6'],'cuoi-de-nam':['g5'],'cuoi-de-nu':['g2'],hashtag:['nhom'],'li-xi':['n6'],'xe-ve-que':['n3','n4','n1','n2'],'nha-tet':['o1','o2','o3','o6'],'bao-xuan':['nhom_doc']};
(async()=>{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-video-capture='+D+'cam.y4m']});
await Promise.all([(async()=>{const p=await b.newPage();p.setDefaultTimeout(12000);await p.goto('file:///home/user/NhuMai-/tiem-anh-tet/index.html');await p.waitForSelector('body[data-san]');
 for(const[k,a]of Object.entries(F)){const u=a.map(x=>'data:image/png;base64,'+fs.readFileSync(D+`m_${x}.png`,'base64'));
  const r=await p.evaluate(async([k,u])=>{const f=KHUNG.find(x=>x.id==k),im=await Promise.all(u.map(nap)),ra=[];for(const day of[0,1]){const c=document.createElement('canvas');c.width=1200;c.height=1800;ghep(c.getContext('2d'),f,f.o.map((s,i)=>({...s,dx:0,dy:0,lat:false,anh:day?im[i]:null})),day?'xuat':'mau',TAG.slice(0,3).map((t,i)=>({t,x:VI_TRI[i][0],y:VI_TRI[i][1],g:VI_TRI[i][2]})),'Lớp 5A',f.chuc);ra.push(c.toDataURL('image/jpeg',.93))}return ra},[k,u]);
  r.forEach((x,i)=>fs.writeFileSync(D+`k_${k}_${i}.jpg`,Buffer.from(x.split(',')[1],'base64')))}
 fs.writeFileSync(D+'o.json',JSON.stringify(await p.evaluate(()=>KHUNG[0].o)))})(),
(async()=>{const c=await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1.5});const p=await c.newPage();p.setDefaultTimeout(12000);await p.goto('file:///home/user/NhuMai-/tiem-anh-tet/index.html');await p.waitForSelector('body[data-san]');
 await p.click('.the:nth-child(3)');await p.waitForSelector('#nutchup:enabled');await p.waitForTimeout(500);await p.screenshot({path:D+'a0.png'});await p.click('#nutchup');
 for(const n of[3,2,1]){await p.waitForFunction(n=>document.getElementById('dem').textContent==n,n);await p.screenshot({path:D+`a${4-n}.png`})}
 await p.waitForSelector('#xong:visible');await p.waitForTimeout(500);let i=0;for(const t of['Lớp 5A','Lớp 5','Lớp 5 H','Lớp 5 Hoa','Lớp 5 Hoa M','Lớp 5 Hoa Mai']){await p.fill('#lop',t);await p.waitForTimeout(150);await p.screenshot({path:D+`b${i++}.png`})}
 console.log(JSON.stringify(await p.evaluate(()=>Object.fromEntries(['nutchup','lop','in','to'].map(i=>[i,(r=>[r.x,r.y,r.width,r.height].map(Math.round))(document.getElementById(i).getBoundingClientRect())])))))})()]);
await b.close()})().catch(e=>{console.error(e);process.exit(1)})
