((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lBx(d){var w=A.T(d),v=w.j("cz<1,K<f,@>>"),u=A.E(new A.cz(new A.N(d,new B.jKF(),w.j("N<1>")),new B.jKG(),v),v.j("F.E"))
C.b.a3(u,new B.jKH(new B.jKI()))
return u},
jKF:function jKF(){},
jKG:function jKG(){},
jKI:function jKI(){},
jKH:function jKH(d){this.a=d},
chj(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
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
kIA(d,e,f){var w,v,u,t,s,r,q,p=!0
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
if(f<=r)return new B.a9A(D.cvx,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9A(D.PH,t,v,u,q,0);++t}p=w===0
s=p?D.PH:D.cvy
return new B.a9A(s,p?0:1200,v,u,0,w)},
lEq(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jTm())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.J(A.cM("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.eJ(A.a([v,q,p,r],x.n),new B.jTn())||v>1e15||q>1e15||p>1e15)throw A.J(A.cM("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dM1(v,q,(f+g*i*12)/100,p)},
aLH:function aLH(d,e){this.a=d
this.b=e},
a9A:function a9A(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dM1:function dM1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jTm:function jTm(){},
jTn:function jTn(){},
l2X(d){return new B.a07(d,null)},
a07:function a07(d,e){this.c=d
this.a=e},
bUD:function bUD(){this.c=this.a=null},
fAc:function fAc(d){this.a=d},
bqW:function bqW(d,e){this.c=d
this.a=e},
c8D:function c8D(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
icl:function icl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aNq:function aNq(d){this.a=d},
b1T:function b1T(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
f85:function f85(d,e){this.a=d
this.b=e},
f87:function f87(d){this.a=d},
f86:function f86(d,e){this.a=d
this.b=e},
f88:function f88(d,e){this.a=d
this.b=e},
aNs:function aNs(d){this.a=d},
bS6:function bS6(){this.d=$
this.c=this.a=null},
f9a:function f9a(d){this.a=d},
aO4:function aO4(d){this.a=d},
cag:function cag(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iwu:function iwu(){},
iwv:function iwv(d){this.a=d},
iwt:function iwt(){},
iww:function iww(d){this.a=d},
iws:function iws(){},
aNX:function aNX(d){this.a=d},
c7p:function c7p(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i5E:function i5E(d){this.a=d},
i5F:function i5F(d){this.a=d},
i5G:function i5G(d,e,f){this.a=d
this.b=e
this.c=f},
i5H:function i5H(d){this.a=d},
i5J:function i5J(d){this.a=d},
i5K:function i5K(d){this.a=d},
i5I:function i5I(){},
i5L:function i5L(d,e){this.a=d
this.b=e},
i5M:function i5M(d){this.a=d},
i5N:function i5N(d){this.a=d},
aNS:function aNS(d){this.a=d},
c1j:function c1j(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hIs:function hIs(d){this.a=d},
hIt:function hIt(d,e){this.a=d
this.b=e},
hIu:function hIu(){},
hIr:function hIr(){},
hIq:function hIq(d){this.a=d},
j6P:function j6P(){},
j6R:function j6R(){},
j6Q:function j6Q(d,e){this.a=d
this.b=e},
aIK:function aIK(d){this.a=d},
bNp:function bNp(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
epw:function epw(d){this.a=d},
epx:function epx(d){this.a=d},
eps:function eps(d,e,f){this.a=d
this.b=e
this.c=f},
epv:function epv(d){this.a=d},
ept:function ept(d){this.a=d},
epu:function epu(d){this.a=d},
epF:function epF(d,e){this.a=d
this.b=e},
epA:function epA(d){this.a=d},
epB:function epB(d){this.a=d},
epE:function epE(){},
epD:function epD(){},
epC:function epC(d){this.a=d},
epy:function epy(d,e){this.a=d
this.b=e},
epz:function epz(d,e){this.a=d
this.b=e},
akF:function akF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNo:function bNo(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
epr:function epr(d){this.a=d},
epl:function epl(){},
epm:function epm(){},
epn:function epn(){},
epo:function epo(d){this.a=d},
epp:function epp(d){this.a=d},
epq:function epq(d,e){this.a=d
this.b=e},
ja2:function ja2(){},
bkp:function bkp(d){this.a=d},
csW:function csW(d){this.a=d},
csZ:function csZ(){},
csY:function csY(){},
csX:function csX(d,e,f){this.a=d
this.b=e
this.c=f},
ct0:function ct0(){},
ct_:function ct_(){},
csV:function csV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bl7:function bl7(d){this.a=d},
cx5:function cx5(){},
cx4:function cx4(){},
cx3:function cx3(){},
cx2:function cx2(){},
cfA(d){var w=A.YH(d)
return w==null||w>1e11?null:w},
b4N:function b4N(d,e,f){this.c=d
this.d=e
this.a=f},
fXm:function fXm(d){this.a=d},
fXl:function fXl(d){this.a=d},
aLG:function aLG(d){this.a=d},
bS7:function bS7(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
f9d:function f9d(){},
f9c:function f9c(d){this.a=d},
f9b:function f9b(){},
aVO:function aVO(d){this.a=d},
c6o:function c6o(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i_2:function i_2(){},
i_1:function i_1(d){this.a=d},
i_0:function i_0(){},
jET:function jET(){},
jEX:function jEX(){},
jEW:function jEW(d,e){this.a=d
this.b=e},
aPR:function aPR(d){this.a=d},
bX0:function bX0(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fWb:function fWb(d){this.a=d},
fWc:function fWc(d){this.a=d},
fW7:function fW7(d,e,f){this.a=d
this.b=e
this.c=f},
fWa:function fWa(d){this.a=d},
fW8:function fW8(d){this.a=d},
fW9:function fW9(d){this.a=d},
fWs:function fWs(d,e,f){this.a=d
this.b=e
this.c=f},
fWj:function fWj(d,e){this.a=d
this.b=e},
fWk:function fWk(d){this.a=d},
fWl:function fWl(d,e){this.a=d
this.b=e},
fWi:function fWi(d,e){this.a=d
this.b=e},
fWm:function fWm(d){this.a=d},
fWh:function fWh(d){this.a=d},
fWn:function fWn(d,e){this.a=d
this.b=e},
fWg:function fWg(d,e){this.a=d
this.b=e},
fWq:function fWq(){},
fWp:function fWp(){},
fWo:function fWo(d){this.a=d},
fWr:function fWr(){},
fWd:function fWd(d){this.a=d},
fWe:function fWe(d,e){this.a=d
this.b=e},
fWf:function fWf(d,e){this.a=d
this.b=e},
alN:function alN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bX1:function bX1(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fWB:function fWB(d){this.a=d},
fWu:function fWu(){},
fWv:function fWv(d){this.a=d},
fWw:function fWw(){},
fWx:function fWx(d){this.a=d},
fWt:function fWt(d,e){this.a=d
this.b=e},
fWy:function fWy(d){this.a=d},
fWz:function fWz(d){this.a=d},
fWA:function fWA(d,e){this.a=d
this.b=e},
bKi:function bKi(d){this.a=d},
eba:function eba(){},
eb9:function eb9(d){this.a=d},
eb7:function eb7(d){this.a=d},
eb8:function eb8(){},
jKc:function jKc(){},
bz7:function bz7(d){this.a=d},
doT:function doT(d){this.a=d},
doW:function doW(){},
doV:function doV(d){this.a=d},
doS:function doS(d){this.a=d},
doU:function doU(){},
jVi:function jVi(){},
jVk:function jVk(){},
jVj:function jVj(d,e){this.a=d
this.b=e},
aW5:function aW5(d){this.a=d},
c7_:function c7_(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i3z:function i3z(d){this.a=d},
i3A:function i3A(d){this.a=d},
i3I:function i3I(){},
i3H:function i3H(d){this.a=d},
i3D:function i3D(d){this.a=d},
i3G:function i3G(d,e){this.a=d
this.b=e},
i3E:function i3E(d,e,f){this.a=d
this.b=e
this.c=f},
i3B:function i3B(d){this.a=d},
i3F:function i3F(d){this.a=d},
i3C:function i3C(d,e){this.a=d
this.b=e},
aW6:function aW6(d){this.a=d},
c70:function c70(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i3M:function i3M(d){this.a=d},
i3L:function i3L(){},
i3N:function i3N(d){this.a=d},
i3K:function i3K(){},
i3O:function i3O(d,e,f){this.a=d
this.b=e
this.c=f},
i3J:function i3J(d,e){this.a=d
this.b=e},
i3P:function i3P(d){this.a=d},
aXh:function aXh(d){this.a=d},
c8I:function c8I(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
id_:function id_(d){this.a=d},
id0:function id0(d){this.a=d},
id4:function id4(d){this.a=d},
id1:function id1(d){this.a=d},
icZ:function icZ(d,e){this.a=d
this.b=e},
id2:function id2(d){this.a=d},
icY:function icY(){},
id3:function id3(d){this.a=d},
icX:function icX(d,e){this.a=d
this.b=e},
k3y:function k3y(){},
k3A:function k3A(){},
k3z:function k3z(d,e){this.a=d
this.b=e},
aXX:function aXX(d){this.a=d},
bc1:function bc1(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
ix8:function ix8(d){this.a=d},
ix9:function ix9(d){this.a=d},
ix7:function ix7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ix6:function ix6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ix0:function ix0(){},
ix1:function ix1(d,e){this.a=d
this.b=e},
ix_:function ix_(d,e){this.a=d
this.b=e},
ix2:function ix2(){},
ix3:function ix3(){},
ix4:function ix4(d){this.a=d},
ix5:function ix5(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ixk:function ixk(d,e){this.a=d
this.b=e},
ixn:function ixn(){},
ixm:function ixm(d){this.a=d},
ixe:function ixe(d){this.a=d},
ixl:function ixl(d,e,f){this.a=d
this.b=e
this.c=f},
ixf:function ixf(){},
ixg:function ixg(){},
ixh:function ixh(d){this.a=d},
ixi:function ixi(d){this.a=d},
ixd:function ixd(d,e){this.a=d
this.b=e},
ixj:function ixj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ixa:function ixa(d,e){this.a=d
this.b=e},
ixb:function ixb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ixc:function ixc(d,e,f){this.a=d
this.b=e
this.c=f},
k6l:function k6l(){},
k6k:function k6k(d){this.a=d},
aZA:function aZA(d){this.a=d},
bdw:function bdw(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iPs:function iPs(d){this.a=d},
iPt:function iPt(d){this.a=d},
iPu:function iPu(d){this.a=d},
iPv:function iPv(d){this.a=d},
iPy:function iPy(){},
iPx:function iPx(){},
iPw:function iPw(){},
iPz:function iPz(d,e){this.a=d
this.b=e},
lu2(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.J(A.cM("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.J(A.cM("Frequ\xeancia n\xe3o suportada.",null))
w=A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jVf(A.fm(A.u(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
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
if(A.e6(t)===7)t=t.aN(864e8)}else t=A.jVf(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.dM1.prototype={}
B.a07.prototype={
N(){return new B.bUD()}}
B.bUD.prototype={
ap(){this.az()
I.HE()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u1,A.ar(u,!1,u,u,u,u,u,u,u,u,C.bV,u,u,u,u,new B.fAc(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.hdM[w]
s.push(new A.d9(v.b,u,A.aK(v.a,u,u,u),u))}return new I.G4(new A.lc(5,t,A.aD(A.aG(r,u,u,A.mj(u,!0,u,s),u,u,u,u,u,D.lw1),u,D.c1j,u,u),u),u)}}
B.bqW.prototype={
D(d){var w=null,v=A.v(d),u=A.v(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.kt(w,w,w,new B.c8D(this.c,v.ax.b,u,w),C.bB),w)}}
B.c8D.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jj)
v=C.b.aV(j,C.ft)-w
u=new B.icl(k,e,w,v===0?1:v)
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
aaW(d){return this.cS1(d)},
cS1(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$aaW=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.ef(),x.C).uO(d),$async$aaW)
case 7:p=f
o=p.geI()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.aa("Movimento indispon\xedvel nesta carteira.")
throw A.J(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$aaW)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.krU)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aaW,v)},
ap(){this.az()
this.ar0()},
ar0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$ar0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ah(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.ak(m.al("deleted_at","is.null")),m.$ti.c),$async$ar0)
case 7:p=e
if(r.c!=null)r.k(new B.f85(r,p))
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
return A.l($async$ar0,v)},
acv(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acv=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ks4)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aW(null,null,!0,null,new B.f87(t),s,null,!0,!0,x.P),$async$acv)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ah(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acv)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.ksH)
case 1:return A.k(u,v)}})
return A.l($async$acv,v)},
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
u=A.H(A.a([i,new K.dK("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a6(j.h(g,"per_day"))<10,m,m),C.S,C.by_,new B.bqW(h,m)],u),C.t,m,C.i,C.l,0,C.n)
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
p=o==null?"":$.k9_().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.a9(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.f88(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bN(v?m:J.o(e,"list")).length===0)h.push(C.bAB)
h=A.H(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bo("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lBF,D.iRq,new E.bo("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bo("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cw(!1,C.N,m,C.jS,m,m,D.l_M,m,m,m,$.rd().a?m:this.gd0f(),m,m),m,m),D.klj,D.klk,D.ksX],i))}}
B.aNs.prototype={
N(){return new B.bS6()}}
B.bS6.prototype={
D(d){return H.hK(A.a([D.lBk,new E.bo("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cq(new B.f9a(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bJO,D.cvu,D.bS6],x.p))}}
B.aO4.prototype={
N(){var w=$.a2()
return new B.cag(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cag.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.u(new A.A(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.iwu())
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
r.push(A.a9(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aK(C.u6,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.k9_().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dbq)
r=A.H(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a6(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kxF,new E.bo("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bo("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bc(C.T,A.a([new G.cK("Rendimento anual",w,"\u20ac",new B.iwv(l),140,k),new G.cK("Idade",u,k,new B.iww(l),90,k),new K.dK(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.eac,D.bG6,Q.boz,D.k9r],s))}}
B.aNX.prototype={
N(){var w=x.t
return new B.c7p(new A.Z(C.M,$.a2()),A.a([],w),A.a([],w))}}
B.c7p.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7B(d){return this.cAq(d)},
cAq(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7B=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aJ(i)<2){r.k(new B.i5E(r))
w=1
break}r.k(new B.i5F(r))
q=k.n(0,$.ah(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").au(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aip("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bK(0,"transaction_date",!1).cT(12),$async$a7B)
case 7:o=f
k=q.H("accounts").au(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.ak(k.al("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.ak(k.al("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cT(6),$async$a7B)
case 8:n=f
if(r.c!=null)r.k(new B.i5G(r,o,n))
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
case 6:if(r.c!=null)r.k(new B.i5H(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7B,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.mG(new A.N(P.Ed,new B.i5J(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bV,j,j,j,j,j,j,k.z?D.j24:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i5K(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bg],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHv,j,j,j,j,j,new B.i5L(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bo("Ferramentas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.Jx,j,j,j,j,j,new B.i5M(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bo("Contas",j,A.H(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aV(A.d(n==null?"":n))
n=m==null?"":$.k9_().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.a9(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i5N(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bo("Movimentos",j,A.H(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.aqR)
return H.hK(i)}}
B.aNS.prototype={
N(){return new B.c1j(new A.Z(C.M,$.a2()))}}
B.c1j.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dk(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bo("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cw(!1,C.N,u,C.acD,u,u,C.byM,u,u,u,new B.hIs(d),u,u),u,u),new E.bo("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a7(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.adP,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jY,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.ar(u,!1,u,u,u,u,u,u,u,u,C.iw,u,u,u,u,new B.hIt(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bo("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iR($.bx(),new B.hIu(),u,u,x.B),u,u)],w))}}
B.aIK.prototype={
N(){return new B.bNp()}}
B.bNp.prototype={
gUW(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Td(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HG().a}}return v},
a4D(d,e,f,g){return this.ddF(d,e,f,g)},
ddF(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4D=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gUW()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.epw(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kVi(),x._).$3(d,f,g),$async$a4D)
case 7:p=$.k9B()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.kst)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.epx(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4D,v)},
UH(d){return this.csk(d)},
csk(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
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
return A.e(A.aW(null,null,!0,null,new B.eps(t,d,r),s,null,!0,!0,x.P),$async$UH)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4D(r.a,q,p,!1),$async$UH)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UH,v)},
a4C(d,e){return this.cZD(0,e)},
cZD(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4C=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gUW()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.epv(e),s,null,!0,!0,x.y),$async$a4C)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4D(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4C)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4C,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fJ(),x.g)
w=v.p($.k9B(),x.b)
return A.o5(new A.CQ(A.a([$.rd(),$.bx(),$.De(),$.HG()],x.U)),new B.epF(this,w),null)}}
B.akF.prototype={
N(){return new B.bNo(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bNo.prototype={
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
gana(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aN("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaLF(),t.gaXM(),t.gaLG(),t.gana()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iR($.bx(),new B.epr(this),null,null,x.B)}}
B.bkp.prototype={
a4W(d,e,f,g){return this.cRG(0,e,f,g)},
cRG(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a4W=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.e(f.n(0,$.ef(),x.C).uO(g),$async$a4W)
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
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a4W)
case 8:l=$.k9F()
if(f.e==null)A.W(A.aa(y.b))
f.gag().a6(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.krh)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4W,v)},
aj(d,e){var w=null,v=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.csW(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bo("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.k9F(),x.b),new B.csX(this,d,e),new B.csY(),new B.csZ(),!1,!0,!1,x.P,x.l),v,w)}}
B.bl7.prototype={
aj(d,e){return new E.bo("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cx3(),new B.cx4(),new B.cx5(),!1,!0,!1,x.P,x.l),null,null)}}
B.b4N.prototype={
D(d){return A.lN(new B.fXm(this))}}
B.aLG.prototype={
N(){var w=$.a2()
return new B.bS7(new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w))}}
B.bS7.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cfA(r.a.a),p=t.e,o=B.chj(p.a.a,1e4,0),n=t.f,m=B.cfA(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kIA(o,q,m):s,i=k?B.kIA(o,q,m*2):s,h=new B.f9d()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b4N(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.f9c(t),s)],u)
if(j==null||i==null)v.push(D.j3D)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PH&&i.a===D.PH){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cN(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.by,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lnh)
return new E.bo("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.H(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aVO.prototype={
N(){var w=$.a2()
return new B.c6o(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c6o.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cfA(m.a.a),k=q.e,j=B.cfA(k.a.a),i=q.x,h=B.cfA(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cE(C.c.C(f.a.a),p):p,a0=q.r,a1=B.chj(a0.a.a,1e4,-9900),a2=q.w,a3=B.chj(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lEq(a1,a3,l,j,h,d)}catch(w){if(A.an(w) instanceof A.rh)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i_2()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b4N(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i_1(q),p),C.bg],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kU8)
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
i.push(D.kKs)
return new E.bo("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.H(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aPR.prototype={
N(){return new B.bX0()}}
B.bX0.prototype={
gWU(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Td(),x.y))if(w.n(0,$.fJ(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HG().a}}return v},
a8Y(d,e,f,g){return this.d14(d,e,f,g)},
d14(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a8Y=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gWU()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fJ(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fWb(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.kWm(),x._).$3(d,f,g),$async$a8Y)
case 7:p=$.kai()
if(m.e==null)A.W(A.aa(y.b))
m.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ksw)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fWc(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a8Y,v)},
WV(d){return this.csu(d)},
csu(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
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
return A.e(A.aW(null,null,!0,null,new B.fW7(t,d,r),s,null,!0,!0,x.P),$async$WV)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a8Y(r.a,q,p,!1),$async$WV)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$WV,v)},
a8X(d,e){return this.cZG(0,e)},
cZG(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a8X=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gWU()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fJ(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aW(null,null,!0,null,new B.fWa(e),s,null,!0,!0,x.y),$async$a8X)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a8Y(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a8X)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a8X,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fm(),x.k)
u.p($.aQ(),x.D)
u.p($.fJ(),x.g)
w=this.w
if(w==null)w=A.L(A.u(t),A.z(t),1,0,0,0,0)
v=A.aN("yyyy-MM-dd",null).m(w)
return A.o5(new A.CQ(A.a([$.bx(),$.rd(),$.De(),$.HG()],x.U)),new B.fWs(this,v,w),null)}}
B.alN.prototype={
N(){return new B.bX1(new A.d7(null,x.w))},
gdK(){return this.d}}
B.bX1.prototype={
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
bJa(d){var w=C.c.C(d),v=A.aV(w)
return v==null||A.aN("yyyy-MM-dd",null).m(v)!==w||A.u(v)<1900||A.u(v)>2200?null:v},
D(d){return new A.iR($.bx(),new B.fWB(this),null,null,x.B)}}
B.bKi.prototype={
aj(d,e){return new E.bo("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.eb8(),new B.eb9(e),new B.eba(),!1,!0,!1,x.P,x.l),null,null)}}
B.bz7.prototype={
aj(d,e){var w=null,v=e.p($.kaA(),x.b),u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,new B.doT(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bo("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.doU(),new B.doV(e),new B.doW(),!1,!0,!1,x.P,x.l),u,w)}}
B.aW5.prototype={
N(){return new B.c7_()}}
B.c7_.prototype={
acH(d,e){return this.d17(d,e)},
d17(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$acH=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdi()||$.rd().a||$.De().a||$.HG().a){w=1
break}q.k(new B.i3z(q))
t=4
w=7
return A.e(n.n(0,$.kWZ(),x.o).$3(m.a,d,e),$async$acH)
case 7:p=$.kb0()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.kr2)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i3A(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acH,v)},
D(d){var w=this.gv()
return new E.bo("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.kb0(),x.b),new B.i3G(this,w.p($.aQ(),x.D)),new B.i3H(this),new B.i3I(),!1,!0,!1,x.P,x.l),null,null)}}
B.aW6.prototype={
N(){var w=$.a2()
return new B.c70(new A.Z(C.M,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c70.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kqK(),x.k),o=s.w,n=A.YH(o.a.a),m=s.x,l=A.YH(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kLR(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3M(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c8(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.ax,r,r,r,1,r,r,!1,"\u2022",r,new B.i3N(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aN("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bc(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c1(C.fH,A.b(k,r,r,r,r,r,r,r,r,r),new B.i3O(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.lW,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cv(C.mZ,D.lvW,new B.i3P(d),r))
return new E.bo("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.H(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aXh.prototype={
N(){return new B.c8I(new A.Z(C.M,$.a2()))}}
B.c8I.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oU(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.A6
a4=J.ay(a4,new B.id_(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.N(r,new B.id0(d),A.T(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.YH(d.w.a.a):A.o0(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.id4(A.cN(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kqK(),n)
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
J.bn(u,s,B.lu2(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.cz4],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.ei2,l,!0,!0,k,new A.ct("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.id1(d),a0,a0,j)],i)
if(a3.ge1(a3)!=null)a4.push(D.kNS)
if(!q)a4.push(D.ldd)
if(w==null){a1=d.w
a4.push(A.bc(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c8(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.ax,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.id2(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SI,d.y,!0,!0,D.hTl,a0,new B.id3(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.by,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.ct("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bo("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.H(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aXX.prototype={
N(){return new B.bc1()}}
B.bc1.prototype={
YY(d,e){return this.ddG(d,e)},
ddG(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$YY=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.ix8(q))
t=4
w=7
return A.e(n.n(0,$.kXe(),x.j).$3(m.a,d,e),$async$YY)
case 7:p=$.kb5()
if(n.e==null)A.W(A.aa(y.b))
n.gag().a6(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksd)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.ix9(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$YY,v)},
YX(d){return this.ccK(0)},
ccK(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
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
o=A.ktr(null,null,C.e5,!0,null,new B.ix7(m,new A.d7(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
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
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kb5(),x.m),s=u.p($.aQ(),x.D)
return new E.bo("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.H(A.a([new A.iR($.rd(),new B.ixk(w,s),v,v,x.B),A.bm(t,new B.ixl(w,d,s),new B.ixm(w),new B.ixn(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.aZA.prototype={
N(){return new B.bdw(new A.Z(C.M,$.a2()))}}
B.bdw.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aA5(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aA5=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fH(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iPs(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iPt(q))
t=4
o=l.n(0,$.kXx(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aA5)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.aa(y.b))
l.gag().a6(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.ksy)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iPu(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iPv(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aA5,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iPw(),new B.iPx(),new B.iPy(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c8(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.ax,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rd().a?v:w.gddf()
return new E.bo("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.H(A.a([u,C.bg,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aM,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bo(B,q?)","Q(bW)","akF(B)","q(f,a9A)","alN(B)"])
B.jKF.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bM(w.h(d,"debt"))>0},
$S:2}
B.jKG.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:264}
B.jKI.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bM(v.h(d,w)))&&A.bM(v.h(d,w))>=0?A.bM(v.h(d,w)):null},
$S:5462}
B.jKH.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jTm.prototype={
$1(d){return d<0||d>1e11},
$S:56}
B.jTn.prototype={
$1(d){return isFinite(d)},
$S:83}
B.fAc.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.icl.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:893}
B.f85.prototype={
$0(){this.a.w=E.bN(this.b)},
$S:0}
B.f87.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.vY(new B.f86(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rL(r,D.laq)},
$S:103}
B.f86.prototype={
$0(){A.a3(this.a,!1).U(this.b)
return null},
$S:0}
B.f88.prototype={
$0(){return this.a.aaW(A.d(J.o(this.b,"id")))},
$S:0}
B.f9a.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bN(l?n:J.o(m,"list"))
if(!J.G(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lui
if(k.length===0)return D.kU_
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
B.iwu.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1498}
B.iwv.prototype={
$0(){return this.a.k(new B.iwt())},
$S:0}
B.iwt.prototype={
$0(){},
$S:0}
B.iww.prototype={
$0(){return this.a.k(new B.iws())},
$S:0}
B.iws.prototype={
$0(){},
$S:0}
B.i5E.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i5F.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i5G.prototype={
$0(){var w=this.a
w.x=E.bN(this.b)
w.y=E.bN(this.c)},
$S:0}
B.i5H.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i5J.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i5K.prototype={
$1(d){var w=this.a
w.k(new B.i5I())
w.a7B(d)},
$S:3}
B.i5I.prototype={
$0(){},
$S:0}
B.i5L.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i5M.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i5N.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hIs.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hIt.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.KS(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aq_)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hIu.prototype={
$3(d,e,f){var w=null
return A.dU(C.H,w,w,new B.hIr(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:482}
B.hIr.prototype={
$1(d){return R.chC(d).bT(new B.hIq(d),x.y)},
$S:4}
B.hIq.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:1290}
B.j6P.prototype={
$1(d){return this.bRh(d)},
bRh(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
B.j6R.prototype={
$1(d){return new B.j6Q(d.p($.ah(),x.A),d)},
$S:1144}
B.j6Q.prototype={
$3(d,e,f){return this.bRi(d,e,f)},
$C:"$3",
$R:3,
bRi(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
B.epw.prototype={
$0(){return this.a.w=!0},
$S:0}
B.epx.prototype={
$0(){return this.a.w=!1},
$S:0}
B.eps.prototype={
$1(d){return new B.akF(this.b,this.c.e,this.a.gv().n(0,$.Fm(),x.k),null)},
$S:z+3}
B.epv.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.ept(d),w,w),A.am(!1,C.hI,w,w,!0,w,w,new B.epu(d),w,w)],x.p),w,v,w,D.lll)},
$S:6}
B.ept.prototype={
$0(){A.a3(this.a,!1).U(!1)
return null},
$S:0}
B.epu.prototype={
$0(){A.a3(this.a,!1).U(!0)
return null},
$S:0}
B.epF.prototype={
$2(d,e){var w=null,v=this.a,u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cu,w,w,w,w,v.w?w:new B.epA(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bc(C.T,A.a([u,A.ar(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gUW()?new B.epB(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bo("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.epC(v),new B.epD(),new B.epE(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.epA.prototype={
$0(){var w=this.a.gv(),v=$.k9B()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.epB.prototype={
$0(){return this.a.UH(null)},
$S:0}
B.epE.prototype={
$0(){return C.c4},
$S:72}
B.epD.prototype={
$2(d,e){return D.lle},
$S:43}
B.epC.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bN(j.h(d,"items")),h=A.z2("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.G(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.G(j.h(d,"has_alert"),!0)&&J.G(j.h(d,n),!0))f.push(D.llG)
f.push(D.lvc)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.am(!1,D.lof,m,m,!0,m,m,v.gUW()?new B.epy(v,t):m,m,m)
r.push(new A.na(C.O,C.T,0,0,C.X,A.a([s,A.am(!1,D.kYV,m,m,!0,m,m,v.gUW()?new B.epz(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayq,A.H(r,C.t,m,C.i,C.l,0,C.n),m))}return A.H(f,C.t,m,C.i,C.l,0,C.n)},
$S:99}
B.epy.prototype={
$0(){return this.a.UH(this.b)},
$S:0}
B.epz.prototype={
$0(){return this.a.a4C(0,this.b)},
$S:0}
B.epr.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c7(A.is(w,A.H(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaLF(),D.ecd,w,!1,w,w,w,D.lAJ,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epl()),A.bw(!0,w,!1,w,v.gaXM(),D.egz,w,!1,w,w,w,D.lAV,C.ax,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epm()),A.bw(!0,w,!1,w,v.gaLG(),A.c8(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lAD,C.ax,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epn()),A.bw(!0,w,!1,w,v.gana(),D.egY,w,!1,w,w,w,D.lAB,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.epo(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.B)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.epp(d),w,w),A.aY(C.b5,w,new B.epq(v,d),w)],s),w,u,w,t)},
$S:1106}
B.epl.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:20}
B.epm.prototype={
$1(d){return B.chj(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:20}
B.epn.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.epo.prototype={
$1(d){var w=this.a,v=w.gana(),u=A.aV(C.c.C(v.a.a))
return(u==null||A.aN("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.u(u)<1900||A.L(A.u(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:20}
B.epp.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.epq.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().h9())return
w=C.c.C(q.gaLF().a.a)
v=B.chj(q.gaXM().a.a,1e4,0)
v.toString
u=A.YH(q.gaLG().a.a)
u.toString
t=q.a.d
s=C.c.C(q.gana().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a3(this.b,!1).U(q)},
$S:0}
B.ja2.prototype={
$1(d){return this.bRt(d)},
bRt(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
B.csW.prototype={
$0(){var w=this.a,v=$.k9F()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.csZ.prototype={
$0(){return C.c4},
$S:72}
B.csY.prototype={
$2(d,e){return D.kSj},
$S:43}
B.csX.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.G(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bN(d.h(a0,"list"))
v=new B.ct0()
u=new B.ct_()
t=x.p
s=A.a([],t)
if(J.G(d.h(a0,"demo"),!0))s.push(D.kTg)
s.push(D.lq5)
if(w.length===0)s.push(D.lp8)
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
s.push(new A.D(D.ayq,A.H(A.a([l,k,i,A.am(!1,D.kPt,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.csV(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.H(s,C.t,h,C.i,C.l,0,C.n)},
$S:210}
B.ct0.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xp(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IV("pt_PT",e).m(w)},
$S:5467}
B.ct_.prototype={
$1(d){var w=A.aV(A.d(d))
return w==null?"data por confirmar":A.aN("dd/MM/yyyy",null).m(w)},
$S:86}
B.csV.prototype={
$0(){var w=this
return w.a.a4W(0,w.b,w.c,A.ab(J.o(w.d,"id")))},
$S:0}
B.cx5.prototype={
$0(){return C.c4},
$S:72}
B.cx4.prototype={
$2(d,e){return D.ljk},
$S:43}
B.cx3.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lBx(E.bN(m.h(d,"cards")))
if(l.length===0)return D.kJP
w=C.b.aH(l,new B.cx2())
v=A.a([],x.p)
if(J.G(m.h(d,"_from_cache"),!0))v.push(D.lad)
if(w)v.push(D.kR2)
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
B.cx2.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bM(w.h(d,"apr")))||A.bM(w.h(d,"apr"))<0},
$S:2}
B.fXm.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.ct(n,s),k,C.ik,k,k,k,1,k,k,l,"\u2022",k,new B.fXl(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bc(C.T,j,C.X,C.O,12,12)},
$S:446}
B.fXl.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.f9d.prototype={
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
B.f9c.prototype={
$0(){return this.a.k(new B.f9b())},
$S:0}
B.f9b.prototype={
$0(){},
$S:0}
B.i_2.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5468}
B.i_1.prototype={
$0(){return this.a.k(new B.i_0())},
$S:0}
B.i_0.prototype={
$0(){},
$S:0}
B.jET.prototype={
$2(d,e){return this.bTm(d,e)},
bTm(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
B.jEX.prototype={
$1(d){return new B.jEW(d.p($.ah(),x.A),d)},
$S:1144}
B.jEW.prototype={
$3(d,e,f){return this.bTn(d,e,f)},
$C:"$3",
$R:3,
bTn(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
B.fWb.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fWc.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fW7.prototype={
$1(d){return new B.alN(this.b,this.c.e,this.a.gv().n(0,$.Fm(),x.k),null)},
$S:z+5}
B.fWa.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bd(A.a([A.am(!1,C.a_,w,w,!0,w,w,new B.fW8(d),w,w),A.am(!1,C.hI,w,w,!0,w,w,new B.fW9(d),w,w)],x.p),w,v,w,D.kYB)},
$S:6}
B.fW8.prototype={
$0(){A.a3(this.a,!1).U(!1)
return null},
$S:0}
B.fW9.prototype={
$0(){A.a3(this.a,!1).U(!0)
return null},
$S:0}
B.fWs.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.ar(s,!1,s,s,s,s,s,s,s,s,C.cu,s,s,s,s,r.x?s:new B.fWj(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bc(C.T,A.a([q,A.ar(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gWU()?new B.fWk(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.am(!1,D.kQ4,s,s,!0,s,s,A.u(w)>1900||A.z(w)>3?new B.fWl(r,w):s,s,s)
u=A.am(!1,C.arE,s,s,!0,s,s,new B.fWm(r),s,s)
return new E.bo("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.H(A.a([A.bc(C.T,A.a([v,u,A.am(!1,D.lld,s,s,!0,s,s,A.u(w)<2200||A.z(w)<10?new B.fWn(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aN("MM/yyyy",s).m(w)+" a "+A.aN("MM/yyyy",s).m(A.L(A.u(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.kai().$1(t.b),x.b),new B.fWo(r),new B.fWp(),new B.fWq(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fWj.prototype={
$0(){var w=this.a.gv(),v=$.kai().$1(this.b)
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.fWk.prototype={
$0(){return this.a.WV(null)},
$S:0}
B.fWl.prototype={
$0(){var w=this.a
return w.k(new B.fWi(w,this.b))},
$S:0}
B.fWi.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fWm.prototype={
$0(){var w=this.a
return w.k(new B.fWh(w))},
$S:0}
B.fWh.prototype={
$0(){return this.a.w=null},
$S:0}
B.fWn.prototype={
$0(){var w=this.a
return w.k(new B.fWg(w,this.b))},
$S:0}
B.fWg.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.u(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fWq.prototype={
$0(){return C.c4},
$S:72}
B.fWp.prototype={
$2(d,e){return D.kRw},
$S:43}
B.fWo.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fWr(),e=J.x(a2),d=E.bN(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.G(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kUC)
for(w=E.bN(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.ts,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fWd(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.am(!1,D.llV,i,i,!0,i,i,t.gWU()?new B.fWe(t,n):i,i,i)
q.push(new A.D(C.mR,A.H(A.a([l,k,m,new A.na(C.O,C.T,0,0,C.X,A.a([j,A.am(!1,D.kIv,i,i,!0,i,i,t.gWU()?new B.fWf(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lqU)
return A.H(a1,C.t,i,C.i,C.l,0,C.n)},
$S:99}
B.fWr.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xp(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.IV("pt_PT",e).m(v)},
$S:5469}
B.fWd.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fWe.prototype={
$0(){return this.a.WV(this.b)},
$S:0}
B.fWf.prototype={
$0(){return this.a.a8X(0,this.b)},
$S:0}
B.fWB.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSf(),D.ejz,n,!1,n,n,n,D.lAH,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWu())
v=A.bw(!0,n,!1,n,m.gaSd(),D.eaM,n,!1,n,n,n,D.lAI,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWv(m))
u=A.bw(!0,n,!1,n,m.gaSc(),A.c8(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lAG,C.ax,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWw())
t=m.gaSe()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c7(A.is(n,A.H(A.a([l,w,v,u,A.bX(D.eiV,t,!0,!0,s,n,new B.fWx(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaVO(),D.ear,n,!1,n,n,n,D.lAL,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.fWy(m)),D.ljy],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.B)
return A.bd(A.a([A.am(!1,C.a_,n,n,!0,n,n,new B.fWz(d),n,n),A.aY(C.b5,n,new B.fWA(m,d),n)],r),n,s,n,k)},
$S:1106}
B.fWu.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:20}
B.fWv.prototype={
$1(d){var w=d==null?"":d
return this.a.bJa(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:20}
B.fWw.prototype={
$1(d){var w=A.YH(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:20}
B.fWx.prototype={
$1(d){var w=this.a
return w.k(new B.fWt(w,d))},
$S:5}
B.fWt.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaSe():v},
$S:0}
B.fWy.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bJa(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:20}
B.fWz.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.fWA.prototype={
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
B.eba.prototype={
$0(){return C.c4},
$S:72}
B.eb9.prototype={
$2(d,e){var w=null
return A.H(A.a([D.l9u,A.am(!1,C.jH,w,w,!0,w,w,new B.eb7(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.eb7.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.eb8.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.G(o.h(d,"status"),"green")&&!J.G(o.h(d,q),!0),m=J.G(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aV(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.G(o.h(d,q),!0))l.push(D.llD)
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
B.jKc.prototype={
$1(d){return this.bU8(d)},
bU8(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
B.doT.prototype={
$0(){var w=this.a,v=$.kaA()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doW.prototype={
$0(){return C.c4},
$S:72}
B.doV.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kJV,A.am(!1,C.jH,w,w,!0,w,w,new B.doS(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.doS.prototype={
$0(){var w=this.a,v=$.kaA()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.doU.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.G(t.h(d,"demo"),!0))v.push(D.lhJ)
v.push(A.bc(C.T,A.a([new F.oz("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oz("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oz("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.G(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aN("dd/MM/yyyy",u).m(A.ba(A.ab(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.H(v,C.t,u,C.i,C.l,0,C.n)},
$S:210}
B.jVi.prototype={
$1(d){return this.bUW(d)},
bUW(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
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
B.jVk.prototype={
$1(d){return new B.jVj(d.p($.ah(),x.A),d)},
$S:5470}
B.jVj.prototype={
$3(d,e,f){return this.bUX(d,e,f)},
$C:"$3",
$R:3,
bUX(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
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
B.i3z.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i3A.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i3I.prototype={
$0(){return C.c4},
$S:72}
B.i3H.prototype={
$2(d,e){var w=null
return A.H(A.a([D.lsw,A.am(!1,C.jH,w,w,!0,w,w,new B.i3D(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:458}
B.i3D.prototype={
$0(){var w=this.a.gv(),v=$.kb0()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.i3G.prototype={
$1(d){return A.o5(new A.CQ(A.a([$.rd(),$.De(),$.HG()],x.U)),new B.i3E(this.a,this.b,d),null)},
$S:5472}
B.i3E.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdi())===!0&&!$.rd().a&&!$.De().a&&!$.HG().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.G(w.h(h,"started"),!0))return A.aY(D.lcf,k,g?new B.i3B(l.a):k,k)
v=J.fk(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i3F(A.cN(k,"pt_PT",J.G(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bM(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bM(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bj(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bM(w.h(h,"base"))*A.bM(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.G(w.h(h,"completed"),!0))s.push(D.kW5)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bM(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i3C(r,q):k
v.push(A.jU(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bc(C.T,v,C.X,C.O,4,4))
return A.H(s,C.t,k,C.i,C.l,0,C.n)},
$S:167}
B.i3B.prototype={
$0(){return this.a.acH(null,null)},
$S:0}
B.i3F.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:609}
B.i3C.prototype={
$1(d){return this.a.acH(this.b,d)},
$S:4}
B.i3M.prototype={
$1(d){return this.a.k(new B.i3L())},
$S:3}
B.i3L.prototype={
$0(){},
$S:0}
B.i3N.prototype={
$1(d){return this.a.k(new B.i3K())},
$S:3}
B.i3K.prototype={
$0(){},
$S:0}
B.i3O.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jVf(u.c,6)
t=u.c
w=2
return A.e(A.ei(u.b,A.fm(A.u(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.ba,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i3J(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i3J.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i3P.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.id_.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:120}
B.id0.prototype={
$1(d){return d.a===this.a.x},
$S:120}
B.id4.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.id1.prototype={
$1(d){var w=this.a
return w.k(new B.icZ(w,d))},
$S:5}
B.icZ.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.id2.prototype={
$1(d){return this.a.k(new B.icY())},
$S:3}
B.icY.prototype={
$0(){},
$S:0}
B.id3.prototype={
$1(d){var w=this.a
return w.k(new B.icX(w,d))},
$S:5}
B.icX.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k3y.prototype={
$1(d){return this.bVd(d)},
bVd(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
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
B.k3A.prototype={
$1(d){return new B.k3z(d.p($.ah(),x.A),d)},
$S:5473}
B.k3z.prototype={
$3(d,e,f){return this.bVe(d,e,f)},
$C:"$3",
$R:3,
bVe(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.J(A.aa("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5474}
B.ix8.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ix9.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ix7.prototype={
$1(d){var w=this
return new A.eJ(new B.ix6(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.ix6.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.eeq,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix0()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c7(A.is(q,A.H(A.a([n,A.bX(C.SD,l,!0,!1,k,q,new B.ix1(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.JW,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix2()),A.bw(!0,q,!1,q,v,D.ecw,q,!1,q,q,q,q,C.ax,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.ix3())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.B)
return A.bd(A.a([A.am(!1,C.a_,q,q,!0,q,q,new B.ix4(d),q,q),A.aY(C.b5,q,new B.ix5(m,p,d,o,w,v),q)],s),q,k,q,D.ljj)},
$S:31}
B.ix0.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:20}
B.ix1.prototype={
$1(d){return this.b.$1(new B.ix_(this.a,d))},
$S:5}
B.ix_.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.ix2.prototype={
$1(d){var w=A.cE(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:20}
B.ix3.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:20}
B.ix4.prototype={
$0(){A.a3(this.a,!1).U(null)
return null},
$S:0}
B.ix5.prototype={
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
B.ixk.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdi())!==!0}if(v)v=w
else{v=this.a
v=v.gd7S(v)}return A.my(!1,C.N,w,C.az,w,w,D.lgE,w,w,w,v,w,w)},
$S:5475}
B.ixn.prototype={
$0(){return C.c4},
$S:72}
B.ixm.prototype={
$2(d,e){var w=null
return A.H(A.a([D.kNc,A.am(!1,C.jH,w,w,!0,w,w,new B.ixe(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:458}
B.ixe.prototype={
$0(){var w=this.a.gv(),v=$.kb5()
if(w.e==null)A.W(A.aa(y.b))
w.gag().a6(v)
return null},
$S:0}
B.ixl.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b9(d),f=g.cc(d,new B.ixf(),h).eO(0),e=A.E(f,A.Y(f).j("cr.E"))
C.b.a3(e,new B.ixg())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.ixh(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.cyL],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iM(C.a4l,!1,!1,g,new B.ixi(f),i,w,h)],u)
if(v.length===0)h.push(D.kPq)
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
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.e0,A.H(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iR($.rd(),new B.ixj(f,t,o,q),i,i,p),C.bj],u),C.t,i,C.i,C.l,0,C.n),i))}return A.H(h,C.t,i,C.i,C.l,0,C.n)},
$S:137}
B.ixf.prototype={
$1(d){return A.d4(J.o(d,"year"))},
$S:730}
B.ixg.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.ixh.prototype={
$1(d){var w=this.a
return w==null||J.G(J.o(d,"year"),w)},
$S:2}
B.ixi.prototype={
$1(d){var w=this.a
return w.k(new B.ixd(w,d))},
$S:33}
B.ixd.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ixj.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdi())!==!0}o=o?q:new B.ixa(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aK(J.G(v.h(w,"done"),!0)?C.aEo:C.aEp,q,q,q)
o=A.cv(u,A.b(J.G(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cv(C.oV,D.kM7,u?q:new B.ixb(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdi())!==!0
else p=s
else p=s
return A.bc(C.T,A.a([o,t,A.ar(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.ixc(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d7,C.O,0,8)},
$S:5476}
B.ixa.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.YY(A.d(v.h(w,"id")),A.R(["done",!J.G(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.ixb.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdi()
return A.bhb(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.ixc.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.cgT(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.YY(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.A(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.k6l.prototype={
$1(d){return new B.k6k(d)},
$S:5477}
B.k6k.prototype={
$2(d,e){return this.bVx(d,e)},
bVx(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ah(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:525}
B.iPs.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iPt.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iPu.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iPv.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iPy.prototype={
$0(){return C.c4},
$S:72}
B.iPx.prototype={
$2(d,e){return D.lnI},
$S:43}
B.iPw.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.G(t.h(d,"configured"),!0))return D.kSu
w=A.a5(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iPz(A.cN(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.H(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kVp],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:210}
B.iPz.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b1T.prototype,"gd0f","acv",0)
v(B.bc1.prototype,"gd7S","YX",0)
w(B.bdw.prototype,"gddf","aA5",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mM,[B.jKF,B.jKG,B.jKI,B.jTm,B.jTn,B.icl,B.f87,B.f9a,B.i5J,B.i5K,B.hIu,B.hIr,B.hIq,B.j6P,B.j6R,B.j6Q,B.eps,B.epv,B.epC,B.epr,B.epl,B.epm,B.epn,B.epo,B.ja2,B.csX,B.ct_,B.cx3,B.cx2,B.fXl,B.jEX,B.jEW,B.fW7,B.fWa,B.fWo,B.fWd,B.fWB,B.fWu,B.fWv,B.fWw,B.fWx,B.fWy,B.eb8,B.jKc,B.doU,B.jVi,B.jVk,B.jVj,B.i3G,B.i3F,B.i3C,B.i3M,B.i3N,B.id_,B.id0,B.id4,B.id1,B.id2,B.id3,B.k3y,B.k3A,B.k3z,B.ix7,B.ix0,B.ix1,B.ix2,B.ix3,B.ixk,B.ixl,B.ixf,B.ixh,B.ixi,B.ixj,B.k6l,B.iPw,B.iPz])
w(A.qM,[B.jKH,B.iwu,B.epF,B.epD,B.csY,B.ct0,B.cx4,B.fXm,B.f9d,B.i_2,B.jET,B.fWs,B.fWp,B.fWr,B.eb9,B.doV,B.i3H,B.i3E,B.ix6,B.ixm,B.ixg,B.k6k,B.iPx])
v(B.aLH,A.aly)
w(A.au,[B.a9A,B.dM1])
w(A.U,[B.a07,B.akF,B.aLG,B.aVO,B.alN])
w(A.ac,[B.bUD,B.bNo,B.bS7,B.c6o,B.bX1])
w(A.oY,[B.fAc,B.f85,B.f86,B.f88,B.iwv,B.iwt,B.iww,B.iws,B.i5E,B.i5F,B.i5G,B.i5H,B.i5I,B.i5L,B.i5M,B.i5N,B.hIs,B.hIt,B.epw,B.epx,B.ept,B.epu,B.epA,B.epB,B.epE,B.epy,B.epz,B.epp,B.epq,B.csW,B.csZ,B.csV,B.cx5,B.f9c,B.f9b,B.i_1,B.i_0,B.fWb,B.fWc,B.fW8,B.fW9,B.fWj,B.fWk,B.fWl,B.fWi,B.fWm,B.fWh,B.fWn,B.fWg,B.fWq,B.fWe,B.fWf,B.fWt,B.fWz,B.fWA,B.eba,B.eb7,B.doT,B.doW,B.doS,B.i3z,B.i3A,B.i3I,B.i3D,B.i3B,B.i3L,B.i3K,B.i3O,B.i3J,B.i3P,B.icZ,B.icY,B.icX,B.ix8,B.ix9,B.ix_,B.ix4,B.ix5,B.ixn,B.ixe,B.ixd,B.ixa,B.ixb,B.ixc,B.iPs,B.iPt,B.iPu,B.iPv,B.iPy])
w(A.aw,[B.bqW,B.b4N])
v(B.c8D,A.a_t)
w(A.tO,[B.aNq,B.aNs,B.aO4,B.aNX,B.aNS,B.aIK,B.aPR,B.aW5,B.aW6,B.aXh,B.aXX,B.aZA])
w(A.uz,[B.b1T,B.bS6,B.cag,B.c7p,B.c1j,B.bNp,B.bX0,B.c7_,B.c70,B.c8I,B.bc1,B.bdw])
w(A.BA,[B.bkp,B.bl7,B.bKi,B.bz7])})()
A.pm(b.typeUniverse,JSON.parse('{"a07":{"U":[],"q":[],"w":[]},"bUD":{"ac":["a07"]},"aNq":{"U":[],"q":[],"w":[]},"aNs":{"U":[],"q":[],"w":[]},"aO4":{"U":[],"q":[],"w":[]},"aNX":{"U":[],"q":[],"w":[]},"aNS":{"U":[],"q":[],"w":[]},"bqW":{"aw":[],"q":[],"w":[]},"c8D":{"cG":[]},"b1T":{"ac":["aNq"]},"bS6":{"ac":["aNs"]},"cag":{"ac":["aO4"]},"c7p":{"ac":["aNX"]},"c1j":{"ac":["aNS"]},"aIK":{"U":[],"q":[],"w":[]},"akF":{"U":[],"q":[],"w":[]},"bNp":{"ac":["aIK"]},"bNo":{"ac":["akF"]},"bkp":{"U":[],"q":[],"w":[]},"bl7":{"U":[],"q":[],"w":[]},"aLG":{"U":[],"q":[],"w":[]},"aVO":{"U":[],"q":[],"w":[]},"b4N":{"aw":[],"q":[],"w":[]},"bS7":{"ac":["aLG"]},"c6o":{"ac":["aVO"]},"aPR":{"U":[],"q":[],"w":[]},"alN":{"U":[],"q":[],"w":[]},"bX0":{"ac":["aPR"]},"bX1":{"ac":["alN"]},"bKi":{"U":[],"q":[],"w":[]},"bz7":{"U":[],"q":[],"w":[]},"aW5":{"U":[],"q":[],"w":[]},"c7_":{"ac":["aW5"]},"aW6":{"U":[],"q":[],"w":[]},"aXh":{"U":[],"q":[],"w":[]},"c70":{"ac":["aW6"]},"c8I":{"ac":["aXh"]},"aXX":{"U":[],"q":[],"w":[]},"bc1":{"ac":["aXX"]},"aZA":{"U":[],"q":[],"w":[]},"bdw":{"ac":["aZA"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("b2<h<K<f,@>>>"),Q:w("b2<h<jm>>"),b:w("b2<K<f,@>>"),k:w("A"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,K<f,@>,Q)"),j:w("O<~>(f,f?,K<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<K<f,@>>"),v:w("P<mQ>"),T:w("P<+(A,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cG?>"),w:w("d7<atw>"),E:w("h<K<f,@>>"),a:w("h<@>"),P:w("K<f,@>"),f:w("K<@,@>"),N:w("f"),A:w("ph"),C:w("bIz"),O:w("ct<f>"),B:w("iR<Q>"),V:w("N<bW>"),l:w("q"),q:w("yn"),y:w("Q"),z:w("@"),S:w("r"),X:w("au?"),g:w("yd?"),D:w("hW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bG6=new B.aIK(null)
D.bJO=new B.bkp(null)
D.bS6=new B.bl7(null)
D.dgs=new B.aNq(null)
D.dgu=new B.aNs(null)
D.dha=new B.aO4(null)
D.dh2=new B.aNX(null)
D.dgY=new B.aNS(null)
D.hRa=w([D.dgs,D.dgu,D.dha,D.dh2,D.dgY],x.p)
D.kuF=new A.mE(null,D.hRa,null,null)
D.db5=new I.G3(D.kuF,null)
D.cSw=new A.cJ(1,C.av,D.db5,null)
D.h24=w([M.Cz,D.cSw],x.p)
D.c1j=new A.hb(C.B,C.i,C.l,C.o,null,C.n,null,0,D.h24,null)
D.cvu=new B.aLG(null)
D.PH=new B.aLH(0,"paid")
D.cvx=new B.aLH(1,"doesNotAmortize")
D.cvy=new B.aLH(2,"horizonExceeded")
D.cyL=new A.aT(null,C.a4l,C.U,null,x.c)
D.kVT=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.cz4=new A.aT(null,D.kVT,C.U,null,x.r)
D.ayq=new A.bp(0,10,0,10)
D.dbq=new K.dK("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.eac=new B.aPR(null)
D.ear=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eaM=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecd=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecw=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeq=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egz=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egY=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ei2=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiV=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejz=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jL9=new A.p(C.nR,"Contas e d\xedvidas")
D.joh=new A.p(C.dG,"Impostos e patrim\xf3nio")
D.jlR=new A.p(C.oO,"Procurar")
D.jgd=new A.p(C.hP,"Prefer\xeancias")
D.hdM=w([S.ano,D.jL9,D.joh,D.jlR,D.jgd],A.aB("P<+(ag,f)>"))
D.leX=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cxu=new A.aT("weekly",D.leX,C.U,null,x.r)
D.cxk=new A.aT("monthly",C.a47,C.U,null,x.r)
D.cxS=new A.aT("yearly",C.by0,C.U,null,x.r)
D.hTl=w([D.cxu,D.cxk,D.cxS],x.I)
D.iRq=new B.bz7(null)
D.j24=new A.D(C.bI,C.hX,null)
D.l2N=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j3D=new A.D(C.lW,D.l2N,null)
D.k9r=new B.aVO(null)
D.klj=new B.aW5(null)
D.klk=new B.aW6(null)
D.lbY=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kr2=new A.d3(D.lbY,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lmy=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krh=new A.d3(D.lmy,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lcT=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.krU=new A.d3(D.lcT,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l1t=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ks4=new A.d3(D.l1t,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l4j=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ksd=new A.d3(D.l4j,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lco=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kst=new A.d3(D.lco,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lez=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.ksw=new A.d3(D.lez,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kMC=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.ksy=new A.d3(D.kMC,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kSG=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.ksH=new A.d3(D.kSG,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ksX=new B.aXh(null)
D.kxF=new B.aXX(null)
D.kIv=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kJP=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kJV=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kKs=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kM7=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kNc=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kNS=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kPq=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kPt=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kQ4=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kR2=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kRw=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSj=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kSu=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kTg=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kU_=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kU8=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kUC=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kVp=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kW5=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kYB=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.kYV=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l_M=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.l9u=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lad=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.laq=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.lcf=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.ldd=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lgE=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lhJ=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.ljj=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.ljk=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.ljy=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lld=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lle=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.lll=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.llD=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.llG=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.llV=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lnh=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lnI=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lof=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lp8=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lq5=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lqU=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lsw=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lui=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lvc=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lvW=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lw1=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lAB=new A.ct("allocation-date",x.O)
D.lAD=new A.ct("allocation-value",x.O)
D.lAG=new A.ct("income-amount",x.O)
D.lAI=new A.ct("income-date",x.O)
D.lAH=new A.ct("income-name",x.O)
D.lAJ=new A.ct("allocation-name",x.O)
D.lAL=new A.ct("income-received",x.O)
D.lAV=new A.ct("allocation-target",x.O)
D.lBk=new B.bKi(null)
D.lBF=new B.aZA(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lTK","k9_",()=>A.aN("dd/MM/yyyy",null))
w($,"m_m","k9B",()=>C.a2.$1$1(new B.j6P(),x.P))
w($,"m_n","kVi",()=>A.ds(new B.j6R(),x._))
w($,"m0_","k9F",()=>C.a2.$1$1(new B.ja2(),x.P))
w($,"m4D","kai",()=>C.a2.dR(0,new B.jET(),x.P,x.N))
w($,"m4F","kWm",()=>A.ds(new B.jEX(),x._))
w($,"m6A","kaA",()=>C.a2.$1$1(new B.jKc(),x.P))
w($,"m8z","kb0",()=>C.a2.$1$1(new B.jVi(),x.P))
w($,"m8A","kWZ",()=>A.ds(new B.jVk(),x.o))
w($,"m8B","kqK",()=>$.Fm())
w($,"m9q","kb5",()=>C.a2.$1$1(new B.k3y(),x.E))
w($,"m9r","kXe",()=>A.ds(new B.k3A(),x.j))
w($,"maL","kXx",()=>A.ds(new B.k6l(),x.u))})()};
(a=>{a["a3jukJ9Vz8KwJpTh2kMHGAlivX4="]=a.current})($__dart_deferred_initializers__);