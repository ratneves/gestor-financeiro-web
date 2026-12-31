((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,G,I,L,E,M,N,O,B={
lGC(d){var w=A.T(d),v=w.j("cB<1,J<f,@>>"),u=A.E(new A.cB(new A.M(d,new B.jOL(),w.j("M<1>")),new B.jOM(),v),v.j("F.E"))
C.b.a3(u,new B.jON(new B.jOO()))
return u},
jOL:function jOL(){},
jOM:function jOM(){},
jOO:function jOO(){},
jON:function jON(d){this.a=d},
ciz(d,e,f){var w,v,u,t,s,r=null,q=C.c.C(d),p=A.V(q,",",".")
q=A.al("^-?\\d+(?:\\.\\d{1,2})?$",!0,!1,!1,!1)
if(!q.b.test(p))return r
w=C.c.aS(p,"-")
v=C.c.ct(p,"-","").split(".")
u=A.cC(v[0],r)
if(u==null||u>1e4)return r
q=A.b1(v.length===2?C.c.Ik(v[1],2,"0"):"0",r,r)
t=w?-1:1
s=(u*100+q)*t
return s<f||s>e?r:s},
kNh(d,e,f){var w,v,u,t,s,r,q,p=!0
if(e>=0)if(e<=1e11)if(f>0)if(f<=2e11)if(d>=0)p=d>1e4
if(p)throw A.K(A.cN("D\xedvida, taxa ou presta\xe7\xe3o fora dos limites da simula\xe7\xe3o.",null))
w=e
v=0
u=0
t=1
for(;;){if(!(t<=1200&&w>0))break
p=A.ig(w).bg(0,A.ig(d)).aO(0,A.ig(6e4))
s=A.ig(12e4)
if(s.c===0)A.W(C.mH)
r=p.za(s).Z(0)
if(f<=r)return new B.a9Y(D.cwb,t-1,v,u,0,w)
v+=r
q=Math.min(f,w+r)
w+=r-q
u+=q
if(w===0)return new B.a9Y(D.PP,t,v,u,q,0);++t}p=w===0
s=p?D.PP:D.cwc
return new B.a9Y(s,p?0:1200,v,u,0,w)},
lJu(d,e,f,g,h,i){var w,v,u,t,s,r,q,p
if(C.b.aH(A.a([f,g,h],x.Y),new B.jXv())||i<1||i>80||d<-9900||d>1e4||e<-2000||e>5000)throw A.K(A.cN("Valores fora dos limites da proje\xe7\xe3o.",null))
w=Math.pow(1+d/1e4,0.08333333333333333)
v=f/100
for(u=i*12,t=g/100,s=0;s<u;++s)v=v*w+t
r=Math.pow(1+e/1e4,i)
q=v/r
p=h/100*r
if(!C.b.ej(A.a([v,q,p,r],x.n),new B.jXw())||v>1e15||q>1e15||p>1e15)throw A.K(A.cN("Cen\xe1rio demasiado extremo para apresentar uma proje\xe7\xe3o fi\xe1vel.",null))
return new B.dNk(v,q,(f+g*i*12)/100,p)},
aMp:function aMp(d,e){this.a=d
this.b=e},
a9Y:function a9Y(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dNk:function dNk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
jXv:function jXv(){},
jXw:function jXw(){},
l7U(d){return new B.a0p(d,null)},
a0p:function a0p(d,e){this.c=d
this.a=e},
bVI:function bVI(){this.c=this.a=null},
fCf:function fCf(d){this.a=d},
brT:function brT(d,e){this.c=d
this.a=e},
c9N:function c9N(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ifa:function ifa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aO8:function aO8(d){this.a=d},
b2F:function b2F(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
fa5:function fa5(d,e){this.a=d
this.b=e},
fa7:function fa7(d){this.a=d},
fa6:function fa6(d,e){this.a=d
this.b=e},
fa8:function fa8(d,e){this.a=d
this.b=e},
aOa:function aOa(d){this.a=d},
bTb:function bTb(){this.d=$
this.c=this.a=null},
fba:function fba(d){this.a=d},
aON:function aON(d){this.a=d},
cbq:function cbq(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
izr:function izr(){},
izs:function izs(d){this.a=d},
izq:function izq(){},
izt:function izt(d){this.a=d},
izp:function izp(){},
aOF:function aOF(d){this.a=d},
c8y:function c8y(d,e,f){var _=this
_.w=d
_.x=e
_.y=f
_.z=!1
_.d=$
_.c=_.a=null},
i8k:function i8k(d){this.a=d},
i8l:function i8l(d){this.a=d},
i8m:function i8m(d,e,f){this.a=d
this.b=e
this.c=f},
i8n:function i8n(d){this.a=d},
i8p:function i8p(d){this.a=d},
i8q:function i8q(d){this.a=d},
i8o:function i8o(){},
i8r:function i8r(d,e){this.a=d
this.b=e},
i8s:function i8s(d){this.a=d},
i8t:function i8t(d){this.a=d},
aOA:function aOA(d){this.a=d},
c2q:function c2q(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
hL6:function hL6(d){this.a=d},
hL7:function hL7(d,e){this.a=d
this.b=e},
hL8:function hL8(){},
hL5:function hL5(){},
hL4:function hL4(d){this.a=d},
jaG:function jaG(){},
jaI:function jaI(){},
jaH:function jaH(d,e){this.a=d
this.b=e},
aJt:function aJt(d){this.a=d},
bOs:function bOs(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
err:function err(d){this.a=d},
ers:function ers(d){this.a=d},
ern:function ern(d,e,f){this.a=d
this.b=e
this.c=f},
erq:function erq(d){this.a=d},
ero:function ero(d){this.a=d},
erp:function erp(d){this.a=d},
erA:function erA(d,e){this.a=d
this.b=e},
erv:function erv(d){this.a=d},
erw:function erw(d){this.a=d},
erz:function erz(){},
ery:function ery(){},
erx:function erx(d){this.a=d},
ert:function ert(d,e){this.a=d
this.b=e},
eru:function eru(d,e){this.a=d
this.b=e},
al8:function al8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bOr:function bOr(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
erm:function erm(d){this.a=d},
erg:function erg(){},
erh:function erh(){},
eri:function eri(){},
erj:function erj(d){this.a=d},
erk:function erk(d){this.a=d},
erl:function erl(d,e){this.a=d
this.b=e},
jdV:function jdV(){},
blm:function blm(d){this.a=d},
cua:function cua(d){this.a=d},
cud:function cud(){},
cuc:function cuc(){},
cub:function cub(d,e,f){this.a=d
this.b=e
this.c=f},
cuf:function cuf(){},
cue:function cue(){},
cu9:function cu9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm4:function bm4(d){this.a=d},
cyk:function cyk(){},
cyj:function cyj(){},
cyi:function cyi(){},
cyh:function cyh(){},
cgO(d){var w=A.Z0(d)
return w==null||w>1e11?null:w},
b5A:function b5A(d,e,f){this.c=d
this.d=e
this.a=f},
fZp:function fZp(d){this.a=d},
fZo:function fZo(d){this.a=d},
aMo:function aMo(d){this.a=d},
bTc:function bTc(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
fbd:function fbd(){},
fbc:function fbc(d){this.a=d},
fbb:function fbb(){},
aWx:function aWx(d){this.a=d},
c7x:function c7x(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.c=_.a=null},
i1I:function i1I(){},
i1H:function i1H(d){this.a=d},
i1G:function i1G(){},
jIQ:function jIQ(){},
jIU:function jIU(){},
jIT:function jIT(d,e){this.a=d
this.b=e},
aQA:function aQA(d){this.a=d},
bY5:function bY5(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
fYe:function fYe(d){this.a=d},
fYf:function fYf(d){this.a=d},
fYa:function fYa(d,e,f){this.a=d
this.b=e
this.c=f},
fYd:function fYd(d){this.a=d},
fYb:function fYb(d){this.a=d},
fYc:function fYc(d){this.a=d},
fYv:function fYv(d,e,f){this.a=d
this.b=e
this.c=f},
fYm:function fYm(d,e){this.a=d
this.b=e},
fYn:function fYn(d){this.a=d},
fYo:function fYo(d,e){this.a=d
this.b=e},
fYl:function fYl(d,e){this.a=d
this.b=e},
fYp:function fYp(d){this.a=d},
fYk:function fYk(d){this.a=d},
fYq:function fYq(d,e){this.a=d
this.b=e},
fYj:function fYj(d,e){this.a=d
this.b=e},
fYt:function fYt(){},
fYs:function fYs(){},
fYr:function fYr(d){this.a=d},
fYu:function fYu(){},
fYg:function fYg(d){this.a=d},
fYh:function fYh(d,e){this.a=d
this.b=e},
fYi:function fYi(d,e){this.a=d
this.b=e},
amj:function amj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bY6:function bY6(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.c=_.a=null},
fYE:function fYE(d){this.a=d},
fYx:function fYx(){},
fYy:function fYy(d){this.a=d},
fYz:function fYz(){},
fYA:function fYA(d){this.a=d},
fYw:function fYw(d,e){this.a=d
this.b=e},
fYB:function fYB(d){this.a=d},
fYC:function fYC(d){this.a=d},
fYD:function fYD(d,e){this.a=d
this.b=e},
bLk:function bLk(d){this.a=d},
ecK:function ecK(){},
ecJ:function ecJ(d){this.a=d},
ecH:function ecH(d){this.a=d},
ecI:function ecI(){},
jOi:function jOi(){},
bA3:function bA3(d){this.a=d},
dqb:function dqb(d){this.a=d},
dqe:function dqe(){},
dqd:function dqd(d){this.a=d},
dqa:function dqa(d){this.a=d},
dqc:function dqc(){},
jZs:function jZs(){},
jZu:function jZu(){},
jZt:function jZt(d,e){this.a=d
this.b=e},
aWP:function aWP(d){this.a=d},
c88:function c88(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
i6f:function i6f(d){this.a=d},
i6g:function i6g(d){this.a=d},
i6o:function i6o(){},
i6n:function i6n(d){this.a=d},
i6j:function i6j(d){this.a=d},
i6m:function i6m(d,e){this.a=d
this.b=e},
i6k:function i6k(d,e,f){this.a=d
this.b=e
this.c=f},
i6h:function i6h(d){this.a=d},
i6l:function i6l(d){this.a=d},
i6i:function i6i(d,e){this.a=d
this.b=e},
aWQ:function aWQ(d){this.a=d},
c89:function c89(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.d=$
_.c=_.a=null},
i6s:function i6s(d){this.a=d},
i6r:function i6r(){},
i6t:function i6t(d){this.a=d},
i6q:function i6q(){},
i6u:function i6u(d,e,f){this.a=d
this.b=e
this.c=f},
i6p:function i6p(d,e){this.a=d
this.b=e},
i6v:function i6v(d){this.a=d},
aY0:function aY0(d){this.a=d},
c9S:function c9S(d){var _=this
_.w=d
_.x=null
_.y="monthly"
_.d=$
_.c=_.a=null},
ifP:function ifP(d){this.a=d},
ifQ:function ifQ(d){this.a=d},
ifU:function ifU(d){this.a=d},
ifR:function ifR(d){this.a=d},
ifO:function ifO(d,e){this.a=d
this.b=e},
ifS:function ifS(d){this.a=d},
ifN:function ifN(){},
ifT:function ifT(d){this.a=d},
ifM:function ifM(d,e){this.a=d
this.b=e},
k7I:function k7I(){},
k7K:function k7K(){},
k7J:function k7J(d,e){this.a=d
this.b=e},
aYG:function aYG(d){this.a=d},
bcW:function bcW(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
iA5:function iA5(d){this.a=d},
iA6:function iA6(d){this.a=d},
iA4:function iA4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iA3:function iA3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
izY:function izY(){},
izZ:function izZ(d,e){this.a=d
this.b=e},
izX:function izX(d,e){this.a=d
this.b=e},
iA_:function iA_(){},
iA0:function iA0(){},
iA1:function iA1(d){this.a=d},
iA2:function iA2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
iAh:function iAh(d,e){this.a=d
this.b=e},
iAk:function iAk(){},
iAj:function iAj(d){this.a=d},
iAb:function iAb(d){this.a=d},
iAi:function iAi(d,e,f){this.a=d
this.b=e
this.c=f},
iAc:function iAc(){},
iAd:function iAd(){},
iAe:function iAe(d){this.a=d},
iAf:function iAf(d){this.a=d},
iAa:function iAa(d,e){this.a=d
this.b=e},
iAg:function iAg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iA7:function iA7(d,e){this.a=d
this.b=e},
iA8:function iA8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iA9:function iA9(d,e,f){this.a=d
this.b=e
this.c=f},
kaO:function kaO(){},
kaN:function kaN(d){this.a=d},
b_l:function b_l(d){this.a=d},
beq:function beq(d){var _=this
_.w=d
_.x=!1
_.y=null
_.d=$
_.c=_.a=null},
iSB:function iSB(d){this.a=d},
iSC:function iSC(d){this.a=d},
iSD:function iSD(d){this.a=d},
iSE:function iSE(d){this.a=d},
iSH:function iSH(){},
iSG:function iSG(){},
iSF:function iSF(){},
iSI:function iSI(d,e){this.a=d
this.b=e},
lz8(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="monthly_first_business_day"
if(d<0||a2<1||!C.b.u(A.a([1,5,10],x.Y),a4))throw A.K(A.cN("Simula\xe7\xe3o inv\xe1lida.",null))
if(!C.b.u(A.a(["weekly","monthly","yearly",f],x.s),a0))throw A.K(A.cN("Frequ\xeancia n\xe3o suportada.",null))
w=A.fn(A.v(a1),A.z(a1),A.S(a1),0,0,0,0,0)
v=A.jZp(A.fn(A.v(a1),A.z(a1),A.S(a1),0,0,0,0,0),a4*12)
u=a3==null?a1:a3
t=A.fn(A.v(u),A.z(u),A.S(u),0,0,0,0,0)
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
if(p){h=A.fn(A.v(e),A.z(e),A.S(e),0,0,0,0,0)
g=h.a
if(i<=g)h=i===g&&t.b>h.b
else h=!0}else h=!1
if(h)break
if(i>=q)i=i===q&&t.b<m
else i=!0
if(!i)k+=d
if(r)t=A.fn(A.v(t),A.z(t),A.S(t)+l,0,0,0,0,0)
else if(s){t=A.fn(A.v(t),A.z(t)+a2,1,0,0,0,0,0)
if(A.e4(t)===6)t=t.aN(1728e8)
if(A.e4(t)===7)t=t.aN(864e8)}else t=A.jZp(t,a2*(u?12:1))}return k}},D,P,Q,R,H,S,F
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
B.aMp.prototype={
a8(){return"DebtPayoffStatus."+this.b}}
B.a9Y.prototype={
gbs(d){return this.a}}
B.dNk.prototype={}
B.a0p.prototype={
N(){return new B.bVI()}}
B.bVI.prototype={
ap(){this.az()
I.HQ()},
D(d){var w,v,u=null,t=C.h.ah(this.a.c,0,4),s=x.p,r=A.a([L.u7,A.ar(u,!1,u,u,u,u,u,u,u,u,C.bW,u,u,u,u,new B.fCf(d),u,u,u,u,u,"Procurar ferramentas",u)],s)
s=A.a([],s)
for(w=0;w<5;++w){v=D.heV[w]
s.push(new A.d2(v.b,u,A.aJ(v.a,u,u,u),u))}return new I.Gf(new A.kX(5,t,A.aD(A.aG(r,u,u,A.lC(u,!0,u,s),u,u,u,u,u,D.ly8),u,D.c1X,u,u),u),u)}}
B.brT.prototype={
D(d){var w=null,v=A.u(d),u=A.u(d).ax,t=u.to
if(t==null){t=u.T
u=t==null?u.k3:t}else u=t
return new A.aR(1/0,56,A.ky(w,w,w,new B.c9N(this.c,v.ax.b,u,w),C.bC),w)}}
B.c9N.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(j.length<2)return
w=C.b.aV(j,C.jm)
v=C.b.aV(j,C.fw)-w
u=new B.ifa(k,e,w,v===0?1:v)
t=e.b
s=t-1
r=e.a
q=$.bU()
p=A.cl()
o=k.d
p.r=o.gR(o)
d.lx(new A.ad(0,s),new A.ad(r,s),p)
p=A.a([],x.v)
n=new A.fo(q.r,C.bZ,null,null,p)
n.bV(new A.mk(u.$1(0).a,u.$1(0).b))
for(m=1;m<j.length;++m){s=new A.h8(u.$1(m).a,u.$1(m).b)
p.push(s)
q=n.f
if(q!=null)s.jT(q)
s=n.e
if(s!=null)s.a.delete()
n.e=null}l=A.UC(n)
l.bV(new A.h8(r,t))
l.bV(new A.h8(0,t))
l.bV(new A.BI())
$.bU()
t=A.cl()
s=k.c
t.r=s.bd(0.12).gR(0)
d.kI(l,t)
t=A.cl()
t.r=s.gR(s)
t.b=C.db
t.c=2
d.kI(n,t)
j=u.$1(j.length-1)
t=A.cl()
t.r=s.gR(s)
d.jF(j,4,t)},
jh(d){return d.b!==this.b}}
B.aO8.prototype={
N(){return new B.b2F(A.a([],x.t))}}
B.b2F.prototype={
abj(d){return this.cTy(d)},
cTy(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$abj=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=r.gv()
q=E.fe(n)
if(q==null){w=1
break}w=7
return A.e(n.n(0,$.eg(),x.C).uR(d),$async$abj)
case 7:p=f
o=p.geJ()
if(r.c==null){w=1
break}if(o==null||o.b!==q||E.fe(n)!==q){n=A.ab("Movimento indispon\xedvel nesta carteira.")
throw A.K(n)}m=r.c
m.toString
w=8
return A.e(A.ao(m).a0("/transactions/new",o,x.X),$async$abj)
case 8:m=$.hq().$1("finlab10_top_expenses")
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(m)
t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c
if(n!=null)n.af(x.q).f.aD(D.kty)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$abj,v)},
ap(){this.az()
this.arr()},
arr(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$arr=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.gv()
l=E.fe(m)
if(l==null){w=1
break}q=m.n(0,$.ag(),x.A)
t=4
m=q.H("finlab_vaults").aZ(0).O("wallet_id",l)
w=7
return A.e(A.b5(m.al(m.ak("deleted_at","is.null")),m.$ti.c),$async$arr)
case 7:p=e
if(r.c!=null)r.k(new B.fa5(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.am(k)
I.aoK("day10",o,null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$arr,v)},
acT(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$acT=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.w.length===0){t.c.af(x.q).f.aD(D.ktJ)
w=1
break}s=t.c
s.toString
w=3
return A.e(A.aV(null,null,!0,null,new B.fa7(t),s,null,!0,!0,x.P),$async$acT)
case 3:r=e
if(r==null){w=1
break}s=t.gv()
q=x.N
w=4
return A.e(s.n(0,$.ag(),x.A).H("finlab_rules").aT(0,A.R(["wallet_id",E.fe(s),"name","Arredondar compras","kind","round_up","params",A.R(["vault_id",J.o(r,"id")],q,x.z)],q,x.X)),$async$acT)
case 4:s=t.c
if(s!=null)s.af(x.q).f.aD(D.kum)
case 1:return A.k(u,v)}})
return A.l($async$acT,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="\u2022\u2022\u2022\u2022",k="expected_income",j=this.gv(),i=$.hq(),h=x.b,g=A.a0(j.p(i.$1("finlab10_free_money"),h)),f=A.a0(j.p(i.$1("finlab10_balance_history"),h)),e=A.a0(j.p(i.$1("finlab10_top_expenses"),h))
h=A.a([],x.n)
j=E.bO(f==null?m:J.o(f,"points"))
i=j.length
w=0
for(;w<j.length;j.length===i||(0,A.t)(j),++w){v=J.o(j[w],"balance")
if(!(typeof v=="number")){v=A.ae(A.d(v==null?"":v))
if(v==null)v=0}h.push(v)}if(g==null)j=C.c6
else{j=J.x(g)
i=j.h(g,"liquid")
v=$.bx()
i=v.a?l:$.aC().m(E.a7(i))
u=x.p
i=A.a([new F.oC("Dispon\xedvel",i,m,m,m)],u)
if(j.M(g,k)){t=j.h(g,k)
i.push(new F.oC("Entradas esperadas",v.a?l:$.aC().m(E.a7(t)),m,m,m))}t=j.h(g,"committed")
i.push(new F.oC("J\xe1 comprometido",v.a?l:$.aC().m(E.a7(t)),m,m,m))
t=j.h(g,"free")
t=v.a?l:$.aC().m(E.a7(t))
i.push(new F.oC("Livre",t,m,E.a7(j.h(g,"free"))<0?C.aK:C.ag,m))
i=A.bd(C.T,i,C.X,C.O,12,16)
t=j.h(g,"per_day")
v=v.a?l:$.dE().m(E.a7(t))
u=A.G(A.a([i,new K.dM("D\xe1 "+v+" por dia nos "+A.d(j.h(g,"days_left"))+" dias que faltam.",E.a7(j.h(g,"per_day"))<10,m,m),C.Q,C.byq,new B.brT(h,m)],u),C.t,m,C.i,C.l,0,C.n)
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
o=A.aU(A.d(p==null?"":p))
p=o==null?"":$.kdx().m(o)
n=r.h(s,"category")
p=A.b(p+" \xb7 "+A.d(n==null?"Sem categoria":n),m,m,m,m,m,m,m,m,m)
r=r.h(s,"amount")
if($.bx().a)r=l
else{n=$.dE()
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}r=n.m(r)}h.push(A.aa(!1,C.H,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,new B.fa8(this,s),!1,m,m,m,m,m,p,m,q,m,A.b(r,m,m,m,m,m,m,m,m,m),m))}if(E.bO(v?m:J.o(e,"list")).length===0)h.push(C.bB2)
h=A.G(h,C.o,m,C.i,C.l,0,C.n)
return H.hK(A.a([new E.bp("Dinheiro livre at\xe9 ao fim do m\xeas","Saldo dispon\xedvel mais entradas recorrentes esperadas, menos pagamentos previstos at\xe9 ao fim do m\xeas. S\xe3o estimativas; n\xe3o s\xe3o saldos banc\xe1rios confirmados.",j,m,m),D.lDN,D.iSP,new E.bp("As dez maiores despesas do m\xeas","Os movimentos que mais pesaram. Toque numa linha para abrir os movimentos e classificar melhor.",h,m,m),new E.bp("Arredondar para cima","Cada despesa nova arredonda ao euro seguinte e a diferen\xe7a vai para um cofre. Os c\xeantimos juntam-se sem se dar por isso.",A.cv(!1,C.M,m,C.jU,m,m,D.l1E,m,m,m,$.rm().a?m:this.gd1O(),m,m),m,m),D.kmT,D.kmU,D.kuC],i))}}
B.aOa.prototype={
N(){return new B.bTb()}}
B.bTb.prototype={
D(d){return H.hK(A.a([D.lDs,new E.bp("Categorias a gastar depressa","Antes de metade do m\xeas, categorias que j\xe1 gastaram mais de metade do or\xe7amento mensal definido.",new A.cs(new B.fba(A.a0(this.gv().p($.hq().$1("finlab10_category_pace"),x.b))),null),null,null),D.bKq,D.cw8,D.bSI],x.p))}}
B.aON.prototype={
N(){var w=$.a2()
return new B.cbq(new A.Z(new A.aj("18000",C.G,C.F),w),new A.Z(new A.aj("26",C.G,C.F),w))}}
B.cbq.prototype={
F(){var w,v,u
for(w=[this.w,this.x],v=0;v<2;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}this.ai()},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.v(new A.B(Date.now(),0,!1)),i=A.a([new A.p(A.L(j,4,1,0,0,0,0),"Come\xe7a a entrega do IRS"),new A.p(A.L(j,6,30,0,0,0,0),"Fim da entrega do IRS"),new A.p(A.L(j,7,31,0,0,0,0),"Limite do pagamento do imposto em d\xedvida"),new A.p(A.L(j,2,15,0,0,0,0),"Confirmar faturas no e-Fatura (despesas do ano anterior)"),new A.p(A.L(j,3,15,0,0,0,0),"Confirmar despesas gerais familiares e dedu\xe7\xe3o de sa\xfade")],x.T)
C.b.a3(i,new B.izr())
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
if(n){n=A.u(d).ax
m=n.ry
if(m==null){m=n.T
n=m==null?n.k3:m}else n=m}else n=k
r.push(A.aa(!1,C.H,!0,k,!0,k,k,k,!0,k,k,A.aJ(C.uc,n,k,k),k,k,k,k,k,k,!1,k,k,k,k,k,k,k,A.b(p.b,k,k,k,k,k,k,k,k,k),k,A.b($.kdx().m(o),k,k,k,k,k,k,k,k,k),k))}r.push(D.dcm)
r=A.G(r,C.o,k,C.i,C.l,0,C.n)
if(G.bT(u)<=35&&v>0){o=C.e.a_(G.bT(u))
n=$.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(E.a7(v*0.5*0.2))
n="Com "+o+" anos pode ter direito, por cerca de "+A.d(t)+" anos. Com uma taxa m\xe9dia de 20 %, a isen\xe7\xe3o de 50 % do rendimento poupava at\xe9 "+n+" por ano."
o=n}else o="Acima dos 35 anos o regime normalmente j\xe1 n\xe3o se aplica."
return H.hK(A.a([D.kzq,new E.bp("Calend\xe1rio do IRS","As datas habituais. Confirme sempre no Portal das Finan\xe7as, porque podem mudar de ano para ano.",r,k,k),new E.bp("IRS Jovem: vale a pena?","Estimativa simples: o regime IRS Jovem isenta uma parte do rendimento nos primeiros anos de trabalho. Os limites mudam todos os anos; confirme as regras em vigor.",A.bd(C.T,A.a([new G.cL("Rendimento anual",w,"\u20ac",new B.izs(l),140,k),new G.cL("Idade",u,k,new B.izt(l),90,k),new K.dM(o,!1,k,k)],s),C.X,C.O,8,12),k,k),D.ebe,D.bGD,Q.boW,D.kb0],s))}}
B.aOF.prototype={
N(){var w=x.t
return new B.c8y(new A.Z(C.N,$.a2()),A.a([],w),A.a([],w))}}
B.c8y.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
a7W(d){return this.cBP(d)},
cBP(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a7W=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gv()
j=E.fe(k)
i=C.c.C(d)
if(j==null||J.aK(i)<2){r.k(new B.i8k(r))
w=1
break}r.k(new B.i8l(r))
q=k.n(0,$.ag(),x.A)
t=4
k=A.al("[%,()]",!0,!1,!1,!1)
p=A.V(i,k," ")
w=7
return A.e(q.H("transaction_details").ar(0,"id, transaction_date, payee, description, amount, type, account_name").O("wallet_id",j).aiJ("payee.ilike.%"+A.d(p)+"%,description.ilike.%"+A.d(p)+"%,category_name.ilike.%"+A.d(p)+"%").bI(0,"transaction_date",!1).cN(12),$async$a7W)
case 7:o=f
k=q.H("accounts").ar(0,"id, name, type").O("wallet_id",j)
k=A.b5(k.al(k.ak("deleted_at","is.null")),k.$ti.c)
w=8
return A.e(A.b5(k.al(k.ak("name","ilike."+("%"+A.d(p)+"%"))),k.$ti.c).cN(6),$async$a7W)
case 8:n=f
if(r.c!=null)r.k(new B.i8m(r,o,n))
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.am(h)
I.aoK("search10",m,null)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.k(new B.i8n(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a7W,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.w,h=C.c.C(i.a.a).toLowerCase(),g=h.length
if(g<2)w=A.a([],x.R)
else{v=x.V
v=A.lW(new A.M(P.Ek,new B.i8p(h),v),10,v.j("F.E"))
w=A.E(v,A.Y(v).j("F.E"))}v=x.p
i=A.a([A.aE(j,C.p,!1,j,!0,C.v,j,A.aF(),i,j,j,j,j,j,2,A.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Movimentos, contas e ferramentas",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,C.bW,j,j,j,j,j,j,k.z?D.j3u:j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,new B.i8q(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),C.bi],v)
if(w.length!==0){u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.t)(w),++s){r=w[s]
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.aHO,j,j,j,j,j,new B.i8r(d,r),!1,j,j,j,j,j,j,j,A.b(r.a,j,j,j,j,j,j,j,j,j),j,C.aZ,j))}i.push(new E.bp("Ferramentas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.y.length!==0){u=A.a([],v)
for(t=k.y,q=t.length,s=0;s<t.length;t.length===q||(0,A.t)(t),++s){p=t[s]
o=J.x(p)
n=A.b(A.d(o.h(p,"name")),j,j,j,j,j,j,j,j,j)
u.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,C.JD,j,j,j,j,j,new B.i8s(d),!1,j,j,j,j,j,A.b(A.d(o.h(p,"type")),j,j,j,j,j,j,j,j,j),j,n,j,j,j))}i.push(new E.bp("Contas",j,A.G(u,C.o,j,C.i,C.l,0,C.n),j,j))}if(k.x.length!==0){v=A.a([],v)
for(u=k.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.t)(u),++s){r=u[s]
q=J.x(r)
o=q.h(r,"payee")
if(o==null)o=q.h(r,"description")
o=A.b(A.d(o==null?"":o),j,1,C.a0,j,j,j,j,j,j)
n=q.h(r,"transaction_date")
m=A.aU(A.d(n==null?"":n))
n=m==null?"":$.kdx().m(m)
l=q.h(r,"account_name")
n=A.b(n+" \xb7 "+A.d(l==null?"":l),j,j,j,j,j,j,j,j,j)
q=q.h(r,"amount")
if($.bx().a)q="\u2022\u2022\u2022\u2022"
else{l=$.dE()
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=l.m(q)}v.push(A.aa(!1,C.H,!0,j,!0,j,j,j,!0,j,j,j,j,j,j,j,j,new B.i8t(d),!1,j,j,j,j,j,n,j,o,j,A.b(q,j,j,j,j,j,j,j,j,j),j))}i.push(new E.bp("Movimentos",j,A.G(v,C.o,j,C.i,C.l,0,C.n),j,j))}if(g>=2&&w.length===0&&k.y.length===0&&k.x.length===0&&!k.z)i.push(C.ar6)
return H.hK(i)}}
B.aOA.prototype={
N(){return new B.c2q(new A.Z(C.N,$.a2()))}}
B.c2q.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(d){var w,v=this,u=null,t=A.a0(v.gv().p($.Dv(),x.b))
if(!v.x&&t!=null){w=J.o(t,"spouse_email")
v.w.san(0,A.d(w==null?"":w))
v.x=!0}w=x.p
return H.hK(A.a([new E.bp("Personalizar o ecr\xe3 inicial","Escolha cart\xf5es, bot\xf5es, grupos e disposi\xe7\xe3o no editor comum ao computador, tablet e telem\xf3vel.",A.cv(!1,C.M,u,C.acP,u,u,C.bzc,u,u,u,new B.hL6(d),u,u),u,u),new E.bp("Resumo mensal para o c\xf4njuge","Se indicar um email, o resumo mensal em PDF tamb\xe9m \xe9 enviado para l\xe1 (precisa de ter o envio mensal ligado).",A.a6(A.a([A.af(A.aE(u,C.p,!1,u,!0,C.v,u,A.aF(),v.w,u,u,u,u,u,2,C.ae1,C.D,!0,u,!0,u,!1,u,C.K,u,u,u,u,u,C.k_,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.B,u,C.E,u,u,u,u),1),A.ar(u,!1,u,u,u,u,u,u,u,u,C.hW,u,u,u,u,new B.hL7(v,d),u,u,u,u,u,"Guardar",u)],w),C.o,C.i,C.l,0,u),u,u),new E.bp("Modo visitante","Esconde todos os valores em euros (ficam \u2022\u2022\u2022\u2022). Use o olho no topo para ligar e desligar rapidamente.",new A.iV($.bx(),new B.hL8(),u,u,x.B),u,u)],w))}}
B.aJt.prototype={
N(){return new B.bOs()}}
B.bOs.prototype={
gV4(){var w,v=!1
if(!this.w){w=this.gv()
if(!w.n(0,$.Tw(),x.y)){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rm().a&&!$.Dp().a&&!$.HT().a}}return v},
a4W(d,e,f,g){return this.dfx(d,e,f,g)},
dfx(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a4W=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gV4()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fD(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.err(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.l_7(),x._).$3(d,f,g),$async$a4W)
case 7:p=$.ke8()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.ku8)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.ers(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4W,v)},
UQ(d){return this.ctI(d)},
ctI(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gV4()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fD(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aV(null,null,!0,null,new B.ern(t,d,r),s,null,!0,!0,x.P),$async$UQ)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a4W(r.a,q,p,!1),$async$UQ)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$UQ,v)},
a4V(d,e){return this.d0a(0,e)},
d0a(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a4V=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gV4()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fD(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aV(null,null,!0,null,new B.erq(e),s,null,!0,!0,x.y),$async$a4V)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a4W(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a4V)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a4V,v)},
D(d){var w,v=this.gv()
v.p($.aQ(),x.D)
v.p($.fD(),x.g)
w=v.p($.ke8(),x.b)
return A.o8(new A.D0(A.a([$.rm(),$.bx(),$.Dp(),$.HT()],x.U)),new B.erA(this,w),null)}}
B.al8.prototype={
N(){return new B.bOr(new A.d8(null,x.w))},
gdK(){return this.d}}
B.bOr.prototype={
gaMi(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"asset_class")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaYr(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"target_pct")
w=A.d(w==null?"":w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaMj(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"current_value")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
ganz(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
if(w==null)w=A.aM("yyyy-MM-dd",null).m(u.a.e)
else{w=J.o(w,"valued_on")
w=A.d(w==null?"":w)}v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
F(){var w,v,u,t=this
for(w=[t.gaMi(),t.gaYr(),t.gaMj(),t.ganz()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){return new A.iV($.bx(),new B.erm(this),null,null,x.B)}}
B.blm.prototype={
a5f(d,e,f,g){return this.cTc(0,e,f,g)},
cTc(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a5f=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.aQ()
k=x.D
j=f.n(0,l,k)
i=j==null?null:j.a
j=$.fD()
o=x.g
n=f.n(0,j,o)
r=n==null?null:n.a
if(i==null||r==null){w=1
break}t=4
w=7
return A.e(f.n(0,$.eg(),x.C).uR(g),$async$a5f)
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
return A.e(A.ao(e).a0("/transactions/new",p,x.X),$async$a5f)
case 8:l=$.kec()
if(f.e==null)A.W(A.ab(y.b))
f.gag().a7(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
if(e.e!=null)e.af(x.q).f.aD(D.ksW)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5f,v)},
aj(d,e){var w=null,v=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,new B.cua(e),w,w,w,w,w,"Atualizar comiss\xf5es",w)
return new E.bp("Comiss\xf5es banc\xe1rias","Identifica poss\xedveis comiss\xf5es pelo texto dos movimentos dos \xfaltimos 180 dias. Compara as duas cobran\xe7as mais recentes com a mesma conta, descri\xe7\xe3o e moeda. Descri\xe7\xf5es diferentes n\xe3o s\xe3o unidas por suposi\xe7\xe3o. Confirme no extrato e contrato; uma primeira ocorr\xeancia registada n\xe3o prova comiss\xe3o nova.",A.bm(e.p($.kec(),x.b),new B.cub(this,d,e),new B.cuc(),new B.cud(),!1,!0,!1,x.P,x.l),v,w)}}
B.bm4.prototype={
aj(d,e){return new E.bp("Que cart\xe3o pagar primeiro","Entre taxas conhecidas, a TAN anual mais elevada surge primeiro. A taxa vem do \xfaltimo extrato e deve ser confirmada nas condi\xe7\xf5es atuais. Os pagamentos m\xednimos de todos os cart\xf5es mant\xeam-se devidos.",A.bm(e.p($.hq().$1("finlab_card_priority"),x.b),new B.cyi(),new B.cyj(),new B.cyk(),!1,!0,!1,x.P,x.l),null,null)}}
B.b5A.prototype={
D(d){return A.lS(new B.fZp(this))}}
B.aMo.prototype={
N(){var w=$.a2()
return new B.bTc(new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w))}}
B.bTc.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f],v=0;v<3;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(d){var w,v,u,t=this,s=null,r=t.d,q=B.cgO(r.a.a),p=t.e,o=B.ciz(p.a.a,1e4,0),n=t.f,m=B.cgO(n.a.a),l=q==null,k=!l&&o!=null&&m!=null&&m>0,j=k?B.kNh(o,q,m):s,i=k?B.kNh(o,q,m*2):s,h=new B.fbd()
l=r.a.a.length!==0&&l?"At\xe9 duas casas decimais; m\xe1ximo mil milh\xf5es.":s
w=p.a.a.length!==0&&o==null?"Entre 0 e 100 %, at\xe9 duas casas.":s
if(n.a.a.length!==0)v=m==null||m===0
else v=!1
v=v?"Indique uma presta\xe7\xe3o positiva v\xe1lida.":s
u=x.p
v=A.a([new B.b5A(A.a([new A.bI(["debt-amount","D\xedvida atual (\u20ac)",r,l]),new A.bI(["debt-rate","TAN anual (%)",p,w]),new A.bI(["debt-payment","M\xednimo fixo por m\xeas (\u20ac)",n,v])],x.M),new B.fbc(t),s)],u)
if(j==null||i==null)v.push(D.j52)
else{r=A.a([h.$2("M\xednimo",j),h.$2("Dobro",i)],u)
if(j.a===D.PP&&i.a===D.PP){p=j.c
n=i.c
p=$.bx().a?"\u2022\u2022\u2022\u2022":A.cO(s,"pt_PT","\u20ac").m((p-n)/100)
r.push(new A.D(C.bz,A.b("Ao pagar o dobro: menos "+p+" de juros e menos "+(j.b-i.b)+" meses.",s,s,s,s,s,C.aD,s,s,s),s))}C.b.B(v,r)}v.push(C.q)
v.push(D.lpl)
return new E.bp("Pagar o m\xednimo ou o dobro","Simula\xe7\xe3o em euros, sem alterar contas. Use a TAN do contrato, n\xe3o a TAEG. Assume taxa constante, TAN/12, juros mensais arredondados ao c\xeantimo e presta\xe7\xe3o fixa no fim do m\xeas; exclui comiss\xf5es, seguros, compras novas e c\xe1lculo di\xe1rio do banco.",A.G(v,C.t,s,C.i,C.l,0,C.n),s,s)}}
B.aWx.prototype={
N(){var w=$.a2()
return new B.c7x(new A.Z(new A.aj("0",C.G,C.F),w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(C.N,w),new A.Z(new A.aj("0",C.G,C.F),w))}}
B.c7x.prototype={
F(){var w,v,u,t=this
for(w=[t.d,t.e,t.f,t.r,t.w,t.x],v=0;v<6;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
D(a6){var w,v,u,t,s,r,q=this,p=null,o="\u2022\u2022\u2022\u2022",n="pt_PT",m=q.d,l=B.cgO(m.a.a),k=q.e,j=B.cgO(k.a.a),i=q.x,h=B.cgO(i.a.a),g=A.al("^\\d{1,2}$",!0,!1,!1,!1),f=q.f,e=C.c.C(f.a.a),d=g.b.test(e)?A.cC(C.c.C(f.a.a),p):p,a0=q.r,a1=B.ciz(a0.a.a,1e4,-9900),a2=q.w,a3=B.ciz(a2.a.a,5000,-2000),a4=null,a5=null
if(l!=null&&j!=null&&h!=null&&d!=null&&d>=1&&d<=80&&a1!=null&&a3!=null)try{a4=B.lJu(a1,a3,l,j,h,d)}catch(w){if(A.am(w) instanceof A.rq)a5="Cen\xe1rio demasiado extremo. Reveja valores, taxas e prazo."
else throw w}g=new B.i1I()
e=g.$2(m,l)
v=g.$2(k,j)
if(f.a.a.length!==0)u=d==null||d<1||d>80
else u=!1
u=u?"Entre 1 e 80 anos inteiros.":p
t=a0.a.a.length!==0&&a1==null?"Entre \u221299 e 100 %, at\xe9 duas casas.":p
s=a2.a.a.length!==0&&a3==null?"Entre \u221220 e 50 %, at\xe9 duas casas.":p
r=x.p
i=A.a([new B.b5A(A.a([new A.bI(["retirement-initial","Capital inicial (\u20ac)",m,e]),new A.bI(["retirement-monthly","Poupan\xe7a mensal (\u20ac)",k,v]),new A.bI(["retirement-years","Anos at\xe9 \xe0 reforma",f,u]),new A.bI(["retirement-return","Rentabilidade anual efetiva (%)",a0,t]),new A.bI(["retirement-inflation","Infla\xe7\xe3o anual (%)",a2,s]),new A.bI(["retirement-cost","Despesa mensal de hoje (\u20ac)",i,g.$2(i,h)])],x.M),new B.i1H(q),p),C.bi],r)
if(a5!=null)i.push(A.b(a5,p,p,p,p,p,p,p,p,p))
else if(a4==null)i.push(D.kVZ)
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
i.push(D.kMi)
return new E.bp("Reforma ajustada \xe0 infla\xe7\xe3o","Simula\xe7\xe3o manual em euros: capital inicial mais refor\xe7os no fim de cada m\xeas. Converte rentabilidade anual efetiva em equivalente mensal. Infla\xe7\xe3o acumulada converte o capital futuro em poder de compra de hoje. Taxas s\xe3o hip\xf3teses escolhidas por si, sem garantias de retorno.",A.G(i,C.t,p,C.i,C.l,0,C.n),p,p)}}
B.aQA.prototype={
N(){return new B.bY5()}}
B.bY5.prototype={
gX3(){var w,v=!1
if(!this.x){w=this.gv()
if(!w.n(0,$.Tw(),x.y))if(w.n(0,$.fD(),x.g)!=null){v=w.n(0,$.aQ(),x.D)
v=(v==null?null:v.gdj())===!0&&!$.rm().a&&!$.Dp().a&&!$.HT().a}}return v},
a9j(d,e,f,g){return this.d2D(d,e,f,g)},
d2D(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$a9j=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:m=!0
if(q.gX3()){p=q.gv()
o=p.n(0,$.aQ(),x.D)
if((o==null?null:o.a)===d){m=p.n(0,$.fD(),x.g)
m=(m==null?null:m.a)!=e}}if(m){w=1
break}q.k(new B.fYe(q))
t=4
m=q.gv()
w=7
return A.e(m.n(0,$.l0c(),x._).$3(d,f,g),$async$a9j)
case 7:p=$.keQ()
if(m.e==null)A.W(A.ab(y.b))
m.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=q.c
if(m!=null)m.af(x.q).f.aD(D.kub)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.fYf(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a9j,v)},
X4(d){return this.ctR(d)},
ctR(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$X4=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(!t.gX3()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fD(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=3
return A.e(A.aV(null,null,!0,null,new B.fYa(t,d,r),s,null,!0,!0,x.P),$async$X4)
case 3:p=f
w=p!=null&&t.c!=null?4:5
break
case 4:w=6
return A.e(t.a9j(r.a,q,p,!1),$async$X4)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$X4,v)},
a9i(d,e){return this.d0d(0,e)},
d0d(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$a9i=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!t.gX3()){w=1
break}s=t.gv()
r=s.n(0,$.aQ(),x.D)
r.toString
s=s.n(0,$.fD(),x.g)
q=s==null?null:s.a
s=t.c
s.toString
w=5
return A.e(A.aV(null,null,!0,null,new B.fYd(e),s,null,!0,!0,x.y),$async$a9i)
case 5:w=g===!0&&t.c!=null?3:4
break
case 3:s=J.x(e)
w=6
return A.e(t.a9j(r.a,q,A.R(["p_id",s.h(e,"id"),"p_expected_version",s.h(e,"row_version")],x.N,x.z),!0),$async$a9i)
case 6:case 4:case 1:return A.k(u,v)}})
return A.l($async$a9i,v)},
D(d){var w,v,u=this.gv(),t=u.p($.Fx(),x.k)
u.p($.aQ(),x.D)
u.p($.fD(),x.g)
w=this.w
if(w==null)w=A.L(A.v(t),A.z(t),1,0,0,0,0)
v=A.aM("yyyy-MM-dd",null).m(w)
return A.o8(new A.D0(A.a([$.bx(),$.rm(),$.Dp(),$.HT()],x.U)),new B.fYv(this,v,w),null)}}
B.amj.prototype={
N(){return new B.bY6(new A.d8(null,x.w))},
gdK(){return this.d}}
B.bY6.prototype={
gaSU(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"name")
w=A.d(w==null?"":w)
v=$.a2()
u.e!==$&&A.bJ()
t=u.e=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaSS(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"event_date")
w=A.d(w==null?A.aM("yyyy-MM-dd",null).m(u.a.e):w)
v=$.a2()
u.f!==$&&A.bJ()
t=u.f=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaSR(){var w,v,u=this,t=u.r
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"amount")
w=A.d(w==null?"":w)
v=$.a2()
u.r!==$&&A.bJ()
t=u.r=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaWr(){var w,v,u=this,t=u.w
if(t===$){w=u.a.c
w=w==null?null:J.o(w,"received_on")
w=A.d(w==null?"":w)
v=$.a2()
u.w!==$&&A.bJ()
t=u.w=new A.Z(new A.aj(w,C.G,C.F),v)}return t},
gaST(){var w,v,u=this,t=u.x
if(t===$){w=A.a(["Dividendo","Juros","Cup\xe3o","Outro"],x.s)
v=u.a.c
if(C.b.u(w,v==null?null:J.o(v,"kind"))){w=u.a.c
w.toString
t=A.d(J.o(w,"kind"))}else t="Dividendo"
t=u.x=t}return t},
F(){var w,v,u,t=this
for(w=[t.gaSU(),t.gaSS(),t.gaSR(),t.gaWr()],v=0;v<4;++v){u=w[v]
u.p3$=$.a2()
u.p2$=0}t.ai()},
bKa(d){var w=C.c.C(d),v=A.aU(w)
return v==null||A.aM("yyyy-MM-dd",null).m(v)!==w||A.v(v)<1900||A.v(v)>2200?null:v},
D(d){return new A.iV($.bx(),new B.fYE(this),null,null,x.B)}}
B.bLk.prototype={
aj(d,e){return new E.bp("Verifica\xe7\xe3o de integridade","Compara saldos e extratos na mesma data/moeda e verifica transfer\xeancias, movimentos futuros e poss\xedveis duplicados. Sem refer\xeancias ou execu\xe7\xe3o di\xe1ria confirmada, n\xe3o apresenta selo verde.",A.bm(e.p($.hq().$1("finlab10_integrity"),x.b),new B.ecI(),new B.ecJ(e),new B.ecK(),!1,!0,!1,x.P,x.l),null,null)}}
B.bA3.prototype={
aj(d,e){var w=null,v=e.p($.kf8(),x.b),u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,new B.dqb(e),w,w,w,w,w,"Atualizar contagem",w)
return new E.bp("Dias sem gastos registados","Conta dias conclu\xeddos sem movimentos de despesa conclu\xeddos com d\xe9bito real. Transfer\xeancias, estornos, pendentes, apagados e movimentos que n\xe3o afetam saldo n\xe3o contam. O dia de hoje fica em curso. Baseia-se apenas nos registos da aplica\xe7\xe3o; atualize ap\xf3s importar ou corrigir movimentos.",A.bm(v,new B.dqc(),new B.dqd(e),new B.dqe(),!1,!0,!1,x.P,x.l),u,w)}}
B.aWP.prototype={
N(){return new B.c88()}}
B.c88.prototype={
ad4(d,e){return this.d2G(d,e)},
d2G(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$ad4=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(q.w||m==null||!m.gdj()||$.rm().a||$.Dp().a||$.HT().a){w=1
break}q.k(new B.i6f(q))
t=4
w=7
return A.e(n.n(0,$.l0T(),x.o).$3(m.a,d,e),$async$ad4)
case 7:p=$.kfz()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ksH)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.i6g(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ad4,v)},
D(d){var w=this.gv()
return new E.bp("Desafio das 52 semanas","Semana 1: uma unidade da moeda da carteira; semana 2: duas, at\xe9 52. Assinale o que efetivamente poupou. Este registo n\xe3o transfere dinheiro entre contas.",A.bm(w.p($.kfz(),x.b),new B.i6m(this,w.p($.aQ(),x.D)),new B.i6n(this),new B.i6o(),!1,!0,!1,x.P,x.l),null,null)}}
B.aWQ.prototype={
N(){var w=$.a2()
return new B.c89(new A.Z(C.N,w),new A.Z(new A.aj("0",C.G,C.F),w))}}
B.c89.prototype={
F(){var w=this.w,v=$.a2()
w.p3$=v
w.p2$=0
w=this.x
w.p3$=v
w.p2$=0
this.ai()},
D(d){var w,v,u,t,s=this,r=null,q="\u2022\u2022\u2022\u2022",p=s.gv().p($.kvp(),x.k),o=s.w,n=A.Z0(o.a.a),m=s.x,l=A.Z0(m.a.a),k=n!=null
if(k&&n>0&&l!=null&&s.y!=null){w=s.y
w.toString
v=A.kQC(l,w,p,n)}else v=r
if(o.a.a.length!==0)k=!k||n===0
else k=!1
o=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),o,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,k?"Indique um valor positivo.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"Quero juntar (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i6s(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.B,r,C.E,r,r,r,r)
m=A.aE(r,C.p,!1,r,!0,C.v,r,A.aF(),m,r,r,r,r,r,2,A.c9(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,l==null?"Use at\xe9 duas casas decimais.":r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"J\xe1 tenho (\u20ac)",!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),C.D,!0,r,!0,r,!1,r,C.K,r,r,r,r,r,C.aw,r,r,r,1,r,r,!1,"\u2022",r,new B.i6t(s),r,r,r,!1,r,r,!1,r,!0,r,C.L,r,r,r,r,r,r,r,r,r,r,r,r,!0,C.B,r,C.E,r,r,r,r)
if(s.y==null)k="Escolher data"
else{k=A.aM("dd/MM/yyyy",r)
w=s.y
w.toString
w=k.m(w)
k=w}w=x.p
w=A.a([A.bd(C.T,A.a([new A.aR(190,r,o,r),new A.aR(190,r,m,r),A.c0(C.fJ,A.b(k,r,r,r,r,r,r,r,r,r),new B.i6u(s,d,p))],w),C.X,C.O,12,12)],w)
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
o=m}w.push(new A.D(C.m1,A.b(o,r,r,r,r,r,r,r,r,r),r))}w.push(A.cw(C.n0,D.ly2,new B.i6v(d),r))
return new E.bp("Meta de poupan\xe7a por data","Primeira contribui\xe7\xe3o hoje e seguintes no mesmo dia de cada m\xeas, at\xe9 \xe0 data escolhida. O \xfaltimo pagamento pode ser menor. N\xe3o inclui juros.",A.G(w,C.t,r,C.i,C.l,0,C.n),r,r)}}
B.aY0.prototype={
N(){return new B.c9S(new A.Z(C.N,$.a2()))}}
B.c9S.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
D(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.gv(),a2=a1.p($.aQ(),x.D),a3=a1.p($.oY(),x.Q),a4=A.a0(a3)
if(a4==null)a4=C.Aa
a4=J.ay(a4,new B.ifP(a2))
r=A.E(a4,a4.$ti.j("F.E"))
w=A.cd(new A.M(r,new B.ifQ(d),A.T(r).j("M<1>")))
q=d.x==null||w!=null
v=w==null?A.Z0(d.w.a.a):A.o3(w.Q)
a4=w
a4=a4==null?a0:a4.as
if(a4==null){a4=a2==null?a0:a2.e
p=a4}else p=a4
if(p==null)p="EUR"
o=new B.ifU(A.cO(a0,"pt_PT",p==="EUR"?"\u20ac":p))
a4=x.S
u=A.I(a4,a4)
t=null
if(q&&v!=null)try{for(a4=[1,5,10],n=x.k,m=0;m<3;++m){s=a4[m]
l=a1.p($.kvp(),n)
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
J.bn(u,s,B.lz8(v,j,i,l,h,k,s))}}catch(g){t="Confirme a pr\xf3xima data e a frequ\xeancia da despesa."}a1=a2==null?a0:a2.a
a4=q?d.x:"unavailable"
n=x.O
l=q?d.x:a0
k=A.a([D.czJ],x.I)
for(j=r.length,i=x.r,m=0;m<r.length;r.length===j||(0,A.t)(r),++m){f=r[m]
h=f.at
if(h==null)h=f.ax
k.push(new A.aT(f.a,A.b(h==null?"Despesa recorrente":h,a0,a0,C.a0,a0,a0,a0,a0,a0,a0),C.U,a0,i))}j=x.N
i=x.p
a4=A.a([A.bX(D.ej6,l,!0,!0,k,new A.cx("cut-source-"+A.d(a1)+"-"+A.d(a4),n),new B.ifR(d),a0,a0,j)],i)
if(a3.ge3(a3)!=null)a4.push(D.kPI)
if(!q)a4.push(D.lff)
if(w==null){a1=d.w
a4.push(A.bd(C.T,A.a([new A.aR(190,a0,A.aE(a0,C.p,!1,a0,!0,C.v,a0,A.aF(),a1,a0,a0,a0,a0,a0,2,A.c9(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a1.a.a.length!==0&&v==null?"Use at\xe9 duas casas decimais.":a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Valor por pagamento",!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.D,!0,a0,!0,a0,!1,a0,C.K,a0,a0,a0,a0,a0,C.aw,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.ifS(d),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.B,a0,C.E,a0,a0,a0,a0),a0),new A.aR(190,a0,A.bX(C.SQ,d.y,!0,!0,D.hUF,a0,new B.ifT(d),a0,a0,j),a0)],i),C.X,C.O,8,12))}if(t!=null)a4.push(A.b(t,a0,a0,a0,a0,a0,a0,a0,a0,a0))
for(a1=u,a1=new A.aO(a1,A.Y(a1).j("aO<1,2>")).gJ(0);a1.l();){e=a1.d
l=e.a
k=""+l
l=l===1?"ano":"anos"
a4.push(new A.D(C.bz,A.b(k+" "+l+": "+A.d(o.$1(e.b)),new A.cx("cut-"+k,n),a0,a0,a0,a0,a0,a0,a0,a0),a0))}return new E.bp("E se cortar isto?","Mostra despesas evitadas em 1, 5 e 10 anos pelas datas previstas. Simula\xe7\xe3o nominal: sem rendimento, infla\xe7\xe3o ou altera\xe7\xf5es dos pre\xe7os. N\xe3o apaga movimentos nem cancela contratos.",A.G(a4,C.t,a0,C.i,C.l,0,C.n),a0,a0)}}
B.aYG.prototype={
N(){return new B.bcW()}}
B.bcW.prototype={
Za(d,e){return this.dfy(d,e)},
dfy(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Za=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=q.gv()
m=n.n(0,$.aQ(),x.D)
if(m==null||q.x){w=1
break}q.k(new B.iA5(q))
t=4
w=7
return A.e(n.n(0,$.l18(),x.j).$3(m.a,d,e),$async$Za)
case 7:p=$.kfE()
if(n.e==null)A.W(A.ab(y.b))
n.gag().a7(p)
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
n=q.c
if(n!=null)n.af(x.q).f.aD(D.ktS)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iA6(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Za,v)},
Z9(d){return this.cdZ(0)},
cdZ(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Z9=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m={}
l=u.gv()
k=$.aQ()
j=x.D
i=l.n(0,k,j)
h=i==null?null:i.a
i=$.a2()
t=new A.Z(C.N,i)
s=u.w
if(s==null)s=A.v(new A.B(Date.now(),0,!1))
r=new A.Z(new A.aj(""+s,C.G,C.F),i)
q=new A.Z(C.N,i)
m.a="Sa\xfade"
s=u.c
s.toString
p=x.P
o=A.ky7(null,null,C.e8,!0,null,new B.iA4(m,new A.d8(null,x.w),t,r,q),s,!1,null,null,null,null,!0,p)
s=u.c
s.toString
w=2
return A.e(A.a4(s,!1).cl(o,p),$async$Z9)
case 2:n=f
w=3
return A.e(o.at.a,$async$Z9)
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
return A.e(u.Za(null,n),$async$Z9)
case 6:case 5:return A.k(null,v)}})
return A.l($async$Z9,v)},
D(d){var w=this,v=null,u=w.gv(),t=u.p($.kfE(),x.m),s=u.p($.aQ(),x.D)
return new E.bp("Pasta de documentos do IRS","Organize por ano e categoria. Anexe as faturas e comprovativos; a marca \u201creunido\u201d \xe9 uma confirma\xe7\xe3o manual e n\xe3o prova dedutibilidade.",A.G(A.a([new A.iV($.rm(),new B.iAh(w,s),v,v,x.B),A.bm(t,new B.iAi(w,d,s),new B.iAj(w),new B.iAk(),!1,!0,!1,x.E,x.l)],x.p),C.t,v,C.i,C.l,0,C.n),v,v)}}
B.b_l.prototype={
N(){return new B.beq(new A.Z(C.N,$.a2()))}}
B.beq.prototype={
F(){var w=this.w
w.p3$=$.a2()
w.p2$=0
this.ai()},
aAG(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$aAG=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=C.c.C(q.w.a.a)
l=A.al("^\\d{1,12}([.,]\\d{1,2})?$",!0,!1,!1,!1)
if(l.b.test(m))l=A.fJ(A.V(m,",","."))<=0
else l=!0
if(l){q.k(new B.iSB(q))
w=1
break}l=q.gv()
p=E.fe(l)
if(p==null){w=1
break}q.k(new B.iSC(q))
t=4
o=l.n(0,$.l1u(),x.u)
w=7
return A.e(o.$2(p,A.V(m,",",".")),$async$aAG)
case 7:o=$.hq().$1("finlab_weekly_budget")
if(l.e==null)A.W(A.ab(y.b))
l.gag().a7(o)
l=q.c
if(l!=null)l.af(x.q).f.aD(D.kud)
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
if(q.c!=null)q.k(new B.iSD(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.k(new B.iSE(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aAG,v)},
D(d){var w=this,v=null,u=A.bm(w.gv().p($.hq().$1("finlab_weekly_budget"),x.b),new B.iSF(),new B.iSG(),new B.iSH(),!1,!0,!1,x.P,x.l),t=A.aE(v,C.p,!1,v,!0,C.v,v,A.aF(),w.w,v,v,v,v,v,2,A.c9(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,w.y,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Novo limite desta semana",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.D,!0,v,!0,v,!1,v,C.K,v,v,v,v,v,C.aw,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.B,v,C.E,v,v,v,v),s=w.x,r=s||$.rm().a?v:w.gdf7()
return new E.bp("Or\xe7amento da semana","O limite fica guardado por semana. A sobra efetiva das semanas anteriores soma-se ao limite; os gastos v\xeam dos movimentos conclu\xeddos. Uma altera\xe7\xe3o nesta semana n\xe3o reescreve os limites anteriores.",A.G(A.a([u,C.bi,t,C.q,A.aY(A.b(s?"A guardar\u2026":"Guardar limite semanal",v,v,v,v,v,v,v,v,v),v,r,v)],x.p),C.aM,v,C.i,C.l,0,C.n),v,v)}}
var z=a.updateTypes(["O<~>()","bp(A,q?)","Q(bW)","al8(A)","q(f,a9Y)","amj(A)"])
B.jOL.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"debt")=="number"&&A.bK(w.h(d,"debt"))>0},
$S:2}
B.jOM.prototype={
$1(d){return A.bf(d,x.N,x.z)},
$S:265}
B.jOO.prototype={
$1(d){var w="apr",v=J.x(d)
return typeof v.h(d,w)=="number"&&isFinite(A.bK(v.h(d,w)))&&A.bK(v.h(d,w))>=0?A.bK(v.h(d,w)):null},
$S:5531}
B.jON.prototype={
$2(d,e){var w,v=this.a,u=v.$1(d),t=v.$1(e)
v=u==null
if(v&&t!=null)return 1
if(!v&&t==null)return-1
if(v)w=0
else{t.toString
w=C.e.X(t,u)}return w!==0?w:C.c.X(A.d(J.o(d,"name")),A.d(J.o(e,"name")))},
$S:42}
B.jXv.prototype={
$1(d){return d<0||d>1e11},
$S:56}
B.jXw.prototype={
$1(d){return isFinite(d)},
$S:83}
B.fCf.prototype={
$0(){return A.ao(this.a).a0("/finlab/hub",null,x.X)},
$S:0}
B.ifa.prototype={
$1(d){var w=this,v=w.b,u=w.a.b,t=v.b
return new A.ad(v.a*d/(u.length-1),t-6-(t-12)*(u[d]-w.c)/w.d)},
$S:886}
B.fa5.prototype={
$0(){this.a.w=E.bO(this.b)},
$S:0}
B.fa7.prototype={
$1(d){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=this.a.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.t)(w),++u){t=w[u]
r.push(new A.w6(new B.fa6(d,t),A.b(A.d(J.o(t,"name")),s,s,s,s,s,s,s,s,s),s))}return A.rU(r,D.lcr)},
$S:101}
B.fa6.prototype={
$0(){A.a4(this.a,!1).U(this.b)
return null},
$S:0}
B.fa8.prototype={
$0(){return this.a.abj(A.d(J.o(this.b,"id")))},
$S:0}
B.fba.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m==null,k=E.bO(l?n:J.o(m,"list"))
if(!J.H(l?n:J.o(m,"basis"),"configured_monthly_budget"))return D.lwo
if(k.length===0)return D.kVQ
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
if(u==null)u=0}u=p.m(u)}m.push(new H.fW(t,s,r,q+" de "+u+" or\xe7amentados",C.aA,n))}return A.G(m,C.o,n,C.i,C.l,0,C.n)},
$S:35}
B.izr.prototype={
$2(d,e){return d.a.X(0,e.a)},
$S:1403}
B.izs.prototype={
$0(){return this.a.k(new B.izq())},
$S:0}
B.izq.prototype={
$0(){},
$S:0}
B.izt.prototype={
$0(){return this.a.k(new B.izp())},
$S:0}
B.izp.prototype={
$0(){},
$S:0}
B.i8k.prototype={
$0(){var w=this.a,v=x.t
w.x=A.a([],v)
w.y=A.a([],v)},
$S:0}
B.i8l.prototype={
$0(){return this.a.z=!0},
$S:0}
B.i8m.prototype={
$0(){var w=this.a
w.x=E.bO(this.b)
w.y=E.bO(this.c)},
$S:0}
B.i8n.prototype={
$0(){return this.a.z=!1},
$S:0}
B.i8p.prototype={
$1(d){var w=this.a
return C.c.u(d.a.toLowerCase(),w)||C.c.u(d.b.toLowerCase(),w)},
$S:z+2}
B.i8q.prototype={
$1(d){var w=this.a
w.k(new B.i8o())
w.a7W(d)},
$S:3}
B.i8o.prototype={
$0(){},
$S:0}
B.i8r.prototype={
$0(){var w=this.b
return A.ao(this.a).a0(w.c+"?tab="+w.d,null,x.X)},
$S:0}
B.i8s.prototype={
$0(){return A.ao(this.a).a0("/accounts",null,x.X)},
$S:0}
B.i8t.prototype={
$0(){return A.ao(this.a).a0("/transactions",null,x.X)},
$S:0}
B.hL6.prototype={
$0(){return A.ao(this.a).jB(0,"/home?customize=1",null)},
$S:0}
B.hL7.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.gv()
t=C.c.C(t.w.a.a)
w=2
return A.e(O.L5(s,"spouse_email",t.length===0?null:t),$async$$0)
case 2:t=u.b
if(t.e!=null)t.af(x.q).f.aD(C.aqf)
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.hL8.prototype={
$3(d,e,f){var w=null
return A.dR(C.H,w,w,new B.hL5(),w,w,A.b(e?"Valores escondidos":"Valores vis\xedveis",w,w,w,w,w,w,w,w,w),e)},
$S:455}
B.hL5.prototype={
$1(d){return R.ciS(d).bU(new B.hL4(d),x.y)},
$S:4}
B.hL4.prototype={
$1(d){var w=this.a
$.bx().sR(0,w)
return w},
$S:978}
B.jaG.prototype={
$1(d){return this.bSj(d)},
bSj(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fx(),x.k)
if(d.p($.Tw(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem avalia\xe7\xf5es reais.","items",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fD(),x.g)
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
$S:98}
B.jaI.prototype={
$1(d){return new B.jaH(d.p($.ag(),x.A),d)},
$S:1520}
B.jaH.prototype={
$3(d,e,f){return this.bSk(d,e,f)},
$C:"$3",
$R:3,
bSk(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
B.err.prototype={
$0(){return this.a.w=!0},
$S:0}
B.ers.prototype={
$0(){return this.a.w=!1},
$S:0}
B.ern.prototype={
$1(d){return new B.al8(this.b,this.c.e,this.a.gv().n(0,$.Fx(),x.k),null)},
$S:z+3}
B.erq.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"asset_class"))+". Os investimentos n\xe3o ser\xe3o vendidos.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.ero(d),w,w),A.an(!1,C.hL,w,w,!0,w,w,new B.erp(d),w,w)],x.p),w,v,w,D.lnp)},
$S:6}
B.ero.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.erp.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.erA.prototype={
$2(d,e){var w=null,v=this.a,u=A.ar(w,!1,w,w,w,w,w,w,w,w,C.cr,w,w,w,w,v.w?w:new B.erv(v),w,w,w,w,w,"Atualizar aloca\xe7\xe3o",w)
u=A.bd(C.T,A.a([u,A.ar(w,!1,w,w,w,w,w,w,w,w,C.az,w,w,w,w,v.gV4()?new B.erw(v):w,w,w,w,w,w,"Adicionar classe",w)],x.p),C.X,C.O,0,0)
return new E.bp("Aloca\xe7\xe3o-alvo da carteira","Alvos devem somar 100 %. Alerta para desvios superiores a 5 pontos percentuais. Valores manuais, com moeda e data; n\xe3o executa transa\xe7\xf5es.",A.bm(this.b,new B.erx(v),new B.ery(),new B.erz(),!1,!0,!1,x.P,x.l),u,w)},
$S:z+1}
B.erv.prototype={
$0(){var w=this.a.gv(),v=$.ke8()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.erw.prototype={
$0(){return this.a.UQ(null)},
$S:0}
B.erz.prototype={
$0(){return C.c6},
$S:71}
B.ery.prototype={
$2(d,e){return D.lni},
$S:43}
B.erx.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n="complete",m=null,l="current_pct",k="deviation",j=J.x(d),i=E.bO(j.h(d,"items")),h=A.za("0.0000","pt_PT"),g=x.p,f=A.a([],g)
if(!J.H(j.h(d,n),!0)){w=j.h(d,"reason")
f.push(A.b(A.d(w==null?"Plano incompleto; n\xe3o foi confirmado um desvio.":w),m,m,m,m,m,m,m,m,m))}if(J.H(j.h(d,"has_alert"),!0)&&J.H(j.h(d,n),!0))f.push(D.lnK)
f.push(D.lxi)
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
r.push(A.b("Atual: "+q+" % \xb7 desvio "+p+" pontos"+s,m,m,m,m,m,m,m,m,m))}s=A.an(!1,D.lql,m,m,!0,m,m,v.gV4()?new B.ert(v,t):m,m,m)
r.push(new A.nb(C.O,C.T,0,0,C.X,A.a([s,A.an(!1,D.l_M,m,m,!0,m,m,v.gV4()?new B.eru(v,t):m,m,m)],g),m))
f.push(new A.D(D.ayI,A.G(r,C.t,m,C.i,C.l,0,C.n),m))}return A.G(f,C.t,m,C.i,C.l,0,C.n)},
$S:106}
B.ert.prototype={
$0(){return this.a.UQ(this.b)},
$S:0}
B.eru.prototype={
$0(){return this.a.a4V(0,this.b)},
$S:0}
B.erm.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.a,t=A.b(u.c==null?"Nova classe":"Editar classe",w,w,w,w,w,w,w,w,w),s=x.p
u=A.c6(A.iv(w,A.G(A.a([A.b("Confirme o valor manual na moeda "+u.d+"; n\xe3o \xe9 feita convers\xe3o.",w,w,w,w,w,w,w,w,w),A.bw(!0,w,!1,w,v.gaMi(),D.edf,w,!1,w,w,w,D.lCQ,w,w,1,w,!1,w,w,w,w,w,w,w,C.B,w,C.E,w,new B.erg()),A.bw(!0,w,!1,w,v.gaYr(),D.ehC,w,!1,w,w,w,D.lD1,C.aw,w,1,w,!1,w,w,w,w,w,w,w,C.B,w,C.E,w,new B.erh()),A.bw(!0,w,!1,w,v.gaMj(),A.c9(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,"Valor manual ("+v.a.d+")",!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,w,w,D.lCK,C.aw,w,1,w,e,w,w,w,w,w,w,w,C.B,w,C.E,w,new B.eri()),A.bw(!0,w,!1,w,v.ganz(),D.ei0,w,!1,w,w,w,D.lCI,w,w,1,w,!1,w,w,w,w,w,w,w,C.B,w,C.E,w,new B.erj(v))],s),C.o,w,C.i,C.P,0,C.n),v.d),w,C.D,w,w,w,w,C.z)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.erk(d),w,w),A.aY(C.b7,w,new B.erl(v,d),w)],s),w,u,w,t)},
$S:1522}
B.erg.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>100}else w=!0
return w?"Indique uma classe at\xe9 100 caracteres.":null},
$S:21}
B.erh.prototype={
$1(d){return B.ciz(d==null?"":d,1e4,0)==null?"Entre 0 e 100 %, at\xe9 duas casas.":null},
$S:21}
B.eri.prototype={
$1(d){var w=A.Z0(d==null?"":d)
return w==null||w>1e11?"Valor positivo ou zero, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.erj.prototype={
$1(d){var w=this.a,v=w.ganz(),u=A.aU(C.c.C(v.a.a))
return(u==null||A.aM("yyyy-MM-dd",null).m(u)!==C.c.C(v.a.a)||A.v(u)<1900||A.L(A.v(u),A.z(u),A.S(u),0,0,0,0).cF(w.a.e)?null:u)==null?"Indique uma data v\xe1lida at\xe9 hoje.":null},
$S:21}
B.erk.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.erl.prototype={
$0(){var w,v,u,t,s,r,q=this.a
if(!q.d.gaW().ha())return
w=C.c.C(q.gaMi().a.a)
v=B.ciz(q.gaYr().a.a,1e4,0)
v.toString
u=A.Z0(q.gaMj().a.a)
u.toString
t=q.a.d
s=C.c.C(q.ganz().a.a)
r=q.a.c
r=r==null?null:J.o(r,"id")
q=q.a.c
q=q==null?null:J.o(q,"row_version")
q=A.R(["p_asset_class",w,"p_target_pct",v/100,"p_current_value",u/100,"p_value_currency",t,"p_valued_on",s,"p_id",r,"p_expected_version",q],x.N,x.z)
A.a4(this.b,!1).U(q)},
$S:0}
B.jdV.prototype={
$1(d){return this.bSv(d)},
bSv(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fx(),x.k)
if(d.p($.Tw(),x.y)){u=A.R(["complete",!0,"demo",!0,"list",A.a([],x.t)],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fD(),x.g)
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
$S:98}
B.cua.prototype={
$0(){var w=this.a,v=$.kec()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.cud.prototype={
$0(){return C.c6},
$S:71}
B.cuc.prototype={
$2(d,e){return D.kU9},
$S:43}
B.cub.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="currency",f="previous_amount",e="previous_day",d=J.x(a0)
if(!J.H(d.h(a0,"complete"),!0)){d=d.h(a0,"reason")
return A.b(A.d(d==null?"Comiss\xf5es por confirmar.":d),h,h,h,h,h,h,h,h,h)}w=E.bO(d.h(a0,"list"))
v=new B.cuf()
u=new B.cue()
t=x.p
s=A.a([],t)
if(J.H(d.h(a0,"demo"),!0))s.push(D.kV6)
s.push(D.lsb)
if(w.length===0)s.push(D.lre)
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
s.push(new A.D(D.ayI,A.G(A.a([l,k,i,A.an(!1,D.kRj,h,h,!0,h,h,typeof m.h(n,"id")=="string"?new B.cu9(r,q,p,n):h,h,h)],t),C.t,h,C.i,C.l,0,C.n),h))}return A.G(s,C.t,h,C.i,C.l,0,C.n)},
$S:197}
B.cuf.prototype={
$2(d,e){var w=typeof d=="number"?d:A.xv(A.d(d))
if(w==null||!isFinite(w))return"Valor por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J9("pt_PT",e).m(w)},
$S:5536}
B.cue.prototype={
$1(d){var w=A.aU(A.d(d))
return w==null?"data por confirmar":A.aM("dd/MM/yyyy",null).m(w)},
$S:80}
B.cu9.prototype={
$0(){var w=this
return w.a.a5f(0,w.b,w.c,A.a8(J.o(w.d,"id")))},
$S:0}
B.cyk.prototype={
$0(){return C.c6},
$S:71}
B.cyj.prototype={
$2(d,e){return D.llm},
$S:43}
B.cyi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n="currency",m=J.x(d),l=B.lGC(E.bO(m.h(d,"cards")))
if(l.length===0)return D.kLF
w=C.b.aH(l,new B.cyh())
v=A.a([],x.p)
if(J.H(m.h(d,"_from_cache"),!0))v.push(D.lce)
if(w)v.push(D.kST)
for(m=l.length,u=0;u<l.length;l.length===m||(0,A.t)(l),++u){t=l[u]
s=J.x(t)
r=A.b(A.d(s.h(t,"name")),o,o,o,o,o,o,o,o,o)
if(typeof s.h(t,"apr")=="number"){q=A.d(s.h(t,"apr"))
p=s.h(t,"rate_date")
q="TAN: "+q+"% \xb7 extrato "+A.d(p==null?"sem data":p)}else q="TAN desconhecida \u2014 confirme no extrato"
q=A.b(q,o,o,o,o,o,o,o,o,o)
if($.bx().a)s="\u2022\u2022\u2022\u2022"
else s=A.cO(o,"pt_PT",J.H(s.h(t,n),"EUR")?"\u20ac":A.d(s.h(t,n))).m(s.h(t,"debt"))
v.push(A.aa(!1,C.H,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,r,o,A.b(s,o,o,o,o,o,o,o,o,o),o))}return A.G(v,C.aM,o,C.i,C.l,0,C.n)},
$S:197}
B.cyh.prototype={
$1(d){var w=J.x(d)
return typeof w.h(d,"apr")!="number"||!isFinite(A.bK(w.h(d,"apr")))||A.bK(w.h(d,"apr"))<0},
$S:2}
B.fZp.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=this.a,v=w.c,u=v.length,t=e.b,s=x.O,r=0;r<v.length;v.length===u||(0,A.t)(v),++r){q=v[r]
p=Math.min(220,t)
o=q.a
n=o[0]
m=o[2]
l=$.bx().a
j.push(new A.aR(p,k,A.aE(k,C.p,!1,k,!0,C.v,k,A.aF(),m,k,k,k,k,k,2,new A.ax(k,k,k,o[1],k,k,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,o[3],k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k),C.D,!0,k,!0,k,!1,k,C.K,k,k,k,new A.cx(n,s),k,C.ip,k,k,k,1,k,k,l,"\u2022",k,new B.fZo(w),k,k,k,!1,k,k,!1,k,!0,k,C.L,k,k,k,k,k,k,k,k,k,k,k,k,!0,C.B,k,C.E,k,k,k,k),k))}return A.bd(C.T,j,C.X,C.O,12,12)},
$S:433}
B.fZo.prototype={
$1(d){return this.a.d.$0()},
$S:3}
B.fbd.prototype={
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
default:w=t}return new A.D(C.bz,A.b(w,t,t,t,t,t,t,t,t,t),t)},
$S:z+4}
B.fbc.prototype={
$0(){return this.a.k(new B.fbb())},
$S:0}
B.fbb.prototype={
$0(){},
$S:0}
B.i1I.prototype={
$2(d,e){return d.a.a.length!==0&&e==null?"Valor n\xe3o negativo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:5537}
B.i1H.prototype={
$0(){return this.a.k(new B.i1G())},
$S:0}
B.i1G.prototype={
$0(){},
$S:0}
B.jIQ.prototype={
$2(d,e){return this.bUq(d,e)},
bUq(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:d.p($.Fx(),x.k)
if(d.p($.Tw(),x.y)){u=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem recebimentos reais.","items",[],"months",[]],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fD(),x.g)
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
$S:621}
B.jIU.prototype={
$1(d){return new B.jIT(d.p($.ag(),x.A),d)},
$S:1520}
B.jIT.prototype={
$3(d,e,f){return this.bUr(d,e,f)},
$C:"$3",
$R:3,
bUr(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
B.fYe.prototype={
$0(){return this.a.x=!0},
$S:0}
B.fYf.prototype={
$0(){return this.a.x=!1},
$S:0}
B.fYa.prototype={
$1(d){return new B.amj(this.b,this.c.e,this.a.gv().n(0,$.Fx(),x.k),null)},
$S:z+5}
B.fYd.prototype={
$1(d){var w=null,v=A.b(A.d(J.o(this.a,"name"))+". N\xe3o altera movimentos banc\xe1rios.",w,w,w,w,w,w,w,w,w)
return A.bc(A.a([A.an(!1,C.a1,w,w,!0,w,w,new B.fYb(d),w,w),A.an(!1,C.hL,w,w,!0,w,w,new B.fYc(d),w,w)],x.p),w,v,w,D.l_s)},
$S:6}
B.fYb.prototype={
$0(){A.a4(this.a,!1).U(!1)
return null},
$S:0}
B.fYc.prototype={
$0(){A.a4(this.a,!1).U(!0)
return null},
$S:0}
B.fYv.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a,q=A.ar(s,!1,s,s,s,s,s,s,s,s,C.cr,s,s,s,s,r.x?s:new B.fYm(r,t.b),s,s,s,s,s,"Atualizar calend\xe1rio de rendimentos",s),p=x.p
q=A.bd(C.T,A.a([q,A.ar(s,!1,s,s,s,s,s,s,s,s,C.az,s,s,s,s,r.gX3()?new B.fYn(r):s,s,s,s,s,s,"Adicionar rendimento previsto",s)],p),C.X,C.O,0,0)
w=t.c
v=A.an(!1,D.kRV,s,s,!0,s,s,A.v(w)>1900||A.z(w)>3?new B.fYo(r,w):s,s,s)
u=A.an(!1,C.arV,s,s,!0,s,s,new B.fYp(r),s,s)
return new E.bp("Dividendos e juros a receber","Calend\xe1rio de previs\xf5es manuais em per\xedodos de tr\xeas meses. Totais incluem apenas os eventos ainda n\xe3o assinalados como recebidos. N\xe3o confirma pagamentos banc\xe1rios nem altera saldos.",A.G(A.a([A.bd(C.T,A.a([v,u,A.an(!1,D.lnh,s,s,!0,s,s,A.v(w)<2200||A.z(w)<10?new B.fYq(r,w):s,s,s)],p),C.X,C.O,0,8),A.b(A.aM("MM/yyyy",s).m(w)+" a "+A.aM("MM/yyyy",s).m(A.L(A.v(w),A.z(w)+2,1,0,0,0,0)),s,s,s,s,s,s,s,s,s),A.bm(r.gv().p($.keQ().$1(t.b),x.b),new B.fYr(r),new B.fYs(),new B.fYt(),!1,!0,!1,x.P,x.l)],p),C.t,s,C.i,C.l,0,C.n),q,s)},
$S:z+1}
B.fYm.prototype={
$0(){var w=this.a.gv(),v=$.keQ().$1(this.b)
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.fYn.prototype={
$0(){return this.a.X4(null)},
$S:0}
B.fYo.prototype={
$0(){var w=this.a
return w.k(new B.fYl(w,this.b))},
$S:0}
B.fYl.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.v(w),A.z(w)-3,1,0,0,0,0)},
$S:0}
B.fYp.prototype={
$0(){var w=this.a
return w.k(new B.fYk(w))},
$S:0}
B.fYk.prototype={
$0(){return this.a.w=null},
$S:0}
B.fYq.prototype={
$0(){var w=this.a
return w.k(new B.fYj(w,this.b))},
$S:0}
B.fYj.prototype={
$0(){var w=this.b
return this.a.w=A.L(A.v(w),A.z(w)+3,1,0,0,0,0)},
$S:0}
B.fYt.prototype={
$0(){return C.c6},
$S:71}
B.fYs.prototype={
$2(d,e){return D.kTm},
$S:43}
B.fYr.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="currency",g="received_on",f=new B.fYu(),e=J.x(a2),d=E.bO(e.h(a2,"items")),a0=x.p,a1=A.a([],a0)
if(!J.H(e.h(a2,"complete"),!0)){w=e.h(a2,"reason")
a1.push(A.b(A.d(w==null?"Totais por confirmar.":w),i,i,i,i,i,i,i,i,i))}a1.push(D.kWt)
for(w=E.bO(e.h(a2,"months")),v=w.length,u=A.T(d).j("aS<1>"),t=this.a,s=0;s<w.length;w.length===v||(0,A.t)(w),++s){r=w[s]
q=J.x(r)
q=A.a([C.qP,A.b(A.d(q.h(r,"month"))+" \xb7 por receber: "+A.d(f.$2(q.h(r,"pending_total"),e.h(a2,h))),i,i,i,i,i,C.aD,i,i,i)],a0)
for(p=C.b.gJ(d),o=new A.aS(p,new B.fYg(r),u);o.l();){n=p.gt(0)
m=J.x(n)
l=A.b(A.d(m.h(n,"event_date"))+" \xb7 "+A.d(m.h(n,"name"))+" ("+A.d(m.h(n,"kind"))+")",i,i,i,i,i,i,i,i,i)
k=A.d(f.$2(m.h(n,"amount"),m.h(n,h)))
j=m.h(n,h)
k=A.b(k+" \xb7 "+A.d(j==null?"moeda por confirmar":j),i,i,i,i,i,i,i,i,i)
m=A.b(m.h(n,g)==null?"Previsto; por confirmar no banco.":"Recebimento assinalado em "+A.d(m.h(n,g))+".",i,i,i,i,i,i,i,i,i)
j=A.an(!1,D.lnZ,i,i,!0,i,i,t.gX3()?new B.fYh(t,n):i,i,i)
q.push(new A.D(C.mT,A.G(A.a([l,k,m,new A.nb(C.O,C.T,0,0,C.X,A.a([j,A.an(!1,D.kKj,i,i,!0,i,i,t.gX3()?new B.fYi(t,n):i,i,i)],a0),i)],a0),C.t,i,C.i,C.l,0,C.n),i))}C.b.B(a1,q)}if(d.length===0)a1.push(D.lt_)
return A.G(a1,C.t,i,C.i,C.l,0,C.n)},
$S:106}
B.fYu.prototype={
$2(d,e){var w,v=typeof d=="number"?d:A.xv(A.d(d))
if(v==null||!isFinite(v))return"Montante por confirmar"
if(typeof e=="string"){w=A.al("^[A-Z]{3}$",!0,!1,!1,!1)
w=!w.b.test(e)}else w=!0
if(w)return"Moeda por confirmar"
return $.bx().a?"\u2022\u2022\u2022\u2022":A.J9("pt_PT",e).m(v)},
$S:5538}
B.fYg.prototype={
$1(d){return C.c.aS(A.d(J.o(d,"event_date")),C.c.W(A.d(J.o(this.a,"month")),0,7))},
$S:2}
B.fYh.prototype={
$0(){return this.a.X4(this.b)},
$S:0}
B.fYi.prototype={
$0(){return this.a.a9i(0,this.b)},
$S:0}
B.fYE.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.a,k=A.b(l.c==null?"Novo rendimento previsto":"Editar rendimento previsto",n,n,n,n,n,n,n,n,n)
l=A.b("Confirme o montante em "+l.d+"; n\xe3o h\xe1 convers\xe3o autom\xe1tica.",n,n,n,n,n,n,n,n,n)
w=A.bw(!0,n,!1,n,m.gaSU(),D.ekD,n,!1,n,n,n,D.lCO,n,n,1,n,!1,n,n,n,n,n,n,n,C.B,n,C.E,n,new B.fYx())
v=A.bw(!0,n,!1,n,m.gaSS(),D.ebO,n,!1,n,n,n,D.lCP,n,n,1,n,!1,n,n,n,n,n,n,n,C.B,n,C.E,n,new B.fYy(m))
u=A.bw(!0,n,!1,n,m.gaSR(),A.c9(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Montante previsto ("+m.a.d+")",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,D.lCN,C.aw,n,1,n,e,n,n,n,n,n,n,n,C.B,n,C.E,n,new B.fYz())
t=m.gaST()
s=A.a([],x.I)
for(r=["Dividendo","Juros","Cup\xe3o","Outro"],q=x.r,p=0;p<4;++p){o=r[p]
s.push(new A.aT(o,A.b(o,n,n,n,n,n,n,n,n,n),C.U,n,q))}r=x.p
s=A.c6(A.iv(n,A.G(A.a([l,w,v,u,A.bX(D.ejZ,t,!0,!0,s,n,new B.fYA(m),n,n,x.N),A.bw(!0,n,!1,n,m.gaWr(),D.ebt,n,!1,n,n,n,D.lCS,n,n,1,n,!1,n,n,n,n,n,n,n,C.B,n,C.E,n,new B.fYB(m)),D.llB],r),C.o,n,C.i,C.P,0,C.n),m.d),n,C.D,n,n,n,n,C.z)
return A.bc(A.a([A.an(!1,C.a1,n,n,!0,n,n,new B.fYC(d),n,n),A.aY(C.b7,n,new B.fYD(m,d),n)],r),n,s,n,k)},
$S:1522}
B.fYx.prototype={
$1(d){var w
if(d!=null){w=C.c.C(d).length
w=w===0||w>150}else w=!0
return w?"Indique uma origem at\xe9 150 caracteres.":null},
$S:21}
B.fYy.prototype={
$1(d){var w=d==null?"":d
return this.a.bKa(w)==null?"Data v\xe1lida entre 1900 e 2200.":null},
$S:21}
B.fYz.prototype={
$1(d){var w=A.Z0(d==null?"":d)
return w==null||w<=0||w>1e11?"Valor positivo, at\xe9 duas casas; m\xe1ximo mil milh\xf5es.":null},
$S:21}
B.fYA.prototype={
$1(d){var w=this.a
return w.k(new B.fYw(w,d))},
$S:5}
B.fYw.prototype={
$0(){var w=this.a,v=this.b
return w.x=v==null?w.gaST():v},
$S:0}
B.fYB.prototype={
$1(d){var w,v
if(d==null||C.c.C(d).length===0)return null
w=this.a
v=w.bKa(d)
return v==null||v.cF(w.a.e)?"Data de recebimento v\xe1lida at\xe9 hoje.":null},
$S:21}
B.fYC.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.fYD.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(!p.d.gaW().ha())return
w=C.c.C(p.gaSU().a.a)
v=C.c.C(p.gaSS().a.a)
u=A.Z0(p.gaSR().a.a)
u.toString
t=p.gaST()
s=p.a.d
r=C.c.C(p.gaWr().a.a)
if(r.length===0)r=null
q=p.a.c
q=q==null?null:J.o(q,"id")
p=p.a.c
p=p==null?null:J.o(p,"row_version")
p=A.R(["p_name",w,"p_event_date",v,"p_amount",u/100,"p_kind",t,"p_currency",s,"p_received_on",r,"p_id",q,"p_expected_version",p],x.N,x.z)
A.a4(this.b,!1).U(p)},
$S:0}
B.ecK.prototype={
$0(){return C.c6},
$S:71}
B.ecJ.prototype={
$2(d,e){var w=null
return A.G(A.a([D.lbu,A.an(!1,C.jH,w,w,!0,w,w,new B.ecH(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:451}
B.ecH.prototype={
$0(){var w=this.a,v=$.hq().$1("finlab10_integrity")
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.ecI.prototype={
$1(d){var w,v,u,t,s,r,q="_from_cache",p=null,o=J.x(d),n=J.H(o.h(d,"status"),"green")&&!J.H(o.h(d,q),!0),m=J.H(o.h(d,"status"),"red"),l=o.h(d,"last_daily_check"),k=A.aU(A.d(l==null?"":l))
l=A.a([],x.p)
if(J.H(o.h(d,q),!0))l.push(D.lnH)
if(n)w=C.Dd
else w=m?C.cq:C.ln
if(n)v=C.ag
else v=m?C.aK:C.aA
v=A.aJ(w,v,p,p)
if(n)w="Verifica\xe7\xe3o completa"
else w=m?"H\xe1 diferen\xe7as para rever":"Verifica\xe7\xe3o incompleta"
l.push(A.aa(!1,C.H,p,p,!0,p,p,p,!0,p,p,v,p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(w,p,p,p,p,p,p,p,p,p),p,p,p))
l.push(A.b(k==null?"Verifica\xe7\xe3o di\xe1ria: pendente":"\xdaltima execu\xe7\xe3o di\xe1ria: "+A.aM("dd/MM/yyyy HH:mm",p).m(k.bS()),p,p,p,p,p,p,p,p,p))
for(o=E.bO(o.h(d,"items")),w=o.length,u=0;u<o.length;o.length===w||(0,A.t)(o),++u){t=o[u]
v=J.x(t)
if(J.H(v.h(t,"bad"),!0))s=C.cq
else s=J.H(v.h(t,"unknown"),!0)?C.ln:C.cN
if(J.H(v.h(t,"bad"),!0))r=C.aK
else r=J.H(v.h(t,"unknown"),!0)?C.aA:C.ag
l.push(A.aa(!1,C.H,!0,p,!0,p,p,p,!0,p,p,A.aJ(s,r,p,p),p,p,p,p,p,p,!1,p,p,p,p,p,p,p,A.b(A.d(v.h(t,"name")),p,p,p,p,p,p,p,p,p),p,A.b(A.d(v.h(t,"count")),p,p,p,p,p,p,p,p,p),p))}return A.G(l,C.aM,p,C.i,C.l,0,C.n)},
$S:106}
B.jOi.prototype={
$1(d){return this.bVg(d)},
bVg(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:d.p($.Fx(),x.k)
if(d.p($.Tw(),x.y)){u=A.R(["demo",!0,"has_history",!0,"streak",2,"best",4,"days_90",10,"days_analyzed",20,"today_has_expense",!1],x.N,x.z)
w=1
break}t=d.p($.aQ(),x.D)
s=d.p($.fD(),x.g)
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
$S:98}
B.dqb.prototype={
$0(){var w=this.a,v=$.kf8()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dqe.prototype={
$0(){return C.c6},
$S:71}
B.dqd.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kLL,A.an(!1,C.jH,w,w,!0,w,w,new B.dqa(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:451}
B.dqa.prototype={
$0(){var w=this.a,v=$.kf8()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.dqc.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"has_history"),!0)){t=t.h(d,"reason")
return A.b(A.d(t==null?"Sem hist\xf3rico suficiente para contar dias.":t),u,u,u,u,u,u,u,u,u)}w=x.p
v=A.a([],w)
if(J.H(t.h(d,"demo"),!0))v.push(D.ljK)
v.push(A.bd(C.T,A.a([new F.oC("Seguidos conclu\xeddos",A.d(t.h(d,"streak")),u,u,u),new F.oC("Melhor no per\xedodo",A.d(t.h(d,"best")),u,u,u),new F.oC("Sem gastos no per\xedodo",A.d(t.h(d,"days_90")),A.d(t.h(d,"days_analyzed"))+" dias analisados",u,u)],w),C.X,C.O,12,16))
v.push(A.b(J.H(t.h(d,"today_has_expense"),!0)?"Hoje j\xe1 h\xe1 despesa registada.":"Hoje ainda sem despesa registada \u2014 dia em curso.",u,u,u,u,u,u,u,u,u))
if(t.h(d,"as_of")!=null)v.push(A.b("Registos conferidos at\xe9 "+A.aM("dd/MM/yyyy",u).m(A.ba(A.a8(t.h(d,"as_of"))))+".",u,u,u,u,u,u,u,u,u))
return A.G(v,C.t,u,C.i,C.l,0,C.n)},
$S:197}
B.jZs.prototype={
$1(d){return this.bW4(d)},
bW4(d){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=d.p($.aQ(),x.D)
o=$.fD()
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
$S:98}
B.jZu.prototype={
$1(d){return new B.jZt(d.p($.ag(),x.A),d)},
$S:5539}
B.jZt.prototype={
$3(d,e,f){return this.bW5(d,e,f)},
$C:"$3",
$R:3,
bW5(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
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
$S:5540}
B.i6f.prototype={
$0(){return this.a.w=!0},
$S:0}
B.i6g.prototype={
$0(){return this.a.w=!1},
$S:0}
B.i6o.prototype={
$0(){return C.c6},
$S:71}
B.i6n.prototype={
$2(d,e){var w=null
return A.G(A.a([D.luC,A.an(!1,C.jH,w,w,!0,w,w,new B.i6j(this.a),w,w)],x.p),C.t,w,C.i,C.l,0,C.n)},
$S:451}
B.i6j.prototype={
$0(){var w=this.a.gv(),v=$.kfz()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.i6m.prototype={
$1(d){return A.o8(new A.D0(A.a([$.rm(),$.Dp(),$.HT()],x.U)),new B.i6k(this.a,this.b,d),null)},
$S:5541}
B.i6k.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="currency",i="current_week",h=l.b,g=(h==null?k:h.gdj())===!0&&!$.rm().a&&!$.Dp().a&&!$.HT().a&&!l.a.w
h=l.c
w=J.x(h)
if(!J.H(w.h(h,"started"),!0))return A.aY(D.leg,k,g?new B.i6h(l.a):k,k)
v=J.fg(x.a.a(w.h(h,"weeks_done")),x.S)
u=v.eO(v)
t=new B.i6l(A.cO(k,"pt_PT",J.H(w.h(h,j),"EUR")?"\u20ac":A.d(w.h(h,j))))
v=x.p
s=A.a([A.b(""+u.a+"/52 semanas \xb7 "+A.d(t.$1(A.bK(w.h(h,"saved"))))+" de "+A.d(t.$1(A.bK(w.h(h,"target"))))+" assinalados como poupados.",k,k,k,k,k,k,k,k,k)],v)
r=A.bh(w.h(h,i))
if((r==null?0:r)>0)s.push(A.b("Semana "+A.d(w.h(h,i))+": poupar "+A.d(t.$1(A.bK(w.h(h,"base"))*A.bK(w.h(h,i))))+".",k,k,k,k,k,k,k,k,k))
s.push(A.hz(k,k,k,k,u.a/52,k))
if(J.H(w.h(h,"completed"),!0))s.push(D.kXX)
v=A.a([],v)
for(r=l.a,q=1;q<=52;++q){p=A.b("Semana "+q,k,k,k,k,k,k,k,k,k)
o=A.d(t.$1(A.bK(w.h(h,"base"))*q))
n=u.u(0,q)
m=g?new B.i6i(r,q):k
v.push(A.jV(k,k,k,p,m,n,k,k,"Poupar "+o,k))}s.push(A.bd(C.T,v,C.X,C.O,4,4))
return A.G(s,C.t,k,C.i,C.l,0,C.n)},
$S:177}
B.i6h.prototype={
$0(){return this.a.ad4(null,null)},
$S:0}
B.i6l.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d)},
$S:601}
B.i6i.prototype={
$1(d){return this.a.ad4(this.b,d)},
$S:4}
B.i6s.prototype={
$1(d){return this.a.k(new B.i6r())},
$S:3}
B.i6r.prototype={
$0(){},
$S:0}
B.i6t.prototype={
$1(d){return this.a.k(new B.i6q())},
$S:3}
B.i6q.prototype={
$0(){},
$S:0}
B.i6u.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
q=r.y
if(q==null)q=A.jZp(u.c,6)
t=u.c
w=2
return A.e(A.ek(u.b,A.fn(A.v(t),A.z(t),A.S(t),0,0,0,0,0),null,q,C.bl,C.bd,A.L(2200,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null&&r.c!=null)r.k(new B.i6p(r,s))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.i6p.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.i6v.prototype={
$0(){return A.ao(this.a).a0("/goals",null,x.X)},
$S:0}
B.ifP.prototype={
$1(d){var w=this.a
w=w==null?null:w.a
return d.b===w&&d.db&&d.e==="expense"},
$S:122}
B.ifQ.prototype={
$1(d){return d.a===this.a.x},
$S:122}
B.ifU.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(d/100)},
$S:18}
B.ifR.prototype={
$1(d){var w=this.a
return w.k(new B.ifO(w,d))},
$S:5}
B.ifO.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ifS.prototype={
$1(d){return this.a.k(new B.ifN())},
$S:3}
B.ifN.prototype={
$0(){},
$S:0}
B.ifT.prototype={
$1(d){var w=this.a
return w.k(new B.ifM(w,d))},
$S:5}
B.ifM.prototype={
$0(){var w=this.b
w.toString
return this.a.y=w},
$S:0}
B.k7I.prototype={
$1(d){return this.bWm(d)},
bWm(d){var w=0,v=A.m(x.E),u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d.p($.aQ(),x.D)
q=d.p($.fD(),x.g)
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
B.k7K.prototype={
$1(d){return new B.k7J(d.p($.ag(),x.A),d)},
$S:5542}
B.k7J.prototype={
$3(d,e,f){return this.bWn(d,e,f)},
$C:"$3",
$R:3,
bWn(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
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
case 6:if(p.aK(h)!==1)throw A.K(A.ab("Registo n\xe3o alterado. Verifique as permiss\xf5es."))
case 3:r=r.gaw().e.a
r=r==null?null:r.r
if((r==null?null:r.a)!==t)throw A.K(A.ab("A conta mudou."))
return A.k(null,v)}})
return A.l($async$$3,v)},
$S:5543}
B.iA5.prototype={
$0(){return this.a.x=!0},
$S:0}
B.iA6.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iA4.prototype={
$1(d){var w=this
return new A.eJ(new B.iA3(w.a,w.b,w.c,w.d,w.e),null)},
$S:27}
B.iA3.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.b,o=r.c,n=A.bw(!0,q,!1,q,o,D.eft,q,!1,q,q,q,q,q,q,1,q,!1,q,q,q,q,q,q,q,C.B,q,C.E,q,new B.izY()),m=r.a,l=m.a,k=A.a([],x.I)
for(w=["Sa\xfade","Educa\xe7\xe3o","Habita\xe7\xe3o","Outros"],v=x.r,u=0;u<4;++u){t=w[u]
k.push(new A.aT(t,A.b(t,q,q,q,q,q,q,q,q,q),C.U,q,v))}w=r.d
v=r.e
s=x.p
k=A.c6(A.iv(q,A.G(A.a([n,A.bX(C.SL,l,!0,!1,k,q,new B.izZ(m,e),q,q,x.N),A.bw(!0,q,!1,q,w,C.K2,q,!1,q,q,q,q,C.b_,q,1,q,!1,q,q,q,q,q,q,q,C.B,q,C.E,q,new B.iA_()),A.bw(!0,q,!1,q,v,D.edy,q,!1,q,q,q,q,C.aw,q,1,q,!1,q,q,q,q,q,q,q,C.B,q,C.E,q,new B.iA0())],s),C.o,q,C.i,C.P,0,C.n),p),q,C.D,q,q,q,q,C.z)
return A.bc(A.a([A.an(!1,C.a1,q,q,!0,q,q,new B.iA1(d),q,q),A.aY(C.b7,q,new B.iA2(m,p,d,o,w,v),q)],s),q,k,q,D.lll)},
$S:31}
B.izY.prototype={
$1(d){return d==null||C.c.C(d).length===0?"Indique o documento.":null},
$S:21}
B.izZ.prototype={
$1(d){return this.b.$1(new B.izX(this.a,d))},
$S:5}
B.izX.prototype={
$0(){var w=this.b
w.toString
return this.a.a=w},
$S:0}
B.iA_.prototype={
$1(d){var w=A.cC(d==null?"":d,null)
return w==null||w<1900||w>2200?"Indique um ano entre 1900 e 2200.":null},
$S:21}
B.iA0.prototype={
$1(d){var w,v=!0
if(d!=null){w=C.c.C(d)
if(w.length!==0){v=A.al("^\\d{1,9}([,.]\\d{1,2})?$",!0,!1,!1,!1)
v=v.b.test(w)}}return v?null:"Use at\xe9 duas casas decimais, por exemplo 10,01."},
$S:21}
B.iA1.prototype={
$0(){A.a4(this.a,!1).U(null)
return null},
$S:0}
B.iA2.prototype={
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
B.iAh.prototype={
$3(d,e,f){var w=null,v=!0
if(!e)if(!this.a.x){v=this.b
v=(v==null?w:v.gdj())!==!0}if(v)v=w
else{v=this.a
v=v.gd9J(v)}return A.mg(!1,C.M,w,C.az,w,w,D.liF,w,w,w,v,w,w)},
$S:5544}
B.iAk.prototype={
$0(){return C.c6},
$S:71}
B.iAj.prototype={
$2(d,e){var w=null
return A.G(A.a([D.kP2,A.an(!1,C.jH,w,w,!0,w,w,new B.iAb(this.a),w,w)],x.p),C.o,w,C.i,C.l,0,C.n)},
$S:451}
B.iAb.prototype={
$0(){var w=this.a.gv(),v=$.kfE()
if(w.e==null)A.W(A.ab(y.b))
w.gag().a7(v)
return null},
$S:0}
B.iAi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=x.S,g=J.b7(d),f=g.ce(d,new B.iAc(),h).eO(0),e=A.E(f,A.Y(f).j("cq.E"))
C.b.a3(e,new B.iAd())
f=this.a
w=C.b.u(e,f.w)?f.w:i
g=g.aM(d,new B.iAe(w))
v=A.E(g,g.$ti.j("F.E"))
g=A.a([D.czp],x.x)
for(u=e.length,t=x.c,s=0;s<e.length;e.length===u||(0,A.t)(e),++s){r=e[s]
g.push(new A.aT(r,A.b(""+r,i,i,i,i,i,i,i,i,i),C.U,i,t))}u=x.p
h=A.a([A.iB(C.a4u,!1,!1,g,new B.iAf(f),i,w,h)],u)
if(v.length===0)h.push(D.kRg)
for(g=v.length,t=this.c,q=this.b,p=x.B,s=0;s<v.length;v.length===g||(0,A.t)(v),++s){o=v[s]
n=J.x(o)
m=A.b(A.d(n.h(o,"title")),i,i,i,i,i,A.u(q).ok.x,i,i,i)
l=A.d(n.h(o,"category"))
k=A.d(n.h(o,"year"))
if(n.h(o,"amount")==null)n=""
else{n=n.h(o,"amount")
if($.bx().a)n="\u2022\u2022\u2022\u2022"
else{j=$.dE()
if(!(typeof n=="number")){n=A.ae(A.d(n==null?"":n))
if(n==null)n=0}n=j.m(n)}n=" \xb7 "+n}h.push(new A.D(C.dU,A.G(A.a([m,A.b(l+" \xb7 "+k+n,i,i,i,i,i,i,i,i,i),new A.iV($.rm(),new B.iAg(f,t,o,q),i,i,p),C.bf],u),C.t,i,C.i,C.l,0,C.n),i))}return A.G(h,C.t,i,C.i,C.l,0,C.n)},
$S:138}
B.iAc.prototype={
$1(d){return A.d1(J.o(d,"year"))},
$S:709}
B.iAd.prototype={
$2(d,e){return C.h.X(e,d)},
$S:23}
B.iAe.prototype={
$1(d){var w=this.a
return w==null||J.H(J.o(d,"year"),w)},
$S:2}
B.iAf.prototype={
$1(d){var w=this.a
return w.k(new B.iAa(w,d))},
$S:33}
B.iAa.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.iAg.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null,p=!e,o=!0
if(p)if(!r.a.x){o=r.b
o=(o==null?q:o.gdj())!==!0}o=o?q:new B.iA7(r.a,r.c)
w=r.c
v=J.x(w)
u=A.aJ(J.H(v.h(w,"done"),!0)?C.aEH:C.aEI,q,q,q)
o=A.cw(u,A.b(J.H(v.h(w,"done"),!0)?"Reunido":"Marcar reunido",q,q,q,q,q,q,q,q,q),o,q)
v=r.b
u=v==null
t=A.cw(C.oY,D.kNY,u?q:new B.iA8(r.d,v,w,e),q)
s=!0
if(p)if(!r.a.x)p=(u?q:v.gdj())!==!0
else p=s
else p=s
return A.bd(C.T,A.a([o,t,A.ar(q,!1,q,q,q,q,q,q,q,q,C.bF,q,q,q,q,p?q:new B.iA9(r.a,r.d,w),q,q,q,q,q,"Apagar registo",q)],x.p),C.d4,C.O,0,8)},
$S:5545}
B.iA7.prototype={
$0(){var w=this.b,v=J.x(w)
return this.a.Za(A.d(v.h(w,"id")),A.R(["done",!J.H(v.h(w,"done"),!0)],x.N,x.z))},
$S:0}
B.iA8.prototype={
$0(){var w=this,v=w.b,u=A.d(J.o(w.c,"id")),t=!w.d&&v.gdj()
return A.bi7(w.a,t,u,"finlab_tax_docs",v.a)},
$S:0}
B.iA9.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=4
return A.e(N.ci8(u.b),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.e(u.a.Za(A.d(J.o(u.c,"id")),A.R(["deleted_at",new A.B(Date.now(),0,!1).bw().aa()],x.N,x.z)),$async$$0)
case 5:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.kaO.prototype={
$1(d){return new B.kaN(d)},
$S:5546}
B.kaN.prototype={
$2(d,e){return this.bWG(d,e)},
bWG(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=x.z
w=2
return A.e(u.a.n(0,$.ag(),x.A).bp("finlab_set_weekly_limit",A.R(["p_wallet_id",d,"p_amount",e],x.N,t),t),$async$$2)
case 2:return A.k(null,v)}})
return A.l($async$$2,v)},
$S:421}
B.iSB.prototype={
$0(){return this.a.y="Introduza um valor positivo com at\xe9 dois c\xeantimos."},
$S:0}
B.iSC.prototype={
$0(){var w=this.a
w.x=!0
w.y=null},
$S:0}
B.iSD.prototype={
$0(){return this.a.y="N\xe3o foi poss\xedvel guardar. O limite anterior foi conservado."},
$S:0}
B.iSE.prototype={
$0(){return this.a.x=!1},
$S:0}
B.iSH.prototype={
$0(){return C.c6},
$S:71}
B.iSG.prototype={
$2(d,e){return D.lpM},
$S:43}
B.iSF.prototype={
$1(d){var w,v,u=null,t=J.x(d)
if(!J.H(t.h(d,"configured"),!0))return D.kUk
w=A.a3(t.h(d,"currency"))
if(w==null)w="EUR"
v=new B.iSI(A.cO(u,"pt_PT",w==="EUR"?"\u20ac":w),d)
return A.G(A.a([A.b("Semana de "+A.d(t.h(d,"week_start")),u,u,u,u,u,u,u,u,u),A.b("Limite: "+A.d(v.$1("limit"))+" \xb7 Sobra anterior: "+A.d(v.$1("carry_in")),u,u,u,u,u,u,u,u,u),A.b("Dispon\xedvel: "+A.d(v.$1("available"))+" \xb7 Gasto: "+A.d(v.$1("spent")),u,u,u,u,u,u,u,u,u),A.b("Restante: "+A.d(v.$1("remaining")),u,u,u,u,u,C.aD,u,u,u),D.kXg],x.p),C.t,u,C.i,C.l,0,C.n)},
$S:197}
B.iSI.prototype={
$1(d){return $.bx().a?"\u2022\u2022\u2022\u2022":this.a.m(J.o(this.b,d))},
$S:28};(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i
w(B.b2F.prototype,"gd1O","acT",0)
v(B.bcW.prototype,"gd9J","Z9",0)
w(B.beq.prototype,"gdf7","aAG",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.mN,[B.jOL,B.jOM,B.jOO,B.jXv,B.jXw,B.ifa,B.fa7,B.fba,B.i8p,B.i8q,B.hL8,B.hL5,B.hL4,B.jaG,B.jaI,B.jaH,B.ern,B.erq,B.erx,B.erm,B.erg,B.erh,B.eri,B.erj,B.jdV,B.cub,B.cue,B.cyi,B.cyh,B.fZo,B.jIU,B.jIT,B.fYa,B.fYd,B.fYr,B.fYg,B.fYE,B.fYx,B.fYy,B.fYz,B.fYA,B.fYB,B.ecI,B.jOi,B.dqc,B.jZs,B.jZu,B.jZt,B.i6m,B.i6l,B.i6i,B.i6s,B.i6t,B.ifP,B.ifQ,B.ifU,B.ifR,B.ifS,B.ifT,B.k7I,B.k7K,B.k7J,B.iA4,B.izY,B.izZ,B.iA_,B.iA0,B.iAh,B.iAi,B.iAc,B.iAe,B.iAf,B.iAg,B.kaO,B.iSF,B.iSI])
w(A.qR,[B.jON,B.izr,B.erA,B.ery,B.cuc,B.cuf,B.cyj,B.fZp,B.fbd,B.i1I,B.jIQ,B.fYv,B.fYs,B.fYu,B.ecJ,B.dqd,B.i6n,B.i6k,B.iA3,B.iAj,B.iAd,B.kaN,B.iSG])
v(B.aMp,A.am2)
w(A.at,[B.a9Y,B.dNk])
w(A.U,[B.a0p,B.al8,B.aMo,B.aWx,B.amj])
w(A.ac,[B.bVI,B.bOr,B.bTc,B.c7x,B.bY6])
w(A.p1,[B.fCf,B.fa5,B.fa6,B.fa8,B.izs,B.izq,B.izt,B.izp,B.i8k,B.i8l,B.i8m,B.i8n,B.i8o,B.i8r,B.i8s,B.i8t,B.hL6,B.hL7,B.err,B.ers,B.ero,B.erp,B.erv,B.erw,B.erz,B.ert,B.eru,B.erk,B.erl,B.cua,B.cud,B.cu9,B.cyk,B.fbc,B.fbb,B.i1H,B.i1G,B.fYe,B.fYf,B.fYb,B.fYc,B.fYm,B.fYn,B.fYo,B.fYl,B.fYp,B.fYk,B.fYq,B.fYj,B.fYt,B.fYh,B.fYi,B.fYw,B.fYC,B.fYD,B.ecK,B.ecH,B.dqb,B.dqe,B.dqa,B.i6f,B.i6g,B.i6o,B.i6j,B.i6h,B.i6r,B.i6q,B.i6u,B.i6p,B.i6v,B.ifO,B.ifN,B.ifM,B.iA5,B.iA6,B.izX,B.iA1,B.iA2,B.iAk,B.iAb,B.iAa,B.iA7,B.iA8,B.iA9,B.iSB,B.iSC,B.iSD,B.iSE,B.iSH])
w(A.av,[B.brT,B.b5A])
v(B.c9N,A.a_K)
w(A.tY,[B.aO8,B.aOa,B.aON,B.aOF,B.aOA,B.aJt,B.aQA,B.aWP,B.aWQ,B.aY0,B.aYG,B.b_l])
w(A.uI,[B.b2F,B.bTb,B.cbq,B.c8y,B.c2q,B.bOs,B.bY5,B.c88,B.c89,B.c9S,B.bcW,B.beq])
w(A.BJ,[B.blm,B.bm4,B.bLk,B.bA3])})()
A.pr(b.typeUniverse,JSON.parse('{"a0p":{"U":[],"q":[],"w":[]},"bVI":{"ac":["a0p"]},"aO8":{"U":[],"q":[],"w":[]},"aOa":{"U":[],"q":[],"w":[]},"aON":{"U":[],"q":[],"w":[]},"aOF":{"U":[],"q":[],"w":[]},"aOA":{"U":[],"q":[],"w":[]},"brT":{"av":[],"q":[],"w":[]},"c9N":{"cI":[]},"b2F":{"ac":["aO8"]},"bTb":{"ac":["aOa"]},"cbq":{"ac":["aON"]},"c8y":{"ac":["aOF"]},"c2q":{"ac":["aOA"]},"aJt":{"U":[],"q":[],"w":[]},"al8":{"U":[],"q":[],"w":[]},"bOs":{"ac":["aJt"]},"bOr":{"ac":["al8"]},"blm":{"U":[],"q":[],"w":[]},"bm4":{"U":[],"q":[],"w":[]},"aMo":{"U":[],"q":[],"w":[]},"aWx":{"U":[],"q":[],"w":[]},"b5A":{"av":[],"q":[],"w":[]},"bTc":{"ac":["aMo"]},"c7x":{"ac":["aWx"]},"aQA":{"U":[],"q":[],"w":[]},"amj":{"U":[],"q":[],"w":[]},"bY5":{"ac":["aQA"]},"bY6":{"ac":["amj"]},"bLk":{"U":[],"q":[],"w":[]},"bA3":{"U":[],"q":[],"w":[]},"aWP":{"U":[],"q":[],"w":[]},"c88":{"ac":["aWP"]},"aWQ":{"U":[],"q":[],"w":[]},"aY0":{"U":[],"q":[],"w":[]},"c89":{"ac":["aWQ"]},"c9S":{"ac":["aY0"]},"aYG":{"U":[],"q":[],"w":[]},"bcW":{"ac":["aYG"]},"b_l":{"U":[],"q":[],"w":[]},"beq":{"ac":["b_l"]}}'))
var y={b:'Cannot use "ref" after the widget was disposed.'}
var x=(function rtii(){var w=A.aB
return{m:w("aZ<h<J<f,@>>>"),Q:w("aZ<h<jq>>"),b:w("aZ<J<f,@>>"),k:w("B"),r:w("aT<f>"),c:w("aT<r>"),_:w("O<~>(f,J<f,@>,Q)"),j:w("O<~>(f,f?,J<f,@>)"),o:w("O<~>(f,r?,Q?)"),u:w("O<~>(f,f)"),I:w("P<aT<f>>"),x:w("P<aT<r>>"),R:w("P<bW>"),t:w("P<J<f,@>>"),v:w("P<mR>"),T:w("P<+(B,f)>"),M:w("P<+(f,f,Z,f?)>"),s:w("P<f>"),p:w("P<q>"),n:w("P<C>"),Y:w("P<r>"),U:w("P<cI?>"),w:w("d8<aub>"),E:w("h<J<f,@>>"),a:w("h<@>"),P:w("J<f,@>"),f:w("J<@,@>"),N:w("f"),A:w("pl"),C:w("bJz"),O:w("cx<f>"),B:w("iV<Q>"),V:w("M<bW>"),l:w("q"),q:w("yv"),y:w("Q"),z:w("@"),S:w("r"),X:w("at?"),g:w("yl?"),D:w("hZ?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bGD=new B.aJt(null)
D.bKq=new B.blm(null)
D.bSI=new B.bm4(null)
D.dho=new B.aO8(null)
D.dhq=new B.aOa(null)
D.di6=new B.aON(null)
D.dhZ=new B.aOF(null)
D.dhU=new B.aOA(null)
D.hSv=w([D.dho,D.dhq,D.di6,D.dhZ,D.dhU],x.p)
D.kwk=new A.mG(null,D.hSv,null,null)
D.dc1=new I.Ge(D.kwk,null)
D.cTs=new A.cu(1,C.ao,D.dc1,null)
D.h3d=w([M.CE,D.cTs],x.p)
D.c1X=new A.h_(C.z,C.i,C.l,C.o,null,C.n,null,0,D.h3d,null)
D.cw8=new B.aMo(null)
D.PP=new B.aMp(0,"paid")
D.cwb=new B.aMp(1,"doesNotAmortize")
D.cwc=new B.aMp(2,"horizonExceeded")
D.czp=new A.aT(null,C.a4u,C.U,null,x.c)
D.kXK=new A.n("Introduzir um valor",null,null,null,null,null,null,null,null,null,null)
D.czJ=new A.aT(null,D.kXK,C.U,null,x.r)
D.ayI=new A.bo(0,10,0,10)
D.dcm=new K.dM("Datas indicativas. Confirme no Portal das Finan\xe7as.",!1,null,null)
D.ebe=new B.aQA(null)
D.ebt=new A.ax(null,null,null,"Recebimento assinalado (opcional, AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ebO=new A.ax(null,null,null,"Data prevista (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.edf=new A.ax(null,null,null,"Classe de ativos",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.edy=new A.ax(null,null,null,"Valor em euros (opcional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eft=new A.ax(null,null,null,"Documento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehC=new A.ax(null,null,null,"Alvo (%)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ei0=new A.ax(null,null,null,"Avalia\xe7\xe3o (AAAA-MM-DD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ej6=new A.ax(null,null,null,"Despesa a simular",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejZ=new A.ax(null,null,null,"Tipo de rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekD=new A.ax(null,null,null,"Origem do rendimento",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.jMI=new A.p(C.nU,"Contas e d\xedvidas")
D.jpM=new A.p(C.dA,"Impostos e patrim\xf3nio")
D.jnk=new A.p(C.oR,"Procurar")
D.jhG=new A.p(C.hS,"Prefer\xeancias")
D.heV=w([S.anF,D.jMI,D.jpM,D.jnk,D.jhG],A.aB("P<+(ah,f)>"))
D.lgY=new A.n("Semanal",null,null,null,null,null,null,null,null,null,null)
D.cy8=new A.aT("weekly",D.lgY,C.U,null,x.r)
D.cxZ=new A.aT("monthly",C.a4f,C.U,null,x.r)
D.cyw=new A.aT("yearly",C.byr,C.U,null,x.r)
D.hUF=w([D.cy8,D.cxZ,D.cyw],x.I)
D.iSP=new B.bA3(null)
D.j3u=new A.D(C.bL,C.hJ,null)
D.l4I=new A.n("Preencha d\xedvida, TAN e presta\xe7\xe3o para comparar.",null,null,null,null,null,null,null,null,null,null)
D.j52=new A.D(C.m1,D.l4I,null)
D.kb0=new B.aWx(null)
D.kmT=new B.aWP(null)
D.kmU=new B.aWQ(null)
D.ldZ=new A.n("N\xe3o foi poss\xedvel confirmar a grava\xe7\xe3o. Atualize e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksH=new A.d5(D.ldZ,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.loC=new A.n("N\xe3o foi poss\xedvel abrir a cobran\xe7a. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.ksW=new A.d5(D.loC,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.leV=new A.n("N\xe3o foi poss\xedvel abrir este movimento. Atualize os dados e tente novamente.",null,null,null,null,null,null,null,null,null,null)
D.kty=new A.d5(D.leV,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l3m=new A.n("Crie primeiro um cofre no Est\xfadio 2.",null,null,null,null,null,null,null,null,null,null)
D.ktJ=new A.d5(D.l3m,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l6h=new A.n("N\xe3o foi poss\xedvel guardar. O registo n\xe3o foi dado como conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.ktS=new A.d5(D.l6h,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lep=new A.n("N\xe3o foi guardado. Os dados podem ter mudado ou faltar permiss\xe3o. Atualize antes de tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.ku8=new A.d5(D.lep,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lgA=new A.n("N\xe3o foi guardado. Atualize: pode existir uma altera\xe7\xe3o concorrente ou falta de permiss\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kub=new A.d5(D.lgA,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kOs=new A.n("Limite semanal guardado.",null,null,null,null,null,null,null,null,null,null)
D.kud=new A.d5(D.kOs,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kUw=new A.n("Regra criada. Cada despesa nova arredonda ao euro e a diferen\xe7a vai para o cofre.",null,null,null,null,null,null,null,null,null,null)
D.kum=new A.d5(D.kUw,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kuC=new B.aY0(null)
D.kzq=new B.aYG(null)
D.kKj=new A.n("Remover previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.kLF=new A.n("Sem cart\xf5es com d\xedvida nos dados dispon\xedveis.",null,null,null,null,null,null,null,null,null,null)
D.kLL=new A.n("N\xe3o foi poss\xedvel confirmar a sequ\xeancia. N\xe3o foi assumido zero.",null,null,null,null,null,null,null,null,null,null)
D.kMi=new A.n("O refor\xe7o mensal mant\xe9m o mesmo valor nominal. Valores aproximados; n\xe3o incluem impostos, comiss\xf5es, pens\xe3o p\xfablica, volatilidade nem retiradas. N\xe3o \xe9 calculada uma taxa de retirada segura.",null,null,null,null,null,null,null,null,null,null)
D.kNY=new A.n("Ficheiros",null,null,null,null,null,null,null,null,null,null)
D.kP2=new A.n("N\xe3o foi poss\xedvel ler os documentos. Os dados n\xe3o foram tratados como uma pasta vazia.",null,null,null,null,null,null,null,null,null,null)
D.kPI=new A.n("N\xe3o foi poss\xedvel ler as despesas guardadas. Pode simular um valor manual.",null,null,null,null,null,null,null,null,null,null)
D.kRg=new A.n("Sem documentos neste ano.",null,null,null,null,null,null,null,null,null,null)
D.kRj=new A.n("Conferir cobran\xe7a",null,null,null,null,null,null,null,null,null,null)
D.kRV=new A.n("Tr\xeas meses anteriores",null,null,null,null,null,null,null,null,null,null)
D.kST=new A.n("Faltam taxas: a ordem das taxas conhecidas \xe9 parcial. N\xe3o \xe9 poss\xedvel confirmar o primeiro cart\xe3o a pagar sem essa informa\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.kTm=new A.n("N\xe3o foi poss\xedvel confirmar o calend\xe1rio. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kU9=new A.n("N\xe3o foi poss\xedvel conferir comiss\xf5es. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.kUk=new A.n("Defina o primeiro limite semanal.",null,null,null,null,null,null,null,null,null,null)
D.kV6=new A.n("Demonstra\xe7\xe3o \u2014 sem movimentos reais.",null,null,null,null,null,null,null,null,null,null)
D.kVQ=new A.n("Nenhuma categoria acima de metade do or\xe7amento antes de metade do m\xeas.",null,null,null,null,null,null,null,null,null,null)
D.kVZ=new A.n("Preencha poupan\xe7a, anos, rentabilidade e infla\xe7\xe3o para simular.",null,null,null,null,null,null,null,null,null,null)
D.kWt=new A.n("Fonte: previs\xf5es manuais. Recebimento assinalado n\xe3o significa movimento banc\xe1rio conciliado.",null,null,null,null,null,null,null,null,null,null)
D.kXg=new A.n("A sobra s\xf3 fica definitiva ao fechar a semana; altera\xe7\xf5es nos movimentos atualizam o c\xe1lculo.",null,null,null,null,null,null,null,null,null,null)
D.kXX=new A.n("Desafio conclu\xeddo.",null,null,null,null,null,null,null,null,null,null)
D.l_s=new A.n("Remover previs\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.l_M=new A.n("Remover classe",null,null,null,null,null,null,null,null,null,null)
D.l1E=new A.n("Criar a regra",null,null,null,null,null,null,null,null,null,null)
D.lbu=new A.n("N\xe3o foi poss\xedvel verificar. O estado n\xe3o foi considerado correto.",null,null,null,null,null,null,null,null,null,null)
D.lce=new A.n("Dados guardados: confirme d\xedvidas e taxas atuais antes de decidir.",null,null,null,null,null,null,null,null,null,null)
D.lcr=new A.n("Para que cofre vai o arredondamento?",null,null,null,null,null,null,null,null,null,null)
D.leg=new A.n("Come\xe7ar o desafio",null,null,null,null,null,null,null,null,null,null)
D.lff=new A.n("A despesa escolhida deixou de estar dispon\xedvel nesta carteira. Escolha novamente.",null,null,null,null,null,null,null,null,null,null)
D.liF=new A.n("Adicionar documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.ljK=new A.n("Demonstra\xe7\xe3o \u2014 n\xfameros fict\xedcios.",null,null,null,null,null,null,null,null,null,null)
D.lll=new A.n("Documento do IRS",null,null,null,null,null,null,null,null,null,null)
D.llm=new A.n("N\xe3o foi poss\xedvel consultar d\xedvidas e taxas. N\xe3o foi criada uma prioridade.",null,null,null,null,null,null,null,null,null,null)
D.llB=new A.n("Assinalar recebimento n\xe3o cria nem concilia um movimento banc\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.lnh=new A.n("Tr\xeas meses seguintes",null,null,null,null,null,null,null,null,null,null)
D.lni=new A.n("N\xe3o foi poss\xedvel confirmar a aloca\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)
D.lnp=new A.n("Remover classe do plano?",null,null,null,null,null,null,null,null,null,null)
D.lnH=new A.n("Sem liga\xe7\xe3o: resultado guardado. Atualize antes de confirmar a integridade.",null,null,null,null,null,null,null,null,null,null)
D.lnK=new A.n("Aten\xe7\xe3o: h\xe1 classes com desvio superior a 5 pontos percentuais.",null,C.aD,null,null,null,null,null,null,null,null)
D.lnZ=new A.n("Editar previs\xe3o",null,null,null,null,null,null,null,null,null,null)
D.lpl=new A.n("Estimativa: confirme no contrato a TAN e como o banco calcula o m\xednimo. N\xe3o constitui ordem de pagamento.",null,null,null,null,null,null,null,null,null,null)
D.lpM=new A.n("Or\xe7amento indispon\xedvel. N\xe3o foi assumida uma sobra de zero.",null,null,null,null,null,null,null,null,null,null)
D.lql=new A.n("Editar classe",null,null,null,null,null,null,null,null,null,null)
D.lre=new A.n("N\xe3o foram identificadas comiss\xf5es nos registos consultados; isto n\xe3o confirma aus\xeancia de encargos no banco.",null,null,null,null,null,null,null,null,null,null)
D.lsb=new A.n("S\xe9ries de cobran\xe7as nos \xfaltimos 180 dias. Atualize ap\xf3s importar ou corrigir movimentos.",null,null,null,null,null,null,null,null,null,null)
D.lt_=new A.n("Sem eventos registados neste per\xedodo; n\xe3o prova aus\xeancia de rendimentos futuros.",null,null,null,null,null,null,null,null,null,null)
D.luC=new A.n("N\xe3o foi poss\xedvel ler o desafio. O progresso n\xe3o foi reposto a zero.",null,null,null,null,null,null,null,null,null,null)
D.lwo=new A.n("Aguarda leitura do or\xe7amento mensal no servidor.",null,null,null,null,null,null,null,null,null,null)
D.lxi=new A.n("Fonte: valores manuais. Confirme datas e montantes; n\xe3o s\xe3o cota\xe7\xf5es atuais.",null,null,null,null,null,null,null,null,null,null)
D.ly2=new A.n("Gerir objetivos guardados",null,null,null,null,null,null,null,null,null,null)
D.ly8=new A.n("Est\xfadio financeiro 10",null,null,null,null,null,null,null,null,null,null)
D.lCI=new A.cx("allocation-date",x.O)
D.lCK=new A.cx("allocation-value",x.O)
D.lCN=new A.cx("income-amount",x.O)
D.lCP=new A.cx("income-date",x.O)
D.lCO=new A.cx("income-name",x.O)
D.lCQ=new A.cx("allocation-name",x.O)
D.lCS=new A.cx("income-received",x.O)
D.lD1=new A.cx("allocation-target",x.O)
D.lDs=new B.bLk(null)
D.lDN=new B.b_l(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"lYY","kdx",()=>A.aM("dd/MM/yyyy",null))
w($,"m4C","ke8",()=>C.a2.$1$1(new B.jaG(),x.P))
w($,"m4D","l_7",()=>A.dr(new B.jaI(),x._))
w($,"m5g","kec",()=>C.a2.$1$1(new B.jdV(),x.P))
w($,"m9W","keQ",()=>C.a2.dL(0,new B.jIQ(),x.P,x.N))
w($,"m9Y","l0c",()=>A.dr(new B.jIU(),x._))
w($,"mbX","kf8",()=>C.a2.$1$1(new B.jOi(),x.P))
w($,"mdX","kfz",()=>C.a2.$1$1(new B.jZs(),x.P))
w($,"mdY","l0T",()=>A.dr(new B.jZu(),x.o))
w($,"mdZ","kvp",()=>$.Fx())
w($,"meO","kfE",()=>C.a2.$1$1(new B.k7I(),x.E))
w($,"meP","l18",()=>A.dr(new B.k7K(),x.j))
w($,"mge","l1u",()=>A.dr(new B.kaO(),x.u))})()};
(a=>{a["74AiFGCR5fC9HrBe32TxIoqK8Bw="]=a.current})($__dart_deferred_initializers__);