((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lF8(d){var w=A.T(d),v=w.j("cA<1,J<f,@>>"),u=A.E(new A.cA(new A.N(d,new B.jNu(),w.j("N<1>")),new B.jNv(),v),v.j("F.E"))
C.b.a3(u,new B.jNw(new B.jNx()))
return u},
jNu:function jNu(){},
jNv:function jNv(){},
jNx:function jNx(){},
jNw:function jNw(d){this.a=d},
cic(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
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
kLW(d,e,f){var w,v,u,t,s,r,q,p=!0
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
if(f<=r)return new B.a9O(D.cw2,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9O(D.PO,t,v,u,q,0);++t}p=w===0
s=p?D.PO:D.cw3
return new B.a9O(s,p?0:1200,v,u,0,w)},
lI0(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jWd())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.eo(A.a([v,q,p,r],x.n),new B.jWe())||v>1e15||q>1e15||p>1e15)throw A.K(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dMU(v,q,(f+g*i*12)/100,p)},
aM4:function aM4(d,e){this.a=d
this.b=e},
a9O:function a9O(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dMU:function dMU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jWd:function jWd(){},
jWe:function jWe(){},
l6q(d){return new B.a0i(d,null)},
a0i:function a0i(d,e){this.c=d
this.a=e},
bVm:function bVm(){this.c=this.a=null},
fBQ:function fBQ(d){this.a=d},
brv:function brv(d,e){this.c=d
this.a=e},
c9r:function c9r(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ieh:function ieh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNO:function aNO(d){this.a=d},
b2k:function b2k(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f9H:function f9H(d,e){this.a=d
this.b=e},
f9J:function f9J(d){this.a=d},
f9I:function f9I(d,e){this.a=d
this.b=e},
f9K:function f9K(d,e){this.a=d
this.b=e},
aNQ:function aNQ(d){this.a=d},
bSQ:function bSQ(){this.d=$
this.c=this.a=null},
faM:function faM(d){this.a=d},
aOs:function aOs(d){this.a=d},
cb4:function cb4(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iyq:function iyq(){},
iyr:function iyr(d){this.a=d},
iyp:function iyp(){},
iys:function iys(d){this.a=d},
iyo:function iyo(){},
aOk:function aOk(d){this.a=d},
c8d:function c8d(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i7A:function i7A(d){this.a=d},
i7B:function i7B(d){this.a=d},
i7C:function i7C(d,e,f){this.a=d
this.b=e
this.c=f},
i7D:function i7D(d){this.a=d},
i7F:function i7F(d){this.a=d},
i7G:function i7G(d){this.a=d},
i7E:function i7E(){},
i7H:function i7H(d,e){this.a=d
this.b=e},
i7I:function i7I(d){this.a=d},
i7J:function i7J(d){this.a=d},
aOf:function aOf(d){this.a=d},
c24:function c24(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hKm:function hKm(d){this.a=d},
hKn:function hKn(d,e){this.a=d
this.b=e},
hKo:function hKo(){},
hKl:function hKl(){},
hKk:function hKk(d){this.a=d},
j9A:function j9A(){},
j9C:function j9C(){},
j9B:function j9B(d,e){this.a=d
this.b=e},
aJ7:function aJ7(d){this.a=d},
bO6:function bO6(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
er2:function er2(d){this.a=d},
er3:function er3(d){this.a=d},
eqZ:function eqZ(d,e,f){this.a=d
this.b=e
this.c=f},
er1:function er1(d){this.a=d},
er_:function er_(d){this.a=d},
er0:function er0(d){this.a=d},
erb:function erb(d,e){this.a=d
this.b=e},
er6:function er6(d){this.a=d},
er7:function er7(d){this.a=d},
era:function era(){},
er9:function er9(){},
er8:function er8(d){this.a=d},
er4:function er4(d,e){this.a=d
this.b=e},
er5:function er5(d,e){this.a=d
this.b=e},
akX:function akX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bO5:function bO5(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
eqY:function eqY(d){this.a=d},
eqS:function eqS(){},
eqT:function eqT(){},
eqU:function eqU(){},
eqV:function eqV(d){this.a=d},
eqW:function eqW(d){this.a=d},
eqX:function eqX(d,e){this.a=d
this.b=e},
jcO:function jcO(){},
bkZ:function bkZ(d){this.a=d},
ctO:function ctO(d){this.a=d},
ctR:function ctR(){},
ctQ:function ctQ(){},
ctP:function ctP(d,e,f){this.a=d
this.b=e
this.c=f},
ctT:function ctT(){},
ctS:function ctS(){},
ctN:function ctN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blH:function blH(d){this.a=d},
cxY:function cxY(){},
cxX:function cxX(){},
cxW:function cxW(){},
cxV:function cxV(){},
cgr(d){var w=A.YU(d)
return w==null||w>1e11?null:w},
b5f:function b5f(d,e,f){this.c=d
this.d=e
this.a=f},
fZ_:function fZ_(d){this.a=d},
fYZ:function fYZ(d){this.a=d},
aM3:function aM3(d){this.a=d},
bSR:function bSR(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
faP:function faP(){},
faO:function faO(d){this.a=d},
faN:function faN(){},
aWd:function aWd(d){this.a=d},
c7c:function c7c(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i0Y:function i0Y(){},
i0X:function i0X(d){this.a=d},
i0W:function i0W(){},
jHG:function jHG(){},
jHK:function jHK(){},
jHJ:function jHJ(d,e){this.a=d
this.b=e},
aQf:function aQf(d){this.a=d},
bXK:function bXK(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fXP:function fXP(d){this.a=d},
fXQ:function fXQ(d){this.a=d},
fXL:function fXL(d,e,f){this.a=d
this.b=e
this.c=f},
fXO:function fXO(d){this.a=d},
fXM:function fXM(d){this.a=d},
fXN:function fXN(d){this.a=d},
fY5:function fY5(d,e,f){this.a=d
this.b=e
this.c=f},
fXX:function fXX(d,e){this.a=d
this.b=e},
fXY:function fXY(d){this.a=d},
fXZ:function fXZ(d,e){this.a=d
this.b=e},
fXW:function fXW(d,e){this.a=d
this.b=e},
fY_:function fY_(d){this.a=d},
fXV:function fXV(d){this.a=d},
fY0:function fY0(d,e){this.a=d
this.b=e},
fXU:function fXU(d,e){this.a=d
this.b=e},
fY3:function fY3(){},
fY2:function fY2(){},
fY1:function fY1(d){this.a=d},
fY4:function fY4(){},
fXR:function fXR(d){this.a=d},
fXS:function fXS(d,e){this.a=d
this.b=e},
fXT:function fXT(d,e){this.a=d
this.b=e},
am4:function am4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXL:function bXL(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fYe:function fYe(d){this.a=d},
fY7:function fY7(){},
fY8:function fY8(d){this.a=d},
fY9:function fY9(){},
fYa:function fYa(d){this.a=d},
fY6:function fY6(d,e){this.a=d
this.b=e},
fYb:function fYb(d){this.a=d},
fYc:function fYc(d){this.a=d},
fYd:function fYd(d,e){this.a=d
this.b=e},
bKY:function bKY(d){this.a=d},
ecj:function ecj(){},
eci:function eci(d){this.a=d},
ecg:function ecg(d){this.a=d},
ech:function ech(){},
jN1:function jN1(){},
bzH:function bzH(d){this.a=d},
dpL:function dpL(d){this.a=d},
dpO:function dpO(){},
dpN:function dpN(d){this.a=d},
dpK:function dpK(d){this.a=d},
dpM:function dpM(){},
jYa:function jYa(){},
jYc:function jYc(){},
jYb:function jYb(d,e){this.a=d
this.b=e},
aWv:function aWv(d){this.a=d},
c7O:function c7O(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i5v:function i5v(d){this.a=d},
i5w:function i5w(d){this.a=d},
i5E:function i5E(){},
i5D:function i5D(d){this.a=d},
i5z:function i5z(d){this.a=d},
i5C:function i5C(d,e){this.a=d
this.b=e},
i5A:function i5A(d,e,f){this.a=d
this.b=e
this.c=f},
i5x:function i5x(d){this.a=d},
i5B:function i5B(d){this.a=d},
i5y:function i5y(d,e){this.a=d
this.b=e},
aWw:function aWw(d){this.a=d},
c7P:function c7P(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i5I:function i5I(d){this.a=d},
i5H:function i5H(){},
i5J:function i5J(d){this.a=d},
i5G:function i5G(){},
i5K:function i5K(d,e,f){this.a=d
this.b=e
this.c=f},
i5F:function i5F(d,e){this.a=d
this.b=e},
i5L:function i5L(d){this.a=d},
aXH:function aXH(d){this.a=d},
c9w:function c9w(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
ieW:function ieW(d){this.a=d},
ieX:function ieX(d){this.a=d},
if0:function if0(d){this.a=d},
ieY:function ieY(d){this.a=d},
ieV:function ieV(d,e){this.a=d
this.b=e},
ieZ:function ieZ(d){this.a=d},
ieU:function ieU(){},
if_:function if_(d){this.a=d},
ieT:function ieT(d,e){this.a=d
this.b=e},
k6q:function k6q(){},
k6s:function k6s(){},
k6r:function k6r(d,e){this.a=d
this.b=e},
aYm:function aYm(d){this.a=d},
bcx:function bcx(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
iz4:function iz4(d){this.a=d},
iz5:function iz5(d){this.a=d},
iz3:function iz3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iz2:function iz2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iyX:function iyX(){},
iyY:function iyY(d,e){this.a=d
this.b=e},
iyW:function iyW(d,e){this.a=d
this.b=e},
iyZ:function iyZ(){},
iz_:function iz_(){},
iz0:function iz0(d){this.a=d},
iz1:function iz1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
izg:function izg(d,e){this.a=d
this.b=e},
izj:function izj(){},
izi:function izi(d){this.a=d},
iza:function iza(d){this.a=d},
izh:function izh(d,e,f){this.a=d
this.b=e
this.c=f},
izb:function izb(){},
izc:function izc(){},
izd:function izd(d){this.a=d},
ize:function ize(d){this.a=d},
iz9:function iz9(d,e){this.a=d
this.b=e},
izf:function izf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iz6:function iz6(d,e){this.a=d
this.b=e},
iz7:function iz7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iz8:function iz8(d,e,f){this.a=d
this.b=e
this.c=f},
k9w:function k9w(){},
k9v:function k9v(d){this.a=d},
b_0:function b_0(d){this.a=d},
be1:function be1(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iRw:function iRw(d){this.a=d},
iRx:function iRx(d){this.a=d},
iRy:function iRy(d){this.a=d},
iRz:function iRz(d){this.a=d},
iRC:function iRC(){},
iRB:function iRB(){},
iRA:function iRA(){},
iRD:function iRD(d,e){this.a=d
this.b=e},
lxF(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jY7(A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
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
if(A.e4(t)===7)t=t.aN(864e8)}else t=A.jY7(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aM4.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9O.prototype={
gbs(d){return this.a}}
B.dMU.prototype={}
B.a0i.prototype={
N(){return new B.bVm()}}
B.bVm.prototype={
ap(){this.az()
I.HL()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u5,A.as(u,!1,u,u,u,u,u,u,u,u,C.bW,u,u,u,u,new B.fBQ(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.hes[w]
s.push(new A.d8(v.b,u,A.aK(v.a,u,u,u),u))}return new I.Ga(new A.ld(5,t,A.aD(A.aG(r,u,u,A.lV(u,!0,u,s),u,u,u,u,u,D.lxh),u,D.c1O,u,u),u),u)}}
B.brv.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.ky(w,w,w,new B.c9r(this.c,v.ax.b,u,w),C.bC),w)}}
B.c9r.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jl)
v=C.b.aV(j,C.fu)-w
u=new B.ieh(k,e,w,v===0?1:v)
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
if(q!=null)s.jS(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.Uv(n)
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
B.aNO.prototype={
N(){return new B.b2k(A.a([],x.t))}}
B.b2k.prototype={
abc(d){return this.cT1(d)},
cT1(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$abc=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.eg(),x.C).uP(d),$async$abc)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a_("/transactions/new",o,x.X),$async$abc)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.ksP)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$abc,v)},
ap(){this.az()
this.arj()},
arj(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$arj=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$arj)
case 7:p=e
if(r.c!=null)r.k(new B.f9H(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.am(k)
I.aoq("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$arj,v)},
acM(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acM=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.kt_)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.f9J(t),s,null,!0,!0,x.P),$async$acM)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acM)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ktD)
case 1:return A.k(u,v)}})
return A.l($async$acM,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="\u2022\u2022\u2022\u2022",k="expected_income",j=this.gv(),i=$.hq(),h=x.b,g=A.a0(j.p(i.$1("finlab10_free_money"),h)),f=A.a0(j.p(i.$1("finlab10_balance_history"),h)),e=A.a0(j.p(i.$1("finlab10_top_expenses"),h))
h=A.a([],x.n)
j=E.bO(f==null?m:J.o(f,"points"))
i=j.length
w=0
for(;w<j.length;j.length===i||(0,A.t)(j),++w){v=J.o(j[w],"balance")
if(!(typeof v=="number")){v=A.ae(A.d(v==null?"":v))
if(v==null)v=0}h.push(v)}if(g==null)j=C.c4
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
u=A.G(A.a([i,new K.dM("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.R,C.bym,new B.brv(h,m)],u),C.t,m,C.i,C.l,0,C.n)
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
p=o==null?"":$.kcf().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.aa(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f9K(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bAY)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bp("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lCW,D.iSd,new E.bp("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bp("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cw(!1,C.M,m,C.jT,m,m,D.l0S,m,m,m,$.rl().a?m:this.gd1h(),m,m),m,m),D.km9,D.kma,D.ktT],i))}}
B.aNQ.prototype={
N(){return new B.bSQ()}}
B.bSQ.prototype={
D(d){return H.hK(A.a([D.lCB,new E.bp("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.faM(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bKh,D.cw_,D.bSz],x.p))}}
B.aOs.prototype={
N(){var w=$.a2()
return new B.cb4(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cb4.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.B(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iyq())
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
r.push(A.aa(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.ua,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kcf().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dbX)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a0(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kyE,new E.bp("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bp("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iyr(l),140,k),new G.cK("Idade",u,k,new B.iys(l),90,k),new K.dM(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eaM,D.bGx,Q.boT,D.kah],s))}}
B.aOk.prototype={
N(){var w=x.t
return new B.c8d(new A.Z(C.N,$.a2()),A.a([],w),A.a([],w))}}
B.c8d.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7P(d){return this.cBl(d)},
cBl(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7P=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i7A(r))
w=1
break}r.k(new B.i7B(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").au(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiC("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bI(0,"transaction_date",!1).cQ(12),$async$a7P)
case 7:o=f
k=q.H("accounts").au(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.al(k.ak("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cQ(6),$async$a7P)
case 8:n=f
if(r.c!=null)r.k(new B.i7C(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.am(h)
I.aoq("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i7D(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7P,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mn(new A.N(P.Ej,new B.i7F(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bW,j,j,j,j,j,j,k.z?D.j2T:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i7G(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bi],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHK,j,j,j,j,j,new B.i7H(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bp("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JC,j,j,j,j,j,new B.i7I(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bp("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aW(A.d(n==null?"":n))
n=m==null?"":$.kcf().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i7J(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bp("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ar2)
return H.hK(i)}}
B.aOf.prototype={
N(){return new B.c24(new A.Z(C.N,$.a2()))}}
B.c24.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dq(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bp("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cw(!1,C.M,u,C.acM,u,u,C.bz8,u,u,u,new B.hKm(d),u,u),u,u),new E.bp("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a6(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.adY,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jZ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.as(u,!1,u,u,u,u,u,u,u,u,C.iy,u,u,u,u,new B.hKn(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bp("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iU($.bx(),new B.hKo(),u,u,x.B),u,u)],w))}}
B.aJ7.prototype={
N(){return new B.bO6()}}
B.bO6.prototype={
gV0(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.To(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dk().a&&!$.HO().a}}return v},
a4Q(d,e,f,g){return this.deR(d,e,f,g)},
deR(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4Q=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gV0()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.er2(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kYI(),x._).$3(d,f,g),$async$a4Q)
case 7:p=$.kcR()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktp)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.er3(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4Q,v)},
UM(d){return this.cte(d)},
cte(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gV0()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.eqZ(t,d,r),s,null,!0,!0,x.P),$async$UM)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4Q(r.a,q,p,!1),$async$UM)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UM,v)},
a4P(d,e){return this.d_E(0,e)},
d_E(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4P=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gV0()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.er1(e),s,null,!0,!0,x.y),$async$a4P)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4Q(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4P)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4P,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.kcR(),x.b)
return A.o7(new A.CW(A.a([$.rl(),$.bx(),$.Dk(),$.HO()],x.U)),new B.erb(this,w),null)}}
B.akX.prototype={
N(){return new B.bO5(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bO5.prototype={
gaM6(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bI()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaYf(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bI()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaM7(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bI()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gans(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bI()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaM6(),t.gaYf(),t.gaM7(),t.gans()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iU($.bx(),new B.eqY(this),null,null,x.B)}}
B.bkZ.prototype={
a58(d,e,f,g){return this.cSG(0,e,f,g)},
cSG(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a58=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.eg(),x.C).uP(g),$async$a58)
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
return A.e(A.ao(e).a_("/transactions/new",p,x.X),$async$a58)
case 8:l=$.kcV()
if(f.e==null)A.W(A.ab(y.b))
f.gag().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.ksc)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a58,v)},
aj(d,e){var w=null,v=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.ctO(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bp("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.kcV(),x.b),new B.ctP(this,d,e),new B.ctQ(),new B.ctR(),!1,!0,!1,x.P,x.l),v,w)}}
B.blH.prototype={
aj(d,e){return new E.bp("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cxW(),new B.cxX(),new B.cxY(),!1,!0,!1,x.P,x.l),null,null)}}
B.b5f.prototype={
D(d){return A.lR(new B.fZ_(this))}}
B.aM3.prototype={
N(){var w=$.a2()
return new B.bSR(new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w))}}
B.bSR.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cgr(r.a.a),p=t.e,o=B.cic(p.a.a,1e4,0),n=t.f,m=B.cgr(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kLW(o,q,m):s,i=k?B.kLW(o,q,m*2):s,h=new B.faP()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b5f(A.a([new A.bJ(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bJ(["debt-rate","TAN anual (%)",p,w]),new A.bJ(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.faO(t),s)],u)
if(j==null||i==null)v.push(D.j4r)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PO&&i.a===D.PO){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cO(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lov)
return new E.bp("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aWd.prototype={
N(){var w=$.a2()
return new B.c7c(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7c.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cgr(m.a.a),k=q.e,j=B.cgr(k.a.a),i=q.x,h=B.cgr(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.cic(a0.a.a,1e4,-9900),a2=q.w,a3=B.cic(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lI0(a1,a3,l,j,h,d)}catch(w){if(A.am(w) instanceof A.rp)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i0Y()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b5f(A.a([new A.bJ(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bJ(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bJ(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bJ(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bJ(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bJ(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i0X(q),p),C.bi],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kVc)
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
i.push(D.kLw)
return new E.bp("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQf.prototype={
N(){return new B.bXK()}}
B.bXK.prototype={
gX_(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.To(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rl().a&&!$.Dk().a&&!$.HO().a}}return v},
a9c(d,e,f,g){return this.d26(d,e,f,g)},
d26(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9c=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gX_()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fXP(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kZM(),x._).$3(d,f,g),$async$a9c)
case 7:p=$.kdy()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.kts)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fXQ(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9c,v)},
X0(d){return this.ctn(d)},
ctn(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$X0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gX_()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.fXL(t,d,r),s,null,!0,!0,x.P),$async$X0)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9c(r.a,q,p,!1),$async$X0)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X0,v)},
a9b(d,e){return this.d_H(0,e)},
d_H(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9b=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gX_()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.fXO(e),s,null,!0,!0,x.y),$async$a9b)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9c(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9b)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9b,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fs(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o7(new A.CW(A.a([$.bx(),$.rl(),$.Dk(),$.HO()],x.U)),new B.fY5(this,v,w),null)}}
B.am4.prototype={
N(){return new B.bXL(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bXL.prototype={
gaSI(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bI()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSG(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bI()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSF(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bI()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaWg(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bI()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSH(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSI(),t.gaSG(),t.gaSF(),t.gaWg()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJQ(d){var w=C.c.C(d),v=A.aW(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iU($.bx(),new B.fYe(this),null,null,x.B)}}
B.bKY.prototype={
aj(d,e){return new E.bp("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.ech(),new B.eci(e),new B.ecj(),!1,!0,!1,x.P,x.l),null,null)}}
B.bzH.prototype={
aj(d,e){var w=null,v=e.p($.kdQ(),x.b),u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.dpL(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bp("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.dpM(),new B.dpN(e),new B.dpO(),!1,!0,!1,x.P,x.l),u,w)}}
B.aWv.prototype={
N(){return new B.c7O()}}
B.c7O.prototype={
acY(d,e){return this.d29(d,e)},
d29(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acY=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdj()||$.rl().a||$.Dk().a||$.HO().a){w=1
break}q.k(new B.i5v(q))
t=4
w=7
return A.e(n.n(0,$.l_p(),x.o).$3(m.a,d,e),$async$acY)
case 7:p=$.keg()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.krY)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i5w(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acY,v)},
D(d){var w=this.gv()
return new E.bp("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.keg(),x.b),new B.i5C(this,w.p($.aQ(),x.D)),new B.i5D(this),new B.i5E(),!1,!0,!1,x.P,x.l),null,null)}}
B.aWw.prototype={
N(){var w=$.a2()
return new B.c7P(new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7P.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.ku4(),x.k),o=s.w,n=A.YU(o.a.a),m=s.x,l=A.YU(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kPg(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i5I(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i5J(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i5K(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.m_,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cu(C.mZ,D.lxb,new B.i5L(d),r))
return new E.bp("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXH.prototype={
N(){return new B.c9w(new A.Z(C.N,$.a2()))}}
B.c9w.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oX(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A9
a4=J.ay(a4,new B.ieW(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.ieX(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YU(d.w.a.a):A.o2(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.if0(A.cO(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.ku4(),n)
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
J.bn(u,s,B.lxF(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.czA],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.eiE,l,!0,!0,k,new A.cv("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.ieY(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kOW)
if(!q)a4.push(D.leo)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c9(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.ax,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.ieZ(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SP,d.y,!0,!0,D.hU3,a0,new B.if_(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.cv("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bp("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYm.prototype={
N(){return new B.bcx()}}
B.bcx.prototype={
Z3(d,e){return this.deS(d,e)},
deS(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Z3=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.iz4(q))
t=4
w=7
return A.e(n.n(0,$.l_F(),x.j).$3(m.a,d,e),$async$Z3)
case 7:p=$.kel()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.kt8)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iz5(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Z3,v)},
Z2(d){return this.cdy(0)},
cdy(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Z2=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m={}
l=u.gv()
k=$.aQ()
j=x.D
i=l.n(0,k,j)
h=i==null?null:i.a
i=$.a2()
t=new A.Z(C.N,i)
s=u.w
if(s==null)s=A.u(new A.B(Date.now(),0,!1))
r=new A.Z(new A.ai(""+s,C.G,C.F),i)
q=new A.Z(C.N,i)
m.a="Sa\xfade"
s=u.c
s.toString
p=x.P
o=A.kwN(null,null,C.e8,!0,null,new B.iz3(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a4(s,!1).cl(o,p),$async$Z2)
case 2:n=f
w=3
return A.e(o.at.a,$async$Z2)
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
return A.e(u.Z3(null,n),$async$Z2)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Z2,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kel(),x.m),s=u.p($.aQ(),x.D)
return new E.bp("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iU($.rl(),new B.izg(w,s),v,v,x.B),A.bm(t,new B.izh(w,d,s),new B.izi(w),new B.izj(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.b_0.prototype={
N(){return new B.be1(new A.Z(C.N,$.a2()))}}
B.be1.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aAv(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAv=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iRw(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iRx(q))
t=4
o=l.n(0,$.l00(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aAv)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gag().a7(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ktu)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iRy(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iRz(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAv,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iRA(),new B.iRB(),new B.iRC(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c9(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.ax,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rl().a?v:w.gder()
return new E.bp("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bi,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aL,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bp(A,q?)","Q(bW)","akX(A)","q(f,a9O)","am4(A)"])
B.jNu.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jNv.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:250}
B.jNx.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5508}
B.jNw.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jWd.prototype={
$1(d){return d<0||d>1e11},
$S:57}
B.jWe.prototype={
$1(d){return isFinite(d)},
$S:83}
B.fBQ.prototype={
$0(){return A.ao(this.a).a_("/finlab/hub",null,x.X)},
$S:0}
B.ieh.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:901}
B.f9H.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.f9J.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.w5(new B.f9I(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rT(r,D.lbB)},
$S:105}
B.f9I.prototype={
$0(){A.a4(this.a,!1).U(this.b)
return null},
$S:0}
B.f9K.prototype={
$0(){return this.a.abc(A.d(J.o(this.b,"id")))},
$S:0}
B.faM.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lvx
if(k.length===0)return D.kV3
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
B.iyq.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1405}
B.iyr.prototype={
$0(){return this.a.k(new B.iyp())},
$S:0}
B.iyp.prototype={
$0(){},
$S:0}
B.iys.prototype={
$0(){return this.a.k(new B.iyo())},
$S:0}
B.iyo.prototype={
$0(){},
$S:0}
B.i7A.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i7B.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i7C.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.i7D.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i7F.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i7G.prototype={
$1(d){var w=this.a
w.k(new B.i7E())
w.a7P(d)},
$S:3}
B.i7E.prototype={
$0(){},
$S:0}
B.i7H.prototype={
$0(){var w=this.b
return A.ao(this.a).a_(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i7I.prototype={
$0(){return A.ao(this.a).a_("/accounts",null,x.X)},
$S:0}
B.i7J.prototype={
$0(){return A.ao(this.a).a_("/transactions",null,x.X)},
$S:0}
B.hKm.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hKn.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.L0(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aqb)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hKo.prototype={
$3(d,e,f){var w=null
return A.dS(C.H,w,w,new B.hKl(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:467}
B.hKl.prototype={
$1(d){return R.civ(d).bU(new B.hKk(d),x.y)},
$S:4}
B.hKk.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:976}
B.j9A.prototype={
$1(d){return this.bRY(d)},
bRY(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fs(),x.k)
if(d.p($.To(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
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
$S:106}
B.j9C.prototype={
$1(d){return new B.j9B(d.p($.ag(),x.A),d)},
$S:1518}
B.j9B.prototype={
$3(d,e,f){return this.bRZ(d,e,f)},
$C:"$3",
$R:3,
bRZ(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1519}
B.er2.prototype={
$0(){return this.a.w=!0},
$S:0}
B.er3.prototype={
$0(){return this.a.w=!1},
$S:0}
B.eqZ.prototype={
$1(d){return new B.akX(this.b,this.c.e,this.a.gv().n(0,$.Fs(),x.k),null)},
$S:z+3}
B.er1.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.er_(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.er0(d),w,w)],x.p),w,v,w,D.lmz)},
$S:6}
B.er_.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.er0.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.erb.prototype={
$2(d,e){var w=null,v=this.a,u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.er6(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.as(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gV0()?new B.er7(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bp("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.er8(v),new B.er9(),new B.era(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.er6.prototype={
$0(){var w=this.a.gv(),v=$.kcR()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.er7.prototype={
$0(){return this.a.UM(null)},
$S:0}
B.era.prototype={
$0(){return C.c4},
$S:73}
B.er9.prototype={
$2(d,e){return D.lms},
$S:43}
B.er8.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.z7("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lmU)
f.push(D.lwr)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.an(!1,D.lpu,m,m,!0,m,m,v.gV0()?new B.er4(v,t):m,m,m)
r.push(new A.nb(C.O,C.T,0,0,C.X,A.a([s,A.an(!1,D.l__,m,m,!0,m,m,v.gV0()?new B.er5(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayE,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:104}
B.er4.prototype={
$0(){return this.a.UM(this.b)},
$S:0}
B.er5.prototype={
$0(){return this.a.a4P(0,this.b)},
$S:0}
B.eqY.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c6(A.iv(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaM6(),D.ecN,w,!1,w,w,w,D.lBZ,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqS()),A.bw(!0,w,!1,w,v.gaYf(),D.eh9,w,!1,w,w,w,D.lCa,C.ax,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqT()),A.bw(!0,w,!1,w,v.gaM7(),A.c9(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lBT,C.ax,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqU()),A.bw(!0,w,!1,w,v.gans(),D.ehy,w,!1,w,w,w,D.lBR,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqV(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.A)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.eqW(d),w,w),A.aY(C.b6,w,new B.eqX(v,d),w)],s),w,u,w,t)},
$S:1520}
B.eqS.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:21}
B.eqT.prototype={
$1(d){return B.cic(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:21}
B.eqU.prototype={
$1(d){var w=A.YU(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.eqV.prototype={
$1(d){var w=this.a,v=w.gans(),u=A.aW(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:21}
B.eqW.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.eqX.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().ha())return
w=C.c.C(q.gaM6().a.a)
v=B.cic(q.gaYf().a.a,1e4,0)
v.toString
u=A.YU(q.gaM7().a.a)
u.toString
t=q.a.d
s=C.c.C(q.gans().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a4(this.b,!1).U(q)},
$S:0}
B.jcO.prototype={
$1(d){return this.bS9(d)},
bS9(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fs(),x.k)
if(d.p($.To(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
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
$S:106}
B.ctO.prototype={
$0(){var w=this.a,v=$.kcV()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ctR.prototype={
$0(){return C.c4},
$S:73}
B.ctQ.prototype={
$2(d,e){return D.kTn},
$S:43}
B.ctP.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.ctT()
u=new B.ctS()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kUk)
s.push(D.lrk)
if(w.length===0)s.push(D.lqn)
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
s.push(new A.D(D.ayE,A.G(A.a([l,k,i,A.an(!1,D.kQx,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.ctN(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:198}
B.ctT.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xu(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J3("pt_PT",e).m(w)},
$S:5513}
B.ctS.prototype={
$1(d){var w=A.aW(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:84}
B.ctN.prototype={
$0(){var w=this
return w.a.a58(0,w.b,w.c,A.a9(J.o(w.d,"id")))},
$S:0}
B.cxY.prototype={
$0(){return C.c4},
$S:73}
B.cxX.prototype={
$2(d,e){return D.lkw},
$S:43}
B.cxW.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lF8(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kKT
w=C.b.aH(l,new B.cxV())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.lbo)
if(w)v.push(D.kS6)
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
$S:198}
B.cxV.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fZ_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cv(n,s),k,C.im,k,k,k,1,k,k,l,"\u2022",k,new B.fYZ(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:437}
B.fYZ.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.faP.prototype={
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
B.faO.prototype={
$0(){return this.a.k(new B.faN())},
$S:0}
B.faN.prototype={
$0(){},
$S:0}
B.i0Y.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5514}
B.i0X.prototype={
$0(){return this.a.k(new B.i0W())},
$S:0}
B.i0W.prototype={
$0(){},
$S:0}
B.jHG.prototype={
$2(d,e){return this.bU3(d,e)},
bU3(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fs(),x.k)
if(d.p($.To(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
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
B.jHK.prototype={
$1(d){return new B.jHJ(d.p($.ag(),x.A),d)},
$S:1518}
B.jHJ.prototype={
$3(d,e,f){return this.bU4(d,e,f)},
$C:"$3",
$R:3,
bU4(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1519}
B.fXP.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fXQ.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fXL.prototype={
$1(d){return new B.am4(this.b,this.c.e,this.a.gv().n(0,$.Fs(),x.k),null)},
$S:z+5}
B.fXO.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.fXM(d),w,w),A.an(!1,C.hK,w,w,!0,w,w,new B.fXN(d),w,w)],x.p),w,v,w,D.kZG)},
$S:6}
B.fXM.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.fXN.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.fY5.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.as(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fXX(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.as(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gX_()?new B.fXY(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.an(!1,D.kR8,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fXZ(r,w):s,s,s)
u=A.an(!1,C.arR,s,s,!0,s,s,new B.fY_(r),s,s)
return new E.bp("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.an(!1,D.lmr,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fY0(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.kdy().$1(t.b),x.b),new B.fY1(r),new B.fY2(),new B.fY3(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fXX.prototype={
$0(){var w=this.a.gv(),v=$.kdy().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.fXY.prototype={
$0(){return this.a.X0(null)},
$S:0}
B.fXZ.prototype={
$0(){var w=this.a
return w.k(new B.fXW(w,this.b))},
$S:0}
B.fXW.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fY_.prototype={
$0(){var w=this.a
return w.k(new B.fXV(w))},
$S:0}
B.fXV.prototype={
$0(){return this.a.w=null},
$S:0}
B.fY0.prototype={
$0(){var w=this.a
return w.k(new B.fXU(w,this.b))},
$S:0}
B.fXU.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fY3.prototype={
$0(){return C.c4},
$S:73}
B.fY2.prototype={
$2(d,e){return D.kSA},
$S:43}
B.fY1.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fY4(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kVH)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qO,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fXR(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.an(!1,D.ln8,i,i,!0,i,i,t.gX_()?new B.fXS(t,n):i,i,i)
q.push(new A.D(C.mR,A.G(A.a([l,k,m,new A.nb(C.O,C.T,0,0,C.X,A.a([j,A.an(!1,D.kJx,i,i,!0,i,i,t.gX_()?new B.fXT(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.ls8)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:104}
B.fY4.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xu(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J3("pt_PT",e).m(v)},
$S:5515}
B.fXR.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fXS.prototype={
$0(){return this.a.X0(this.b)},
$S:0}
B.fXT.prototype={
$0(){return this.a.a9b(0,this.b)},
$S:0}
B.fYe.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSI(),D.eka,n,!1,n,n,n,D.lBX,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fY7())
v=A.bw(!0,n,!1,n,m.gaSG(),D.ebl,n,!1,n,n,n,D.lBY,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fY8(m))
u=A.bw(!0,n,!1,n,m.gaSF(),A.c9(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lBW,C.ax,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fY9())
t=m.gaSH()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c6(A.iv(n,A.G(A.a([l,w,v,u,A.bX(D.ejw,t,!0,!0,s,n,new B.fYa(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaWg(),D.eb0,n,!1,n,n,n,D.lC0,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fYb(m)),D.lkL],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.A)
return A.bc(A.a([A.an(!1,C.a1,n,n,!0,n,n,new B.fYc(d),n,n),A.aY(C.b6,n,new B.fYd(m,d),n)],r),n,s,n,k)},
$S:1520}
B.fY7.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:21}
B.fY8.prototype={
$1(d){var w=d==null?"":d
return this.a.bJQ(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:21}
B.fY9.prototype={
$1(d){var w=A.YU(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.fYa.prototype={
$1(d){var w=this.a
return w.k(new B.fY6(w,d))},
$S:5}
B.fY6.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSH():v},
$S:0}
B.fYb.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJQ(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:21}
B.fYc.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.fYd.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().ha())return
w=C.c.C(p.gaSI().a.a)
v=C.c.C(p.gaSG().a.a)
u=A.YU(p.gaSF().a.a)
u.toString
t=p.gaSH()
s=p.a.d
r=C.c.C(p.gaWg().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a4(this.b,!1).U(p)},
$S:0}
B.ecj.prototype={
$0(){return C.c4},
$S:73}
B.eci.prototype={
$2(d,e){var w=null
return A.G(A.a([D.laF,A.an(!1,C.jH,w,w,!0,w,w,new B.ecg(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:461}
B.ecg.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ech.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aW(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lmR)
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
$S:104}
B.jN1.prototype={
$1(d){return this.bUQ(d)},
bUQ(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fs(),x.k)
if(d.p($.To(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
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
$S:106}
B.dpL.prototype={
$0(){var w=this.a,v=$.kdQ()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpO.prototype={
$0(){return C.c4},
$S:73}
B.dpN.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kKZ,A.an(!1,C.jH,w,w,!0,w,w,new B.dpK(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:461}
B.dpK.prototype={
$0(){var w=this.a,v=$.kdQ()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpM.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.liU)
v.push(A.bd(C.T,A.a([new F.oB("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oB("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oB("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.a9(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:198}
B.jYa.prototype={
$1(d){return this.bVE(d)},
bVE(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
$S:106}
B.jYc.prototype={
$1(d){return new B.jYb(d.p($.ag(),x.A),d)},
$S:5516}
B.jYb.prototype={
$3(d,e,f){return this.bVF(d,e,f)},
$C:"$3",
$R:3,
bVF(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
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
$S:5517}
B.i5v.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i5w.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i5E.prototype={
$0(){return C.c4},
$S:73}
B.i5D.prototype={
$2(d,e){var w=null
return A.G(A.a([D.ltL,A.an(!1,C.jH,w,w,!0,w,w,new B.i5z(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:461}
B.i5z.prototype={
$0(){var w=this.a.gv(),v=$.keg()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.i5C.prototype={
$1(d){return A.o7(new A.CW(A.a([$.rl(),$.Dk(),$.HO()],x.U)),new B.i5A(this.a,this.b,d),null)},
$S:5518}
B.i5A.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdj())===!0&&!$.rl().a&&!$.Dk().a&&!$.HO().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.ldq,k,g?new B.i5x(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i5B(A.cO(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kXa)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i5y(r,q):k
v.push(A.jV(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:176}
B.i5x.prototype={
$0(){return this.a.acY(null,null)},
$S:0}
B.i5B.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:609}
B.i5y.prototype={
$1(d){return this.a.acY(this.b,d)},
$S:4}
B.i5I.prototype={
$1(d){return this.a.k(new B.i5H())},
$S:3}
B.i5H.prototype={
$0(){},
$S:0}
B.i5J.prototype={
$1(d){return this.a.k(new B.i5G())},
$S:3}
B.i5G.prototype={
$0(){},
$S:0}
B.i5K.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jY7(u.c,6)
t=u.c
w=2
return A.e(A.ek(u.b,A.fn(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.bb,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i5F(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i5F.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i5L.prototype={
$0(){return A.ao(this.a).a_("/goals",null,x.X)},
$S:0}
B.ieW.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:120}
B.ieX.prototype={
$1(d){return d.a===this.a.x},
$S:120}
B.if0.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.ieY.prototype={
$1(d){var w=this.a
return w.k(new B.ieV(w,d))},
$S:5}
B.ieV.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ieZ.prototype={
$1(d){return this.a.k(new B.ieU())},
$S:3}
B.ieU.prototype={
$0(){},
$S:0}
B.if_.prototype={
$1(d){var w=this.a
return w.k(new B.ieT(w,d))},
$S:5}
B.ieT.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k6q.prototype={
$1(d){return this.bVW(d)},
bVW(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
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
B.k6s.prototype={
$1(d){return new B.k6r(d.p($.ag(),x.A),d)},
$S:5519}
B.k6r.prototype={
$3(d,e,f){return this.bVX(d,e,f)},
$C:"$3",
$R:3,
bVX(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
return A.e(r.H("finlab_tax_docs").aB(0,f).O("wallet_id",d).O("id",e).au(0,"id"),$async$$3)
case 6:if(p.aJ(h)!==1)throw A.K(A.ab("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5520}
B.iz4.prototype={
$0(){return this.a.x=!0},
$S:0}
B.iz5.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iz3.prototype={
$1(d){var w=this
return new A.eJ(new B.iz2(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.iz2.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.ef0,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iyX()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c6(A.iv(q,A.G(A.a([n,A.bX(C.SK,l,!0,!1,k,q,new B.iyY(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.K1,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iyZ()),A.bw(!0,q,!1,q,v,D.ed5,q,!1,q,q,q,q,C.ax,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iz_())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.A)
return A.bc(A.a([A.an(!1,C.a1,q,q,!0,q,q,new B.iz0(d),q,q),A.aY(C.b6,q,new B.iz1(m,p,d,o,w,v),q)],s),q,k,q,D.lkv)},
$S:31}
B.iyX.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:21}
B.iyY.prototype={
$1(d){return this.b.$1(new B.iyW(this.a,d))},
$S:5}
B.iyW.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.iyZ.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:21}
B.iz_.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:21}
B.iz0.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.iz1.prototype={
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
B.izg.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdj())!==!0}if(v)v=w
else{v=this.a
v=v.gd92(v)}return A.mA(!1,C.M,w,C.az,w,w,D.lhP,w,w,w,v,w,w)},
$S:5521}
B.izj.prototype={
$0(){return C.c4},
$S:73}
B.izi.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kOg,A.an(!1,C.jH,w,w,!0,w,w,new B.iza(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:461}
B.iza.prototype={
$0(){var w=this.a.gv(),v=$.kel()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.izh.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.cd(d,new B.izb(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a3(e,new B.izc())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.izd(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.czg],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iO(C.a4r,!1,!1,g,new B.ize(f),i,w,h)],u)
if(v.length===0)h.push(D.kQu)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dY,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iU($.rl(),new B.izf(f,t,o,q),i,i,p),C.bf],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:139}
B.izb.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:649}
B.izc.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.izd.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.ize.prototype={
$1(d){var w=this.a
return w.k(new B.iz9(w,d))},
$S:33}
B.iz9.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.izf.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdj())!==!0}o=o?q:new B.iz6(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.H(v.h(w,"done"),!0)?C.aED:C.aEE,q,q,q)
o=A.cu(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cu(C.oW,D.kNb,u?q:new B.iz7(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdj())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.as(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.iz8(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d4,C.O,0,8)},
$S:5522}
B.iz6.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Z3(A.d(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.iz7.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdj()
return A.bhJ(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.iz8.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.chM(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.Z3(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.B(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k9w.prototype={
$1(d){return new B.k9v(d)},
$S:5523}
B.k9v.prototype={
$2(d,e){return this.bWf(d,e)},
bWf(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:485}
B.iRw.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iRx.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iRy.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iRz.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iRC.prototype={
$0(){return C.c4},
$S:73}
B.iRB.prototype={
$2(d,e){return D.loW},
$S:43}
B.iRA.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kTy
w=A.a3(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iRD(A.cO(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kWu],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:198}
B.iRD.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2k.prototype,"gd1h","acM",0)
v(B.bcx.prototype,"gd92","Z2",0)
w(B.be1.prototype,"gder","aAv",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mN,[B.jNu,B.jNv,B.jNx,B.jWd,B.jWe,B.ieh,B.f9J,B.faM,B.i7F,B.i7G,B.hKo,B.hKl,B.hKk,B.j9A,B.j9C,B.j9B,B.eqZ,B.er1,B.er8,B.eqY,B.eqS,B.eqT,B.eqU,B.eqV,B.jcO,B.ctP,B.ctS,B.cxW,B.cxV,B.fYZ,B.jHK,B.jHJ,B.fXL,B.fXO,B.fY1,B.fXR,B.fYe,B.fY7,B.fY8,B.fY9,B.fYa,B.fYb,B.ech,B.jN1,B.dpM,B.jYa,B.jYc,B.jYb,B.i5C,B.i5B,B.i5y,B.i5I,B.i5J,B.ieW,B.ieX,B.if0,B.ieY,B.ieZ,B.if_,B.k6q,B.k6s,B.k6r,B.iz3,B.iyX,B.iyY,B.iyZ,B.iz_,B.izg,B.izh,B.izb,B.izd,B.ize,B.izf,B.k9w,B.iRA,B.iRD])
w(A.qQ,[B.jNw,B.iyq,B.erb,B.er9,B.ctQ,B.ctT,B.cxX,B.fZ_,B.faP,B.i0Y,B.jHG,B.fY5,B.fY2,B.fY4,B.eci,B.dpN,B.i5D,B.i5A,B.iz2,B.izi,B.izc,B.k9v,B.iRB])
v(B.aM4,A.alQ)
w(A.at,[B.a9O,B.dMU])
w(A.U,[B.a0i,B.akX,B.aM3,B.aWd,B.am4])
w(A.ac,[B.bVm,B.bO5,B.bSR,B.c7c,B.bXL])
w(A.p0,[B.fBQ,B.f9H,B.f9I,B.f9K,B.iyr,B.iyp,B.iys,B.iyo,B.i7A,B.i7B,B.i7C,B.i7D,B.i7E,B.i7H,B.i7I,B.i7J,B.hKm,B.hKn,B.er2,B.er3,B.er_,B.er0,B.er6,B.er7,B.era,B.er4,B.er5,B.eqW,B.eqX,B.ctO,B.ctR,B.ctN,B.cxY,B.faO,B.faN,B.i0X,B.i0W,B.fXP,B.fXQ,B.fXM,B.fXN,B.fXX,B.fXY,B.fXZ,B.fXW,B.fY_,B.fXV,B.fY0,B.fXU,B.fY3,B.fXS,B.fXT,B.fY6,B.fYc,B.fYd,B.ecj,B.ecg,B.dpL,B.dpO,B.dpK,B.i5v,B.i5w,B.i5E,B.i5z,B.i5x,B.i5H,B.i5G,B.i5K,B.i5F,B.i5L,B.ieV,B.ieU,B.ieT,B.iz4,B.iz5,B.iyW,B.iz0,B.iz1,B.izj,B.iza,B.iz9,B.iz6,B.iz7,B.iz8,B.iRw,B.iRx,B.iRy,B.iRz,B.iRC])
w(A.au,[B.brv,B.b5f])
v(B.c9r,A.a_E)
w(A.tX,[B.aNO,B.aNQ,B.aOs,B.aOk,B.aOf,B.aJ7,B.aQf,B.aWv,B.aWw,B.aXH,B.aYm,B.b_0])
w(A.uG,[B.b2k,B.bSQ,B.cb4,B.c8d,B.c24,B.bO6,B.bXK,B.c7O,B.c7P,B.c9w,B.bcx,B.be1])
w(A.BH,[B.bkZ,B.blH,B.bKY,B.bzH])})()
A.pq(b.typeUniverse,JSON.parse('{"a0i":{"U":[],"q":[],"w":[]},"bVm":{"ac":["a0i"]},"aNO":{"U":[],"q":[],"w":[]},"aNQ":{"U":[],"q":[],"w":[]},"aOs":{"U":[],"q":[],"w":[]},"aOk":{"U":[],"q":[],"w":[]},"aOf":{"U":[],"q":[],"w":[]},"brv":{"au":[],"q":[],"w":[]},"c9r":{"cH":[]},"b2k":{"ac":["aNO"]},"bSQ":{"ac":["aNQ"]},"cb4":{"ac":["aOs"]},"c8d":{"ac":["aOk"]},"c24":{"ac":["aOf"]},"aJ7":{"U":[],"q":[],"w":[]},"akX":{"U":[],"q":[],"w":[]},"bO6":{"ac":["aJ7"]},"bO5":{"ac":["akX"]},"bkZ":{"U":[],"q":[],"w":[]},"blH":{"U":[],"q":[],"w":[]},"aM3":{"U":[],"q":[],"w":[]},"aWd":{"U":[],"q":[],"w":[]},"b5f":{"au":[],"q":[],"w":[]},"bSR":{"ac":["aM3"]},"c7c":{"ac":["aWd"]},"aQf":{"U":[],"q":[],"w":[]},"am4":{"U":[],"q":[],"w":[]},"bXK":{"ac":["aQf"]},"bXL":{"ac":["am4"]},"bKY":{"U":[],"q":[],"w":[]},"bzH":{"U":[],"q":[],"w":[]},"aWv":{"U":[],"q":[],"w":[]},"c7O":{"ac":["aWv"]},"aWw":{"U":[],"q":[],"w":[]},"aXH":{"U":[],"q":[],"w":[]},"c7P":{"ac":["aWw"]},"c9w":{"ac":["aXH"]},"aYm":{"U":[],"q":[],"w":[]},"bcx":{"ac":["aYm"]},"b_0":{"U":[],"q":[],"w":[]},"be1":{"ac":["b_0"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("B"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,J<f,@>,Q)"),j:w("O<~>(f,f?,J<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<J<f,@>>"),v:w("P<mR>"),T:w("P<+(B,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cH?>"),w:w("d7<atQ>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pk"),C:w("bJc"),O:w("cv<f>"),B:w("iU<Q>"),V:w("N<bW>"),l:w("q"),q:w("ys"),y:w("Q"),z:w("@"),S:w("r"),X:w("at?"),g:w("yi?"),D:w("hZ?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bGx=new B.aJ7(null)
D.bKh=new B.bkZ(null)
D.bSz=new B.blH(null)
D.dgZ=new B.aNO(null)
D.dh0=new B.aNQ(null)
D.dhH=new B.aOs(null)
D.dhz=new B.aOk(null)
D.dhu=new B.aOf(null)
D.hRT=w([D.dgZ,D.dh0,D.dhH,D.dhz,D.dhu],x.p)
D.kvB=new A.mG(null,D.hRT,null,null)
D.dbC=new I.G9(D.kvB,null)
D.cT2=new A.cJ(1,C.av,D.dbC,null)
D.h2K=w([M.CC,D.cT2],x.p)
D.c1O=new A.fZ(C.A,C.i,C.l,C.o,null,C.n,null,0,D.h2K,null)
D.cw_=new B.aM3(null)
D.PO=new B.aM4(0,"paid")
D.cw2=new B.aM4(1,"doesNotAmortize")
D.cw3=new B.aM4(2,"horizonExceeded")
D.czg=new A.aT(null,C.a4r,C.U,null,x.c)
D.kWY=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.czA=new A.aT(null,D.kWY,C.U,null,x.r)
D.ayE=new A.bo(0,10,0,10)
D.dbX=new K.dM("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eaM=new B.aQf(null)
D.eb0=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ebl=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecN=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ed5=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ef0=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh9=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehy=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiE=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejw=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eka=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jM_=new A.p(C.nT,"Contas e d\xedvidas")
D.jp7=new A.p(C.dG,"Impostos e patrim\xf3nio")
D.jmH=new A.p(C.oP,"Procurar")
D.jh3=new A.p(C.hS,"Prefer\xeancias")
D.hes=w([S.anA,D.jM_,D.jp7,D.jmH,D.jh3],A.aB("P<+(ah,f)>"))
D.lg7=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cy_=new A.aT("weekly",D.lg7,C.U,null,x.r)
D.cxQ=new A.aT("monthly",C.a4c,C.U,null,x.r)
D.cyn=new A.aT("yearly",C.byn,C.U,null,x.r)
D.hU3=w([D.cy_,D.cxQ,D.cyn],x.I)
D.iSd=new B.bzH(null)
D.j2T=new A.D(C.bL,C.hI,null)
D.l3V=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j4r=new A.D(C.m_,D.l3V,null)
D.kah=new B.aWd(null)
D.km9=new B.aWv(null)
D.kma=new B.aWw(null)
D.ld8=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krY=new A.d3(D.ld8,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lnM=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksc=new A.d3(D.lnM,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.le3=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksP=new A.d3(D.le3,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l2A=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.kt_=new A.d3(D.l2A,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l5s=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kt8=new A.d3(D.l5s,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ldz=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ktp=new A.d3(D.ldz,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lfK=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kts=new A.d3(D.lfK,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kNG=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktu=new A.d3(D.kNG,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kTK=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ktD=new A.d3(D.kTK,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ktT=new B.aXH(null)
D.kyE=new B.aYm(null)
D.kJx=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kKT=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kKZ=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kLw=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kNb=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kOg=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kOW=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kQu=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kQx=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kR8=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kS6=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kSA=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kTn=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kTy=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kUk=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kV3=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kVc=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kVH=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kWu=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kXa=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kZG=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.l__=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l0S=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.laF=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lbo=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lbB=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.ldq=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.leo=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lhP=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.liU=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lkv=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lkw=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.lkL=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lmr=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lms=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.lmz=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lmR=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lmU=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.ln8=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lov=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.loW=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lpu=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lqn=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lrk=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.ls8=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.ltL=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lvx=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lwr=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lxb=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lxh=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lBR=new A.cv("allocation-date",x.O)
D.lBT=new A.cv("allocation-value",x.O)
D.lBW=new A.cv("income-amount",x.O)
D.lBY=new A.cv("income-date",x.O)
D.lBX=new A.cv("income-name",x.O)
D.lBZ=new A.cv("allocation-name",x.O)
D.lC0=new A.cv("income-received",x.O)
D.lCa=new A.cv("allocation-target",x.O)
D.lCB=new B.bKY(null)
D.lCW=new B.b_0(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lXr","kcf",()=>A.aN("dd/MM/yyyy",null))
w($,"m33","kcR",()=>C.a2.$1$1(new B.j9A(),x.P))
w($,"m34","kYI",()=>A.dr(new B.j9C(),x._))
w($,"m3H","kcV",()=>C.a2.$1$1(new B.jcO(),x.P))
w($,"m8l","kdy",()=>C.a2.dS(0,new B.jHG(),x.P,x.N))
w($,"m8n","kZM",()=>A.dr(new B.jHK(),x._))
w($,"mai","kdQ",()=>C.a2.$1$1(new B.jN1(),x.P))
w($,"mci","keg",()=>C.a2.$1$1(new B.jYa(),x.P))
w($,"mcj","l_p",()=>A.dr(new B.jYc(),x.o))
w($,"mck","ku4",()=>$.Fs())
w($,"md9","kel",()=>C.a2.$1$1(new B.k6q(),x.E))
w($,"mda","l_F",()=>A.dr(new B.k6s(),x.j))
w($,"meA","l00",()=>A.dr(new B.k9w(),x.u))})()};
(a=>{a["8GZ4DUQUnOeBXcz7KUphTMqiehs="]=a.current})($__dart_deferred_initializers__);