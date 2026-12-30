((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lEk(d){var w=A.T(d),v=w.j("cA<1,J<f,@>>"),u=A.E(new A.cA(new A.N(d,new B.jMU(),w.j("N<1>")),new B.jMV(),v),v.j("F.E"))
C.b.a3(u,new B.jMW(new B.jMX()))
return u},
jMU:function jMU(){},
jMV:function jMV(){},
jMX:function jMX(){},
jMW:function jMW(d){this.a=d},
ci1(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.cs(p,"-","").split(".")
u=A.cE(v[0],r)
if(u==null||u>1e4)return r
q=A.b1(v.length===2?C.c.Ih(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kLc(d,e,f){var w,v,u,t,s,r,q,p=!0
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
if(f<=r)return new B.a9M(D.cvV,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9M(D.PM,t,v,u,q,0);++t}p=w===0
s=p?D.PM:D.cvW
return new B.a9M(s,p?0:1200,v,u,0,w)},
lHd(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jVD())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.eo(A.a([v,q,p,r],x.n),new B.jVE())||v>1e15||q>1e15||p>1e15)throw A.K(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dMI(v,q,(f+g*i*12)/100,p)},
aLZ:function aLZ(d,e){this.a=d
this.b=e},
a9M:function a9M(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dMI:function dMI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jVD:function jVD(){},
jVE:function jVE(){},
l5B(d){return new B.a0g(d,null)},
a0g:function a0g(d,e){this.c=d
this.a=e},
bVd:function bVd(){this.c=this.a=null},
fBx:function fBx(d){this.a=d},
brn:function brn(d,e){this.c=d
this.a=e},
c9g:function c9g(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
idJ:function idJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNI:function aNI(d){this.a=d},
b2d:function b2d(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f9q:function f9q(d,e){this.a=d
this.b=e},
f9s:function f9s(d){this.a=d},
f9r:function f9r(d,e){this.a=d
this.b=e},
f9t:function f9t(d,e){this.a=d
this.b=e},
aNK:function aNK(d){this.a=d},
bSH:function bSH(){this.d=$
this.c=this.a=null},
fav:function fav(d){this.a=d},
aOm:function aOm(d){this.a=d},
caU:function caU(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
ixS:function ixS(){},
ixT:function ixT(d){this.a=d},
ixR:function ixR(){},
ixU:function ixU(d){this.a=d},
ixQ:function ixQ(){},
aOe:function aOe(d){this.a=d},
c82:function c82(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i71:function i71(d){this.a=d},
i72:function i72(d){this.a=d},
i73:function i73(d,e,f){this.a=d
this.b=e
this.c=f},
i74:function i74(d){this.a=d},
i76:function i76(d){this.a=d},
i77:function i77(d){this.a=d},
i75:function i75(){},
i78:function i78(d,e){this.a=d
this.b=e},
i79:function i79(d){this.a=d},
i7a:function i7a(d){this.a=d},
aO9:function aO9(d){this.a=d},
c1V:function c1V(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hJP:function hJP(d){this.a=d},
hJQ:function hJQ(d,e){this.a=d
this.b=e},
hJR:function hJR(){},
hJO:function hJO(){},
hJN:function hJN(d){this.a=d},
j90:function j90(){},
j92:function j92(){},
j91:function j91(d,e){this.a=d
this.b=e},
aJ1:function aJ1(d){this.a=d},
bNY:function bNY(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
eqP:function eqP(d){this.a=d},
eqQ:function eqQ(d){this.a=d},
eqL:function eqL(d,e,f){this.a=d
this.b=e
this.c=f},
eqO:function eqO(d){this.a=d},
eqM:function eqM(d){this.a=d},
eqN:function eqN(d){this.a=d},
eqY:function eqY(d,e){this.a=d
this.b=e},
eqT:function eqT(d){this.a=d},
eqU:function eqU(d){this.a=d},
eqX:function eqX(){},
eqW:function eqW(){},
eqV:function eqV(d){this.a=d},
eqR:function eqR(d,e){this.a=d
this.b=e},
eqS:function eqS(d,e){this.a=d
this.b=e},
akU:function akU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNX:function bNX(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
eqK:function eqK(d){this.a=d},
eqE:function eqE(){},
eqF:function eqF(){},
eqG:function eqG(){},
eqH:function eqH(d){this.a=d},
eqI:function eqI(d){this.a=d},
eqJ:function eqJ(d,e){this.a=d
this.b=e},
jce:function jce(){},
bkR:function bkR(d){this.a=d},
ctD:function ctD(d){this.a=d},
ctG:function ctG(){},
ctF:function ctF(){},
ctE:function ctE(d,e,f){this.a=d
this.b=e
this.c=f},
ctI:function ctI(){},
ctH:function ctH(){},
ctC:function ctC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blz:function blz(d){this.a=d},
cxN:function cxN(){},
cxM:function cxM(){},
cxL:function cxL(){},
cxK:function cxK(){},
cgg(d){var w=A.YS(d)
return w==null||w>1e11?null:w},
b58:function b58(d,e,f){this.c=d
this.d=e
this.a=f},
fYH:function fYH(d){this.a=d},
fYG:function fYG(d){this.a=d},
aLY:function aLY(d){this.a=d},
bSI:function bSI(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
fay:function fay(){},
fax:function fax(d){this.a=d},
faw:function faw(){},
aW7:function aW7(d){this.a=d},
c71:function c71(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i0q:function i0q(){},
i0p:function i0p(d){this.a=d},
i0o:function i0o(){},
jH6:function jH6(){},
jHa:function jHa(){},
jH9:function jH9(d,e){this.a=d
this.b=e},
aQ9:function aQ9(d){this.a=d},
bXB:function bXB(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fXw:function fXw(d){this.a=d},
fXx:function fXx(d){this.a=d},
fXs:function fXs(d,e,f){this.a=d
this.b=e
this.c=f},
fXv:function fXv(d){this.a=d},
fXt:function fXt(d){this.a=d},
fXu:function fXu(d){this.a=d},
fXN:function fXN(d,e,f){this.a=d
this.b=e
this.c=f},
fXE:function fXE(d,e){this.a=d
this.b=e},
fXF:function fXF(d){this.a=d},
fXG:function fXG(d,e){this.a=d
this.b=e},
fXD:function fXD(d,e){this.a=d
this.b=e},
fXH:function fXH(d){this.a=d},
fXC:function fXC(d){this.a=d},
fXI:function fXI(d,e){this.a=d
this.b=e},
fXB:function fXB(d,e){this.a=d
this.b=e},
fXL:function fXL(){},
fXK:function fXK(){},
fXJ:function fXJ(d){this.a=d},
fXM:function fXM(){},
fXy:function fXy(d){this.a=d},
fXz:function fXz(d,e){this.a=d
this.b=e},
fXA:function fXA(d,e){this.a=d
this.b=e},
am1:function am1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXC:function bXC(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fXW:function fXW(d){this.a=d},
fXP:function fXP(){},
fXQ:function fXQ(d){this.a=d},
fXR:function fXR(){},
fXS:function fXS(d){this.a=d},
fXO:function fXO(d,e){this.a=d
this.b=e},
fXT:function fXT(d){this.a=d},
fXU:function fXU(d){this.a=d},
fXV:function fXV(d,e){this.a=d
this.b=e},
bKQ:function bKQ(d){this.a=d},
ec7:function ec7(){},
ec6:function ec6(d){this.a=d},
ec4:function ec4(d){this.a=d},
ec5:function ec5(){},
jMr:function jMr(){},
bzz:function bzz(d){this.a=d},
dpz:function dpz(d){this.a=d},
dpC:function dpC(){},
dpB:function dpB(d){this.a=d},
dpy:function dpy(d){this.a=d},
dpA:function dpA(){},
jXA:function jXA(){},
jXC:function jXC(){},
jXB:function jXB(d,e){this.a=d
this.b=e},
aWp:function aWp(d){this.a=d},
c7D:function c7D(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i4X:function i4X(d){this.a=d},
i4Y:function i4Y(d){this.a=d},
i55:function i55(){},
i54:function i54(d){this.a=d},
i50:function i50(d){this.a=d},
i53:function i53(d,e){this.a=d
this.b=e},
i51:function i51(d,e,f){this.a=d
this.b=e
this.c=f},
i4Z:function i4Z(d){this.a=d},
i52:function i52(d){this.a=d},
i5_:function i5_(d,e){this.a=d
this.b=e},
aWq:function aWq(d){this.a=d},
c7E:function c7E(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i59:function i59(d){this.a=d},
i58:function i58(){},
i5a:function i5a(d){this.a=d},
i57:function i57(){},
i5b:function i5b(d,e,f){this.a=d
this.b=e
this.c=f},
i56:function i56(d,e){this.a=d
this.b=e},
i5c:function i5c(d){this.a=d},
aXB:function aXB(d){this.a=d},
c9l:function c9l(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
ien:function ien(d){this.a=d},
ieo:function ieo(d){this.a=d},
ies:function ies(d){this.a=d},
iep:function iep(d){this.a=d},
iem:function iem(d,e){this.a=d
this.b=e},
ieq:function ieq(d){this.a=d},
iel:function iel(){},
ier:function ier(d){this.a=d},
iek:function iek(d,e){this.a=d
this.b=e},
k5Q:function k5Q(){},
k5S:function k5S(){},
k5R:function k5R(d,e){this.a=d
this.b=e},
aYg:function aYg(d){this.a=d},
bcp:function bcp(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
iyw:function iyw(d){this.a=d},
iyx:function iyx(d){this.a=d},
iyv:function iyv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iyu:function iyu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iyo:function iyo(){},
iyp:function iyp(d,e){this.a=d
this.b=e},
iyn:function iyn(d,e){this.a=d
this.b=e},
iyq:function iyq(){},
iyr:function iyr(){},
iys:function iys(d){this.a=d},
iyt:function iyt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
iyI:function iyI(d,e){this.a=d
this.b=e},
iyL:function iyL(){},
iyK:function iyK(d){this.a=d},
iyC:function iyC(d){this.a=d},
iyJ:function iyJ(d,e,f){this.a=d
this.b=e
this.c=f},
iyD:function iyD(){},
iyE:function iyE(){},
iyF:function iyF(d){this.a=d},
iyG:function iyG(d){this.a=d},
iyB:function iyB(d,e){this.a=d
this.b=e},
iyH:function iyH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iyy:function iyy(d,e){this.a=d
this.b=e},
iyz:function iyz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iyA:function iyA(d,e,f){this.a=d
this.b=e
this.c=f},
k8Q:function k8Q(){},
k8P:function k8P(d){this.a=d},
aZV:function aZV(d){this.a=d},
bdU:function bdU(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iQY:function iQY(d){this.a=d},
iQZ:function iQZ(d){this.a=d},
iR_:function iR_(d){this.a=d},
iR0:function iR0(d){this.a=d},
iR3:function iR3(){},
iR2:function iR2(){},
iR1:function iR1(){},
iR4:function iR4(d,e){this.a=d
this.b=e},
lwP(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jXx(A.fn(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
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
if(A.e8(t)===6)t=t.aN(1728e8)
if(A.e8(t)===7)t=t.aN(864e8)}else t=A.jXx(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aLZ.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9M.prototype={
gbs(d){return this.a}}
B.dMI.prototype={}
B.a0g.prototype={
N(){return new B.bVd()}}
B.bVd.prototype={
ap(){this.az()
I.HL()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u5,A.as(u,!1,u,u,u,u,u,u,u,u,C.bV,u,u,u,u,new B.fBx(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.heg[w]
s.push(new A.d8(v.b,u,A.aK(v.a,u,u,u),u))}return new I.G9(new A.ld(5,t,A.aD(A.aG(r,u,u,A.lV(u,!0,u,s),u,u,u,u,u,D.lwV),u,D.c1G,u,u),u),u)}}
B.brn.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.ky(w,w,w,new B.c9g(this.c,v.ax.b,u,w),C.bC),w)}}
B.c9g.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jl)
v=C.b.aV(j,C.fu)-w
u=new B.idJ(k,e,w,v===0?1:v)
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
n.e=null}l=A.Ut(n)
l.bV(new A.h6(r,t))
l.bV(new A.h6(0,t))
l.bV(new A.BG())
$.bU()
t=A.ck()
s=k.c
t.r=s.be(0.12).gR(0)
d.kH(l,t)
t=A.ck()
t.r=s.gR(s)
t.b=C.da
t.c=2
d.kH(n,t)
j=u.$1(j.length-1)
t=A.ck()
t.r=s.gR(s)
d.jF(j,4,t)},
jh(d){return d.b!==this.b}}
B.aNI.prototype={
N(){return new B.b2d(A.a([],x.t))}}
B.b2d.prototype={
aba(d){return this.cSS(d)},
cSS(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$aba=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.eg(),x.C).uP(d),$async$aba)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a_("/transactions/new",o,x.X),$async$aba)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.ksy)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aba,v)},
ap(){this.az()
this.arh()},
arh(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$arh=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$arh)
case 7:p=e
if(r.c!=null)r.k(new B.f9q(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.am(k)
I.aon("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$arh,v)},
acK(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acK=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ksJ)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.f9s(t),s,null,!0,!0,x.P),$async$acK)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acK)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ktm)
case 1:return A.k(u,v)}})
return A.l($async$acK,v)},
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
u=A.G(A.a([i,new K.dL("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.S,C.byi,new B.brn(h,m)],u),C.t,m,C.i,C.l,0,C.n)
j=u}i=x.p
h=A.a([],i)
v=e==null
u=E.bO(v?m:J.o(e,"list"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,A.t)(u),++w){s=u[w]
r=J.x(s)
q=A.b(A.d(r.h(s,"name")),m,1,C.a_,m,m,m,m,m,m)
p=r.h(s,"day")
o=A.aW(A.d(p==null?"":p))
p=o==null?"":$.kbz().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.a9(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f9t(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bAT)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bp("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lCz,D.iRY,new E.bp("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bp("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cv(!1,C.N,m,C.jT,m,m,D.l0y,m,m,m,$.rk().a?m:this.gd17(),m,m),m,m),D.klT,D.klU,D.ktC],i))}}
B.aNK.prototype={
N(){return new B.bSH()}}
B.bSH.prototype={
D(d){return H.hK(A.a([D.lCe,new E.bp("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.fav(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bKa,D.cvS,D.bSs],x.p))}}
B.aOm.prototype={
N(){var w=$.a2()
return new B.caU(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.caU.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.ixS())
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
r.push(A.a9(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.ua,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kbz().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dbN)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a0(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kyn,new E.bp("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bp("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.ixT(l),140,k),new G.cK("Idade",u,k,new B.ixU(l),90,k),new K.dL(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eaD,D.bGr,Q.boP,D.ka0],s))}}
B.aOe.prototype={
N(){var w=x.t
return new B.c82(new A.Z(C.M,$.a2()),A.a([],w),A.a([],w))}}
B.c82.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7O(d){return this.cBd(d)},
cBd(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7O=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i71(r))
w=1
break}r.k(new B.i72(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").au(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiA("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bI(0,"transaction_date",!1).cQ(12),$async$a7O)
case 7:o=f
k=q.H("accounts").au(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.al(k.ak("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cQ(6),$async$a7O)
case 8:n=f
if(r.c!=null)r.k(new B.i73(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.am(h)
I.aon("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i74(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7O,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mn(new A.N(P.Eh,new B.i76(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bV,j,j,j,j,j,j,k.z?D.j2D:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i77(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bh],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHH,j,j,j,j,j,new B.i78(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bp("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JB,j,j,j,j,j,new B.i79(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bp("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a_,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aW(A.d(n==null?"":n))
n=m==null?"":$.kbz().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i7a(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bp("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ar0)
return H.hK(i)}}
B.aO9.prototype={
N(){return new B.c1V(new A.Z(C.M,$.a2()))}}
B.c1V.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dq(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bp("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cv(!1,C.N,u,C.acM,u,u,C.bz4,u,u,u,new B.hJP(d),u,u),u,u),new E.bp("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a6(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.adX,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jZ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.as(u,!1,u,u,u,u,u,u,u,u,C.ix,u,u,u,u,new B.hJQ(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bp("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iU($.bx(),new B.hJR(),u,u,x.B),u,u)],w))}}
B.aJ1.prototype={
N(){return new B.bNY()}}
B.bNY.prototype={
gV_(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Tm(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rk().a&&!$.Dk().a&&!$.HO().a}}return v},
a4P(d,e,f,g){return this.deD(d,e,f,g)},
deD(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4P=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gV_()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.eqP(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kXT(),x._).$3(d,f,g),$async$a4P)
case 7:p=$.kca()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.kt8)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.eqQ(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4P,v)},
UL(d){return this.ct6(d)},
ct6(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UL=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gV_()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.eqL(t,d,r),s,null,!0,!0,x.P),$async$UL)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4P(r.a,q,p,!1),$async$UL)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UL,v)},
a4O(d,e){return this.d_u(0,e)},
d_u(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4O=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gV_()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.eqO(e),s,null,!0,!0,x.y),$async$a4O)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4P(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4O)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4O,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.kca(),x.b)
return A.o7(new A.CW(A.a([$.rk(),$.bx(),$.Dk(),$.HO()],x.U)),new B.eqY(this,w),null)}}
B.akU.prototype={
N(){return new B.bNX(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bNX.prototype={
gaM0(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bI()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaY9(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bI()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaM1(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bI()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
ganq(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bI()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaM0(),t.gaY9(),t.gaM1(),t.ganq()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iU($.bx(),new B.eqK(this),null,null,x.B)}}
B.bkR.prototype={
a57(d,e,f,g){return this.cSw(0,e,f,g)},
cSw(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a57=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.eg(),x.C).uP(g),$async$a57)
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
return A.e(A.ao(e).a_("/transactions/new",p,x.X),$async$a57)
case 8:l=$.kce()
if(f.e==null)A.W(A.ab(y.b))
f.gag().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.krW)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a57,v)},
aj(d,e){var w=null,v=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.ctD(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bp("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.kce(),x.b),new B.ctE(this,d,e),new B.ctF(),new B.ctG(),!1,!0,!1,x.P,x.l),v,w)}}
B.blz.prototype={
aj(d,e){return new E.bp("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cxL(),new B.cxM(),new B.cxN(),!1,!0,!1,x.P,x.l),null,null)}}
B.b58.prototype={
D(d){return A.lR(new B.fYH(this))}}
B.aLY.prototype={
N(){var w=$.a2()
return new B.bSI(new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w))}}
B.bSI.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cgg(r.a.a),p=t.e,o=B.ci1(p.a.a,1e4,0),n=t.f,m=B.cgg(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kLc(o,q,m):s,i=k?B.kLc(o,q,m*2):s,h=new B.fay()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b58(A.a([new A.bJ(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bJ(["debt-rate","TAN anual (%)",p,w]),new A.bJ(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.fax(t),s)],u)
if(j==null||i==null)v.push(D.j4b)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PM&&i.a===D.PM){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cN(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lo8)
return new E.bp("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aW7.prototype={
N(){var w=$.a2()
return new B.c71(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c71.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cgg(m.a.a),k=q.e,j=B.cgg(k.a.a),i=q.x,h=B.cgg(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.ci1(a0.a.a,1e4,-9900),a2=q.w,a3=B.ci1(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lHd(a1,a3,l,j,h,d)}catch(w){if(A.am(w) instanceof A.ro)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i0q()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b58(A.a([new A.bJ(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bJ(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bJ(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bJ(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bJ(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bJ(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i0p(q),p),C.bh],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kUT)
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
i.push(D.kLc)
return new E.bp("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQ9.prototype={
N(){return new B.bXB()}}
B.bXB.prototype={
gWZ(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Tm(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rk().a&&!$.Dk().a&&!$.HO().a}}return v},
a9b(d,e,f,g){return this.d1X(d,e,f,g)},
d1X(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9b=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gWZ()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fXw(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kYX(),x._).$3(d,f,g),$async$a9b)
case 7:p=$.kcS()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ktb)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fXx(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9b,v)},
X_(d){return this.ctf(d)},
ctf(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$X_=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gWZ()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aU(null,null,!0,null,new B.fXs(t,d,r),s,null,!0,!0,x.P),$async$X_)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9b(r.a,q,p,!1),$async$X_)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X_,v)},
a9a(d,e){return this.d_x(0,e)},
d_x(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9a=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gWZ()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aU(null,null,!0,null,new B.fXv(e),s,null,!0,!0,x.y),$async$a9a)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9b(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9a)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9a,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fr(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o7(new A.CW(A.a([$.bx(),$.rk(),$.Dk(),$.HO()],x.U)),new B.fXN(this,v,w),null)}}
B.am1.prototype={
N(){return new B.bXC(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bXC.prototype={
gaSC(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bI()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSA(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aN("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bI()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSz(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bI()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaWa(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bI()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaSB(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSC(),t.gaSA(),t.gaSz(),t.gaWa()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bJK(d){var w=C.c.C(d),v=A.aW(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iU($.bx(),new B.fXW(this),null,null,x.B)}}
B.bKQ.prototype={
aj(d,e){return new E.bp("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.ec5(),new B.ec6(e),new B.ec7(),!1,!0,!1,x.P,x.l),null,null)}}
B.bzz.prototype={
aj(d,e){var w=null,v=e.p($.kd9(),x.b),u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.dpz(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bp("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.dpA(),new B.dpB(e),new B.dpC(),!1,!0,!1,x.P,x.l),u,w)}}
B.aWp.prototype={
N(){return new B.c7D()}}
B.c7D.prototype={
acW(d,e){return this.d2_(d,e)},
d2_(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acW=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdj()||$.rk().a||$.Dk().a||$.HO().a){w=1
break}q.k(new B.i4X(q))
t=4
w=7
return A.e(n.n(0,$.kZA(),x.o).$3(m.a,d,e),$async$acW)
case 7:p=$.kdA()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.krH)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i4Y(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acW,v)},
D(d){var w=this.gv()
return new E.bp("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.kdA(),x.b),new B.i53(this,w.p($.aQ(),x.D)),new B.i54(this),new B.i55(),!1,!0,!1,x.P,x.l),null,null)}}
B.aWq.prototype={
N(){var w=$.a2()
return new B.c7E(new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c7E.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kto(),x.k),o=s.w,n=A.YS(o.a.a),m=s.x,l=A.YS(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kOt(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i59(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i5a(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i5b(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.lY,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cx(C.mZ,D.lwP,new B.i5c(d),r))
return new E.bp("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXB.prototype={
N(){return new B.c9l(new A.Z(C.M,$.a2()))}}
B.c9l.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oX(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A8
a4=J.ay(a4,new B.ien(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.ieo(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YS(d.w.a.a):A.o2(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.ies(A.cN(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kto(),n)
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
J.bn(u,s,B.lwP(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.czs],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a_,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.eiv,l,!0,!0,k,new A.cu("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.iep(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kOC)
if(!q)a4.push(D.le3)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c8(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.ax,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.ieq(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SO,d.y,!0,!0,D.hTR,a0,new B.ier(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.cu("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bp("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYg.prototype={
N(){return new B.bcp()}}
B.bcp.prototype={
Z2(d,e){return this.deE(d,e)},
deE(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Z2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.iyw(q))
t=4
w=7
return A.e(n.n(0,$.kZQ(),x.j).$3(m.a,d,e),$async$Z2)
case 7:p=$.kdF()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksS)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iyx(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Z2,v)},
Z1(d){return this.cdr(0)},
cdr(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Z1=A.i(function(e,f){if(e===1)return A.j(f,v)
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
o=A.kw6(null,null,C.e7,!0,null,new B.iyv(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a4(s,!1).ck(o,p),$async$Z1)
case 2:n=f
w=3
return A.e(o.at.a,$async$Z1)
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
return A.e(u.Z2(null,n),$async$Z1)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Z1,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kdF(),x.m),s=u.p($.aQ(),x.D)
return new E.bp("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iU($.rk(),new B.iyI(w,s),v,v,x.B),A.bm(t,new B.iyJ(w,d,s),new B.iyK(w),new B.iyL(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.aZV.prototype={
N(){return new B.bdU(new A.Z(C.M,$.a2()))}}
B.bdU.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aAq(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAq=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iQY(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iQZ(q))
t=4
o=l.n(0,$.l_b(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aAq)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gag().a7(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ktd)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iR_(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iR0(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAq,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iR1(),new B.iR2(),new B.iR3(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c8(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.ax,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rk().a?v:w.gded()
return new E.bp("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bh,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aL,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bp(B,q?)","Q(bW)","akU(B)","q(f,a9M)","am1(B)"])
B.jMU.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jMV.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:263}
B.jMX.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5495}
B.jMW.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jVD.prototype={
$1(d){return d<0||d>1e11},
$S:56}
B.jVE.prototype={
$1(d){return isFinite(d)},
$S:83}
B.fBx.prototype={
$0(){return A.ao(this.a).a_("/finlab/hub",null,x.X)},
$S:0}
B.idJ.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:895}
B.f9q.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.f9s.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.w4(new B.f9r(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rS(r,D.lbg)},
$S:98}
B.f9r.prototype={
$0(){A.a4(this.a,!1).U(this.b)
return null},
$S:0}
B.f9t.prototype={
$0(){return this.a.aba(A.d(J.o(this.b,"id")))},
$S:0}
B.fav.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lva
if(k.length===0)return D.kUK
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
B.ixS.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1508}
B.ixT.prototype={
$0(){return this.a.k(new B.ixR())},
$S:0}
B.ixR.prototype={
$0(){},
$S:0}
B.ixU.prototype={
$0(){return this.a.k(new B.ixQ())},
$S:0}
B.ixQ.prototype={
$0(){},
$S:0}
B.i71.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i72.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i73.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.i74.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i76.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i77.prototype={
$1(d){var w=this.a
w.k(new B.i75())
w.a7O(d)},
$S:3}
B.i75.prototype={
$0(){},
$S:0}
B.i78.prototype={
$0(){var w=this.b
return A.ao(this.a).a_(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i79.prototype={
$0(){return A.ao(this.a).a_("/accounts",null,x.X)},
$S:0}
B.i7a.prototype={
$0(){return A.ao(this.a).a_("/transactions",null,x.X)},
$S:0}
B.hJP.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hJQ.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.L_(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aq9)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hJR.prototype={
$3(d,e,f){var w=null
return A.dU(C.H,w,w,new B.hJO(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:429}
B.hJO.prototype={
$1(d){return R.cik(d).bU(new B.hJN(d),x.y)},
$S:4}
B.hJN.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:1297}
B.j90.prototype={
$1(d){return this.bRR(d)},
bRR(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fr(),x.k)
if(d.p($.Tm(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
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
$S:100}
B.j92.prototype={
$1(d){return new B.j91(d.p($.ag(),x.A),d)},
$S:1145}
B.j91.prototype={
$3(d,e,f){return this.bRS(d,e,f)},
$C:"$3",
$R:3,
bRS(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1119}
B.eqP.prototype={
$0(){return this.a.w=!0},
$S:0}
B.eqQ.prototype={
$0(){return this.a.w=!1},
$S:0}
B.eqL.prototype={
$1(d){return new B.akU(this.b,this.c.e,this.a.gv().n(0,$.Fr(),x.k),null)},
$S:z+3}
B.eqO.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a0,w,w,!0,w,w,new B.eqM(d),w,w),A.an(!1,C.hJ,w,w,!0,w,w,new B.eqN(d),w,w)],x.p),w,v,w,D.lmc)},
$S:6}
B.eqM.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.eqN.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.eqY.prototype={
$2(d,e){var w=null,v=this.a,u=A.as(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.eqT(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.as(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gV_()?new B.eqU(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bp("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.eqV(v),new B.eqW(),new B.eqX(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.eqT.prototype={
$0(){var w=this.a.gv(),v=$.kca()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.eqU.prototype={
$0(){return this.a.UL(null)},
$S:0}
B.eqX.prototype={
$0(){return C.c4},
$S:72}
B.eqW.prototype={
$2(d,e){return D.lm5},
$S:43}
B.eqV.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.z7("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lmx)
f.push(D.lw4)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.an(!1,D.lp7,m,m,!0,m,m,v.gV_()?new B.eqR(v,t):m,m,m)
r.push(new A.nb(C.O,C.T,0,0,C.X,A.a([s,A.an(!1,D.kZG,m,m,!0,m,m,v.gV_()?new B.eqS(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayC,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:101}
B.eqR.prototype={
$0(){return this.a.UL(this.b)},
$S:0}
B.eqS.prototype={
$0(){return this.a.a4O(0,this.b)},
$S:0}
B.eqK.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c7(A.iu(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaM0(),D.ecE,w,!1,w,w,w,D.lBC,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqE()),A.bw(!0,w,!1,w,v.gaY9(),D.eh0,w,!1,w,w,w,D.lBO,C.ax,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqF()),A.bw(!0,w,!1,w,v.gaM1(),A.c8(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lBw,C.ax,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqG()),A.bw(!0,w,!1,w,v.ganq(),D.ehp,w,!1,w,w,w,D.lBu,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eqH(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.A)
return A.bc(A.a([A.an(!1,C.a0,w,w,!0,w,w,new B.eqI(d),w,w),A.aY(C.b5,w,new B.eqJ(v,d),w)],s),w,u,w,t)},
$S:1107}
B.eqE.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:21}
B.eqF.prototype={
$1(d){return B.ci1(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:21}
B.eqG.prototype={
$1(d){var w=A.YS(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.eqH.prototype={
$1(d){var w=this.a,v=w.ganq(),u=A.aW(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cE(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:21}
B.eqI.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.eqJ.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().ha())return
w=C.c.C(q.gaM0().a.a)
v=B.ci1(q.gaY9().a.a,1e4,0)
v.toString
u=A.YS(q.gaM1().a.a)
u.toString
t=q.a.d
s=C.c.C(q.ganq().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a4(this.b,!1).U(q)},
$S:0}
B.jce.prototype={
$1(d){return this.bS2(d)},
bS2(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fr(),x.k)
if(d.p($.Tm(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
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
$S:100}
B.ctD.prototype={
$0(){var w=this.a,v=$.kce()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ctG.prototype={
$0(){return C.c4},
$S:72}
B.ctF.prototype={
$2(d,e){return D.kT3},
$S:43}
B.ctE.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.ctI()
u=new B.ctH()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kU0)
s.push(D.lqY)
if(w.length===0)s.push(D.lq0)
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
s.push(new A.D(D.ayC,A.G(A.a([l,k,i,A.an(!1,D.kQd,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.ctC(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:194}
B.ctI.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xu(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J2("pt_PT",e).m(w)},
$S:5500}
B.ctH.prototype={
$1(d){var w=A.aW(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:85}
B.ctC.prototype={
$0(){var w=this
return w.a.a57(0,w.b,w.c,A.aa(J.o(w.d,"id")))},
$S:0}
B.cxN.prototype={
$0(){return C.c4},
$S:72}
B.cxM.prototype={
$2(d,e){return D.lkb},
$S:43}
B.cxL.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lEk(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kKz
w=C.b.aH(l,new B.cxK())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.lb3)
if(w)v.push(D.kRN)
for(m=l.length,u=0;u<l.length;l.length===m||(0,A.t)(l),++u){t=l[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"name")),o,o,o,o,o,o,o,o,o)
if(typeof s.h(t,"apr")=="number"){q=A.d(s.h(t,"apr"))
p=s.h(t,"rate_date")
q="TAN: "+q+"% \xb7 extrato "+A.d(p==null?"sem data":p)}else q="TAN desconhecida \u2014 confirme no extrato"
q=A.b(q,o,o,o,o,o,o,o,o,o)
if($.bx().a)s="\u2022\u2022\u2022\u2022"
else s=A.cN(o,"pt_PT",J.H(s.h(t,n),"EUR")?"\u20ac":A.d(s.h(t,n))).m(s.h(t,"debt"))
v.push(A.a9(!1,C.H,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,r,o,A.b(s,o,o,o,o,o,o,o,o,o),o))}return A.G(v,C.aL,o,C.i,C.l,0,C.n)},
$S:194}
B.cxK.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fYH.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cu(n,s),k,C.il,k,k,k,1,k,k,l,"\u2022",k,new B.fYG(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:425}
B.fYG.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.fay.prototype={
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
B.fax.prototype={
$0(){return this.a.k(new B.faw())},
$S:0}
B.faw.prototype={
$0(){},
$S:0}
B.i0q.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5501}
B.i0p.prototype={
$0(){return this.a.k(new B.i0o())},
$S:0}
B.i0o.prototype={
$0(){},
$S:0}
B.jH6.prototype={
$2(d,e){return this.bTX(d,e)},
bTX(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fr(),x.k)
if(d.p($.Tm(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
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
$S:767}
B.jHa.prototype={
$1(d){return new B.jH9(d.p($.ag(),x.A),d)},
$S:1145}
B.jH9.prototype={
$3(d,e,f){return this.bTY(d,e,f)},
$C:"$3",
$R:3,
bTY(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:1119}
B.fXw.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fXx.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fXs.prototype={
$1(d){return new B.am1(this.b,this.c.e,this.a.gv().n(0,$.Fr(),x.k),null)},
$S:z+5}
B.fXv.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a0,w,w,!0,w,w,new B.fXt(d),w,w),A.an(!1,C.hJ,w,w,!0,w,w,new B.fXu(d),w,w)],x.p),w,v,w,D.kZm)},
$S:6}
B.fXt.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.fXu.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.fXN.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.as(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fXE(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.as(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gWZ()?new B.fXF(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.an(!1,D.kQP,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fXG(r,w):s,s,s)
u=A.an(!1,C.arP,s,s,!0,s,s,new B.fXH(r),s,s)
return new E.bp("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.an(!1,D.lm4,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fXI(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.kcS().$1(t.b),x.b),new B.fXJ(r),new B.fXK(),new B.fXL(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fXE.prototype={
$0(){var w=this.a.gv(),v=$.kcS().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.fXF.prototype={
$0(){return this.a.X_(null)},
$S:0}
B.fXG.prototype={
$0(){var w=this.a
return w.k(new B.fXD(w,this.b))},
$S:0}
B.fXD.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fXH.prototype={
$0(){var w=this.a
return w.k(new B.fXC(w))},
$S:0}
B.fXC.prototype={
$0(){return this.a.w=null},
$S:0}
B.fXI.prototype={
$0(){var w=this.a
return w.k(new B.fXB(w,this.b))},
$S:0}
B.fXB.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fXL.prototype={
$0(){return C.c4},
$S:72}
B.fXK.prototype={
$2(d,e){return D.kSg},
$S:43}
B.fXJ.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fXM(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kVn)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qO,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fXy(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.an(!1,D.lmM,i,i,!0,i,i,t.gWZ()?new B.fXz(t,n):i,i,i)
q.push(new A.D(C.mR,A.G(A.a([l,k,m,new A.nb(C.O,C.T,0,0,C.X,A.a([j,A.an(!1,D.kJf,i,i,!0,i,i,t.gWZ()?new B.fXA(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lrM)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:101}
B.fXM.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xu(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J2("pt_PT",e).m(v)},
$S:5502}
B.fXy.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fXz.prototype={
$0(){return this.a.X_(this.b)},
$S:0}
B.fXA.prototype={
$0(){return this.a.a9a(0,this.b)},
$S:0}
B.fXW.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSC(),D.ek1,n,!1,n,n,n,D.lBA,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fXP())
v=A.bw(!0,n,!1,n,m.gaSA(),D.ebc,n,!1,n,n,n,D.lBB,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fXQ(m))
u=A.bw(!0,n,!1,n,m.gaSz(),A.c8(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lBz,C.ax,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fXR())
t=m.gaSB()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c7(A.iu(n,A.G(A.a([l,w,v,u,A.bX(D.ejn,t,!0,!0,s,n,new B.fXS(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaWa(),D.eaS,n,!1,n,n,n,D.lBE,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fXT(m)),D.lkq],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.A)
return A.bc(A.a([A.an(!1,C.a0,n,n,!0,n,n,new B.fXU(d),n,n),A.aY(C.b5,n,new B.fXV(m,d),n)],r),n,s,n,k)},
$S:1107}
B.fXP.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:21}
B.fXQ.prototype={
$1(d){var w=d==null?"":d
return this.a.bJK(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:21}
B.fXR.prototype={
$1(d){var w=A.YS(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.fXS.prototype={
$1(d){var w=this.a
return w.k(new B.fXO(w,d))},
$S:5}
B.fXO.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSB():v},
$S:0}
B.fXT.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJK(d)
return v==null||v.cE(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:21}
B.fXU.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.fXV.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().ha())return
w=C.c.C(p.gaSC().a.a)
v=C.c.C(p.gaSA().a.a)
u=A.YS(p.gaSz().a.a)
u.toString
t=p.gaSB()
s=p.a.d
r=C.c.C(p.gaWa().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a4(this.b,!1).U(p)},
$S:0}
B.ec7.prototype={
$0(){return C.c4},
$S:72}
B.ec6.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lak,A.an(!1,C.jH,w,w,!0,w,w,new B.ec4(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:423}
B.ec4.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ec5.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aW(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lmu)
if(n)w=C.Da
else w=m?C.cq:C.lk
if(n)v=C.ag
else v=m?C.aJ:C.aA
v=A.aK(w,v,p,p)
if(n)w="Verifica\xe7\xe3o completa"
else w=m?"H\xe1 diferen\xe7as para rever":"Verifica\xe7\xe3o incompleta"
l.push(A.a9(!1,C.H,p,p,!0,p,p,p,!0,p,p,v,p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(w,p,p,p,p,p,p,p,p,p),p,p,p))
l.push(A.b(k==null?"Verifica\xe7\xe3o di\xe1ria: pendente":"\xdaltima execu\xe7\xe3o di\xe1ria: "+A.aN("dd/MM/yyyy HH:mm",p).m(k.bT()),p,p,p,p,p,p,p,p,p))
for(o=E.bO(o.h(d,"items")),w=o.length,u=0;u<o.length;o.length===w||(0,A.t)(o),++u){t=o[u]
v=J.x(t)
if(J.H(v.h(t,"bad"),!0))s=C.cq
else s=J.H(v.h(t,"unknown"),!0)?C.lk:C.cN
if(J.H(v.h(t,"bad"),!0))r=C.aJ
else r=J.H(v.h(t,"unknown"),!0)?C.aA:C.ag
l.push(A.a9(!1,C.H,!0,p,!0,p,p,p,!0,p,p,A.aK(s,r,p,p),p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(A.d(v.h(t,"name")),p,p,p,p,p,p,p,p,p),p,A.b(A.d(v.h(t,"count")),p,p,p,p,p,p,p,p,p),p))}return A.G(l,C.aL,p,C.i,C.l,0,C.n)},
$S:101}
B.jMr.prototype={
$1(d){return this.bUJ(d)},
bUJ(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fr(),x.k)
if(d.p($.Tm(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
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
$S:100}
B.dpz.prototype={
$0(){var w=this.a,v=$.kd9()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpC.prototype={
$0(){return C.c4},
$S:72}
B.dpB.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kKF,A.an(!1,C.jH,w,w,!0,w,w,new B.dpy(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:423}
B.dpy.prototype={
$0(){var w=this.a,v=$.kd9()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dpA.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.liz)
v.push(A.bd(C.T,A.a([new F.oB("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oB("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oB("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.aa(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:194}
B.jXA.prototype={
$1(d){return this.bVx(d)},
bVx(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
$S:100}
B.jXC.prototype={
$1(d){return new B.jXB(d.p($.ag(),x.A),d)},
$S:5503}
B.jXB.prototype={
$3(d,e,f){return this.bVy(d,e,f)},
$C:"$3",
$R:3,
bVy(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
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
$S:5504}
B.i4X.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i4Y.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i55.prototype={
$0(){return C.c4},
$S:72}
B.i54.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lto,A.an(!1,C.jH,w,w,!0,w,w,new B.i50(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:423}
B.i50.prototype={
$0(){var w=this.a.gv(),v=$.kdA()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.i53.prototype={
$1(d){return A.o7(new A.CW(A.a([$.rk(),$.Dk(),$.HO()],x.U)),new B.i51(this.a,this.b,d),null)},
$S:5505}
B.i51.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdj())===!0&&!$.rk().a&&!$.Dk().a&&!$.HO().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.ld5,k,g?new B.i4Z(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i52(A.cN(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kWR)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i5_(r,q):k
v.push(A.jV(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:176}
B.i4Z.prototype={
$0(){return this.a.acW(null,null)},
$S:0}
B.i52.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:533}
B.i5_.prototype={
$1(d){return this.a.acW(this.b,d)},
$S:4}
B.i59.prototype={
$1(d){return this.a.k(new B.i58())},
$S:3}
B.i58.prototype={
$0(){},
$S:0}
B.i5a.prototype={
$1(d){return this.a.k(new B.i57())},
$S:3}
B.i57.prototype={
$0(){},
$S:0}
B.i5b.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jXx(u.c,6)
t=u.c
w=2
return A.e(A.ej(u.b,A.fn(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.ba,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i56(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i56.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i5c.prototype={
$0(){return A.ao(this.a).a_("/goals",null,x.X)},
$S:0}
B.ien.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:120}
B.ieo.prototype={
$1(d){return d.a===this.a.x},
$S:120}
B.ies.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.iep.prototype={
$1(d){var w=this.a
return w.k(new B.iem(w,d))},
$S:5}
B.iem.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ieq.prototype={
$1(d){return this.a.k(new B.iel())},
$S:3}
B.iel.prototype={
$0(){},
$S:0}
B.ier.prototype={
$1(d){var w=this.a
return w.k(new B.iek(w,d))},
$S:5}
B.iek.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k5Q.prototype={
$1(d){return this.bVP(d)},
bVP(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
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
B.k5S.prototype={
$1(d){return new B.k5R(d.p($.ag(),x.A),d)},
$S:5506}
B.k5R.prototype={
$3(d,e,f){return this.bVQ(d,e,f)},
$C:"$3",
$R:3,
bVQ(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
$S:5507}
B.iyw.prototype={
$0(){return this.a.x=!0},
$S:0}
B.iyx.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iyv.prototype={
$1(d){var w=this
return new A.eJ(new B.iyu(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.iyu.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.eeS,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iyo()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c7(A.iu(q,A.G(A.a([n,A.bX(C.SJ,l,!0,!1,k,q,new B.iyp(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.K_,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iyq()),A.bw(!0,q,!1,q,v,D.ecX,q,!1,q,q,q,q,C.ax,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iyr())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.A)
return A.bc(A.a([A.an(!1,C.a0,q,q,!0,q,q,new B.iys(d),q,q),A.aY(C.b5,q,new B.iyt(m,p,d,o,w,v),q)],s),q,k,q,D.lka)},
$S:31}
B.iyo.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:21}
B.iyp.prototype={
$1(d){return this.b.$1(new B.iyn(this.a,d))},
$S:5}
B.iyn.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.iyq.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:21}
B.iyr.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:21}
B.iys.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.iyt.prototype={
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
B.iyI.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdj())!==!0}if(v)v=w
else{v=this.a
v=v.gd8Q(v)}return A.mA(!1,C.N,w,C.az,w,w,D.lhu,w,w,w,v,w,w)},
$S:5508}
B.iyL.prototype={
$0(){return C.c4},
$S:72}
B.iyK.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kNX,A.an(!1,C.jH,w,w,!0,w,w,new B.iyC(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:423}
B.iyC.prototype={
$0(){var w=this.a.gv(),v=$.kdF()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.iyJ.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.cd(d,new B.iyD(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a3(e,new B.iyE())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.iyF(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.cz8],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iO(C.a4r,!1,!1,g,new B.iyG(f),i,w,h)],u)
if(v.length===0)h.push(D.kQa)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dX,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iU($.rk(),new B.iyH(f,t,o,q),i,i,p),C.bj],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:138}
B.iyD.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:722}
B.iyE.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.iyF.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.iyG.prototype={
$1(d){var w=this.a
return w.k(new B.iyB(w,d))},
$S:33}
B.iyB.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.iyH.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdj())!==!0}o=o?q:new B.iyy(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.H(v.h(w,"done"),!0)?C.aEB:C.aEC,q,q,q)
o=A.cx(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cx(C.oW,D.kMS,u?q:new B.iyz(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdj())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.as(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.iyA(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d8,C.O,0,8)},
$S:5509}
B.iyy.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Z2(A.d(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.iyz.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdj()
return A.bhB(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.iyA.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.chB(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.Z2(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k8Q.prototype={
$1(d){return new B.k8P(d)},
$S:5510}
B.k8P.prototype={
$2(d,e){return this.bW8(d,e)},
bW8(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:614}
B.iQY.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iQZ.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iR_.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iR0.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iR3.prototype={
$0(){return C.c4},
$S:72}
B.iR2.prototype={
$2(d,e){return D.loz},
$S:43}
B.iR1.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kTe
w=A.a3(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iR4(A.cN(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kWa],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:194}
B.iR4.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2d.prototype,"gd17","acK",0)
v(B.bcp.prototype,"gd8Q","Z1",0)
w(B.bdU.prototype,"gded","aAq",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mN,[B.jMU,B.jMV,B.jMX,B.jVD,B.jVE,B.idJ,B.f9s,B.fav,B.i76,B.i77,B.hJR,B.hJO,B.hJN,B.j90,B.j92,B.j91,B.eqL,B.eqO,B.eqV,B.eqK,B.eqE,B.eqF,B.eqG,B.eqH,B.jce,B.ctE,B.ctH,B.cxL,B.cxK,B.fYG,B.jHa,B.jH9,B.fXs,B.fXv,B.fXJ,B.fXy,B.fXW,B.fXP,B.fXQ,B.fXR,B.fXS,B.fXT,B.ec5,B.jMr,B.dpA,B.jXA,B.jXC,B.jXB,B.i53,B.i52,B.i5_,B.i59,B.i5a,B.ien,B.ieo,B.ies,B.iep,B.ieq,B.ier,B.k5Q,B.k5S,B.k5R,B.iyv,B.iyo,B.iyp,B.iyq,B.iyr,B.iyI,B.iyJ,B.iyD,B.iyF,B.iyG,B.iyH,B.k8Q,B.iR1,B.iR4])
w(A.qQ,[B.jMW,B.ixS,B.eqY,B.eqW,B.ctF,B.ctI,B.cxM,B.fYH,B.fay,B.i0q,B.jH6,B.fXN,B.fXK,B.fXM,B.ec6,B.dpB,B.i54,B.i51,B.iyu,B.iyK,B.iyE,B.k8P,B.iR2])
v(B.aLZ,A.alN)
w(A.at,[B.a9M,B.dMI])
w(A.U,[B.a0g,B.akU,B.aLY,B.aW7,B.am1])
w(A.ac,[B.bVd,B.bNX,B.bSI,B.c71,B.bXC])
w(A.p0,[B.fBx,B.f9q,B.f9r,B.f9t,B.ixT,B.ixR,B.ixU,B.ixQ,B.i71,B.i72,B.i73,B.i74,B.i75,B.i78,B.i79,B.i7a,B.hJP,B.hJQ,B.eqP,B.eqQ,B.eqM,B.eqN,B.eqT,B.eqU,B.eqX,B.eqR,B.eqS,B.eqI,B.eqJ,B.ctD,B.ctG,B.ctC,B.cxN,B.fax,B.faw,B.i0p,B.i0o,B.fXw,B.fXx,B.fXt,B.fXu,B.fXE,B.fXF,B.fXG,B.fXD,B.fXH,B.fXC,B.fXI,B.fXB,B.fXL,B.fXz,B.fXA,B.fXO,B.fXU,B.fXV,B.ec7,B.ec4,B.dpz,B.dpC,B.dpy,B.i4X,B.i4Y,B.i55,B.i50,B.i4Z,B.i58,B.i57,B.i5b,B.i56,B.i5c,B.iem,B.iel,B.iek,B.iyw,B.iyx,B.iyn,B.iys,B.iyt,B.iyL,B.iyC,B.iyB,B.iyy,B.iyz,B.iyA,B.iQY,B.iQZ,B.iR_,B.iR0,B.iR3])
w(A.aw,[B.brn,B.b58])
v(B.c9g,A.a_C)
w(A.tX,[B.aNI,B.aNK,B.aOm,B.aOe,B.aO9,B.aJ1,B.aQ9,B.aWp,B.aWq,B.aXB,B.aYg,B.aZV])
w(A.uG,[B.b2d,B.bSH,B.caU,B.c82,B.c1V,B.bNY,B.bXB,B.c7D,B.c7E,B.c9l,B.bcp,B.bdU])
w(A.BH,[B.bkR,B.blz,B.bKQ,B.bzz])})()
A.pq(b.typeUniverse,JSON.parse('{"a0g":{"U":[],"q":[],"w":[]},"bVd":{"ac":["a0g"]},"aNI":{"U":[],"q":[],"w":[]},"aNK":{"U":[],"q":[],"w":[]},"aOm":{"U":[],"q":[],"w":[]},"aOe":{"U":[],"q":[],"w":[]},"aO9":{"U":[],"q":[],"w":[]},"brn":{"aw":[],"q":[],"w":[]},"c9g":{"cH":[]},"b2d":{"ac":["aNI"]},"bSH":{"ac":["aNK"]},"caU":{"ac":["aOm"]},"c82":{"ac":["aOe"]},"c1V":{"ac":["aO9"]},"aJ1":{"U":[],"q":[],"w":[]},"akU":{"U":[],"q":[],"w":[]},"bNY":{"ac":["aJ1"]},"bNX":{"ac":["akU"]},"bkR":{"U":[],"q":[],"w":[]},"blz":{"U":[],"q":[],"w":[]},"aLY":{"U":[],"q":[],"w":[]},"aW7":{"U":[],"q":[],"w":[]},"b58":{"aw":[],"q":[],"w":[]},"bSI":{"ac":["aLY"]},"c71":{"ac":["aW7"]},"aQ9":{"U":[],"q":[],"w":[]},"am1":{"U":[],"q":[],"w":[]},"bXB":{"ac":["aQ9"]},"bXC":{"ac":["am1"]},"bKQ":{"U":[],"q":[],"w":[]},"bzz":{"U":[],"q":[],"w":[]},"aWp":{"U":[],"q":[],"w":[]},"c7D":{"ac":["aWp"]},"aWq":{"U":[],"q":[],"w":[]},"aXB":{"U":[],"q":[],"w":[]},"c7E":{"ac":["aWq"]},"c9l":{"ac":["aXB"]},"aYg":{"U":[],"q":[],"w":[]},"bcp":{"ac":["aYg"]},"aZV":{"U":[],"q":[],"w":[]},"bdU":{"ac":["aZV"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,J<f,@>,Q)"),j:w("O<~>(f,f?,J<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<J<f,@>>"),v:w("P<mR>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cH?>"),w:w("d7<atN>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pk"),C:w("bJ4"),O:w("cu<f>"),B:w("iU<Q>"),V:w("N<bW>"),l:w("q"),q:w("ys"),y:w("Q"),z:w("@"),S:w("r"),X:w("at?"),g:w("yi?"),D:w("hX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bGr=new B.aJ1(null)
D.bKa=new B.bkR(null)
D.bSs=new B.blz(null)
D.dgP=new B.aNI(null)
D.dgR=new B.aNK(null)
D.dhx=new B.aOm(null)
D.dhp=new B.aOe(null)
D.dhk=new B.aO9(null)
D.hRG=w([D.dgP,D.dgR,D.dhx,D.dhp,D.dhk],x.p)
D.kvk=new A.mG(null,D.hRG,null,null)
D.dbs=new I.G8(D.kvk,null)
D.cST=new A.cJ(1,C.av,D.dbs,null)
D.h2z=w([M.CB,D.cST],x.p)
D.c1G=new A.fZ(C.A,C.i,C.l,C.o,null,C.n,null,0,D.h2z,null)
D.cvS=new B.aLY(null)
D.PM=new B.aLZ(0,"paid")
D.cvV=new B.aLZ(1,"doesNotAmortize")
D.cvW=new B.aLZ(2,"horizonExceeded")
D.cz8=new A.aT(null,C.a4r,C.U,null,x.c)
D.kWE=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.czs=new A.aT(null,D.kWE,C.U,null,x.r)
D.ayC=new A.bo(0,10,0,10)
D.dbN=new K.dL("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eaD=new B.aQ9(null)
D.eaS=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ebc=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecE=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecX=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeS=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh0=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehp=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiv=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejn=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ek1=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jLJ=new A.p(C.nT,"Contas e d\xedvidas")
D.joR=new A.p(C.dG,"Impostos e patrim\xf3nio")
D.jmq=new A.p(C.oP,"Procurar")
D.jgN=new A.p(C.hQ,"Prefer\xeancias")
D.heg=w([S.any,D.jLJ,D.joR,D.jmq,D.jgN],A.aB("P<+(ah,f)>"))
D.lfN=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cxS=new A.aT("weekly",D.lfN,C.U,null,x.r)
D.cxI=new A.aT("monthly",C.a4c,C.U,null,x.r)
D.cyf=new A.aT("yearly",C.byj,C.U,null,x.r)
D.hTR=w([D.cxS,D.cxI,D.cyf],x.I)
D.iRY=new B.bzz(null)
D.j2D=new A.D(C.bL,C.hH,null)
D.l3B=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j4b=new A.D(C.lY,D.l3B,null)
D.ka0=new B.aW7(null)
D.klT=new B.aWp(null)
D.klU=new B.aWq(null)
D.lcO=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krH=new A.d3(D.lcO,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lnp=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krW=new A.d3(D.lnp,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ldJ=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksy=new A.d3(D.ldJ,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l2g=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ksJ=new A.d3(D.l2g,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l58=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ksS=new A.d3(D.l58,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lde=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kt8=new A.d3(D.lde,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lfp=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ktb=new A.d3(D.lfp,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kNm=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktd=new A.d3(D.kNm,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kTq=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ktm=new A.d3(D.kTq,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ktC=new B.aXB(null)
D.kyn=new B.aYg(null)
D.kJf=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kKz=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kKF=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kLc=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kMS=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kNX=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kOC=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kQa=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kQd=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kQP=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kRN=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kSg=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kT3=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kTe=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kU0=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kUK=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kUT=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kVn=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kWa=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kWR=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kZm=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.kZG=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l0y=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.lak=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lb3=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lbg=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.ld5=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.le3=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lhu=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.liz=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lka=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lkb=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.lkq=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lm4=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lm5=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.lmc=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lmu=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lmx=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lmM=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lo8=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.loz=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lp7=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lq0=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lqY=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lrM=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lto=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lva=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lw4=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lwP=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lwV=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lBu=new A.cu("allocation-date",x.O)
D.lBw=new A.cu("allocation-value",x.O)
D.lBz=new A.cu("income-amount",x.O)
D.lBB=new A.cu("income-date",x.O)
D.lBA=new A.cu("income-name",x.O)
D.lBC=new A.cu("allocation-name",x.O)
D.lBE=new A.cu("income-received",x.O)
D.lBO=new A.cu("allocation-target",x.O)
D.lCe=new B.bKQ(null)
D.lCz=new B.aZV(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lWD","kbz",()=>A.aN("dd/MM/yyyy",null))
w($,"m2f","kca",()=>C.a2.$1$1(new B.j90(),x.P))
w($,"m2g","kXT",()=>A.dr(new B.j92(),x._))
w($,"m2T","kce",()=>C.a2.$1$1(new B.jce(),x.P))
w($,"m7x","kcS",()=>C.a2.dS(0,new B.jH6(),x.P,x.N))
w($,"m7z","kYX",()=>A.dr(new B.jHa(),x._))
w($,"m9u","kd9",()=>C.a2.$1$1(new B.jMr(),x.P))
w($,"mbu","kdA",()=>C.a2.$1$1(new B.jXA(),x.P))
w($,"mbv","kZA",()=>A.dr(new B.jXC(),x.o))
w($,"mbw","kto",()=>$.Fr())
w($,"mcl","kdF",()=>C.a2.$1$1(new B.k5Q(),x.E))
w($,"mcm","kZQ",()=>A.dr(new B.k5S(),x.j))
w($,"mdM","l_b",()=>A.dr(new B.k8Q(),x.u))})()};
(a=>{a["20D36KG8gaOfaAdzJeuD7sJoIKY="]=a.current})($__dart_deferred_initializers__);