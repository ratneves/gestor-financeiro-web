((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lFE(d){var w=A.T(d),v=w.j("cA<1,J<f,@>>"),u=A.E(new A.cA(new A.N(d,new B.jNV(),w.j("N<1>")),new B.jNW(),v),v.j("F.E"))
C.b.a3(u,new B.jNX(new B.jNY()))
return u},
jNV:function jNV(){},
jNW:function jNW(){},
jNY:function jNY(){},
jNX:function jNX(d){this.a=d},
cij(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.ct(p,"-","").split(".")
u=A.cE(v[0],r)
if(u==null||u>1e4)return r
q=A.b1(v.length===2?C.c.Ih(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kMn(d,e,f){var w,v,u,t,s,r,q,p=!0
if(e>=0)if(e<=1e11)if(f>0)if(f<=2e11)if(d>=0)p=d>1e4
if(p)throw A.K(A.cM("D\xedvida, taxa ou presta\xe7\xe3o fora dos limites da simula\xe7\xe3o.",null))
w=e
v=0
u=0
t=1
for(;;){if(!(t<=1200&&w>0))break
p=A.ig(w).bg(0,A.ig(d)).aO(0,A.ig(6e4))
s=A.ig(12e4)
if(s.c===0)A.W(C.mF)
r=p.z9(s).Z(0)
if(f<=r)return new B.a9T(D.cw5,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9T(D.PP,t,v,u,q,0);++t}p=w===0
s=p?D.PP:D.cw6
return new B.a9T(s,p?0:1200,v,u,0,w)},
lIw(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jWE())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.ej(A.a([v,q,p,r],x.n),new B.jWF())||v>1e15||q>1e15||p>1e15)throw A.K(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dN4(v,q,(f+g*i*12)/100,p)},
aM9:function aM9(d,e){this.a=d
this.b=e},
a9T:function a9T(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dN4:function dN4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jWE:function jWE(){},
jWF:function jWF(){},
l6X(d){return new B.a0l(d,null)},
a0l:function a0l(d,e){this.c=d
this.a=e},
bVs:function bVs(){this.c=this.a=null},
fBZ:function fBZ(d){this.a=d},
brC:function brC(d,e){this.c=d
this.a=e},
c9w:function c9w(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ieA:function ieA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNT:function aNT(d){this.a=d},
b2q:function b2q(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f9Q:function f9Q(d,e){this.a=d
this.b=e},
f9S:function f9S(d){this.a=d},
f9R:function f9R(d,e){this.a=d
this.b=e},
f9T:function f9T(d,e){this.a=d
this.b=e},
aNV:function aNV(d){this.a=d},
bSW:function bSW(){this.d=$
this.c=this.a=null},
faV:function faV(d){this.a=d},
aOx:function aOx(d){this.a=d},
cb9:function cb9(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iyJ:function iyJ(){},
iyK:function iyK(d){this.a=d},
iyI:function iyI(){},
iyL:function iyL(d){this.a=d},
iyH:function iyH(){},
aOp:function aOp(d){this.a=d},
c8i:function c8i(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i7T:function i7T(d){this.a=d},
i7U:function i7U(d){this.a=d},
i7V:function i7V(d,e,f){this.a=d
this.b=e
this.c=f},
i7W:function i7W(d){this.a=d},
i7Y:function i7Y(d){this.a=d},
i7Z:function i7Z(d){this.a=d},
i7X:function i7X(){},
i8_:function i8_(d,e){this.a=d
this.b=e},
i80:function i80(d){this.a=d},
i81:function i81(d){this.a=d},
aOk:function aOk(d){this.a=d},
c2a:function c2a(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hKF:function hKF(d){this.a=d},
hKG:function hKG(d,e){this.a=d
this.b=e},
hKH:function hKH(){},
hKE:function hKE(){},
hKD:function hKD(d){this.a=d},
j9X:function j9X(){},
j9Z:function j9Z(){},
j9Y:function j9Y(d,e){this.a=d
this.b=e},
aJc:function aJc(d){this.a=d},
bOc:function bOc(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
erb:function erb(d){this.a=d},
erc:function erc(d){this.a=d},
er7:function er7(d,e,f){this.a=d
this.b=e
this.c=f},
era:function era(d){this.a=d},
er8:function er8(d){this.a=d},
er9:function er9(d){this.a=d},
erk:function erk(d,e){this.a=d
this.b=e},
erf:function erf(d){this.a=d},
erg:function erg(d){this.a=d},
erj:function erj(){},
eri:function eri(){},
erh:function erh(d){this.a=d},
erd:function erd(d,e){this.a=d
this.b=e},
ere:function ere(d,e){this.a=d
this.b=e},
al2:function al2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bOb:function bOb(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
er6:function er6(d){this.a=d},
er0:function er0(){},
er1:function er1(){},
er2:function er2(){},
er3:function er3(d){this.a=d},
er4:function er4(d){this.a=d},
er5:function er5(d,e){this.a=d
this.b=e},
jda:function jda(){},
bl5:function bl5(d){this.a=d},
ctV:function ctV(d){this.a=d},
ctY:function ctY(){},
ctX:function ctX(){},
ctW:function ctW(d,e,f){this.a=d
this.b=e
this.c=f},
cu_:function cu_(){},
ctZ:function ctZ(){},
ctU:function ctU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blO:function blO(d){this.a=d},
cy4:function cy4(){},
cy3:function cy3(){},
cy2:function cy2(){},
cy1:function cy1(){},
cgx(d){var w=A.YW(d)
return w==null||w>1e11?null:w},
b5l:function b5l(d,e,f){this.c=d
this.d=e
this.a=f},
fZ8:function fZ8(d){this.a=d},
fZ7:function fZ7(d){this.a=d},
aM8:function aM8(d){this.a=d},
bSX:function bSX(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
faY:function faY(){},
faX:function faX(d){this.a=d},
faW:function faW(){},
aWi:function aWi(d){this.a=d},
c7h:function c7h(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i1g:function i1g(){},
i1f:function i1f(d){this.a=d},
i1e:function i1e(){},
jI3:function jI3(){},
jI7:function jI7(){},
jI6:function jI6(d,e){this.a=d
this.b=e},
aQk:function aQk(d){this.a=d},
bXQ:function bXQ(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fXY:function fXY(d){this.a=d},
fXZ:function fXZ(d){this.a=d},
fXU:function fXU(d,e,f){this.a=d
this.b=e
this.c=f},
fXX:function fXX(d){this.a=d},
fXV:function fXV(d){this.a=d},
fXW:function fXW(d){this.a=d},
fYe:function fYe(d,e,f){this.a=d
this.b=e
this.c=f},
fY5:function fY5(d,e){this.a=d
this.b=e},
fY6:function fY6(d){this.a=d},
fY7:function fY7(d,e){this.a=d
this.b=e},
fY4:function fY4(d,e){this.a=d
this.b=e},
fY8:function fY8(d){this.a=d},
fY3:function fY3(d){this.a=d},
fY9:function fY9(d,e){this.a=d
this.b=e},
fY2:function fY2(d,e){this.a=d
this.b=e},
fYc:function fYc(){},
fYb:function fYb(){},
fYa:function fYa(d){this.a=d},
fYd:function fYd(){},
fY_:function fY_(d){this.a=d},
fY0:function fY0(d,e){this.a=d
this.b=e},
fY1:function fY1(d,e){this.a=d
this.b=e},
ama:function ama(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXR:function bXR(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fYn:function fYn(d){this.a=d},
fYg:function fYg(){},
fYh:function fYh(d){this.a=d},
fYi:function fYi(){},
fYj:function fYj(d){this.a=d},
fYf:function fYf(d,e){this.a=d
this.b=e},
fYk:function fYk(d){this.a=d},
fYl:function fYl(d){this.a=d},
fYm:function fYm(d,e){this.a=d
this.b=e},
bL4:function bL4(d){this.a=d},
ecu:function ecu(){},
ect:function ect(d){this.a=d},
ecr:function ecr(d){this.a=d},
ecs:function ecs(){},
jNs:function jNs(){},
bzO:function bzO(d){this.a=d},
dpW:function dpW(d){this.a=d},
dpZ:function dpZ(){},
dpY:function dpY(d){this.a=d},
dpV:function dpV(d){this.a=d},
dpX:function dpX(){},
jYB:function jYB(){},
jYD:function jYD(){},
jYC:function jYC(d,e){this.a=d
this.b=e},
aWA:function aWA(d){this.a=d},
c7T:function c7T(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i5O:function i5O(d){this.a=d},
i5P:function i5P(d){this.a=d},
i5X:function i5X(){},
i5W:function i5W(d){this.a=d},
i5S:function i5S(d){this.a=d},
i5V:function i5V(d,e){this.a=d
this.b=e},
i5T:function i5T(d,e,f){this.a=d
this.b=e
this.c=f},
i5Q:function i5Q(d){this.a=d},
i5U:function i5U(d){this.a=d},
i5R:function i5R(d,e){this.a=d
this.b=e},
aWB:function aWB(d){this.a=d},
c7U:function c7U(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i60:function i60(d){this.a=d},
i6_:function i6_(){},
i61:function i61(d){this.a=d},
i5Z:function i5Z(){},
i62:function i62(d,e,f){this.a=d
this.b=e
this.c=f},
i5Y:function i5Y(d,e){this.a=d
this.b=e},
i63:function i63(d){this.a=d},
aXM:function aXM(d){this.a=d},
c9B:function c9B(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
ife:function ife(d){this.a=d},
iff:function iff(d){this.a=d},
ifj:function ifj(d){this.a=d},
ifg:function ifg(d){this.a=d},
ifd:function ifd(d,e){this.a=d
this.b=e},
ifh:function ifh(d){this.a=d},
ifc:function ifc(){},
ifi:function ifi(d){this.a=d},
ifb:function ifb(d,e){this.a=d
this.b=e},
k6R:function k6R(){},
k6T:function k6T(){},
k6S:function k6S(d,e){this.a=d
this.b=e},
aYr:function aYr(d){this.a=d},
bcF:function bcF(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
izn:function izn(d){this.a=d},
izo:function izo(d){this.a=d},
izm:function izm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
izl:function izl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
izf:function izf(){},
izg:function izg(d,e){this.a=d
this.b=e},
ize:function ize(d,e){this.a=d
this.b=e},
izh:function izh(){},
izi:function izi(){},
izj:function izj(d){this.a=d},
izk:function izk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
izz:function izz(d,e){this.a=d
this.b=e},
izC:function izC(){},
izB:function izB(d){this.a=d},
izt:function izt(d){this.a=d},
izA:function izA(d,e,f){this.a=d
this.b=e
this.c=f},
izu:function izu(){},
izv:function izv(){},
izw:function izw(d){this.a=d},
izx:function izx(d){this.a=d},
izs:function izs(d,e){this.a=d
this.b=e},
izy:function izy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
izp:function izp(d,e){this.a=d
this.b=e},
izq:function izq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
izr:function izr(d,e,f){this.a=d
this.b=e
this.c=f},
k9X:function k9X(){},
k9W:function k9W(d){this.a=d},
b_6:function b_6(d){this.a=d},
be9:function be9(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iRT:function iRT(d){this.a=d},
iRU:function iRU(d){this.a=d},
iRV:function iRV(d){this.a=d},
iRW:function iRW(d){this.a=d},
iRZ:function iRZ(){},
iRY:function iRY(){},
iRX:function iRX(){},
iS_:function iS_(d,e){this.a=d
this.b=e},
lyb(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jYy(A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
u=a3==null?a1:a3
t=A.fn(A.u(u),A.z(u),A.S(u),0,0,0,0,0)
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
if(j>6000)throw A.K(A.ab("Recorr\xeancia demasiado antiga: confirme a pr\xf3xima data."))
if(p){h=A.fn(A.u(e),A.z(e),A.S(e),0,0,0,0,0)
g=h.a
if(i<=g)h=i===g&&t.b>h.b
else h=!0}else h=!1
if(h)break
if(i>=q)i=i===q&&t.b<m
else i=!0
if(!i)k+=d
if(r)t=A.fn(A.u(t),A.z(t),A.S(t)+l,0,0,0,0,0)
else if(s){t=A.fn(A.u(t),A.z(t)+a2,1,0,0,0,0,0)
if(A.e4(t)===6)t=t.aN(1728e8)
if(A.e4(t)===7)t=t.aN(864e8)}else t=A.jYy(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aM9.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9T.prototype={
gbs(d){return this.a}}
B.dN4.prototype={}
B.a0l.prototype={
N(){return new B.bVs()}}
B.bVs.prototype={
ap(){this.az()
I.HM()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u6,A.as(u,!1,u,u,u,u,u,u,u,u,C.bW,u,u,u,u,new B.fBZ(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.heL[w]
s.push(new A.d8(v.b,u,A.aK(v.a,u,u,u),u))}return new I.Gb(new A.ld(5,t,A.aD(A.aG(r,u,u,A.lV(u,!0,u,s),u,u,u,u,u,D.lxJ),u,D.c1R,u,u),u),u)}}
B.brC.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.ky(w,w,w,new B.c9w(this.c,v.ax.b,u,w),C.bC),w)}}
B.c9w.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jl)
v=C.b.aV(j,C.fu)-w
u=new B.ieA(k,e,w,v===0?1:v)
t=e.b
s=t-1
r=e.a
q=$.bU()
p=A.ck()
o=k.d
p.r=o.gR(o)
d.lv(new A.ad(0,s),new A.ad(r,s),p)
p=A.a([],x.v)
n=new A.fo(q.r,C.bZ,null,null,p)
n.bV(new A.mh(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.h6(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jT(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.Ux(n)
l.bV(new A.h6(r,t))
l.bV(new A.h6(0,t))
l.bV(new A.BG())
$.bU()
t=A.ck()
s=k.c
t.r=s.be(0.12).gR(0)
d.kI(l,t)
t=A.ck()
t.r=s.gR(s)
t.b=C.db
t.c=2
d.kI(n,t)
j=u.$1(j.length-1)
t=A.ck()
t.r=s.gR(s)
d.jF(j,4,t)},
jh(d){return d.b!==this.b}}
B.aNT.prototype={
N(){return new B.b2q(A.a([],x.t))}}
B.b2q.prototype={
abd(d){return this.cTb(d)},
cTb(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$abd=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.eg(),x.C).uQ(d),$async$abd)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$abd)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.ktg)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$abd,v)},
ap(){this.az()
this.ark()},
ark(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$ark=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$ark)
case 7:p=e
if(r.c!=null)r.k(new B.f9Q(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.am(k)
I.aow("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ark,v)},
acN(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acN=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ktr)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.f9S(t),s,null,!0,!0,x.P),$async$acN)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acN)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ku4)
case 1:return A.k(u,v)}})
return A.l($async$acN,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="\u2022\u2022\u2022\u2022",k="expected_income",j=this.gv(),i=$.hq(),h=x.b,g=A.a0(j.p(i.$1("finlab10_free_money"),h)),f=A.a0(j.p(i.$1("finlab10_balance_history"),h)),e=A.a0(j.p(i.$1("finlab10_top_expenses"),h))
h=A.a([],x.n)
j=E.bO(f==null?m:J.o(f,"points"))
i=j.length
w=0
for(;w<j.length;j.length===i||(0,A.t)(j),++w){v=J.o(j[w],"balance")
if(!(typeof v=="number")){v=A.ae(A.d(v==null?"":v))
if(v==null)v=0}h.push(v)}if(g==null)j=C.c5
else{j=J.x(g)
i=j.h(g,"liquid")
v=$.bx()
i=v.a?l:$.aC().m(E.a7(i))
u=x.p
i=A.a([new F.oB("Dispon\xedvel",i,m,m,m)],u)
if(j.M(g,k)){t=j.h(g,k)
i.push(new F.oB("Entradas esperadas",v.a?l:$.aC().m(E.a7(t)),m,m,m))}t=j.h(g,"committed")
i.push(new F.oB("J\xe1 comprometido",v.a?l:$.aC().m(E.a7(t)),m,m,m))
t=j.h(g,"free")
t=v.a?l:$.aC().m(E.a7(t))
i.push(new F.oB("Livre",t,m,E.a7(j.h(g,"free"))<0?C.aJ:C.ag,m))
i=A.bd(C.T,i,C.X,C.O,12,16)
t=j.h(g,"per_day")
v=v.a?l:$.dE().m(E.a7(t))
u=A.G(A.a([i,new K.dM("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.R,C.byn,new B.brC(h,m)],u),C.t,m,C.i,C.l,0,C.n)
j=u}i=x.p
h=A.a([],i)
v=e==null
u=E.bO(v?m:J.o(e,"list"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,A.t)(u),++w){s=u[w]
r=J.x(s)
q=A.b(A.d(r.h(s,"name")),m,1,C.a0,m,m,m,m,m,m)
p=r.h(s,"day")
o=A.aW(A.d(p==null?"":p))
p=o==null?"":$.kcG().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.aa(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f9T(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bB_)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bp("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lDn,D.iSx,new E.bp("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bp("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cu(!1,C.M,m,C.jT,m,m,D.l1j,m,m,m,$.rl().a?m:this.gd1r(),m,m),m,m),D.kmB,D.kmC,D.kuk],i))}}
B.aNV.prototype={
N(){return new B.bSW()}}
B.bSW.prototype={
D(d){return H.hK(A.a([D.lD2,new E.bp("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.faV(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bKk,D.cw2,D.bSC],x.p))}}
B.aOx.prototype={
N(){var w=$.a2()
return new B.cb9(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cb9.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iyJ())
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
r.push(A.aa(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.ub,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kcG().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dcf)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kz5,new E.bp("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bp("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iyK(l),140,k),new G.cK("Idade",u,k,new B.iyL(l),90,k),new K.dM(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eb5,D.bGz,Q.boU,D.kaJ],s))}}
B.aOp.prototype={
N(){var w=x.t
return new B.c8i(new A.Z(C.N,$.a2()),A.a([],w),A.a([],w))}}
B.c8i.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7Q(d){return this.cBt(d)},
cBt(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7Q=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i7T(r))
w=1
break}r.k(new B.i7U(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").ar(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiD("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bI(0,"transaction_date",!1).cQ(12),$async$a7Q)
case 7:o=f
k=q.H("accounts").ar(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.al(k.ak("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cQ(6),$async$a7Q)
case 8:n=f
if(r.c!=null)r.k(new B.i7V(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.am(h)
I.aow("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i7W(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7Q,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mn(new A.N(P.Ej,new B.i7Y(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bW,j,j,j,j,j,j,k.z?D.j3c:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i7Z(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bi],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHL,j,j,j,j,j,new B.i8_(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bp("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JD,j,j,j,j,j,new B.i80(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bp("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aW(A.d(n==null?"":n))
n=m==null?"":$.kcG().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i81(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bp("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ar3)
return H.hK(i)}}
B.aOk.prototype={
N(){return new B.c2a(new A.Z(C.N,$.a2()))}}
B.c2a.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dr(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bp("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cu(!1,C.M,u,C.acO,u,u,C.bz9,u,u,u,new B.hKF(d),u,u),u,u),new E.bp("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a6(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.ae_,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jZ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.as(u,!1,u,u,u,u,u,u,u,u,C.i9,u,u,u,u,new B.hKG(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bp("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iU($.bx(),new B.hKH(),u,u,x.B),u,u)],w))}}
B.aJc.prototype={
N(){return new B.bOc()}}
B.bOc.prototype={
gV1(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Tr(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dl().a&&!$.HP().a}}return v},
a4R(d,e,f,g){return this.df0(d,e,f,g)},
df0(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4R=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gV1()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.erb(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kZd(),x._).$3(d,f,g),$async$a4R)
case 7:p=$.kdh()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktR)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.erc(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4R,v)},
UN(d){return this.ctm(d)},
ctm(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UN=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gV1()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.er7(t,d,r),s,null,!0,!0,x.P),$async$UN)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4R(r.a,q,p,!1),$async$UN)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UN,v)},
a4Q(d,e){return this.d_O(0,e)},
d_O(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4Q=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gV1()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.era(e),s,null,!0,!0,x.y),$async$a4Q)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4R(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4Q)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4Q,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.kdh(),x.b)
return A.o7(new A.CX(A.a([$.rl(),$.bx(),$.Dl(),$.HP()],x.U)),new B.erk(this,w),null)}}
B.al2.prototype={
N(){return new B.bOb(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bOb.prototype={
gaM8(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaYh(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaM9(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gant(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaM8(),t.gaYh(),t.gaM9(),t.gant()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iU($.bx(),new B.er6(this),null,null,x.B)}}
B.bl5.prototype={
a59(d,e,f,g){return this.cSQ(0,e,f,g)},
cSQ(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a59=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.eg(),x.C).uQ(g),$async$a59)
case 7:q=a1
p=q.geJ()
if(e.e==null){w=1
break}n=!0
if(p!=null)if(p.b===i){l=f.n(0,l,k)
l=l==null?null:l.a
if(l===i){l=f.n(0,j,o)
l=l==null?null:l.a
l=l!==r}else l=n}else l=n
else l=n
if(l){l=A.ab("Carteira ou conta alterada.")
throw A.K(l)}w=8
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a59)
case 8:l=$.kdl()
if(f.e==null)A.W(A.ab(y.b))
f.gag().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.ksE)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a59,v)},
aj(d,e){var w=null,v=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.ctV(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bp("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.kdl(),x.b),new B.ctW(this,d,e),new B.ctX(),new B.ctY(),!1,!0,!1,x.P,x.l),v,w)}}
B.blO.prototype={
aj(d,e){return new E.bp("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cy2(),new B.cy3(),new B.cy4(),!1,!0,!1,x.P,x.l),null,null)}}
B.b5l.prototype={
D(d){return A.lR(new B.fZ8(this))}}
B.aM8.prototype={
N(){var w=$.a2()
return new B.bSX(new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w))}}
B.bSX.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cgx(r.a.a),p=t.e,o=B.cij(p.a.a,1e4,0),n=t.f,m=B.cgx(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kMn(o,q,m):s,i=k?B.kMn(o,q,m*2):s,h=new B.faY()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b5l(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.faX(t),s)],u)
if(j==null||i==null)v.push(D.j4L)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PP&&i.a===D.PP){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cO(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.loX)
return new E.bp("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aWi.prototype={
N(){var w=$.a2()
return new B.c7h(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7h.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cgx(m.a.a),k=q.e,j=B.cgx(k.a.a),i=q.x,h=B.cgx(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.cij(a0.a.a,1e4,-9900),a2=q.w,a3=B.cij(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lIw(a1,a3,l,j,h,d)}catch(w){if(A.am(w) instanceof A.rp)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i1g()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b5l(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i1f(q),p),C.bi],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kVE)
else{m=a4.a
k=$.bx()
m=A.b("Capital futuro nominal: "+(k.a?o:A.cO(p,n,"\u20ac").m(m)),p,p,p,p,p,p,p,p,p)
g=a4.b
g=A.b("Em poder de compra de hoje: "+(k.a?o:A.cO(p,n,"\u20ac").m(g)),p,p,p,p,p,C.aD,p,p,p)
f=a4.c
m=A.a([m,g,A.b("Capital e contribui\xe7\xf5es entregues: "+(k.a?o:A.cO(p,n,"\u20ac").m(f)),p,p,p,p,p,p,p,p,p)],r)
g=h
g.toString
if(g>0){g=a4.d
m.push(A.b("Despesa mensal equivalente na reforma: "+(k.a?o:A.cO(p,n,"\u20ac").m(g)),p,p,p,p,p,p,p,p,p))}C.b.B(i,m)}i.push(C.q)
i.push(D.kLY)
return new E.bp("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQk.prototype={
N(){return new B.bXQ()}}
B.bXQ.prototype={
gX0(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Tr(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dl().a&&!$.HP().a}}return v},
a9d(d,e,f,g){return this.d2g(d,e,f,g)},
d2g(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9d=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gX0()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fXY(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.l_h(),x._).$3(d,f,g),$async$a9d)
case 7:p=$.kdZ()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktU)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fXZ(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9d,v)},
X1(d){return this.ctw(d)},
ctw(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$X1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gX0()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.fXU(t,d,r),s,null,!0,!0,x.P),$async$X1)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9d(r.a,q,p,!1),$async$X1)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X1,v)},
a9c(d,e){return this.d_R(0,e)},
d_R(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9c=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gX0()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.fXX(e),s,null,!0,!0,x.y),$async$a9c)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9d(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9c)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9c,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Ft(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o7(new A.CX(A.a([$.bx(),$.rl(),$.Dl(),$.HP()],x.U)),new B.fYe(this,v,w),null)}}
B.ama.prototype={
N(){return new B.bXR(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bXR.prototype={
gaSK(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSI(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSH(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaWi(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSJ(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSK(),t.gaSI(),t.gaSH(),t.gaWi()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJW(d){var w=C.c.C(d),v=A.aW(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iU($.bx(),new B.fYn(this),null,null,x.B)}}
B.bL4.prototype={
aj(d,e){return new E.bp("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.ecs(),new B.ect(e),new B.ecu(),!1,!0,!1,x.P,x.l),null,null)}}
B.bzO.prototype={
aj(d,e){var w=null,v=e.p($.keh(),x.b),u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.dpW(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bp("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.dpX(),new B.dpY(e),new B.dpZ(),!1,!0,!1,x.P,x.l),u,w)}}
B.aWA.prototype={
N(){return new B.c7T()}}
B.c7T.prototype={
acZ(d,e){return this.d2j(d,e)},
d2j(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acZ=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdj()||$.rl().a||$.Dl().a||$.HP().a){w=1
break}q.k(new B.i5O(q))
t=4
w=7
return A.e(n.n(0,$.l_W(),x.o).$3(m.a,d,e),$async$acZ)
case 7:p=$.keI()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksp)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i5P(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acZ,v)},
D(d){var w=this.gv()
return new E.bp("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.keI(),x.b),new B.i5V(this,w.p($.aQ(),x.D)),new B.i5W(this),new B.i5X(),!1,!0,!1,x.P,x.l),null,null)}}
B.aWB.prototype={
N(){var w=$.a2()
return new B.c7U(new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7U.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kuw(),x.k),o=s.w,n=A.YW(o.a.a),m=s.x,l=A.YW(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kPK(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i60(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i61(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i62(s,d,p))],w),C.X,C.O,12,12)],w)
if(v!=null){o=v.a
if(o===0)o="Meta j\xe1 atingida."
else if(v.e)o="A data j\xe1 passou: escolha uma nova data."
else{m=$.bx()
o=m.a?q:$.dE().m(E.a7(o/100))
k=v.c
k=m.a?q:$.dE().m(E.a7(k/100))
u=v.b
t=v.d
m=m.a?q:$.dE().m(E.a7(t/100))
m="Faltam "+o+". "+k+" por m\xeas em "+u+" contribui\xe7\xf5es dispon\xedveis; \xfaltima contribui\xe7\xe3o "+m+"."
o=m}w.push(new A.D(C.m_,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cv(C.mZ,D.lxD,new B.i63(d),r))
return new E.bp("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXM.prototype={
N(){return new B.c9B(new A.Z(C.N,$.a2()))}}
B.c9B.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oX(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A9
a4=J.ay(a4,new B.ife(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.iff(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YW(d.w.a.a):A.o2(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.ifj(A.cO(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kuw(),n)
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
J.bn(u,s,B.lyb(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.czD],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.eiY,l,!0,!0,k,new A.cw("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.ifg(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kPn)
if(!q)a4.push(D.leR)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c9(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.aw,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.ifh(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SQ,d.y,!0,!0,D.hUn,a0,new B.ifi(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.cw("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bp("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYr.prototype={
N(){return new B.bcF()}}
B.bcF.prototype={
Z5(d,e){return this.df1(d,e)},
df1(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Z5=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.izn(q))
t=4
w=7
return A.e(n.n(0,$.l0b(),x.j).$3(m.a,d,e),$async$Z5)
case 7:p=$.keN()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ktA)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.izo(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Z5,v)},
Z4(d){return this.cdG(0)},
cdG(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Z4=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m={}
l=u.gv()
k=$.aQ()
j=x.D
i=l.n(0,k,j)
h=i==null?null:i.a
i=$.a2()
t=new A.Z(C.N,i)
s=u.w
if(s==null)s=A.u(new A.A(Date.now(),0,!1))
r=new A.Z(new A.ai(""+s,C.G,C.F),i)
q=new A.Z(C.N,i)
m.a="Sa\xfade"
s=u.c
s.toString
p=x.P
o=A.kxe(null,null,C.e8,!0,null,new B.izm(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a4(s,!1).cl(o,p),$async$Z4)
case 2:n=f
w=3
return A.e(o.at.a,$async$Z4)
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
return A.e(u.Z5(null,n),$async$Z4)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Z4,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.keN(),x.m),s=u.p($.aQ(),x.D)
return new E.bp("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iU($.rl(),new B.izz(w,s),v,v,x.B),A.bm(t,new B.izA(w,d,s),new B.izB(w),new B.izC(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.b_6.prototype={
N(){return new B.be9(new A.Z(C.N,$.a2()))}}
B.be9.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aAx(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAx=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iRT(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iRU(q))
t=4
o=l.n(0,$.l0x(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aAx)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gag().a7(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ktW)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iRV(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iRW(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAx,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iRX(),new B.iRY(),new B.iRZ(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c9(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.aw,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rl().a?v:w.gdeB()
return new E.bp("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bi,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aL,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bp(B,q?)","Q(bW)","al2(B)","q(f,a9T)","ama(B)"])
B.jNV.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jNW.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:267}
B.jNY.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5514}
B.jNX.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jWE.prototype={
$1(d){return d<0||d>1e11},
$S:57}
B.jWF.prototype={
$1(d){return isFinite(d)},
$S:84}
B.fBZ.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.ieA.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:734}
B.f9Q.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.f9S.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.w5(new B.f9R(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rT(r,D.lc2)},
$S:101}
B.f9R.prototype={
$0(){A.a4(this.a,!1).U(this.b)
return null},
$S:0}
B.f9T.prototype={
$0(){return this.a.abd(A.d(J.o(this.b,"id")))},
$S:0}
B.faV.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lvZ
if(k.length===0)return D.kVv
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
if(u==null)u=0}u=p.m(u)}m.push(new H.fV(t,s,r,q+" de "+u+" or\xe7amentados",C.aA,n))}return A.G(m,C.o,n,C.i,C.l,0,C.n)},
$S:35}
B.iyJ.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1462}
B.iyK.prototype={
$0(){return this.a.k(new B.iyI())},
$S:0}
B.iyI.prototype={
$0(){},
$S:0}
B.iyL.prototype={
$0(){return this.a.k(new B.iyH())},
$S:0}
B.iyH.prototype={
$0(){},
$S:0}
B.i7T.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i7U.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i7V.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.i7W.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i7Y.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i7Z.prototype={
$1(d){var w=this.a
w.k(new B.i7X())
w.a7Q(d)},
$S:3}
B.i7X.prototype={
$0(){},
$S:0}
B.i8_.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i80.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i81.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hKF.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hKG.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.L1(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aqc)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hKH.prototype={
$3(d,e,f){var w=null
return A.dS(C.H,w,w,new B.hKE(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:491}
B.hKE.prototype={
$1(d){return R.ciC(d).bU(new B.hKD(d),x.y)},
$S:4}
B.hKD.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:978}
B.j9X.prototype={
$1(d){return this.bS3(d)},
bS3(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Ft(),x.k)
if(d.p($.Tr(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[]],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab_allocation_status",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:99}
B.j9Z.prototype={
$1(d){return new B.j9Y(d.p($.ag(),x.A),d)},
$S:1520}
B.j9Y.prototype={
$3(d,e,f){return this.bS4(d,e,f)},
$C:"$3",
$R:3,
bS4(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aQ(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.K(A.ab("Carteira alterada."))
p=f?"finlab_remove_allocation":"finlab_save_allocation"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.e(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1521}
B.erb.prototype={
$0(){return this.a.w=!0},
$S:0}
B.erc.prototype={
$0(){return this.a.w=!1},
$S:0}
B.er7.prototype={
$1(d){return new B.al2(this.b,this.c.e,this.a.gv().n(0,$.Ft(),x.k),null)},
$S:z+3}
B.era.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.er8(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.er9(d),w,w)],x.p),w,v,w,D.ln0)},
$S:6}
B.er8.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.er9.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.erk.prototype={
$2(d,e){var w=null,v=this.a,u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.erf(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.as(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gV1()?new B.erg(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bp("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.erh(v),new B.eri(),new B.erj(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.erf.prototype={
$0(){var w=this.a.gv(),v=$.kdh()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.erg.prototype={
$0(){return this.a.UN(null)},
$S:0}
B.erj.prototype={
$0(){return C.c5},
$S:73}
B.eri.prototype={
$2(d,e){return D.lmU},
$S:43}
B.erh.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.z8("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lnl)
f.push(D.lwT)
for(w=i.length,v=this.a,u=0;u<i.length;i.length===w||(0,A.t)(i),++u){t=i[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"asset_class")),m,m,m,m,m,C.aD,m,m,m)
q=A.d(s.h(t,"target_pct"))
if($.bx().a)p="\u2022\u2022\u2022\u2022"
else{p=A.d(s.h(t,"current_value"))
o=s.h(t,"value_currency")
p=p+" "+A.d(o==null?"moeda por confirmar":o)}o=s.h(t,"valued_on")
r=A.a([r,A.b("Alvo: "+q+" % \xb7 valor "+p+" \xb7 avalia\xe7\xe3o "+A.d(o==null?"por confirmar":o),m,m,m,m,m,m,m,m,m)],g)
if(J.H(j.h(d,n),!0)&&typeof s.h(t,l)=="number"&&typeof s.h(t,k)=="number"){q=h.m(s.h(t,l))
p=h.m(s.h(t,k))
s=J.H(s.h(t,"alert"),!0)?" \xb7 acima do limite":""
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.an(!1,D.lpW,m,m,!0,m,m,v.gV1()?new B.erd(v,t):m,m,m)
r.push(new A.nb(C.O,C.T,0,0,C.X,A.a([s,A.an(!1,D.l_r,m,m,!0,m,m,v.gV1()?new B.ere(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayF,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:105}
B.erd.prototype={
$0(){return this.a.UN(this.b)},
$S:0}
B.ere.prototype={
$0(){return this.a.a4Q(0,this.b)},
$S:0}
B.er6.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c6(A.iv(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaM8(),D.ed6,w,!1,w,w,w,D.lCq,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er0()),A.bw(!0,w,!1,w,v.gaYh(),D.eht,w,!1,w,w,w,D.lCC,C.aw,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er1()),A.bw(!0,w,!1,w,v.gaM9(),A.c9(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lCk,C.aw,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er2()),A.bw(!0,w,!1,w,v.gant(),D.ehS,w,!1,w,w,w,D.lCi,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er3(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.A)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.er4(d),w,w),A.aY(C.b6,w,new B.er5(v,d),w)],s),w,u,w,t)},
$S:1522}
B.er0.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:21}
B.er1.prototype={
$1(d){return B.cij(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:21}
B.er2.prototype={
$1(d){var w=A.YW(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.er3.prototype={
$1(d){var w=this.a,v=w.gant(),u=A.aW(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:21}
B.er4.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.er5.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().ha())return
w=C.c.C(q.gaM8().a.a)
v=B.cij(q.gaYh().a.a,1e4,0)
v.toString
u=A.YW(q.gaM9().a.a)
u.toString
t=q.a.d
s=C.c.C(q.gant().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a4(this.b,!1).U(q)},
$S:0}
B.jda.prototype={
$1(d){return this.bSf(d)},
bSf(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Ft(),x.k)
if(d.p($.Tr(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab10_fees",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:99}
B.ctV.prototype={
$0(){var w=this.a,v=$.kdl()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ctY.prototype={
$0(){return C.c5},
$S:73}
B.ctX.prototype={
$2(d,e){return D.kTP},
$S:43}
B.ctW.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.cu_()
u=new B.ctZ()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kUM)
s.push(D.lrM)
if(w.length===0)s.push(D.lqP)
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
s.push(new A.D(D.ayF,A.G(A.a([l,k,i,A.an(!1,D.kQZ,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.ctU(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:195}
B.cu_.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xv(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J4("pt_PT",e).m(w)},
$S:5519}
B.ctZ.prototype={
$1(d){var w=A.aW(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:79}
B.ctU.prototype={
$0(){var w=this
return w.a.a59(0,w.b,w.c,A.a9(J.o(w.d,"id")))},
$S:0}
B.cy4.prototype={
$0(){return C.c5},
$S:73}
B.cy3.prototype={
$2(d,e){return D.lkY},
$S:43}
B.cy2.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lFE(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kLk
w=C.b.aH(l,new B.cy1())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.lbQ)
if(w)v.push(D.kSy)
for(m=l.length,u=0;u<l.length;l.length===m||(0,A.t)(l),++u){t=l[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"name")),o,o,o,o,o,o,o,o,o)
if(typeof s.h(t,"apr")=="number"){q=A.d(s.h(t,"apr"))
p=s.h(t,"rate_date")
q="TAN: "+q+"% \xb7 extrato "+A.d(p==null?"sem data":p)}else q="TAN desconhecida \u2014 confirme no extrato"
q=A.b(q,o,o,o,o,o,o,o,o,o)
if($.bx().a)s="\u2022\u2022\u2022\u2022"
else s=A.cO(o,"pt_PT",J.H(s.h(t,n),"EUR")?"\u20ac":A.d(s.h(t,n))).m(s.h(t,"debt"))
v.push(A.aa(!1,C.H,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,r,o,A.b(s,o,o,o,o,o,o,o,o,o),o))}return A.G(v,C.aL,o,C.i,C.l,0,C.n)},
$S:195}
B.cy1.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fZ8.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cw(n,s),k,C.io,k,k,k,1,k,k,l,"\u2022",k,new B.fZ7(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:454}
B.fZ7.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.faY.prototype={
$2(d,e){var w,v,u,t=null,s="\u2022\u2022\u2022\u2022",r="pt_PT"
switch(e.a.a){case 0:w=$.bx()
v=w.a?s:A.cO(t,r,"\u20ac").m(e.c/100)
u=w.a?s:A.cO(t,r,"\u20ac").m(e.d/100)
w=w.a?s:A.cO(t,r,"\u20ac").m(e.e/100)
w=d+": "+e.b+" meses \xb7 juros "+v+" \xb7 total "+u+" \xb7 \xfaltima presta\xe7\xe3o "+w+"."
break
case 1:w=d+": a presta\xe7\xe3o n\xe3o reduz a d\xedvida ap\xf3s os juros mensais."
break
case 2:w=$.bx().a?s:A.cO(t,r,"\u20ac").m(e.f/100)
w=d+": n\xe3o termina em 1200 meses; falta "+w+". Sem previs\xe3o de liquida\xe7\xe3o confirmada."
break
default:w=t}return new A.D(C.by,A.b(w,t,t,t,t,t,t,t,t,t),t)},
$S:z+4}
B.faX.prototype={
$0(){return this.a.k(new B.faW())},
$S:0}
B.faW.prototype={
$0(){},
$S:0}
B.i1g.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5520}
B.i1f.prototype={
$0(){return this.a.k(new B.i1e())},
$S:0}
B.i1e.prototype={
$0(){},
$S:0}
B.jI3.prototype={
$2(d,e){return this.bU9(d,e)},
bU9(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Ft(),x.k)
if(d.p($.Tr(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[],"months",[]],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab_income_calendar",A.R(["p_wallet_id",t.a,"p_month",e],q,p),p),$async$$2)
case 3:o=g
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$2,v)},
$S:620}
B.jI7.prototype={
$1(d){return new B.jI6(d.p($.ag(),x.A),d)},
$S:1520}
B.jI6.prototype={
$3(d,e,f){return this.bUa(d,e,f)},
$C:"$3",
$R:3,
bUa(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aQ(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.K(A.ab("A conta mudou."))
p=f?"finlab_remove_income_event":"finlab_save_income_event"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.e(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1521}
B.fXY.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fXZ.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fXU.prototype={
$1(d){return new B.ama(this.b,this.c.e,this.a.gv().n(0,$.Ft(),x.k),null)},
$S:z+5}
B.fXX.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.fXV(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.fXW(d),w,w)],x.p),w,v,w,D.l_7)},
$S:6}
B.fXV.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.fXW.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.fYe.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.as(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fY5(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.as(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gX0()?new B.fY6(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.an(!1,D.kRA,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fY7(r,w):s,s,s)
u=A.an(!1,C.arS,s,s,!0,s,s,new B.fY8(r),s,s)
return new E.bp("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.an(!1,D.lmT,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fY9(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.kdZ().$1(t.b),x.b),new B.fYa(r),new B.fYb(),new B.fYc(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fY5.prototype={
$0(){var w=this.a.gv(),v=$.kdZ().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.fY6.prototype={
$0(){return this.a.X1(null)},
$S:0}
B.fY7.prototype={
$0(){var w=this.a
return w.k(new B.fY4(w,this.b))},
$S:0}
B.fY4.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fY8.prototype={
$0(){var w=this.a
return w.k(new B.fY3(w))},
$S:0}
B.fY3.prototype={
$0(){return this.a.w=null},
$S:0}
B.fY9.prototype={
$0(){var w=this.a
return w.k(new B.fY2(w,this.b))},
$S:0}
B.fY2.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fYc.prototype={
$0(){return C.c5},
$S:73}
B.fYb.prototype={
$2(d,e){return D.kT1},
$S:43}
B.fYa.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fYd(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kW8)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qO,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fY_(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.an(!1,D.lnA,i,i,!0,i,i,t.gX0()?new B.fY0(t,n):i,i,i)
q.push(new A.D(C.mR,A.G(A.a([l,k,m,new A.nb(C.O,C.T,0,0,C.X,A.a([j,A.an(!1,D.kJZ,i,i,!0,i,i,t.gX0()?new B.fY1(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lsA)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:105}
B.fYd.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xv(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J4("pt_PT",e).m(v)},
$S:5521}
B.fY_.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fY0.prototype={
$0(){return this.a.X1(this.b)},
$S:0}
B.fY1.prototype={
$0(){return this.a.a9c(0,this.b)},
$S:0}
B.fYn.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSK(),D.eku,n,!1,n,n,n,D.lCo,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYg())
v=A.bw(!0,n,!1,n,m.gaSI(),D.ebF,n,!1,n,n,n,D.lCp,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYh(m))
u=A.bw(!0,n,!1,n,m.gaSH(),A.c9(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lCn,C.aw,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYi())
t=m.gaSJ()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c6(A.iv(n,A.G(A.a([l,w,v,u,A.bX(D.ejQ,t,!0,!0,s,n,new B.fYj(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaWi(),D.ebk,n,!1,n,n,n,D.lCs,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYk(m)),D.llc],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.A)
return A.bc(A.a([A.an(!1,C.a1,n,n,!0,n,n,new B.fYl(d),n,n),A.aY(C.b6,n,new B.fYm(m,d),n)],r),n,s,n,k)},
$S:1522}
B.fYg.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:21}
B.fYh.prototype={
$1(d){var w=d==null?"":d
return this.a.bJW(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:21}
B.fYi.prototype={
$1(d){var w=A.YW(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.fYj.prototype={
$1(d){var w=this.a
return w.k(new B.fYf(w,d))},
$S:5}
B.fYf.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSJ():v},
$S:0}
B.fYk.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJW(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:21}
B.fYl.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.fYm.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().ha())return
w=C.c.C(p.gaSK().a.a)
v=C.c.C(p.gaSI().a.a)
u=A.YW(p.gaSH().a.a)
u.toString
t=p.gaSJ()
s=p.a.d
r=C.c.C(p.gaWi().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a4(this.b,!1).U(p)},
$S:0}
B.ecu.prototype={
$0(){return C.c5},
$S:73}
B.ect.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lb6,A.an(!1,C.jH,w,w,!0,w,w,new B.ecr(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:412}
B.ecr.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ecs.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aW(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lni)
if(n)w=C.Db
else w=m?C.cq:C.ll
if(n)v=C.ag
else v=m?C.aJ:C.aA
v=A.aK(w,v,p,p)
if(n)w="Verifica\xe7\xe3o completa"
else w=m?"H\xe1 diferen\xe7as para rever":"Verifica\xe7\xe3o incompleta"
l.push(A.aa(!1,C.H,p,p,!0,p,p,p,!0,p,p,v,p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(w,p,p,p,p,p,p,p,p,p),p,p,p))
l.push(A.b(k==null?"Verifica\xe7\xe3o di\xe1ria: pendente":"\xdaltima execu\xe7\xe3o di\xe1ria: "+A.aN("dd/MM/yyyy HH:mm",p).m(k.bT()),p,p,p,p,p,p,p,p,p))
for(o=E.bO(o.h(d,"items")),w=o.length,u=0;u<o.length;o.length===w||(0,A.t)(o),++u){t=o[u]
v=J.x(t)
if(J.H(v.h(t,"bad"),!0))s=C.cq
else s=J.H(v.h(t,"unknown"),!0)?C.ll:C.cN
if(J.H(v.h(t,"bad"),!0))r=C.aJ
else r=J.H(v.h(t,"unknown"),!0)?C.aA:C.ag
l.push(A.aa(!1,C.H,!0,p,!0,p,p,p,!0,p,p,A.aK(s,r,p,p),p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(A.d(v.h(t,"name")),p,p,p,p,p,p,p,p,p),p,A.b(A.d(v.h(t,"count")),p,p,p,p,p,p,p,p,p),p))}return A.G(l,C.aL,p,C.i,C.l,0,C.n)},
$S:105}
B.jNs.prototype={
$1(d){return this.bUY(d)},
bUY(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Ft(),x.k)
if(d.p($.Tr(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fJ(),x.g)
if(t==null||s==null){u=A.R(["has_history",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.e(r.bp("finlab10_nospend",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
case 3:o=f
n=r.gaw().e.a
n=n==null?null:n.r
n=n==null?null:n.a
if(n!==s.a)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(o),q,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:99}
B.dpW.prototype={
$0(){var w=this.a,v=$.keh()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpZ.prototype={
$0(){return C.c5},
$S:73}
B.dpY.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kLq,A.an(!1,C.jH,w,w,!0,w,w,new B.dpV(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:412}
B.dpV.prototype={
$0(){var w=this.a,v=$.keh()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpX.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.ljl)
v.push(A.bd(C.T,A.a([new F.oB("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oB("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oB("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.a9(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:195}
B.jYB.prototype={
$1(d){return this.bVM(d)},
bVM(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=d.p($.aQ(),x.D)
o=$.fJ()
n=x.g
d.p(o,n)
if(p==null){u=A.R(["started",!1],x.N,x.z)
w=1
break}t=d.p($.ag(),x.A)
o=d.n(0,o,n)
s=o==null?null:o.a
o=x.N
n=x.z
w=3
return A.e(t.bp("finlab_52w_status",A.R(["p_wallet_id",p.a],o,n),n),$async$$1)
case 3:r=f
q=t.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!=s)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(r),o,n)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:99}
B.jYD.prototype={
$1(d){return new B.jYC(d.p($.ag(),x.A),d)},
$S:5522}
B.jYC.prototype={
$3(d,e,f){return this.bVN(d,e,f)},
$C:"$3",
$R:3,
bVN(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:p=u.a
o=p.gaw().e.a
o=o==null?null:o.r
t=o==null?null:o.a
if(t!=null){o=u.b.n(0,$.aQ(),x.D)
o=(o==null?null:o.a)!==d}else o=!0
if(o)throw A.K(A.ab("A conta ou carteira mudou."))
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
if((p==null?null:p.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5523}
B.i5O.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i5P.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i5X.prototype={
$0(){return C.c5},
$S:73}
B.i5W.prototype={
$2(d,e){var w=null
return A.G(A.a([D.luc,A.an(!1,C.jH,w,w,!0,w,w,new B.i5S(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:412}
B.i5S.prototype={
$0(){var w=this.a.gv(),v=$.keI()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.i5V.prototype={
$1(d){return A.o7(new A.CX(A.a([$.rl(),$.Dl(),$.HP()],x.U)),new B.i5T(this.a,this.b,d),null)},
$S:5524}
B.i5T.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdj())===!0&&!$.rl().a&&!$.Dl().a&&!$.HP().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.ldS,k,g?new B.i5Q(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i5U(A.cO(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kXC)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i5R(r,q):k
v.push(A.jV(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:170}
B.i5Q.prototype={
$0(){return this.a.acZ(null,null)},
$S:0}
B.i5U.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:594}
B.i5R.prototype={
$1(d){return this.a.acZ(this.b,d)},
$S:4}
B.i60.prototype={
$1(d){return this.a.k(new B.i6_())},
$S:3}
B.i6_.prototype={
$0(){},
$S:0}
B.i61.prototype={
$1(d){return this.a.k(new B.i5Z())},
$S:3}
B.i5Z.prototype={
$0(){},
$S:0}
B.i62.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jYy(u.c,6)
t=u.c
w=2
return A.e(A.ek(u.b,A.fn(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.bb,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i5Y(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i5Y.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i63.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.ife.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:122}
B.iff.prototype={
$1(d){return d.a===this.a.x},
$S:122}
B.ifj.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.ifg.prototype={
$1(d){var w=this.a
return w.k(new B.ifd(w,d))},
$S:5}
B.ifd.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ifh.prototype={
$1(d){return this.a.k(new B.ifc())},
$S:3}
B.ifc.prototype={
$0(){},
$S:0}
B.ifi.prototype={
$1(d){var w=this.a
return w.k(new B.ifb(w,d))},
$S:5}
B.ifb.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k6R.prototype={
$1(d){return this.bW3(d)},
bW3(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d.p($.aQ(),x.D)
q=d.p($.fJ(),x.g)
p=d.p($.ag(),x.A)
if(r==null||q==null){u=A.a([],x.t)
w=1
break}t=p.H("finlab_tax_docs").aZ(0).O("wallet_id",r.a)
w=3
return A.e(A.b5(t.al(t.ak("deleted_at","is.null")),t.$ti.c).bI(0,"year",!1).bI(0,"created_at",!1),$async$$1)
case 3:s=f
t=p.gaw().e.a
t=t==null?null:t.r
t=t==null?null:t.a
if(t!==q.a)throw A.K(A.ab("A conta mudou."))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:38}
B.k6T.prototype={
$1(d){return new B.k6S(d.p($.ag(),x.A),d)},
$S:5525}
B.k6S.prototype={
$3(d,e,f){return this.bW4(d,e,f)},
$C:"$3",
$R:3,
bW4(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=u.a
q=r.gaw().e.a
q=q==null?null:q.r
t=q==null?null:q.a
if(t!=null){q=u.b.n(0,$.aQ(),x.D)
q=(q==null?null:q.a)!==d}else q=!0
if(q)throw A.K(A.ab("Sem carteira ativa."))
w=e==null?2:4
break
case 2:q=r.H("finlab_tax_docs")
s=A.dA(f,x.N,x.z)
s.i(0,"wallet_id",d)
w=5
return A.e(q.aT(0,s),$async$$3)
case 5:w=3
break
case 4:p=J
w=6
return A.e(r.H("finlab_tax_docs").aB(0,f).O("wallet_id",d).O("id",e).ar(0,"id"),$async$$3)
case 6:if(p.aJ(h)!==1)throw A.K(A.ab("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5526}
B.izn.prototype={
$0(){return this.a.x=!0},
$S:0}
B.izo.prototype={
$0(){return this.a.x=!1},
$S:0}
B.izm.prototype={
$1(d){var w=this
return new A.eJ(new B.izl(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.izl.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.efk,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izf()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c6(A.iv(q,A.G(A.a([n,A.bX(C.SL,l,!0,!1,k,q,new B.izg(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.K2,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izh()),A.bw(!0,q,!1,q,v,D.edp,q,!1,q,q,q,q,C.aw,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izi())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.A)
return A.bc(A.a([A.an(!1,C.a1,q,q,!0,q,q,new B.izj(d),q,q),A.aY(C.b6,q,new B.izk(m,p,d,o,w,v),q)],s),q,k,q,D.lkX)},
$S:31}
B.izf.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:21}
B.izg.prototype={
$1(d){return this.b.$1(new B.ize(this.a,d))},
$S:5}
B.ize.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.izh.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:21}
B.izi.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:21}
B.izj.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.izk.prototype={
$0(){var w,v,u,t,s=this
if(!s.b.gaW().ha())return
w=C.c.C(s.d.a.a)
v=A.b1(s.e.a.a,null,null)
u=s.a.a
t=C.c.C(s.f.a.a)
if(t.length===0)t=null
else t=A.V(t,",",".")
t=A.R(["title",w,"year",v,"category",u,"amount",t,"done",!1],x.N,x.X)
A.a4(s.c,!1).U(t)},
$S:0}
B.izz.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdj())!==!0}if(v)v=w
else{v=this.a
v=v.gd9c(v)}return A.mA(!1,C.M,w,C.az,w,w,D.lig,w,w,w,v,w,w)},
$S:5527}
B.izC.prototype={
$0(){return C.c5},
$S:73}
B.izB.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kOI,A.an(!1,C.jH,w,w,!0,w,w,new B.izt(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:412}
B.izt.prototype={
$0(){var w=this.a.gv(),v=$.keN()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.izA.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.cd(d,new B.izu(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a3(e,new B.izv())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.izw(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.czj],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iF(C.a4t,!1,!1,g,new B.izx(f),i,w,h)],u)
if(v.length===0)h.push(D.kQW)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dY,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iU($.rl(),new B.izy(f,t,o,q),i,i,p),C.bf],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:140}
B.izu.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:649}
B.izv.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.izw.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.izx.prototype={
$1(d){var w=this.a
return w.k(new B.izs(w,d))},
$S:33}
B.izs.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.izy.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdj())!==!0}o=o?q:new B.izp(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.H(v.h(w,"done"),!0)?C.aEE:C.aEF,q,q,q)
o=A.cv(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cv(C.oX,D.kND,u?q:new B.izq(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdj())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.as(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.izr(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d4,C.O,0,8)},
$S:5528}
B.izp.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Z5(A.d(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.izq.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdj()
return A.bhR(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.izr.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.chT(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.Z5(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k9X.prototype={
$1(d){return new B.k9W(d)},
$S:5529}
B.k9W.prototype={
$2(d,e){return this.bWn(d,e)},
bWn(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:445}
B.iRT.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iRU.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iRV.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iRW.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iRZ.prototype={
$0(){return C.c5},
$S:73}
B.iRY.prototype={
$2(d,e){return D.lpn},
$S:43}
B.iRX.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kU_
w=A.a3(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iS_(A.cO(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kWW],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:195}
B.iS_.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2q.prototype,"gd1r","acN",0)
v(B.bcF.prototype,"gd9c","Z4",0)
w(B.be9.prototype,"gdeB","aAx",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mN,[B.jNV,B.jNW,B.jNY,B.jWE,B.jWF,B.ieA,B.f9S,B.faV,B.i7Y,B.i7Z,B.hKH,B.hKE,B.hKD,B.j9X,B.j9Z,B.j9Y,B.er7,B.era,B.erh,B.er6,B.er0,B.er1,B.er2,B.er3,B.jda,B.ctW,B.ctZ,B.cy2,B.cy1,B.fZ7,B.jI7,B.jI6,B.fXU,B.fXX,B.fYa,B.fY_,B.fYn,B.fYg,B.fYh,B.fYi,B.fYj,B.fYk,B.ecs,B.jNs,B.dpX,B.jYB,B.jYD,B.jYC,B.i5V,B.i5U,B.i5R,B.i60,B.i61,B.ife,B.iff,B.ifj,B.ifg,B.ifh,B.ifi,B.k6R,B.k6T,B.k6S,B.izm,B.izf,B.izg,B.izh,B.izi,B.izz,B.izA,B.izu,B.izw,B.izx,B.izy,B.k9X,B.iRX,B.iS_])
w(A.qQ,[B.jNX,B.iyJ,B.erk,B.eri,B.ctX,B.cu_,B.cy3,B.fZ8,B.faY,B.i1g,B.jI3,B.fYe,B.fYb,B.fYd,B.ect,B.dpY,B.i5W,B.i5T,B.izl,B.izB,B.izv,B.k9W,B.iRY])
v(B.aM9,A.alW)
w(A.at,[B.a9T,B.dN4])
w(A.U,[B.a0l,B.al2,B.aM8,B.aWi,B.ama])
w(A.ac,[B.bVs,B.bOb,B.bSX,B.c7h,B.bXR])
w(A.p0,[B.fBZ,B.f9Q,B.f9R,B.f9T,B.iyK,B.iyI,B.iyL,B.iyH,B.i7T,B.i7U,B.i7V,B.i7W,B.i7X,B.i8_,B.i80,B.i81,B.hKF,B.hKG,B.erb,B.erc,B.er8,B.er9,B.erf,B.erg,B.erj,B.erd,B.ere,B.er4,B.er5,B.ctV,B.ctY,B.ctU,B.cy4,B.faX,B.faW,B.i1f,B.i1e,B.fXY,B.fXZ,B.fXV,B.fXW,B.fY5,B.fY6,B.fY7,B.fY4,B.fY8,B.fY3,B.fY9,B.fY2,B.fYc,B.fY0,B.fY1,B.fYf,B.fYl,B.fYm,B.ecu,B.ecr,B.dpW,B.dpZ,B.dpV,B.i5O,B.i5P,B.i5X,B.i5S,B.i5Q,B.i6_,B.i5Z,B.i62,B.i5Y,B.i63,B.ifd,B.ifc,B.ifb,B.izn,B.izo,B.ize,B.izj,B.izk,B.izC,B.izt,B.izs,B.izp,B.izq,B.izr,B.iRT,B.iRU,B.iRV,B.iRW,B.iRZ])
w(A.av,[B.brC,B.b5l])
v(B.c9w,A.a_G)
w(A.tX,[B.aNT,B.aNV,B.aOx,B.aOp,B.aOk,B.aJc,B.aQk,B.aWA,B.aWB,B.aXM,B.aYr,B.b_6])
w(A.uH,[B.b2q,B.bSW,B.cb9,B.c8i,B.c2a,B.bOc,B.bXQ,B.c7T,B.c7U,B.c9B,B.bcF,B.be9])
w(A.BH,[B.bl5,B.blO,B.bL4,B.bzO])})()
A.pq(b.typeUniverse,JSON.parse('{"a0l":{"U":[],"q":[],"w":[]},"bVs":{"ac":["a0l"]},"aNT":{"U":[],"q":[],"w":[]},"aNV":{"U":[],"q":[],"w":[]},"aOx":{"U":[],"q":[],"w":[]},"aOp":{"U":[],"q":[],"w":[]},"aOk":{"U":[],"q":[],"w":[]},"brC":{"av":[],"q":[],"w":[]},"c9w":{"cI":[]},"b2q":{"ac":["aNT"]},"bSW":{"ac":["aNV"]},"cb9":{"ac":["aOx"]},"c8i":{"ac":["aOp"]},"c2a":{"ac":["aOk"]},"aJc":{"U":[],"q":[],"w":[]},"al2":{"U":[],"q":[],"w":[]},"bOc":{"ac":["aJc"]},"bOb":{"ac":["al2"]},"bl5":{"U":[],"q":[],"w":[]},"blO":{"U":[],"q":[],"w":[]},"aM8":{"U":[],"q":[],"w":[]},"aWi":{"U":[],"q":[],"w":[]},"b5l":{"av":[],"q":[],"w":[]},"bSX":{"ac":["aM8"]},"c7h":{"ac":["aWi"]},"aQk":{"U":[],"q":[],"w":[]},"ama":{"U":[],"q":[],"w":[]},"bXQ":{"ac":["aQk"]},"bXR":{"ac":["ama"]},"bL4":{"U":[],"q":[],"w":[]},"bzO":{"U":[],"q":[],"w":[]},"aWA":{"U":[],"q":[],"w":[]},"c7T":{"ac":["aWA"]},"aWB":{"U":[],"q":[],"w":[]},"aXM":{"U":[],"q":[],"w":[]},"c7U":{"ac":["aWB"]},"c9B":{"ac":["aXM"]},"aYr":{"U":[],"q":[],"w":[]},"bcF":{"ac":["aYr"]},"b_6":{"U":[],"q":[],"w":[]},"be9":{"ac":["b_6"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,J<f,@>,Q)"),j:w("O<~>(f,f?,J<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<J<f,@>>"),v:w("P<mR>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cI?>"),w:w("d7<atX>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pk"),C:w("bJj"),O:w("cw<f>"),B:w("iU<Q>"),V:w("N<bW>"),l:w("q"),q:w("yt"),y:w("Q"),z:w("@"),S:w("r"),X:w("at?"),g:w("yj?"),D:w("hZ?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bGz=new B.aJc(null)
D.bKk=new B.bl5(null)
D.bSC=new B.blO(null)
D.dhh=new B.aNT(null)
D.dhj=new B.aNV(null)
D.di_=new B.aOx(null)
D.dhS=new B.aOp(null)
D.dhN=new B.aOk(null)
D.hSd=w([D.dhh,D.dhj,D.di_,D.dhS,D.dhN],x.p)
D.kw2=new A.mG(null,D.hSd,null,null)
D.dbV=new I.Ga(D.kw2,null)
D.cTl=new A.cH(1,C.au,D.dbV,null)
D.h33=w([M.CC,D.cTl],x.p)
D.c1R=new A.fZ(C.A,C.i,C.l,C.o,null,C.n,null,0,D.h33,null)
D.cw2=new B.aM8(null)
D.PP=new B.aM9(0,"paid")
D.cw5=new B.aM9(1,"doesNotAmortize")
D.cw6=new B.aM9(2,"horizonExceeded")
D.czj=new A.aT(null,C.a4t,C.U,null,x.c)
D.kXp=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.czD=new A.aT(null,D.kXp,C.U,null,x.r)
D.ayF=new A.bo(0,10,0,10)
D.dcf=new K.dM("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eb5=new B.aQk(null)
D.ebk=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ebF=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ed6=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.edp=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efk=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eht=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehS=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiY=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejQ=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eku=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jMq=new A.p(C.nT,"Contas e d\xedvidas")
D.jpu=new A.p(C.dz,"Impostos e patrim\xf3nio")
D.jn2=new A.p(C.oQ,"Procurar")
D.jho=new A.p(C.hS,"Prefer\xeancias")
D.heL=w([S.anC,D.jMq,D.jpu,D.jn2,D.jho],A.aB("P<+(ah,f)>"))
D.lgz=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cy2=new A.aT("weekly",D.lgz,C.U,null,x.r)
D.cxT=new A.aT("monthly",C.a4e,C.U,null,x.r)
D.cyq=new A.aT("yearly",C.byo,C.U,null,x.r)
D.hUn=w([D.cy2,D.cxT,D.cyq],x.I)
D.iSx=new B.bzO(null)
D.j3c=new A.D(C.bL,C.hI,null)
D.l4m=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j4L=new A.D(C.m_,D.l4m,null)
D.kaJ=new B.aWi(null)
D.kmB=new B.aWA(null)
D.kmC=new B.aWB(null)
D.ldA=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksp=new A.d4(D.ldA,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lod=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksE=new A.d4(D.lod,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lew=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ktg=new A.d4(D.lew,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l31=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ktr=new A.d4(D.l31,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l5U=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ktA=new A.d4(D.l5U,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.le0=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ktR=new A.d4(D.le0,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lgb=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ktU=new A.d4(D.lgb,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kO7=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktW=new A.d4(D.kO7,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kUb=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ku4=new A.d4(D.kUb,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kuk=new B.aXM(null)
D.kz5=new B.aYr(null)
D.kJZ=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kLk=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kLq=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kLY=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kND=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kOI=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kPn=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kQW=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kQZ=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kRA=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kSy=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kT1=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kTP=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kU_=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kUM=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kVv=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kVE=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kW8=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kWW=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kXC=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.l_7=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.l_r=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l1j=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.lb6=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lbQ=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lc2=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.ldS=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.leR=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lig=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.ljl=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lkX=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lkY=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.llc=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lmT=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lmU=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ln0=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lni=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lnl=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lnA=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.loX=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lpn=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lpW=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lqP=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lrM=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lsA=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.luc=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lvZ=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lwT=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lxD=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lxJ=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lCi=new A.cw("allocation-date",x.O)
D.lCk=new A.cw("allocation-value",x.O)
D.lCn=new A.cw("income-amount",x.O)
D.lCp=new A.cw("income-date",x.O)
D.lCo=new A.cw("income-name",x.O)
D.lCq=new A.cw("allocation-name",x.O)
D.lCs=new A.cw("income-received",x.O)
D.lCC=new A.cw("allocation-target",x.O)
D.lD2=new B.bL4(null)
D.lDn=new B.b_6(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lXX","kcG",()=>A.aN("dd/MM/yyyy",null))
w($,"m3B","kdh",()=>C.a2.$1$1(new B.j9X(),x.P))
w($,"m3C","kZd",()=>A.dr(new B.j9Z(),x._))
w($,"m4e","kdl",()=>C.a2.$1$1(new B.jda(),x.P))
w($,"m8T","kdZ",()=>C.a2.dQ(0,new B.jI3(),x.P,x.N))
w($,"m8V","l_h",()=>A.dr(new B.jI7(),x._))
w($,"maS","keh",()=>C.a2.$1$1(new B.jNs(),x.P))
w($,"mcS","keI",()=>C.a2.$1$1(new B.jYB(),x.P))
w($,"mcT","l_W",()=>A.dr(new B.jYD(),x.o))
w($,"mcU","kuw",()=>$.Ft())
w($,"mdJ","keN",()=>C.a2.$1$1(new B.k6R(),x.E))
w($,"mdK","l0b",()=>A.dr(new B.k6T(),x.j))
w($,"mf9","l0x",()=>A.dr(new B.k9X(),x.u))})()};
(a=>{a["S1fHAzdK6b/5UKEpDjxKfVvr4vQ="]=a.current})($__dart_deferred_initializers__);