const $=id=>document.getElementById(id),to=$('to'),cto=to.getContext('2d'),video=document.createElement('video');
video.muted=true;video.playsInline=true;
let K=null,o=[],chon=0,luong=null,dangDem=false,luot=0,cams=[],camIdx=0,soi=true,lop='Lớp 5A',tags=[],keo=null,veLai=true;
const TAG=['#TếtĐinhMùi','#LìXìĐâuRồi','#NghỉTếtThôi','#HếtBàiTập','#ĂnTếtHếtMình','#LớpMìnhLàNhất','#MêBánhChưng','#XuânVềRồi'];
const VI_TRI=[[500,1105,-4],[680,1235,3],[575,1365,-2]];
const nap=src=>new Promise((ok,loi)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=loi;i.src=src});
const rong=s=>s.videoWidth||s.naturalWidth||s.width,cao=s=>s.videoHeight||s.naturalHeight||s.height;
const khungO=s=>s.r?{x:s.x-s.r,y:s.y-s.r,w:2*s.r,h:2*s.r}:s;
function duong(c,s){c.beginPath();s.r?c.arc(s.x,s.y,s.r,0,7):c.rect(s.x,s.y,s.w,s.h)}
function gioiHan(s,src){const b=khungO(s),t=Math.max(b.w/rong(src),b.h/cao(src))*s.zoom,mx=(rong(src)*t-b.w)/2,my=(cao(src)*t-b.h)/2;s.dx=Math.max(-mx,Math.min(mx,s.dx));s.dy=Math.max(-my,Math.min(my,s.dy));return t}
function veAnh(c,s,src,lat){const b=khungO(s),t=gioiHan(s,src);c.save();duong(c,s);c.clip();c.translate(b.x+b.w/2+s.dx,b.y+b.h/2+s.dy);c.scale(lat?-t:t,t);c.drawImage(src,-rong(src)/2,-cao(src)/2);c.restore()}
function chu(c,t,x,y,co,mau,vien,day,max){c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';do{c.font=`800 ${co}px "Baloo 2","Segoe UI",sans-serif`;co-=2}while(c.measureText(t).width>max&&co>16);if(vien){c.strokeStyle=vien;c.lineWidth=day;c.strokeText(t,x,y)}c.fillStyle=mau;c.fillText(t,x,y)}
// Tiêu đề uốn cong theo bảng tên phía trên
function chuCong(c,t,y,mau,vien){const ks=[...t.normalize('NFC')],R=1450;let co=94;c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 do{c.font=`800 ${co}px "Baloo 2","Segoe UI",sans-serif`;co-=2}while(c.measureText(t).width>620&&co>20);
 const tong=c.measureText(ks.join('')).width,vt=ks.map((k,i)=>(c.measureText(ks.slice(0,i+1).join('')).width-c.measureText(k).width/2-tong/2)/R);
 for(const net of[1,0])ks.forEach((k,i)=>{c.save();c.translate(W/2,y+R);c.rotate(vt[i]);if(net){c.strokeStyle=vien;c.lineWidth=16;c.strokeText(k,0,-R)}else{c.fillStyle=mau;c.fillText(k,0,-R)}c.restore()});c.restore()}
// Ô chưa có ảnh: nền kem và mặt cười
function oTrong(c,s,so){const b=khungO(s),x=b.x+b.w/2,y=b.y+b.h/2;c.save();duong(c,s);const g=c.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,'#fff6e2');g.addColorStop(1,'#ffdcae');c.fillStyle=g;c.fill();
 if(so)chu(c,so,x,y+6,b.h*.5,'#d08a4a',null,0,b.w);
 else for(const d of s.r||b.w<400?[0]:[-1,0,1]){const r=s.r||Math.min(150,b.w/2),cx=x+d*225,cy=y+(d?18:-6);c.strokeStyle='#d08a4a';c.lineWidth=r*.075;c.lineCap='round';for(const e of[-1,1]){c.beginPath();c.arc(cx+e*r*.32,cy-r*.08,r*.13,Math.PI*1.1,Math.PI*1.9);c.stroke()}c.beginPath();c.arc(cx,cy+r*.08,r*.36,.15*Math.PI,.85*Math.PI);c.stroke()}
 c.restore()}
