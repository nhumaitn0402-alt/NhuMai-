s=open('canh.html').read();st=s[s.index('<style>'):s.index('</style>')+8]
open('bia.html','w').write('<!doctype html><meta charset=utf-8>'+st+'''<div class="s do"><div class=tia></div>
<div class=nh style="top:200px;transform:translateX(-50%) rotate(-2deg);font-size:46px">MỖI EM ĐỀU CÓ CHỖ CỦA MÌNH</div>
<div class="t v" style="top:310px;font-size:140px"><span class=vang>TIỆM ẢNH TẾT</span><br>LỚP MÌNH</div>
'''+''.join(f'<img class=a src=k_{k}_1.jpg style="width:{w}px;left:{x}px;top:{y}px;transform:rotate({r}deg);border:11px solid #fff;border-radius:16px;box-shadow:0 20px 44px #0009">' for k,w,x,y,r in [('bao-xuan',440,30,720,-11),('xe-ve-que',440,610,720,11),('cay-mai',540,270,670,0)])+'''
<img class=a src=hs_n1.png style="width:400px;left:-10px;top:1235px"><img class=a src=hs_n2.png style="width:400px;left:690px;top:1235px">
<div class=t style="top:1640px;font-size:40px;font-weight:800">Cô Mai Tiểu Học</div></div>''')
