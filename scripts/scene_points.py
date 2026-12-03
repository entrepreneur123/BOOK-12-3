"""그림마다: (1) 흐린 배경용 작은 그림 img/b/<key>.webp, (2) 관심 지점 2~3곳(카메라가 문단마다 옮겨 갈 곳)을 계산.
관심 지점 = 스펙트럼 잔차 돌출도 + 색 대비 + 가장자리 밀도, 가장자리 10%는 피하고 서로 떨어진 봉우리만."""
import sys,json,os,numpy as np
from PIL import Image,ImageFilter
def gauss(a,s):
    im=Image.fromarray((a/ (a.max()+1e-9)*255).astype('uint8'));return np.asarray(im.filter(ImageFilter.GaussianBlur(s)),dtype=float)
def saliency(img):
    im=img.convert('RGB');w,h=im.size;sc=96/max(w,h);sm=im.resize((max(8,round(w*sc)),max(8,round(h*sc))),Image.LANCZOS)
    a=np.asarray(sm,dtype=float)/255;g=a.mean(2)
    F=np.fft.fft2(g);L=np.log(np.abs(F)+1e-9);P=np.angle(F)
    Lp=np.pad(L,1,mode='edge');R=L-sum(Lp[1+dy:1+dy+L.shape[0],1+dx:1+dx+L.shape[1]] for dy in(-1,0,1) for dx in(-1,0,1))/9
    S=np.abs(np.fft.ifft2(np.exp(R+1j*P)))**2;S=gauss(S,2.5)
    lab=np.asarray(sm.convert('LAB'),dtype=float);mu=lab.reshape(-1,3).mean(0);C=np.sqrt(((lab-mu)**2).sum(2));C=gauss(C,3)
    gx=np.abs(np.diff(g,axis=1,append=g[:,-1:]));gy=np.abs(np.diff(g,axis=0,append=g[-1:]));E=gauss(gx+gy,3)
    n=lambda x:(x-x.min())/(x.max()-x.min()+1e-9)
    M=.45*n(S)+.3*n(C)+.25*n(E)
    hh,ww=M.shape;yy,xx=np.mgrid[0:hh,0:ww];M*=1-.35*(((xx/ww-.5)**2+(yy/hh-.5)**2)/.5)  # 가운데 쪽을 조금 더
    return M
def peaks(M,k=3,rad=.24,mg=.12):
    hh,ww=M.shape;M=M.copy();out=[]
    yy,xx=np.mgrid[0:hh,0:ww]
    for _ in range(k*3):
        i=np.argmax(M);y,x=divmod(i,ww);v=M[y,x]
        if v<=0:break
        px,py=(x+.5)/ww,(y+.5)/hh
        M[((xx/ww-px)**2+(yy/hh-py)**2)<rad**2]=0
        px=min(1-mg,max(mg,px));py=min(1-mg,max(mg,py))
        if out and v<out[0][2]*.45:break
        out.append((round(px,2),round(py,2),v))
        if len(out)>=k:break
    return [[x,y] for x,y,_ in out]
def blurred(src,dst):
    im=Image.open(src).convert('RGB');w,h=im.size;W=200;H=max(8,round(h*W/w))
    if H>360:H=360;W=max(8,round(w*H/h))
    sm=im.resize((W,H),Image.LANCZOS)
    # 가장자리가 어두워지지 않게 거울로 늘려 흐린 뒤 잘라 낸다(거울 이음매에 선이 생기지 않도록)
    a=np.asarray(sm);p=16;a=np.pad(a,((p,p),(p,p),(0,0)),mode='symmetric')
    sm=Image.fromarray(a).filter(ImageFilter.GaussianBlur(3.2)).crop((p,p,p+W,p+H))
    sm.save(dst,'WEBP',quality=78,method=6)
if __name__=='__main__':
    d=sys.argv[1];out={}
    os.makedirs(d+'/b',exist_ok=True)
    for f in sorted(os.listdir(d)):
        if not f.endswith('.webp'):continue
        k=f[:-5];im=Image.open(d+'/'+f)
        out[k]=peaks(saliency(im))
        blurred(d+'/'+f,d+'/b/'+f)
    json.dump(out,open(sys.argv[2],'w'),indent=0)
    print(len(out))