function veTag(c,g,i){c.save();c.translate(g.x,g.y);c.rotate(g.g*Math.PI/180);c.font='800 50px "Baloo 2","Segoe UI",sans-serif';const w=Math.min(560,c.measureText(g.t).width+64);g.w=w;
 c.fillStyle='#0003';c.beginPath();c.roundRect(-w/2+4,-44+8,w,88,26);c.fill();
 c.fillStyle=['#c8202f','#1e8a63','#1e5aa8'][i%3];c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.roundRect(-w/2,-44,w,88,26);c.fill();c.stroke();chu(c,g.t,0,4,50,'#fff',null,0,w-40);c.restore()}
// Ghép một tấm: lớp sau, ảnh, lớp trước, chữ
function ghep(c,k,ds,loai,tg,tenLop,loiChuc){
 c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);c.fillStyle='#fff';c.fillRect(0,0,W,H);
 ds.forEach((s,i)=>{if(s.anh)veAnh(c,s,s.anh,s.lat);
  else if(loai==='song'&&i===chon&&luong&&video.readyState>1)veAnh(c,s,video,soi);
  else oTrong(c,s,loai==='song'&&ds.length>1?String(i+1):'')});
 c.drawImage(k.anhKhung,0,0,W,H);
 if(loai==='song'&&ds.length>1&&!ds.every(s=>s.anh)||loai==='song'&&dangDem){const s=ds[chon];c.save();c.strokeStyle='#2f7fd6';c.lineWidth=12;c.setLineDash([34,20]);duong(c,s);c.stroke();c.restore()}
 chuCong(c,k.tua(tenLop),k.yTua*T,k.mau.tua,k.mau.vien);
 chu(c,loiChuc,W/2,k.yChuc*T,64,k.mau.chuc,null,0,730);
 if(k.tag)tg.forEach((g,i)=>veTag(c,g,i));
}
const nhanDay=()=>o.length&&o.every(s=>s.anh);
function vong_(){if(K&&(veLai||(luong&&!nhanDay()))){ghep(cto,K,o,'song',tags,lop,$('chuc').value);veLai=false}requestAnimationFrame(vong_)}
function capNhat(){veLai=true;const day=nhanDay(),n=o.length;
 $('xong').hidden=!day;$('nutchup').hidden=day;$('moi').hidden=!day;
 $('nutchup').textContent=dangDem?'Đang đếm…':n>1?`Chụp bạn thứ ${chon+1}`:'Chụp';$('nutchup').disabled=dangDem||!luong;
 $('huong').textContent=day?'Xong rồi! Kéo ảnh trong khung để chỉnh cho vừa mặt.':K.huong;
 $('chuplai').textContent=n>1?`Chụp lại bạn thứ ${chon+1}`:'Chụp lại';$('chuplai').disabled=dangDem||!o[chon].anh;
 $('lat').disabled=!o[chon].anh;$('zoom').value=o[chon].zoom;$('doicam').hidden=cams.length<2||day;
 for(const id of['file','ve','doicam'])$(id).disabled=dangDem}
function bao(t){$('loi').textContent=t;$('loi').hidden=!t}
async function moCam(){const l=luot;tatCam();bao('');
 try{if(!navigator.mediaDevices)throw{name:'khong'};
  const v=cams.length?{deviceId:{exact:cams[camIdx].deviceId}}:{facingMode:'user'};
  const s=await navigator.mediaDevices.getUserMedia({video:{...v,width:{ideal:1920},height:{ideal:1080}},audio:false});
  if(l!==luot){s.getTracks().forEach(t=>t.stop());return}
  luong=s;soi=s.getVideoTracks()[0].getSettings().facingMode!=='environment';video.srcObject=s;await video.play();
  if(l!==luot)return;
  if(!cams.length){cams=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId);const id=s.getVideoTracks()[0].getSettings().deviceId;camIdx=Math.max(0,cams.findIndex(d=>d.deviceId===id))}
 }catch(e){if(l!==luot)return;tatCam();
  bao(e.name==='NotAllowedError'?'Trình duyệt chưa được phép dùng camera. Bấm biểu tượng camera hoặc ổ khóa cạnh thanh địa chỉ, chọn Cho phép, rồi mở lại khung này. Hoặc bấm "Lấy ảnh có sẵn".':e.name==='NotReadableError'?'Camera đang được phần mềm khác dùng (Zoom, Zalo…). Tắt phần mềm đó rồi mở lại khung này.':'Máy này chưa thấy camera. Thầy cô bấm "Lấy ảnh có sẵn" để ghép ảnh chụp bằng điện thoại.')}
 capNhat()}
