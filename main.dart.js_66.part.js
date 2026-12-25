((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lBE(d){var w=A.T(d),v=w.j("cz<1,K<f,@>>"),u=A.E(new A.cz(new A.N(d,new B.jKM(),w.j("N<1>")),new B.jKN(),v),v.j("F.E"))
C.b.a3(u,new B.jKO(new B.jKP()))
return u},
jKM:function jKM(){},
jKN:function jKN(){},
jKP:function jKP(){},
jKO:function jKO(d){this.a=d},
chk(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.cs(p,"-","").split(".")
u=A.cE(v[0],r)
if(u==null||u>1e4)return r
q=A.b0(v.length===2?C.c.Ie(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kIH(d,e,f){var w,v,u,t,s,r,q,p=!0
if(e>=0)if(e<=1e11)if(f>0)if(f<=2e11)if(d>=0)p=d>1e4
if(p)throw A.J(A.cM("D\xedvida, taxa ou presta\xe7\xe3o fora dos limites da simula\xe7\xe3o.",null))
w=e
v=0
u=0
t=1
for(;;){if(!(t<=1200&&w>0))break
p=A.ie(w).bf(0,A.ie(d)).aO(0,A.ie(6e4))
s=A.ie(12e4)
if(s.c===0)A.W(C.mE)
r=p.z8(s).Z(0)
if(f<=r)return new B.a9A(D.cvy,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9A(D.PH,t,v,u,q,0);++t}p=w===0
s=p?D.PH:D.cvz
return new B.a9A(s,p?0:1200,v,u,0,w)},
lEx(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jTt())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.J(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.eJ(A.a([v,q,p,r],x.n),new B.jTu())||v>1e15||q>1e15||p>1e15)throw A.J(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dM2(v,q,(f+g*i*12)/100,p)},
aLH:function aLH(d,e){this.a=d
this.b=e},
a9A:function a9A(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dM2:function dM2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jTt:function jTt(){},
jTu:function jTu(){},
l33(d){return new B.a07(d,null)},
a07:function a07(d,e){this.c=d
this.a=e},
bUE:function bUE(){this.c=this.a=null},
fAd:function fAd(d){this.a=d},
bqX:function bqX(d,e){this.c=d
this.a=e},
c8E:function c8E(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
icm:function icm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNq:function aNq(d){this.a=d},
b1T:function b1T(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f86:function f86(d,e){this.a=d
this.b=e},
f88:function f88(d){this.a=d},
f87:function f87(d,e){this.a=d
this.b=e},
f89:function f89(d,e){this.a=d
this.b=e},
aNs:function aNs(d){this.a=d},
bS7:function bS7(){this.d=$
this.c=this.a=null},
f9b:function f9b(d){this.a=d},
aO4:function aO4(d){this.a=d},
cah:function cah(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iwv:function iwv(){},
iww:function iww(d){this.a=d},
iwu:function iwu(){},
iwx:function iwx(d){this.a=d},
iwt:function iwt(){},
aNX:function aNX(d){this.a=d},
c7q:function c7q(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i5F:function i5F(d){this.a=d},
i5G:function i5G(d){this.a=d},
i5H:function i5H(d,e,f){this.a=d
this.b=e
this.c=f},
i5I:function i5I(d){this.a=d},
i5K:function i5K(d){this.a=d},
i5L:function i5L(d){this.a=d},
i5J:function i5J(){},
i5M:function i5M(d,e){this.a=d
this.b=e},
i5N:function i5N(d){this.a=d},
i5O:function i5O(d){this.a=d},
aNS:function aNS(d){this.a=d},
c1k:function c1k(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hIt:function hIt(d){this.a=d},
hIu:function hIu(d,e){this.a=d
this.b=e},
hIv:function hIv(){},
hIs:function hIs(){},
hIr:function hIr(d){this.a=d},
j6W:function j6W(){},
j6Y:function j6Y(){},
j6X:function j6X(d,e){this.a=d
this.b=e},
aIK:function aIK(d){this.a=d},
bNq:function bNq(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
epx:function epx(d){this.a=d},
epy:function epy(d){this.a=d},
ept:function ept(d,e,f){this.a=d
this.b=e
this.c=f},
epw:function epw(d){this.a=d},
epu:function epu(d){this.a=d},
epv:function epv(d){this.a=d},
epG:function epG(d,e){this.a=d
this.b=e},
epB:function epB(d){this.a=d},
epC:function epC(d){this.a=d},
epF:function epF(){},
epE:function epE(){},
epD:function epD(d){this.a=d},
epz:function epz(d,e){this.a=d
this.b=e},
epA:function epA(d,e){this.a=d
this.b=e},
akF:function akF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNp:function bNp(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
eps:function eps(d){this.a=d},
epm:function epm(){},
epn:function epn(){},
epo:function epo(){},
epp:function epp(d){this.a=d},
epq:function epq(d){this.a=d},
epr:function epr(d,e){this.a=d
this.b=e},
ja9:function ja9(){},
bkq:function bkq(d){this.a=d},
csX:function csX(d){this.a=d},
ct_:function ct_(){},
csZ:function csZ(){},
csY:function csY(d,e,f){this.a=d
this.b=e
this.c=f},
ct1:function ct1(){},
ct0:function ct0(){},
csW:function csW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bl8:function bl8(d){this.a=d},
cx6:function cx6(){},
cx5:function cx5(){},
cx4:function cx4(){},
cx3:function cx3(){},
cfB(d){var w=A.YH(d)
return w==null||w>1e11?null:w},
b4N:function b4N(d,e,f){this.c=d
this.d=e
this.a=f},
fXn:function fXn(d){this.a=d},
fXm:function fXm(d){this.a=d},
aLG:function aLG(d){this.a=d},
bS8:function bS8(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
f9e:function f9e(){},
f9d:function f9d(d){this.a=d},
f9c:function f9c(){},
aVO:function aVO(d){this.a=d},
c6p:function c6p(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i_3:function i_3(){},
i_2:function i_2(d){this.a=d},
i_1:function i_1(){},
jF_:function jF_(){},
jF3:function jF3(){},
jF2:function jF2(d,e){this.a=d
this.b=e},
aPR:function aPR(d){this.a=d},
bX1:function bX1(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fWc:function fWc(d){this.a=d},
fWd:function fWd(d){this.a=d},
fW8:function fW8(d,e,f){this.a=d
this.b=e
this.c=f},
fWb:function fWb(d){this.a=d},
fW9:function fW9(d){this.a=d},
fWa:function fWa(d){this.a=d},
fWt:function fWt(d,e,f){this.a=d
this.b=e
this.c=f},
fWk:function fWk(d,e){this.a=d
this.b=e},
fWl:function fWl(d){this.a=d},
fWm:function fWm(d,e){this.a=d
this.b=e},
fWj:function fWj(d,e){this.a=d
this.b=e},
fWn:function fWn(d){this.a=d},
fWi:function fWi(d){this.a=d},
fWo:function fWo(d,e){this.a=d
this.b=e},
fWh:function fWh(d,e){this.a=d
this.b=e},
fWr:function fWr(){},
fWq:function fWq(){},
fWp:function fWp(d){this.a=d},
fWs:function fWs(){},
fWe:function fWe(d){this.a=d},
fWf:function fWf(d,e){this.a=d
this.b=e},
fWg:function fWg(d,e){this.a=d
this.b=e},
alN:function alN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bX2:function bX2(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fWC:function fWC(d){this.a=d},
fWv:function fWv(){},
fWw:function fWw(d){this.a=d},
fWx:function fWx(){},
fWy:function fWy(d){this.a=d},
fWu:function fWu(d,e){this.a=d
this.b=e},
fWz:function fWz(d){this.a=d},
fWA:function fWA(d){this.a=d},
fWB:function fWB(d,e){this.a=d
this.b=e},
bKj:function bKj(d){this.a=d},
ebb:function ebb(){},
eba:function eba(d){this.a=d},
eb8:function eb8(d){this.a=d},
eb9:function eb9(){},
jKj:function jKj(){},
bz8:function bz8(d){this.a=d},
doU:function doU(d){this.a=d},
doX:function doX(){},
doW:function doW(d){this.a=d},
doT:function doT(d){this.a=d},
doV:function doV(){},
jVp:function jVp(){},
jVr:function jVr(){},
jVq:function jVq(d,e){this.a=d
this.b=e},
aW5:function aW5(d){this.a=d},
c70:function c70(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i3A:function i3A(d){this.a=d},
i3B:function i3B(d){this.a=d},
i3J:function i3J(){},
i3I:function i3I(d){this.a=d},
i3E:function i3E(d){this.a=d},
i3H:function i3H(d,e){this.a=d
this.b=e},
i3F:function i3F(d,e,f){this.a=d
this.b=e
this.c=f},
i3C:function i3C(d){this.a=d},
i3G:function i3G(d){this.a=d},
i3D:function i3D(d,e){this.a=d
this.b=e},
aW6:function aW6(d){this.a=d},
c71:function c71(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i3N:function i3N(d){this.a=d},
i3M:function i3M(){},
i3O:function i3O(d){this.a=d},
i3L:function i3L(){},
i3P:function i3P(d,e,f){this.a=d
this.b=e
this.c=f},
i3K:function i3K(d,e){this.a=d
this.b=e},
i3Q:function i3Q(d){this.a=d},
aXh:function aXh(d){this.a=d},
c8J:function c8J(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
id0:function id0(d){this.a=d},
id1:function id1(d){this.a=d},
id5:function id5(d){this.a=d},
id2:function id2(d){this.a=d},
id_:function id_(d,e){this.a=d
this.b=e},
id3:function id3(d){this.a=d},
icZ:function icZ(){},
id4:function id4(d){this.a=d},
icY:function icY(d,e){this.a=d
this.b=e},
k3F:function k3F(){},
k3H:function k3H(){},
k3G:function k3G(d,e){this.a=d
this.b=e},
aXX:function aXX(d){this.a=d},
bc1:function bc1(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
ix9:function ix9(d){this.a=d},
ixa:function ixa(d){this.a=d},
ix8:function ix8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ix7:function ix7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ix1:function ix1(){},
ix2:function ix2(d,e){this.a=d
this.b=e},
ix0:function ix0(d,e){this.a=d
this.b=e},
ix3:function ix3(){},
ix4:function ix4(){},
ix5:function ix5(d){this.a=d},
ix6:function ix6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ixl:function ixl(d,e){this.a=d
this.b=e},
ixo:function ixo(){},
ixn:function ixn(d){this.a=d},
ixf:function ixf(d){this.a=d},
ixm:function ixm(d,e,f){this.a=d
this.b=e
this.c=f},
ixg:function ixg(){},
ixh:function ixh(){},
ixi:function ixi(d){this.a=d},
ixj:function ixj(d){this.a=d},
ixe:function ixe(d,e){this.a=d
this.b=e},
ixk:function ixk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ixb:function ixb(d,e){this.a=d
this.b=e},
ixc:function ixc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ixd:function ixd(d,e,f){this.a=d
this.b=e
this.c=f},
k6s:function k6s(){},
k6r:function k6r(d){this.a=d},
aZA:function aZA(d){this.a=d},
bdw:function bdw(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iPv:function iPv(d){this.a=d},
iPw:function iPw(d){this.a=d},
iPx:function iPx(d){this.a=d},
iPy:function iPy(d){this.a=d},
iPB:function iPB(){},
iPA:function iPA(){},
iPz:function iPz(){},
iPC:function iPC(d,e){this.a=d
this.b=e},
lu9(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.J(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.J(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jVm(A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
u=a3==null?a1:a3
t=A.fm(A.u(u),A.z(u),A.S(u),0,0,0,0,0)
u=a0==="yearly"
s=a0===f
r=a0==="weekly"
q=w.a
p=e!=null
o=v.a
n=v.b
m=w.b
l=7*a2
k=0
j=0
for(;;){i=t.a
if(i>=o)h=i===o&&t.b<n
else h=!0
if(!h)break;++j
if(j>6000)throw A.J(A.aa("Recorr\xeancia demasiado antiga: confirme a pr\xf3xima data."))
if(p){h=A.fm(A.u(e),A.z(e),A.S(e),0,0,0,0,0)
g=h.a
if(i<=g)h=i===g&&t.b>h.b
else h=!0}else h=!1
if(h)break
if(i>=q)i=i===q&&t.b<m
else i=!0
if(!i)k+=d
if(r)t=A.fm(A.u(t),A.z(t),A.S(t)+l,0,0,0,0,0)
else if(s){t=A.fm(A.u(t),A.z(t)+a2,1,0,0,0,0,0)
if(A.e6(t)===6)t=t.aN(1728e8)
if(A.e6(t)===7)t=t.aN(864e8)}else t=A.jVm(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
J=c[1]
A=c[0]
C=c[2]
K=c[39]
G=c[38]
I=c[36]
L=c[41]
E=c[40]
M=c[45]
N=c[31]
O=c[28]
B=a.updateHolder(c[6],B)
D=c[42]
P=c[44]
Q=c[43]
R=c[20]
H=c[37]
S=c[46]
F=c[33]
B.aLH.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9A.prototype={
gbt(d){return this.a}}
B.dM2.prototype={}
B.a07.prototype={
N(){return new B.bUE()}}
B.bUE.prototype={
ap(){this.az()
I.HF()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u1,A.ar(u,!1,u,u,u,u,u,u,u,u,C.bV,u,u,u,u,new B.fAd(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.hdO[w]
s.push(new A.d9(v.b,u,A.aK(v.a,u,u,u),u))}return new I.G4(new A.lc(5,t,A.aD(A.aG(r,u,u,A.m1(u,!0,u,s),u,u,u,u,u,D.lw7),u,D.c1k,u,u),u),u)}}
B.bqX.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.kt(w,w,w,new B.c8E(this.c,v.ax.b,u,w),C.bB),w)}}
B.c8E.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jj)
v=C.b.aV(j,C.ft)-w
u=new B.icm(k,e,w,v===0?1:v)
t=e.b
s=t-1
r=e.a
q=$.bU()
p=A.cj()
o=k.d
p.r=o.gR(o)
d.lu(new A.ad(0,s),new A.ad(r,s),p)
p=A.a([],x.v)
n=new A.fn(q.r,C.bZ,null,null,p)
n.bU(new A.mf(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.h5(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jR(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.Ui(n)
l.bU(new A.h5(r,t))
l.bU(new A.h5(0,t))
l.bU(new A.Bz())
$.bU()
t=A.cj()
s=k.c
t.r=s.bd(0.12).gR(0)
d.kH(l,t)
t=A.cj()
t.r=s.gR(s)
t.b=C.da
t.c=2
d.kH(n,t)
j=u.$1(j.length-1)
t=A.cj()
t.r=s.gR(s)
d.jD(j,4,t)},
jh(d){return d.b!==this.b}}
B.aNq.prototype={
N(){return new B.b1T(A.a([],x.t))}}
B.b1T.prototype={
aaY(d){return this.cS7(d)},
cS7(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$aaY=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.ef(),x.C).uO(d),$async$aaY)
case 7:p=f
o=p.geI()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.aa("Movimento indispon\xedvel nesta carteira.")
throw A.J(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$aaY)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.krY)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aaY,v)},
ap(){this.az()
this.ar1()},
ar1(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$ar1=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ah(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.ak(m.al("deleted_at","is.null")),m.$ti.c),$async$ar1)
case 7:p=e
if(r.c!=null)r.k(new B.f86(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.an(k)
I.ao9("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ar1,v)},
acx(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ks8)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.f88(t),s,null,!0,!0,x.P),$async$acx)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ah(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acx)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ksL)
case 1:return A.k(u,v)}})
return A.l($async$acx,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="\u2022\u2022\u2022\u2022",k="expected_income",j=this.gv(),i=$.hq(),h=x.b,g=A.a0(j.p(i.$1("finlab10_free_money"),h)),f=A.a0(j.p(i.$1("finlab10_balance_history"),h)),e=A.a0(j.p(i.$1("finlab10_top_expenses"),h))
h=A.a([],x.n)
j=E.bN(f==null?m:J.o(f,"points"))
i=j.length
w=0
for(;w<j.length;j.length===i||(0,A.t)(j),++w){v=J.o(j[w],"balance")
if(!(typeof v=="number")){v=A.ae(A.d(v==null?"":v))
if(v==null)v=0}h.push(v)}if(g==null)j=C.c4
else{j=J.x(g)
i=j.h(g,"liquid")
v=$.bx()
i=v.a?l:$.aC().m(E.a6(i))
u=x.p
i=A.a([new F.oz("Dispon\xedvel",i,m,m,m)],u)
if(j.M(g,k)){t=j.h(g,k)
i.push(new F.oz("Entradas esperadas",v.a?l:$.aC().m(E.a6(t)),m,m,m))}t=j.h(g,"committed")
i.push(new F.oz("J\xe1 comprometido",v.a?l:$.aC().m(E.a6(t)),m,m,m))
t=j.h(g,"free")
t=v.a?l:$.aC().m(E.a6(t))
i.push(new F.oz("Livre",t,m,E.a6(j.h(g,"free"))<0?C.aH:C.ai,m))
i=A.bc(C.T,i,C.X,C.O,12,16)
t=j.h(g,"per_day")
v=v.a?l:$.dE().m(E.a6(t))
u=A.H(A.a([i,new K.dK("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a6(j.h(g,"per_day"))<10,m,m),C.S,C.by0,new B.bqX(h,m)],u),C.t,m,C.i,C.l,0,C.n)
j=u}i=x.p
h=A.a([],i)
v=e==null
u=E.bN(v?m:J.o(e,"list"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,A.t)(u),++w){s=u[w]
r=J.x(s)
q=A.b(A.d(r.h(s,"name")),m,1,C.a0,m,m,m,m,m,m)
p=r.h(s,"day")
o=A.aV(A.d(p==null?"":p))
p=o==null?"":$.k96().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.a9(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f89(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bN(v?m:J.o(e,"list")).length===0)h.push(C.bAC)
h=A.H(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bo("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lBL,D.iRs,new E.bo("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bo("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cw(!1,C.N,m,C.jS,m,m,D.l_R,m,m,m,$.rd().a?m:this.gd0l(),m,m),m,m),D.kll,D.klm,D.kt0],i))}}
B.aNs.prototype={
N(){return new B.bS7()}}
B.bS7.prototype={
D(d){return H.hK(A.a([D.lBq,new E.bo("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cr(new B.f9b(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bJP,D.cvv,D.bS7],x.p))}}
B.aO4.prototype={
N(){var w=$.a2()
return new B.cah(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cah.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iwv())
w=l.w
v=G.bT(w)
u=l.x
t=Math.max(0,10-C.h.a9(C.e.Z(Math.max(0,G.bT(u)-18)),1))
s=x.p
r=A.a([],s)
for(q=0;q<5;++q){p=i[q]
o=p.a
n=Date.now()
m=o.a
if(m>=n)n=m===n&&o.b<0
else n=!0
if(n){n=A.v(d).ax
m=n.ry
if(m==null){m=n.T
n=m==null?n.k3:m}else n=m}else n=k
r.push(A.a9(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.u6,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.k96().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dbq)
r=A.H(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a6(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kxK,new E.bo("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bo("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bc(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iww(l),140,k),new G.cK("Idade",u,k,new B.iwx(l),90,k),new K.dK(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eae,D.bG7,Q.boA,D.k9t],s))}}
B.aNX.prototype={
N(){var w=x.t
return new B.c7q(new A.Z(C.M,$.a2()),A.a([],w),A.a([],w))}}
B.c7q.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7D(d){return this.cAv(d)},
cAv(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7D=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i5F(r))
w=1
break}r.k(new B.i5G(r))
q=k.n(0,$.ah(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").au(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiq("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bK(0,"transaction_date",!1).cT(12),$async$a7D)
case 7:o=f
k=q.H("accounts").au(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.ak(k.al("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.ak(k.al("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cT(6),$async$a7D)
case 8:n=f
if(r.c!=null)r.k(new B.i5H(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.an(h)
I.ao9("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i5I(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7D,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.ml(new A.N(P.Ed,new B.i5K(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bV,j,j,j,j,j,j,k.z?D.j26:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i5L(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bg],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHw,j,j,j,j,j,new B.i5M(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bo("Ferramentas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.Jy,j,j,j,j,j,new B.i5N(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bo("Contas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aV(A.d(n==null?"":n))
n=m==null?"":$.k96().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i5O(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bo("Movimentos",j,A.H(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.aqR)
return H.hK(i)}}
B.aNS.prototype={
N(){return new B.c1k(new A.Z(C.M,$.a2()))}}
B.c1k.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dk(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bo("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cw(!1,C.N,u,C.acD,u,u,C.byN,u,u,u,new B.hIt(d),u,u),u,u),new E.bo("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a7(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.adP,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jY,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.ar(u,!1,u,u,u,u,u,u,u,u,C.iw,u,u,u,u,new B.hIu(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bo("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iR($.bx(),new B.hIv(),u,u,x.B),u,u)],w))}}
B.aIK.prototype={
N(){return new B.bNq()}}
B.bNq.prototype={
gUW(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Td(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HH().a}}return v},
a4F(d,e,f,g){return this.ddL(d,e,f,g)},
ddL(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4F=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gUW()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.epx(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kVp(),x._).$3(d,f,g),$async$a4F)
case 7:p=$.k9I()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ksx)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.epy(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4F,v)},
UH(d){return this.csr(d)},
csr(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UH=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gUW()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.ept(t,d,r),s,null,!0,!0,x.P),$async$UH)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4F(r.a,q,p,!1),$async$UH)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UH,v)},
a4E(d,e){return this.cZJ(0,e)},
cZJ(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4E=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gUW()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.epw(e),s,null,!0,!0,x.y),$async$a4E)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4F(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4E)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4E,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.k9I(),x.b)
return A.o5(new A.CQ(A.a([$.rd(),$.bx(),$.De(),$.HH()],x.U)),new B.epG(this,w),null)}}
B.akF.prototype={
N(){return new B.bNp(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bNp.prototype={
gaLF(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaXM(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaLG(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
ganb(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaLF(),t.gaXM(),t.gaLG(),t.ganb()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iR($.bx(),new B.eps(this),null,null,x.B)}}
B.bkq.prototype={
a4Y(d,e,f,g){return this.cRM(0,e,f,g)},
cRM(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a4Y=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.aQ()
k=x.D
j=f.n(0,l,k)
i=j==null?null:j.a
j=$.fJ()
o=x.g
n=f.n(0,j,o)
r=n==null?null:n.a
if(i==null||r==null){w=1
break}t=4
w=7
return A.e(f.n(0,$.ef(),x.C).uO(g),$async$a4Y)
case 7:q=a1
p=q.geI()
if(e.e==null){w=1
break}n=!0
if(p!=null)if(p.b===i){l=f.n(0,l,k)
l=l==null?null:l.a
if(l===i){l=f.n(0,j,o)
l=l==null?null:l.a
l=l!==r}else l=n}else l=n
else l=n
if(l){l=A.aa("Carteira ou conta alterada.")
throw A.J(l)}w=8
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a4Y)
case 8:l=$.k9M()
if(f.e==null)A.W(A.aa(y.b))
f.gag().a6(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.krl)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4Y,v)},
aj(d,e){var w=null,v=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.csX(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bo("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.k9M(),x.b),new B.csY(this,d,e),new B.csZ(),new B.ct_(),!1,!0,!1,x.P,x.l),v,w)}}
B.bl8.prototype={
aj(d,e){return new E.bo("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cx4(),new B.cx5(),new B.cx6(),!1,!0,!1,x.P,x.l),null,null)}}
B.b4N.prototype={
D(d){return A.lN(new B.fXn(this))}}
B.aLG.prototype={
N(){var w=$.a2()
return new B.bS8(new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w))}}
B.bS8.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cfB(r.a.a),p=t.e,o=B.chk(p.a.a,1e4,0),n=t.f,m=B.cfB(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kIH(o,q,m):s,i=k?B.kIH(o,q,m*2):s,h=new B.f9e()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b4N(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.f9d(t),s)],u)
if(j==null||i==null)v.push(D.j3F)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PH&&i.a===D.PH){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cN(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lnn)
return new E.bo("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.H(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aVO.prototype={
N(){var w=$.a2()
return new B.c6p(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c6p.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cfB(m.a.a),k=q.e,j=B.cfB(k.a.a),i=q.x,h=B.cfB(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.chk(a0.a.a,1e4,-9900),a2=q.w,a3=B.chk(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lEx(a1,a3,l,j,h,d)}catch(w){if(A.an(w) instanceof A.rh)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i_3()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b4N(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i_2(q),p),C.bg],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kUd)
else{m=a4.a
k=$.bx()
m=A.b("Capital futuro nominal: "+(k.a?o:A.cN(p,n,"\u20ac").m(m)),p,p,p,p,p,p,p,p,p)
g=a4.b
g=A.b("Em poder de compra de hoje: "+(k.a?o:A.cN(p,n,"\u20ac").m(g)),p,p,p,p,p,C.aD,p,p,p)
f=a4.c
m=A.a([m,g,A.b("Capital e contribui\xe7\xf5es entregues: "+(k.a?o:A.cN(p,n,"\u20ac").m(f)),p,p,p,p,p,p,p,p,p)],r)
g=h
g.toString
if(g>0){g=a4.d
m.push(A.b("Despesa mensal equivalente na reforma: "+(k.a?o:A.cN(p,n,"\u20ac").m(g)),p,p,p,p,p,p,p,p,p))}C.b.B(i,m)}i.push(C.q)
i.push(D.kKx)
return new E.bo("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.H(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aPR.prototype={
N(){return new B.bX1()}}
B.bX1.prototype={
gWU(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Td(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HH().a}}return v},
a9_(d,e,f,g){return this.d1a(d,e,f,g)},
d1a(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9_=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gWU()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fWc(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kWt(),x._).$3(d,f,g),$async$a9_)
case 7:p=$.kap()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ksA)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fWd(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9_,v)},
WV(d){return this.csA(d)},
csA(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$WV=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gWU()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.fW8(t,d,r),s,null,!0,!0,x.P),$async$WV)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9_(r.a,q,p,!1),$async$WV)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$WV,v)},
a8Z(d,e){return this.cZM(0,e)},
cZM(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a8Z=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gWU()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.fWb(e),s,null,!0,!0,x.y),$async$a8Z)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9_(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a8Z)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a8Z,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fm(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o5(new A.CQ(A.a([$.bx(),$.rd(),$.De(),$.HH()],x.U)),new B.fWt(this,v,w),null)}}
B.alN.prototype={
N(){return new B.bX2(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bX2.prototype={
gaSf(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSd(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSc(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaVO(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSe(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSf(),t.gaSd(),t.gaSc(),t.gaVO()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJe(d){var w=C.c.C(d),v=A.aV(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iR($.bx(),new B.fWC(this),null,null,x.B)}}
B.bKj.prototype={
aj(d,e){return new E.bo("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.eb9(),new B.eba(e),new B.ebb(),!1,!0,!1,x.P,x.l),null,null)}}
B.bz8.prototype={
aj(d,e){var w=null,v=e.p($.kaH(),x.b),u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.doU(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bo("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.doV(),new B.doW(e),new B.doX(),!1,!0,!1,x.P,x.l),u,w)}}
B.aW5.prototype={
N(){return new B.c70()}}
B.c70.prototype={
acJ(d,e){return this.d1d(d,e)},
d1d(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acJ=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdi()||$.rd().a||$.De().a||$.HH().a){w=1
break}q.k(new B.i3A(q))
t=4
w=7
return A.e(n.n(0,$.kX5(),x.o).$3(m.a,d,e),$async$acJ)
case 7:p=$.kb7()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.kr6)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i3B(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acJ,v)},
D(d){var w=this.gv()
return new E.bo("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.kb7(),x.b),new B.i3H(this,w.p($.aQ(),x.D)),new B.i3I(this),new B.i3J(),!1,!0,!1,x.P,x.l),null,null)}}
B.aW6.prototype={
N(){var w=$.a2()
return new B.c71(new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c71.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kqS(),x.k),o=s.w,n=A.YH(o.a.a),m=s.x,l=A.YH(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kLY(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3N(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3O(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bc(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i3P(s,d,p))],w),C.X,C.O,12,12)],w)
if(v!=null){o=v.a
if(o===0)o="Meta j\xe1 atingida."
else if(v.e)o="A data j\xe1 passou: escolha uma nova data."
else{m=$.bx()
o=m.a?q:$.dE().m(E.a6(o/100))
k=v.c
k=m.a?q:$.dE().m(E.a6(k/100))
u=v.b
t=v.d
m=m.a?q:$.dE().m(E.a6(t/100))
m="Faltam "+o+". "+k+" por m\xeas em "+u+" contribui\xe7\xf5es dispon\xedveis; \xfaltima contribui\xe7\xe3o "+m+"."
o=m}w.push(new A.D(C.lW,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cv(C.mZ,D.lw1,new B.i3Q(d),r))
return new E.bo("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.H(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXh.prototype={
N(){return new B.c8J(new A.Z(C.M,$.a2()))}}
B.c8J.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oU(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A6
a4=J.ay(a4,new B.id0(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.id1(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YH(d.w.a.a):A.o0(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.id5(A.cN(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kqS(),n)
k=w
k=k==null?a0:k.cx
j=w
j=j==null?a0:j.cy
i=w
i=i==null?a0:i.ay
if(i==null)i=d.y
h=w
h=h==null?a0:h.ch
if(h==null)h=1
J.bn(u,s,B.lu9(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.cz5],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.ei4,l,!0,!0,k,new A.ct("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.id2(d),a0,a0,j)],i)
if(a3.ge2(a3)!=null)a4.push(D.kNX)
if(!q)a4.push(D.ldj)
if(w==null){a1=d.w
a4.push(A.bc(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c8(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.ax,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.id3(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SI,d.y,!0,!0,D.hTn,a0,new B.id4(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.ct("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bo("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.H(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aXX.prototype={
N(){return new B.bc1()}}
B.bc1.prototype={
YY(d,e){return this.ddM(d,e)},
ddM(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$YY=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.ix9(q))
t=4
w=7
return A.e(n.n(0,$.kXl(),x.j).$3(m.a,d,e),$async$YY)
case 7:p=$.kbc()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksh)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.ixa(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$YY,v)},
YX(d){return this.ccP(0)},
ccP(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$YX=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m={}
l=u.gv()
k=$.aQ()
j=x.D
i=l.n(0,k,j)
h=i==null?null:i.a
i=$.a2()
t=new A.Z(C.M,i)
s=u.w
if(s==null)s=A.u(new A.A(Date.now(),0,!1))
r=new A.Z(new A.ai(""+s,C.G,C.F),i)
q=new A.Z(C.M,i)
m.a="Sa\xfade"
s=u.c
s.toString
p=x.P
o=A.ktz(null,null,C.e5,!0,null,new B.ix8(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a3(s,!1).cj(o,p),$async$YX)
case 2:n=f
w=3
return A.e(o.at.a,$async$YX)
case 3:t.p3$=i
t.p2$=0
r.p3$=i
r.p2$=0
q.p3$=i
q.p2$=0
m=!1
if(n!=null)if(u.c!=null){m=l.n(0,k,j)
m=h==(m==null?null:m.a)}w=m?4:5
break
case 4:w=6
return A.e(u.YY(null,n),$async$YX)
case 6:case 5:return A.k(null,v)}})
return A.l($async$YX,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kbc(),x.m),s=u.p($.aQ(),x.D)
return new E.bo("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.H(A.a([new A.iR($.rd(),new B.ixl(w,s),v,v,x.B),A.bm(t,new B.ixm(w,d,s),new B.ixn(w),new B.ixo(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.aZA.prototype={
N(){return new B.bdw(new A.Z(C.M,$.a2()))}}
B.bdw.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aA6(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aA6=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iPv(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iPw(q))
t=4
o=l.n(0,$.kXE(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aA6)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.aa(y.b))
l.gag().a6(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ksC)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iPx(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iPy(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aA6,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iPz(),new B.iPA(),new B.iPB(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c8(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.ax,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rd().a?v:w.gddl()
return new E.bo("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.H(A.a([u,C.bg,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aM,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bo(B,q?)","Q(bW)","akF(B)","q(f,a9A)","alN(B)"])
B.jKM.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jKN.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:264}
B.jKP.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5462}
B.jKO.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jTt.prototype={
$1(d){return d<0||d>1e11},
$S:56}
B.jTu.prototype={
$1(d){return isFinite(d)},
$S:83}
B.fAd.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.icm.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:893}
B.f86.prototype={
$0(){this.a.w=E.bN(this.b)},
$S:0}
B.f88.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.vY(new B.f87(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rL(r,D.law)},
$S:103}
B.f87.prototype={
$0(){A.a3(this.a,!1).U(this.b)
return null},
$S:0}
B.f89.prototype={
$0(){return this.a.aaY(A.d(J.o(this.b,"id")))},
$S:0}
B.f9b.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bN(l?n:J.o(m,"list"))
if(!J.G(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.luo
if(k.length===0)return D.kU4
m=A.a([],x.p)
for(l=k.length,w=0;w<k.length;k.length===l||(0,A.t)(k),++w){v=k[w]
u=J.x(v)
t=A.d(u.h(v,"category"))
s=u.h(v,"spent")
if(!(typeof s=="number")){s=A.ae(A.d(s==null?"":s))
if(s==null)s=0}r=u.h(v,"budget")
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=Math.max(r,1)
q=u.h(v,"spent")
p=$.bx()
if(p.a)q="\u2022\u2022\u2022\u2022"
else{o=$.aC()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=o.m(q)}u=u.h(v,"budget")
if(p.a)u="\u2022\u2022\u2022\u2022"
else{p=$.aC()
if(!(typeof u=="number")){u=A.ae(A.d(u==null?"":u))
if(u==null)u=0}u=p.m(u)}m.push(new H.fV(t,s,r,q+" de "+u+" or\xe7amentados",C.aA,n))}return A.H(m,C.o,n,C.i,C.l,0,C.n)},
$S:35}
B.iwv.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1498}
B.iww.prototype={
$0(){return this.a.k(new B.iwu())},
$S:0}
B.iwu.prototype={
$0(){},
$S:0}
B.iwx.prototype={
$0(){return this.a.k(new B.iwt())},
$S:0}
B.iwt.prototype={
$0(){},
$S:0}
B.i5F.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i5G.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i5H.prototype={
$0(){var w=this.a
w.x=E.bN(this.b)
w.y=E.bN(this.c)},
$S:0}
B.i5I.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i5K.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i5L.prototype={
$1(d){var w=this.a
w.k(new B.i5J())
w.a7D(d)},
$S:3}
B.i5J.prototype={
$0(){},
$S:0}
B.i5M.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i5N.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i5O.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hIt.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hIu.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.KT(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aq_)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hIv.prototype={
$3(d,e,f){var w=null
return A.dU(C.H,w,w,new B.hIs(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:482}
B.hIs.prototype={
$1(d){return R.chD(d).bT(new B.hIr(d),x.y)},
$S:4}
B.hIr.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:1290}
B.j6W.prototype={
$1(d){return this.bRl(d)},
bRl(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fm(),x.k)
if(d.p($.Td(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[]],x.N,x.z)
w=1
break}r=d.p($.ah(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab_allocation_status",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:101}
B.j6Y.prototype={
$1(d){return new B.j6X(d.p($.ah(),x.A),d)},
$S:1144}
B.j6X.prototype={
$3(d,e,f){return this.bRm(d,e,f)},
$C:"$3",
$R:3,
bRm(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aQ(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.J(A.aa("Carteira alterada."))
p=f?"finlab_remove_allocation":"finlab_save_allocation"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.e(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1118}
B.epx.prototype={
$0(){return this.a.w=!0},
$S:0}
B.epy.prototype={
$0(){return this.a.w=!1},
$S:0}
B.ept.prototype={
$1(d){return new B.akF(this.b,this.c.e,this.a.gv().n(0,$.Fm(),x.k),null)},
$S:z+3}
B.epw.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.epu(d),w,w),A.am(!1,C.hI,w,w,!0,w,w,new B.epv(d),w,w)],x.p),w,v,w,D.llr)},
$S:6}
B.epu.prototype={
$0(){A.a3(this.a,!1).U(!1)
return null},
$S:0}
B.epv.prototype={
$0(){A.a3(this.a,!1).U(!0)
return null},
$S:0}
B.epG.prototype={
$2(d,e){var w=null,v=this.a,u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.epB(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bc(C.T,A.a([u,A.ar(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gUW()?new B.epC(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bo("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.epD(v),new B.epE(),new B.epF(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.epB.prototype={
$0(){var w=this.a.gv(),v=$.k9I()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.epC.prototype={
$0(){return this.a.UH(null)},
$S:0}
B.epF.prototype={
$0(){return C.c4},
$S:72}
B.epE.prototype={
$2(d,e){return D.llk},
$S:43}
B.epD.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bN(j.h(d,"items")),h=A.z2("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.G(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.G(j.h(d,"has_alert"),!0)&&J.G(j.h(d,n),!0))f.push(D.llM)
f.push(D.lvi)
for(w=i.length,v=this.a,u=0;u<i.length;i.length===w||(0,A.t)(i),++u){t=i[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"asset_class")),m,m,m,m,m,C.aD,m,m,m)
q=A.d(s.h(t,"target_pct"))
if($.bx().a)p="\u2022\u2022\u2022\u2022"
else{p=A.d(s.h(t,"current_value"))
o=s.h(t,"value_currency")
p=p+" "+A.d(o==null?"moeda por confirmar":o)}o=s.h(t,"valued_on")
r=A.a([r,A.b("Alvo: "+q+" % \xb7 valor "+p+" \xb7 avalia\xe7\xe3o "+A.d(o==null?"por confirmar":o),m,m,m,m,m,m,m,m,m)],g)
if(J.G(j.h(d,n),!0)&&typeof s.h(t,l)=="number"&&typeof s.h(t,k)=="number"){q=h.m(s.h(t,l))
p=h.m(s.h(t,k))
s=J.G(s.h(t,"alert"),!0)?" \xb7 acima do limite":""
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.am(!1,D.lol,m,m,!0,m,m,v.gUW()?new B.epz(v,t):m,m,m)
r.push(new A.na(C.O,C.T,0,0,C.X,A.a([s,A.am(!1,D.kZ_,m,m,!0,m,m,v.gUW()?new B.epA(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayq,A.H(r,C.t,m,C.i,C.l,0,C.n),m))}return A.H(f,C.t,m,C.i,C.l,0,C.n)},
$S:99}
B.epz.prototype={
$0(){return this.a.UH(this.b)},
$S:0}
B.epA.prototype={
$0(){return this.a.a4E(0,this.b)},
$S:0}
B.eps.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c7(A.is(w,A.H(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaLF(),D.ecf,w,!1,w,w,w,D.lAP,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epm()),A.bw(!0,w,!1,w,v.gaXM(),D.egB,w,!1,w,w,w,D.lB0,C.ax,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epn()),A.bw(!0,w,!1,w,v.gaLG(),A.c8(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lAJ,C.ax,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epo()),A.bw(!0,w,!1,w,v.ganb(),D.eh_,w,!1,w,w,w,D.lAH,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epp(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.B)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.epq(d),w,w),A.aY(C.b5,w,new B.epr(v,d),w)],s),w,u,w,t)},
$S:1106}
B.epm.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:20}
B.epn.prototype={
$1(d){return B.chk(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:20}
B.epo.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.epp.prototype={
$1(d){var w=this.a,v=w.ganb(),u=A.aV(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:20}
B.epq.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.epr.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().h9())return
w=C.c.C(q.gaLF().a.a)
v=B.chk(q.gaXM().a.a,1e4,0)
v.toString
u=A.YH(q.gaLG().a.a)
u.toString
t=q.a.d
s=C.c.C(q.ganb().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a3(this.b,!1).U(q)},
$S:0}
B.ja9.prototype={
$1(d){return this.bRx(d)},
bRx(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fm(),x.k)
if(d.p($.Td(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ah(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab10_fees",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:101}
B.csX.prototype={
$0(){var w=this.a,v=$.k9M()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.ct_.prototype={
$0(){return C.c4},
$S:72}
B.csZ.prototype={
$2(d,e){return D.kSo},
$S:43}
B.csY.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.G(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bN(d.h(a0,"list"))
v=new B.ct1()
u=new B.ct0()
t=x.p
s=A.a([],t)
if(J.G(d.h(a0,"demo"),!0))s.push(D.kTl)
s.push(D.lqb)
if(w.length===0)s.push(D.lpe)
for(d=w.length,r=this.a,q=this.b,p=this.c,o=0;o<w.length;w.length===d||(0,A.t)(w),++o){n=w[o]
m=J.x(n)
l=A.b(A.d(m.h(n,"name"))+" \xb7 "+A.d(m.h(n,"account")),h,h,h,h,h,C.aD,h,h,h)
k=A.b(A.d(v.$2(m.h(n,"last_amount"),A.d(m.h(n,g))))+" ("+A.d(m.h(n,g))+") em "+A.d(u.$1(m.h(n,"last_day"))),h,h,h,h,h,h,h,h,h)
j=m.h(n,"change")
A:{if("increased"===j){i="Aumentou "+A.d(v.$2(m.h(n,"delta"),A.d(m.h(n,g))))+" face a "+A.d(v.$2(m.h(n,f),A.d(m.h(n,g))))+" em "+A.d(u.$1(m.h(n,e)))+"."
break A}if("decreased"===j){i="Diminuiu face a "+A.d(v.$2(m.h(n,f),A.d(m.h(n,g))))+" em "+A.d(u.$1(m.h(n,e)))+"."
break A}if("unchanged"===j){i="Mesmo valor que a cobran\xe7a anterior."
break A}if("first_recorded"===j){i="Primeira ocorr\xeancia registada neste per\xedodo; confirme se \xe9 uma comiss\xe3o nova."
break A}if("uncertain_order"===j){i="H\xe1 cobran\xe7as no mesmo dia sem ordem confirmada; n\xe3o foi inferido aumento."
break A}i="Compara\xe7\xe3o por confirmar."
break A}i=A.b(i,h,h,h,h,h,h,h,h,h)
s.push(new A.D(D.ayq,A.H(A.a([l,k,i,A.am(!1,D.kPy,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.csW(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.H(s,C.t,h,C.i,C.l,0,C.n)},
$S:210}
B.ct1.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xp(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IW("pt_PT",e).m(w)},
$S:5467}
B.ct0.prototype={
$1(d){var w=A.aV(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:86}
B.csW.prototype={
$0(){var w=this
return w.a.a4Y(0,w.b,w.c,A.ab(J.o(w.d,"id")))},
$S:0}
B.cx6.prototype={
$0(){return C.c4},
$S:72}
B.cx5.prototype={
$2(d,e){return D.ljq},
$S:43}
B.cx4.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lBE(E.bN(m.h(d,"cards")))
if(l.length===0)return D.kJU
w=C.b.aH(l,new B.cx3())
v=A.a([],x.p)
if(J.G(m.h(d,"_from_cache"),!0))v.push(D.laj)
if(w)v.push(D.kR7)
for(m=l.length,u=0;u<l.length;l.length===m||(0,A.t)(l),++u){t=l[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"name")),o,o,o,o,o,o,o,o,o)
if(typeof s.h(t,"apr")=="number"){q=A.d(s.h(t,"apr"))
p=s.h(t,"rate_date")
q="TAN: "+q+"% \xb7 extrato "+A.d(p==null?"sem data":p)}else q="TAN desconhecida \u2014 confirme no extrato"
q=A.b(q,o,o,o,o,o,o,o,o,o)
if($.bx().a)s="\u2022\u2022\u2022\u2022"
else s=A.cN(o,"pt_PT",J.G(s.h(t,n),"EUR")?"\u20ac":A.d(s.h(t,n))).m(s.h(t,"debt"))
v.push(A.a9(!1,C.H,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,r,o,A.b(s,o,o,o,o,o,o,o,o,o),o))}return A.H(v,C.aM,o,C.i,C.l,0,C.n)},
$S:210}
B.cx3.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fXn.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.ct(n,s),k,C.ik,k,k,k,1,k,k,l,"\u2022",k,new B.fXm(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bc(C.T,j,C.X,C.O,12,12)},
$S:446}
B.fXm.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.f9e.prototype={
$2(d,e){var w,v,u,t=null,s="\u2022\u2022\u2022\u2022",r="pt_PT"
switch(e.a.a){case 0:w=$.bx()
v=w.a?s:A.cN(t,r,"\u20ac").m(e.c/100)
u=w.a?s:A.cN(t,r,"\u20ac").m(e.d/100)
w=w.a?s:A.cN(t,r,"\u20ac").m(e.e/100)
w=d+": "+e.b+" meses \xb7 juros "+v+" \xb7 total "+u+" \xb7 \xfaltima presta\xe7\xe3o "+w+"."
break
case 1:w=d+": a presta\xe7\xe3o n\xe3o reduz a d\xedvida ap\xf3s os juros mensais."
break
case 2:w=$.bx().a?s:A.cN(t,r,"\u20ac").m(e.f/100)
w=d+": n\xe3o termina em 1200 meses; falta "+w+". Sem previs\xe3o de liquida\xe7\xe3o confirmada."
break
default:w=t}return new A.D(C.by,A.b(w,t,t,t,t,t,t,t,t,t),t)},
$S:z+4}
B.f9d.prototype={
$0(){return this.a.k(new B.f9c())},
$S:0}
B.f9c.prototype={
$0(){},
$S:0}
B.i_3.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5468}
B.i_2.prototype={
$0(){return this.a.k(new B.i_1())},
$S:0}
B.i_1.prototype={
$0(){},
$S:0}
B.jF_.prototype={
$2(d,e){return this.bTq(d,e)},
bTq(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fm(),x.k)
if(d.p($.Td(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[],"months",[]],x.N,x.z)
w=1
break}r=d.p($.ah(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab_income_calendar",A.R(["p_wallet_id",t.a,"p_month",e],q,p),p),$async$$2)
case 3:o=g
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$2,v)},
$S:790}
B.jF3.prototype={
$1(d){return new B.jF2(d.p($.ah(),x.A),d)},
$S:1144}
B.jF2.prototype={
$3(d,e,f){return this.bTr(d,e,f)},
$C:"$3",
$R:3,
bTr(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aQ(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.J(A.aa("A conta mudou."))
p=f?"finlab_remove_income_event":"finlab_save_income_event"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.e(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1118}
B.fWc.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fWd.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fW8.prototype={
$1(d){return new B.alN(this.b,this.c.e,this.a.gv().n(0,$.Fm(),x.k),null)},
$S:z+5}
B.fWb.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.fW9(d),w,w),A.am(!1,C.hI,w,w,!0,w,w,new B.fWa(d),w,w)],x.p),w,v,w,D.kYG)},
$S:6}
B.fW9.prototype={
$0(){A.a3(this.a,!1).U(!1)
return null},
$S:0}
B.fWa.prototype={
$0(){A.a3(this.a,!1).U(!0)
return null},
$S:0}
B.fWt.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.ar(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fWk(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bc(C.T,A.a([q,A.ar(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gWU()?new B.fWl(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.am(!1,D.kQ9,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fWm(r,w):s,s,s)
u=A.am(!1,C.arE,s,s,!0,s,s,new B.fWn(r),s,s)
return new E.bo("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.H(A.a([A.bc(C.T,A.a([v,u,A.am(!1,D.llj,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fWo(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.kap().$1(t.b),x.b),new B.fWp(r),new B.fWq(),new B.fWr(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fWk.prototype={
$0(){var w=this.a.gv(),v=$.kap().$1(this.b)
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.fWl.prototype={
$0(){return this.a.WV(null)},
$S:0}
B.fWm.prototype={
$0(){var w=this.a
return w.k(new B.fWj(w,this.b))},
$S:0}
B.fWj.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fWn.prototype={
$0(){var w=this.a
return w.k(new B.fWi(w))},
$S:0}
B.fWi.prototype={
$0(){return this.a.w=null},
$S:0}
B.fWo.prototype={
$0(){var w=this.a
return w.k(new B.fWh(w,this.b))},
$S:0}
B.fWh.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fWr.prototype={
$0(){return C.c4},
$S:72}
B.fWq.prototype={
$2(d,e){return D.kRB},
$S:43}
B.fWp.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fWs(),e=J.x(a2),d=E.bN(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.G(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kUH)
for(w=E.bN(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qM,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fWe(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.am(!1,D.lm0,i,i,!0,i,i,t.gWU()?new B.fWf(t,n):i,i,i)
q.push(new A.D(C.mR,A.H(A.a([l,k,m,new A.na(C.O,C.T,0,0,C.X,A.a([j,A.am(!1,D.kIA,i,i,!0,i,i,t.gWU()?new B.fWg(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lr_)
return A.H(a1,C.t,i,C.i,C.l,0,C.n)},
$S:99}
B.fWs.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xp(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IW("pt_PT",e).m(v)},
$S:5469}
B.fWe.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fWf.prototype={
$0(){return this.a.WV(this.b)},
$S:0}
B.fWg.prototype={
$0(){return this.a.a8Z(0,this.b)},
$S:0}
B.fWC.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSf(),D.ejB,n,!1,n,n,n,D.lAN,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWv())
v=A.bw(!0,n,!1,n,m.gaSd(),D.eaO,n,!1,n,n,n,D.lAO,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWw(m))
u=A.bw(!0,n,!1,n,m.gaSc(),A.c8(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lAM,C.ax,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWx())
t=m.gaSe()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c7(A.is(n,A.H(A.a([l,w,v,u,A.bX(D.eiX,t,!0,!0,s,n,new B.fWy(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaVO(),D.eat,n,!1,n,n,n,D.lAR,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWz(m)),D.ljE],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.B)
return A.bd(A.a([A.am(!1,C.a_,n,n,!0,n,n,new B.fWA(d),n,n),A.aY(C.b5,n,new B.fWB(m,d),n)],r),n,s,n,k)},
$S:1106}
B.fWv.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:20}
B.fWw.prototype={
$1(d){var w=d==null?"":d
return this.a.bJe(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:20}
B.fWx.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.fWy.prototype={
$1(d){var w=this.a
return w.k(new B.fWu(w,d))},
$S:5}
B.fWu.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSe():v},
$S:0}
B.fWz.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJe(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:20}
B.fWA.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.fWB.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().h9())return
w=C.c.C(p.gaSf().a.a)
v=C.c.C(p.gaSd().a.a)
u=A.YH(p.gaSc().a.a)
u.toString
t=p.gaSe()
s=p.a.d
r=C.c.C(p.gaVO().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a3(this.b,!1).U(p)},
$S:0}
B.ebb.prototype={
$0(){return C.c4},
$S:72}
B.eba.prototype={
$2(d,e){var w=null
return A.H(A.a([D.l9A,A.am(!1,C.jH,w,w,!0,w,w,new B.eb8(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.eb8.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.eb9.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.G(o.h(d,"status"),"green")&&!J.G(o.h(d,q),!0),m=J.G(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aV(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.G(o.h(d,q),!0))l.push(D.llJ)
if(n)w=C.D8
else w=m?C.ct:C.lj
if(n)v=C.ai
else v=m?C.aH:C.aA
v=A.aK(w,v,p,p)
if(n)w="Verifica\xe7\xe3o completa"
else w=m?"H\xe1 diferen\xe7as para rever":"Verifica\xe7\xe3o incompleta"
l.push(A.a9(!1,C.H,p,p,!0,p,p,p,!0,p,p,v,p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(w,p,p,p,p,p,p,p,p,p),p,p,p))
l.push(A.b(k==null?"Verifica\xe7\xe3o di\xe1ria: pendente":"\xdaltima execu\xe7\xe3o di\xe1ria: "+A.aN("dd/MM/yyyy HH:mm",p).m(k.bV()),p,p,p,p,p,p,p,p,p))
for(o=E.bN(o.h(d,"items")),w=o.length,u=0;u<o.length;o.length===w||(0,A.t)(o),++u){t=o[u]
v=J.x(t)
if(J.G(v.h(t,"bad"),!0))s=C.ct
else s=J.G(v.h(t,"unknown"),!0)?C.lj:C.cN
if(J.G(v.h(t,"bad"),!0))r=C.aH
else r=J.G(v.h(t,"unknown"),!0)?C.aA:C.ai
l.push(A.a9(!1,C.H,!0,p,!0,p,p,p,!0,p,p,A.aK(s,r,p,p),p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(A.d(v.h(t,"name")),p,p,p,p,p,p,p,p,p),p,A.b(A.d(v.h(t,"count")),p,p,p,p,p,p,p,p,p),p))}return A.H(l,C.aM,p,C.i,C.l,0,C.n)},
$S:99}
B.jKj.prototype={
$1(d){return this.bUc(d)},
bUc(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fm(),x.k)
if(d.p($.Td(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["has_history",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ah(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab10_nospend",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:101}
B.doU.prototype={
$0(){var w=this.a,v=$.kaH()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doX.prototype={
$0(){return C.c4},
$S:72}
B.doW.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kK_,A.am(!1,C.jH,w,w,!0,w,w,new B.doT(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.doT.prototype={
$0(){var w=this.a,v=$.kaH()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doV.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.G(t.h(d,"demo"),!0))v.push(D.lhP)
v.push(A.bc(C.T,A.a([new F.oz("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oz("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oz("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.G(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.ab(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.H(v,C.t,u,C.i,C.l,0,C.n)},
$S:210}
B.jVp.prototype={
$1(d){return this.bV_(d)},
bV_(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=d.p($.aQ(),x.D)
o=$.fJ()
n=x.g
d.p(o,n)
if(p==null){u=A.R(["started",!1],x.N,x.z)
w=1
break}t=d.p($.ah(),x.A)
o=d.n(0,o,n)
s=o==null?null:o.a
o=x.N
n=x.z
w=3
return A.e(t.bp("finlab_52w_status",A.R(["p_wallet_id",p.a],o,n),n),$async$$1)
case 3:r=f
q=t.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!=s)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(r),o,n)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:101}
B.jVr.prototype={
$1(d){return new B.jVq(d.p($.ah(),x.A),d)},
$S:5470}
B.jVq.prototype={
$3(d,e,f){return this.bV0(d,e,f)},
$C:"$3",
$R:3,
bV0(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:p=u.a
o=p.gaw().e.a
o=o==null?null:o.r
t=o==null?null:o.a
if(t!=null){o=u.b.n(0,$.aQ(),x.D)
o=(o==null?null:o.a)!==d}else o=!0
if(o)throw A.J(A.aa("A conta ou carteira mudou."))
o=e==null
s=o?"finlab_52w_start":"finlab_52w_set_week"
r=x.z
q=A.I(x.N,r)
q.i(0,"p_wallet_id",d)
o=!o
if(o)q.i(0,"p_week",e)
if(o)q.i(0,"p_done",f)
w=2
return A.e(p.bp(s,q,r),$async$$3)
case 2:p=p.gaw().e.a
p=p==null?null:p.r
if((p==null?null:p.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5471}
B.i3A.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i3B.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i3J.prototype={
$0(){return C.c4},
$S:72}
B.i3I.prototype={
$2(d,e){var w=null
return A.H(A.a([D.lsC,A.am(!1,C.jH,w,w,!0,w,w,new B.i3E(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.i3E.prototype={
$0(){var w=this.a.gv(),v=$.kb7()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.i3H.prototype={
$1(d){return A.o5(new A.CQ(A.a([$.rd(),$.De(),$.HH()],x.U)),new B.i3F(this.a,this.b,d),null)},
$S:5472}
B.i3F.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HH().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.G(w.h(h,"started"),!0))return A.aY(D.lcl,k,g?new B.i3C(l.a):k,k)
v=J.fk(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i3G(A.cN(k,"pt_PT",J.G(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.G(w.h(h,"completed"),!0))s.push(D.kWa)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i3D(r,q):k
v.push(A.jU(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bc(C.T,v,C.X,C.O,4,4))
return A.H(s,C.t,k,C.i,C.l,0,C.n)},
$S:167}
B.i3C.prototype={
$0(){return this.a.acJ(null,null)},
$S:0}
B.i3G.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:609}
B.i3D.prototype={
$1(d){return this.a.acJ(this.b,d)},
$S:4}
B.i3N.prototype={
$1(d){return this.a.k(new B.i3M())},
$S:3}
B.i3M.prototype={
$0(){},
$S:0}
B.i3O.prototype={
$1(d){return this.a.k(new B.i3L())},
$S:3}
B.i3L.prototype={
$0(){},
$S:0}
B.i3P.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jVm(u.c,6)
t=u.c
w=2
return A.e(A.ei(u.b,A.fm(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.ba,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i3K(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i3K.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i3Q.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.id0.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:120}
B.id1.prototype={
$1(d){return d.a===this.a.x},
$S:120}
B.id5.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.id2.prototype={
$1(d){var w=this.a
return w.k(new B.id_(w,d))},
$S:5}
B.id_.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.id3.prototype={
$1(d){return this.a.k(new B.icZ())},
$S:3}
B.icZ.prototype={
$0(){},
$S:0}
B.id4.prototype={
$1(d){var w=this.a
return w.k(new B.icY(w,d))},
$S:5}
B.icY.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k3F.prototype={
$1(d){return this.bVh(d)},
bVh(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d.p($.aQ(),x.D)
q=d.p($.fJ(),x.g)
p=d.p($.ah(),x.A)
if(r==null||q==null){u=A.a([],x.t)
w=1
break}t=p.H("finlab_tax_docs").aZ(0).O("wallet_id",r.a)
w=3
return A.e(A.b5(t.ak(t.al("deleted_at","is.null")),t.$ti.c).bK(0,"year",!1).bK(0,"created_at",!1),$async$$1)
case 3:s=f
t=p.gaw().e.a
t=t==null?null:t.r
t=t==null?null:t.a
if(t!==q.a)throw A.J(A.aa("A conta mudou."))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:38}
B.k3H.prototype={
$1(d){return new B.k3G(d.p($.ah(),x.A),d)},
$S:5473}
B.k3G.prototype={
$3(d,e,f){return this.bVi(d,e,f)},
$C:"$3",
$R:3,
bVi(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=u.a
q=r.gaw().e.a
q=q==null?null:q.r
t=q==null?null:q.a
if(t!=null){q=u.b.n(0,$.aQ(),x.D)
q=(q==null?null:q.a)!==d}else q=!0
if(q)throw A.J(A.aa("Sem carteira ativa."))
w=e==null?2:4
break
case 2:q=r.H("finlab_tax_docs")
s=A.dz(f,x.N,x.z)
s.i(0,"wallet_id",d)
w=5
return A.e(q.aT(0,s),$async$$3)
case 5:w=3
break
case 4:p=J
w=6
return A.e(r.H("finlab_tax_docs").aC(0,f).O("wallet_id",d).O("id",e).au(0,"id"),$async$$3)
case 6:if(p.aJ(h)!==1)throw A.J(A.aa("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5474}
B.ix9.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ixa.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ix8.prototype={
$1(d){var w=this
return new A.eJ(new B.ix7(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.ix7.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.ees,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix1()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c7(A.is(q,A.H(A.a([n,A.bX(C.SD,l,!0,!1,k,q,new B.ix2(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.JX,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix3()),A.bw(!0,q,!1,q,v,D.ecy,q,!1,q,q,q,q,C.ax,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix4())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.B)
return A.bd(A.a([A.am(!1,C.a_,q,q,!0,q,q,new B.ix5(d),q,q),A.aY(C.b5,q,new B.ix6(m,p,d,o,w,v),q)],s),q,k,q,D.ljp)},
$S:31}
B.ix1.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:20}
B.ix2.prototype={
$1(d){return this.b.$1(new B.ix0(this.a,d))},
$S:5}
B.ix0.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.ix3.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:20}
B.ix4.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:20}
B.ix5.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.ix6.prototype={
$0(){var w,v,u,t,s=this
if(!s.b.gaW().h9())return
w=C.c.C(s.d.a.a)
v=A.b0(s.e.a.a,null,null)
u=s.a.a
t=C.c.C(s.f.a.a)
if(t.length===0)t=null
else t=A.V(t,",",".")
t=A.R(["title",w,"year",v,"category",u,"amount",t,"done",!1],x.N,x.X)
A.a3(s.c,!1).U(t)},
$S:0}
B.ixl.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdi())!==!0}if(v)v=w
else{v=this.a
v=v.gd7Y(v)}return A.mA(!1,C.N,w,C.az,w,w,D.lgK,w,w,w,v,w,w)},
$S:5475}
B.ixo.prototype={
$0(){return C.c4},
$S:72}
B.ixn.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kNh,A.am(!1,C.jH,w,w,!0,w,w,new B.ixf(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:458}
B.ixf.prototype={
$0(){var w=this.a.gv(),v=$.kbc()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.ixm.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b9(d),f=g.cc(d,new B.ixg(),h).eO(0),e=A.E(f,A.Y(f).j("cp.E"))
C.b.a3(e,new B.ixh())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.ixi(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.cyM],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iM(C.a4l,!1,!1,g,new B.ixj(f),i,w,h)],u)
if(v.length===0)h.push(D.kPv)
for(g=v.length,t=this.c,q=this.b,p=x.B,s=0;s<v.length;v.length===g||(0,A.t)(v),++s){o=v[s]
n=J.x(o)
m=A.b(A.d(n.h(o,"title")),i,i,i,i,i,A.v(q).ok.x,i,i,i)
l=A.d(n.h(o,"category"))
k=A.d(n.h(o,"year"))
if(n.h(o,"amount")==null)n=""
else{n=n.h(o,"amount")
if($.bx().a)n="\u2022\u2022\u2022\u2022"
else{j=$.dE()
if(!(typeof n=="number")){n=A.ae(A.d(n==null?"":n))
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.e0,A.H(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iR($.rd(),new B.ixk(f,t,o,q),i,i,p),C.bj],u),C.t,i,C.i,C.l,0,C.n),i))}return A.H(h,C.t,i,C.i,C.l,0,C.n)},
$S:137}
B.ixg.prototype={
$1(d){return A.d4(J.o(d,"year"))},
$S:730}
B.ixh.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.ixi.prototype={
$1(d){var w=this.a
return w==null||J.G(J.o(d,"year"),w)},
$S:2}
B.ixj.prototype={
$1(d){var w=this.a
return w.k(new B.ixe(w,d))},
$S:33}
B.ixe.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ixk.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdi())!==!0}o=o?q:new B.ixb(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.G(v.h(w,"done"),!0)?C.aEp:C.aEq,q,q,q)
o=A.cv(u,A.b(J.G(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cv(C.oV,D.kMc,u?q:new B.ixc(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdi())!==!0
else p=s
else p=s
return A.bc(C.T,A.a([o,t,A.ar(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.ixd(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d7,C.O,0,8)},
$S:5476}
B.ixb.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.YY(A.d(v.h(w,"id")),A.R(["done",!J.G(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.ixc.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdi()
return A.bhc(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.ixd.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.cgU(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.YY(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k6s.prototype={
$1(d){return new B.k6r(d)},
$S:5477}
B.k6r.prototype={
$2(d,e){return this.bVB(d,e)},
bVB(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ah(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:525}
B.iPv.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iPw.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iPx.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iPy.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iPB.prototype={
$0(){return C.c4},
$S:72}
B.iPA.prototype={
$2(d,e){return D.lnO},
$S:43}
B.iPz.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"configured"),!0))return D.kSz
w=A.a5(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iPC(A.cN(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.H(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kVu],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:210}
B.iPC.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b1T.prototype,"gd0l","acx",0)
v(B.bc1.prototype,"gd7Y","YX",0)
w(B.bdw.prototype,"gddl","aA6",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mM,[B.jKM,B.jKN,B.jKP,B.jTt,B.jTu,B.icm,B.f88,B.f9b,B.i5K,B.i5L,B.hIv,B.hIs,B.hIr,B.j6W,B.j6Y,B.j6X,B.ept,B.epw,B.epD,B.eps,B.epm,B.epn,B.epo,B.epp,B.ja9,B.csY,B.ct0,B.cx4,B.cx3,B.fXm,B.jF3,B.jF2,B.fW8,B.fWb,B.fWp,B.fWe,B.fWC,B.fWv,B.fWw,B.fWx,B.fWy,B.fWz,B.eb9,B.jKj,B.doV,B.jVp,B.jVr,B.jVq,B.i3H,B.i3G,B.i3D,B.i3N,B.i3O,B.id0,B.id1,B.id5,B.id2,B.id3,B.id4,B.k3F,B.k3H,B.k3G,B.ix8,B.ix1,B.ix2,B.ix3,B.ix4,B.ixl,B.ixm,B.ixg,B.ixi,B.ixj,B.ixk,B.k6s,B.iPz,B.iPC])
w(A.qM,[B.jKO,B.iwv,B.epG,B.epE,B.csZ,B.ct1,B.cx5,B.fXn,B.f9e,B.i_3,B.jF_,B.fWt,B.fWq,B.fWs,B.eba,B.doW,B.i3I,B.i3F,B.ix7,B.ixn,B.ixh,B.k6r,B.iPA])
v(B.aLH,A.aly)
w(A.au,[B.a9A,B.dM2])
w(A.U,[B.a07,B.akF,B.aLG,B.aVO,B.alN])
w(A.ac,[B.bUE,B.bNp,B.bS8,B.c6p,B.bX2])
w(A.oY,[B.fAd,B.f86,B.f87,B.f89,B.iww,B.iwu,B.iwx,B.iwt,B.i5F,B.i5G,B.i5H,B.i5I,B.i5J,B.i5M,B.i5N,B.i5O,B.hIt,B.hIu,B.epx,B.epy,B.epu,B.epv,B.epB,B.epC,B.epF,B.epz,B.epA,B.epq,B.epr,B.csX,B.ct_,B.csW,B.cx6,B.f9d,B.f9c,B.i_2,B.i_1,B.fWc,B.fWd,B.fW9,B.fWa,B.fWk,B.fWl,B.fWm,B.fWj,B.fWn,B.fWi,B.fWo,B.fWh,B.fWr,B.fWf,B.fWg,B.fWu,B.fWA,B.fWB,B.ebb,B.eb8,B.doU,B.doX,B.doT,B.i3A,B.i3B,B.i3J,B.i3E,B.i3C,B.i3M,B.i3L,B.i3P,B.i3K,B.i3Q,B.id_,B.icZ,B.icY,B.ix9,B.ixa,B.ix0,B.ix5,B.ix6,B.ixo,B.ixf,B.ixe,B.ixb,B.ixc,B.ixd,B.iPv,B.iPw,B.iPx,B.iPy,B.iPB])
w(A.aw,[B.bqX,B.b4N])
v(B.c8E,A.a_t)
w(A.tO,[B.aNq,B.aNs,B.aO4,B.aNX,B.aNS,B.aIK,B.aPR,B.aW5,B.aW6,B.aXh,B.aXX,B.aZA])
w(A.uA,[B.b1T,B.bS7,B.cah,B.c7q,B.c1k,B.bNq,B.bX1,B.c70,B.c71,B.c8J,B.bc1,B.bdw])
w(A.BA,[B.bkq,B.bl8,B.bKj,B.bz8])})()
A.pm(b.typeUniverse,JSON.parse('{"a07":{"U":[],"q":[],"w":[]},"bUE":{"ac":["a07"]},"aNq":{"U":[],"q":[],"w":[]},"aNs":{"U":[],"q":[],"w":[]},"aO4":{"U":[],"q":[],"w":[]},"aNX":{"U":[],"q":[],"w":[]},"aNS":{"U":[],"q":[],"w":[]},"bqX":{"aw":[],"q":[],"w":[]},"c8E":{"cG":[]},"b1T":{"ac":["aNq"]},"bS7":{"ac":["aNs"]},"cah":{"ac":["aO4"]},"c7q":{"ac":["aNX"]},"c1k":{"ac":["aNS"]},"aIK":{"U":[],"q":[],"w":[]},"akF":{"U":[],"q":[],"w":[]},"bNq":{"ac":["aIK"]},"bNp":{"ac":["akF"]},"bkq":{"U":[],"q":[],"w":[]},"bl8":{"U":[],"q":[],"w":[]},"aLG":{"U":[],"q":[],"w":[]},"aVO":{"U":[],"q":[],"w":[]},"b4N":{"aw":[],"q":[],"w":[]},"bS8":{"ac":["aLG"]},"c6p":{"ac":["aVO"]},"aPR":{"U":[],"q":[],"w":[]},"alN":{"U":[],"q":[],"w":[]},"bX1":{"ac":["aPR"]},"bX2":{"ac":["alN"]},"bKj":{"U":[],"q":[],"w":[]},"bz8":{"U":[],"q":[],"w":[]},"aW5":{"U":[],"q":[],"w":[]},"c70":{"ac":["aW5"]},"aW6":{"U":[],"q":[],"w":[]},"aXh":{"U":[],"q":[],"w":[]},"c71":{"ac":["aW6"]},"c8J":{"ac":["aXh"]},"aXX":{"U":[],"q":[],"w":[]},"bc1":{"ac":["aXX"]},"aZA":{"U":[],"q":[],"w":[]},"bdw":{"ac":["aZA"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("b2<h<K<f,@>>>"),Q:w("b2<h<jm>>"),b:w("b2<K<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,K<f,@>,Q)"),j:w("O<~>(f,f?,K<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<K<f,@>>"),v:w("P<mQ>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cG?>"),w:w("d7<atw>"),E:w("h<K<f,@>>"),a:w("h<@>"),P:w("K<f,@>"),f:w("K<@,@>"),N:w("f"),A:w("ph"),C:w("bIA"),O:w("ct<f>"),B:w("iR<Q>"),V:w("N<bW>"),l:w("q"),q:w("yn"),y:w("Q"),z:w("@"),S:w("r"),X:w("au?"),g:w("yd?"),D:w("hW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bG7=new B.aIK(null)
D.bJP=new B.bkq(null)
D.bS7=new B.bl8(null)
D.dgs=new B.aNq(null)
D.dgu=new B.aNs(null)
D.dha=new B.aO4(null)
D.dh2=new B.aNX(null)
D.dgY=new B.aNS(null)
D.hRc=w([D.dgs,D.dgu,D.dha,D.dh2,D.dgY],x.p)
D.kuJ=new A.mG(null,D.hRc,null,null)
D.db5=new I.G3(D.kuJ,null)
D.cSw=new A.cJ(1,C.av,D.db5,null)
D.h26=w([M.Cz,D.cSw],x.p)
D.c1k=new A.hb(C.B,C.i,C.l,C.o,null,C.n,null,0,D.h26,null)
D.cvv=new B.aLG(null)
D.PH=new B.aLH(0,"paid")
D.cvy=new B.aLH(1,"doesNotAmortize")
D.cvz=new B.aLH(2,"horizonExceeded")
D.cyM=new A.aT(null,C.a4l,C.U,null,x.c)
D.kVY=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.cz5=new A.aT(null,D.kVY,C.U,null,x.r)
D.ayq=new A.bp(0,10,0,10)
D.dbq=new K.dK("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eae=new B.aPR(null)
D.eat=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eaO=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecf=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecy=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ees=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egB=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh_=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ei4=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiX=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejB=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jLb=new A.p(C.nR,"Contas e d\xedvidas")
D.joj=new A.p(C.dG,"Impostos e patrim\xf3nio")
D.jlT=new A.p(C.oO,"Procurar")
D.jgf=new A.p(C.hP,"Prefer\xeancias")
D.hdO=w([S.ano,D.jLb,D.joj,D.jlT,D.jgf],A.aB("P<+(ag,f)>"))
D.lf2=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cxv=new A.aT("weekly",D.lf2,C.U,null,x.r)
D.cxl=new A.aT("monthly",C.a47,C.U,null,x.r)
D.cxT=new A.aT("yearly",C.by1,C.U,null,x.r)
D.hTn=w([D.cxv,D.cxl,D.cxT],x.I)
D.iRs=new B.bz8(null)
D.j26=new A.D(C.bI,C.hX,null)
D.l2S=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j3F=new A.D(C.lW,D.l2S,null)
D.k9t=new B.aVO(null)
D.kll=new B.aW5(null)
D.klm=new B.aW6(null)
D.lc3=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kr6=new A.d3(D.lc3,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lmE=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krl=new A.d3(D.lmE,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lcZ=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krY=new A.d3(D.lcZ,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l1y=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ks8=new A.d3(D.l1y,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l4o=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ksh=new A.d3(D.l4o,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lcu=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksx=new A.d3(D.lcu,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.leF=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ksA=new A.d3(D.leF,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kMH=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ksC=new A.d3(D.kMH,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kSL=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ksL=new A.d3(D.kSL,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kt0=new B.aXh(null)
D.kxK=new B.aXX(null)
D.kIA=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kJU=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kK_=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kKx=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kMc=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kNh=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kNX=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kPv=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kPy=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kQ9=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kR7=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kRB=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSo=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSz=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kTl=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kU4=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kUd=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kUH=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kVu=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kWa=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kYG=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.kZ_=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l_R=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.l9A=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.laj=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.law=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.lcl=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.ldj=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lgK=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lhP=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.ljp=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.ljq=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.ljE=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.llj=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.llk=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.llr=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.llJ=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.llM=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lm0=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lnn=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lnO=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lol=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lpe=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lqb=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lr_=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lsC=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.luo=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lvi=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lw1=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lw7=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lAH=new A.ct("allocation-date",x.O)
D.lAJ=new A.ct("allocation-value",x.O)
D.lAM=new A.ct("income-amount",x.O)
D.lAO=new A.ct("income-date",x.O)
D.lAN=new A.ct("income-name",x.O)
D.lAP=new A.ct("allocation-name",x.O)
D.lAR=new A.ct("income-received",x.O)
D.lB0=new A.ct("allocation-target",x.O)
D.lBq=new B.bKj(null)
D.lBL=new B.aZA(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lTR","k96",()=>A.aN("dd/MM/yyyy",null))
w($,"m_t","k9I",()=>C.a2.$1$1(new B.j6W(),x.P))
w($,"m_u","kVp",()=>A.ds(new B.j6Y(),x._))
w($,"m06","k9M",()=>C.a2.$1$1(new B.ja9(),x.P))
w($,"m4K","kap",()=>C.a2.dR(0,new B.jF_(),x.P,x.N))
w($,"m4M","kWt",()=>A.ds(new B.jF3(),x._))
w($,"m6H","kaH",()=>C.a2.$1$1(new B.jKj(),x.P))
w($,"m8G","kb7",()=>C.a2.$1$1(new B.jVp(),x.P))
w($,"m8H","kX5",()=>A.ds(new B.jVr(),x.o))
w($,"m8I","kqS",()=>$.Fm())
w($,"m9x","kbc",()=>C.a2.$1$1(new B.k3F(),x.E))
w($,"m9y","kXl",()=>A.ds(new B.k3H(),x.j))
w($,"maS","kXE",()=>A.ds(new B.k6s(),x.u))})()};
(a=>{a["/GmZUkJXjkeyQsPD15JfSRmKjYk="]=a.current})($__dart_deferred_initializers__);