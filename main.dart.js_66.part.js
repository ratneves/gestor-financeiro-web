((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lB7(d){var w=A.T(d),v=w.j("cz<1,K<f,@>>"),u=A.E(new A.cz(new A.N(d,new B.jKk(),w.j("N<1>")),new B.jKl(),v),v.j("F.E"))
C.b.a3(u,new B.jKm(new B.jKn()))
return u},
jKk:function jKk(){},
jKl:function jKl(){},
jKn:function jKn(){},
jKm:function jKm(d){this.a=d},
chh(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.cs(p,"-","").split(".")
u=A.cE(v[0],r)
if(u==null||u>1e4)return r
q=A.b4(v.length===2?C.c.Ia(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kIb(d,e,f){var w,v,u,t,s,r,q,p=!0
if(e>=0)if(e<=1e11)if(f>0)if(f<=2e11)if(d>=0)p=d>1e4
if(p)throw A.J(A.cM("D\xedvida, taxa ou presta\xe7\xe3o fora dos limites da simula\xe7\xe3o.",null))
w=e
v=0
u=0
t=1
for(;;){if(!(t<=1200&&w>0))break
p=A.ie(w).be(0,A.ie(d)).aO(0,A.ie(6e4))
s=A.ie(12e4)
if(s.c===0)A.W(C.mE)
r=p.z7(s).Z(0)
if(f<=r)return new B.a9x(D.cvw,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9x(D.PH,t,v,u,q,0);++t}p=w===0
s=p?D.PH:D.cvx
return new B.a9x(s,p?0:1200,v,u,0,w)},
lE0(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jT1())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.J(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.eJ(A.a([v,q,p,r],x.n),new B.jT2())||v>1e15||q>1e15||p>1e15)throw A.J(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dM_(v,q,(f+g*i*12)/100,p)},
aLG:function aLG(d,e){this.a=d
this.b=e},
a9x:function a9x(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dM_:function dM_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jT1:function jT1(){},
jT2:function jT2(){},
l2y(d){return new B.a07(d,null)},
a07:function a07(d,e){this.c=d
this.a=e},
bUA:function bUA(){this.c=this.a=null},
fA8:function fA8(d){this.a=d},
bqT:function bqT(d,e){this.c=d
this.a=e},
c8A:function c8A(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
icb:function icb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNp:function aNp(d){this.a=d},
b1S:function b1S(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f81:function f81(d,e){this.a=d
this.b=e},
f83:function f83(d){this.a=d},
f82:function f82(d,e){this.a=d
this.b=e},
f84:function f84(d,e){this.a=d
this.b=e},
aNr:function aNr(d){this.a=d},
bS3:function bS3(){this.d=$
this.c=this.a=null},
f96:function f96(d){this.a=d},
aO3:function aO3(d){this.a=d},
cad:function cad(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iwa:function iwa(){},
iwb:function iwb(d){this.a=d},
iw9:function iw9(){},
iwc:function iwc(d){this.a=d},
iw8:function iw8(){},
aNW:function aNW(d){this.a=d},
c7m:function c7m(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i5u:function i5u(d){this.a=d},
i5v:function i5v(d){this.a=d},
i5w:function i5w(d,e,f){this.a=d
this.b=e
this.c=f},
i5x:function i5x(d){this.a=d},
i5z:function i5z(d){this.a=d},
i5A:function i5A(d){this.a=d},
i5y:function i5y(){},
i5B:function i5B(d,e){this.a=d
this.b=e},
i5C:function i5C(d){this.a=d},
i5D:function i5D(d){this.a=d},
aNR:function aNR(d){this.a=d},
c1g:function c1g(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hIj:function hIj(d){this.a=d},
hIk:function hIk(d,e){this.a=d
this.b=e},
hIl:function hIl(){},
hIi:function hIi(){},
hIh:function hIh(d){this.a=d},
j6u:function j6u(){},
j6w:function j6w(){},
j6v:function j6v(d,e){this.a=d
this.b=e},
aIJ:function aIJ(d){this.a=d},
bNm:function bNm(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
eps:function eps(d){this.a=d},
ept:function ept(d){this.a=d},
epo:function epo(d,e,f){this.a=d
this.b=e
this.c=f},
epr:function epr(d){this.a=d},
epp:function epp(d){this.a=d},
epq:function epq(d){this.a=d},
epB:function epB(d,e){this.a=d
this.b=e},
epw:function epw(d){this.a=d},
epx:function epx(d){this.a=d},
epA:function epA(){},
epz:function epz(){},
epy:function epy(d){this.a=d},
epu:function epu(d,e){this.a=d
this.b=e},
epv:function epv(d,e){this.a=d
this.b=e},
akE:function akE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNl:function bNl(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
epn:function epn(d){this.a=d},
eph:function eph(){},
epi:function epi(){},
epj:function epj(){},
epk:function epk(d){this.a=d},
epl:function epl(d){this.a=d},
epm:function epm(d,e){this.a=d
this.b=e},
j9I:function j9I(){},
bkm:function bkm(d){this.a=d},
csU:function csU(d){this.a=d},
csX:function csX(){},
csW:function csW(){},
csV:function csV(d,e,f){this.a=d
this.b=e
this.c=f},
csZ:function csZ(){},
csY:function csY(){},
csT:function csT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bl4:function bl4(d){this.a=d},
cx3:function cx3(){},
cx2:function cx2(){},
cx1:function cx1(){},
cx0:function cx0(){},
cfx(d){var w=A.YH(d)
return w==null||w>1e11?null:w},
b4M:function b4M(d,e,f){this.c=d
this.d=e
this.a=f},
fXd:function fXd(d){this.a=d},
fXc:function fXc(d){this.a=d},
aLF:function aLF(d){this.a=d},
bS4:function bS4(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
f99:function f99(){},
f98:function f98(d){this.a=d},
f97:function f97(){},
aVN:function aVN(d){this.a=d},
c6l:function c6l(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
hZT:function hZT(){},
hZS:function hZS(d){this.a=d},
hZR:function hZR(){},
jEy:function jEy(){},
jEC:function jEC(){},
jEB:function jEB(d,e){this.a=d
this.b=e},
aPQ:function aPQ(d){this.a=d},
bWY:function bWY(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fW2:function fW2(d){this.a=d},
fW3:function fW3(d){this.a=d},
fVZ:function fVZ(d,e,f){this.a=d
this.b=e
this.c=f},
fW1:function fW1(d){this.a=d},
fW_:function fW_(d){this.a=d},
fW0:function fW0(d){this.a=d},
fWj:function fWj(d,e,f){this.a=d
this.b=e
this.c=f},
fWa:function fWa(d,e){this.a=d
this.b=e},
fWb:function fWb(d){this.a=d},
fWc:function fWc(d,e){this.a=d
this.b=e},
fW9:function fW9(d,e){this.a=d
this.b=e},
fWd:function fWd(d){this.a=d},
fW8:function fW8(d){this.a=d},
fWe:function fWe(d,e){this.a=d
this.b=e},
fW7:function fW7(d,e){this.a=d
this.b=e},
fWh:function fWh(){},
fWg:function fWg(){},
fWf:function fWf(d){this.a=d},
fWi:function fWi(){},
fW4:function fW4(d){this.a=d},
fW5:function fW5(d,e){this.a=d
this.b=e},
fW6:function fW6(d,e){this.a=d
this.b=e},
alM:function alM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bWZ:function bWZ(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fWs:function fWs(d){this.a=d},
fWl:function fWl(){},
fWm:function fWm(d){this.a=d},
fWn:function fWn(){},
fWo:function fWo(d){this.a=d},
fWk:function fWk(d,e){this.a=d
this.b=e},
fWp:function fWp(d){this.a=d},
fWq:function fWq(d){this.a=d},
fWr:function fWr(d,e){this.a=d
this.b=e},
bKf:function bKf(d){this.a=d},
eb6:function eb6(){},
eb5:function eb5(d){this.a=d},
eb3:function eb3(d){this.a=d},
eb4:function eb4(){},
jJS:function jJS(){},
bz4:function bz4(d){this.a=d},
doR:function doR(d){this.a=d},
doU:function doU(){},
doT:function doT(d){this.a=d},
doQ:function doQ(d){this.a=d},
doS:function doS(){},
jUY:function jUY(){},
jV_:function jV_(){},
jUZ:function jUZ(d,e){this.a=d
this.b=e},
aW4:function aW4(d){this.a=d},
c6X:function c6X(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i3p:function i3p(d){this.a=d},
i3q:function i3q(d){this.a=d},
i3y:function i3y(){},
i3x:function i3x(d){this.a=d},
i3t:function i3t(d){this.a=d},
i3w:function i3w(d,e){this.a=d
this.b=e},
i3u:function i3u(d,e,f){this.a=d
this.b=e
this.c=f},
i3r:function i3r(d){this.a=d},
i3v:function i3v(d){this.a=d},
i3s:function i3s(d,e){this.a=d
this.b=e},
aW5:function aW5(d){this.a=d},
c6Y:function c6Y(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i3C:function i3C(d){this.a=d},
i3B:function i3B(){},
i3D:function i3D(d){this.a=d},
i3A:function i3A(){},
i3E:function i3E(d,e,f){this.a=d
this.b=e
this.c=f},
i3z:function i3z(d,e){this.a=d
this.b=e},
i3F:function i3F(d){this.a=d},
aXg:function aXg(d){this.a=d},
c8F:function c8F(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
icQ:function icQ(d){this.a=d},
icR:function icR(d){this.a=d},
icV:function icV(d){this.a=d},
icS:function icS(d){this.a=d},
icP:function icP(d,e){this.a=d
this.b=e},
icT:function icT(d){this.a=d},
icO:function icO(){},
icU:function icU(d){this.a=d},
icN:function icN(d,e){this.a=d
this.b=e},
k3b:function k3b(){},
k3d:function k3d(){},
k3c:function k3c(d,e){this.a=d
this.b=e},
aXW:function aXW(d){this.a=d},
bc_:function bc_(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
iwP:function iwP(d){this.a=d},
iwQ:function iwQ(d){this.a=d},
iwO:function iwO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iwN:function iwN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iwH:function iwH(){},
iwI:function iwI(d,e){this.a=d
this.b=e},
iwG:function iwG(d,e){this.a=d
this.b=e},
iwJ:function iwJ(){},
iwK:function iwK(){},
iwL:function iwL(d){this.a=d},
iwM:function iwM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ix0:function ix0(d,e){this.a=d
this.b=e},
ix3:function ix3(){},
ix2:function ix2(d){this.a=d},
iwV:function iwV(d){this.a=d},
ix1:function ix1(d,e,f){this.a=d
this.b=e
this.c=f},
iwW:function iwW(){},
iwX:function iwX(){},
iwY:function iwY(d){this.a=d},
iwZ:function iwZ(d){this.a=d},
iwU:function iwU(d,e){this.a=d
this.b=e},
ix_:function ix_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iwR:function iwR(d,e){this.a=d
this.b=e},
iwS:function iwS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iwT:function iwT(d,e,f){this.a=d
this.b=e
this.c=f},
k5Z:function k5Z(){},
k5Y:function k5Y(d){this.a=d},
aZz:function aZz(d){this.a=d},
bdu:function bdu(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iP8:function iP8(d){this.a=d},
iP9:function iP9(d){this.a=d},
iPa:function iPa(d){this.a=d},
iPb:function iPb(d){this.a=d},
iPe:function iPe(){},
iPd:function iPd(){},
iPc:function iPc(){},
iPf:function iPf(d,e){this.a=d
this.b=e},
ltD(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.J(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.J(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jUV(A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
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
if(A.e6(t)===7)t=t.aN(864e8)}else t=A.jUV(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aLG.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9x.prototype={
gbt(d){return this.a}}
B.dM_.prototype={}
B.a07.prototype={
N(){return new B.bUA()}}
B.bUA.prototype={
ap(){this.aw()
I.HD()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u1,A.as(u,!1,u,u,u,u,u,u,u,u,C.bV,u,u,u,u,new B.fA8(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.hdJ[w]
s.push(new A.d9(v.b,u,A.aK(v.a,u,u,u),u))}return new I.G2(new A.lc(5,t,A.aD(A.aG(r,u,u,A.mj(u,!0,u,s),u,u,u,u,u,D.lvS),u,D.c1i,u,u),u),u)}}
B.bqT.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.kt(w,w,w,new B.c8A(this.c,v.ax.b,u,w),C.bB),w)}}
B.c8A.prototype={
bP(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.ji)
v=C.b.aV(j,C.ft)-w
u=new B.icb(k,e,w,v===0?1:v)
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
n.bU(new A.md(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.h5(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jP(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.Uh(n)
l.bU(new A.h5(r,t))
l.bU(new A.h5(0,t))
l.bU(new A.By())
$.bU()
t=A.cj()
s=k.c
t.r=s.bc(0.12).gR(0)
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
B.aNp.prototype={
N(){return new B.b1S(A.a([],x.t))}}
B.b1S.prototype={
aaP(d){return this.cRP(d)},
cRP(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$aaP=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.ef(),x.C).uO(d),$async$aaP)
case 7:p=f
o=p.geI()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.aa("Movimento indispon\xedvel nesta carteira.")
throw A.J(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$aaP)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.krP)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aaP,v)},
ap(){this.aw()
this.aqU()},
aqU(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$aqU=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ah(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.ak(m.al("deleted_at","is.null")),m.$ti.c),$async$aqU)
case 7:p=e
if(r.c!=null)r.k(new B.f81(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.an(k)
I.ao8("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aqU,v)},
aco(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$aco=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ks_)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.f83(t),s,null,!0,!0,x.P),$async$aco)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ah(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$aco)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ksC)
case 1:return A.k(u,v)}})
return A.l($async$aco,v)},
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
i=A.a([new F.oy("Dispon\xedvel",i,m,m,m)],u)
if(j.M(g,k)){t=j.h(g,k)
i.push(new F.oy("Entradas esperadas",v.a?l:$.aC().m(E.a6(t)),m,m,m))}t=j.h(g,"committed")
i.push(new F.oy("J\xe1 comprometido",v.a?l:$.aC().m(E.a6(t)),m,m,m))
t=j.h(g,"free")
t=v.a?l:$.aC().m(E.a6(t))
i.push(new F.oy("Livre",t,m,E.a6(j.h(g,"free"))<0?C.aH:C.ai,m))
i=A.bc(C.T,i,C.X,C.O,12,16)
t=j.h(g,"per_day")
v=v.a?l:$.dE().m(E.a6(t))
u=A.H(A.a([i,new K.dK("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a6(j.h(g,"per_day"))<10,m,m),C.S,C.bxZ,new B.bqT(h,m)],u),C.t,m,C.i,C.l,0,C.n)
j=u}i=x.p
h=A.a([],i)
v=e==null
u=E.bN(v?m:J.o(e,"list"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,A.t)(u),++w){s=u[w]
r=J.x(s)
q=A.b(A.d(r.h(s,"name")),m,1,C.a_,m,m,m,m,m,m)
p=r.h(s,"day")
o=A.aV(A.d(p==null?"":p))
p=o==null?"":$.k8D().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.a9(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f84(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bN(v?m:J.o(e,"list")).length===0)h.push(C.bAA)
h=A.H(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bo("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lBv,D.iRn,new E.bo("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bo("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cw(!1,C.N,m,C.jS,m,m,D.l_F,m,m,m,$.rc().a?m:this.gd01(),m,m),m,m),D.klg,D.klh,D.ksS],i))}}
B.aNr.prototype={
N(){return new B.bS3()}}
B.bS3.prototype={
D(d){return H.hK(A.a([D.lBa,new E.bo("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cq(new B.f96(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bJN,D.cvt,D.bS5],x.p))}}
B.aO3.prototype={
N(){var w=$.a2()
return new B.cad(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cad.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iwa())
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
r.push(A.a9(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.u6,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.k8D().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dbp)
r=A.H(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a6(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kxz,new E.bo("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bo("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bc(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iwb(l),140,k),new G.cK("Idade",u,k,new B.iwc(l),90,k),new K.dK(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.ea9,D.bG5,Q.boz,D.k9o],s))}}
B.aNW.prototype={
N(){var w=x.t
return new B.c7m(new A.Z(C.M,$.a2()),A.a([],w),A.a([],w))}}
B.c7m.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7w(d){return this.cAe(d)},
cAe(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7w=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i5u(r))
w=1
break}r.k(new B.i5v(r))
q=k.n(0,$.ah(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").au(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aih("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bK(0,"transaction_date",!1).cT(12),$async$a7w)
case 7:o=f
k=q.H("accounts").au(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.ak(k.al("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.ak(k.al("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cT(6),$async$a7w)
case 8:n=f
if(r.c!=null)r.k(new B.i5w(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.an(h)
I.ao8("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i5x(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7w,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mF(new A.N(P.Ed,new B.i5z(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bV,j,j,j,j,j,j,k.z?D.j21:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i5A(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bg],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHv,j,j,j,j,j,new B.i5B(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bo("Ferramentas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.Jx,j,j,j,j,j,new B.i5C(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bo("Contas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a_,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aV(A.d(n==null?"":n))
n=m==null?"":$.k8D().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i5D(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bo("Movimentos",j,A.H(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.aqR)
return H.hK(i)}}
B.aNR.prototype={
N(){return new B.c1g(new A.Z(C.M,$.a2()))}}
B.c1g.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dj(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bo("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cw(!1,C.N,u,C.acD,u,u,C.byL,u,u,u,new B.hIj(d),u,u),u,u),new E.bo("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a7(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.adP,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jY,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.as(u,!1,u,u,u,u,u,u,u,u,C.iw,u,u,u,u,new B.hIk(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bo("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iR($.bx(),new B.hIl(),u,u,x.B),u,u)],w))}}
B.aIJ.prototype={
N(){return new B.bNm()}}
B.bNm.prototype={
gUU(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Tc(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rc().a&&!$.Dd().a&&!$.HF().a}}return v},
a4y(d,e,f,g){return this.ddr(d,e,f,g)},
ddr(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4y=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gUU()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.eps(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kUU(),x._).$3(d,f,g),$async$a4y)
case 7:p=$.k9e()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.kso)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.ept(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4y,v)},
UF(d){return this.cs8(d)},
cs8(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UF=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gUU()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.epo(t,d,r),s,null,!0,!0,x.P),$async$UF)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4y(r.a,q,p,!1),$async$UF)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UF,v)},
a4x(d,e){return this.cZp(0,e)},
cZp(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4x=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gUU()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.epr(e),s,null,!0,!0,x.y),$async$a4x)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4y(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4x)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4x,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.k9e(),x.b)
return A.o4(new A.CP(A.a([$.rc(),$.bx(),$.Dd(),$.HF()],x.U)),new B.epB(this,w),null)}}
B.akE.prototype={
N(){return new B.bNl(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bNl.prototype={
gaLy(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaXF(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaLz(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gan3(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaLy(),t.gaXF(),t.gaLz(),t.gan3()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iR($.bx(),new B.epn(this),null,null,x.B)}}
B.bkm.prototype={
a4R(d,e,f,g){return this.cRt(0,e,f,g)},
cRt(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a4R=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.ef(),x.C).uO(g),$async$a4R)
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
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a4R)
case 8:l=$.k9i()
if(f.e==null)A.W(A.aa(y.b))
f.gag().a6(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.krd)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4R,v)},
aj(d,e){var w=null,v=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.csU(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bo("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.k9i(),x.b),new B.csV(this,d,e),new B.csW(),new B.csX(),!1,!0,!1,x.P,x.l),v,w)}}
B.bl4.prototype={
aj(d,e){return new E.bo("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cx1(),new B.cx2(),new B.cx3(),!1,!0,!1,x.P,x.l),null,null)}}
B.b4M.prototype={
D(d){return A.lN(new B.fXd(this))}}
B.aLF.prototype={
N(){var w=$.a2()
return new B.bS4(new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w))}}
B.bS4.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cfx(r.a.a),p=t.e,o=B.chh(p.a.a,1e4,0),n=t.f,m=B.cfx(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kIb(o,q,m):s,i=k?B.kIb(o,q,m*2):s,h=new B.f99()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b4M(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.f98(t),s)],u)
if(j==null||i==null)v.push(D.j3A)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PH&&i.a===D.PH){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cN(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.ln7)
return new E.bo("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.H(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aVN.prototype={
N(){var w=$.a2()
return new B.c6l(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c6l.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cfx(m.a.a),k=q.e,j=B.cfx(k.a.a),i=q.x,h=B.cfx(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.chh(a0.a.a,1e4,-9900),a2=q.w,a3=B.chh(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lE0(a1,a3,l,j,h,d)}catch(w){if(A.an(w) instanceof A.rg)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.hZT()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b4M(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.hZS(q),p),C.bg],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kU1)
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
i.push(D.kKm)
return new E.bo("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.H(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aPQ.prototype={
N(){return new B.bWY()}}
B.bWY.prototype={
gWS(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Tc(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rc().a&&!$.Dd().a&&!$.HF().a}}return v},
a8S(d,e,f,g){return this.d0R(d,e,f,g)},
d0R(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a8S=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gWS()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fW2(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kVY(),x._).$3(d,f,g),$async$a8S)
case 7:p=$.k9W()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ksr)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fW3(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a8S,v)},
WT(d){return this.csh(d)},
csh(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$WT=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gWS()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.fVZ(t,d,r),s,null,!0,!0,x.P),$async$WT)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a8S(r.a,q,p,!1),$async$WT)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$WT,v)},
a8R(d,e){return this.cZs(0,e)},
cZs(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a8R=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gWS()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.fW1(e),s,null,!0,!0,x.y),$async$a8R)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a8S(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a8R)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a8R,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fk(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o4(new A.CP(A.a([$.bx(),$.rc(),$.Dd(),$.HF()],x.U)),new B.fWj(this,v,w),null)}}
B.alM.prototype={
N(){return new B.bWZ(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bWZ.prototype={
gaS8(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaS6(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaS5(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaVH(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaS7(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaS8(),t.gaS6(),t.gaS5(),t.gaVH()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJ0(d){var w=C.c.C(d),v=A.aV(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iR($.bx(),new B.fWs(this),null,null,x.B)}}
B.bKf.prototype={
aj(d,e){return new E.bo("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.eb4(),new B.eb5(e),new B.eb6(),!1,!0,!1,x.P,x.l),null,null)}}
B.bz4.prototype={
aj(d,e){var w=null,v=e.p($.kad(),x.b),u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.doR(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bo("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.doS(),new B.doT(e),new B.doU(),!1,!0,!1,x.P,x.l),u,w)}}
B.aW4.prototype={
N(){return new B.c6X()}}
B.c6X.prototype={
acA(d,e){return this.d0U(d,e)},
d0U(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acA=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdi()||$.rc().a||$.Dd().a||$.HF().a){w=1
break}q.k(new B.i3p(q))
t=4
w=7
return A.e(n.n(0,$.kWA(),x.o).$3(m.a,d,e),$async$acA)
case 7:p=$.kaE()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.kqZ)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i3q(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acA,v)},
D(d){var w=this.gv()
return new E.bo("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.kaE(),x.b),new B.i3w(this,w.p($.aQ(),x.D)),new B.i3x(this),new B.i3y(),!1,!0,!1,x.P,x.l),null,null)}}
B.aW5.prototype={
N(){var w=$.a2()
return new B.c6Y(new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c6Y.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kqn(),x.k),o=s.w,n=A.YH(o.a.a),m=s.x,l=A.YH(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kLs(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3C(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3D(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bc(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c1(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i3E(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.lW,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cv(C.mZ,D.lvM,new B.i3F(d),r))
return new E.bo("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.H(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXg.prototype={
N(){return new B.c8F(new A.Z(C.M,$.a2()))}}
B.c8F.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oT(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A5
a4=J.ay(a4,new B.icQ(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.icR(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YH(d.w.a.a):A.o_(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.icV(A.cN(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kqn(),n)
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
J.bn(u,s,B.ltD(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.cz3],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a_,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.ei_,l,!0,!0,k,new A.ct("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.icS(d),a0,a0,j)],i)
if(a3.ge1(a3)!=null)a4.push(D.kNM)
if(!q)a4.push(D.ld4)
if(w==null){a1=d.w
a4.push(A.bc(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c8(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.ax,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.icT(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SH,d.y,!0,!0,D.hTi,a0,new B.icU(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.ct("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bo("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.H(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aXW.prototype={
N(){return new B.bc_()}}
B.bc_.prototype={
YT(d,e){return this.dds(d,e)},
dds(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$YT=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.iwP(q))
t=4
w=7
return A.e(n.n(0,$.kWQ(),x.j).$3(m.a,d,e),$async$YT)
case 7:p=$.kaJ()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ks8)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iwQ(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$YT,v)},
YS(d){return this.ccz(0)},
ccz(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$YS=A.i(function(e,f){if(e===1)return A.j(f,v)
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
o=A.kt2(null,null,C.e5,!0,null,new B.iwO(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a3(s,!1).cj(o,p),$async$YS)
case 2:n=f
w=3
return A.e(o.at.a,$async$YS)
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
return A.e(u.YT(null,n),$async$YS)
case 6:case 5:return A.k(null,v)}})
return A.l($async$YS,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kaJ(),x.m),s=u.p($.aQ(),x.D)
return new E.bo("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.H(A.a([new A.iR($.rc(),new B.ix0(w,s),v,v,x.B),A.bm(t,new B.ix1(w,d,s),new B.ix2(w),new B.ix3(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.aZz.prototype={
N(){return new B.bdu(new A.Z(C.M,$.a2()))}}
B.bdu.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
azZ(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$azZ=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iP8(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iP9(q))
t=4
o=l.n(0,$.kX8(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$azZ)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.aa(y.b))
l.gag().a6(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.kst)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iPa(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iPb(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$azZ,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iPc(),new B.iPd(),new B.iPe(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c8(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.ax,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rc().a?v:w.gdd1()
return new E.bo("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.H(A.a([u,C.bg,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aM,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bo(B,q?)","Q(bW)","akE(B)","q(f,a9x)","alM(B)"])
B.jKk.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jKl.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:249}
B.jKn.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5461}
B.jKm.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jT1.prototype={
$1(d){return d<0||d>1e11},
$S:57}
B.jT2.prototype={
$1(d){return isFinite(d)},
$S:82}
B.fA8.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.icb.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:835}
B.f81.prototype={
$0(){this.a.w=E.bN(this.b)},
$S:0}
B.f83.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.vX(new B.f82(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rK(r,D.lah)},
$S:106}
B.f82.prototype={
$0(){A.a3(this.a,!1).V(this.b)
return null},
$S:0}
B.f84.prototype={
$0(){return this.a.aaP(A.d(J.o(this.b,"id")))},
$S:0}
B.f96.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bN(l?n:J.o(m,"list"))
if(!J.G(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lu8
if(k.length===0)return D.kTT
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
B.iwa.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1468}
B.iwb.prototype={
$0(){return this.a.k(new B.iw9())},
$S:0}
B.iw9.prototype={
$0(){},
$S:0}
B.iwc.prototype={
$0(){return this.a.k(new B.iw8())},
$S:0}
B.iw8.prototype={
$0(){},
$S:0}
B.i5u.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i5v.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i5w.prototype={
$0(){var w=this.a
w.x=E.bN(this.b)
w.y=E.bN(this.c)},
$S:0}
B.i5x.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i5z.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i5A.prototype={
$1(d){var w=this.a
w.k(new B.i5y())
w.a7w(d)},
$S:3}
B.i5y.prototype={
$0(){},
$S:0}
B.i5B.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i5C.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i5D.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hIj.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hIk.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.KR(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aq_)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hIl.prototype={
$3(d,e,f){var w=null
return A.dS(C.H,w,w,new B.hIi(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:490}
B.hIi.prototype={
$1(d){return R.chA(d).bT(new B.hIh(d),x.y)},
$S:4}
B.hIh.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:1134}
B.j6u.prototype={
$1(d){return this.bR7(d)},
bR7(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fk(),x.k)
if(d.p($.Tc(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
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
n=r.gaz().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:105}
B.j6w.prototype={
$1(d){return new B.j6v(d.p($.ah(),x.A),d)},
$S:1125}
B.j6v.prototype={
$3(d,e,f){return this.bR8(d,e,f)},
$C:"$3",
$R:3,
bR8(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaz().e.a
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
case 2:q=q.gaz().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1090}
B.eps.prototype={
$0(){return this.a.w=!0},
$S:0}
B.ept.prototype={
$0(){return this.a.w=!1},
$S:0}
B.epo.prototype={
$1(d){return new B.akE(this.b,this.c.e,this.a.gv().n(0,$.Fk(),x.k),null)},
$S:z+3}
B.epr.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a0,w,w,!0,w,w,new B.epp(d),w,w),A.am(!1,C.hG,w,w,!0,w,w,new B.epq(d),w,w)],x.p),w,v,w,D.llb)},
$S:6}
B.epp.prototype={
$0(){A.a3(this.a,!1).V(!1)
return null},
$S:0}
B.epq.prototype={
$0(){A.a3(this.a,!1).V(!0)
return null},
$S:0}
B.epB.prototype={
$2(d,e){var w=null,v=this.a,u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.epw(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bc(C.T,A.a([u,A.as(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gUU()?new B.epx(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bo("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.epy(v),new B.epz(),new B.epA(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.epw.prototype={
$0(){var w=this.a.gv(),v=$.k9e()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.epx.prototype={
$0(){return this.a.UF(null)},
$S:0}
B.epA.prototype={
$0(){return C.c4},
$S:72}
B.epz.prototype={
$2(d,e){return D.ll4},
$S:43}
B.epy.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bN(j.h(d,"items")),h=A.z1("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.G(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.G(j.h(d,"has_alert"),!0)&&J.G(j.h(d,n),!0))f.push(D.llw)
f.push(D.lv2)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.am(!1,D.lo5,m,m,!0,m,m,v.gUU()?new B.epu(v,t):m,m,m)
r.push(new A.na(C.O,C.T,0,0,C.X,A.a([s,A.am(!1,D.kYO,m,m,!0,m,m,v.gUU()?new B.epv(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayq,A.H(r,C.t,m,C.i,C.l,0,C.n),m))}return A.H(f,C.t,m,C.i,C.l,0,C.n)},
$S:103}
B.epu.prototype={
$0(){return this.a.UF(this.b)},
$S:0}
B.epv.prototype={
$0(){return this.a.a4x(0,this.b)},
$S:0}
B.epn.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c7(A.is(w,A.H(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaLy(),D.eca,w,!1,w,w,w,D.lAz,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eph()),A.bw(!0,w,!1,w,v.gaXF(),D.egw,w,!1,w,w,w,D.lAL,C.ax,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epi()),A.bw(!0,w,!1,w,v.gaLz(),A.c8(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lAt,C.ax,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epj()),A.bw(!0,w,!1,w,v.gan3(),D.egV,w,!1,w,w,w,D.lAr,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epk(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.B)
return A.bd(A.a([A.am(!1,C.a0,w,w,!0,w,w,new B.epl(d),w,w),A.aY(C.b5,w,new B.epm(v,d),w)],s),w,u,w,t)},
$S:1084}
B.eph.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:20}
B.epi.prototype={
$1(d){return B.chh(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:20}
B.epj.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.epk.prototype={
$1(d){var w=this.a,v=w.gan3(),u=A.aV(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:20}
B.epl.prototype={
$0(){A.a3(this.a,!1).V(null)
return null},
$S:0}
B.epm.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().h9())return
w=C.c.C(q.gaLy().a.a)
v=B.chh(q.gaXF().a.a,1e4,0)
v.toString
u=A.YH(q.gaLz().a.a)
u.toString
t=q.a.d
s=C.c.C(q.gan3().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a3(this.b,!1).V(q)},
$S:0}
B.j9I.prototype={
$1(d){return this.bRj(d)},
bRj(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fk(),x.k)
if(d.p($.Tc(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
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
n=r.gaz().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:105}
B.csU.prototype={
$0(){var w=this.a,v=$.k9i()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.csX.prototype={
$0(){return C.c4},
$S:72}
B.csW.prototype={
$2(d,e){return D.kSd},
$S:43}
B.csV.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.G(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bN(d.h(a0,"list"))
v=new B.csZ()
u=new B.csY()
t=x.p
s=A.a([],t)
if(J.G(d.h(a0,"demo"),!0))s.push(D.kTa)
s.push(D.lpW)
if(w.length===0)s.push(D.loZ)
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
s.push(new A.D(D.ayq,A.H(A.a([l,k,i,A.am(!1,D.kPn,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.csT(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.H(s,C.t,h,C.i,C.l,0,C.n)},
$S:201}
B.csZ.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xo(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IV("pt_PT",e).m(w)},
$S:5466}
B.csY.prototype={
$1(d){var w=A.aV(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:84}
B.csT.prototype={
$0(){var w=this
return w.a.a4R(0,w.b,w.c,A.ab(J.o(w.d,"id")))},
$S:0}
B.cx3.prototype={
$0(){return C.c4},
$S:72}
B.cx2.prototype={
$2(d,e){return D.lja},
$S:43}
B.cx1.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lB7(E.bN(m.h(d,"cards")))
if(l.length===0)return D.kJJ
w=C.b.aH(l,new B.cx0())
v=A.a([],x.p)
if(J.G(m.h(d,"_from_cache"),!0))v.push(D.la4)
if(w)v.push(D.kQX)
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
$S:201}
B.cx0.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fXd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.ct(n,s),k,C.ii,k,k,k,1,k,k,l,"\u2022",k,new B.fXc(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bc(C.T,j,C.X,C.O,12,12)},
$S:460}
B.fXc.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.f99.prototype={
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
B.f98.prototype={
$0(){return this.a.k(new B.f97())},
$S:0}
B.f97.prototype={
$0(){},
$S:0}
B.hZT.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5467}
B.hZS.prototype={
$0(){return this.a.k(new B.hZR())},
$S:0}
B.hZR.prototype={
$0(){},
$S:0}
B.jEy.prototype={
$2(d,e){return this.bTc(d,e)},
bTc(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fk(),x.k)
if(d.p($.Tc(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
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
n=r.gaz().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$2,v)},
$S:868}
B.jEC.prototype={
$1(d){return new B.jEB(d.p($.ah(),x.A),d)},
$S:1125}
B.jEB.prototype={
$3(d,e,f){return this.bTd(d,e,f)},
$C:"$3",
$R:3,
bTd(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaz().e.a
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
case 2:q=q.gaz().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1090}
B.fW2.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fW3.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fVZ.prototype={
$1(d){return new B.alM(this.b,this.c.e,this.a.gv().n(0,$.Fk(),x.k),null)},
$S:z+5}
B.fW1.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a0,w,w,!0,w,w,new B.fW_(d),w,w),A.am(!1,C.hG,w,w,!0,w,w,new B.fW0(d),w,w)],x.p),w,v,w,D.kYu)},
$S:6}
B.fW_.prototype={
$0(){A.a3(this.a,!1).V(!1)
return null},
$S:0}
B.fW0.prototype={
$0(){A.a3(this.a,!1).V(!0)
return null},
$S:0}
B.fWj.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.as(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fWa(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bc(C.T,A.a([q,A.as(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gWS()?new B.fWb(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.am(!1,D.kPZ,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fWc(r,w):s,s,s)
u=A.am(!1,C.arE,s,s,!0,s,s,new B.fWd(r),s,s)
return new E.bo("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.H(A.a([A.bc(C.T,A.a([v,u,A.am(!1,D.ll3,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fWe(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.k9W().$1(t.b),x.b),new B.fWf(r),new B.fWg(),new B.fWh(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fWa.prototype={
$0(){var w=this.a.gv(),v=$.k9W().$1(this.b)
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.fWb.prototype={
$0(){return this.a.WT(null)},
$S:0}
B.fWc.prototype={
$0(){var w=this.a
return w.k(new B.fW9(w,this.b))},
$S:0}
B.fW9.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fWd.prototype={
$0(){var w=this.a
return w.k(new B.fW8(w))},
$S:0}
B.fW8.prototype={
$0(){return this.a.w=null},
$S:0}
B.fWe.prototype={
$0(){var w=this.a
return w.k(new B.fW7(w,this.b))},
$S:0}
B.fW7.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fWh.prototype={
$0(){return C.c4},
$S:72}
B.fWg.prototype={
$2(d,e){return D.kRq},
$S:43}
B.fWf.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fWi(),e=J.x(a2),d=E.bN(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.G(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kUv)
for(w=E.bN(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.ts,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fW4(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.am(!1,D.llL,i,i,!0,i,i,t.gWS()?new B.fW5(t,n):i,i,i)
q.push(new A.D(C.mR,A.H(A.a([l,k,m,new A.na(C.O,C.T,0,0,C.X,A.a([j,A.am(!1,D.kIp,i,i,!0,i,i,t.gWS()?new B.fW6(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lqK)
return A.H(a1,C.t,i,C.i,C.l,0,C.n)},
$S:103}
B.fWi.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xo(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IV("pt_PT",e).m(v)},
$S:5468}
B.fW4.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fW5.prototype={
$0(){return this.a.WT(this.b)},
$S:0}
B.fW6.prototype={
$0(){return this.a.a8R(0,this.b)},
$S:0}
B.fWs.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaS8(),D.ejw,n,!1,n,n,n,D.lAx,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWl())
v=A.bw(!0,n,!1,n,m.gaS6(),D.eaJ,n,!1,n,n,n,D.lAy,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWm(m))
u=A.bw(!0,n,!1,n,m.gaS5(),A.c8(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lAw,C.ax,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWn())
t=m.gaS7()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c7(A.is(n,A.H(A.a([l,w,v,u,A.bX(D.eiS,t,!0,!0,s,n,new B.fWo(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaVH(),D.eao,n,!1,n,n,n,D.lAB,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWp(m)),D.ljo],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.B)
return A.bd(A.a([A.am(!1,C.a0,n,n,!0,n,n,new B.fWq(d),n,n),A.aY(C.b5,n,new B.fWr(m,d),n)],r),n,s,n,k)},
$S:1084}
B.fWl.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:20}
B.fWm.prototype={
$1(d){var w=d==null?"":d
return this.a.bJ0(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:20}
B.fWn.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.fWo.prototype={
$1(d){var w=this.a
return w.k(new B.fWk(w,d))},
$S:5}
B.fWk.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaS7():v},
$S:0}
B.fWp.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJ0(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:20}
B.fWq.prototype={
$0(){A.a3(this.a,!1).V(null)
return null},
$S:0}
B.fWr.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().h9())return
w=C.c.C(p.gaS8().a.a)
v=C.c.C(p.gaS6().a.a)
u=A.YH(p.gaS5().a.a)
u.toString
t=p.gaS7()
s=p.a.d
r=C.c.C(p.gaVH().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a3(this.b,!1).V(p)},
$S:0}
B.eb6.prototype={
$0(){return C.c4},
$S:72}
B.eb5.prototype={
$2(d,e){var w=null
return A.H(A.a([D.l9m,A.am(!1,C.jH,w,w,!0,w,w,new B.eb3(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:484}
B.eb3.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.eb4.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.G(o.h(d,"status"),"green")&&!J.G(o.h(d,q),!0),m=J.G(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aV(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.G(o.h(d,q),!0))l.push(D.llt)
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
$S:103}
B.jJS.prototype={
$1(d){return this.bTZ(d)},
bTZ(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fk(),x.k)
if(d.p($.Tc(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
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
n=r.gaz().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:105}
B.doR.prototype={
$0(){var w=this.a,v=$.kad()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doU.prototype={
$0(){return C.c4},
$S:72}
B.doT.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kJP,A.am(!1,C.jH,w,w,!0,w,w,new B.doQ(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:484}
B.doQ.prototype={
$0(){var w=this.a,v=$.kad()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doS.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.G(t.h(d,"demo"),!0))v.push(D.lhz)
v.push(A.bc(C.T,A.a([new F.oy("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oy("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oy("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.G(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.ab(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.H(v,C.t,u,C.i,C.l,0,C.n)},
$S:201}
B.jUY.prototype={
$1(d){return this.bUM(d)},
bUM(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
q=t.gaz().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!=s)throw A.J(A.aa("A conta mudou."))
u=A.bf(x.f.a(r),o,n)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:105}
B.jV_.prototype={
$1(d){return new B.jUZ(d.p($.ah(),x.A),d)},
$S:5469}
B.jUZ.prototype={
$3(d,e,f){return this.bUN(d,e,f)},
$C:"$3",
$R:3,
bUN(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:p=u.a
o=p.gaz().e.a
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
case 2:p=p.gaz().e.a
p=p==null?null:p.r
if((p==null?null:p.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5470}
B.i3p.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i3q.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i3y.prototype={
$0(){return C.c4},
$S:72}
B.i3x.prototype={
$2(d,e){var w=null
return A.H(A.a([D.lsm,A.am(!1,C.jH,w,w,!0,w,w,new B.i3t(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:484}
B.i3t.prototype={
$0(){var w=this.a.gv(),v=$.kaE()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.i3w.prototype={
$1(d){return A.o4(new A.CP(A.a([$.rc(),$.Dd(),$.HF()],x.U)),new B.i3u(this.a,this.b,d),null)},
$S:5471}
B.i3u.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdi())===!0&&!$.rc().a&&!$.Dd().a&&!$.HF().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.G(w.h(h,"started"),!0))return A.aY(D.lc6,k,g?new B.i3r(l.a):k,k)
v=J.fk(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i3v(A.cN(k,"pt_PT",J.G(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.G(w.h(h,"completed"),!0))s.push(D.kVZ)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i3s(r,q):k
v.push(A.jT(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bc(C.T,v,C.X,C.O,4,4))
return A.H(s,C.t,k,C.i,C.l,0,C.n)},
$S:174}
B.i3r.prototype={
$0(){return this.a.acA(null,null)},
$S:0}
B.i3v.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:535}
B.i3s.prototype={
$1(d){return this.a.acA(this.b,d)},
$S:4}
B.i3C.prototype={
$1(d){return this.a.k(new B.i3B())},
$S:3}
B.i3B.prototype={
$0(){},
$S:0}
B.i3D.prototype={
$1(d){return this.a.k(new B.i3A())},
$S:3}
B.i3A.prototype={
$0(){},
$S:0}
B.i3E.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jUV(u.c,6)
t=u.c
w=2
return A.e(A.ei(u.b,A.fm(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.ba,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i3z(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i3z.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i3F.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.icQ.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:121}
B.icR.prototype={
$1(d){return d.a===this.a.x},
$S:121}
B.icV.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.icS.prototype={
$1(d){var w=this.a
return w.k(new B.icP(w,d))},
$S:5}
B.icP.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.icT.prototype={
$1(d){return this.a.k(new B.icO())},
$S:3}
B.icO.prototype={
$0(){},
$S:0}
B.icU.prototype={
$1(d){var w=this.a
return w.k(new B.icN(w,d))},
$S:5}
B.icN.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k3b.prototype={
$1(d){return this.bV3(d)},
bV3(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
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
t=p.gaz().e.a
t=t==null?null:t.r
t=t==null?null:t.a
if(t!==q.a)throw A.J(A.aa("A conta mudou."))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:37}
B.k3d.prototype={
$1(d){return new B.k3c(d.p($.ah(),x.A),d)},
$S:5472}
B.k3c.prototype={
$3(d,e,f){return this.bV4(d,e,f)},
$C:"$3",
$R:3,
bV4(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=u.a
q=r.gaz().e.a
q=q==null?null:q.r
t=q==null?null:q.a
if(t!=null){q=u.b.n(0,$.aQ(),x.D)
q=(q==null?null:q.a)!==d}else q=!0
if(q)throw A.J(A.aa("Sem carteira ativa."))
w=e==null?2:4
break
case 2:q=r.H("finlab_tax_docs")
s=A.dy(f,x.N,x.z)
s.i(0,"wallet_id",d)
w=5
return A.e(q.aT(0,s),$async$$3)
case 5:w=3
break
case 4:p=J
w=6
return A.e(r.H("finlab_tax_docs").aB(0,f).O("wallet_id",d).O("id",e).au(0,"id"),$async$$3)
case 6:if(p.aJ(h)!==1)throw A.J(A.aa("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaz().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5473}
B.iwP.prototype={
$0(){return this.a.x=!0},
$S:0}
B.iwQ.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iwO.prototype={
$1(d){var w=this
return new A.eM(new B.iwN(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.iwN.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.een,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iwH()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c7(A.is(q,A.H(A.a([n,A.bX(C.SC,l,!0,!1,k,q,new B.iwI(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.JW,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iwJ()),A.bw(!0,q,!1,q,v,D.ect,q,!1,q,q,q,q,C.ax,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iwK())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.B)
return A.bd(A.a([A.am(!1,C.a0,q,q,!0,q,q,new B.iwL(d),q,q),A.aY(C.b5,q,new B.iwM(m,p,d,o,w,v),q)],s),q,k,q,D.lj9)},
$S:31}
B.iwH.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:20}
B.iwI.prototype={
$1(d){return this.b.$1(new B.iwG(this.a,d))},
$S:5}
B.iwG.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.iwJ.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:20}
B.iwK.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:20}
B.iwL.prototype={
$0(){A.a3(this.a,!1).V(null)
return null},
$S:0}
B.iwM.prototype={
$0(){var w,v,u,t,s=this
if(!s.b.gaW().h9())return
w=C.c.C(s.d.a.a)
v=A.b4(s.e.a.a,null,null)
u=s.a.a
t=C.c.C(s.f.a.a)
if(t.length===0)t=null
else t=A.V(t,",",".")
t=A.R(["title",w,"year",v,"category",u,"amount",t,"done",!1],x.N,x.X)
A.a3(s.c,!1).V(t)},
$S:0}
B.ix0.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdi())!==!0}if(v)v=w
else{v=this.a
v=v.gd7E(v)}return A.mx(!1,C.N,w,C.az,w,w,D.lgu,w,w,w,v,w,w)},
$S:5474}
B.ix3.prototype={
$0(){return C.c4},
$S:72}
B.ix2.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kN6,A.am(!1,C.jH,w,w,!0,w,w,new B.iwV(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:484}
B.iwV.prototype={
$0(){var w=this.a.gv(),v=$.kaJ()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.ix1.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b9(d),f=g.cc(d,new B.iwW(),h).eO(0),e=A.E(f,A.Y(f).j("cr.E"))
C.b.a3(e,new B.iwX())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.iwY(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.cyK],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iM(C.a4k,!1,!1,g,new B.iwZ(f),i,w,h)],u)
if(v.length===0)h.push(D.kPk)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.e0,A.H(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iR($.rc(),new B.ix_(f,t,o,q),i,i,p),C.bj],u),C.t,i,C.i,C.l,0,C.n),i))}return A.H(h,C.t,i,C.i,C.l,0,C.n)},
$S:137}
B.iwW.prototype={
$1(d){return A.d3(J.o(d,"year"))},
$S:753}
B.iwX.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.iwY.prototype={
$1(d){var w=this.a
return w==null||J.G(J.o(d,"year"),w)},
$S:2}
B.iwZ.prototype={
$1(d){var w=this.a
return w.k(new B.iwU(w,d))},
$S:33}
B.iwU.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ix_.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdi())!==!0}o=o?q:new B.iwR(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.G(v.h(w,"done"),!0)?C.aEo:C.aEp,q,q,q)
o=A.cv(u,A.b(J.G(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cv(C.oV,D.kM1,u?q:new B.iwS(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdi())!==!0
else p=s
else p=s
return A.bc(C.T,A.a([o,t,A.as(q,!1,q,q,q,q,q,q,q,q,C.bE,q,q,q,q,p?q:new B.iwT(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d7,C.O,0,8)},
$S:5475}
B.iwR.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.YT(A.d(v.h(w,"id")),A.R(["done",!J.G(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.iwS.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdi()
return A.bh8(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.iwT.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.cgR(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.YT(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k5Z.prototype={
$1(d){return new B.k5Y(d)},
$S:5476}
B.k5Y.prototype={
$2(d,e){return this.bVn(d,e)},
bVn(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ah(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:589}
B.iP8.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iP9.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iPa.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iPb.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iPe.prototype={
$0(){return C.c4},
$S:72}
B.iPd.prototype={
$2(d,e){return D.lny},
$S:43}
B.iPc.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"configured"),!0))return D.kSo
w=A.a5(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iPf(A.cN(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.H(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kVi],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:201}
B.iPf.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b1S.prototype,"gd01","aco",0)
v(B.bc_.prototype,"gd7E","YS",0)
w(B.bdu.prototype,"gdd1","azZ",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mM,[B.jKk,B.jKl,B.jKn,B.jT1,B.jT2,B.icb,B.f83,B.f96,B.i5z,B.i5A,B.hIl,B.hIi,B.hIh,B.j6u,B.j6w,B.j6v,B.epo,B.epr,B.epy,B.epn,B.eph,B.epi,B.epj,B.epk,B.j9I,B.csV,B.csY,B.cx1,B.cx0,B.fXc,B.jEC,B.jEB,B.fVZ,B.fW1,B.fWf,B.fW4,B.fWs,B.fWl,B.fWm,B.fWn,B.fWo,B.fWp,B.eb4,B.jJS,B.doS,B.jUY,B.jV_,B.jUZ,B.i3w,B.i3v,B.i3s,B.i3C,B.i3D,B.icQ,B.icR,B.icV,B.icS,B.icT,B.icU,B.k3b,B.k3d,B.k3c,B.iwO,B.iwH,B.iwI,B.iwJ,B.iwK,B.ix0,B.ix1,B.iwW,B.iwY,B.iwZ,B.ix_,B.k5Z,B.iPc,B.iPf])
w(A.qL,[B.jKm,B.iwa,B.epB,B.epz,B.csW,B.csZ,B.cx2,B.fXd,B.f99,B.hZT,B.jEy,B.fWj,B.fWg,B.fWi,B.eb5,B.doT,B.i3x,B.i3u,B.iwN,B.ix2,B.iwX,B.k5Y,B.iPd])
v(B.aLG,A.alx)
w(A.au,[B.a9x,B.dM_])
w(A.U,[B.a07,B.akE,B.aLF,B.aVN,B.alM])
w(A.ac,[B.bUA,B.bNl,B.bS4,B.c6l,B.bWZ])
w(A.oX,[B.fA8,B.f81,B.f82,B.f84,B.iwb,B.iw9,B.iwc,B.iw8,B.i5u,B.i5v,B.i5w,B.i5x,B.i5y,B.i5B,B.i5C,B.i5D,B.hIj,B.hIk,B.eps,B.ept,B.epp,B.epq,B.epw,B.epx,B.epA,B.epu,B.epv,B.epl,B.epm,B.csU,B.csX,B.csT,B.cx3,B.f98,B.f97,B.hZS,B.hZR,B.fW2,B.fW3,B.fW_,B.fW0,B.fWa,B.fWb,B.fWc,B.fW9,B.fWd,B.fW8,B.fWe,B.fW7,B.fWh,B.fW5,B.fW6,B.fWk,B.fWq,B.fWr,B.eb6,B.eb3,B.doR,B.doU,B.doQ,B.i3p,B.i3q,B.i3y,B.i3t,B.i3r,B.i3B,B.i3A,B.i3E,B.i3z,B.i3F,B.icP,B.icO,B.icN,B.iwP,B.iwQ,B.iwG,B.iwL,B.iwM,B.ix3,B.iwV,B.iwU,B.iwR,B.iwS,B.iwT,B.iP8,B.iP9,B.iPa,B.iPb,B.iPe])
w(A.aw,[B.bqT,B.b4M])
v(B.c8A,A.a_t)
w(A.tO,[B.aNp,B.aNr,B.aO3,B.aNW,B.aNR,B.aIJ,B.aPQ,B.aW4,B.aW5,B.aXg,B.aXW,B.aZz])
w(A.uz,[B.b1S,B.bS3,B.cad,B.c7m,B.c1g,B.bNm,B.bWY,B.c6X,B.c6Y,B.c8F,B.bc_,B.bdu])
w(A.Bz,[B.bkm,B.bl4,B.bKf,B.bz4])})()
A.pl(b.typeUniverse,JSON.parse('{"a07":{"U":[],"q":[],"w":[]},"bUA":{"ac":["a07"]},"aNp":{"U":[],"q":[],"w":[]},"aNr":{"U":[],"q":[],"w":[]},"aO3":{"U":[],"q":[],"w":[]},"aNW":{"U":[],"q":[],"w":[]},"aNR":{"U":[],"q":[],"w":[]},"bqT":{"aw":[],"q":[],"w":[]},"c8A":{"cG":[]},"b1S":{"ac":["aNp"]},"bS3":{"ac":["aNr"]},"cad":{"ac":["aO3"]},"c7m":{"ac":["aNW"]},"c1g":{"ac":["aNR"]},"aIJ":{"U":[],"q":[],"w":[]},"akE":{"U":[],"q":[],"w":[]},"bNm":{"ac":["aIJ"]},"bNl":{"ac":["akE"]},"bkm":{"U":[],"q":[],"w":[]},"bl4":{"U":[],"q":[],"w":[]},"aLF":{"U":[],"q":[],"w":[]},"aVN":{"U":[],"q":[],"w":[]},"b4M":{"aw":[],"q":[],"w":[]},"bS4":{"ac":["aLF"]},"c6l":{"ac":["aVN"]},"aPQ":{"U":[],"q":[],"w":[]},"alM":{"U":[],"q":[],"w":[]},"bWY":{"ac":["aPQ"]},"bWZ":{"ac":["alM"]},"bKf":{"U":[],"q":[],"w":[]},"bz4":{"U":[],"q":[],"w":[]},"aW4":{"U":[],"q":[],"w":[]},"c6X":{"ac":["aW4"]},"aW5":{"U":[],"q":[],"w":[]},"aXg":{"U":[],"q":[],"w":[]},"c6Y":{"ac":["aW5"]},"c8F":{"ac":["aXg"]},"aXW":{"U":[],"q":[],"w":[]},"bc_":{"ac":["aXW"]},"aZz":{"U":[],"q":[],"w":[]},"bdu":{"ac":["aZz"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("b1<h<K<f,@>>>"),Q:w("b1<h<jm>>"),b:w("b1<K<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,K<f,@>,Q)"),j:w("O<~>(f,f?,K<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<K<f,@>>"),v:w("P<mQ>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cG?>"),w:w("d7<atv>"),E:w("h<K<f,@>>"),a:w("h<@>"),P:w("K<f,@>"),f:w("K<@,@>"),N:w("f"),A:w("pg"),C:w("bIw"),O:w("ct<f>"),B:w("iR<Q>"),V:w("N<bW>"),l:w("q"),q:w("yn"),y:w("Q"),z:w("@"),S:w("r"),X:w("au?"),g:w("yd?"),D:w("hW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bG5=new B.aIJ(null)
D.bJN=new B.bkm(null)
D.bS5=new B.bl4(null)
D.dgr=new B.aNp(null)
D.dgt=new B.aNr(null)
D.dh9=new B.aO3(null)
D.dh1=new B.aNW(null)
D.dgX=new B.aNR(null)
D.hR7=w([D.dgr,D.dgt,D.dh9,D.dh1,D.dgX],x.p)
D.kuz=new A.mD(null,D.hR7,null,null)
D.db4=new I.G1(D.kuz,null)
D.cSv=new A.cJ(1,C.av,D.db4,null)
D.h21=w([M.Cy,D.cSv],x.p)
D.c1i=new A.hb(C.B,C.i,C.l,C.o,null,C.n,null,0,D.h21,null)
D.cvt=new B.aLF(null)
D.PH=new B.aLG(0,"paid")
D.cvw=new B.aLG(1,"doesNotAmortize")
D.cvx=new B.aLG(2,"horizonExceeded")
D.cyK=new A.aT(null,C.a4k,C.U,null,x.c)
D.kVM=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.cz3=new A.aT(null,D.kVM,C.U,null,x.r)
D.ayq=new A.bp(0,10,0,10)
D.dbp=new K.dK("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.ea9=new B.aPQ(null)
D.eao=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eaJ=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eca=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ect=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.een=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egw=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egV=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ei_=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiS=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejw=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jL6=new A.p(C.nR,"Contas e d\xedvidas")
D.joe=new A.p(C.dJ,"Impostos e patrim\xf3nio")
D.jlO=new A.p(C.oO,"Procurar")
D.jga=new A.p(C.hN,"Prefer\xeancias")
D.hdJ=w([S.ano,D.jL6,D.joe,D.jlO,D.jga],A.aB("P<+(ag,f)>"))
D.leN=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cxt=new A.aT("weekly",D.leN,C.U,null,x.r)
D.cxj=new A.aT("monthly",C.a46,C.U,null,x.r)
D.cxR=new A.aT("yearly",C.by_,C.U,null,x.r)
D.hTi=w([D.cxt,D.cxj,D.cxR],x.I)
D.iRn=new B.bz4(null)
D.j21=new A.D(C.bI,C.hV,null)
D.l2F=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j3A=new A.D(C.lW,D.l2F,null)
D.k9o=new B.aVN(null)
D.klg=new B.aW4(null)
D.klh=new B.aW5(null)
D.lbP=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kqZ=new A.d5(D.lbP,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lmo=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krd=new A.d5(D.lmo,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lcK=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krP=new A.d5(D.lcK,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l1m=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ks_=new A.d5(D.l1m,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l4b=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ks8=new A.d5(D.l4b,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lcf=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kso=new A.d5(D.lcf,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.leo=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ksr=new A.d5(D.leo,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kMw=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.kst=new A.d5(D.kMw,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kSA=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ksC=new A.d5(D.kSA,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ksS=new B.aXg(null)
D.kxz=new B.aXW(null)
D.kIp=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kJJ=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kJP=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kKm=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kM1=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kN6=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kNM=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kPk=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kPn=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kPZ=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kQX=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kRq=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSd=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSo=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kTa=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kTT=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kU1=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kUv=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kVi=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kVZ=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kYu=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.kYO=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l_F=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.l9m=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.la4=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lah=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.lc6=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.ld4=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lgu=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lhz=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lj9=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lja=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.ljo=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.ll3=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.ll4=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.llb=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.llt=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.llw=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.llL=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.ln7=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lny=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lo5=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.loZ=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lpW=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lqK=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lsm=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lu8=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lv2=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lvM=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lvS=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lAr=new A.ct("allocation-date",x.O)
D.lAt=new A.ct("allocation-value",x.O)
D.lAw=new A.ct("income-amount",x.O)
D.lAy=new A.ct("income-date",x.O)
D.lAx=new A.ct("income-name",x.O)
D.lAz=new A.ct("allocation-name",x.O)
D.lAB=new A.ct("income-received",x.O)
D.lAL=new A.ct("allocation-target",x.O)
D.lBa=new B.bKf(null)
D.lBv=new B.aZz(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lTk","k8D",()=>A.aN("dd/MM/yyyy",null))
w($,"lZX","k9e",()=>C.a2.$1$1(new B.j6u(),x.P))
w($,"lZY","kUU",()=>A.ds(new B.j6w(),x._))
w($,"m_A","k9i",()=>C.a2.$1$1(new B.j9I(),x.P))
w($,"m4d","k9W",()=>C.a2.dR(0,new B.jEy(),x.P,x.N))
w($,"m4f","kVY",()=>A.ds(new B.jEC(),x._))
w($,"m6a","kad",()=>C.a2.$1$1(new B.jJS(),x.P))
w($,"m89","kaE",()=>C.a2.$1$1(new B.jUY(),x.P))
w($,"m8a","kWA",()=>A.ds(new B.jV_(),x.o))
w($,"m8b","kqn",()=>$.Fk())
w($,"m8Z","kaJ",()=>C.a2.$1$1(new B.k3b(),x.E))
w($,"m9_","kWQ",()=>A.ds(new B.k3d(),x.j))
w($,"maj","kX8",()=>A.ds(new B.k5Z(),x.u))})()};
(a=>{a["d1inE+7hUcIwsl/1jxN1gEhwmvk="]=a.current})($__dart_deferred_initializers__);