function tatCam(){if(luong)luong.getTracks().forEach(t=>t.stop());luong=null;video.srcObject=null}
const doi=ms=>new Promise(r=>setTimeout(r,ms));
function sangOTiep(){const i=o.findIndex(s=>!s.anh);if(i>=0)chon=i;else tatCam()}
async function chup(){if(dangDem||!luong||nhanDay())return;const l=luot;dangDem=true;capNhat();
 for(const n of[3,2,1]){$('dem').textContent=n;await doi(900);if(l!==luot)return}
 $('dem').textContent='';dangDem=false;
 if(!luong||video.readyState<2){bao('Camera vừa bị ngắt. Mở lại khung này để chụp tiếp.');capNhat();return}
 const a=document.createElement('canvas');a.width=video.videoWidth;a.height=video.videoHeight;a.getContext('2d').drawImage(video,0,0);
 // Xem trước thì soi gương, ảnh lưu thì đúng chiều để chữ trên bảng cầm tay đọc được
 const s=o[chon];s.anh=a;s.lat=false;if(soi)s.dx=-s.dx;
 $('chop').classList.remove('on');void $('chop').offsetWidth;$('chop').classList.add('on');sangOTiep();capNhat()}
async function mo(k){luot++;K=k;dangDem=false;$('dem').textContent='';chon=0;o=k.o.map(s=>({...s,dx:0,dy:0,anh:null,lat:false}));
 tags=TAG.slice(0,3).map((t,i)=>({t,x:VI_TRI[i][0],y:VI_TRI[i][1],g:VI_TRI[i][2]}));
 $('ten').textContent=k.ten;$('chuc').value=k.chuc;$('khutag').hidden=!k.tag;$('tagrieng').value='';$('moichu').textContent=k.moi;$('moilink').textContent=k.nut;$('moilink').href=k.link;
 veNutTag();$('chon').hidden=true;$('chup').hidden=false;scrollTo(0,0);capNhat();await moCam()}
function dong(){luot++;tatCam();K=null;dangDem=false;$('dem').textContent='';bao('');$('chup').hidden=true;$('chon').hidden=false;veThe()}
function veNutTag(){$('tags').replaceChildren(...TAG.map(t=>{const b=document.createElement('button'),co=tags.some(g=>g.t===t);b.textContent=t;b.setAttribute('aria-pressed',co);
 b.onclick=()=>{co?tags=tags.filter(g=>g.t!==t):themTag(t);veNutTag();veLai=true};return b}))}
