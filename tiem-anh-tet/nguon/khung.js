// 4 khung. Hình trang trí nằm trong tệp .webp (ô để mặt đã cắt trống), ảnh chụp nằm dưới hình.
// Tọa độ ghi theo ảnh gốc 1024 x 1536, nhân T để ra cỡ xuất 1200 x 1800.
const W=1200,H=1800,T=W/1024,WEB='https://comaitieuhoc-web.netlify.app/';
// "Lớp 5A" đứng giữa câu thì viết "lớp 5A"
const thuong=l=>l.replace(/^Lớp(?= )/,'lớp');
const tron=(x,y,w,h,zoom)=>({x:(x+w/2)*T,y:(y+h/2)*T,r:(Math.max(w,h)/2+4)*T,zoom});
const MAU={tua:'#fff1c2',vien:'#7d0d18',chuc:'#fff1c2'};
const DE={tua:l=>`${l} du xuân`,mau:MAU,yTua:108,yChuc:1392,chuc:'Cưỡi dê đi học, vui như ngày Tết',huong:'Đưa mặt vào vòng tròn, cười thật tươi.',
 moi:'Muốn cả lớp mỗi bạn một chú dê giấy, chạm nhẹ là lắc?',nut:'Xem Đàn dê lắc lư',link:WEB+'dan-de-lac-lu/'};
const KHUNG=[
{id:'cay-mai',hinh:'/*WEBP cay-mai*/',ten:'Cây mai lớp mình',mota:'Sáu bạn là sáu bông mai. Chụp lần lượt từng bạn.',huong:'Từng bạn đưa mặt vào giữa bông mai.',
 o:[[435,253,147,148],[184,458,146,148],[686,462,147,147],[114,747,147,149],[436,746,147,148],[762,750,148,147]].map(a=>tron(...a,1.7)),
 tua:l=>`Cây mai ${thuong(l)}`,mau:{...MAU,chuc:'#a5121f'},yTua:98,yChuc:1412,chuc:'Mỗi bạn một bông, cả lớp một mùa xuân',
 moi:'Muốn có cây mai thật ở góc lớp, mỗi bạn tự viết lời lên bông của mình?',nut:'Xem Cây mai lớp mình',link:WEB+'cay-mai-lop-minh/'},
{...DE,id:'cuoi-de-nam',hinh:'/*WEBP cuoi-de-nam*/',ten:'Cưỡi dê: bạn nam',mota:'Ló mặt vào là thành kỵ sĩ áo dài cưỡi dê.',o:[tron(328,378,250,246,1.7)]},
{...DE,id:'cuoi-de-nu',hinh:'/*WEBP cuoi-de-nu*/',ten:'Cưỡi dê: bạn nữ',mota:'Áo dài đỏ, tóc bím, tay cầm cành mai.',o:[tron(337,385,243,248,1.7)]},
{id:'hashtag',hinh:'/*WEBP hashtag*/',ten:'Hashtag Tết',mota:'Cả tổ chụp chung, chọn ba bảng hashtag để gắn vào ảnh.',huong:'Cả tổ đứng sát vào nhau nhé.',
 o:[{x:168*T,y:470*T,w:682*T,h:420*T,zoom:1}],tag:true,
 tua:l=>`Tết của ${thuong(l)}`,mau:MAU,yTua:142,yChuc:1402,chuc:'Chúc mừng năm mới Đinh Mùi 2027',
 moi:'Muốn có bảng hashtag thật để các con cầm trên tay?',nut:'Xem Hashtag Tết cầm tay',link:WEB+'hashtag-tet-cam-tay/'}];
