import os; os.environ['U2NET_HOME']=os.path.abspath('u2net')
from PIL import Image
import numpy as np,cv2
from rembg import new_session,remove
R={}
for i in '123':
    im=Image.open(f'i{i}.png').convert('RGB'); 
    if im.width>im.height and im.width<900: raise SystemExit
    R[im.size]=im
P=[im for im in R.values()] ; ims=[Image.open(f'i{i}.png').convert('RGB') for i in '123']
phong=[x for x in ims if x.height>x.width][0]; ngang=[x for x in ims if x.width>x.height]
# bảng 6 ô có vạch trắng ở giữa
tr=lambda x:np.asarray(x.resize((1536,1024)))[508:515,300:1200].mean()
ngang.sort(key=tr); nhom,bang=ngang; nhom=nhom.resize((1536,1024),Image.LANCZOS);bang=bang.resize((1536,1024),Image.LANCZOS)
nhom.save('nhom.png')
O=[(5,6),(517,6),(1028,6),(5,517),(517,517),(1028,517)];CX=[(258,240),(780,240),(1292,245),(300,745),(780,745),(1290,750)]
o=[bang.crop((x,y,x+503,y+501)) for x,y in O]
def kh(i,s,dy=0):   # vuông cạnh s quanh mặt, lấp nền nếu ra ngoài ô
    c=o[i];x,y=CX[i][0]-O[i][0],CX[i][1]-O[i][1]+dy;a=np.asarray(c);p=300
    a=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_REPLICATE);h=s//2;return Image.fromarray(a[y+p-h:y+p+h,x+p-h:x+p+h]).resize((900,900),Image.LANCZOS)
for i in range(6): kh(i,470).save(f'm_n{i+1}.png');kh(i,330,10).save(f'm_g{i+1}.png');o[i].resize((900,900),Image.LANCZOS).save(f'm_o{i+1}.png')
nhom.crop((0,100,1190,814)).resize((1500,900),Image.LANCZOS).save('m_nhom.png');nhom.crop((452,250,1048,1024)).resize((900,1170),Image.LANCZOS).save('m_nhom_doc.png')
a=np.asarray(o[1]);a=cv2.copyMakeBorder(a,60,0,260,260,cv2.BORDER_REPLICATE);Image.fromarray(a).resize((int(a.shape[1]*1.35),int(a.shape[0]*1.35)),Image.LANCZOS).save('_c.png')
c=Image.open('_c.png');cx,cy=int((263+260)*1.35),int((234+60)*1.35);c.crop((cx-640,cy-340,cx+640,cy+380)).save('m_cam.png')
s=new_session('isnet-anime')
def vien(im,ten,z=2):
    im=im.resize((im.width*z,im.height*z),Image.LANCZOS);r=np.asarray(remove(im,session=s)).astype(float);al=r[...,3]/255;p=16
    rgb=np.pad(r[...,:3],((p,p),(p,p),(0,0)),mode='edge');al=np.pad(al,p);al[-p:]=0
    big=cv2.GaussianBlur(cv2.dilate((al>.5).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19))).astype(np.float32),(0,0),1.5)
    Image.fromarray(np.dstack([rgb*al[...,None]+255*(1-al[...,None]),np.maximum(big,al)*255]).clip(0,255).astype('uint8'),'RGBA').save(f'hs_{ten}.png')
for i in range(6): vien(o[i],f'n{i+1}')
vien(nhom.crop((1225,270,1536,1024)),'buon')
a=np.asarray(phong.resize((1080,1920),Image.LANCZOS)).astype(int);m=((a[...,0]>170)&(a[...,2]>170)&(a[...,1]<110)).astype(np.uint8)
m=cv2.dilate(m,np.ones((5,5),np.uint8));y,x=np.where(m>0);print('tv',x.min(),y.min(),x.max(),y.max());Image.fromarray(np.dstack([a,255*(1-m)]).astype('uint8'),'RGBA').save('phong.png')
S=Image.new('RGB',(2100,900),'#3388cc')
for i,f in enumerate(['hs_n1','hs_n2','hs_n3','hs_n4','hs_n5','hs_n6','hs_buon','m_n1','m_g2','m_g5','m_nhom','m_nhom_doc','m_cam','phong']):
    t=Image.open(f+'.png').convert('RGBA');t.thumbnail((295,440));S.paste(t,((i%7)*300,(i//7)*450),t)
S.save('hs.png')