function themTag(t,rieng){if(tags.length>=3)tags.shift();const v=VI_TRI.find(v=>!tags.some(g=>g.v===v||(Math.abs(g.x-v[0])<90&&Math.abs(g.y-v[1])<60)))||VI_TRI[2];tags.push({t,rieng,v,x:v[0],y:v[1],g:v[2]})}
function veThe(){for(const k of KHUNG)ghep(k.cv.getContext('2d'),k,k.o.map(s=>({...s,dx:0,dy:0,zoom:1.35})),'mau',TAG.slice(0,3).map((t,i)=>({t,x:VI_TRI[i][0],y:VI_TRI[i][1],g:VI_TRI[i][2]})),lop,k.chuc)}
// kéo ảnh, kéo hashtag
const diem=e=>{const r=to.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
to.onpointerdown=e=>{const[x,y]=diem(e);
 if(K.tag)for(let i=tags.length-1;i>=0;i--){const g=tags[i];if(Math.abs(x-g.x)<g.w/2&&Math.abs(y-g.y)<60){keo={v:g,k:'xy',x,y};break}}
 if(!keo){const i=o.findIndex(s=>s.r?Math.hypot(x-s.x,y-s.y)<s.r:x>s.x&&x<s.x+s.w&&y>s.y&&y<s.y+s.h);if(i<0||dangDem)return;chon=i;keo={v:o[i],k:'d',x,y};capNhat()}
 to.setPointerCapture(e.pointerId)};
to.onpointermove=e=>{if(!keo)return;const[x,y]=diem(e),a=x-keo.x,b=y-keo.y;keo.x=x;keo.y=y;
 if(keo.k==='xy'){keo.v.x=Math.max(120,Math.min(W-120,keo.v.x+a));keo.v.y=Math.max(80,Math.min(H-80,keo.v.y+b))}else{keo.v.dx+=a;keo.v.dy+=b}veLai=true};
to.onpointerup=to.onpointercancel=()=>keo=null;
$('nutchup').onclick=chup;$('ve').onclick=dong;
$('chuplai').onclick=()=>{o[chon].anh=null;luong?capNhat():moCam();capNhat()};
$('zoom').oninput=e=>{o[chon].zoom=+e.target.value;veLai=true};
$('lat').onclick=()=>{o[chon].lat=!o[chon].lat;o[chon].dx*=-1;veLai=true};
$('doicam').onclick=()=>{camIdx=(camIdx+1)%cams.length;moCam()};
$('lop').oninput=e=>{lop=e.target.value.trim()||'lớp mình';veLai=true};$('chuc').oninput=()=>veLai=true;
$('tagrieng').oninput=e=>{let t=e.target.value.replace(/\s+/g,'').replace(/^#*/,'#');const g=tags.find(g=>g.rieng);
 if(t==='#')tags=tags.filter(g=>!g.rieng);else if(g)g.t=t;else themTag(t,true);veNutTag();veLai=true};
$('file').onclick=()=>$('tep').click();
$('tep').onchange=async e=>{const l=luot,fs=[...e.target.files];e.target.value='';let hong=0;bao('');
 for(const f of fs){if(o[chon].anh&&!nhanDay())sangOTiep();const u=URL.createObjectURL(f);
  try{const im=await nap(u);if(l!==luot)return;Object.assign(o[chon],{anh:im,lat:false,dx:0,dy:0});if(nhanDay()){tatCam();break}sangOTiep()}catch(_){hong++}}
 if(hong)bao(`Có ${hong} tệp không mở được. Thầy cô dùng ảnh JPG hoặc PNG nhé.`);capNhat()};
const xuat=()=>new Promise(r=>{const c=document.createElement('canvas');c.width=W;c.height=H;ghep(c.getContext('2d'),K,o,'xuat',tags,lop,$('chuc').value);c.toBlob(r,'image/jpeg',.94)});
$('tai').onclick=async()=>{const u=URL.createObjectURL(await xuat()),a=document.createElement('a'),d=new Date;a.href=u;a.download=`${K.id}-${[d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join('')}.jpg`;a.click();setTimeout(()=>URL.revokeObjectURL(u),9000)};
$('in').onclick=async()=>{const u=URL.createObjectURL(await xuat()),i=$('toin');i.src=u;await i.decode();print()};
addEventListener('keydown',e=>{if(e.code==='Space'&&K&&!/INPUT|BUTTON|A/.test(e.target.tagName)){e.preventDefault();chup()}});
(async()=>{await Promise.all(['ế','a'].map(t=>document.fonts.load('800 60px "Baloo 2"',t))).catch(()=>{});
 await Promise.all(KHUNG.map(async k=>k.anhKhung=await nap(k.hinh)));
 for(const k of KHUNG){
  const b=document.createElement('button');b.className='the';b.innerHTML=`<canvas width="${W/2}" height="${H/2}"></canvas><span class="ten">${k.ten}</span><small>${k.mota}</small>`;k.cv=b.firstChild;b.onclick=()=>mo(k);$('ds').append(b)}
 veThe();vong_();document.body.dataset.san='1'})();
