((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lFO(d){var w=A.T(d),v=w.j("cA<1,J<f,@>>"),u=A.E(new A.cA(new A.N(d,new B.jO1(),w.j("N<1>")),new B.jO2(),v),v.j("F.E"))
C.b.a3(u,new B.jO3(new B.jO4()))
return u},
jO1:function jO1(){},
jO2:function jO2(){},
jO4:function jO4(){},
jO3:function jO3(d){this.a=d},
cik(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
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
kMu(d,e,f){var w,v,u,t,s,r,q,p=!0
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
if(f<=r)return new B.a9U(D.cw5,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9U(D.PP,t,v,u,q,0);++t}p=w===0
s=p?D.PP:D.cw6
return new B.a9U(s,p?0:1200,v,u,0,w)},
lIG(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jWL())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.ej(A.a([v,q,p,r],x.n),new B.jWM())||v>1e15||q>1e15||p>1e15)throw A.K(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dN5(v,q,(f+g*i*12)/100,p)},
aMa:function aMa(d,e){this.a=d
this.b=e},
a9U:function a9U(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dN5:function dN5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jWL:function jWL(){},
jWM:function jWM(){},
l75(d){return new B.a0m(d,null)},
a0m:function a0m(d,e){this.c=d
this.a=e},
bVu:function bVu(){this.c=this.a=null},
fC_:function fC_(d){this.a=d},
brE:function brE(d,e){this.c=d
this.a=e},
c9y:function c9y(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ieE:function ieE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNU:function aNU(d){this.a=d},
b2r:function b2r(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f9R:function f9R(d,e){this.a=d
this.b=e},
f9T:function f9T(d){this.a=d},
f9S:function f9S(d,e){this.a=d
this.b=e},
f9U:function f9U(d,e){this.a=d
this.b=e},
aNW:function aNW(d){this.a=d},
bSY:function bSY(){this.d=$
this.c=this.a=null},
faW:function faW(d){this.a=d},
aOy:function aOy(d){this.a=d},
cbb:function cbb(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iyN:function iyN(){},
iyO:function iyO(d){this.a=d},
iyM:function iyM(){},
iyP:function iyP(d){this.a=d},
iyL:function iyL(){},
aOq:function aOq(d){this.a=d},
c8k:function c8k(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i7X:function i7X(d){this.a=d},
i7Y:function i7Y(d){this.a=d},
i7Z:function i7Z(d,e,f){this.a=d
this.b=e
this.c=f},
i8_:function i8_(d){this.a=d},
i81:function i81(d){this.a=d},
i82:function i82(d){this.a=d},
i80:function i80(){},
i83:function i83(d,e){this.a=d
this.b=e},
i84:function i84(d){this.a=d},
i85:function i85(d){this.a=d},
aOl:function aOl(d){this.a=d},
c2c:function c2c(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hKJ:function hKJ(d){this.a=d},
hKK:function hKK(d,e){this.a=d
this.b=e},
hKL:function hKL(){},
hKI:function hKI(){},
hKH:function hKH(d){this.a=d},
ja0:function ja0(){},
ja2:function ja2(){},
ja1:function ja1(d,e){this.a=d
this.b=e},
aJd:function aJd(d){this.a=d},
bOe:function bOe(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
erc:function erc(d){this.a=d},
erd:function erd(d){this.a=d},
er8:function er8(d,e,f){this.a=d
this.b=e
this.c=f},
erb:function erb(d){this.a=d},
er9:function er9(d){this.a=d},
era:function era(d){this.a=d},
erl:function erl(d,e){this.a=d
this.b=e},
erg:function erg(d){this.a=d},
erh:function erh(d){this.a=d},
erk:function erk(){},
erj:function erj(){},
eri:function eri(d){this.a=d},
ere:function ere(d,e){this.a=d
this.b=e},
erf:function erf(d,e){this.a=d
this.b=e},
al3:function al3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bOd:function bOd(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
er7:function er7(d){this.a=d},
er1:function er1(){},
er2:function er2(){},
er3:function er3(){},
er4:function er4(d){this.a=d},
er5:function er5(d){this.a=d},
er6:function er6(d,e){this.a=d
this.b=e},
jde:function jde(){},
bl7:function bl7(d){this.a=d},
ctW:function ctW(d){this.a=d},
ctZ:function ctZ(){},
ctY:function ctY(){},
ctX:function ctX(d,e,f){this.a=d
this.b=e
this.c=f},
cu0:function cu0(){},
cu_:function cu_(){},
ctV:function ctV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blQ:function blQ(d){this.a=d},
cy5:function cy5(){},
cy4:function cy4(){},
cy3:function cy3(){},
cy2:function cy2(){},
cgz(d){var w=A.YX(d)
return w==null||w>1e11?null:w},
b5m:function b5m(d,e,f){this.c=d
this.d=e
this.a=f},
fZ9:function fZ9(d){this.a=d},
fZ8:function fZ8(d){this.a=d},
aM9:function aM9(d){this.a=d},
bSZ:function bSZ(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
faZ:function faZ(){},
faY:function faY(d){this.a=d},
faX:function faX(){},
aWj:function aWj(d){this.a=d},
c7j:function c7j(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i1k:function i1k(){},
i1j:function i1j(d){this.a=d},
i1i:function i1i(){},
jI7:function jI7(){},
jIb:function jIb(){},
jIa:function jIa(d,e){this.a=d
this.b=e},
aQl:function aQl(d){this.a=d},
bXS:function bXS(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fXZ:function fXZ(d){this.a=d},
fY_:function fY_(d){this.a=d},
fXV:function fXV(d,e,f){this.a=d
this.b=e
this.c=f},
fXY:function fXY(d){this.a=d},
fXW:function fXW(d){this.a=d},
fXX:function fXX(d){this.a=d},
fYf:function fYf(d,e,f){this.a=d
this.b=e
this.c=f},
fY6:function fY6(d,e){this.a=d
this.b=e},
fY7:function fY7(d){this.a=d},
fY8:function fY8(d,e){this.a=d
this.b=e},
fY5:function fY5(d,e){this.a=d
this.b=e},
fY9:function fY9(d){this.a=d},
fY4:function fY4(d){this.a=d},
fYa:function fYa(d,e){this.a=d
this.b=e},
fY3:function fY3(d,e){this.a=d
this.b=e},
fYd:function fYd(){},
fYc:function fYc(){},
fYb:function fYb(d){this.a=d},
fYe:function fYe(){},
fY0:function fY0(d){this.a=d},
fY1:function fY1(d,e){this.a=d
this.b=e},
fY2:function fY2(d,e){this.a=d
this.b=e},
amb:function amb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXT:function bXT(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fYo:function fYo(d){this.a=d},
fYh:function fYh(){},
fYi:function fYi(d){this.a=d},
fYj:function fYj(){},
fYk:function fYk(d){this.a=d},
fYg:function fYg(d,e){this.a=d
this.b=e},
fYl:function fYl(d){this.a=d},
fYm:function fYm(d){this.a=d},
fYn:function fYn(d,e){this.a=d
this.b=e},
bL6:function bL6(d){this.a=d},
ecv:function ecv(){},
ecu:function ecu(d){this.a=d},
ecs:function ecs(d){this.a=d},
ect:function ect(){},
jNz:function jNz(){},
bzQ:function bzQ(d){this.a=d},
dpX:function dpX(d){this.a=d},
dq_:function dq_(){},
dpZ:function dpZ(d){this.a=d},
dpW:function dpW(d){this.a=d},
dpY:function dpY(){},
jYI:function jYI(){},
jYK:function jYK(){},
jYJ:function jYJ(d,e){this.a=d
this.b=e},
aWB:function aWB(d){this.a=d},
c7V:function c7V(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i5S:function i5S(d){this.a=d},
i5T:function i5T(d){this.a=d},
i60:function i60(){},
i6_:function i6_(d){this.a=d},
i5W:function i5W(d){this.a=d},
i5Z:function i5Z(d,e){this.a=d
this.b=e},
i5X:function i5X(d,e,f){this.a=d
this.b=e
this.c=f},
i5U:function i5U(d){this.a=d},
i5Y:function i5Y(d){this.a=d},
i5V:function i5V(d,e){this.a=d
this.b=e},
aWC:function aWC(d){this.a=d},
c7W:function c7W(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i64:function i64(d){this.a=d},
i63:function i63(){},
i65:function i65(d){this.a=d},
i62:function i62(){},
i66:function i66(d,e,f){this.a=d
this.b=e
this.c=f},
i61:function i61(d,e){this.a=d
this.b=e},
i67:function i67(d){this.a=d},
aXN:function aXN(d){this.a=d},
c9D:function c9D(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
ifi:function ifi(d){this.a=d},
ifj:function ifj(d){this.a=d},
ifn:function ifn(d){this.a=d},
ifk:function ifk(d){this.a=d},
ifh:function ifh(d,e){this.a=d
this.b=e},
ifl:function ifl(d){this.a=d},
ifg:function ifg(){},
ifm:function ifm(d){this.a=d},
iff:function iff(d,e){this.a=d
this.b=e},
k6Y:function k6Y(){},
k7_:function k7_(){},
k6Z:function k6Z(d,e){this.a=d
this.b=e},
aYs:function aYs(d){this.a=d},
bcG:function bcG(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
izr:function izr(d){this.a=d},
izs:function izs(d){this.a=d},
izq:function izq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
izp:function izp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
izj:function izj(){},
izk:function izk(d,e){this.a=d
this.b=e},
izi:function izi(d,e){this.a=d
this.b=e},
izl:function izl(){},
izm:function izm(){},
izn:function izn(d){this.a=d},
izo:function izo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
izD:function izD(d,e){this.a=d
this.b=e},
izG:function izG(){},
izF:function izF(d){this.a=d},
izx:function izx(d){this.a=d},
izE:function izE(d,e,f){this.a=d
this.b=e
this.c=f},
izy:function izy(){},
izz:function izz(){},
izA:function izA(d){this.a=d},
izB:function izB(d){this.a=d},
izw:function izw(d,e){this.a=d
this.b=e},
izC:function izC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
izt:function izt(d,e){this.a=d
this.b=e},
izu:function izu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
izv:function izv(d,e,f){this.a=d
this.b=e
this.c=f},
ka3:function ka3(){},
ka2:function ka2(d){this.a=d},
b_7:function b_7(d){this.a=d},
bea:function bea(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iRX:function iRX(d){this.a=d},
iRY:function iRY(d){this.a=d},
iRZ:function iRZ(d){this.a=d},
iS_:function iS_(d){this.a=d},
iS2:function iS2(){},
iS1:function iS1(){},
iS0:function iS0(){},
iS3:function iS3(d,e){this.a=d
this.b=e},
lyk(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jYF(A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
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
if(A.e4(t)===7)t=t.aN(864e8)}else t=A.jYF(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aMa.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9U.prototype={
gbs(d){return this.a}}
B.dN5.prototype={}
B.a0m.prototype={
N(){return new B.bVu()}}
B.bVu.prototype={
ap(){this.az()
I.HN()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u7,A.at(u,!1,u,u,u,u,u,u,u,u,C.bW,u,u,u,u,new B.fC_(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.heM[w]
s.push(new A.d8(v.b,u,A.aK(v.a,u,u,u),u))}return new I.Gc(new A.ld(5,t,A.aD(A.aG(r,u,u,A.lV(u,!0,u,s),u,u,u,u,u,D.lxK),u,D.c1R,u,u),u),u)}}
B.brE.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.ky(w,w,w,new B.c9y(this.c,v.ax.b,u,w),C.bC),w)}}
B.c9y.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jl)
v=C.b.aV(j,C.fu)-w
u=new B.ieE(k,e,w,v===0?1:v)
t=e.b
s=t-1
r=e.a
q=$.bU()
p=A.ck()
o=k.d
p.r=o.gR(o)
d.lw(new A.ad(0,s),new A.ad(r,s),p)
p=A.a([],x.v)
n=new A.fo(q.r,C.bZ,null,null,p)
n.bV(new A.mh(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.h7(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jT(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.Uy(n)
l.bV(new A.h7(r,t))
l.bV(new A.h7(0,t))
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
B.aNU.prototype={
N(){return new B.b2r(A.a([],x.t))}}
B.b2r.prototype={
abe(d){return this.cTe(d)},
cTe(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$abe=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.eg(),x.C).uQ(d),$async$abe)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$abe)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.kth)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$abe,v)},
ap(){this.az()
this.arl()},
arl(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$arl=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$arl)
case 7:p=e
if(r.c!=null)r.k(new B.f9R(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.am(k)
I.aox("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$arl,v)},
acO(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acO=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.kts)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.f9T(t),s,null,!0,!0,x.P),$async$acO)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acO)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ku5)
case 1:return A.k(u,v)}})
return A.l($async$acO,v)},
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
u=A.G(A.a([i,new K.dM("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.R,C.byn,new B.brE(h,m)],u),C.t,m,C.i,C.l,0,C.n)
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
p=o==null?"":$.kcN().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.aa(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f9U(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bB_)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bp("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lDo,D.iSy,new E.bp("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bp("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cu(!1,C.M,m,C.jT,m,m,D.l1k,m,m,m,$.rl().a?m:this.gd1u(),m,m),m,m),D.kmC,D.kmD,D.kul],i))}}
B.aNW.prototype={
N(){return new B.bSY()}}
B.bSY.prototype={
D(d){return H.hK(A.a([D.lD3,new E.bp("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.faW(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bKk,D.cw2,D.bSC],x.p))}}
B.aOy.prototype={
N(){var w=$.a2()
return new B.cbb(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cbb.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iyN())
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
r.push(A.aa(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.uc,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kcN().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dcg)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kz6,new E.bp("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bp("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iyO(l),140,k),new G.cK("Idade",u,k,new B.iyP(l),90,k),new K.dM(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eb6,D.bGz,Q.boU,D.kaK],s))}}
B.aOq.prototype={
N(){var w=x.t
return new B.c8k(new A.Z(C.N,$.a2()),A.a([],w),A.a([],w))}}
B.c8k.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7R(d){return this.cBw(d)},
cBw(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7R=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i7X(r))
w=1
break}r.k(new B.i7Y(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").ar(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiE("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bI(0,"transaction_date",!1).cN(12),$async$a7R)
case 7:o=f
k=q.H("accounts").ar(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.al(k.ak("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cN(6),$async$a7R)
case 8:n=f
if(r.c!=null)r.k(new B.i7Z(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.am(h)
I.aox("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i8_(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7R,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mn(new A.N(P.Ej,new B.i81(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bW,j,j,j,j,j,j,k.z?D.j3d:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i82(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bi],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHL,j,j,j,j,j,new B.i83(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bp("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JD,j,j,j,j,j,new B.i84(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bp("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aW(A.d(n==null?"":n))
n=m==null?"":$.kcN().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i85(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bp("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ar3)
return H.hK(i)}}
B.aOl.prototype={
N(){return new B.c2c(new A.Z(C.N,$.a2()))}}
B.c2c.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Ds(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bp("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cu(!1,C.M,u,C.acO,u,u,C.bz9,u,u,u,new B.hKJ(d),u,u),u,u),new E.bp("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a6(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.ae_,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jZ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.at(u,!1,u,u,u,u,u,u,u,u,C.i9,u,u,u,u,new B.hKK(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bp("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iU($.bx(),new B.hKL(),u,u,x.B),u,u)],w))}}
B.aJd.prototype={
N(){return new B.bOe()}}
B.bOe.prototype={
gV1(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Ts(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dm().a&&!$.HQ().a}}return v},
a4S(d,e,f,g){return this.df3(d,e,f,g)},
df3(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4S=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gV1()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.erc(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kZk(),x._).$3(d,f,g),$async$a4S)
case 7:p=$.kdo()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktS)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.erd(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4S,v)},
UN(d){return this.ctq(d)},
ctq(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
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
return A.e(A.aU(null,null,!0,null,new B.er8(t,d,r),s,null,!0,!0,x.P),$async$UN)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4S(r.a,q,p,!1),$async$UN)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UN,v)},
a4R(d,e){return this.d_R(0,e)},
d_R(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4R=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gV1()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.erb(e),s,null,!0,!0,x.y),$async$a4R)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4S(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4R)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4R,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.kdo(),x.b)
return A.o7(new A.CY(A.a([$.rl(),$.bx(),$.Dm(),$.HQ()],x.U)),new B.erl(this,w),null)}}
B.al3.prototype={
N(){return new B.bOd(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bOd.prototype={
gaM9(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaYi(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaMa(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
ganu(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaM9(),t.gaYi(),t.gaMa(),t.ganu()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iU($.bx(),new B.er7(this),null,null,x.B)}}
B.bl7.prototype={
a5a(d,e,f,g){return this.cST(0,e,f,g)},
cST(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a5a=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.eg(),x.C).uQ(g),$async$a5a)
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
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a5a)
case 8:l=$.kds()
if(f.e==null)A.W(A.ab(y.b))
f.gag().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.ksF)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5a,v)},
aj(d,e){var w=null,v=A.at(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.ctW(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bp("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.kds(),x.b),new B.ctX(this,d,e),new B.ctY(),new B.ctZ(),!1,!0,!1,x.P,x.l),v,w)}}
B.blQ.prototype={
aj(d,e){return new E.bp("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cy3(),new B.cy4(),new B.cy5(),!1,!0,!1,x.P,x.l),null,null)}}
B.b5m.prototype={
D(d){return A.lR(new B.fZ9(this))}}
B.aM9.prototype={
N(){var w=$.a2()
return new B.bSZ(new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w))}}
B.bSZ.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cgz(r.a.a),p=t.e,o=B.cik(p.a.a,1e4,0),n=t.f,m=B.cgz(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kMu(o,q,m):s,i=k?B.kMu(o,q,m*2):s,h=new B.faZ()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b5m(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.faY(t),s)],u)
if(j==null||i==null)v.push(D.j4M)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PP&&i.a===D.PP){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cO(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.loY)
return new E.bp("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aWj.prototype={
N(){var w=$.a2()
return new B.c7j(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7j.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cgz(m.a.a),k=q.e,j=B.cgz(k.a.a),i=q.x,h=B.cgz(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.cik(a0.a.a,1e4,-9900),a2=q.w,a3=B.cik(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lIG(a1,a3,l,j,h,d)}catch(w){if(A.am(w) instanceof A.rp)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i1k()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b5m(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i1j(q),p),C.bi],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kVF)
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
i.push(D.kLZ)
return new E.bp("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQl.prototype={
N(){return new B.bXS()}}
B.bXS.prototype={
gX0(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Ts(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dm().a&&!$.HQ().a}}return v},
a9e(d,e,f,g){return this.d2j(d,e,f,g)},
d2j(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9e=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gX0()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fXZ(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.l_o(),x._).$3(d,f,g),$async$a9e)
case 7:p=$.ke5()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktV)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fY_(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9e,v)},
X1(d){return this.ctz(d)},
ctz(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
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
return A.e(A.aU(null,null,!0,null,new B.fXV(t,d,r),s,null,!0,!0,x.P),$async$X1)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9e(r.a,q,p,!1),$async$X1)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X1,v)},
a9d(d,e){return this.d_U(0,e)},
d_U(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9d=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gX0()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.fXY(e),s,null,!0,!0,x.y),$async$a9d)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9e(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9d)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9d,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fu(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o7(new A.CY(A.a([$.bx(),$.rl(),$.Dm(),$.HQ()],x.U)),new B.fYf(this,v,w),null)}}
B.amb.prototype={
N(){return new B.bXT(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bXT.prototype={
gaSL(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSJ(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSI(){var w,v,u=this,t=u.r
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
gaSK(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSL(),t.gaSJ(),t.gaSI(),t.gaWi()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJX(d){var w=C.c.C(d),v=A.aW(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iU($.bx(),new B.fYo(this),null,null,x.B)}}
B.bL6.prototype={
aj(d,e){return new E.bp("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.ect(),new B.ecu(e),new B.ecv(),!1,!0,!1,x.P,x.l),null,null)}}
B.bzQ.prototype={
aj(d,e){var w=null,v=e.p($.keo(),x.b),u=A.at(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.dpX(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bp("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.dpY(),new B.dpZ(e),new B.dq_(),!1,!0,!1,x.P,x.l),u,w)}}
B.aWB.prototype={
N(){return new B.c7V()}}
B.c7V.prototype={
ad_(d,e){return this.d2m(d,e)},
d2m(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$ad_=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdj()||$.rl().a||$.Dm().a||$.HQ().a){w=1
break}q.k(new B.i5S(q))
t=4
w=7
return A.e(n.n(0,$.l04(),x.o).$3(m.a,d,e),$async$ad_)
case 7:p=$.keP()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksq)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i5T(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ad_,v)},
D(d){var w=this.gv()
return new E.bp("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.keP(),x.b),new B.i5Z(this,w.p($.aQ(),x.D)),new B.i6_(this),new B.i60(),!1,!0,!1,x.P,x.l),null,null)}}
B.aWC.prototype={
N(){var w=$.a2()
return new B.c7W(new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7W.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kuD(),x.k),o=s.w,n=A.YX(o.a.a),m=s.x,l=A.YX(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kPR(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i64(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i65(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i66(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.m0,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cv(C.mZ,D.lxE,new B.i67(d),r))
return new E.bp("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXN.prototype={
N(){return new B.c9D(new A.Z(C.N,$.a2()))}}
B.c9D.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oX(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.Aa
a4=J.ay(a4,new B.ifi(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.ifj(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YX(d.w.a.a):A.o2(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.ifn(A.cO(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kuD(),n)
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
J.bn(u,s,B.lyk(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.czD],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.eiZ,l,!0,!0,k,new A.cw("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.ifk(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kPo)
if(!q)a4.push(D.leS)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c9(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.aw,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.ifl(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SQ,d.y,!0,!0,D.hUo,a0,new B.ifm(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.cw("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bp("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYs.prototype={
N(){return new B.bcG()}}
B.bcG.prototype={
Z6(d,e){return this.df4(d,e)},
df4(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Z6=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.izr(q))
t=4
w=7
return A.e(n.n(0,$.l0k(),x.j).$3(m.a,d,e),$async$Z6)
case 7:p=$.keU()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ktB)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.izs(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Z6,v)},
Z5(d){return this.cdJ(0)},
cdJ(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Z5=A.i(function(e,f){if(e===1)return A.j(f,v)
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
o=A.kxl(null,null,C.e8,!0,null,new B.izq(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a4(s,!1).cl(o,p),$async$Z5)
case 2:n=f
w=3
return A.e(o.at.a,$async$Z5)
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
return A.e(u.Z6(null,n),$async$Z5)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Z5,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.keU(),x.m),s=u.p($.aQ(),x.D)
return new E.bp("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iU($.rl(),new B.izD(w,s),v,v,x.B),A.bm(t,new B.izE(w,d,s),new B.izF(w),new B.izG(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.b_7.prototype={
N(){return new B.bea(new A.Z(C.N,$.a2()))}}
B.bea.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aAy(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAy=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iRX(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iRY(q))
t=4
o=l.n(0,$.l0G(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aAy)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gag().a7(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ktX)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iRZ(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iS_(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAy,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iS0(),new B.iS1(),new B.iS2(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c9(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.aw,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rl().a?v:w.gdeE()
return new E.bp("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bi,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aL,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bp(B,q?)","Q(bW)","al3(B)","q(f,a9U)","amb(B)"])
B.jO1.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jO2.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:264}
B.jO4.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5517}
B.jO3.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jWL.prototype={
$1(d){return d<0||d>1e11},
$S:57}
B.jWM.prototype={
$1(d){return isFinite(d)},
$S:84}
B.fC_.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.ieE.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:896}
B.f9R.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.f9T.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.w5(new B.f9S(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rT(r,D.lc3)},
$S:104}
B.f9S.prototype={
$0(){A.a4(this.a,!1).U(this.b)
return null},
$S:0}
B.f9U.prototype={
$0(){return this.a.abe(A.d(J.o(this.b,"id")))},
$S:0}
B.faW.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lw_
if(k.length===0)return D.kVw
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
B.iyN.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1512}
B.iyO.prototype={
$0(){return this.a.k(new B.iyM())},
$S:0}
B.iyM.prototype={
$0(){},
$S:0}
B.iyP.prototype={
$0(){return this.a.k(new B.iyL())},
$S:0}
B.iyL.prototype={
$0(){},
$S:0}
B.i7X.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i7Y.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i7Z.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.i8_.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i81.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i82.prototype={
$1(d){var w=this.a
w.k(new B.i80())
w.a7R(d)},
$S:3}
B.i80.prototype={
$0(){},
$S:0}
B.i83.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i84.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i85.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hKJ.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hKK.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.L2(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aqc)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hKL.prototype={
$3(d,e,f){var w=null
return A.dS(C.H,w,w,new B.hKI(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:424}
B.hKI.prototype={
$1(d){return R.ciD(d).bU(new B.hKH(d),x.y)},
$S:4}
B.hKH.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:1298}
B.ja0.prototype={
$1(d){return this.bS4(d)},
bS4(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fu(),x.k)
if(d.p($.Ts(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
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
$S:103}
B.ja2.prototype={
$1(d){return new B.ja1(d.p($.ag(),x.A),d)},
$S:1146}
B.ja1.prototype={
$3(d,e,f){return this.bS5(d,e,f)},
$C:"$3",
$R:3,
bS5(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1120}
B.erc.prototype={
$0(){return this.a.w=!0},
$S:0}
B.erd.prototype={
$0(){return this.a.w=!1},
$S:0}
B.er8.prototype={
$1(d){return new B.al3(this.b,this.c.e,this.a.gv().n(0,$.Fu(),x.k),null)},
$S:z+3}
B.erb.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.er9(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.era(d),w,w)],x.p),w,v,w,D.ln1)},
$S:6}
B.er9.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.era.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.erl.prototype={
$2(d,e){var w=null,v=this.a,u=A.at(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.erg(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.at(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gV1()?new B.erh(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bp("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.eri(v),new B.erj(),new B.erk(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.erg.prototype={
$0(){var w=this.a.gv(),v=$.kdo()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.erh.prototype={
$0(){return this.a.UN(null)},
$S:0}
B.erk.prototype={
$0(){return C.c5},
$S:73}
B.erj.prototype={
$2(d,e){return D.lmV},
$S:43}
B.eri.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.z8("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lnm)
f.push(D.lwU)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.an(!1,D.lpX,m,m,!0,m,m,v.gV1()?new B.ere(v,t):m,m,m)
r.push(new A.nb(C.O,C.T,0,0,C.X,A.a([s,A.an(!1,D.l_s,m,m,!0,m,m,v.gV1()?new B.erf(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayF,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:101}
B.ere.prototype={
$0(){return this.a.UN(this.b)},
$S:0}
B.erf.prototype={
$0(){return this.a.a4R(0,this.b)},
$S:0}
B.er7.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c6(A.iv(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaM9(),D.ed7,w,!1,w,w,w,D.lCr,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er1()),A.bw(!0,w,!1,w,v.gaYi(),D.ehu,w,!1,w,w,w,D.lCD,C.aw,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er2()),A.bw(!0,w,!1,w,v.gaMa(),A.c9(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lCl,C.aw,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er3()),A.bw(!0,w,!1,w,v.ganu(),D.ehT,w,!1,w,w,w,D.lCj,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.er4(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.A)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.er5(d),w,w),A.aY(C.b6,w,new B.er6(v,d),w)],s),w,u,w,t)},
$S:1108}
B.er1.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:21}
B.er2.prototype={
$1(d){return B.cik(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:21}
B.er3.prototype={
$1(d){var w=A.YX(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.er4.prototype={
$1(d){var w=this.a,v=w.ganu(),u=A.aW(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:21}
B.er5.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.er6.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().ha())return
w=C.c.C(q.gaM9().a.a)
v=B.cik(q.gaYi().a.a,1e4,0)
v.toString
u=A.YX(q.gaMa().a.a)
u.toString
t=q.a.d
s=C.c.C(q.ganu().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a4(this.b,!1).U(q)},
$S:0}
B.jde.prototype={
$1(d){return this.bSg(d)},
bSg(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fu(),x.k)
if(d.p($.Ts(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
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
$S:103}
B.ctW.prototype={
$0(){var w=this.a,v=$.kds()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ctZ.prototype={
$0(){return C.c5},
$S:73}
B.ctY.prototype={
$2(d,e){return D.kTQ},
$S:43}
B.ctX.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.cu0()
u=new B.cu_()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kUN)
s.push(D.lrN)
if(w.length===0)s.push(D.lqQ)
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
s.push(new A.D(D.ayF,A.G(A.a([l,k,i,A.an(!1,D.kR_,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.ctV(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:209}
B.cu0.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xv(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J5("pt_PT",e).m(w)},
$S:5522}
B.cu_.prototype={
$1(d){var w=A.aW(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:79}
B.ctV.prototype={
$0(){var w=this
return w.a.a5a(0,w.b,w.c,A.a9(J.o(w.d,"id")))},
$S:0}
B.cy5.prototype={
$0(){return C.c5},
$S:73}
B.cy4.prototype={
$2(d,e){return D.lkZ},
$S:43}
B.cy3.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lFO(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kLl
w=C.b.aH(l,new B.cy2())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.lbR)
if(w)v.push(D.kSz)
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
$S:209}
B.cy2.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fZ9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cw(n,s),k,C.io,k,k,k,1,k,k,l,"\u2022",k,new B.fZ8(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:469}
B.fZ8.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.faZ.prototype={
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
B.faY.prototype={
$0(){return this.a.k(new B.faX())},
$S:0}
B.faX.prototype={
$0(){},
$S:0}
B.i1k.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5523}
B.i1j.prototype={
$0(){return this.a.k(new B.i1i())},
$S:0}
B.i1i.prototype={
$0(){},
$S:0}
B.jI7.prototype={
$2(d,e){return this.bUa(d,e)},
bUa(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fu(),x.k)
if(d.p($.Ts(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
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
$S:763}
B.jIb.prototype={
$1(d){return new B.jIa(d.p($.ag(),x.A),d)},
$S:1146}
B.jIa.prototype={
$3(d,e,f){return this.bUb(d,e,f)},
$C:"$3",
$R:3,
bUb(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1120}
B.fXZ.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fY_.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fXV.prototype={
$1(d){return new B.amb(this.b,this.c.e,this.a.gv().n(0,$.Fu(),x.k),null)},
$S:z+5}
B.fXY.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.fXW(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.fXX(d),w,w)],x.p),w,v,w,D.l_8)},
$S:6}
B.fXW.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.fXX.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.fYf.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.at(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fY6(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.at(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gX0()?new B.fY7(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.an(!1,D.kRB,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fY8(r,w):s,s,s)
u=A.an(!1,C.arS,s,s,!0,s,s,new B.fY9(r),s,s)
return new E.bp("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.an(!1,D.lmU,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fYa(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.ke5().$1(t.b),x.b),new B.fYb(r),new B.fYc(),new B.fYd(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fY6.prototype={
$0(){var w=this.a.gv(),v=$.ke5().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.fY7.prototype={
$0(){return this.a.X1(null)},
$S:0}
B.fY8.prototype={
$0(){var w=this.a
return w.k(new B.fY5(w,this.b))},
$S:0}
B.fY5.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fY9.prototype={
$0(){var w=this.a
return w.k(new B.fY4(w))},
$S:0}
B.fY4.prototype={
$0(){return this.a.w=null},
$S:0}
B.fYa.prototype={
$0(){var w=this.a
return w.k(new B.fY3(w,this.b))},
$S:0}
B.fY3.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fYd.prototype={
$0(){return C.c5},
$S:73}
B.fYc.prototype={
$2(d,e){return D.kT2},
$S:43}
B.fYb.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fYe(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kW9)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qO,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fY0(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.an(!1,D.lnB,i,i,!0,i,i,t.gX0()?new B.fY1(t,n):i,i,i)
q.push(new A.D(C.mR,A.G(A.a([l,k,m,new A.nb(C.O,C.T,0,0,C.X,A.a([j,A.an(!1,D.kK_,i,i,!0,i,i,t.gX0()?new B.fY2(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lsB)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:101}
B.fYe.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xv(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J5("pt_PT",e).m(v)},
$S:5524}
B.fY0.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fY1.prototype={
$0(){return this.a.X1(this.b)},
$S:0}
B.fY2.prototype={
$0(){return this.a.a9d(0,this.b)},
$S:0}
B.fYo.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSL(),D.ekv,n,!1,n,n,n,D.lCp,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYh())
v=A.bw(!0,n,!1,n,m.gaSJ(),D.ebG,n,!1,n,n,n,D.lCq,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYi(m))
u=A.bw(!0,n,!1,n,m.gaSI(),A.c9(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lCo,C.aw,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYj())
t=m.gaSK()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c6(A.iv(n,A.G(A.a([l,w,v,u,A.bX(D.ejR,t,!0,!0,s,n,new B.fYk(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaWi(),D.ebl,n,!1,n,n,n,D.lCt,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYl(m)),D.lld],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.A)
return A.bc(A.a([A.an(!1,C.a1,n,n,!0,n,n,new B.fYm(d),n,n),A.aY(C.b6,n,new B.fYn(m,d),n)],r),n,s,n,k)},
$S:1108}
B.fYh.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:21}
B.fYi.prototype={
$1(d){var w=d==null?"":d
return this.a.bJX(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:21}
B.fYj.prototype={
$1(d){var w=A.YX(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.fYk.prototype={
$1(d){var w=this.a
return w.k(new B.fYg(w,d))},
$S:5}
B.fYg.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSK():v},
$S:0}
B.fYl.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJX(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:21}
B.fYm.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.fYn.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().ha())return
w=C.c.C(p.gaSL().a.a)
v=C.c.C(p.gaSJ().a.a)
u=A.YX(p.gaSI().a.a)
u.toString
t=p.gaSK()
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
B.ecv.prototype={
$0(){return C.c5},
$S:73}
B.ecu.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lb7,A.an(!1,C.jH,w,w,!0,w,w,new B.ecs(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:446}
B.ecs.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ect.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aW(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lnj)
if(n)w=C.Dc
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
$S:101}
B.jNz.prototype={
$1(d){return this.bV0(d)},
bV0(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fu(),x.k)
if(d.p($.Ts(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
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
$S:103}
B.dpX.prototype={
$0(){var w=this.a,v=$.keo()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dq_.prototype={
$0(){return C.c5},
$S:73}
B.dpZ.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kLr,A.an(!1,C.jH,w,w,!0,w,w,new B.dpW(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:446}
B.dpW.prototype={
$0(){var w=this.a,v=$.keo()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpY.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.ljm)
v.push(A.bd(C.T,A.a([new F.oB("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oB("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oB("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.a9(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:209}
B.jYI.prototype={
$1(d){return this.bVP(d)},
bVP(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
$S:103}
B.jYK.prototype={
$1(d){return new B.jYJ(d.p($.ag(),x.A),d)},
$S:5525}
B.jYJ.prototype={
$3(d,e,f){return this.bVQ(d,e,f)},
$C:"$3",
$R:3,
bVQ(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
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
$S:5526}
B.i5S.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i5T.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i60.prototype={
$0(){return C.c5},
$S:73}
B.i6_.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lud,A.an(!1,C.jH,w,w,!0,w,w,new B.i5W(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:446}
B.i5W.prototype={
$0(){var w=this.a.gv(),v=$.keP()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.i5Z.prototype={
$1(d){return A.o7(new A.CY(A.a([$.rl(),$.Dm(),$.HQ()],x.U)),new B.i5X(this.a,this.b,d),null)},
$S:5527}
B.i5X.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdj())===!0&&!$.rl().a&&!$.Dm().a&&!$.HQ().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.ldT,k,g?new B.i5U(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i5Y(A.cO(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bh(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kXD)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i5V(r,q):k
v.push(A.jV(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:174}
B.i5U.prototype={
$0(){return this.a.ad_(null,null)},
$S:0}
B.i5Y.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:502}
B.i5V.prototype={
$1(d){return this.a.ad_(this.b,d)},
$S:4}
B.i64.prototype={
$1(d){return this.a.k(new B.i63())},
$S:3}
B.i63.prototype={
$0(){},
$S:0}
B.i65.prototype={
$1(d){return this.a.k(new B.i62())},
$S:3}
B.i62.prototype={
$0(){},
$S:0}
B.i66.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jYF(u.c,6)
t=u.c
w=2
return A.e(A.ek(u.b,A.fn(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.bb,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i61(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i61.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i67.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.ifi.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:121}
B.ifj.prototype={
$1(d){return d.a===this.a.x},
$S:121}
B.ifn.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.ifk.prototype={
$1(d){var w=this.a
return w.k(new B.ifh(w,d))},
$S:5}
B.ifh.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ifl.prototype={
$1(d){return this.a.k(new B.ifg())},
$S:3}
B.ifg.prototype={
$0(){},
$S:0}
B.ifm.prototype={
$1(d){var w=this.a
return w.k(new B.iff(w,d))},
$S:5}
B.iff.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k6Y.prototype={
$1(d){return this.bW6(d)},
bW6(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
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
B.k7_.prototype={
$1(d){return new B.k6Z(d.p($.ag(),x.A),d)},
$S:5528}
B.k6Z.prototype={
$3(d,e,f){return this.bW7(d,e,f)},
$C:"$3",
$R:3,
bW7(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:5529}
B.izr.prototype={
$0(){return this.a.x=!0},
$S:0}
B.izs.prototype={
$0(){return this.a.x=!1},
$S:0}
B.izq.prototype={
$1(d){var w=this
return new A.eJ(new B.izp(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.izp.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.efl,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izj()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c6(A.iv(q,A.G(A.a([n,A.bX(C.SL,l,!0,!1,k,q,new B.izk(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.K2,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izl()),A.bw(!0,q,!1,q,v,D.edq,q,!1,q,q,q,q,C.aw,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.izm())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.A)
return A.bc(A.a([A.an(!1,C.a1,q,q,!0,q,q,new B.izn(d),q,q),A.aY(C.b6,q,new B.izo(m,p,d,o,w,v),q)],s),q,k,q,D.lkY)},
$S:31}
B.izj.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:21}
B.izk.prototype={
$1(d){return this.b.$1(new B.izi(this.a,d))},
$S:5}
B.izi.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.izl.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:21}
B.izm.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:21}
B.izn.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.izo.prototype={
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
B.izD.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdj())!==!0}if(v)v=w
else{v=this.a
v=v.gd9f(v)}return A.mA(!1,C.M,w,C.az,w,w,D.lih,w,w,w,v,w,w)},
$S:5530}
B.izG.prototype={
$0(){return C.c5},
$S:73}
B.izF.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kOJ,A.an(!1,C.jH,w,w,!0,w,w,new B.izx(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:446}
B.izx.prototype={
$0(){var w=this.a.gv(),v=$.keU()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.izE.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.cd(d,new B.izy(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a3(e,new B.izz())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.izA(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.czj],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iF(C.a4t,!1,!1,g,new B.izB(f),i,w,h)],u)
if(v.length===0)h.push(D.kQX)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dY,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iU($.rl(),new B.izC(f,t,o,q),i,i,p),C.bf],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:138}
B.izy.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:888}
B.izz.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.izA.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.izB.prototype={
$1(d){var w=this.a
return w.k(new B.izw(w,d))},
$S:33}
B.izw.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.izC.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdj())!==!0}o=o?q:new B.izt(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.H(v.h(w,"done"),!0)?C.aEE:C.aEF,q,q,q)
o=A.cv(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cv(C.oX,D.kNE,u?q:new B.izu(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdj())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.at(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.izv(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d4,C.O,0,8)},
$S:5531}
B.izt.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Z6(A.d(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.izu.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdj()
return A.bhT(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.izv.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.chU(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.Z6(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.ka3.prototype={
$1(d){return new B.ka2(d)},
$S:5532}
B.ka2.prototype={
$2(d,e){return this.bWq(d,e)},
bWq(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:471}
B.iRX.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iRY.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iRZ.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iS_.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iS2.prototype={
$0(){return C.c5},
$S:73}
B.iS1.prototype={
$2(d,e){return D.lpo},
$S:43}
B.iS0.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kU0
w=A.a3(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iS3(A.cO(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kWX],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:209}
B.iS3.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2r.prototype,"gd1u","acO",0)
v(B.bcG.prototype,"gd9f","Z5",0)
w(B.bea.prototype,"gdeE","aAy",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mN,[B.jO1,B.jO2,B.jO4,B.jWL,B.jWM,B.ieE,B.f9T,B.faW,B.i81,B.i82,B.hKL,B.hKI,B.hKH,B.ja0,B.ja2,B.ja1,B.er8,B.erb,B.eri,B.er7,B.er1,B.er2,B.er3,B.er4,B.jde,B.ctX,B.cu_,B.cy3,B.cy2,B.fZ8,B.jIb,B.jIa,B.fXV,B.fXY,B.fYb,B.fY0,B.fYo,B.fYh,B.fYi,B.fYj,B.fYk,B.fYl,B.ect,B.jNz,B.dpY,B.jYI,B.jYK,B.jYJ,B.i5Z,B.i5Y,B.i5V,B.i64,B.i65,B.ifi,B.ifj,B.ifn,B.ifk,B.ifl,B.ifm,B.k6Y,B.k7_,B.k6Z,B.izq,B.izj,B.izk,B.izl,B.izm,B.izD,B.izE,B.izy,B.izA,B.izB,B.izC,B.ka3,B.iS0,B.iS3])
w(A.qQ,[B.jO3,B.iyN,B.erl,B.erj,B.ctY,B.cu0,B.cy4,B.fZ9,B.faZ,B.i1k,B.jI7,B.fYf,B.fYc,B.fYe,B.ecu,B.dpZ,B.i6_,B.i5X,B.izp,B.izF,B.izz,B.ka2,B.iS1])
v(B.aMa,A.alX)
w(A.as,[B.a9U,B.dN5])
w(A.U,[B.a0m,B.al3,B.aM9,B.aWj,B.amb])
w(A.ac,[B.bVu,B.bOd,B.bSZ,B.c7j,B.bXT])
w(A.p0,[B.fC_,B.f9R,B.f9S,B.f9U,B.iyO,B.iyM,B.iyP,B.iyL,B.i7X,B.i7Y,B.i7Z,B.i8_,B.i80,B.i83,B.i84,B.i85,B.hKJ,B.hKK,B.erc,B.erd,B.er9,B.era,B.erg,B.erh,B.erk,B.ere,B.erf,B.er5,B.er6,B.ctW,B.ctZ,B.ctV,B.cy5,B.faY,B.faX,B.i1j,B.i1i,B.fXZ,B.fY_,B.fXW,B.fXX,B.fY6,B.fY7,B.fY8,B.fY5,B.fY9,B.fY4,B.fYa,B.fY3,B.fYd,B.fY1,B.fY2,B.fYg,B.fYm,B.fYn,B.ecv,B.ecs,B.dpX,B.dq_,B.dpW,B.i5S,B.i5T,B.i60,B.i5W,B.i5U,B.i63,B.i62,B.i66,B.i61,B.i67,B.ifh,B.ifg,B.iff,B.izr,B.izs,B.izi,B.izn,B.izo,B.izG,B.izx,B.izw,B.izt,B.izu,B.izv,B.iRX,B.iRY,B.iRZ,B.iS_,B.iS2])
w(A.av,[B.brE,B.b5m])
v(B.c9y,A.a_H)
w(A.tX,[B.aNU,B.aNW,B.aOy,B.aOq,B.aOl,B.aJd,B.aQl,B.aWB,B.aWC,B.aXN,B.aYs,B.b_7])
w(A.uH,[B.b2r,B.bSY,B.cbb,B.c8k,B.c2c,B.bOe,B.bXS,B.c7V,B.c7W,B.c9D,B.bcG,B.bea])
w(A.BH,[B.bl7,B.blQ,B.bL6,B.bzQ])})()
A.pq(b.typeUniverse,JSON.parse('{"a0m":{"U":[],"q":[],"w":[]},"bVu":{"ac":["a0m"]},"aNU":{"U":[],"q":[],"w":[]},"aNW":{"U":[],"q":[],"w":[]},"aOy":{"U":[],"q":[],"w":[]},"aOq":{"U":[],"q":[],"w":[]},"aOl":{"U":[],"q":[],"w":[]},"brE":{"av":[],"q":[],"w":[]},"c9y":{"cI":[]},"b2r":{"ac":["aNU"]},"bSY":{"ac":["aNW"]},"cbb":{"ac":["aOy"]},"c8k":{"ac":["aOq"]},"c2c":{"ac":["aOl"]},"aJd":{"U":[],"q":[],"w":[]},"al3":{"U":[],"q":[],"w":[]},"bOe":{"ac":["aJd"]},"bOd":{"ac":["al3"]},"bl7":{"U":[],"q":[],"w":[]},"blQ":{"U":[],"q":[],"w":[]},"aM9":{"U":[],"q":[],"w":[]},"aWj":{"U":[],"q":[],"w":[]},"b5m":{"av":[],"q":[],"w":[]},"bSZ":{"ac":["aM9"]},"c7j":{"ac":["aWj"]},"aQl":{"U":[],"q":[],"w":[]},"amb":{"U":[],"q":[],"w":[]},"bXS":{"ac":["aQl"]},"bXT":{"ac":["amb"]},"bL6":{"U":[],"q":[],"w":[]},"bzQ":{"U":[],"q":[],"w":[]},"aWB":{"U":[],"q":[],"w":[]},"c7V":{"ac":["aWB"]},"aWC":{"U":[],"q":[],"w":[]},"aXN":{"U":[],"q":[],"w":[]},"c7W":{"ac":["aWC"]},"c9D":{"ac":["aXN"]},"aYs":{"U":[],"q":[],"w":[]},"bcG":{"ac":["aYs"]},"b_7":{"U":[],"q":[],"w":[]},"bea":{"ac":["b_7"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,J<f,@>,Q)"),j:w("O<~>(f,f?,J<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<J<f,@>>"),v:w("P<mR>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cI?>"),w:w("d7<atY>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pk"),C:w("bJl"),O:w("cw<f>"),B:w("iU<Q>"),V:w("N<bW>"),l:w("q"),q:w("yt"),y:w("Q"),z:w("@"),S:w("r"),X:w("as?"),g:w("yj?"),D:w("hZ?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bGz=new B.aJd(null)
D.bKk=new B.bl7(null)
D.bSC=new B.blQ(null)
D.dhi=new B.aNU(null)
D.dhk=new B.aNW(null)
D.di0=new B.aOy(null)
D.dhT=new B.aOq(null)
D.dhO=new B.aOl(null)
D.hSe=w([D.dhi,D.dhk,D.di0,D.dhT,D.dhO],x.p)
D.kw3=new A.mG(null,D.hSe,null,null)
D.dbW=new I.Gb(D.kw3,null)
D.cTm=new A.cH(1,C.au,D.dbW,null)
D.h34=w([M.CD,D.cTm],x.p)
D.c1R=new A.fZ(C.A,C.i,C.l,C.o,null,C.n,null,0,D.h34,null)
D.cw2=new B.aM9(null)
D.PP=new B.aMa(0,"paid")
D.cw5=new B.aMa(1,"doesNotAmortize")
D.cw6=new B.aMa(2,"horizonExceeded")
D.czj=new A.aT(null,C.a4t,C.U,null,x.c)
D.kXq=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.czD=new A.aT(null,D.kXq,C.U,null,x.r)
D.ayF=new A.bo(0,10,0,10)
D.dcg=new K.dM("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eb6=new B.aQl(null)
D.ebl=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ebG=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ed7=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.edq=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efl=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehu=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehT=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiZ=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejR=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekv=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jMr=new A.p(C.nT,"Contas e d\xedvidas")
D.jpv=new A.p(C.dz,"Impostos e patrim\xf3nio")
D.jn3=new A.p(C.oQ,"Procurar")
D.jhp=new A.p(C.hS,"Prefer\xeancias")
D.heM=w([S.anC,D.jMr,D.jpv,D.jn3,D.jhp],A.aB("P<+(ah,f)>"))
D.lgA=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cy2=new A.aT("weekly",D.lgA,C.U,null,x.r)
D.cxT=new A.aT("monthly",C.a4e,C.U,null,x.r)
D.cyq=new A.aT("yearly",C.byo,C.U,null,x.r)
D.hUo=w([D.cy2,D.cxT,D.cyq],x.I)
D.iSy=new B.bzQ(null)
D.j3d=new A.D(C.bL,C.hI,null)
D.l4n=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j4M=new A.D(C.m0,D.l4n,null)
D.kaK=new B.aWj(null)
D.kmC=new B.aWB(null)
D.kmD=new B.aWC(null)
D.ldB=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksq=new A.d4(D.ldB,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.loe=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksF=new A.d4(D.loe,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lex=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kth=new A.d4(D.lex,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l32=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.kts=new A.d4(D.l32,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l5V=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ktB=new A.d4(D.l5V,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.le1=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ktS=new A.d4(D.le1,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lgc=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ktV=new A.d4(D.lgc,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kO8=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktX=new A.d4(D.kO8,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kUc=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ku5=new A.d4(D.kUc,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kul=new B.aXN(null)
D.kz6=new B.aYs(null)
D.kK_=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kLl=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kLr=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kLZ=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kNE=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kOJ=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kPo=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kQX=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kR_=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kRB=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kSz=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kT2=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kTQ=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kU0=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kUN=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kVw=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kVF=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kW9=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kWX=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kXD=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.l_8=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.l_s=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l1k=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.lb7=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lbR=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lc3=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.ldT=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.leS=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lih=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.ljm=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lkY=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lkZ=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.lld=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lmU=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lmV=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ln1=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lnj=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lnm=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lnB=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.loY=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lpo=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lpX=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lqQ=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lrN=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lsB=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lud=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lw_=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lwU=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lxE=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lxK=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lCj=new A.cw("allocation-date",x.O)
D.lCl=new A.cw("allocation-value",x.O)
D.lCo=new A.cw("income-amount",x.O)
D.lCq=new A.cw("income-date",x.O)
D.lCp=new A.cw("income-name",x.O)
D.lCr=new A.cw("allocation-name",x.O)
D.lCt=new A.cw("income-received",x.O)
D.lCD=new A.cw("allocation-target",x.O)
D.lD3=new B.bL6(null)
D.lDo=new B.b_7(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lY6","kcN",()=>A.aN("dd/MM/yyyy",null))
w($,"m3L","kdo",()=>C.a2.$1$1(new B.ja0(),x.P))
w($,"m3M","kZk",()=>A.dr(new B.ja2(),x._))
w($,"m4o","kds",()=>C.a2.$1$1(new B.jde(),x.P))
w($,"m92","ke5",()=>C.a2.dL(0,new B.jI7(),x.P,x.N))
w($,"m94","l_o",()=>A.dr(new B.jIb(),x._))
w($,"mb3","keo",()=>C.a2.$1$1(new B.jNz(),x.P))
w($,"md3","keP",()=>C.a2.$1$1(new B.jYI(),x.P))
w($,"md4","l04",()=>A.dr(new B.jYK(),x.o))
w($,"md5","kuD",()=>$.Fu())
w($,"mdV","keU",()=>C.a2.$1$1(new B.k6Y(),x.E))
w($,"mdW","l0k",()=>A.dr(new B.k7_(),x.j))
w($,"mfl","l0G",()=>A.dr(new B.ka3(),x.u))})()};
(a=>{a["PAfQw+ori3zOUxKisHovr0muOrU="]=a.current})($__dart_deferred_initializers__);