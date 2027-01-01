((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lMM(d){var w=A.U(d),v=w.j("cy<1,J<f,@>>"),u=A.E(new A.cy(new A.N(d,new B.jTU(),w.j("N<1>")),new B.jTV(),v),v.j("F.E"))
C.b.a2(u,new B.jTW(new B.jTX()))
return u},
jTU:function jTU(){},
jTV:function jTV(){},
jTX:function jTX(){},
jTW:function jTW(d){this.a=d},
cjg(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.ct(p,"-","").split(".")
u=A.cC(v[0],r)
if(u==null||u>1e4)return r
q=A.b1(v.length===2?C.c.Im(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kT9(d,e,f){var w,v,u,t,s,r,q,p=!0
if(e>=0)if(e<=1e11)if(f>0)if(f<=2e11)if(d>=0)p=d>1e4
if(p)throw A.K(A.cO("D\xedvida, taxa ou presta\xe7\xe3o fora dos limites da simula\xe7\xe3o.",null))
w=e
v=0
u=0
t=1
for(;;){if(!(t<=1200&&w>0))break
p=A.ik(w).bg(0,A.ik(d)).aO(0,A.ik(6e4))
s=A.ik(12e4)
if(s.c===0)A.W(C.mJ)
r=p.zd(s).Z(0)
if(f<=r)return new B.aaa(D.cwV,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.aaa(D.Q0,t,v,u,q,0);++t}p=w===0
s=p?D.Q0:D.cwW
return new B.aaa(s,p?0:1200,v,u,0,w)},
lPE(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.k1F())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cO("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.ej(A.a([v,q,p,r],x.n),new B.k1G())||v>1e15||q>1e15||p>1e15)throw A.K(A.cO("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dOf(v,q,(f+g*i*12)/100,p)},
aMI:function aMI(d,e){this.a=d
this.b=e},
aaa:function aaa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dOf:function dOf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
k1F:function k1F(){},
k1G:function k1G(){},
ldS(d){return new B.a0y(d,null)},
a0y:function a0y(d,e){this.c=d
this.a=e},
bW6:function bW6(){this.c=this.a=null},
fEn:function fEn(d){this.a=d},
bsf:function bsf(d,e){this.c=d
this.a=e},
caj:function caj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ihV:function ihV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aOr:function aOr(d){this.a=d},
b2Y:function b2Y(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
fca:function fca(d,e){this.a=d
this.b=e},
fcc:function fcc(d){this.a=d},
fcb:function fcb(d,e){this.a=d
this.b=e},
fcd:function fcd(d,e){this.a=d
this.b=e},
aOt:function aOt(d){this.a=d},
bTz:function bTz(){this.d=$
this.c=this.a=null},
fdf:function fdf(d){this.a=d},
aP5:function aP5(d){this.a=d},
cbY:function cbY(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
iCb:function iCb(){},
iCc:function iCc(d){this.a=d},
iCa:function iCa(){},
iCd:function iCd(d){this.a=d},
iC9:function iC9(){},
aOY:function aOY(d){this.a=d},
c94:function c94(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
ib4:function ib4(d){this.a=d},
ib5:function ib5(d){this.a=d},
ib6:function ib6(d,e,f){this.a=d
this.b=e
this.c=f},
ib7:function ib7(d){this.a=d},
ib9:function ib9(d){this.a=d},
iba:function iba(d){this.a=d},
ib8:function ib8(){},
ibb:function ibb(d,e){this.a=d
this.b=e},
ibc:function ibc(d){this.a=d},
ibd:function ibd(d){this.a=d},
aOT:function aOT(d){this.a=d},
c2X:function c2X(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hNJ:function hNJ(d){this.a=d},
hNK:function hNK(d,e){this.a=d
this.b=e},
hNL:function hNL(){},
hNI:function hNI(){},
hNH:function hNH(d){this.a=d},
jfI:function jfI(){},
jfK:function jfK(){},
jfJ:function jfJ(d,e){this.a=d
this.b=e},
aJM:function aJM(d){this.a=d},
bOQ:function bOQ(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
etw:function etw(d){this.a=d},
etx:function etx(d){this.a=d},
ets:function ets(d,e,f){this.a=d
this.b=e
this.c=f},
etv:function etv(d){this.a=d},
ett:function ett(d){this.a=d},
etu:function etu(d){this.a=d},
etF:function etF(d,e){this.a=d
this.b=e},
etA:function etA(d){this.a=d},
etB:function etB(d){this.a=d},
etE:function etE(){},
etD:function etD(){},
etC:function etC(d){this.a=d},
ety:function ety(d,e){this.a=d
this.b=e},
etz:function etz(d,e){this.a=d
this.b=e},
alp:function alp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bOP:function bOP(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
etr:function etr(d){this.a=d},
etl:function etl(){},
etm:function etm(){},
etn:function etn(){},
eto:function eto(d){this.a=d},
etp:function etp(d){this.a=d},
etq:function etq(d,e){this.a=d
this.b=e},
jiZ:function jiZ(){},
blJ:function blJ(d){this.a=d},
cv4:function cv4(d){this.a=d},
cv7:function cv7(){},
cv6:function cv6(){},
cv5:function cv5(d,e,f){this.a=d
this.b=e
this.c=f},
cv9:function cv9(){},
cv8:function cv8(){},
cv3:function cv3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmr:function bmr(d){this.a=d},
cze:function cze(){},
czd:function czd(){},
czc:function czc(){},
czb:function czb(){},
cho(d){var w=A.Z9(d)
return w==null||w>1e11?null:w},
b5T:function b5T(d,e,f){this.c=d
this.d=e
this.a=f},
h0x:function h0x(d){this.a=d},
h0w:function h0w(d){this.a=d},
aMH:function aMH(d){this.a=d},
bTA:function bTA(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
fdi:function fdi(){},
fdh:function fdh(d){this.a=d},
fdg:function fdg(){},
aWQ:function aWQ(d){this.a=d},
c83:function c83(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i4s:function i4s(){},
i4r:function i4r(d){this.a=d},
i4q:function i4q(){},
jNV:function jNV(){},
jNZ:function jNZ(){},
jNY:function jNY(d,e){this.a=d
this.b=e},
aQT:function aQT(d){this.a=d},
bYu:function bYu(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
h_m:function h_m(d){this.a=d},
h_n:function h_n(d){this.a=d},
h_i:function h_i(d,e,f){this.a=d
this.b=e
this.c=f},
h_l:function h_l(d){this.a=d},
h_j:function h_j(d){this.a=d},
h_k:function h_k(d){this.a=d},
h_D:function h_D(d,e,f){this.a=d
this.b=e
this.c=f},
h_u:function h_u(d,e){this.a=d
this.b=e},
h_v:function h_v(d){this.a=d},
h_w:function h_w(d,e){this.a=d
this.b=e},
h_t:function h_t(d,e){this.a=d
this.b=e},
h_x:function h_x(d){this.a=d},
h_s:function h_s(d){this.a=d},
h_y:function h_y(d,e){this.a=d
this.b=e},
h_r:function h_r(d,e){this.a=d
this.b=e},
h_B:function h_B(){},
h_A:function h_A(){},
h_z:function h_z(d){this.a=d},
h_C:function h_C(){},
h_o:function h_o(d){this.a=d},
h_p:function h_p(d,e){this.a=d
this.b=e},
h_q:function h_q(d,e){this.a=d
this.b=e},
amA:function amA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bYv:function bYv(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
h_M:function h_M(d){this.a=d},
h_F:function h_F(){},
h_G:function h_G(d){this.a=d},
h_H:function h_H(){},
h_I:function h_I(d){this.a=d},
h_E:function h_E(d,e){this.a=d
this.b=e},
h_J:function h_J(d){this.a=d},
h_K:function h_K(d){this.a=d},
h_L:function h_L(d,e){this.a=d
this.b=e},
bLI:function bLI(d){this.a=d},
eeJ:function eeJ(){},
eeI:function eeI(d){this.a=d},
eeG:function eeG(d){this.a=d},
eeH:function eeH(){},
jTr:function jTr(){},
bAq:function bAq(d){this.a=d},
dr6:function dr6(d){this.a=d},
dr9:function dr9(){},
dr8:function dr8(d){this.a=d},
dr5:function dr5(d){this.a=d},
dr7:function dr7(){},
k3X:function k3X(){},
k3Z:function k3Z(){},
k3Y:function k3Y(d,e){this.a=d
this.b=e},
aX7:function aX7(d){this.a=d},
c8F:function c8F(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i9_:function i9_(d){this.a=d},
i90:function i90(d){this.a=d},
i98:function i98(){},
i97:function i97(d){this.a=d},
i93:function i93(d){this.a=d},
i96:function i96(d,e){this.a=d
this.b=e},
i94:function i94(d,e,f){this.a=d
this.b=e
this.c=f},
i91:function i91(d){this.a=d},
i95:function i95(d){this.a=d},
i92:function i92(d,e){this.a=d
this.b=e},
aX8:function aX8(d){this.a=d},
c8G:function c8G(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i9c:function i9c(d){this.a=d},
i9b:function i9b(){},
i9d:function i9d(d){this.a=d},
i9a:function i9a(){},
i9e:function i9e(d,e,f){this.a=d
this.b=e
this.c=f},
i99:function i99(d,e){this.a=d
this.b=e},
i9f:function i9f(d){this.a=d},
aYj:function aYj(d){this.a=d},
cao:function cao(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
iiz:function iiz(d){this.a=d},
iiA:function iiA(d){this.a=d},
iiE:function iiE(d){this.a=d},
iiB:function iiB(d){this.a=d},
iiy:function iiy(d,e){this.a=d
this.b=e},
iiC:function iiC(d){this.a=d},
iix:function iix(){},
iiD:function iiD(d){this.a=d},
iiw:function iiw(d,e){this.a=d
this.b=e},
kdh:function kdh(){},
kdj:function kdj(){},
kdi:function kdi(d,e){this.a=d
this.b=e},
aYZ:function aYZ(d){this.a=d},
bdg:function bdg(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
iCQ:function iCQ(d){this.a=d},
iCR:function iCR(d){this.a=d},
iCP:function iCP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iCO:function iCO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iCI:function iCI(){},
iCJ:function iCJ(d,e){this.a=d
this.b=e},
iCH:function iCH(d,e){this.a=d
this.b=e},
iCK:function iCK(){},
iCL:function iCL(){},
iCM:function iCM(d){this.a=d},
iCN:function iCN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
iD1:function iD1(d,e){this.a=d
this.b=e},
iD4:function iD4(){},
iD3:function iD3(d){this.a=d},
iCW:function iCW(d){this.a=d},
iD2:function iD2(d,e,f){this.a=d
this.b=e
this.c=f},
iCX:function iCX(){},
iCY:function iCY(){},
iCZ:function iCZ(d){this.a=d},
iD_:function iD_(d){this.a=d},
iCV:function iCV(d,e){this.a=d
this.b=e},
iD0:function iD0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iCS:function iCS(d,e){this.a=d
this.b=e},
iCT:function iCT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iCU:function iCU(d,e,f){this.a=d
this.b=e
this.c=f},
kgo:function kgo(){},
kgn:function kgn(d){this.a=d},
b_E:function b_E(d){this.a=d},
beL:function beL(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iVl:function iVl(d){this.a=d},
iVm:function iVm(d){this.a=d},
iVn:function iVn(d){this.a=d},
iVo:function iVo(d){this.a=d},
iVr:function iVr(){},
iVq:function iVq(){},
iVp:function iVp(){},
iVs:function iVs(d,e){this.a=d
this.b=e},
lFi(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cO("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cO("Frequ\xeancia n\xe3o suportada.",null))
w=A.fo(A.v(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.k3U(A.fo(A.v(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
u=a3==null?a1:a3
t=A.fo(A.v(u),A.z(u),A.S(u),0,0,0,0,0)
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
if(p){h=A.fo(A.v(e),A.z(e),A.S(e),0,0,0,0,0)
g=h.a
if(i<=g)h=i===g&&t.b>h.b
else h=!0}else h=!1
if(h)break
if(i>=q)i=i===q&&t.b<m
else i=!0
if(!i)k+=d
if(r)t=A.fo(A.v(t),A.z(t),A.S(t)+l,0,0,0,0,0)
else if(s){t=A.fo(A.v(t),A.z(t)+a2,1,0,0,0,0,0)
if(A.e5(t)===6)t=t.aN(1728e8)
if(A.e5(t)===7)t=t.aN(864e8)}else t=A.k3U(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aMI.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.aaa.prototype={
gbs(d){return this.a}}
B.dOf.prototype={}
B.a0y.prototype={
O(){return new B.bW6()}}
B.bW6.prototype={
ap(){this.az()
I.HY()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.uc,A.ar(u,!1,u,u,u,u,u,u,u,u,C.bU,u,u,u,u,new B.fEn(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.hg1[w]
s.push(new A.d4(v.b,u,A.aJ(v.a,u,u,u),u))}return new I.Gn(new A.l_(5,t,A.aC(A.aG(r,u,u,A.lE(u,!0,u,s),u,u,u,u,u,D.lzH),u,D.c2G,u,u),u),u)}}
B.bsf.prototype={
D(d){var w=null,v=A.u(d),u=A.u(d).ax,t=u.to
if(t==null){t=u.U
u=t==null?u.k3:t}else u=t
return new A.aS(1/0,56,A.ky(w,w,w,new B.caj(this.c,v.ax.b,u,w),C.bD),w)}}
B.caj.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aW(j,C.jn)
v=C.b.aW(j,C.fw)-w
u=new B.ihV(k,e,w,v===0?1:v)
t=e.b
s=t-1
r=e.a
q=$.bV()
p=A.cm()
o=k.d
p.r=o.gS(o)
d.ly(new A.ad(0,s),new A.ad(r,s),p)
p=A.a([],x.v)
n=new A.fp(q.r,C.bZ,null,null,p)
n.bV(new A.ml(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.hb(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jT(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.UK(n)
l.bV(new A.hb(r,t))
l.bV(new A.hb(0,t))
l.bV(new A.BO())
$.bV()
t=A.cm()
s=k.c
t.r=s.bd(0.12).gS(0)
d.kK(l,t)
t=A.cm()
t.r=s.gS(s)
t.b=C.dc
t.c=2
d.kK(n,t)
j=u.$1(j.length-1)
t=A.cm()
t.r=s.gS(s)
d.jF(j,4,t)},
jh(d){return d.b!==this.b}}
B.aOr.prototype={
O(){return new B.b2Y(A.a([],x.t))}}
B.b2Y.prototype={
abo(d){return this.cUc(d)},
cUc(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$abo=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.d(n.n(0,$.eh(),x.C).uS(d),$async$abo)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.d(A.ao(m).a0("/transactions/new",o,x.X),$async$abo)
case 8:m=$.ht().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gaf().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.ag(x.q).f.aD(D.kuT)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$abo,v)},
ap(){this.az()
this.arz()},
arz(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$arz=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aX(0).N("wallet_id",l)
w=7
return A.d(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$arz)
case 7:p=e
if(r.c!=null)r.k(new B.fca(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.an(k)
I.ap0("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$arz,v)},
acY(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acY=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.ag(x.q).f.aD(D.kv3)
w=1
break}s=t.c
s.toString
w=3
return A.d(A.aU(null,null,!0,null,new B.fcc(t),s,null,!0,!0,x.P),$async$acY)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.d(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acY)
case 4:s=t.c
if(s!=null)s.ag(x.q).f.aD(D.kvH)
case 1:return A.k(u,v)}})
return A.l($async$acY,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="\u2022\u2022\u2022\u2022",k="expected_income",j=this.gv(),i=$.ht(),h=x.b,g=A.a_(j.p(i.$1("finlab10_free_money"),h)),f=A.a_(j.p(i.$1("finlab10_balance_history"),h)),e=A.a_(j.p(i.$1("finlab10_top_expenses"),h))
h=A.a([],x.n)
j=E.bO(f==null?m:J.o(f,"points"))
i=j.length
w=0
for(;w<j.length;j.length===i||(0,A.t)(j),++w){v=J.o(j[w],"balance")
if(!(typeof v=="number")){v=A.ae(A.e(v==null?"":v))
if(v==null)v=0}h.push(v)}if(g==null)j=C.c6
else{j=J.x(g)
i=j.h(g,"liquid")
v=$.bx()
i=v.a?l:$.aD().m(E.a7(i))
u=x.p
i=A.a([new F.oI("Dispon\xedvel",i,m,m,m)],u)
if(j.M(g,k)){t=j.h(g,k)
i.push(new F.oI("Entradas esperadas",v.a?l:$.aD().m(E.a7(t)),m,m,m))}t=j.h(g,"committed")
i.push(new F.oI("J\xe1 comprometido",v.a?l:$.aD().m(E.a7(t)),m,m,m))
t=j.h(g,"free")
t=v.a?l:$.aD().m(E.a7(t))
i.push(new F.oI("Livre",t,m,E.a7(j.h(g,"free"))<0?C.aL:C.ag,m))
i=A.bd(C.T,i,C.X,C.O,12,16)
t=j.h(g,"per_day")
v=v.a?l:$.dE().m(E.a7(t))
u=A.G(A.a([i,new K.dM("D\xe1 "+v+" por dia nos "+A.e(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.Q,C.byS,new B.bsf(h,m)],u),C.t,m,C.i,C.l,0,C.n)
j=u}i=x.p
h=A.a([],i)
v=e==null
u=E.bO(v?m:J.o(e,"list"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,A.t)(u),++w){s=u[w]
r=J.x(s)
q=A.b(A.e(r.h(s,"name")),m,1,C.a1,m,m,m,m,m,m)
p=r.h(s,"day")
o=A.aW(A.e(p==null?"":p))
p=o==null?"":$.kj7().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.e(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.e(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.aa(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.fcd(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bBx)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hL(A.a([new E.bq("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lFo,D.iTX,new E.bq("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bq("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.ct(!1,C.M,m,C.jX,m,m,D.l35,m,m,m,$.rq().a?m:this.gd2s(),m,m),m,m),D.koc,D.kod,D.kvX],i))}}
B.aOt.prototype={
O(){return new B.bTz()}}
B.bTz.prototype={
D(d){return H.hL(A.a([D.lF3,new E.bq("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.fdf(A.a_(this.gv().p($.ht().$1("finlab10_category_pace"),x.b))),null),null,null),D.bL3,D.cwS,D.bTr],x.p))}}
B.aP5.prototype={
O(){var w=$.a3()
return new B.cbY(new A.Z(new A.ai("18000",C.G,C.F),w),new A.Z(new A.ai("26",C.G,C.F),w))}}
B.cbY.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a3()
u.p2$=0}this.aj()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.v(new A.B(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a2(i,new B.iCb())
w=l.w
v=G.bU(w)
u=l.x
t=Math.max(0,10-C.h.a9(C.e.Z(Math.max(0,G.bU(u)-18)),1))
s=x.p
r=A.a([],s)
for(q=0;q<5;++q){p=i[q]
o=p.a
n=Date.now()
m=o.a
if(m>=n)n=m===n&&o.b<0
else n=!0
if(n){n=A.u(d).ax
m=n.ry
if(m==null){m=n.U
n=m==null?n.k3:m}else n=m}else n=k
r.push(A.aa(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aJ(C.uh,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kj7().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dde)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bU(u)<=35&&v>0){o=C.e.a_(G.bU(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aD().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.e(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hL(A.a([D.kAL,new E.bq("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bq("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cM("Rendimento anual",w,"\u20ac",new B.iCc(l),140,k),new G.cM("Idade",u,k,new B.iCd(l),90,k),new K.dM(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.ec9,D.bHe,Q.bpn,D.kch],s))}}
B.aOY.prototype={
O(){var w=x.t
return new B.c94(new A.Z(C.N,$.a3()),A.a([],w),A.a([],w))}}
B.c94.prototype={
F(){var w=this.w
w.p3$=$.a3()
w.p2$=0
this.aj()},
a80(d){return this.cCs(d)},
cCs(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a80=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aK(i)<2){r.k(new B.ib4(r))
w=1
break}r.k(new B.ib5(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.d(q.H("transaction_details").aq(0,"id, transaction_date, payee, description, amount, type, account_name").N("wallet_id",j).aiP("payee.ilike.%"+A.e(p)+"%,description.ilike.%"+A.e(p)+"%,category_name.ilike.%"+A.e(p)+"%").bE(0,"transaction_date",!1).cN(12),$async$a80)
case 7:o=f
k=q.H("accounts").aq(0,"id, name, type").N("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.d(A.b5(k.al(k.ak("name","ilike."+("%"+A.e(p)+"%"))),k.$ti.c).cN(6),$async$a80)
case 8:n=f
if(r.c!=null)r.k(new B.ib6(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.an(h)
I.ap0("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.ib7(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a80,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.lX(new A.N(P.Et,new B.ib9(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.ca(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bU,j,j,j,j,j,j,k.z?D.j4E:j,j,j,j,j,j),C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.iba(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),C.bi],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aI7,j,j,j,j,j,new B.ibb(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bq("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.e(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JO,j,j,j,j,j,new B.ibc(d),!1,j,j,j,j,j,A.b(A.e(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bq("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.e(o==null?"":o),j,1,C.a1,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aW(A.e(n==null?"":n))
n=m==null?"":$.kj7().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.e(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.e(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.ibd(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bq("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ark)
return H.hL(i)}}
B.aOT.prototype={
O(){return new B.c2X(new A.Z(C.N,$.a3()))}}
B.c2X.prototype={
F(){var w=this.w
w.p3$=$.a3()
w.p2$=0
this.aj()},
D(d){var w,v=this,u=null,t=A.a_(v.gv().p($.DB(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.e(w==null?"":w))
v.x=!0}w=x.p
return H.hL(A.a([new E.bq("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.ct(!1,C.M,u,C.ad3,u,u,C.bzE,u,u,u,new B.hNJ(d),u,u),u,u),new E.bq("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a5(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.T2,C.C,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.jI,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.z,u,C.E,u,u,u,u),1),A.ar(u,!1,u,u,u,u,u,u,u,u,C.hX,u,u,u,u,new B.hNK(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bq("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iX($.bx(),new B.hNL(),u,u,x.B),u,u)],w))}}
B.aJM.prototype={
O(){return new B.bOQ()}}
B.bOQ.prototype={
gUR(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.TF(),x.y)){v=w.n(0,$.aO(),x.D)
v=(v==null?null:v.gdk())===!0&&!$.rq().a&&!$.Dv().a&&!$.I_().a}}return v},
a50(d,e,f,g){return this.dgb(d,e,f,g)},
dgb(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a50=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gUR()){p=q.gv()
o=p.n(0,$.aO(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fE(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.etw(q))
t=4
m=q.gv()
w=7
return A.d(m.n(0,$.l54(),x._).$3(d,f,g),$async$a50)
case 7:p=$.kjJ()
if(m.e==null)A.W(A.ab(y.b))
m.gaf().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.ag(x.q).f.aD(D.kvt)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.etx(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a50,v)},
US(d){return this.cul(d)},
cul(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$US=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gUR()){w=1
break}s=t.gv()
r=s.n(0,$.aO(),x.D)
r.toString
s=s.n(0,$.fE(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.d(A.aU(null,null,!0,null,new B.ets(t,d,r),s,null,!0,!0,x.P),$async$US)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.d(t.a50(r.a,q,p,!1),$async$US)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$US,v)},
a5_(d,e){return this.d0P(0,e)},
d0P(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a5_=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gUR()){w=1
break}s=t.gv()
r=s.n(0,$.aO(),x.D)
r.toString
s=s.n(0,$.fE(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.d(A.aU(null,null,!0,null,new B.etv(e),s,null,!0,!0,x.y),$async$a5_)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.d(t.a50(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a5_)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a5_,v)},
D(d){var w,v=this.gv()
v.p($.aO(),x.D)
v.p($.fE(),x.g)
w=v.p($.kjJ(),x.b)
return A.oe(new A.D6(A.a([$.rq(),$.bx(),$.Dv(),$.I_()],x.U)),new B.etF(this,w),null)}}
B.alp.prototype={
O(){return new B.bOP(new A.d2(null,x.w))},
gdK(){return this.d}}
B.bOP.prototype={
gaMr(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.e(w==null?"":w)
v=$.a3()
u.e!==$&&A.bK()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaYC(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.e(w==null?"":w)
v=$.a3()
u.f!==$&&A.bK()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaMs(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.e(w==null?"":w)
v=$.a3()
u.r!==$&&A.bK()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
ganH(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aL("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.e(w==null?"":w)}v=$.a3()
u.w!==$&&A.bK()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaMr(),t.gaYC(),t.gaMs(),t.ganH()],v=0;v<4;++v){u=w[v]
u.p3$=$.a3()
u.p2$=0}t.aj()},
D(d){return new A.iX($.bx(),new B.etr(this),null,null,x.B)}}
B.blJ.prototype={
a5k(d,e,f,g){return this.cTR(0,e,f,g)},
cTR(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a5k=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.aO()
k=x.D
j=f.n(0,l,k)
i=j==null?null:j.a
j=$.fE()
o=x.g
n=f.n(0,j,o)
r=n==null?null:n.a
if(i==null||r==null){w=1
break}t=4
w=7
return A.d(f.n(0,$.eh(),x.C).uS(g),$async$a5k)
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
return A.d(A.ao(e).a0("/transactions/new",p,x.X),$async$a5k)
case 8:l=$.kjO()
if(f.e==null)A.W(A.ab(y.b))
f.gaf().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.ag(x.q).f.aD(D.kug)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5k,v)},
ai(d,e){var w=null,v=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,new B.cv4(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bq("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bl(e.p($.kjO(),x.b),new B.cv5(this,d,e),new B.cv6(),new B.cv7(),!1,!0,!1,x.P,x.l),v,w)}}
B.bmr.prototype={
ai(d,e){return new E.bq("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bl(e.p($.ht().$1("finlab_card_priority"),x.b),new B.czc(),new B.czd(),new B.cze(),!1,!0,!1,x.P,x.l),null,null)}}
B.b5T.prototype={
D(d){return A.lU(new B.h0x(this))}}
B.aMH.prototype={
O(){var w=$.a3()
return new B.bTA(new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w))}}
B.bTA.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a3()
u.p2$=0}t.aj()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cho(r.a.a),p=t.e,o=B.cjg(p.a.a,1e4,0),n=t.f,m=B.cho(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kT9(o,q,m):s,i=k?B.kT9(o,q,m*2):s,h=new B.fdi()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b5T(A.a([new A.bJ(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bJ(["debt-rate","TAN anual (%)",p,w]),new A.bJ(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.fdh(t),s)],u)
if(j==null||i==null)v.push(D.j6c)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.Q0&&i.a===D.Q0){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cI(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.bA,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lqT)
return new E.bq("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aWQ.prototype={
O(){var w=$.a3()
return new B.c83(new A.Z(new A.ai("0",C.G,C.F),w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c83.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a3()
u.p2$=0}t.aj()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cho(m.a.a),k=q.e,j=B.cho(k.a.a),i=q.x,h=B.cho(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cC(C.c.C(f.a.a),p):p,a0=q.r,a1=B.cjg(a0.a.a,1e4,-9900),a2=q.w,a3=B.cjg(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lPE(a1,a3,l,j,h,d)}catch(w){if(A.an(w) instanceof A.ru)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i4s()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b5T(A.a([new A.bJ(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bJ(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bJ(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bJ(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bJ(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bJ(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i4r(q),p),C.bi],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kXo)
else{m=a4.a
k=$.bx()
m=A.b("Capital futuro nominal: "+(k.a?o:A.cI(p,n,"\u20ac").m(m)),p,p,p,p,p,p,p,p,p)
g=a4.b
g=A.b("Em poder de compra de hoje: "+(k.a?o:A.cI(p,n,"\u20ac").m(g)),p,p,p,p,p,C.aD,p,p,p)
f=a4.c
m=A.a([m,g,A.b("Capital e contribui\xe7\xf5es entregues: "+(k.a?o:A.cI(p,n,"\u20ac").m(f)),p,p,p,p,p,p,p,p,p)],r)
g=h
g.toString
if(g>0){g=a4.d
m.push(A.b("Despesa mensal equivalente na reforma: "+(k.a?o:A.cI(p,n,"\u20ac").m(g)),p,p,p,p,p,p,p,p,p))}C.b.B(i,m)}i.push(C.q)
i.push(D.kNG)
return new E.bq("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQT.prototype={
O(){return new B.bYu()}}
B.bYu.prototype={
gX4(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.TF(),x.y))if(w.n(0,$.fE(),x.g)!=null){v=w.n(0,$.aO(),x.D)
v=(v==null?null:v.gdk())===!0&&!$.rq().a&&!$.Dv().a&&!$.I_().a}}return v},
a9o(d,e,f,g){return this.d3i(d,e,f,g)},
d3i(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9o=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gX4()){p=q.gv()
o=p.n(0,$.aO(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fE(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.h_m(q))
t=4
m=q.gv()
w=7
return A.d(m.n(0,$.l69(),x._).$3(d,f,g),$async$a9o)
case 7:p=$.kkr()
if(m.e==null)A.W(A.ab(y.b))
m.gaf().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.ag(x.q).f.aD(D.kvw)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.h_n(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9o,v)},
X5(d){return this.cuu(d)},
cuu(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$X5=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gX4()){w=1
break}s=t.gv()
r=s.n(0,$.aO(),x.D)
r.toString
s=s.n(0,$.fE(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.d(A.aU(null,null,!0,null,new B.h_i(t,d,r),s,null,!0,!0,x.P),$async$X5)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.d(t.a9o(r.a,q,p,!1),$async$X5)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X5,v)},
a9n(d,e){return this.d0S(0,e)},
d0S(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9n=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gX4()){w=1
break}s=t.gv()
r=s.n(0,$.aO(),x.D)
r.toString
s=s.n(0,$.fE(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.d(A.aU(null,null,!0,null,new B.h_l(e),s,null,!0,!0,x.y),$async$a9n)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.d(t.a9o(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9n)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9n,v)},
D(d){var w,v,u=this.gv(),t=u.p($.FG(),x.k)
u.p($.aO(),x.D)
u.p($.fE(),x.g)
w=this.w
if(w==null)w=A.L(A.v(t),A.z(t),1,0,0,0,0)
v=A.aL("yyyy-MM-dd",null).m(w)
return A.oe(new A.D6(A.a([$.bx(),$.rq(),$.Dv(),$.I_()],x.U)),new B.h_D(this,v,w),null)}}
B.amA.prototype={
O(){return new B.bYv(new A.d2(null,x.w))},
gdK(){return this.d}}
B.bYv.prototype={
gaT3(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.e(w==null?"":w)
v=$.a3()
u.e!==$&&A.bK()
t=u.e=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaT1(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.e(w==null?A.aL("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a3()
u.f!==$&&A.bK()
t=u.f=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaT0(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.e(w==null?"":w)
v=$.a3()
u.r!==$&&A.bK()
t=u.r=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaWB(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.e(w==null?"":w)
v=$.a3()
u.w!==$&&A.bK()
t=u.w=new A.Z(new A.ai(w,C.G,C.F),v)}return t},
gaT2(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.e(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaT3(),t.gaT1(),t.gaT0(),t.gaWB()],v=0;v<4;++v){u=w[v]
u.p3$=$.a3()
u.p2$=0}t.aj()},
bKp(d){var w=C.c.C(d),v=A.aW(w)
return v==null||A.aL("yyyy-MM-dd",null).m(v)!==w||A.v(v)<1900||A.v(v)>2200?null:v},
D(d){return new A.iX($.bx(),new B.h_M(this),null,null,x.B)}}
B.bLI.prototype={
ai(d,e){return new E.bq("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bl(e.p($.ht().$1("finlab10_integrity"),x.b),new B.eeH(),new B.eeI(e),new B.eeJ(),!1,!0,!1,x.P,x.l),null,null)}}
B.bAq.prototype={
ai(d,e){var w=null,v=e.p($.kkK(),x.b),u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,new B.dr6(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bq("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bl(v,new B.dr7(),new B.dr8(e),new B.dr9(),!1,!0,!1,x.P,x.l),u,w)}}
B.aX7.prototype={
O(){return new B.c8F()}}
B.c8F.prototype={
ad9(d,e){return this.d3l(d,e)},
d3l(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$ad9=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aO(),x.D)
if(q.w||m==null||!m.gdk()||$.rq().a||$.Dv().a||$.I_().a){w=1
break}q.k(new B.i9_(q))
t=4
w=7
return A.d(n.n(0,$.l6Q(),x.o).$3(m.a,d,e),$async$ad9)
case 7:p=$.klf()
if(n.e==null)A.W(A.ab(y.b))
n.gaf().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.ag(x.q).f.aD(D.ku1)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i90(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ad9,v)},
D(d){var w=this.gv()
return new E.bq("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bl(w.p($.klf(),x.b),new B.i96(this,w.p($.aO(),x.D)),new B.i97(this),new B.i98(),!1,!0,!1,x.P,x.l),null,null)}}
B.aX8.prototype={
O(){var w=$.a3()
return new B.c8G(new A.Z(C.N,w),new A.Z(new A.ai("0",C.G,C.F),w))}}
B.c8G.prototype={
F(){var w=this.w,v=$.a3()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.aj()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kBe(),x.k),o=s.w,n=A.Z9(o.a.a),m=s.x,l=A.Z9(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kWu(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.ca(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.C,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.av,r,r,r,1,r,r,!1,"\u2022",r,new B.i9c(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.ca(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.C,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.av,r,r,r,1,r,r,!1,"\u2022",r,new B.i9d(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.z,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aL("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aS(190,r,o,r),new A.aS(190,r,m,r),A.c1(C.fL,A.b(k,r,r,r,r,r,r,r,r,r),new B.i9e(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.m4,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cu(C.n1,D.lzB,new B.i9f(d),r))
return new E.bq("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aYj.prototype={
O(){return new B.cao(new A.Z(C.N,$.a3()))}}
B.cao.prototype={
F(){var w=this.w
w.p3$=$.a3()
w.p2$=0
this.aj()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aO(),x.D),a3=a1.p($.p3(),x.Q),a4=A.a_(a3)
if(a4==null)a4=C.A9
a4=J.ay(a4,new B.iiz(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.ce(new A.N(r,new B.iiA(d),A.U(r).j("N<1>")))
q=d.x==null||w!=null
v=w==null?A.Z9(d.w.a.a):A.o9(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.iiE(A.cI(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kBe(),n)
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
J.bn(u,s,B.lFi(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.cAw],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a1,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bT(D.ek5,l,!0,!0,k,new A.cx("cut-source-"+A.e(a1)+"-"+A.e(a4),n),new B.iiB(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kR5)
if(!q)a4.push(D.lgK)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aS(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.ca(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.C,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.av,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.iiC(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.z,a0,C.E,a0,a0,a0,a0),a0),new A.aS(190,a0,A.bT(C.T0,d.y,!0,!0,D.hVM,a0,new B.iiD(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aP(a1,A.Y(a1).j("aP<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.bA,A.b(k+" "+l+": "+A.e(o.$1(e.b)),new A.cx("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bq("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYZ.prototype={
O(){return new B.bdg()}}
B.bdg.prototype={
Zc(d,e){return this.dgc(d,e)},
dgc(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Zc=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aO(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.iCQ(q))
t=4
w=7
return A.d(n.n(0,$.l75(),x.j).$3(m.a,d,e),$async$Zc)
case 7:p=$.klk()
if(n.e==null)A.W(A.ab(y.b))
n.gaf().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.ag(x.q).f.aD(D.kvc)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iCR(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Zc,v)},
Zb(d){return this.ceA(0)},
ceA(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Zb=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m={}
l=u.gv()
k=$.aO()
j=x.D
i=l.n(0,k,j)
h=i==null?null:i.a
i=$.a3()
t=new A.Z(C.N,i)
s=u.w
if(s==null)s=A.v(new A.B(Date.now(),0,!1))
r=new A.Z(new A.ai(""+s,C.G,C.F),i)
q=new A.Z(C.N,i)
m.a="Sa\xfade"
s=u.c
s.toString
p=x.P
o=A.kDY(null,null,C.e9,!0,null,new B.iCP(m,new A.d2(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.d(A.a2(s,!1).cl(o,p),$async$Zb)
case 2:n=f
w=3
return A.d(o.at.a,$async$Zb)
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
return A.d(u.Zc(null,n),$async$Zb)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Zb,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.klk(),x.m),s=u.p($.aO(),x.D)
return new E.bq("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iX($.rq(),new B.iD1(w,s),v,v,x.B),A.bl(t,new B.iD2(w,d,s),new B.iD3(w),new B.iD4(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.b_E.prototype={
O(){return new B.beL(new A.Z(C.N,$.a3()))}}
B.beL.prototype={
F(){var w=this.w
w.p3$=$.a3()
w.p2$=0
this.aj()},
aAP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fK(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iVl(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iVm(q))
t=4
o=l.n(0,$.l7s(),x.u)
w=7
return A.d(o.$2(p,A.V(m,",",".")),$async$aAP)
case 7:o=$.ht().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gaf().a7(o)
l=q.c
if(l!=null)l.ag(x.q).f.aD(D.kvy)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iVn(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iVo(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAP,v)},
D(d){var w=this,v=null,u=A.bl(w.gv().p($.ht().$1("finlab_weekly_budget"),x.b),new B.iVp(),new B.iVq(),new B.iVr(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.ca(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.C,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.av,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.z,v,C.E,v,v,v,v),s=w.x,r=s||$.rq().a?v:w.gdfM()
return new E.bq("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bi,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aJ,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["M<~>()","bq(A,q?)","Q(bX)","alp(A)","q(f,aaa)","amA(A)"])
B.jTU.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bL(w.h(d,"debt"))>0},
$S:2}
B.jTV.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:261}
B.jTX.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bL(v.h(d,w)))&&A.bL(v.h(d,w))>=0?A.bL(v.h(d,w)):null},
$S:5587}
B.jTW.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.W(t,u)}return w!==0?w:C.c.W(A.e(J.o(d,"name")),A.e(J.o(e,"name")))},
$S:42}
B.k1F.prototype={
$1(d){return d<0||d>1e11},
$S:57}
B.k1G.prototype={
$1(d){return isFinite(d)},
$S:84}
B.fEn.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.ihV.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:708}
B.fca.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.fcc.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.wa(new B.fcb(d,t),A.b(A.e(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rY(r,D.ldW)},
$S:106}
B.fcb.prototype={
$0(){A.a2(this.a,!1).T(this.b)
return null},
$S:0}
B.fcd.prototype={
$0(){return this.a.abo(A.e(J.o(this.b,"id")))},
$S:0}
B.fdf.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lxW
if(k.length===0)return D.kXf
m=A.a([],x.p)
for(l=k.length,w=0;w<k.length;k.length===l||(0,A.t)(k),++w){v=k[w]
u=J.x(v)
t=A.e(u.h(v,"category"))
s=u.h(v,"spent")
if(!(typeof s=="number")){s=A.ae(A.e(s==null?"":s))
if(s==null)s=0}r=u.h(v,"budget")
if(!(typeof r=="number")){r=A.ae(A.e(r==null?"":r))
if(r==null)r=0}r=Math.max(r,1)
q=u.h(v,"spent")
p=$.bx()
if(p.a)q="\u2022\u2022\u2022\u2022"
else{o=$.aD()
if(!(typeof q=="number")){q=A.ae(A.e(q==null?"":q))
if(q==null)q=0}q=o.m(q)}u=u.h(v,"budget")
if(p.a)u="\u2022\u2022\u2022\u2022"
else{p=$.aD()
if(!(typeof u=="number")){u=A.ae(A.e(u==null?"":u))
if(u==null)u=0}u=p.m(u)}m.push(new H.h_(t,s,r,q+" de "+u+" or\xe7amentados",C.aB,n))}return A.G(m,C.o,n,C.i,C.l,0,C.n)},
$S:36}
B.iCb.prototype={
$2(d,e){return d.a.W(0,e.a)},
$S:1385}
B.iCc.prototype={
$0(){return this.a.k(new B.iCa())},
$S:0}
B.iCa.prototype={
$0(){},
$S:0}
B.iCd.prototype={
$0(){return this.a.k(new B.iC9())},
$S:0}
B.iC9.prototype={
$0(){},
$S:0}
B.ib4.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.ib5.prototype={
$0(){return this.a.z=!0},
$S:0}
B.ib6.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.ib7.prototype={
$0(){return this.a.z=!1},
$S:0}
B.ib9.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.iba.prototype={
$1(d){var w=this.a
w.k(new B.ib8())
w.a80(d)},
$S:3}
B.ib8.prototype={
$0(){},
$S:0}
B.ibb.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.ibc.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.ibd.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hNJ.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hNK.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.d(O.La(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.ag(x.q).f.aD(C.aqw)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hNL.prototype={
$3(d,e,f){var w=null
return A.dQ(C.H,w,w,new B.hNI(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:473}
B.hNI.prototype={
$1(d){return R.cjz(d).bU(new B.hNH(d),x.y)},
$S:4}
B.hNH.prototype={
$1(d){var w=this.a
$.bx().sS(0,w)
return w},
$S:1291}
B.jfI.prototype={
$1(d){return this.bSF(d)},
bSF(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.FG(),x.k)
if(d.p($.TF(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
w=1
break}t=d.p($.aO(),x.D)
s=d.p($.fE(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[]],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.d(r.bp("finlab_allocation_status",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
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
$S:101}
B.jfK.prototype={
$1(d){return new B.jfJ(d.p($.ag(),x.A),d)},
$S:1256}
B.jfJ.prototype={
$3(d,e,f){return this.bSG(d,e,f)},
$C:"$3",
$R:3,
bSG(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aO(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.K(A.ab("Carteira alterada."))
p=f?"finlab_remove_allocation":"finlab_save_allocation"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.d(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1246}
B.etw.prototype={
$0(){return this.a.w=!0},
$S:0}
B.etx.prototype={
$0(){return this.a.w=!1},
$S:0}
B.ets.prototype={
$1(d){return new B.alp(this.b,this.c.e,this.a.gv().n(0,$.FG(),x.k),null)},
$S:z+3}
B.etv.prototype={
$1(d){var w=null,v=A.b(A.e(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.ba(A.a([A.am(!1,C.Z,w,w,!0,w,w,new B.ett(d),w,w),A.am(!1,C.hM,w,w,!0,w,w,new B.etu(d),w,w)],x.p),w,v,w,D.loX)},
$S:6}
B.ett.prototype={
$0(){A.a2(this.a,!1).T(!1)
return null},
$S:0}
B.etu.prototype={
$0(){A.a2(this.a,!1).T(!0)
return null},
$S:0}
B.etF.prototype={
$2(d,e){var w=null,v=this.a,u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,v.w?w:new B.etA(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.ar(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gUR()?new B.etB(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bq("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bl(this.b,new B.etC(v),new B.etD(),new B.etE(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.etA.prototype={
$0(){var w=this.a.gv(),v=$.kjJ()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.etB.prototype={
$0(){return this.a.US(null)},
$S:0}
B.etE.prototype={
$0(){return C.c6},
$S:72}
B.etD.prototype={
$2(d,e){return D.loQ},
$S:43}
B.etC.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.zd("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.e(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lph)
f.push(D.lyQ)
for(w=i.length,v=this.a,u=0;u<i.length;i.length===w||(0,A.t)(i),++u){t=i[u]
s=J.x(t)
r=A.b(A.e(s.h(t,"asset_class")),m,m,m,m,m,C.aD,m,m,m)
q=A.e(s.h(t,"target_pct"))
if($.bx().a)p="\u2022\u2022\u2022\u2022"
else{p=A.e(s.h(t,"current_value"))
o=s.h(t,"value_currency")
p=p+" "+A.e(o==null?"moeda por confirmar":o)}o=s.h(t,"valued_on")
r=A.a([r,A.b("Alvo: "+q+" % \xb7 valor "+p+" \xb7 avalia\xe7\xe3o "+A.e(o==null?"por confirmar":o),m,m,m,m,m,m,m,m,m)],g)
if(J.H(j.h(d,n),!0)&&typeof s.h(t,l)=="number"&&typeof s.h(t,k)=="number"){q=h.m(s.h(t,l))
p=h.m(s.h(t,k))
s=J.H(s.h(t,"alert"),!0)?" \xb7 acima do limite":""
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.am(!1,D.lrS,m,m,!0,m,m,v.gUR()?new B.ety(v,t):m,m,m)
r.push(new A.nd(C.O,C.T,0,0,C.X,A.a([s,A.am(!1,D.l1d,m,m,!0,m,m,v.gUR()?new B.etz(v,t):m,m,m)],g),m))
f.push(new A.D(D.az_,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:102}
B.ety.prototype={
$0(){return this.a.US(this.b)},
$S:0}
B.etz.prototype={
$0(){return this.a.a5_(0,this.b)},
$S:0}
B.etr.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c4(A.i_(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bu(!0,w,!1,w,v.gaMr(),D.eeb,w,!1,w,w,w,D.lEr,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.etl()),A.bu(!0,w,!1,w,v.gaYC(),D.eiz,w,!1,w,w,w,D.lED,C.av,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.etm()),A.bu(!0,w,!1,w,v.gaMs(),A.ca(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lEl,C.av,w,1,w,e,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.etn()),A.bu(!0,w,!1,w,v.ganH(),D.ej_,w,!1,w,w,w,D.lEj,w,w,1,w,!1,w,w,w,w,w,w,w,C.z,w,C.E,w,new B.eto(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.C,w,w,w,w,C.A)
return A.ba(A.a([A.am(!1,C.Z,w,w,!0,w,w,new B.etp(d),w,w),A.aY(C.b4,w,new B.etq(v,d),w)],s),w,u,w,t)},
$S:1203}
B.etl.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:19}
B.etm.prototype={
$1(d){return B.cjg(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:19}
B.etn.prototype={
$1(d){var w=A.Z9(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:19}
B.eto.prototype={
$1(d){var w=this.a,v=w.ganH(),u=A.aW(C.c.C(v.a.a))
return(u==null||A.aL("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.v(u)<1900||A.L(A.v(u),A.z(u),A.S(u),0,0,0,0).cD(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:19}
B.etp.prototype={
$0(){A.a2(this.a,!1).T(null)
return null},
$S:0}
B.etq.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaV().fO())return
w=C.c.C(q.gaMr().a.a)
v=B.cjg(q.gaYC().a.a,1e4,0)
v.toString
u=A.Z9(q.gaMs().a.a)
u.toString
t=q.a.d
s=C.c.C(q.ganH().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a2(this.b,!1).T(q)},
$S:0}
B.jiZ.prototype={
$1(d){return this.bSS(d)},
bSS(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.FG(),x.k)
if(d.p($.TF(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
w=1
break}t=d.p($.aO(),x.D)
s=d.p($.fE(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.d(r.bp("finlab10_fees",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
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
$S:101}
B.cv4.prototype={
$0(){var w=this.a,v=$.kjO()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.cv7.prototype={
$0(){return C.c6},
$S:72}
B.cv6.prototype={
$2(d,e){return D.kVz},
$S:43}
B.cv5.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.e(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.cv9()
u=new B.cv8()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kWw)
s.push(D.ltJ)
if(w.length===0)s.push(D.lsL)
for(d=w.length,r=this.a,q=this.b,p=this.c,o=0;o<w.length;w.length===d||(0,A.t)(w),++o){n=w[o]
m=J.x(n)
l=A.b(A.e(m.h(n,"name"))+" \xb7 "+A.e(m.h(n,"account")),h,h,h,h,h,C.aD,h,h,h)
k=A.b(A.e(v.$2(m.h(n,"last_amount"),A.e(m.h(n,g))))+" ("+A.e(m.h(n,g))+") em "+A.e(u.$1(m.h(n,"last_day"))),h,h,h,h,h,h,h,h,h)
j=m.h(n,"change")
A:{if("increased"===j){i="Aumentou "+A.e(v.$2(m.h(n,"delta"),A.e(m.h(n,g))))+" face a "+A.e(v.$2(m.h(n,f),A.e(m.h(n,g))))+" em "+A.e(u.$1(m.h(n,e)))+"."
break A}if("decreased"===j){i="Diminuiu face a "+A.e(v.$2(m.h(n,f),A.e(m.h(n,g))))+" em "+A.e(u.$1(m.h(n,e)))+"."
break A}if("unchanged"===j){i="Mesmo valor que a cobran\xe7a anterior."
break A}if("first_recorded"===j){i="Primeira ocorr\xeancia registada neste per\xedodo; confirme se \xe9 uma comiss\xe3o nova."
break A}if("uncertain_order"===j){i="H\xe1 cobran\xe7as no mesmo dia sem ordem confirmada; n\xe3o foi inferido aumento."
break A}i="Compara\xe7\xe3o por confirmar."
break A}i=A.b(i,h,h,h,h,h,h,h,h,h)
s.push(new A.D(D.az_,A.G(A.a([l,k,i,A.am(!1,D.kSI,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.cv3(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:199}
B.cv9.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xA(A.e(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.Jf("pt_PT",e).m(w)},
$S:5592}
B.cv8.prototype={
$1(d){var w=A.aW(A.e(d))
return w==null?"data por confirmar":A.aL("dd/MM/yyyy",null).m(w)},
$S:80}
B.cv3.prototype={
$0(){var w=this
return w.a.a5k(0,w.b,w.c,A.a8(J.o(w.d,"id")))},
$S:0}
B.cze.prototype={
$0(){return C.c6},
$S:72}
B.czd.prototype={
$2(d,e){return D.lmR},
$S:43}
B.czc.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lMM(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kN2
w=C.b.aH(l,new B.czb())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.ldJ)
if(w)v.push(D.kUh)
for(m=l.length,u=0;u<l.length;l.length===m||(0,A.t)(l),++u){t=l[u]
s=J.x(t)
r=A.b(A.e(s.h(t,"name")),o,o,o,o,o,o,o,o,o)
if(typeof s.h(t,"apr")=="number"){q=A.e(s.h(t,"apr"))
p=s.h(t,"rate_date")
q="TAN: "+q+"% \xb7 extrato "+A.e(p==null?"sem data":p)}else q="TAN desconhecida \u2014 confirme no extrato"
q=A.b(q,o,o,o,o,o,o,o,o,o)
if($.bx().a)s="\u2022\u2022\u2022\u2022"
else s=A.cI(o,"pt_PT",J.H(s.h(t,n),"EUR")?"\u20ac":A.e(s.h(t,n))).m(s.h(t,"debt"))
v.push(A.aa(!1,C.H,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,r,o,A.b(s,o,o,o,o,o,o,o,o,o),o))}return A.G(v,C.aJ,o,C.i,C.l,0,C.n)},
$S:199}
B.czb.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bL(w.h(d,"apr")))||A.bL(w.h(d,"apr"))<0},
$S:2}
B.h0x.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aS(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.av(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.C,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cx(n,s),k,C.ip,k,k,k,1,k,k,l,"\u2022",k,new B.h0w(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.z,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:472}
B.h0w.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.fdi.prototype={
$2(d,e){var w,v,u,t=null,s="\u2022\u2022\u2022\u2022",r="pt_PT"
switch(e.a.a){case 0:w=$.bx()
v=w.a?s:A.cI(t,r,"\u20ac").m(e.c/100)
u=w.a?s:A.cI(t,r,"\u20ac").m(e.d/100)
w=w.a?s:A.cI(t,r,"\u20ac").m(e.e/100)
w=d+": "+e.b+" meses \xb7 juros "+v+" \xb7 total "+u+" \xb7 \xfaltima presta\xe7\xe3o "+w+"."
break
case 1:w=d+": a presta\xe7\xe3o n\xe3o reduz a d\xedvida ap\xf3s os juros mensais."
break
case 2:w=$.bx().a?s:A.cI(t,r,"\u20ac").m(e.f/100)
w=d+": n\xe3o termina em 1200 meses; falta "+w+". Sem previs\xe3o de liquida\xe7\xe3o confirmada."
break
default:w=t}return new A.D(C.bA,A.b(w,t,t,t,t,t,t,t,t,t),t)},
$S:z+4}
B.fdh.prototype={
$0(){return this.a.k(new B.fdg())},
$S:0}
B.fdg.prototype={
$0(){},
$S:0}
B.i4s.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5593}
B.i4r.prototype={
$0(){return this.a.k(new B.i4q())},
$S:0}
B.i4q.prototype={
$0(){},
$S:0}
B.jNV.prototype={
$2(d,e){return this.bUN(d,e)},
bUN(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.FG(),x.k)
if(d.p($.TF(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
w=1
break}t=d.p($.aO(),x.D)
s=d.p($.fE(),x.g)
if(t==null||s==null){u=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[],"months",[]],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.d(r.bp("finlab_income_calendar",A.R(["p_wallet_id",t.a,"p_month",e],q,p),p),$async$$2)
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
B.jNZ.prototype={
$1(d){return new B.jNY(d.p($.ag(),x.A),d)},
$S:1256}
B.jNY.prototype={
$3(d,e,f){return this.bUO(d,e,f)},
$C:"$3",
$R:3,
bUO(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.gaw().e.a
p=p==null?null:p.r
t=p==null?null:p.a
if(t!=null){p=u.b.n(0,$.aO(),x.D)
p=(p==null?null:p.a)!==d}else p=!0
if(p)throw A.K(A.ab("A conta mudou."))
p=f?"finlab_remove_income_event":"finlab_save_income_event"
s=x.z
r=A.I(x.N,s)
r.i(0,"p_wallet_id",d)
r.B(0,e)
w=2
return A.d(q.bp(p,r,s),$async$$3)
case 2:q=q.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:1246}
B.h_m.prototype={
$0(){return this.a.x=!0},
$S:0}
B.h_n.prototype={
$0(){return this.a.x=!1},
$S:0}
B.h_i.prototype={
$1(d){return new B.amA(this.b,this.c.e,this.a.gv().n(0,$.FG(),x.k),null)},
$S:z+5}
B.h_l.prototype={
$1(d){var w=null,v=A.b(A.e(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.ba(A.a([A.am(!1,C.Z,w,w,!0,w,w,new B.h_j(d),w,w),A.am(!1,C.hM,w,w,!0,w,w,new B.h_k(d),w,w)],x.p),w,v,w,D.l0U)},
$S:6}
B.h_j.prototype={
$0(){A.a2(this.a,!1).T(!1)
return null},
$S:0}
B.h_k.prototype={
$0(){A.a2(this.a,!1).T(!0)
return null},
$S:0}
B.h_D.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.ar(s,!1,s,s,s,s,s,s,s,s,C.cr,s,s,s,s,r.x?s:new B.h_u(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.ar(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gX4()?new B.h_v(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.am(!1,D.kTj,s,s,!0,s,s,A.v(w)>1900||A.z(w)>3?new B.h_w(r,w):s,s,s)
u=A.am(!1,C.asd,s,s,!0,s,s,new B.h_x(r),s,s)
return new E.bq("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.am(!1,D.loP,s,s,!0,s,s,A.v(w)<2200||A.z(w)<10?new B.h_y(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aL("MM/yyyy",s).m(w)+" a "+A.aL("MM/yyyy",s).m(A.L(A.v(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bl(r.gv().p($.kkr().$1(t.b),x.b),new B.h_z(r),new B.h_A(),new B.h_B(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.h_u.prototype={
$0(){var w=this.a.gv(),v=$.kkr().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.h_v.prototype={
$0(){return this.a.X5(null)},
$S:0}
B.h_w.prototype={
$0(){var w=this.a
return w.k(new B.h_t(w,this.b))},
$S:0}
B.h_t.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.v(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.h_x.prototype={
$0(){var w=this.a
return w.k(new B.h_s(w))},
$S:0}
B.h_s.prototype={
$0(){return this.a.w=null},
$S:0}
B.h_y.prototype={
$0(){var w=this.a
return w.k(new B.h_r(w,this.b))},
$S:0}
B.h_r.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.v(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.h_B.prototype={
$0(){return C.c6},
$S:72}
B.h_A.prototype={
$2(d,e){return D.kUL},
$S:43}
B.h_z.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.h_C(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.e(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kXT)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.U(d).j("aV<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qV,A.b(A.e(q.h(r,"month"))+" \xb7 por receber: "+A.e(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aV(p,new B.h_o(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.e(m.h(n,"event_date"))+" \xb7 "+A.e(m.h(n,"name"))+" ("+A.e(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.e(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.e(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.e(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.am(!1,D.lpw,i,i,!0,i,i,t.gX4()?new B.h_p(t,n):i,i,i)
q.push(new A.D(C.mU,A.G(A.a([l,k,m,new A.nd(C.O,C.T,0,0,C.X,A.a([j,A.am(!1,D.kLF,i,i,!0,i,i,t.gX4()?new B.h_q(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lux)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:102}
B.h_C.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xA(A.e(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.Jf("pt_PT",e).m(v)},
$S:5594}
B.h_o.prototype={
$1(d){return C.c.aS(A.e(J.o(d,"event_date")),C.c.X(A.e(J.o(this.a,"month")),0,7))},
$S:2}
B.h_p.prototype={
$0(){return this.a.X5(this.b)},
$S:0}
B.h_q.prototype={
$0(){return this.a.a9n(0,this.b)},
$S:0}
B.h_M.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bu(!0,n,!1,n,m.gaT3(),D.elE,n,!1,n,n,n,D.lEp,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.h_F())
v=A.bu(!0,n,!1,n,m.gaT1(),D.ecJ,n,!1,n,n,n,D.lEq,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.h_G(m))
u=A.bu(!0,n,!1,n,m.gaT0(),A.ca(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lEo,C.av,n,1,n,e,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.h_H())
t=m.gaT2()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c4(A.i_(n,A.G(A.a([l,w,v,u,A.bT(D.ekY,t,!0,!0,s,n,new B.h_I(m),n,n,x.N),A.bu(!0,n,!1,n,m.gaWB(),D.eco,n,!1,n,n,n,D.lEt,n,n,1,n,!1,n,n,n,n,n,n,n,C.z,n,C.E,n,new B.h_J(m)),D.ln5],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.C,n,n,n,n,C.A)
return A.ba(A.a([A.am(!1,C.Z,n,n,!0,n,n,new B.h_K(d),n,n),A.aY(C.b4,n,new B.h_L(m,d),n)],r),n,s,n,k)},
$S:1203}
B.h_F.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:19}
B.h_G.prototype={
$1(d){var w=d==null?"":d
return this.a.bKp(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:19}
B.h_H.prototype={
$1(d){var w=A.Z9(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:19}
B.h_I.prototype={
$1(d){var w=this.a
return w.k(new B.h_E(w,d))},
$S:5}
B.h_E.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaT2():v},
$S:0}
B.h_J.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bKp(d)
return v==null||v.cD(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:19}
B.h_K.prototype={
$0(){A.a2(this.a,!1).T(null)
return null},
$S:0}
B.h_L.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaV().fO())return
w=C.c.C(p.gaT3().a.a)
v=C.c.C(p.gaT1().a.a)
u=A.Z9(p.gaT0().a.a)
u.toString
t=p.gaT2()
s=p.a.d
r=C.c.C(p.gaWB().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a2(this.b,!1).T(p)},
$S:0}
B.eeJ.prototype={
$0(){return C.c6},
$S:72}
B.eeI.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lcZ,A.am(!1,C.jJ,w,w,!0,w,w,new B.eeG(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:492}
B.eeG.prototype={
$0(){var w=this.a,v=$.ht().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.eeH.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aW(A.e(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lpe)
if(n)w=C.Dl
else w=m?C.cq:C.lp
if(n)v=C.ag
else v=m?C.aL:C.aB
v=A.aJ(w,v,p,p)
if(n)w="Verifica\xe7\xe3o completa"
else w=m?"H\xe1 diferen\xe7as para rever":"Verifica\xe7\xe3o incompleta"
l.push(A.aa(!1,C.H,p,p,!0,p,p,p,!0,p,p,v,p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(w,p,p,p,p,p,p,p,p,p),p,p,p))
l.push(A.b(k==null?"Verifica\xe7\xe3o di\xe1ria: pendente":"\xdaltima execu\xe7\xe3o di\xe1ria: "+A.aL("dd/MM/yyyy HH:mm",p).m(k.bS()),p,p,p,p,p,p,p,p,p))
for(o=E.bO(o.h(d,"items")),w=o.length,u=0;u<o.length;o.length===w||(0,A.t)(o),++u){t=o[u]
v=J.x(t)
if(J.H(v.h(t,"bad"),!0))s=C.cq
else s=J.H(v.h(t,"unknown"),!0)?C.lp:C.cN
if(J.H(v.h(t,"bad"),!0))r=C.aL
else r=J.H(v.h(t,"unknown"),!0)?C.aB:C.ag
l.push(A.aa(!1,C.H,!0,p,!0,p,p,p,!0,p,p,A.aJ(s,r,p,p),p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(A.e(v.h(t,"name")),p,p,p,p,p,p,p,p,p),p,A.b(A.e(v.h(t,"count")),p,p,p,p,p,p,p,p,p),p))}return A.G(l,C.aJ,p,C.i,C.l,0,C.n)},
$S:102}
B.jTr.prototype={
$1(d){return this.bVF(d)},
bVF(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.FG(),x.k)
if(d.p($.TF(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
w=1
break}t=d.p($.aO(),x.D)
s=d.p($.fE(),x.g)
if(t==null||s==null){u=A.R(["has_history",!1,"reason","Selecione uma carteira."],x.N,x.z)
w=1
break}r=d.p($.ag(),x.A)
q=x.N
p=x.z
w=3
return A.d(r.bp("finlab10_nospend",A.R(["p_wallet_id",t.a],q,p),p),$async$$1)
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
$S:101}
B.dr6.prototype={
$0(){var w=this.a,v=$.kkK()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.dr9.prototype={
$0(){return C.c6},
$S:72}
B.dr8.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kN8,A.am(!1,C.jJ,w,w,!0,w,w,new B.dr5(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:492}
B.dr5.prototype={
$0(){var w=this.a,v=$.kkK()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.dr7.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.e(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.lle)
v.push(A.bd(C.T,A.a([new F.oI("Seguidos conclu\xeddos",A.e(t.h(d,"streak")),u,u,u),new F.oI("Melhor no per\xedodo",A.e(t.h(d,"best")),u,u,u),new F.oI("Sem gastos no per\xedodo",A.e(t.h(d,"days_90")),A.e(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aL("dd/MM/yyyy",u).m(A.bb(A.a8(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:199}
B.k3X.prototype={
$1(d){return this.bWx(d)},
bWx(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=d.p($.aO(),x.D)
o=$.fE()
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
return A.d(t.bp("finlab_52w_status",A.R(["p_wallet_id",p.a],o,n),n),$async$$1)
case 3:r=f
q=t.gaw().e.a
q=q==null?null:q.r
if((q==null?null:q.a)!=s)throw A.K(A.ab("A conta mudou."))
u=A.bf(x.f.a(r),o,n)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:101}
B.k3Z.prototype={
$1(d){return new B.k3Y(d.p($.ag(),x.A),d)},
$S:5595}
B.k3Y.prototype={
$3(d,e,f){return this.bWy(d,e,f)},
$C:"$3",
$R:3,
bWy(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:p=u.a
o=p.gaw().e.a
o=o==null?null:o.r
t=o==null?null:o.a
if(t!=null){o=u.b.n(0,$.aO(),x.D)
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
return A.d(p.bp(s,q,r),$async$$3)
case 2:p=p.gaw().e.a
p=p==null?null:p.r
if((p==null?null:p.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5596}
B.i9_.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i90.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i98.prototype={
$0(){return C.c6},
$S:72}
B.i97.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lw8,A.am(!1,C.jJ,w,w,!0,w,w,new B.i93(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:492}
B.i93.prototype={
$0(){var w=this.a.gv(),v=$.klf()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.i96.prototype={
$1(d){return A.oe(new A.D6(A.a([$.rq(),$.Dv(),$.I_()],x.U)),new B.i94(this.a,this.b,d),null)},
$S:5597}
B.i94.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdk())===!0&&!$.rq().a&&!$.Dv().a&&!$.I_().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.lfM,k,g?new B.i91(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i95(A.cI(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.e(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.e(t.$1(A.bL(w.h(h,"saved"))))+" de "+A.e(t.$1(A.bL(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bh(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.e(w.h(h,i))+": poupar "+A.e(t.$1(A.bL(w.h(h,"base"))*A.bL(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hB(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kZn)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.e(t.$1(A.bL(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i92(r,q):k
v.push(A.jP(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:171}
B.i91.prototype={
$0(){return this.a.ad9(null,null)},
$S:0}
B.i95.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:577}
B.i92.prototype={
$1(d){return this.a.ad9(this.b,d)},
$S:4}
B.i9c.prototype={
$1(d){return this.a.k(new B.i9b())},
$S:3}
B.i9b.prototype={
$0(){},
$S:0}
B.i9d.prototype={
$1(d){return this.a.k(new B.i9a())},
$S:3}
B.i9a.prototype={
$0(){},
$S:0}
B.i9e.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.k3U(u.c,6)
t=u.c
w=2
return A.d(A.ec(u.b,A.fo(A.v(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bk,C.bb,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i99(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i99.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i9f.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.iiz.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:120}
B.iiA.prototype={
$1(d){return d.a===this.a.x},
$S:120}
B.iiE.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.iiB.prototype={
$1(d){var w=this.a
return w.k(new B.iiy(w,d))},
$S:5}
B.iiy.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.iiC.prototype={
$1(d){return this.a.k(new B.iix())},
$S:3}
B.iix.prototype={
$0(){},
$S:0}
B.iiD.prototype={
$1(d){var w=this.a
return w.k(new B.iiw(w,d))},
$S:5}
B.iiw.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.kdh.prototype={
$1(d){return this.bWP(d)},
bWP(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d.p($.aO(),x.D)
q=d.p($.fE(),x.g)
p=d.p($.ag(),x.A)
if(r==null||q==null){u=A.a([],x.t)
w=1
break}t=p.H("finlab_tax_docs").aX(0).N("wallet_id",r.a)
w=3
return A.d(A.b5(t.al(t.ak("deleted_at","is.null")),t.$ti.c).bE(0,"year",!1).bE(0,"created_at",!1),$async$$1)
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
B.kdj.prototype={
$1(d){return new B.kdi(d.p($.ag(),x.A),d)},
$S:5598}
B.kdi.prototype={
$3(d,e,f){return this.bWQ(d,e,f)},
$C:"$3",
$R:3,
bWQ(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$$3=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=u.a
q=r.gaw().e.a
q=q==null?null:q.r
t=q==null?null:q.a
if(t!=null){q=u.b.n(0,$.aO(),x.D)
q=(q==null?null:q.a)!==d}else q=!0
if(q)throw A.K(A.ab("Sem carteira ativa."))
w=e==null?2:4
break
case 2:q=r.H("finlab_tax_docs")
s=A.dA(f,x.N,x.z)
s.i(0,"wallet_id",d)
w=5
return A.d(q.aT(0,s),$async$$3)
case 5:w=3
break
case 4:p=J
w=6
return A.d(r.H("finlab_tax_docs").aB(0,f).N("wallet_id",d).N("id",e).aq(0,"id"),$async$$3)
case 6:if(p.aK(h)!==1)throw A.K(A.ab("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5599}
B.iCQ.prototype={
$0(){return this.a.x=!0},
$S:0}
B.iCR.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iCP.prototype={
$1(d){var w=this
return new A.es(new B.iCO(w.a,w.b,w.c,w.d,w.e),null)},
$S:25}
B.iCO.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bu(!0,q,!1,q,o,D.egp,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iCI()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c4(A.i_(q,A.G(A.a([n,A.bT(C.SY,l,!0,!1,k,q,new B.iCJ(m,e),q,q,x.N),A.bu(!0,q,!1,q,w,C.E2,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iCK()),A.bu(!0,q,!1,q,v,D.eeu,q,!1,q,q,q,q,C.av,q,1,q,!1,q,q,q,q,q,q,q,C.z,q,C.E,q,new B.iCL())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.C,q,q,q,q,C.A)
return A.ba(A.a([A.am(!1,C.Z,q,q,!0,q,q,new B.iCM(d),q,q),A.aY(C.b4,q,new B.iCN(m,p,d,o,w,v),q)],s),q,k,q,D.lmQ)},
$S:29}
B.iCI.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:19}
B.iCJ.prototype={
$1(d){return this.b.$1(new B.iCH(this.a,d))},
$S:5}
B.iCH.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.iCK.prototype={
$1(d){var w=A.cC(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:19}
B.iCL.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:19}
B.iCM.prototype={
$0(){A.a2(this.a,!1).T(null)
return null},
$S:0}
B.iCN.prototype={
$0(){var w,v,u,t,s=this
if(!s.b.gaV().fO())return
w=C.c.C(s.d.a.a)
v=A.b1(s.e.a.a,null,null)
u=s.a.a
t=C.c.C(s.f.a.a)
if(t.length===0)t=null
else t=A.V(t,",",".")
t=A.R(["title",w,"year",v,"category",u,"amount",t,"done",!1],x.N,x.X)
A.a2(s.c,!1).T(t)},
$S:0}
B.iD1.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdk())!==!0}if(v)v=w
else{v=this.a
v=v.gdao(v)}return A.mh(!1,C.M,w,C.az,w,w,D.lk8,w,w,w,v,w,w)},
$S:5600}
B.iD4.prototype={
$0(){return C.c6},
$S:72}
B.iD3.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kQq,A.am(!1,C.jJ,w,w,!0,w,w,new B.iCW(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:492}
B.iCW.prototype={
$0(){var w=this.a.gv(),v=$.klk()
if(w.e==null)A.W(A.ab(y.b))
w.gaf().a7(v)
return null},
$S:0}
B.iD2.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.cd(d,new B.iCX(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a2(e,new B.iCY())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.iCZ(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.cAb],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iC(C.a4J,!1,!1,g,new B.iD_(f),i,w,h)],u)
if(v.length===0)h.push(D.kSF)
for(g=v.length,t=this.c,q=this.b,p=x.B,s=0;s<v.length;v.length===g||(0,A.t)(v),++s){o=v[s]
n=J.x(o)
m=A.b(A.e(n.h(o,"title")),i,i,i,i,i,A.u(q).ok.x,i,i,i)
l=A.e(n.h(o,"category"))
k=A.e(n.h(o,"year"))
if(n.h(o,"amount")==null)n=""
else{n=n.h(o,"amount")
if($.bx().a)n="\u2022\u2022\u2022\u2022"
else{j=$.dE()
if(!(typeof n=="number")){n=A.ae(A.e(n==null?"":n))
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dM,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iX($.rq(),new B.iD0(f,t,o,q),i,i,p),C.be],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:139}
B.iCX.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:671}
B.iCY.prototype={
$2(d,e){return C.h.W(e,d)},
$S:23}
B.iCZ.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.iD_.prototype={
$1(d){var w=this.a
return w.k(new B.iCV(w,d))},
$S:32}
B.iCV.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.iD0.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdk())!==!0}o=o?q:new B.iCS(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aJ(J.H(v.h(w,"done"),!0)?C.aEZ:C.aF_,q,q,q)
o=A.cu(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cu(C.oZ,D.kPl,u?q:new B.iCT(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdk())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.ar(q,!1,q,q,q,q,q,q,q,q,C.bG,q,q,q,q,p?q:new B.iCU(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d6,C.O,0,8)},
$S:5601}
B.iCS.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Zc(A.e(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.iCT.prototype={
$0(){var w=this,v=w.b,u=A.e(J.o(w.c,"id")),t=!w.d&&v.gdk()
return A.bis(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.iCU.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.d(N.ciQ(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.d(u.a.Zc(A.e(J.o(u.c,"id")),A.R(["deleted_at",new A.B(Date.now(),0,!1).bx().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.kgo.prototype={
$1(d){return new B.kgn(d)},
$S:5602}
B.kgn.prototype={
$2(d,e){return this.bX8(d,e)},
bX8(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.d(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:494}
B.iVl.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iVm.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iVn.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iVo.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iVr.prototype={
$0(){return C.c6},
$S:72}
B.iVq.prototype={
$2(d,e){return D.lrj},
$S:43}
B.iVp.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kVK
w=A.a4(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iVs(A.cI(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.e(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.e(v.$1("limit"))+" \xb7 Sobra anterior: "+A.e(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.e(v.$1("available"))+" \xb7 Gasto: "+A.e(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.e(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kYG],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:199}
B.iVs.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2Y.prototype,"gd2s","acY",0)
v(B.bdg.prototype,"gdao","Zb",0)
w(B.beL.prototype,"gdfM","aAP",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mP,[B.jTU,B.jTV,B.jTX,B.k1F,B.k1G,B.ihV,B.fcc,B.fdf,B.ib9,B.iba,B.hNL,B.hNI,B.hNH,B.jfI,B.jfK,B.jfJ,B.ets,B.etv,B.etC,B.etr,B.etl,B.etm,B.etn,B.eto,B.jiZ,B.cv5,B.cv8,B.czc,B.czb,B.h0w,B.jNZ,B.jNY,B.h_i,B.h_l,B.h_z,B.h_o,B.h_M,B.h_F,B.h_G,B.h_H,B.h_I,B.h_J,B.eeH,B.jTr,B.dr7,B.k3X,B.k3Z,B.k3Y,B.i96,B.i95,B.i92,B.i9c,B.i9d,B.iiz,B.iiA,B.iiE,B.iiB,B.iiC,B.iiD,B.kdh,B.kdj,B.kdi,B.iCP,B.iCI,B.iCJ,B.iCK,B.iCL,B.iD1,B.iD2,B.iCX,B.iCZ,B.iD_,B.iD0,B.kgo,B.iVp,B.iVs])
w(A.qW,[B.jTW,B.iCb,B.etF,B.etD,B.cv6,B.cv9,B.czd,B.h0x,B.fdi,B.i4s,B.jNV,B.h_D,B.h_A,B.h_C,B.eeI,B.dr8,B.i97,B.i94,B.iCO,B.iD3,B.iCY,B.kgn,B.iVq])
v(B.aMI,A.amj)
w(A.at,[B.aaa,B.dOf])
w(A.T,[B.a0y,B.alp,B.aMH,B.aWQ,B.amA])
w(A.ac,[B.bW6,B.bOP,B.bTA,B.c83,B.bYv])
w(A.p8,[B.fEn,B.fca,B.fcb,B.fcd,B.iCc,B.iCa,B.iCd,B.iC9,B.ib4,B.ib5,B.ib6,B.ib7,B.ib8,B.ibb,B.ibc,B.ibd,B.hNJ,B.hNK,B.etw,B.etx,B.ett,B.etu,B.etA,B.etB,B.etE,B.ety,B.etz,B.etp,B.etq,B.cv4,B.cv7,B.cv3,B.cze,B.fdh,B.fdg,B.i4r,B.i4q,B.h_m,B.h_n,B.h_j,B.h_k,B.h_u,B.h_v,B.h_w,B.h_t,B.h_x,B.h_s,B.h_y,B.h_r,B.h_B,B.h_p,B.h_q,B.h_E,B.h_K,B.h_L,B.eeJ,B.eeG,B.dr6,B.dr9,B.dr5,B.i9_,B.i90,B.i98,B.i93,B.i91,B.i9b,B.i9a,B.i9e,B.i99,B.i9f,B.iiy,B.iix,B.iiw,B.iCQ,B.iCR,B.iCH,B.iCM,B.iCN,B.iD4,B.iCW,B.iCV,B.iCS,B.iCT,B.iCU,B.iVl,B.iVm,B.iVn,B.iVo,B.iVr])
w(A.au,[B.bsf,B.b5T])
v(B.caj,A.a_T)
w(A.u2,[B.aOr,B.aOt,B.aP5,B.aOY,B.aOT,B.aJM,B.aQT,B.aX7,B.aX8,B.aYj,B.aYZ,B.b_E])
w(A.uN,[B.b2Y,B.bTz,B.cbY,B.c94,B.c2X,B.bOQ,B.bYu,B.c8F,B.c8G,B.cao,B.bdg,B.beL])
w(A.BP,[B.blJ,B.bmr,B.bLI,B.bAq])})()
A.px(b.typeUniverse,JSON.parse('{"a0y":{"T":[],"q":[],"w":[]},"bW6":{"ac":["a0y"]},"aOr":{"T":[],"q":[],"w":[]},"aOt":{"T":[],"q":[],"w":[]},"aP5":{"T":[],"q":[],"w":[]},"aOY":{"T":[],"q":[],"w":[]},"aOT":{"T":[],"q":[],"w":[]},"bsf":{"au":[],"q":[],"w":[]},"caj":{"cK":[]},"b2Y":{"ac":["aOr"]},"bTz":{"ac":["aOt"]},"cbY":{"ac":["aP5"]},"c94":{"ac":["aOY"]},"c2X":{"ac":["aOT"]},"aJM":{"T":[],"q":[],"w":[]},"alp":{"T":[],"q":[],"w":[]},"bOQ":{"ac":["aJM"]},"bOP":{"ac":["alp"]},"blJ":{"T":[],"q":[],"w":[]},"bmr":{"T":[],"q":[],"w":[]},"aMH":{"T":[],"q":[],"w":[]},"aWQ":{"T":[],"q":[],"w":[]},"b5T":{"au":[],"q":[],"w":[]},"bTA":{"ac":["aMH"]},"c83":{"ac":["aWQ"]},"aQT":{"T":[],"q":[],"w":[]},"amA":{"T":[],"q":[],"w":[]},"bYu":{"ac":["aQT"]},"bYv":{"ac":["amA"]},"bLI":{"T":[],"q":[],"w":[]},"bAq":{"T":[],"q":[],"w":[]},"aX7":{"T":[],"q":[],"w":[]},"c8F":{"ac":["aX7"]},"aX8":{"T":[],"q":[],"w":[]},"aYj":{"T":[],"q":[],"w":[]},"c8G":{"ac":["aX8"]},"cao":{"ac":["aYj"]},"aYZ":{"T":[],"q":[],"w":[]},"bdg":{"ac":["aYZ"]},"b_E":{"T":[],"q":[],"w":[]},"beL":{"ac":["b_E"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("B"),r:w("aT<f>"),c:w("aT<r>"),_:w("M<~>(f,J<f,@>,Q)"),j:w("M<~>(f,f?,J<f,@>)"),o:w("M<~>(f,r?,Q?)"),u:w("M<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bX>"),t:w("P<J<f,@>>"),v:w("P<mT>"),T:w("P<+(B,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cK?>"),w:w("d2<aur>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pr"),C:w("bJX"),O:w("cx<f>"),B:w("iX<Q>"),V:w("N<bX>"),l:w("q"),q:w("yz"),y:w("Q"),z:w("@"),S:w("r"),X:w("at?"),g:w("yp?"),D:w("i2?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bHe=new B.aJM(null)
D.bL3=new B.blJ(null)
D.bTr=new B.bmr(null)
D.dig=new B.aOr(null)
D.dii=new B.aOt(null)
D.diZ=new B.aP5(null)
D.diR=new B.aOY(null)
D.diM=new B.aOT(null)
D.hTB=w([D.dig,D.dii,D.diZ,D.diR,D.diM],x.p)
D.kxF=new A.mH(null,D.hTB,null,null)
D.dcU=new I.Gm(D.kxF,null)
D.cUk=new A.cw(1,C.ao,D.dcU,null)
D.h4j=w([M.CM,D.cUk],x.p)
D.c2G=new A.fR(C.A,C.i,C.l,C.o,null,C.n,null,0,D.h4j,null)
D.cwS=new B.aMH(null)
D.Q0=new B.aMI(0,"paid")
D.cwV=new B.aMI(1,"doesNotAmortize")
D.cwW=new B.aMI(2,"horizonExceeded")
D.cAb=new A.aT(null,C.a4J,C.U,null,x.c)
D.kZa=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.cAw=new A.aT(null,D.kZa,C.U,null,x.r)
D.az_=new A.bo(0,10,0,10)
D.dde=new K.dM("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.ec9=new B.aQT(null)
D.eco=new A.av(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ecJ=new A.av(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeb=new A.av(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeu=new A.av(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egp=new A.av(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiz=new A.av(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ej_=new A.av(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ek5=new A.av(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekY=new A.av(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elE=new A.av(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jNZ=new A.p(C.nV,"Contas e d\xedvidas")
D.jr2=new A.p(C.dl,"Impostos e patrim\xf3nio")
D.joB=new A.p(C.oS,"Procurar")
D.jiX=new A.p(C.hT,"Prefer\xeancias")
D.hg1=w([S.anW,D.jNZ,D.jr2,D.joB,D.jiX],A.aB("P<+(ah,f)>"))
D.lis=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cyT=new A.aT("weekly",D.lis,C.U,null,x.r)
D.cyJ=new A.aT("monthly",C.a4w,C.U,null,x.r)
D.czh=new A.aT("yearly",C.byT,C.U,null,x.r)
D.hVM=w([D.cyT,D.cyJ,D.czh],x.I)
D.iTX=new B.bAq(null)
D.j4E=new A.D(C.bL,C.fS,null)
D.l6a=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j6c=new A.D(C.m4,D.l6a,null)
D.kch=new B.aWQ(null)
D.koc=new B.aX7(null)
D.kod=new B.aX8(null)
D.lfu=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ku1=new A.d6(D.lfu,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lq9=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kug=new A.d6(D.lq9,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lgp=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kuT=new A.d6(D.lgp,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l4P=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.kv3=new A.d6(D.l4P,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l7L=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.kvc=new A.d6(D.l7L,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lfV=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kvt=new A.d6(D.lfV,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.li3=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kvw=new A.d6(D.li3,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kPQ=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.kvy=new A.d6(D.kPQ,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kVW=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.kvH=new A.d6(D.kVW,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kvX=new B.aYj(null)
D.kAL=new B.aYZ(null)
D.kLF=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kN2=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kN8=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kNG=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kPl=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kQq=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kR5=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kSF=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kSI=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kTj=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kUh=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kUL=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kVz=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kVK=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kWw=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kXf=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kXo=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kXT=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kYG=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kZn=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.l0U=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.l1d=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l35=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.lcZ=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.ldJ=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.ldW=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.lfM=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.lgK=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.lk8=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lle=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lmQ=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.lmR=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.ln5=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.loP=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.loQ=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.loX=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lpe=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lph=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lpw=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lqT=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lrj=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lrS=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lsL=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.ltJ=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lux=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.lw8=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lxW=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lyQ=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.lzB=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.lzH=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lEj=new A.cx("allocation-date",x.O)
D.lEl=new A.cx("allocation-value",x.O)
D.lEo=new A.cx("income-amount",x.O)
D.lEq=new A.cx("income-date",x.O)
D.lEp=new A.cx("income-name",x.O)
D.lEr=new A.cx("allocation-name",x.O)
D.lEt=new A.cx("income-received",x.O)
D.lED=new A.cx("allocation-target",x.O)
D.lF3=new B.bLI(null)
D.lFo=new B.b_E(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"m4g","kj7",()=>A.aL("dd/MM/yyyy",null))
w($,"maX","kjJ",()=>C.a2.$1$1(new B.jfI(),x.P))
w($,"maY","l54",()=>A.dn(new B.jfK(),x._))
w($,"mbC","kjO",()=>C.a2.$1$1(new B.jiZ(),x.P))
w($,"mgh","kkr",()=>C.a2.dL(0,new B.jNV(),x.P,x.N))
w($,"mgj","l69",()=>A.dn(new B.jNZ(),x._))
w($,"mik","kkK",()=>C.a2.$1$1(new B.jTr(),x.P))
w($,"mku","klf",()=>C.a2.$1$1(new B.k3X(),x.P))
w($,"mkv","l6Q",()=>A.dn(new B.k3Z(),x.o))
w($,"mkw","kBe",()=>$.FG())
w($,"mll","klk",()=>C.a2.$1$1(new B.kdh(),x.E))
w($,"mlm","l75",()=>A.dn(new B.kdj(),x.j))
w($,"mmN","l7s",()=>A.dn(new B.kgo(),x.u))})()};
(a=>{a["fVQ0eo9oPM53qukaqJqR3Xj3DFE="]=a.current})($__dart_deferred_initializers__);