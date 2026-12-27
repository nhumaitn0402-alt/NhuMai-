// Hình vẽ của 3 khung. Mỗi khung có lớp sau (dưới ảnh) và lớp trước (đè lên ảnh). Cỡ 1200 x 1600.
const W=1200,H=1600,WEB='https://comaitieuhoc-web.netlify.app/';
const svg=s=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
// "Lớp 5A" đứng giữa câu thì viết "lớp 5A"
const thuong=l=>l.replace(/^Lớp(?= )/,'lớp');
const vong=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cos=d=>Math.cos(d*Math.PI/180),sin=d=>Math.sin(d*Math.PI/180);
// bông mai nhỏ
const mai=(x,y,s=1,g=0,c=['#ffd23a','#f3ab12'])=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${vong(5,i=>`<circle cx="${22*sin(i*72)}" cy="${-22*cos(i*72)}" r="17" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.5"/>`)}<circle r="13" fill="${c[0]}"/>${vong(8,i=>`<path d="M0 0L${15*sin(i*45)} ${-15*cos(i*45)}" stroke="#c8521a" stroke-width="2.5"/><circle cx="${15*sin(i*45)}" cy="${-15*cos(i*45)}" r="3" fill="#c8521a"/>`)}<circle r="4.5" fill="#8c2f10"/></g>`;
const dao=(x,y,s,g)=>mai(x,y,s,g,['#ff9fb8','#e8587f']);
const nu=(x,y,g=0)=>`<g transform="translate(${x} ${y}) rotate(${g})"><ellipse rx="10" ry="14" fill="#ffd23a" stroke="#f3ab12" stroke-width="2.5"/><path d="M-10 4Q0 24 10 4Q0 12-10 4" fill="#5d9a3a"/></g>`;
const la=(x,y,g,s=1)=>`<path transform="translate(${x} ${y}) rotate(${g}) scale(${s})" d="M0 0Q22-20 52 0Q22 20 0 0Z" fill="#6fae3f" stroke="#4b8429" stroke-width="2.5"/>`;
const may=(x,y,s,c,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><circle cx="-70" r="42"/><circle cx="-15" cy="-28" r="58"/><circle cx="55" cy="-6" r="48"/><rect x="-112" y="0" width="215" height="42" rx="21"/></g>`;
const longden=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-200V-70" stroke="#f2b632" stroke-width="6"/><ellipse rx="78" ry="64" fill="#e32c38"/><ellipse rx="46" ry="64" fill="none" stroke="#ff7a6e" stroke-width="5"/><path d="M0-64V64" stroke="#ff7a6e" stroke-width="5"/><rect x="-36" y="-78" width="72" height="20" rx="6" fill="#f2b632"/><rect x="-36" y="58" width="72" height="20" rx="6" fill="#f2b632"/><path d="M-20 78V130M0 78V145M20 78V130" stroke="#f2b632" stroke-width="7" stroke-linecap="round"/></g>`;
// dê con đứng nhìn thẳng
const deCon=(x,y,s=1,ao='#d8263a')=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#5b3a2a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<rect x="-48" y="150" width="30" height="52" rx="12" fill="#fff"/><rect x="18" y="150" width="30" height="52" rx="12" fill="#fff"/><path d="M-48 188h30M18 188h30" stroke-width="13"/>
<path d="M-70 158Q-78 62 0 60Q78 62 70 158Q0 184-70 158Z" fill="${ao}"/><path d="M0 66V168" stroke="#ffd23a"/><circle cx="0" cy="106" r="7" fill="#ffd23a" stroke="none"/><circle cx="0" cy="138" r="7" fill="#ffd23a" stroke="none"/>
<path d="M-42-66Q-66-128-104-116Q-92-76-62-44M42-66Q66-128 104-116Q92-76 62-44" fill="#e2b578"/>
<path d="M-70-16Q-128-30-130 10Q-100 34-66 14M70-16Q128-30 130 10Q100 34 66 14" fill="#ffe3d2"/>
<path d="M0-88C70-88 92-34 78 16C66 62 34 80 0 80S-66 62-78 16C-92-34-70-88 0-88Z" fill="#fff"/>
<g fill="#fff"><circle cx="-30" cy="-78" r="25"/><circle cx="30" cy="-78" r="25"/><circle cx="0" cy="-90" r="28"/></g><circle cy="-70" r="34" fill="#fff" stroke="none"/>
<ellipse cy="42" rx="40" ry="29" fill="#ffe3d2" stroke="none"/><path d="M-9 30Q0 42 9 30M-20 48Q0 66 20 48" fill="none"/>
<g stroke="none"><circle cx="-34" cy="-4" r="11" fill="#33211a"/><circle cx="34" cy="-4" r="11" fill="#33211a"/><circle cx="-30" cy="-8" r="4" fill="#fff"/><circle cx="38" cy="-8" r="4" fill="#fff"/><circle cx="-54" cy="24" r="13" fill="#ffb3ab"/><circle cx="54" cy="24" r="13" fill="#ffb3ab"/></g></g>`;
const vien=(c1,c2)=>`<rect x="20" y="20" width="1160" height="1560" rx="46" fill="none" stroke="${c1}" stroke-width="14"/><rect x="44" y="44" width="1112" height="1512" rx="30" fill="none" stroke="${c2}" stroke-width="4"/>`;
const bangChu=(y,c,v)=>`<path d="M120 ${y}L60 ${y+58}L120 ${y+116}H1080L1140 ${y+58}L1080 ${y}Z" fill="${c}" stroke="${v}" stroke-width="7" stroke-linejoin="round"/>`;

/* ---------- 1. Cây mai lớp mình ---------- */
const HOA=[[600,460,0],[238,590,14],[962,590,-14],[330,970,-8],[870,970,8]],RM=128;
const caymaiSau=svg(`<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#d92b36"/><stop offset="1" stop-color="#a5121f"/></linearGradient></defs><rect width="1200" height="1600" fill="url(#a)"/>
<circle cx="600" cy="760" r="560" fill="#ee4a45" opacity=".45"/>${may(170,330,.9,'#ff8a72',.4)}${may(1040,330,.8,'#ff8a72',.4)}${may(130,1240,.9,'#ff8a72',.3)}${may(1080,1240,.9,'#ff8a72',.3)}
<g fill="none" stroke="#6b3a22" stroke-linecap="round" stroke-linejoin="round"><path d="M600 1330C560 1210 650 1120 604 1000C570 910 620 780 600 520" stroke-width="54"/><path d="M606 1130C520 1120 420 1080 330 970M612 1080C700 1090 800 1060 870 970M598 900C500 850 330 800 238 600M602 850C720 810 880 760 962 600" stroke-width="30"/><path d="M430 1060C400 1130 330 1150 270 1150M770 1056C800 1130 880 1150 940 1140M420 806C420 760 400 730 410 690M780 790C790 740 800 720 790 680" stroke-width="15"/></g>
<path d="M590 1290C566 1210 630 1130 592 1010" stroke="#8f5636" stroke-width="10" fill="none" stroke-linecap="round"/>
${[[410,690,20],[790,680,-10],[270,1150,0],[940,1140,30],[600,760,12]].map(a=>mai(a[0],a[1],1.35,a[2])).join('')}
${nu(480,850,-20)}${nu(716,820,20)}${nu(500,1100,-10)}${nu(700,1100,10)}${la(520,700,200)}${la(660,690,-20)}${la(560,1160,190)}${la(650,1160,-15)}${la(330,1150,30)}${la(870,1140,150)}${la(100,770,40)}${la(1100,770,140)}
${HOA.map(([x,y,g])=>`<g transform="translate(${x} ${y}) rotate(${g})">${vong(5,i=>`<circle cx="${128*sin(i*72)}" cy="${-128*cos(i*72)}" r="88" fill="#ffd23a" stroke="#f0a30a" stroke-width="7"/>`)}${vong(5,i=>`<path d="M${150*sin(i*72)} ${-150*cos(i*72)}L${196*sin(i*72)} ${-196*cos(i*72)}" stroke="#f0a30a" stroke-width="6" stroke-linecap="round"/>`)}<circle r="${RM}" fill="#fff3c9"/></g>`).join('')}`);
const caymaiTruoc=svg(`${HOA.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${RM}" fill="none" stroke="#fff6d6" stroke-width="10"/>${vong(20,i=>`<circle cx="${x+(RM+9)*sin(i*18)}" cy="${y-(RM+9)*cos(i*18)}" r="6.5" fill="#c8521a"/>`)}`).join('')}
<path d="M470 1300H730L700 1432H500Z" fill="#2f6fb5" stroke="#1d4d85" stroke-width="7" stroke-linejoin="round"/><rect x="448" y="1270" width="304" height="46" rx="16" fill="#4489cf" stroke="#1d4d85" stroke-width="7"/><path d="M600 1330l34 38l-34 38l-34-38Z" fill="#ffd23a"/>
${deCon(290,1258,.86)}${deCon(910,1258,.86,'#1e8a63')}${bangChu(1428,'#fff3cf','#f2b632')}${vien('#f2b632','#ffdf87')}`);

/* ---------- 2. Cưỡi dê du xuân ---------- */
const DX=560,DY=560,RD=212;
const cuc=(n,cx,cy,rx,ry,r)=>vong(n,i=>`<circle cx="${cx+rx*cos(i*360/n)}" cy="${cy+ry*sin(i*360/n)}" r="${r}"/>`);
const chan=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})" stroke="#5b3a2a" stroke-width="7"><path d="M-30 0V160H30V0" fill="#fff7ea"/><path d="M-32 150H32V190Q0 200-32 190Z" fill="#5b3a2a"/></g>`;
const cuoideSau=svg(`<defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#8fd6ee"/><stop offset=".75" stop-color="#e2f6f2"/></linearGradient></defs><rect width="1200" height="1600" fill="url(#b)"/>
<circle cx="960" cy="360" r="105" fill="#ffd23a"/><circle cx="960" cy="360" r="140" fill="#ffd23a" opacity=".3"/>${may(210,420,1,'#fff')}${may(1010,560,.8,'#fff')}${may(150,760,.65,'#fff',.8)}
<path d="M0 1130Q250 960 560 1090T1200 1010V1600H0Z" fill="#a5d56c"/><path d="M0 1310Q400 1200 760 1310T1200 1290V1600H0Z" fill="#6fb548"/>
<path d="M0 1450Q500 1330 1200 1400V1600H0Z" fill="#f3d39a"/>
${[[90,1270],[190,1330],[1120,1230],[1060,1350],[60,1400]].map(a=>mai(a[0],a[1],.8,a[0])).join('')}
<g><path d="M1200 640C1100 660 1040 720 990 700M1110 664C1090 720 1100 750 1080 790" stroke="#7a4a30" stroke-width="16" fill="none" stroke-linecap="round"/>${dao(1000,700,1.3,0)}${dao(1080,790,1.2,20)}${dao(1100,650,1.4,40)}${dao(1165,690,1.1,10)}</g>
<circle cx="${DX}" cy="${DY}" r="${RD}" fill="#ffe9d6"/>`);
const cuoideTruoc=svg(`
${chan(330,1230,8)}${chan(760,1230,-10)}
<path d="M196 1080Q120 1040 130 980Q190 980 226 1040Z" fill="#fff7ea" stroke="#5b3a2a" stroke-width="7"/>
<g fill="#fff7ea" stroke="#5b3a2a" stroke-width="14">${cuc(16,530,1130,300,130,72)}</g><g fill="#fff7ea">${cuc(16,530,1130,300,130,72)}<ellipse cx="530" cy="1130" rx="320" ry="150"/></g>
<g fill="none" stroke="#e8d5b8" stroke-width="7" stroke-linecap="round"><path d="M270 1150q26 30 52 0M330 1220q26 30 52 0M700 1220q26 30 52 0M250 1070q26 30 52 0"/></g>
${chan(430,1260,3)}${chan(670,1260,-4)}
<g fill="#fff7ea" stroke="#5b3a2a" stroke-width="7" stroke-linejoin="round"><path d="M770 1130C800 1040 800 1000 830 960L980 1010C960 1100 900 1190 850 1200Z"/></g>
<g stroke="#5b3a2a" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
<path d="M850 830C820 740 850 690 905 672C900 730 915 780 930 820Z" fill="#e2b578"/><path d="M930 815C925 730 965 690 1020 690C1000 740 1000 780 1000 830Z" fill="#e2b578"/>
<path d="M850 880C780 860 730 890 722 930C770 962 820 950 858 926Z" fill="#ffd9c4"/>
<path d="M836 900C836 820 900 790 960 800C1040 812 1070 870 1096 930C1120 985 1090 1030 1030 1030C960 1050 836 1040 836 900Z" fill="#fff7ea"/>
<path d="M1010 1032Q1010 1100 965 1120Q950 1070 962 1036Z" fill="#fff"/>
<path d="M1090 960Q1070 972 1062 954M1096 990Q1050 1012 1010 984" fill="none"/></g>
<g fill="#fff7ea" stroke="#5b3a2a" stroke-width="7"><circle cx="880" cy="822" r="30"/><circle cx="925" cy="804" r="34"/><circle cx="972" cy="812" r="28"/></g><ellipse cx="925" cy="842" rx="62" ry="28" fill="#fff7ea"/>
<circle cx="965" cy="895" r="17" fill="#33211a"/><circle cx="971" cy="889" r="6" fill="#fff"/><circle cx="950" cy="960" r="25" fill="#ffb3ab"/>
<path d="M786 1080Q850 1130 930 1118L918 1160Q840 1176 772 1122Z" fill="#e32c38" stroke="#5b3a2a" stroke-width="7" stroke-linejoin="round"/><circle cx="880" cy="1172" r="30" fill="#ffd23a" stroke="#5b3a2a" stroke-width="7"/><path d="M880 1172v24" stroke="#5b3a2a" stroke-width="7"/>
<!-- áo dài -->
<g stroke="#5b1420" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
<path d="M440 1010Q380 1120 440 1210L520 1200Q500 1110 560 1040Z" fill="#fff"/><path d="M424 1206Q470 1190 528 1200L560 1240Q500 1262 426 1250Z" fill="#c98a1b"/>
<path d="M455 790Q560 760 665 790C720 860 740 960 760 1060Q640 1130 560 1106Q470 1120 372 1050C390 960 400 860 455 790Z" fill="#d8263a"/>
<path d="M462 800C380 800 300 760 262 690L322 650C360 710 420 740 480 746Z" fill="#d8263a"/><circle cx="284" cy="650" r="38" fill="#ffd9b8"/>
<path d="M650 795C720 840 760 900 800 960L742 1010C690 950 650 900 630 860Z" fill="#d8263a"/><circle cx="786" cy="996" r="36" fill="#ffd9b8"/>
<path d="M500 762Q560 812 620 762L612 806Q560 842 508 806Z" fill="#ffd23a"/></g>
<g fill="#ffd23a"><circle cx="560" cy="930" r="52" opacity=".95"/><circle cx="560" cy="866" r="8"/><circle cx="440" cy="1020" r="20"/><circle cx="680" cy="1020" r="20"/></g><path d="M560 890l30 40l-30 40l-30-40Z" fill="#d8263a"/>
<!-- cành mai trên tay -->
<path d="M296 720C280 600 250 520 200 440M262 560C290 510 300 480 296 440M238 500C200 500 170 520 150 540" stroke="#7a4a30" stroke-width="13" fill="none" stroke-linecap="round"/>${mai(200,430,1.5,0)}${mai(298,430,1.2,30)}${mai(146,544,1.2,10)}${mai(256,556,1,40)}${nu(222,490,-20)}
<circle cx="284" cy="650" r="38" fill="#ffd9b8" stroke="#5b1420" stroke-width="7"/>
<!-- viền mặt, khăn đóng -->
<circle cx="${DX}" cy="${DY}" r="${RD}" fill="none" stroke="#fff" stroke-width="16"/>
<g stroke="#122a63" stroke-width="7"><path d="M352 470Q340 330 560 316Q780 330 768 470Q680 404 560 404T352 470Z" fill="#2453b3"/><path d="M356 430Q400 356 560 350T764 430M372 380Q430 330 560 326T748 380" fill="none" stroke="#ffd23a" stroke-width="8"/></g>${mai(560,376,.95,0)}
${bangChu(1428,'#d8263a','#ffd23a')}${vien('#d8263a','#ffd23a')}`);

/* ---------- 3. Hashtag Tết ---------- */
const OX=110,OY=250,OW=980,OH=960;
const oHash=`<rect x="${OX}" y="${OY}" width="${OW}" height="${OH}" rx="36"`;
const hashSau=svg(`<rect width="1200" height="1600" fill="#ffc531"/>${vong(24,i=>`<path d="M600 730L${600+1500*cos(i*15)} ${730+1500*sin(i*15)}L${600+1500*cos(i*15+7.5)} ${730+1500*sin(i*15+7.5)}Z" fill="#ffd769"/>`)}${oHash} fill="#fff"/>`);
const hashTruoc=svg(`${oHash} fill="none" stroke="#fff" stroke-width="26"/><rect x="${OX-15}" y="${OY-15}" width="${OW+30}" height="${OH+30}" rx="48" fill="none" stroke="#c8202f" stroke-width="9"/>
<path d="M0 1470Q300 1400 600 1455T1200 1440V1600H0Z" fill="#c8202f"/>
<g stroke="#7a4a30" fill="none" stroke-linecap="round"><path d="M0 330C80 320 130 270 170 190M70 310C100 330 130 350 180 340" stroke-width="17"/><path d="M1200 330C1120 320 1070 270 1030 190M1130 310C1100 330 1070 350 1020 340" stroke-width="17"/></g>
${dao(170,190,1.6,0)}${dao(100,280,1.7,20)}${dao(185,345,1.4,40)}${dao(36,340,1.5,10)}${mai(1030,190,1.6,0)}${mai(1100,280,1.7,20)}${mai(1015,345,1.4,40)}${mai(1164,340,1.5,10)}
${deCon(146,1370,.95)}${deCon(1054,1370,.95,'#1e8a63')}${vien('#c8202f','#fff')}`);

const KHUNG=[
{id:'cay-mai',ten:'Cây mai lớp mình',mota:'Năm bạn là năm bông mai. Chụp lần lượt từng bạn.',huong:'Từng bạn đưa mặt vào giữa bông mai.',
 sau:caymaiSau,truoc:caymaiTruoc,o:HOA.map(([x,y])=>({x,y,r:RM,zoom:1.7})),
 tua:l=>`Cây mai ${thuong(l)}`,mau:{tua:'#fff3cf',vien:'#7d0d18',chuc:'#a5121f'},yTua:150,chuc:'Mỗi bạn một bông, cả lớp một mùa xuân',yChuc:1487,
 moi:'Muốn có cây mai thật ở góc lớp, mỗi bạn tự viết lời lên bông của mình?',nut:'Xem Cây mai lớp mình',link:WEB+'cay-mai-lop-minh/'},
{id:'cuoi-de',ten:'Cưỡi dê du xuân',mota:'Một bạn ló mặt vào, thành kỵ sĩ áo dài cưỡi dê.',huong:'Đưa mặt vào vòng tròn, cười thật tươi.',
 sau:cuoideSau,truoc:cuoideTruoc,o:[{x:DX,y:DY,r:RD,zoom:1.7}],
 tua:l=>`${l} du xuân`,mau:{tua:'#d8263a',vien:'#ffffff',chuc:'#fff3cf'},yTua:160,chuc:'Cưỡi dê đi học, vui như ngày Tết',yChuc:1487,
 moi:'Muốn cả lớp mỗi bạn một chú dê giấy, chạm nhẹ là lắc?',nut:'Xem Đàn dê lắc lư',link:WEB+'dan-de-lac-lu/'},
{id:'hashtag',ten:'Hashtag Tết',mota:'Cả tổ chụp chung, chọn ba bảng hashtag để gắn vào ảnh.',huong:'Cả tổ đứng sát vào nhau nhé.',
 sau:hashSau,truoc:hashTruoc,o:[{x:OX,y:OY,w:OW,h:OH,zoom:1}],tag:true,
 tua:l=>`Tết của ${thuong(l)}`,mau:{tua:'#c8202f',vien:'#ffffff',chuc:'#fff3cf'},yTua:140,chuc:'Chúc mừng năm mới Đinh Mùi 2027',yChuc:1512,coChuc:44,
 moi:'Muốn có bảng hashtag thật để các con cầm trên tay?',nut:'Xem Hashtag Tết cầm tay',link:WEB+'hashtag-tet-cam-tay/'}];

// Bé hoạt hình để xem thử khi chưa có ảnh
const be=(da,toc,kieu)=>`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="${kieu%2?'#cfeaf5':'#fde3d0'}"/><path d="M130 600Q140 500 300 490T470 600Z" fill="${kieu%2?'#2f7fd6':'#2bb673'}"/>
${kieu%2?`<circle cx="170" cy="330" r="52" fill="${toc}"/><circle cx="430" cy="330" r="52" fill="${toc}"/><path d="M160 330Q150 130 300 126T440 330Z" fill="${toc}"/>`:`<path d="M176 320Q150 150 300 136T424 320Z" fill="${toc}"/>`}
<circle cx="176" cy="330" r="24" fill="${da}"/><circle cx="424" cy="330" r="24" fill="${da}"/><ellipse cx="300" cy="330" rx="124" ry="134" fill="${da}"/>
<path d="${kieu%2?'M178 300Q200 190 300 192T422 300Q380 250 300 246T178 300Z':'M178 290Q190 180 310 176Q420 190 422 290Q370 270 330 220Q270 280 178 290Z'}" fill="${toc}"/>
<path d="M232 330q20-24 40 0M328 330q20-24 40 0" stroke="#33211a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M250 376Q300 390 350 376Q340 430 300 430T250 376Z" fill="#a8323a"/><circle cx="218" cy="378" r="19" fill="#ff9d94" opacity=".7"/><circle cx="382" cy="378" r="19" fill="#ff9d94" opacity=".7"/></svg>`);
const BE=[be('#ffd9b8','#33211a',1),be('#f6c9a0','#2b1b14',2),be('#ffdcc0','#4a2c1c',3),be('#eebd92','#1f1512',4),be('#ffd2ae','#33211a',5)];
