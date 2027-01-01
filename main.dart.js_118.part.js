((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kLb(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bh(w.h(d,"lat"))
if(v==null)v=r
u=B.bh(w.h(d,"lon"))
if(u==null)u=r
t=B.aW(B.e(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bS()
w=B.bh(w.h(d,"alt"))
return new A.ajR(v,u,s,w==null?r:w,r)},
kTp(d,e,f,g){var w=new A.jxM(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lAK(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kTp(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.bz(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kuo(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lGb(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lMW(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lP_(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b2y
w=B.U(d).j("a1<1,C>")
v=new B.a1(d,new A.k09(),w).aW(0,C.jn)
u=new B.a1(d,new A.k0a(),w).aW(0,C.fw)
t=new B.a1(d,new A.k0b(),w).aW(0,C.jn)
s=new B.a1(d,new A.k0c(),w).aW(0,C.fw)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b2y
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b9E(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajR:function ajR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jxM:function jxM(){},
k09:function k09(){},
k0a:function k0a(){},
k0b:function k0b(){},
k0c:function k0c(){},
kMe(d){return new A.a5_(d,null)},
lqb(){return new A.a50(null)},
a5_:function a5_(d,e){this.d=d
this.a=e},
bbH:function bbH(d,e,f){this.a=d
this.b=e
this.c=f},
bf1:function bf1(d,e,f,g,h,i,j,k){var _=this
_.w="ginasio"
_.x=null
_.y=d
_.z=e
_.Q=f
_.as=g
_.at=h
_.ax=i
_.ay=j
_.ch=k
_.CW="manual"
_.cx=!0
_.cy=!1
_.d=$
_.c=_.a=null},
iYl:function iYl(d){this.a=d},
iYm:function iYm(d){this.a=d},
iYo:function iYo(d){this.a=d},
iYp:function iYp(d){this.a=d},
iYk:function iYk(){},
iYi:function iYi(d){this.a=d},
iYj:function iYj(d){this.a=d},
iYn:function iYn(d,e,f){this.a=d
this.b=e
this.c=f},
iYv:function iYv(d){this.a=d},
iYu:function iYu(d,e){this.a=d
this.b=e},
iYw:function iYw(d){this.a=d},
iYt:function iYt(){},
iYx:function iYx(d){this.a=d},
iYs:function iYs(d,e){this.a=d
this.b=e},
iYy:function iYy(d,e){this.a=d
this.b=e},
iYr:function iYr(d,e){this.a=d
this.b=e},
iYz:function iYz(d){this.a=d},
iYq:function iYq(d){this.a=d},
aA9:function aA9(d,e){this.c=d
this.a=e},
c8h:function c8h(){this.d=!1
this.c=this.a=null},
i57:function i57(d){this.a=d},
i56:function i56(d){this.a=d},
c8m:function c8m(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i5a:function i5a(d,e,f){this.a=d
this.b=e
this.c=f},
a50:function a50(d){this.a=d},
bf2:function bf2(d,e){var _=this
_.w="caminhada"
_.y=_.x=!1
_.z=null
_.Q=d
_.as=null
_.at=e
_.ax=0
_.CW=_.ch=_.ay=null
_.cx=!1
_.d=$
_.c=_.a=null},
iYB:function iYB(d){this.a=d},
iYC:function iYC(d){this.a=d},
iYI:function iYI(d){this.a=d},
iYJ:function iYJ(d){this.a=d},
iYH:function iYH(d,e){this.a=d
this.b=e},
iYK:function iYK(d){this.a=d},
iYG:function iYG(){},
iYL:function iYL(d){this.a=d},
iYD:function iYD(d){this.a=d},
iYE:function iYE(d){this.a=d},
iYF:function iYF(d){this.a=d},
iYA:function iYA(){},
iYO:function iYO(d){this.a=d},
iYN:function iYN(d,e){this.a=d
this.b=e},
iYP:function iYP(d){this.a=d},
iYM:function iYM(d){this.a=d},
bu_:function bu_(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cYt:function cYt(d,e){this.a=d
this.b=e},
cYu:function cYu(d){this.a=d},
aNQ:function aNQ(d,e){this.a=d
this.b=e},
aCV:function aCV(d,e){this.a=d
this.$ti=e},
aYy:function aYy(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
e_m:function e_m(d,e){this.a=d
this.b=e},
e_l:function e_l(d){this.a=d},
IX:function IX(d,e){this.a=d
this.b=e},
bYl:function bYl(){},
kKt(d){var w=Math.sin(A.ksm(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
ksm(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cGW:function cGW(){},
cGX:function cGX(){},
cSA:function cSA(){},
dEX:function dEX(){},
dEZ:function dEZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dZg:function dZg(){},
iKA:function iKA(){},
lgD(d,e,f,g){var w=e/2
return new A.aRz(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kor(d,e,f,g){return new A.aRz(e,f,d,g,(d+g)/2,Math.abs(d-g))},
lgE(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kor(u,s,t,v)},
aRz:function aRz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aRA:function aRA(d,e){this.a=d
this.b=e},
lh8(d,e,f,g,h){var w
A:{if(D.a0l===h){w=new A.bxF(h,d)
break A}if(D.a0m===h){w=new A.bxD(h,d)
break A}if(D.a0o===h){w=new A.bxK(h,d)
break A}if(D.bci===h||D.a0k===h||D.bcg===h||D.ak_===h||D.a0p===h||D.i2j===h){w=new A.aS8(f,h,d)
break A}w=null
break A}return w},
uh:function uh(d,e){this.a=d
this.b=e},
r6:function r6(){},
bxL:function bxL(){},
aSd:function aSd(d,e){this.a=d
this.b=e},
aSc:function aSc(d,e){this.a=d
this.b=e},
aS7:function aS7(d,e){this.a=d
this.b=e},
aS8:function aS8(d,e,f){this.f=d
this.a=e
this.b=f},
awB:function awB(d,e){this.a=d
this.b=e},
aS9:function aS9(d,e){this.a=d
this.b=e},
bxF:function bxF(d,e){this.a=d
this.b=e},
bxG:function bxG(d,e){this.a=d
this.b=e},
bxH:function bxH(d,e){this.a=d
this.b=e},
aS6:function aS6(d,e){this.a=d
this.b=e},
bxD:function bxD(d,e){this.a=d
this.b=e},
bxK:function bxK(d,e){this.a=d
this.b=e},
bxE:function bxE(d,e){this.a=d
this.b=e},
aS5:function aS5(d,e){this.a=d
this.b=e},
bxJ:function bxJ(d,e,f){this.f=d
this.a=e
this.b=f},
aSb:function aSb(d,e){this.a=d
this.b=e},
aSa:function aSa(d,e){this.a=d
this.b=e},
bxI:function bxI(d,e){this.a=d
this.b=e},
kNg(d,e,f){return new A.an6(null,d,e,new B.e8(B.a([],x.A),x.X),new B.uX(B.I(x.M,x.S),x.B),0,f.j("an6<0>"))},
lrB(d,e){return new A.aFA(null,d,e,new B.e8(B.a([],x.A),x.X),new B.uX(B.I(x.M,x.S),x.B),0)},
kN7(d,e,f){return new A.b5J(null,d,e,new B.e8(B.a([],x.A),x.X),new B.uX(B.I(x.M,x.S),x.B),0,f.j("b5J<0>"))},
lh9(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
amB:function amB(){},
an6:function an6(d,e,f,g,h,i,j){var _=this
_.aEj$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cj$=i
_.$ti=j},
aFA:function aFA(d,e,f,g,h,i){var _=this
_.aEj$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cj$=i},
b5J:function b5J(d,e,f,g,h,i,j){var _=this
_.aEj$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cj$=i
_.$ti=j},
aeF:function aeF(d,e,f){this.c=d
this.d=e
this.a=f},
aSe:function aSe(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=e
_.f=$
_.r=!1
_.x=_.w=0
_.ax=_.at=_.as=_.Q=_.z=_.y=!1
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=$
_.k2=f
_.ok=_.k4=_.k3=0
_.p1=null
_.p3=_.p2=$
_.p4=g
_.R8=h
_.RG=i
_.rx=j
_.ry=k
_.to=l
_.y2=_.y1=_.xr=_.x2=_.x1=$
_.ky$=m
_.dD$=n
_.c=_.a=null},
djE:function djE(){},
dje:function dje(d){this.a=d},
djf:function djf(d){this.a=d},
djg:function djg(d){this.a=d},
djh:function djh(d){this.a=d},
dji:function dji(d){this.a=d},
djj:function djj(d,e){this.a=d
this.b=e},
djd:function djd(){},
djk:function djk(d){this.a=d},
djl:function djl(d,e){this.a=d
this.b=e},
djc:function djc(){},
djm:function djm(d){this.a=d},
djn:function djn(d){this.a=d},
djD:function djD(d){this.a=d},
djA:function djA(d){this.a=d},
djC:function djC(d,e,f){this.a=d
this.b=e
this.c=f},
djB:function djB(d,e,f){this.a=d
this.b=e
this.c=f},
djx:function djx(d,e,f){this.a=d
this.b=e
this.c=f},
djy:function djy(d,e){this.a=d
this.b=e},
djz:function djz(d,e){this.a=d
this.b=e},
djt:function djt(){},
djv:function djv(d,e){this.a=d
this.b=e},
dju:function dju(d,e){this.a=d
this.b=e},
djw:function djw(d,e){this.a=d
this.b=e},
djq:function djq(d,e){this.a=d
this.b=e},
djr:function djr(d,e){this.a=d
this.b=e},
djs:function djs(d,e){this.a=d
this.b=e},
djp:function djp(d,e,f){this.a=d
this.b=e
this.c=f},
djo:function djo(d){this.a=d},
b6X:function b6X(){},
bfP:function bfP(){},
bg4:function bg4(){},
cgd:function cgd(){},
aUO:function aUO(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bdd:function bdd(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iBK:function iBK(){},
bDq:function bDq(){this.a=null},
aBD:function aBD(d,e){this.a=d
this.b=e},
bHl:function bHl(d){this.a=d},
kHb(d,e,f,g){return new A.bxN(f,d,g,e)},
bxN:function bxN(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aSh:function aSh(d,e){this.c=d
this.a=e},
c_n:function c_n(){var _=this
_.c=_.a=_.e=_.d=null},
hss:function hss(d,e){this.a=d
this.b=e},
hst:function hst(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hsu:function hsu(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
b8q:function b8q(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2Q$=h
_.dvQ$=i
_.a=j
_.$ti=k},
hNd:function hNd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hNf:function hNf(d,e,f){this.a=d
this.b=e
this.c=f},
hNe:function hNe(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ah0:function ah0(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
ah1:function ah1(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b8p:function b8p(d,e,f,g,h){var _=this
_.b2N$=d
_.b2O$=e
_.b2P$=f
_.bFS$=g
_.c=_.a=null
_.$ti=h},
hNa:function hNa(d,e){this.a=d
this.b=e},
hNb:function hNb(d,e){this.a=d
this.b=e},
hN9:function hN9(d){this.a=d},
hNc:function hNc(d,e){this.a=d
this.b=e},
Fg:function Fg(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b8r:function b8r(){},
bg8:function bg8(){},
bg9:function bg9(){},
bga:function bga(){},
bgd:function bgd(){},
brV:function brV(){},
cU0:function cU0(d,e){this.a=d
this.b=e},
al8:function al8(d,e){this.a=d
this.b=e},
aQe:function aQe(){},
buN:function buN(){},
a33:function a33(){},
dEY:function dEY(){},
bDF:function bDF(){},
eea(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lpH(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.eea(p,o,t,t,r,q),k=A.eea(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ee9(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.eea(v,u,t,t,r,q)
o=u
p=v}else{k=A.eea(v,u,t,t,r,q)
m=u
n=v}}},
dYM:function dYM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dYN:function dYN(d,e){this.a=d
this.b=e},
hLH:function hLH(){},
ee9:function ee9(d,e){this.a=d
this.b=e},
bIy:function bIy(){},
duV:function duV(d,e){this.a=d
this.b=e},
awN:function awN(d,e){this.c=d
this.a=e},
K7:function K7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bdx:function bdx(){this.c=this.a=null},
iF_:function iF_(){},
iF0:function iF0(d){this.a=d},
kKZ(d,e,f){return new A.ehA(B.I(x.S,x.dT),d,f,e)},
e2L:function e2L(){},
ehA:function ehA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ehB:function ehB(d,e){this.a=d
this.b=e},
e2M:function e2M(){},
al9:function al9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uv:function uv(d,e,f){this.c=d
this.a=e
this.b=f},
bJC:function bJC(d,e){this.a=d
this.b=e},
e2N:function e2N(){},
Qv:function Qv(){},
lnI(d,e,f,g,h,i,j,k){return new A.wg(j.a32(new A.e3_(k),new A.e30()),k,e,h,i,j,f,d,g,$.a3())},
wg:function wg(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=!1
_.b=d
_.c=!1
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=!1
_.ay=_.ax=_.at=_.as=null
_.ch=$
_.p2$=0
_.p3$=m
_.R8$=_.p4$=0},
e30:function e30(){},
e3_:function e3_(d){this.a=d},
e33:function e33(d){this.a=d},
e32:function e32(d){this.a=d},
e38:function e38(d,e){this.a=d
this.b=e},
e34:function e34(d){this.a=d},
e37:function e37(d,e){this.a=d
this.b=e},
e36:function e36(d){this.a=d},
e35:function e35(d){this.a=d},
e2Z:function e2Z(d){this.a=d},
e2Y:function e2Y(d,e){this.a=d
this.b=e},
e2X:function e2X(d){this.a=d},
e31:function e31(){},
e2O:function e2O(d,e,f){this.a=d
this.b=e
this.c=f},
e2S:function e2S(){},
e2T:function e2T(){},
e2U:function e2U(d,e){this.a=d
this.b=e},
e2R:function e2R(d){this.a=d},
e2P:function e2P(){},
e2Q:function e2Q(){},
e2V:function e2V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2W:function e2W(d){this.a=d},
aZm:function aZm(d,e){this.a=d
this.b=e},
bFY:function bFY(d,e){this.a=d
this.b=e},
cT8:function cT8(d,e){this.a=d
this.b=e},
aZn:function aZn(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bdw:function bdw(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.ky$=e
_.dD$=f
_.c=_.a=null},
iEZ:function iEZ(){},
iEW:function iEW(d,e){this.a=d
this.b=e},
iEX:function iEX(d,e){this.a=d
this.b=e},
iEY:function iEY(d){this.a=d},
iEQ:function iEQ(d,e){this.a=d
this.b=e},
iER:function iER(d,e,f){this.a=d
this.b=e
this.c=f},
iES:function iES(d){this.a=d},
iEU:function iEU(d){this.a=d},
iET:function iET(d){this.a=d},
iEV:function iEV(){},
bgz:function bgz(){},
bJD:function bJD(){},
e39:function e39(d){this.a=d},
cxj:function cxj(){},
bQH:function bQH(){},
cMp:function cMp(){},
lEg(d,e){var w,v={},u=new B.cb($.cr,x.fg),t=new B.bd4(u,x.f5),s=new A.hGp(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slA(d.w.h3(new A.jqO(v,s,e,t,w),!0,new A.jqP(s,t),t.gb0Q()))
return u},
jqO:function jqO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jqP:function jqP(d,e){this.a=d
this.b=e},
hGp:function hGp(d){this.a=d
this.b=0
this.c=null},
W3:function W3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dqL:function dqL(d){this.a=d},
dqM:function dqM(d){this.a=d},
dqN:function dqN(d,e){this.a=d
this.b=e},
dqH:function dqH(d){this.a=d},
dqI:function dqI(d){this.a=d},
dqG:function dqG(d){this.a=d},
dqJ:function dqJ(d,e,f){this.a=d
this.b=e
this.c=f},
dqK:function dqK(d){this.a=d},
dqF:function dqF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dqO:function dqO(d,e,f){this.f=d
this.r=e
this.a=f},
kPd(d){return new B.mW(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kE4(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kPd(new B.ad(u,t).jg(0,e))
v=A.db4(w,w)}else{u=A.kPd(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.db4(u,new B.mW(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.jbX))}return new A.atj(v,f)},
e3a:function e3a(){},
brn:function brn(d){this.a=d},
atj:function atj(d,e){this.b=d
this.a=e},
cMr:function cMr(d){this.a=d},
bJE:function bJE(d){this.a=d},
ajL:function ajL(d,e){this.a=d
this.b=e},
bJF:function bJF(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e3b:function e3b(d,e,f){this.a=d
this.b=e
this.c=f},
Hw:function Hw(d){this.a=d},
e3c:function e3c(){},
djb(d,e,f,g,h,i,j,k){return new A.VQ(e,g,f,d,k,i,h,j)},
kH9(d){return new A.VQ(D.OV,null,null,D.Th,13,0,D.bxh,null)},
lh7(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VQ:function VQ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cy9:function cy9(){},
ecG:function ecG(){},
cya:function cya(){},
cWq:function cWq(d,e,f){this.a=d
this.b=e
this.c=f},
cWs:function cWs(d,e){this.a=d
this.b=e},
cWt:function cWt(d){this.a=d},
cWr:function cWr(d){this.a=d},
aS4:function aS4(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5M:function a5M(d,e,f){this.a=d
this.b=e
this.c=f},
a28(d,e){var w=B.cd(d,e,x.gY)
return w==null?null:w.w},
aeE:function aeE(d,e,f){this.w=d
this.b=e
this.a=f},
cWL:function cWL(d,e,f){this.a=d
this.b=e
this.c=f},
amo:function amo(d,e){this.a=d
this.b=e},
cHS:function cHS(d,e){this.a=d
this.b=e},
cHQ:function cHQ(){},
kGm(d,e){return 0.002777777777777778*e.e*d},
bwd:function bwd(d){this.a=d},
bwO:function bwO(){},
awC:function awC(d,e){this.e=d
this.dx=e},
aPr:function aPr(d,e,f){this.c=d
this.d=e
this.a=f},
bWA:function bWA(d,e,f){var _=this
_.d=!1
_.e=$
_.ky$=d
_.dD$=e
_.or$=f
_.c=_.a=null},
fFa:function fFa(d){this.a=d},
fF9:function fF9(d,e){this.a=d
this.b=e},
fF8:function fF8(d,e){this.a=d
this.b=e},
fF7:function fF7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfH:function bfH(){},
bfI:function bfI(){},
db4(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bwb(new B.mW(s,v,t),new B.mW(r,u,t))},
bwb:function bwb(d,e){this.a=d
this.b=e},
ds6:function ds6(d,e,f){this.a=d
this.b=e
this.c=f},
ds7:function ds7(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cpZ:function cpZ(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cpY:function cpY(){},
cXC:function cXC(){},
bxp:function bxp(){},
a6E(d){return d.b===503},
a6F(d,e){return!1},
kOU(d){return new B.dr(C.e.a_(5e5*Math.pow(1.5,d)))},
bFZ:function bFZ(d){this.a=d},
dOh:function dOh(d){this.a=d},
dOi:function dOi(){},
dOj:function dOj(){},
lmV(d,e){var w=null,v=B.yi(w,w,w,w,!0,x.J),u=$.biH()
if(!u.b.test(d))B.W(B.cL(d,"method","Not a valid method"))
u=x.N
return new A.bIp(v,d,e,B.iV(new B.a8C(),new B.a8D(),u,u))},
l8k(d,e,f){var w=null,v=B.yi(w,w,w,w,!0,x.J),u=$.biH()
if(!u.b.test(d))B.W(B.cL(d,"method","Not a valid method"))
u=x.N
return new A.bkj(f,v,d,e,B.iV(new B.a8C(),new B.a8D(),u,u))},
bIp:function bIp(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bkj:function bkj(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bOe:function bOe(){},
ud:function ud(d,e){this.a=d
this.b=e},
lh6(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dZ(r,r.r,r.e,e.$ti.j("dZ<1>"))
r=B.Y(f)
w=new B.Cl(J.X(f.a),f.b,r.j("Cl<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.K(B.cO("Iterables do not have same length.",null))},
lg9(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cl(J.X(d.a),d.b,w.j("Cl<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l9F(){var w=$.kCS
if(w==null)w=$.kCS=new A.cxj()
return w},
kpH(d){return new B.ad(d.a,d.b)},
axq(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kq3(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.vd(new B.ad(t,s),new B.ad(v,u))},
ll4(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
if(!(e<=s&&g<=s)){w=d.b
if(!(f<=w&&h<=w)){w=d.c
if(!(e>=w&&g>=w)){r=d.d
r=f>=r&&h>=r}}}if(r)return!1
v=(h-f)/(g-e)
u=v*(s-e)+f
r=d.b
if(u>r&&u<d.d)return!0
w=d.c
u=v*(w-e)+f
if(u>r&&u<d.d)return!0
t=(r-f)/v+e
if(t>s&&t<w)return!0
t=(d.d-f)/v+e
if(t>s&&t<w)return!0
return!1},
kUk(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
ktB(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kUk(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.ktB(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.ktB(d,m.c2(),f,g,h)}},
lRx(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.ktB(e,0,w,f*f,v)
v.push(e[w])
return v},
lIE(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tX.b7m(0,0,w)
u=f*e
t=D.tX.b7m(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajR.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fK(C.e.A(v.a,6)))
u.i(0,"lon",B.fK(C.e.A(v.b,6)))
u.i(0,"t",v.c.bx().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fK(C.e.A(w,1)))
return u}}
A.a5_.prototype={
O(){var w=Date.now(),v=$.a3()
return new A.bf1(new B.B(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hnB)}}
A.bbH.prototype={}
A.bf1.prototype={
ap(){this.az()
this.aeX()},
aeX(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeX=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.d(t.ako(new B.B(Date.now(),0,!1).aN(-3456e10),new B.B(Date.now(),0,!1)),$async$aeX)
case 4:s=a0.ce(a1.ay(a3,new A.iYl(d)))
if(s!=null){r=J.x(s)
q=B.a4(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a4(r.h(s,"intensity"))
u.y=B.bb(B.e(r.h(s,"started_at"))).bS()
p=r.h(s,"ended_at")==null?null:B.bb(B.e(r.h(s,"ended_at"))).bS()
if(p!=null)u.z.san(0,C.h.q(C.e.a_(C.h.a9(p.bz(u.y).a,1e6)/60)))
o=B.bh(r.h(s,"distance_m"))
if(o==null)o=null
if(o!=null){q=C.e.A(o/1000,2)
u.Q.san(0,B.V(q,".",","))}n=B.bh(r.h(s,"calories"))
if(n!=null)u.as.san(0,C.h.q(C.e.a_(n)))
m=B.bh(r.h(s,"avg_hr"))
if(m!=null)u.at.san(0,C.e.q(m))
q=B.a4(r.h(s,"notes"))
if(q==null)q=""
u.ax.san(0,q)
q=B.a4(r.h(s,"source"))
u.CW=q==null?"manual":q
l=r.h(s,"route")
if(x.j.b(l)){r=B.a([],x.o)
for(q=J.X(l);q.l();){k=q.gt(q)
if(A.kLb(k)!=null){j=A.kLb(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.d(t.amn(d),$async$aeX)
case 5:r=a0.X(a3),q=u.ay
case 6:if(!r.l()){w=7
break}j=r.gt(r)
i=$.a3()
h=new B.Z(C.N,i)
g=new B.Z(C.N,i)
i=new B.Z(C.N,i)
f=J.x(j)
e=B.a4(f.h(j,"exercise"))
if(e==null)e=""
h.cv(0,h.a.Ca(C.F,C.G,e))
e=f.h(j,"reps")
e=B.e(e==null?"":e)
g.cv(0,g.a.Ca(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.e(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cv(0,i.a.Ca(C.F,C.G,j))
q.push(new A.bbH(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iYm(u))
return B.k(null,v)}})
return B.l($async$aeX,v)},
Zy(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zy=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.ag(x.q).f.aD(D.kuF)
w=1
break}r.k(new A.iYo(r))
a3=r.gv()
q=a3.n(0,$.jM(),x.U)
k=C.c.C(r.Q.a.a)
j=B.ae(B.V(k,",","."))
k=x.N
i=x.z
h=B.I(k,i)
h.i(0,"type",r.w)
h.i(0,"intensity",r.x)
h.i(0,"started_at",r.y.bx().aa())
h.i(0,"ended_at",r.y.aN(B.dR(0,0,0,0,0,C.e.a_(a4*60)).a).bx().aa())
h.i(0,"distance_m",j==null?null:j*1000)
g=C.c.C(r.as.a.a)
h.i(0,"calories",B.ae(B.V(g,",",".")))
h.i(0,"avg_hr",B.cC(C.c.C(r.at.a.a),null))
g=C.c.C(r.ax.a.a)
h.i(0,"notes",g.length===0?null:g)
h.i(0,"source",r.CW)
if(r.ch.length!==0){g=B.a([],x.t)
for(f=r.ch,e=f.length,d=0;d<f.length;f.length===e||(0,B.t)(f),++d)g.push(f[d].bC())
h.i(0,"route",g)}p=h
t=4
o=r.a.d
w=o==null?7:9
break
case 7:w=10
return B.d(q.afj(p),$async$Zy)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.d(q.a.H("workouts").aB(0,p).N("id",h),$async$Zy)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cC(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aN(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.d(q.ajx(h,n),$async$Zy)
case 14:case 13:n=$.FC().$1(30)
if(a3.e==null)B.W(B.ab(y.b))
a3.gaf().a7(n)
n=r.c
if(n!=null){n=B.ao(n).c
n===$&&B.c()
n.T(null)}t=2
w=6
break
case 4:t=3
a5=s.pop()
l=B.an(a5)
if(r.c!=null){r.k(new A.iYp(r))
r.c.ag(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zy,v)},
aeW(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeW=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.d(B.aU(null,null,!0,null,new A.iYk(),p,null,!0,!0,x.y),$async$aeW)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.d(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.B(Date.now(),0,!1).bx().aa()],q,q)).N("id",r),$async$aeW)
case 4:r=$.FC().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gaf().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.T(null)}case 1:return B.k(u,v)}})
return B.l($async$aeW,v)},
ac_(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$ac_=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.d(B.ec(p,B.L(2020,1,1,0,0,0,0),null,s,C.bk,C.bb,new B.B(Date.now(),0,!1).aN(864e8)),$async$ac_)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.d(B.ni(p,null,new B.eR(B.dy(s),B.er(s))),$async$ac_)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iYn(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$ac_,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bm
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bi3(k.w,k.x)
t=B.a_(k.gv().n(0,$.Zm(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.ar(j,!1,j,j,j,j,j,j,j,j,C.bG,j,j,j,j,k.gdfV(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.Ff.gbF(C.Ff),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bT(C.p_,q,!0,!1,p,j,new A.iYv(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JV,j,j,j,j,j,k.gcY6(),!1,j,j,j,j,j,C.bAU,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.v(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a5(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ekd,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iYw(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lL,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.eid,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.av,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hr(!1,j,new A.iYx(k),D.hbM,B.d3([k.x],o),!0,o)
t=B.a5(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.ca(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eT(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lL,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.edp,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.kuI(v==null?B.kUK(B.bi3(k.w,j)):v,u),j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.u(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a5(B.a([new B.cw(4,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aKj,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cw(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.egL,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cw(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.egK,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.av,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.di(j,j,j,j,j,C.fZ,j,j,j,j,j,j,new A.iYy(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aU,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cJ(C.b8,j,j,B.cu(C.az,D.l_k,new A.iYz(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.u(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.aA9(t,j),C.Q,B.b("Subida: "+B.eT(A.kuo(t),0)+" m",j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uE,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l9)
v=k.cy
t=v?j:k.gdfW()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aC(s,j,B.aM(w,j,j,C.B,j,C.A,!1),j,j)}}
A.aA9.prototype={
O(){return new A.c8h()}}
A.c8h.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.u(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.ud(u.a,u.b))}w=B.cl(12)
if(o.d&&k.length>1){t=B.cjS()
t=new A.bFZ(t==null?new B.a_h(B.a([],x.O)):t)
B.oT(3,"retries")
s=x.N
t=new A.dqO(t,!0,B.I(s,s))
s=$.l_A()
t=new A.aZn("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kcd
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.ah0(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kHb(B.c5(n,n,C.M,n,n,new B.cf(s,n,B.jv(C.ar,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aPr(B.a([t,new A.ah1(r,0.3,n,x.d9),new A.aSh(B.a([q,A.kHb(B.c5(n,n,C.M,n,n,new B.cf(p,n,B.jv(C.ar,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kru],x.p),new A.awC(new A.cWq(k,D.cCL,18),D.emM),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lP_(l)
r=m.CW
if(r==null)r=m.y
t=B.qf(new B.D(C.B,B.ky(n,n,n,new A.c8m(s,m.b,r,n),C.bD),n),new B.cf(t,n,n,n,n,n,n,C.aG),C.ha)}t=B.a([new B.U1(1.4,B.kQ(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aJ(k?D.e5y:C.acz,n,n,n)
t.push(new B.cJ(C.b8,n,n,B.cu(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i57(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.u(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c8m.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnw()
v=new A.i5a((e.a-w)/2,w,(e.b-w)/2)
u=$.bV()
t=B.a([],x.v)
s=new B.fp(u.r,C.bZ,null,null,t)
s.bV(new B.ml(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bs(n,1,null,B.U(n).c),r=u.$ti,u=new B.aQ(u,u.gE(0),r.j("aQ<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.hb(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jT(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bV()
u=B.cm()
t=this.c
u.r=t.gS(t)
u.b=C.dc
u.c=4
u.d=C.vo
u.e=C.Gw
d.kK(s,u)
u=v.$1(C.b.gK(n))
r=B.cm()
r.r=t.gS(t)
d.jF(u,6,r)
n=v.$1(C.b.gae(n))
r=B.cm()
u=this.d
r.r=u.gS(u)
d.jF(n,6,r)},
jh(d){return d.b!==this.b}}
A.a50.prototype={
O(){return new A.bf2(C.c9,B.a([],x.o))}}
A.bf2.prototype={
F(){var w=this.ay
if(w!=null)w.b6(0)
w=this.ch
if(w!=null)w.b6(0)
$.klv().CR(0,!1)
this.aj()},
W8(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W8=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.d($.cjX().aFy(),$async$W8)
case 3:if(!e){t.k(new A.iYB(t))
u=!1
w=1
break}w=4
return B.d($.cjX().Ll(),$async$W8)
case 4:s=e
w=s===C.Lx?5:6
break
case 5:w=7
return B.d($.cjX().wQ(0),$async$W8)
case 7:s=e
case 6:if(s===C.Lx||s===C.a0b){t.k(new A.iYC(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W8,v)},
aeY(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeY=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iYI(t))
w=3
return B.d(t.W8(),$async$aeY)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c9
t.as=t.z=new B.B(Date.now(),0,!1)
w=4
return B.d($.klv().CR(0,!0),$async$aeY)
case 4:t.ay=$.cjX().b9j(new A.cpZ(D.bRe,C.i04,3,null)).a1j(t.gcSM(),new A.iYJ(t))
t.ch=B.uw(C.lk,new A.iYK(t))
t.k(new A.iYL(t))
case 1:return B.k(u,v)}})
return B.l($async$aeY,v)},
cSN(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajR(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lAK(s,u))return
if(s!=null)r.ax=r.ax+A.kTp(s.a,s.b,w,v)
t.push(u)},
a8_(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a8_=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b6(0)
g=r.ch
if(g!=null)g.b6(0)
w=3
return B.d($.klv().CR(0,!1),$async$a8_)
case 3:l=r.z
q=l==null?new B.B(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iYD(r))
p=r.c
if(p!=null)p.ag(x.q).f.aD(D.kvm)
w=1
break}r.k(new A.iYE(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lGb(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aN(p,o.bC())}n=p
p=r.gv()
w=8
return B.d(p.n(0,$.jM(),x.U).afj(B.R(["type",r.w,"started_at",q.bx().aa(),"ended_at",q.aN(r.Q.a).bx().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.kuo(g)),"source","gps","route",n],x.N,x.z)),$async$a8_)
case 8:g=$.FC().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gaf().a7(g)
p=r.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.T(null)}t=2
w=7
break
case 5:t=4
f=s.pop()
m=B.an(f)
if(r.c!=null){r.k(new A.iYF(r))
r.c.ag(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a8_,v)},
cmq(d){var w=new A.iYA(),v=d.a
return B.e(w.$1(C.h.a9(v,36e8)))+":"+B.e(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.e(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a_(k.gv().p($.Zm(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bi3(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bBB)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.i_5[n]
l=C.Ff.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bT(C.p_,q,!0,!1,p,j,new A.iYO(k),j,j,x.N))}r.push(C.c2)
q=k.cmq(k.Q)
p=B.u(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b19(C.p4),j,j,j))
r.push(C.S)
q=k.ae0("Dist\xe2ncia",B.eT(k.ax/1000,2)+" km")
p=k.ae0("Ritmo",A.lMW(f)+" /km")
o=k.at
r.push(B.bd(C.pG,B.a([q,p,k.ae0("Velocidade",w==null?"--":B.eT(w,1)+" km/h"),k.ae0("Calorias",B.eT(h*v*(g/60)/60,0)+" kcal"),k.ae0("Subida",B.eT(A.kuo(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.aA9(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m4,B.b(h,j,j,j,j,j,B.bp(j,j,B.u(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c4(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.C,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.ct(!1,C.M,j,C.DW,j,j,C.bBq,j,j,j,k.gdfX(k),j,j))
else{g=k.y
r=B.aJ(g?C.uk:D.e2F,j,j,j)
r=B.af(B.c1(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iYP(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a5(B.a([r,C.lL,B.af(B.ct(!1,C.M,j,C.Sy,j,j,q,j,j,j,g?j:k.gcy9(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dDh(!u,B.aC(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
ae0(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.u(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.u(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bu_.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cYt(u,v),x.P).hi(new A.cYu(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dh<1>")
v=B.E(new B.dh(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNQ.prototype={
bzQ(d){d.jQ(this.a,this.b)},
ga5(d){return(J.b9(this.a)^B.kB(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNQ&&J.H(this.a,e.a)&&this.b===e.b},
$idO0:1}
A.aCV.prototype={
bzQ(d){d.L(0,this.a)},
ga5(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCV&&J.H(this.a,e.a)},
$idO0:1}
A.aYy.prototype={
c4z(d){var w,v,u,t=this,s=B.yi(null,t.gd9c(),t.gd9e(),t.gd9g(),!1,t.$ti.c)
s.r=new A.e_m(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzQ(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kD(s,B.Y(s).j("kD<1>"))},
d9d(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pJ(0)
else v.b=v.a.o9(v.gd96(),v.gd98(),v.gd9a())},
d9f(){if(!this.d.ej(0,new A.e_l(this)))return
this.b.wM(0)},
d9h(){this.b.pJ(0)},
d95(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wM(0)},
d97(d){var w,v,u
this.c.push(new A.aCV(d,this.$ti.j("aCV<1>")))
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d9b(d,e){var w,v,u
this.c.push(new A.aNQ(d,e))
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d99(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IX.prototype={}
A.bYl.prototype={}
A.cGW.prototype={}
A.cGX.prototype={
bJJ(d,e){var w=D.tX.b7m(d.a,d.b,256*Math.pow(2,e))
return new A.ud(A.ksm((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.ksm(w.a*57.29577951308232/6378137,180))},
bZa(d){var w=256*Math.pow(2,d),v=D.tX.N2(0,-20037508.342789244,-20037508.342789244,w),u=D.tX.N2(0,20037508.342789244,20037508.342789244,w)
return B.vd(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cSA.prototype={
Sp(d,e){var w=D.tX.N2(0,111319.49079327358*d.b,A.kKt(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dEX.prototype={
b65(d){var w=this.a1Y(d)
return new B.ad(w.a,w.b)},
b9H(){var w=this.a1Y(D.aLz).a,v=this.a1Y(D.aeZ).a
return 2*(w>v?w-v:v-w)},
dGx(d,e){var w=B.eN(),v=this.b9H()
return B.z8(d.length,new A.dEZ(this,null,w,d,!1,v),!1,x.n)}}
A.dZg.prototype={
a1Y(d){return new B.p(111319.49079327358*d.b,A.kKt(d.a))}}
A.iKA.prototype={
N2(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b7m(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aRz.prototype={
ga5(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aRz&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.e(w.a)+", south: "+B.e(w.b)+", east: "+B.e(w.c)+", west: "+B.e(w.d)+") (longitude center: "+B.e(w.e)+") (longitude width: "+B.e(w.f)+")"}}
A.aRA.prototype={
nI(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.ud(v+(t-v)*d,w+(u.b-w)*d)}}
A.uh.prototype={
a8(){return"MapEventSource."+this.b}}
A.r6.prototype={}
A.bxL.prototype={}
A.aSd.prototype={}
A.aSc.prototype={}
A.aS7.prototype={}
A.aS8.prototype={
gaJ(d){return this.f}}
A.awB.prototype={}
A.aS9.prototype={}
A.bxF.prototype={}
A.bxG.prototype={}
A.bxH.prototype={}
A.aS6.prototype={}
A.bxD.prototype={}
A.bxK.prototype={}
A.bxE.prototype={}
A.aS5.prototype={}
A.bxJ.prototype={
gaJ(d){return this.f}}
A.aSb.prototype={}
A.aSa.prototype={}
A.bxI.prototype={}
A.amB.prototype={
agC(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gbpf()
u.o3(w)
u=v.b
u.b0(0,t)
u.o3(w)},
agD(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gbpf()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cOK(d){var w=this
if(w.gbs(w)!==w.aEj$){w.aEj$=w.gbs(w)
w.SD(w.gbs(w))}}}
A.an6.prototype={
gS(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gS(w)+v.gS(v))}}
A.aFA.prototype={
gS(d){var w=this.a,v=this.b
return w.gS(w).aO(0,v.gS(v))}}
A.b5J.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j2
break
case 1:w=C.j2
break
case 0:w=C.cI
break
case 2:w=C.it
break
default:w=null}return w},
gS(d){var w=this.b
if(w.gbs(w)!==C.dL)w=w.gS(w)
else{w=this.a
w=w.gS(w)}return w}}
A.aeF.prototype={
O(){var w=$.a3(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aSe(new A.bDq(),new B.aPM(B.I(x.S,x.ex)),new B.f1(!1,w,v),new B.dp(new B.cb(u,t),s),new B.dp(new B.cb(u,t),s),new B.dp(new B.cb(u,t),s),new B.f1(!1,w,v),new B.f1(!1,w,v),new B.f1(!1,w,v),null,null)},
dko(d,e,f){return this.c.$3(d,e,f)}}
A.aSe.prototype={
garO(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bK()
v.fx=w
t=w}return t},
gaqw(){var w,v=this,u=v.go
if(u===$){v.a.d.gh_(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bK()
v.go=w
u=w}return u},
boF(d){var w
this.a.d.gh_(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gPb(){var w=this.xr
w===$&&B.c()
return w},
gaTI(){var w=this.y1
w===$&&B.c()
return w},
gaTH(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJY())
w=v.garO()
w.fR()
w.hP$.L(0,v.gcE1())
w.fR()
w=w.jd$
w.b=!0
w.a.push(v.gcyL())
w=v.gaqw()
w.fR()
w.hP$.L(0,v.gcDF())
w.fR()
w=w.jd$
w.b=!0
w.a.push(v.gctl())
w=$.iL.kW$
w===$&&B.c()
w.aBc(v.gb1E())
v.a.d.gh_(0)
w=B.om(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cD()
v.p2=w
v.bnR()},
e2(){var w=this
w.f=w.bhw((w.a.d.gh_(0).dx.a&1)!==0)
w.hh()},
F(){var w,v=this
v.a.d.aC(0,v.gbJY())
v.garO().F()
v.gaqw().F()
w=v.k2
w.p3$=$.a3()
w.p2$=0
w=$.iL.kW$
w===$&&B.c()
w.aju(v.gb1E())
v.a.d.gh_(0)
w=v.p2
w===$&&B.c()
w.F()
v.biJ()
v.c9w()},
dEj(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.boF(w.gdY().e)
w=v.gPb().h(0,C.FS).a
w[5].sQC(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gPb().h(0,C.FR).a
w[5].sQC(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gPb().h(0,C.FQ).a
w[5].sQC(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gPb().h(0,C.FP).a
w[5].sQC(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.djE())},
dr3(d){var w
if(d instanceof B.VH||d instanceof B.El){this.a.d.gh_(0)
w=$.kYh()
w=w.gfB(w)
w=w.$1(d.b)}else w=!1
this.k2.sS(0,w)
return!1},
bhw(d){var w,v=this,u=v.c
u.toString
w=B.cd(u,C.yq,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.O1,new B.j_(new A.dje(v),new A.djf(v),x.f))
u.i(0,C.O0,new B.j_(new A.djg(v),new A.djh(v),x.Z))
if(d)u.i(0,C.O3,new B.j_(new A.dji(v),new A.djj(v,w),x.b2))
if(d)u.i(0,C.O2,new B.j_(new A.djk(v),new A.djl(v,w),x.G))
u.i(0,C.bEn,new B.j_(new A.djm(v),new A.djn(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gh_(0)
w=t.p2
w===$&&B.c()
v=(q.gh_(0).dx.a&16)!==0?s:C.c9
u=t.f
u===$&&B.c()
q=r.dko(d,q.gh_(0),q.gdY())
r=v==null?C.ll:v
return B.wY(!0,s,B.GL(C.jw,new A.aUO(new B.y6(q,u,s,!1,s),t.gcOI(),t.gcHj(),t.gcDD(),t.gcET(),r,t.d,s),s,t.gcSA(),t.gcSC(),t.gcSE(),t.gcSG(),s,t.gcSI(),t.gcSK()),"FlutterMap",s,s,w,!0,s,s,s,t.gcSl(),s,s)},
cSD(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJG(d.gj9())
w=v.a.d
w.pm(new A.aSb(D.ak1,w.gdY()))}v.a.d.gh_(0)},
cSL(d){var w,v=this;--v.x
w=v.a.d
w.gh_(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6T(v.aJG(d.gj9()),!0,D.ak1)
v.a.d.gh_(0)},
cSB(d){--this.x
this.a.d.gh_(0)},
cSF(d){this.a.d.gh_(0)},
cSH(d){var w,v,u,t=this
t.a.d.gh_(0)
if(!t.k2.a)return
w=t.aJG(d.gj9())
v=t.k3
u=t.a.d
u.gh_(0)
w=C.e.av(t.k4+(w-v),360)
u.b6T(w,!0,D.ak1)
t.a.d.gh_(0)},
cSJ(d){if(x.ej.b(d)&&(this.a.d.gh_(0).dx.a&64)!==0&&d.gAU().b!==0)$.uc.js$.b6t(0,d,new A.djD(this))},
blt(d){return 7},
aJG(d){var w,v=this.c
v.toString
w=B.cd(v,C.eM,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JF(d){var w,v,u=this
u.ax=!1
w=u.garO()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pm(new A.aS6(d,w.gdY()))}},
JE(d){var w=this.gaqw(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pm(new A.aS5(d,w.gdY()))}},
cH8(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bch:D.ak4
u.JF(w)
u.JE(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().aiz(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cHa(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b6(0)
w=e.a.d
if((w.gh_(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gh_(0)
v=A.kGm(v.b,w.gdY())
w.gh_(0)
w.gh_(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mt(w.gdY().d,t,!0,D.bcg)}return}s=d.r*57.29577951308232
if(e.r)e.cH4(d)
else{w=e.a.d
if((w.gh_(0).dx.a&140)!==0){w.gh_(0)
r=e.blt(w.gh_(0).dx)
q=(w.gh_(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gh_(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.bma(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pm(new A.awB(D.ak4,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().yv(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJI(v,n)
k=e.a.d.gdY().yv(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.yv(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btL(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().N4(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pm(new A.awB(D.ak4,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mt(o,n,!0,D.a0k)}w=e.a.d
if((w.gh_(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pm(new A.aSb(D.a0k,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aj9(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aj9(w.aiz(u))
o=f.aO(0,A.axq(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajX(o)
v=e.a.d
u.dD8(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a0k)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cH4(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gh_(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pm(new A.awB(D.bch,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btL(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aj9(w.gdY().d).aO(0,v)
w.Mt(w.gdY().ajX(u),w.gdY().e,!0,D.bci)}},
cH6(d){var w,v,u,t,s,r,q,p=this
p.axF()
w=p.r?D.i2l:D.i2i
if(p.z){p.z=!1
v=p.a.d
v.pm(new A.aSa(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pm(new A.aS9(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gh_(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pm(new A.bxG(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.lh9(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gnw()))
s=x.dJ
v=p.garO()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sS(0,0)
p.a.d.gh_(0)
v.b2X(B.bIb(1,5,1000),t/1000)},
cOJ(d){var w,v=this
if(v.k2.a)return
v.JF(D.ak0)
v.JE(D.ak0)
w=v.a.d
w.gdY().aiz(d.b)
w.gh_(0)
w.pm(new A.aSd(D.ak0,w.gdY()))},
cHk(d){var w
this.JF(D.ak2)
this.JE(D.ak2)
w=this.a.d
w.gdY().aiz(d.b)
w.gh_(0)
w.pm(new A.aSc(D.ak2,w.gdY()))},
cEU(d){var w,v=this
if(v.k2.a)return
v.axF()
v.JF(D.ak3)
v.JE(D.ak3)
w=v.a.d
w.gdY().aiz(d.b)
w.gh_(0)
w.pm(new A.aS7(D.ak3,w.gdY()))},
cDE(d){var w,v,u,t,s,r,q=this
q.axF()
q.JF(D.bcf)
q.JE(D.bcf)
w=q.a.d
if((w.gh_(0).dx.a&16)!==0){v=q.bma(w.gdY().e,2)
u=q.a.d.gdY().bGc(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gh_(0)
w=s.j("kX<dx.T>")
r=q.gaqw()
q.id=new B.dw(r,new B.kX(new B.nR(C.d7),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gh_(0)
w=x.gG.j("kX<dx.T>")
q.k1=new B.dw(r,new B.kX(new B.nR(C.d7),new A.aRA(s.d,u),w),w.j("dw<dx.T>"))
r.A6(0,0)}},
ctm(d){var w,v=this
if(d===C.j2){w=v.a.d
w.pm(new A.bxE(D.a0m,w.gdY()))
v.y=!0}else if(d===C.dL){v.y=!1
w=v.a.d
w.pm(new A.aS5(D.a0m,w.gdY()))}},
cDG(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bG(0,w.gS(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mt(w,t.b.bG(0,v.gS(v)),!0,D.a0m)},
cG7(d){var w=this,v=w.p1
if(v!=null)v.b6(0)
if(++w.ok===1)w.p1=B.h3(C.ll,w.gd1A())},
cE2(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pm(new A.bxH(D.a0l,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aj9(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.axq(w.b.bG(0,u.gS(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajX(r)
w=p.a.d
w.Mt(q,w.gdY().e,!0,D.a0l)},
axF(){var w=this.p1
if(w!=null)w.b6(0)
this.ok=0},
cyM(d){var w
if(d===C.dL){this.y=this.ax=!1
w=this.a.d
w.pm(new A.aS6(D.a0l,w.gdY()))}},
bnR(){var w=this,v=w.x2=w.boF(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aR4(B.R([C.FS,new B.ad(0,u),C.FR,new B.ad(0,v),C.FQ,new B.ad(u,0),C.FP,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gh_(0)
s.gh_(0)
s=x.i
w.y1=w.aR4(B.R([C.anu,-0.03,C.anw,0.03],t,s),0,s)
v=w.a.d
v.gh_(0)
v.gh_(0)
w.y2=w.aR4(B.R([C.anv,-3,C.ant,3],t,s),0,s)
s=w.boE()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
biJ(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gPb(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw8()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw8()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}for(r=s.gaTI(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw8()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw8()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}for(r=s.gaTH(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw8()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw8()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}},
cSm(d,e){var w,v,u=this
u.a.d.gh_(0)
w=B.KB(new A.djx(u,e,D.rb))
if(w.m_()!=null){if(e instanceof B.El){v=w.m_().r
if(v!=null&&v.a!=null){u.p4.lM(0)
u.p4=new B.dp(new B.cb($.cr,x.V),x.h)}J.l7K(w.m_())}if(e instanceof B.VI)new A.djA(D.rb).$3$cancelLeap$leapingIndicator(w.m_(),u.p4.a,u.rx)
return C.hc}B.KB(new A.djy(u,e))
B.KB(new A.djz(u,e))
return C.hp},
boE(){return new B.iN(this.cMN(),x.bf)},
cMN(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$boE(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.djt()
w.a.d.gh_(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gPb(),new A.djq(w,D.rb),A.lLG(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTI(),new A.djr(w,D.rb),D.auK,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTH(),new A.djs(w,D.rb),D.auK,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aR4(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qR,dG<0>,eW<0>,qR,dG<0>)")
u=B.fJ(new B.bH(d,u),new A.djp(this,e,f),u.j("F.E"),t)
w=B.iV(null,null,x.b,t)
A.lh6(w,new B.bB(d,v.j("bB<1>")),u)
return w},
bma(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBM(w)},
btL(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6X.prototype={
dW(){this.ff()
this.fa()
this.lJ()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glw())
w.dD$=null
w.aj()}}
A.bfP.prototype={}
A.bg4.prototype={}
A.cgd.prototype={}
A.aUO.prototype={
O(){var w=null
return new A.bdd(B.yi(w,w,w,w,!1,x.aH))}}
A.bdd.prototype={
ap(){this.bxL()
this.bvP()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxL()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b6(0).bU(v.gd8N(),x.H)}},
bvQ(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kD<1>")
u=B.krn(new B.kD(w,v),null,null,v.j("dX.T"))
t.e!==$&&B.bK()
t.e=u
s=u}t.f=s.tA(0,t.a.x).bGE(t.gcYK(),new A.iBK()).l3(t.gcTn())},
bvP(){return this.bvQ(null)},
bxL(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cYL(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kz(v,w.a.e)},
cTo(d){if(this.x==null)this.x=d
else this.cHi(d)},
cHi(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Kz(d,w.r)
else{s.Kz(r,w.e)
s.Kz(d,s.a.e)}},
cTr(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cT9(){var w=this,v=w.w
if(v==null)return
w.Kz(v,w.a.f)
w.w=null},
cSr(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kz(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kz(d,e){return this.cYM(d,e)},
cYM(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kz=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aBD(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Kz,v)},
F(){var w,v=this
v.d.bB(0)
w=v.f
w===$&&B.c()
w.b6(0)
w=v.r
if(w!=null)w.a=null
v.aj()},
D(d){var w=this.a
w=w.c
return w}}
A.bDq.prototype={
dEE(){var w=this.a
return w==null?null:w.cTr()},
b5t(){var w=this.a
return w==null?null:w.cT9()},
dEi(){var w=this.a
return w==null?null:w.cSr()},
SG(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aBD.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aBD))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bHl.prototype={
D(d){var w=null,v=B.u(d)
return B.hT(!0,new B.cJ(C.a6n,w,w,B.PX(B.l2(w,new B.D(C.azg,B.a5(B.a([D.l4Q,B.ql(D.lqN,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.C,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.eb),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bxN.prototype={}
A.aSh.prototype={
O(){return new A.c_n()}}
A.c_n.prototype={
c6(d){this.cn(d)
this.d=null},
cZj(d){this.a.toString
return B.z8(2,new A.hss(this,D.OY),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a28(d,D.ym),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cZj(w)}u=o.b9I()
p=Math.pow(2,o.e)
t=o.gaj1()
s=o.gaHb()
return new A.awN(new B.jh(C.e1,q,C.ex,C.v,J.nm(new A.hst(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b8q.prototype={
duL(d,e,f){return this.bNN(new A.hNd(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c6m(d,e)
w=$.bV().r
v=x.v
o.a=new B.fp(w,C.bZ,p,p,B.a([],v))
o.b=new B.fp(w,C.bZ,p,p,B.a([],v))
o.c=new B.fp(w,C.bZ,p,p,B.a([],v))
o.d=B.cm()
o.e=!1
o.f=o.r=o.w=null
u=new A.hNf(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNN(new A.hNe(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.ah0.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.ah0&&v.b===e.b&&v.d.G(0,e.d)&&C.HQ.G(0,C.HQ)&&D.Ht.G(0,D.Ht)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbLz(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HQ,null,null,D.Ht,C.vo,C.Gw,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga5(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbLz())
v=w.ax=B.cW(v)}return v},
gb3L(){return null}}
A.ah1.prototype={
O(){var w=this.$ti
return new A.b8p($,null,B.I(x.S,w.j("h<Fg<1>>")),null,w.j("b8p<1>"))}}
A.b8p.prototype={
D(d){var w,v,u,t=this,s=null
t.c7x(d)
w=A.a28(d,D.ym)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2N$
w===$&&B.c()
w=t.beg(v,10,w,D.OY)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b8q(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b8q<1>"))
w.f=new A.ds6(v,v.gaHb(),!0)
return new A.awN(B.ky(s,s,s,w,v.gab(0)),s)},
beg(d,e,f,g){return new B.iN(this.cg2(d,e,f,g),this.$ti.j("iN<Fg<1>>"))},
cg2(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$beg(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cnm()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kor(m,Math.min(90,b5.a+o),l,n)
j=B.vd(s.b65(new A.ud(k.b,k.d)),s.b65(new A.ud(k.a,k.c)))
b4.a=null
b4.a=s.a1Y(D.eHj).a
b4.b=null
b4.b=s.a1Y(D.aeZ).a
n=t.length,m=w.$ti.j("Fg<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.lgE(a3.a)
if(!new A.hNa(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kq3(a2.b)
a2.c!==$&&B.bK()
a2.c=a6
a5=a6}r=new A.hNc(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hN9(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hNb(k,a4).$0()){r=3
break}r=l<=a5.a&&i<=a5.b&&h>=a5.c&&a0>=a5.d?11:12
break
case 11:r=13
return b6.b=a2,1
case 13:r=3
break
case 12:a7=a2.b,a8=-1,a9=!1,b0=0
case 14:if(!(b0<a7.length-1)){r=16
break}b1=a7[b0]
b2=b0+1
b3=a7[b2]
a9=A.ll4(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.Fg(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.Fg(a3,C.b.kS(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.Fg.prototype={
gb3L(){return null}}
A.b8r.prototype={}
A.bg8.prototype={
c6(d){this.cn(d)
this.b2O$=null
this.b2P$.am(0)}}
A.bg9.prototype={}
A.bga.prototype={}
A.bgd.prototype={}
A.brV.prototype={
bQ(d,e){this.b2Q$=new B.b_(0,0,0+e.a,0+e.b)},
bAl(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2Q$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q4(new B.b_(r-e,s-e,w+e,v+e))},
bNN(d){var w,v,u,t={}
t.a=0
w=this.d.b9I()
v=new A.cU0(t,w)
v.$0()
if(d.$1(0)===D.a5f)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a5f:return!0
case D.a5h:break A
case D.a5g:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a5f:return!0
case D.a5h:return!1
case D.a5g:break}}}}
A.al8.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aQe.prototype={}
A.buN.prototype={
a1_(d){var w,v,u,t,s,r=this
C.b.am(r.dvQ$)
w=r.d
v=w.ajX(w.gaHb().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3L()
if(t)continue
t=r.duL(s,v,d)
if(t)s.gb3L()}if(!t)return!1
return!0}}
A.a33.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a28(d,D.ym),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2O$
if(w==null){q.a.toString
p=q.$ti
v=J.r4(1,p.j("a33.0"))
for(p=p.j("Fg<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.Fg(t,D.OY.dGx(t.a,!1),p)}q.b2O$=v
w=v}if(q.a.c===0)q.b2N$=w
else{s=B.cd(d,C.lT,x.w).w.b
if(s!==q.bFS$){q.bFS$=s
q.b2P$.am(0)}p=q.b2P$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.bvn(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2N$=p}return new B.cs(new A.dEY(),null)},
bvn(d,e,f,g){return new B.iN(this.d7x(d,e,f,g),this.$ti.j("iN<a33.0>"))},
d7x(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bvn(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lIE(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("Fg<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.Fg(l.a,A.lRx(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bDF.prototype={}
A.dYM.prototype={
dgY(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dYN(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lpH(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bYg(){return 1}}
A.hLH.prototype={
cdD(d,e,f,g,h,i){var w,v=this,u=v.cBM()
v.w!==$&&B.cD()
v.w=u
u=v.c
w=v.cCg(u)
v.z!==$&&B.cD()
v.z=w
v.y=u.length-1
v.x=0
v.dDw()
u=v.bYg()
v.r!==$&&B.cD()
v.r=u},
dDw(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cBM(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cCg(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ee9.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bIy.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bIy
else w=!0
return w},
ga5(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.duV.prototype={
a8(){return"PatternFit."+this.b}}
A.awN.prototype={
D(d){var w,v,u,t=A.a28(d,D.ym),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kHX(C.aa,B.aZz(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.K7.prototype={
O(){return new A.bdx()}}
A.bdx.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqC())},
F(){this.a.c.aC(0,this.gbqC())
this.aj()},
cTw(){if(this.c!=null)this.k(new A.iF_())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gdbj()
return B.nb(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gdbj(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kq0(C.aa,v,v,v,v,C.oL,C.auB,v,u,!1,!1,!1,w.a.c.gdO(0)===1?v:new B.u_(w.a.c.gdO(0),x.R),C.qf,1,v)}else return B.oe(t,new A.iF0(w),v)}}
A.e2L.prototype={
bbd(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.ehA.prototype={
b_W(d){return this.d.b9(0,d,new A.ehB(this,d))}}
A.e2M.prototype={}
A.al9.prototype={
bNO(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zz(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zz(w,t):w
return new A.uv(e.c,u,t)},
dN6(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLs()
u=d.gLs()
return new B.N(u,v.gdg3(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dzB(u.a.b,u.b.b)
if(v.b)return w.gLs()
return w.gLs().aM(0,v.gdg5())}else if(v.d!=null){u=v.a.b
w=d.dzA(u.a.a,u.b.a)
if(v.b)return w.gLs()
return w.gLs().aM(0,v.gdg7())}else throw B.K(B.h8("Wrapped bounds must wrap on at least one axis"))},
dg4(d){var w,v=this,u=v.c
u.toString
u=v.Zz(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uv(d.c,u,v.Zz(d.b,w)))},
dg6(d){var w,v=this.c
v.toString
w=this.Zz(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
dg8(d){var w,v=this.d
v.toString
w=this.Zz(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zz(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.e(w.c)+", "+B.e(w.d)+")"}}
A.uv.prototype={
q(d){return"TileCoordinate("+B.e(this.a)+", "+B.e(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.uv&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga5(d){return(this.a^this.b<<24^C.h.fV(this.c,48))>>>0}}
A.bJC.prototype={
kE(d,e){var w,v,u,t,s
if(!this.a)return e
w=e.c
v=w+this.b
if(v<0)return e
u=C.h.du(1,v)
t=e.a
while(t<0)t+=u
while(t>=u)t-=u
s=e.b
while(s<0)s+=u
while(s>=u)s-=u
return new A.uv(w,t,s)}}
A.e2N.prototype={
bNJ(d,e){var w
A:{w=d.$1(this)
break A}return w},
a32(d,e){return this.bNJ(d,e,x.z)},
dNx(d){return this.bNJ(d,null,x.z)}}
A.Qv.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qv},
ga5(d){return B.bC(C.fh,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wg.prototype={
gdO(d){var w=this.w.a32(new A.e32(this),new A.e33(this))
w.toString
return w},
sdJT(d){var w=this,v=w.w
w.w=d
v.a32(new A.e37(w,d),new A.e38(w,d))
if(!w.a)w.bo()},
Mj(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.B(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aJk)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l89(t,s)}t=new B.xU(p.gcSh(),null,p.gcSg(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.an(q)
u=B.ci(q)
p.bqs(v,u)}},
cSi(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.biH(0)
w.f.$1(w.e)}},
bqs(d,e){var w=this
w.Q=!0
if(!w.a){w.biH(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
biH(d){var w=this,v=w.at
w.at=new B.B(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a32(new A.e2Y(w,v!=null),new A.e2Z(w))},
b23(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDZ().hi(new A.e31())}catch(v){w=B.an(v)
B.a75().$1(J.cc(w))}s.y.lM(0)
s.c=!1
u=s.b
if(u!=null)u.NS(0,!1)
u=s.b
if(u!=null)u.sS(0,0)
s.bo()
u=s.b
if(u!=null)u.F()
u=s.ay
if(u!=null){t=s.ch
t===$&&B.c()
u.aC(0,t)}s.kd()},
F(){return this.b23(!1)},
ga5(d){return this.e.ga5(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wg&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e2O.prototype={
gdi3(){return A.lg9(this.b.ghl(0),new A.e2S())},
bZH(d){var w,v,u,t,s,r=this.aRs(d,d).gdIC(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pW(r,r.za(),w.j("pW<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kE(0,t))
if(s!=null)q.push(new A.ajL(s,t))}return q},
aRs(d,e){return new A.e2V(this.b,this.a,e,d,this.c)},
di4(d,e){var w=this.b.ghl(0)
return B.fJ(w,new A.e2T(),B.Y(w).j("F.E"),x.m).ej(0,new A.e2U(e,d))},
bDy(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dN6(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kE(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dMK(d){var w,v,u
for(w=this.b.ghl(0),v=B.Y(w),w=new B.Cl(J.X(w.a),w.b,v.j("Cl<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdJT(d)}},
aYT(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kE(0,e)
for(v=B.Y(r),r=new B.pW(r,r.za(),v.j("pW<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kE(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b23(f.$1(t))},
bth(d,e){this.aYT(0,d,new A.e2R(e))},
p9(d){var w,v,u=B.e_(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bth(u[v],d)},
dHT(d,e){var w,v,u,t,s,r=B.e_(this.b.ghl(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8V(e.b_W(s.c).bNO(0,s),d,t.y.a)
t.z=s
t.Mj(0)}},
bFw(d,e,f){var w=this.aRs(f.rC(0,e),f)
this.cwv(w,d)
this.bsb(w,d)},
cwv(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjJ(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYT(0,w[u],new A.e2P())
break
case 3:for(w=d.bjJ(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYT(0,w[u],new A.e2Q())
break
case 1:case 0:return}},
bsb(d,e){var w,v
for(w=d.gc4D(),v=J.X(w.a),w=new B.aV(v,w.b,w.$ti.j("aV<1>"));w.l();)this.bth(v.gt(v),e)}}
A.e2V.prototype={
bjJ(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pW(w,w.za(),v.j("pW<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aCt(0,r,s))continue
q=u.h(0,t.kE(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc4D(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l3(p),n=B.l3(p)
for(p=q.b,w=B.Y(p),p=new B.pW(p,p.za(),w.j("pW<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aCt(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aXj(n,s,r,t,t-5))q.aXk(n,s,r,t,t+2)}return new B.N(o,new A.e2W(n),B.Y(o).j("N<cq.E>"))},
gdIC(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l3(x.m)
for(w=m.b,v=B.Y(w),w=new B.pW(w,w.za(),v.j("pW<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aCt(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kE(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aXj(l,o,n,q,q-5))m.aXk(l,o,n,q,q+2)}}return l},
aXj(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.uv(u,w,v),s=this.a.h(0,this.e.kE(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aXj(d,w,v,u,h)
return!1},
aXk(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hNt[q]
o=u+p.a
p=t+p.b
n=new A.uv(w,o,p)
m=s.h(0,r.kE(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aXk(d,o,p,w,h)}}}
A.aZm.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aZm&&e.a===this.a&&e.b.G(0,this.b)},
ga5(d){return B.bC(B.Z7(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFY.prototype={
a8(){return"RetinaMode."+this.b}}
A.cT8.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aZn.prototype={
O(){var w=null,v=x.m
return new A.bdw(new A.e2O(B.l3(v),B.mi(w,w,w,v,x.K),D.lAr),w,w)}}
A.bdw.prototype={
dfC(){return},
gGL(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJE(w.gGL())
w.dfC()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hh()
w=q.c
w.toString
w=A.a28(w,D.ym)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a28(w,D.lLx)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bJC(!0,t)
if(q.x!==B.kB(u)){w=q.y
if(w!=null)w.b6(0)
q.x=B.kB(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ei(new B.mK(new A.iEZ(),new B.kv(w,t),t.j("mK<dX.T,Hw>"))).l3(q.gcTz())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGL()
q.a.toString
r=w.bbd(v.a,t,p)}else r=!0
if(r){w=q.gGL()
q.a.toString
q.f=A.kKZ(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGL()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJF(v.a,q.gGL(),B.I(x.S,x.i))
r=!0}if(r)q.bp4(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJE(q.gGL())
w=q.f
w===$&&B.c()
v=q.gGL()
q.a.toString
u=w.bbd(w.a,v,null)
if(u){w=q.f
v=q.gGL()
q.a.toString
q.f=A.kKZ(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGL()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJF(w.a,v,B.I(x.S,x.i))}w=d.dx
w===$&&B.c()
v=q.a
t=v.dx
t===$&&B.c()
if(w!==t)u=!0
w=d.x
w===$&&B.c()
t=v.x
t===$&&B.c()
if(w===t){w=d.y
w===$&&B.c()
s=v.y
s===$&&B.c()
s=w!==s
w=s}else w=!0
if(w){w=v.y
w===$&&B.c()
u=C.dr.mz(u,!q.e.di4(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajZ.kx(C.m,C.m)){w=q.a
w.toString
q.e.dHT(w,q.f)}}if(u){q.a.toString
q.e.p9(D.CB)
w=q.c
w.toString
w=A.a28(w,D.ym)
w=w==null?null:w.a
w.toString
q.bp4(w)}else{q.a.toString
if(!D.Hq.G(0,D.Hq))q.e.dMK(D.Hq)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b6(0)
w.a.toString
w.e.p9(D.CB)
v=w.z
if(v!=null)v.b6(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cc0()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a28(d,D.ym),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aVm(C.e.a_(o)))return C.a4
w=q.aoE(o)
v=q.f
v===$&&B.c()
u=v.b_W(w)
v=q.r
v===$&&B.c()
t=v.bBi(n,w)
v=q.e
v.bDy(t,u,new A.iEW(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bZH(t)
v=B.U(o).j("a1<1,K7>")
r=B.E(new B.a1(o,new A.iEX(q,n),v),v.j("ak.E"))
C.b.a2(r,new A.iEY(w))
return new A.awN(new B.jh(C.e1,p,C.ex,C.v,r,p),p)},
bhN(d,e,f){var w,v,u,t=this,s=new B.cb($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNO(0,d)
v=t.a
v.toString
u=r.b8V(w,v,s)
t.a.toString
return A.lnI(new B.dp(s,x.h),d,null,u,new A.iEQ(t,e),t.gcTx(),D.Hq,t)},
cTA(d){var w,v,u=this,t=u.aoE(d.ga3a(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b0g(w,w.d,t,d.ga3a(0))
s=u.aVm(t)
if(!s)u.bp7(v,!0)
u.a.toString
u.e.bFw(D.CB,3,v)},
bp4(d){var w,v=this,u=v.aoE(d.e),t=v.r
t===$&&B.c()
w=t.bBi(d,u)
if(!v.aVm(u))v.bp7(w,!0)
v.a.toString
v.e.bFw(D.CB,Math.max(1,2),w)},
bp7(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rC(0,1)
v=r.f
v===$&&B.c()
u=v.b_W(d.a)
t=r.e.bDy(w,u,new A.iER(r,u,!0))
v=w.b
C.b.a2(t,new A.iES(A.kpH(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Mj(0)},
aoE(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cTy(d,e,f){B.a75().$1(J.cc(e))
this.a.toString},
cZz(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdi3())return
w.a.toString
D.Hq.a32(new A.iET(w),new A.iEU(w))},
bsc(){var w,v,u,t=this,s=t.c
s.toString
s=A.a28(s,D.ym)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b0g(w,w.d,t.aoE(v),v)
v=t.e
t.a.toString
v.bsb(v.aRs(u.rC(0,Math.max(1,2)),u),D.CB)
t.k(new A.iEV())},
aVm(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bgz.prototype={
dW(){this.ff()
this.fa()
this.lJ()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glw())
w.dD$=null
w.aj()}}
A.bJD.prototype={
F(){},
dG_(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hdW[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kce?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nj(d,$.l_z(),new A.e39(t),null)},
bZG(d,e){return null}}
A.cxj.prototype={}
A.bQH.prototype={}
A.cMp.prototype={}
A.hGp.prototype={
L(d,e){this.a.push(e)
this.b=this.b+J.aK(e)},
bB(d){var w,v,u,t,s,r,q,p=this
if(p.c!=null)return
w=p.b
p.c=new Uint8Array(w)
for(w=p.a,v=w.length,u=0,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=p.c
r.toString
q=J.x(s)
C.a7.fP(r,u,u+q.gE(s),s)
u+=q.gE(s)}p.a=null}}
A.W3.prototype={
I6(d,e){var w=null,v=B.yi(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cNU(d,new B.Fk(v,u.j("Fk<1>")),e)
t.hL(new A.dqL(v),new A.dqM(v),x.H)
return B.aST(new B.kD(v,u.j("kD<1>")),t,d.a,new A.dqN(this,d),1)},
xs(d,e,f,g){return this.cNV(d,e,f,g)},
cNU(d,e,f){return this.xs(d,e,f,!1)},
cNV(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xs=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dqH(c9)
c3=new A.dqG(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ez(q,0,null)}catch(d3){if(x.Y.b(B.an(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dqJ(c1,r,d0)
o=null
a9=A.l9F()
n=a9
m=new A.dqF(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.Tc()
a6=!new B.B(Date.now(),0,!0).cD(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.d(c3.$1(B.Tc()),$async$xs)
case 13:a6=d5
u=a6
w=1
break
t=4
w=12
break
case 10:t=9
c4=s.pop()
l=!0
w=12
break
case 9:w=4
break
case 12:case 8:k=null
j=null
if(l)i=null
else{a6=x.N
i=B.I(a6,a6)
h=o==null?null:B.Tc().b
g=null
if(h!=null){g=h
b0=g.bx()
a6=C.b_V[B.e5(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jA[B.z(b0)-1]
b4=C.h.q(B.v(b0))
b5=B.dy(b0)<=9?" 0":" "
b6=C.h.q(B.dy(b0))
b7=B.er(b0)<=9?":0":":"
b8=C.h.q(B.er(b0))
b9=B.xe(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.xe(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.Tc().c
e=null
if(f!=null){e=f
J.bn(i,"if-none-match",e)}i=i}w=14
return B.d(p.$1$additionalHeaders(i),$async$xs)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eN()
t=18
c8=a0
w=21
return B.d(c3.$1(B.Tc()),$async$xs)
case 21:c8.slA(d5)
t=4
w=20
break
case 18:t=17
c5=s.pop()
l=!0
w=22
return B.d(p.$0(),$async$xs)
case 22:a1=d5
a2=null
a3=null
a2=a1.a
a3=a1.b
c0=a2
k=c0
j=a3
w=20
break
case 17:w=4
break
case 20:if(!l){m.$2$bytes$headers(null,j.e)
i=a0.c2()
u=i
w=1
break}case 16:w=j.b===200?23:24
break
case 23:m.$2$bytes$headers(k,j.e)
w=25
return B.d(c3.$1(k),$async$xs)
case 25:i=d5
u=i
w=1
break
case 24:i=J.aK(k)
if(i===0){i=B.kHI(j.b,c1.a)
throw B.K(i)}c2.$0()
t=27
w=30
return B.d(c3.$1(k),$async$xs)
case 30:i=d5
u=i
w=1
break
t=4
w=29
break
case 27:t=26
c6=s.pop()
a4=B.ci(c6)
B.UN(new B.afj("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
w=29
break
case 26:w=4
break
case 29:t=2
w=6
break
case 4:t=3
c7=s.pop()
i=B.an(c7)
w=i instanceof B.RJ?31:33
break
case 31:c2.$0()
w=34
return B.d(c3.$1($.kxj()),$async$xs)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Un?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.d(c3.$1($.kxj()),$async$xs)
case 40:u=d5
w=1
break
case 39:if(d2||r.b==null)throw c7
u=r.xs(c9,d0,d1,!0)
w=1
break
w=36
break
case 37:c2.$0()
if(d2||r.b==null)throw c7
u=r.xs(c9,d0,d1,!0)
w=1
break
case 36:case 32:w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$xs,v)},
Ih(d){return new B.iv(this,x.ap)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.W3&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dqO.prototype={
b8V(d,e,f){var w=this,v=w.dG_(e.c,d,e),u=w.bZG(d,e)
return new A.W3(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c8U()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e3a.prototype={}
A.brn.prototype={
gLs(){return D.bR4}}
A.atj.prototype={
rC(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.atj(w.bFB(0,new B.mW(v.a-e,v.b-e,u)).bFB(0,new B.mW(t.a+e,t.b+e,u)),this.a)},
dzA(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.brn(this.a)
w=x.D
v=v.b
return new A.atj(A.db4(new B.mW(Math.max(t,d),u.b,w),new B.mW(Math.min(v.a,e),v.b,w)),this.a)},
dzB(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.brn(this.a)
w=x.D
v=v.b
return new A.atj(A.db4(new B.mW(u.a,Math.max(t,d),w),new B.mW(v.a,Math.min(v.b,e),w)),this.a)},
aCt(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cMr(C.h.du(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aCt(0,e,!1)},
gLs(){return new B.iN(this.dmJ(),x.bz)},
dmJ(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLs(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.uv(r,n,q),1
case 8:case 6:++n
v=5
break
case 7:case 3:++q
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
q(d){var w=this.b
return"DiscreteTileRange("+w.a.q(0)+", "+w.b.q(0)+")"}}
A.bJE.prototype={
b0g(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aKs(g==null?d.e:g,f)
u=d.yv(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kE4(B.vd(w.bb(0,v.Lh(0,C.ab)),w.aO(0,v.Lh(0,C.ab))),this.a,f)},
bBi(d,e){return this.b0g(d,null,e,null)}}
A.ajL.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajL&&e.b.G(0,this.b)},
ga5(d){return this.b.ga5(0)}}
A.bJF.prototype={
c_W(d,e){return this.d.b9(0,e,new A.e3b(this,d,e))}}
A.Hw.prototype={
ga3a(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VQ.prototype={
cnm(){var w,v,u,t,s,r,q,p,o=this,n=o.gaj1(),m=o.e,l=o.N4(new B.ad(n.a,n.d),m)
n=o.gaj1()
w=o.N4(new B.ad(n.c,n.b),m)
v=o.aKr(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kor(t,q,r,u)}p=o.N4(o.gaj1().geb(),m)
n=o.gaj1()
return A.lgD(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.lh7(w.f,w.r):v},
gaHb(){var w=this,v=w.z
return v==null?w.z=w.yv(w.d,w.e).bb(0,w.gab(0).pv(C.ab)):v},
dNA(d){var w=this
if(d.G(0,w.r))return w
return A.djb(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dNC(d){var w=this
if(d===w.f)return w
return A.djb(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dNB(d){var w=this
if(D.OV===w.a)return w
return A.djb(w.d,D.OV,null,null,w.r,w.f,w.w,w.e)},
bNM(d,e){var w=this,v=w.cfT(d)
return A.djb(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cfT(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.ud(d.a,w)},
yv(d,e){var w=e==null?this.e:e
return this.a.Sp(d,w)},
aj9(d){return this.yv(d,null)},
N4(d,e){var w=e==null?this.e:e
return this.a.bJJ(d,w)},
ajX(d){return this.N4(d,null)},
aKr(d){var w=this,v=d==null,u=w.yv(D.aLz,v?w.e:d)
return 2*Math.abs(w.yv(D.aeZ,v?w.e:d).a-u.a)},
b9I(){return this.aKr(null)},
aKs(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaj1(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aKs(t,t)
w=u.gab(0).jg(0,v*2)}t=u.yv(u.d,t)
t=u.x=B.azL(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bM1(d,e,f){var w=f?-1:1,v=B.lW(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AG(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.hc(v,e)},
bM0(d,e){return this.bM1(d,e,!0)},
bBM(d){return C.e.ah(d,-1/0,1/0)},
bJI(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.yv(w.d,u).aO(0,A.axq(d.bb(0,w.r.pv(C.ab)),w.f*0.017453292519943295)),s=w.aKr(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.N4(new B.ad(r,t.b),v)},
aiz(d){return this.bJI(d,null)},
bGc(d,e){var w=this,v=A.axq(d.bb(0,w.r.pv(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aKs(e,w.e))
return w.ajX(w.aj9(w.d).aO(0,v))},
ga5(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VQ&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cy9.prototype={}
A.ecG.prototype={}
A.cya.prototype={}
A.cWq.prototype={
dwf(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.cAu(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.U(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cWs(r,d),w),new A.cWt(d),v),v.j("ak.E"))
u=A.kq3(q)
t=o.bb(0,p).jg(0,2)
return d.bNM(d.N4(A.axq(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
cAu(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sp(r,u))}w=x._
l=B.E(new B.a1(l,new A.cWr(d),w),w.j("ak.E"))
q=A.kq3(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aS4.prototype={
gh_(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.h8("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4W(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().yv(d,e)
v=q.gdY().N4(q.gdY().bM0(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNM(v,q.gdY().bBM(e))
q.gh_(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5M(u,t.b,t.c))
r=A.lh8(q.gdY(),f,g,s,i)
if(r!=null)q.pm(r)
q.gh_(0)
return!0},
Mt(d,e,f,g){return this.b4W(d,e,f,null,C.ab,g)},
dDd(d,e,f,g,h){return this.b4W(d,e,f,null,g,h)},
bM2(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gh_(0)
w=u.gdY().dNC(d)
u.gdY()
v=u.a
u.cv(0,new A.a5M(w,v.b,v.c))
u.pm(new A.bxJ(f,g,u.gdY()))
return!0},
b6T(d,e,f){return this.bM2(d,e,null,f)},
dD8(d,e,f,g,h,i){return new B.c4Y(this.b4W(d,e,!0,null,h,i),this.bM2(f,!0,null,i))},
c2E(d){var w,v=this
if(!d.G(0,D.bxh)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5M(v.gdY().dNA(d),w.b,w.c))
return!0}return!1},
sh_(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dNB(e)
if(o==null)o=A.kH9(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhw(u)
if((w&2)===0)q.JF(D.a0n)
if((w&16)!==0)q.JE(D.a0n)
t=q.blt(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pm(new A.aSa(D.a0n,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pm(new A.aS9(D.a0n,p.gdY()))}p=$.iL.kW$
p===$&&B.c()
w=q.gb1E()
p.aju(w)
p=$.iL.kW$
p===$&&B.c()
p.aBc(w)
if(!D.rb.G(0,D.rb)){q.biJ()
q.bnR()}}r.cv(0,new A.a5M(o,e,r.a.c))},
pm(d){var w,v=d.a
if(v===D.ak_&&d instanceof A.aS8){w=this.x
w===$&&B.c()
if(w.y){w.JE(v)
w.JF(v)}}this.gh_(0)
this.w.L(0,d)},
cCI(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kd()}}
A.a5M.prototype={}
A.aeE.prototype={
i1(d){return this.w!==d.w},
a2O(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.amo)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cWL.prototype={}
A.amo.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cHS.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cHQ.prototype={}
A.bwd.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bwd)if(this.a===e.a)w=D.rb.G(0,D.rb)
return w},
ga5(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lK2(),C.bK,C.d7,5,D.rb,C.d,C.d,C.d,C.d,C.d)}}
A.bwO.prototype={
ga5(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8R,C.z0,C.nK,C.fh,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwO
else w=!0
return w}}
A.awC.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.awC)if(D.Th.G(0,D.Th))if(this.e==e.e)if(C.kc.G(0,C.kc))w=this.dx.G(0,e.dx)
return w},
ga5(d){return B.cW([D.OV,D.Th,13,0,this.e,null,null,C.kc,null,null,null,null,null,null,null,null,null,D.bSM,null,!1,this.dx,C.kc])}}
A.aPr.prototype={
O(){return new A.bWA(null,null,null)}}
A.bWA.prototype={
ap(){this.cb4()
this.d5R()
$.bv.U$.push(new A.fFa(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sh_(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cb5()},
D(d){var w,v=this,u=null
v.NX(d)
v.a.toString
w=B.a([B.Wt(0,B.PX(u,C.kc,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Cz(B.lU(new A.fF9(v,B.Ir(new B.jh(C.e1,u,C.ex,C.v,w,u),C.v,u))),u)},
ddQ(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c2E(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bv.U$.push(new A.fF7(this,w,v,d))}},
gFw(){this.a.toString
return!1},
d5R(){var w=null,v=this.a.d,u=A.kH9(v),t=B.fh(w,w,w,1,w,this)
v=new A.aS4(new B.mZ(w,w,x.f2),new A.a5M(u,v,t),$.a3())
t.fR()
t.hP$.L(0,v.gcCH())
this.e=v}}
A.bfH.prototype={
ap(){this.az()
this.a.toString},
ng(){var w=this.or$
if(w!=null){w.bo()
w.kd()
this.or$=null}this.xe()}}
A.bfI.prototype={
dW(){this.ff()
this.fa()
this.lJ()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glw())
w.dD$=null
w.aj()}}
A.bwb.prototype={
bFB(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bwb(new B.mW(Math.min(w,v.a),Math.min(u,v.b),t),new B.mW(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.ds6.prototype={
b9e(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.ds7(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tX.N2(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cpZ.prototype={
bC(){var w=this.c74(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cpY.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cXC.prototype={
bC(){var w=D.bQB.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bxp.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFZ.prototype={
le(d,e){return this.c10(0,e)},
c10(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$le=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aYy(b3.a0M(),B.a([],x.b5),B.aH(x.er),new A.bu_(new B.dp(new B.cb($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQp()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQp()
if(j==null)j=x.x.a(j)
j.ns(new A.dOh(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.lln(f)
throw B.K(a2)}a2=J.l8g(b0)
l=null
if(m){l=b3.gQp()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQp()
a4=A.l8k(g,f,j==null?d.a(j):j)}else a4=A.lmV(g,f)
a3=b3.gaCw()
a4.aod()
a4.c=a3
a4.aod()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.aod()
a4.f=a3
a4.aod()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("Fk<1>")
a6=new B.Fk(a3,a5)
a7=new B.Fk(a3,a5)
a2.a.ae8(a6.gql(a6),new B.Fk(a3,a5).gC_(),a7.geQ(a7),!0)
w=9
return B.d(e.le(0,a4),$async$le)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.an(b1)
w=a2 instanceof B.RJ?10:12
break
case 10:throw b1
w=11
break
case 12:o=a2
n=B.ci(b1)
w=!J.H(q,3)?13:15
break
case 13:a2=o
a3=n
A.a6F(a2,a3)
if(a1.b(A.a6F(a2,a3)))a2=A.a6F(a2,a3)
else{A.a6F(a2,a3)
A.a6F(a2,a3)
A.a6F(a2,a3)
a5=new B.cb($.cr,a0)
A.a6F(a2,a3)
a5.a=8
a5.c=A.a6F(a2,a3)
a2=a5}w=16
return B.d(a2,$async$le)
case 16:a2=!b5
w=14
break
case 15:a2=!0
case 14:if(a2)throw b1
case 11:w=8
break
case 5:w=2
break
case 8:w=p!=null?17:18
break
case 17:w=!J.H(q,3)?19:21
break
case 19:a2=p
A.a6E(a2)
if(a1.b(A.a6E(a2)))a2=A.a6E(a2)
else{A.a6E(a2)
A.a6E(a2)
A.a6E(a2)
a3=new B.cb($.cr,a0)
A.a6E(a2)
a3.a=8
a3.c=A.a6E(a2)
a2=a3}w=22
return B.d(a2,$async$le)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h3(new A.dOi(),null,null,null).b6(0).hi(new A.dOj())
case 18:w=23
return B.d(B.Am(A.kOU(q),null,i),$async$le)
case 23:a2=new B.cb($.cr,k)
a2.a=8
w=24
return B.d(a2,$async$le)
case 24:++q
w=3
break
case 4:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$le,v)},
bB(d){return this.a.bB(0)}}
A.bIp.prototype={
a0M(){this.aLt()
var w=this.x
return new B.PJ(new B.kD(w,B.Y(w).j("kD<1>")))}}
A.bkj.prototype={
gQp(){return this.CW}}
A.bOe.prototype={}
A.ud.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.zd(w,null).m(this.a)+", longitude:"+B.zd(w,null).m(this.b)+")"},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.ud&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","M<~>()","Q(uv)","bG(koj)","bG(Qv)","~(aBD)","C(ajR)","Q(wg)","~(A_)","wg(uv)","~(Xi)","al8(C)","~(Hc)","~(y3)","~(aip)","~(aiq)","~(a3y)","~(at,el)","~(K1)","xZ(kR,r5)","~([@])","~(@)","~(ED)","Q(r5)","al9()","~(Ha)","~(x0,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qR(Qv)","C(koj)","C(Qv)","~(Wp)","~(Nh)","dr(r)","~(Hw)","~(wg,at,el?)","Hw(r6)","~(Hb)","K7(ajL)","r(K7,K7)","~(uv)","r(wg,wg)","~(Hw,mA<Hw>)","ad(ud)","aeF(A,bY)","aeE(A,awC,VQ)","an6<0^>(eW<0^>,eW<0^>)<de>","aFA(eW<ad>,eW<ad>)","C(C,VQ)","Q(a_c)","Q(at,el)","uv(wg)"])
A.jxM.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.k09.prototype={
$1(d){return d.a},
$S:z+6}
A.k0a.prototype={
$1(d){return d.a},
$S:z+6}
A.k0b.prototype={
$1(d){return d.b},
$S:z+6}
A.k0c.prototype={
$1(d){return d.b},
$S:z+6}
A.iYl.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iYm.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iYo.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iYp.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iYk.prototype={
$1(d){var w=null
return B.ba(B.a([B.am(!1,C.Z,w,w,!0,w,w,new A.iYi(d),w,w),B.aY(C.fU,w,new A.iYj(d),w)],x.p),w,w,w,D.lty)},
$S:6}
A.iYi.prototype={
$0(){B.a2(this.a,!1).T(!1)
return null},
$S:0}
A.iYj.prototype={
$0(){B.a2(this.a,!1).T(!0)
return null},
$S:0}
A.iYn.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.v(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iYv.prototype={
$1(d){var w=this.a
return w.k(new A.iYu(w,d))},
$S:5}
A.iYu.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iYw.prototype={
$1(d){return this.a.k(new A.iYt())},
$S:3}
A.iYt.prototype={
$0(){},
$S:0}
A.iYx.prototype={
$1(d){var w=this.a
return w.k(new A.iYs(w,d))},
$S:5640}
A.iYs.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iYy.prototype={
$0(){var w=this.a
return w.k(new A.iYr(w,this.b))},
$S:0}
A.iYr.prototype={
$0(){return C.b.ce(this.a.ay,this.b)},
$S:0}
A.iYz.prototype={
$0(){var w=this.a
return w.k(new A.iYq(w))},
$S:0}
A.iYq.prototype={
$0(){var w,v=$.a3(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bbH(u,t,v))},
$S:0}
A.i57.prototype={
$0(){var w=this.a
return w.k(new A.i56(w))},
$S:0}
A.i56.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i5a.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5641}
A.iYB.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iYC.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iYI.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iYJ.prototype={
$1(d){var w=this.a
return w.k(new A.iYH(w,d))},
$S:833}
A.iYH.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.e(this.b)},
$S:0}
A.iYK.prototype={
$1(d){var w,v,u=new B.B(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dr(w.a+u.bz(v).a)}t.as=u
if(t.c!=null)t.k(new A.iYG())},
$S:136}
A.iYG.prototype={
$0(){},
$S:0}
A.iYL.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iYD.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iYE.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iYF.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iYA.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iYO.prototype={
$1(d){var w=this.a
return w.k(new A.iYN(w,d))},
$S:5}
A.iYN.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iYP.prototype={
$0(){var w=this.a
return w.k(new A.iYM(w))},
$S:0}
A.iYM.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.B(Date.now(),0,!1)},
$S:0}
A.cYt.prototype={
$1(d){var w,v,u=this.a,t=u.c
if((t.a.a&30)!==0)return null
w=--u.a
v=u.e
v[this.b]=d
if(w!==0)return null
if(!u.b)return null
u=u.$ti.j("dh<1>")
u=B.E(new B.dh(v,u),u.j("F.E"))
t.iv(0,u)},
$S(){return this.a.$ti.j("bG(1)")}}
A.cYu.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pw(d,e)},
$S:70}
A.e_m.prototype={
$0(){return this.a.d95(this.b)},
$S:0}
A.e_l.prototype={
$1(d){return d.ga1c()},
$S(){return this.a.$ti.j("Q(CN<1>)")}}
A.dEZ.prototype={
$1(d){var w,v,u=this,t=u.a.a1Y(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:708}
A.djE.prototype={
$0(){},
$S:0}
A.dje.prototype={
$0(){return B.Xj(this.a,-1,null)},
$S:550}
A.djf.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiL()
d.U=u
d.aL=w.gcG6()
d.aP=v.gF3()
d.bj=v.gb5s()
d.bn=u},
$S:549}
A.djg.prototype={
$0(){return B.aet(this.a,null,null)},
$S:596}
A.djh.prototype={
$1(d){d.p2=this.a.d.gCB()},
$S:590}
A.dji.prototype={
$0(){return B.edN(this.a,null)},
$S:535}
A.djj.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.djd()},
$S:534}
A.djd.prototype={
$1(d){},
$S:75}
A.djk.prototype={
$0(){return B.aQm(this.a,null)},
$S:589}
A.djl.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.djc()},
$S:587}
A.djc.prototype={
$1(d){},
$S:75}
A.djm.prototype={
$0(){return B.kJY(this.a,null)},
$S:921}
A.djn.prototype={
$1(d){var w=this.a
d.ax=w.gcH7()
d.ay=w.gcH9()
d.ch=w.gcH5()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1561}
A.djD.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gh_(0)
s.gh_(0)
s=s.gdY()
w=d.gAU()
t.a.d.gh_(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bGc(d.gj9(),v)
t.JF(D.a0o)
t.JE(D.a0o)
t.a.d.Mt(u,v,!0,D.a0o)},
$S:582}
A.djA.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hr(0)
return}w=new A.djC(d,this.a,f)
d.fR()
d.hP$.L(0,w)
f.sS(0,!0)
e.bU(new A.djB(d,w,f),x.P)},
$S:5642}
A.djC.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hr(0)
w.aC(0,this)
this.c.sS(0,!1)}},
$S:0}
A.djB.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sS(0,!1)},
$S:9}
A.djx.prototype={
$0(){var w,v=this.a.gPb(),u=this.b.a
A:{C.any.G(0,u)
C.anr.G(0,u)
C.anx.G(0,u)
C.ans.G(0,u)
w=C.FS.G(0,u)
if(w){w=C.FS
break A}w=C.FQ.G(0,u)
if(w){w=C.FQ
break A}w=C.FR.G(0,u)
if(w){w=C.FR
break A}w=C.FP.G(0,u)
if(w){w=C.FP
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:648}
A.djy.prototype={
$0(){var w=this.a.gaTI().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:648}
A.djz.prototype={
$0(){var w=this.a.gaTH().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:648}
A.djt.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kqq(new B.bH(d,w),1,w.j("F.E")).I(0,A.kN7(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.djv(f,g),g.j("eW<0>"))
w=new A.dju(e,v)
v.b0(0,w)
return new A.djw(v,w)},
$S:5644}
A.djv.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kN7(w[3],w[0],this.b))},
$S(){return this.b.j("eW<0>(eW<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qR,dG<0>,eW<0>,qR,dG<0>))")}}
A.dju.prototype={
$0(){var w=this.b
return this.a.$1(w.gS(w))},
$S:0}
A.djw.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.djq.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzQ(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjW()).bg(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bg(0,5)
m=l.a.d
k=m.gdY()
v=m.gdY()
u=m.gdY()
t=v.d
s=v.e
r=v.yv(t,s).bb(0,v.r.pv(C.ab))
q=v.a
p=q.Sp(u.d,s)
o=q.Sp(t,s)
v=(v.f!==0?v.bM1(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pv(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sp(k.d,u)
p=o.bb(0,n)
m.Mt(v.bJJ(k.f!==0?k.bM0(o,p):p,u),l.a.d.gdY().e,!0,D.a0p)},
$S:283}
A.djr.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mt(w.gdY().d,w.gdY().e+v,!0,D.a0p)},
$S:1401}
A.djs.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6T(w.gdY().f+v,!0,D.a0p)},
$S:1401}
A.djp.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.lk,t,1,t,s),q=s.a.d
q.gh_(0)
q.gh_(0)
w=B.fh(t,C.a8R,C.z0,1,t,s)
w.fR()
q=w.jd$
q.b=!0
q.a.push(new A.djo(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gh_(0)
s=q.j("kX<dx.T>")
return new B.c6L([new B.dw(w,new B.kX(new B.nR(C.nK),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qR,dG<0>,eW<0>,qR,dG<0>)(0)")}}
A.djo.prototype={
$1(d){if(d.gvB())this.a.e0(0)
if(d===C.dL)this.a.a2f(0)},
$S:71}
A.iBK.prototype={
$1(d){return d instanceof B.NN},
$S:67}
A.hss.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.iq("All markers must have finite `point`s"))
return this.b.b65(w)},
$S:708}
A.hst.prototype={
$0(){return new B.iN(this.bQ5(),x.Q)},
bQ5(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
return function $async$$0(a6,a7,a8){if(a7===1){t.push(a8)
v=u}for(;;)switch(v){case 0:s=w.x,r=-s,q=s===0,p=w.c,o=w.e,n=w.a,m=w.f,l=w.r,k=w.w,j=w.b,i=0
case 2:if(!(i<2)){v=4
break}h=j[i]
g=h.d
f=0.5*g
n.a.toString
e=h.e
d=0.5*e
a0=p[i]
a1=D.tX.N2(0,a0.a,a0.b,o)
a2=new A.hsu(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
a3=a2.$1(0)
v=a3!=null?5:6
break
case 5:v=7
return a6.b=a3,1
case 7:case 6:if(q){v=3
break}a4=r
case 8:a5=a2.$1(a4)
if(a5==null){v=10
break}v=11
return a6.b=a5,1
case 11:case 9:a4-=s
v=8
break
case 10:a4=s
case 12:a5=a2.$1(a4)
if(a5==null){v=14
break}v=15
return a6.b=a5,1
case 15:case 13:a4+=s
v=12
break
case 14:case 3:++i
v=2
break
case 4:return 0
case 1:return a6.c=t.at(-1),3}}}},
$S:5646}
A.hsu.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q4(B.vd(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.nb(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5647}
A.hNd.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b9e(o.b.b,d).a
v=o.c.b
if(!n.bAl(w,v))return D.a5h
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kUk(s,t,q.a,q.b,p.a,p.b)<=m)return D.a5f}return D.a5g},
$S:z+11}
A.hNf.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2Q$
if(w==null)w=C.cO
$.bV()
r.c.of(w,B.cm())}w=r.c
v=p.b
u=p.w
u.toString
w.kK(v,u)
u=$.bV().r
v=x.v
p.b=new B.fp(u,C.bZ,q,q,B.a([],v))
p.w=null
if(p.e){t=p.c
s=p.r
s.toString
w.kK(t,s)
p.c=new B.fp(u,C.bZ,q,q,B.a([],v))
p.r=null
w.a.restore()}}r.c.kK(p.a,p.d)
p.a=new B.fp($.bV().r,C.bZ,q,q,B.a([],x.v))
p.d=B.cm()},
$S:0}
A.hNe.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b9e(n.c.b,d).a
v=B.eN()
l=n.d
v.slA(l.b)
if(!m.bAl(w,v.c2()))return D.a5h
u=l.gbLz()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.Ht.G(0,D.Ht)
$.bV()
q=B.cm()
q.c=v.c2()
q.d=C.vo
q.e=C.Gw
q.b=C.dc
q.a=C.jm
m.d=q
q.r=l.gS(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dYM(w,!1,l,m,D.bkR,s)
o.cdD(m,!1,w,D.bkR,l,s)
o.dgY(p)}return D.a5g},
$S:z+11}
A.hNa.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:27}
A.hNb.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:27}
A.hN9.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:27}
A.hNc.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:27}
A.cU0.prototype={
$0(){if(++this.a.a>30)throw B.K(B.BC("Infinite loop going beyond 30 for world width "+B.e(this.b)))},
$S:0}
A.dEY.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5648}
A.dYN.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bkv(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iF_.prototype={
$0(){},
$S:0}
A.iF0.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kq0(C.aa,w,w,w,w,C.oL,C.auB,w,u,!1,!1,!1,v.a.c.b,C.qf,1,w)},
$S:5649}
A.ehB.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bZa(t)
r.toString
u=u.b
w=C.e.f8(s.Sp(new A.ud(0,-180),t).a/u)
v=C.e.f3(s.Sp(new A.ud(0,180),t).a/u)
return new A.al9(A.kE4(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e30.prototype={
$1(d){return null},
$S:z+3}
A.e3_.prototype={
$1(d){return B.fh(null,C.fh,null,1,null,this.a)},
$S:z+30}
A.e33.prototype={
$1(d){return this.a.c?d.gdO(d):0},
$S:z+31}
A.e32.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e38.prototype={
$1(d){this.b.dNx(new A.e34(this.a))},
$S:z+3}
A.e34.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.fh,null,1,v,w.d)},
$S:z+4}
A.e37.prototype={
$1(d){var w=this.a
this.b.a32(new A.e35(w),new A.e36(w))},
$S:z+4}
A.e36.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e35.prototype={
$1(d){this.a.b.e=C.fh},
$S:z+4}
A.e2Z.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e2Y.prototype={
$1(d){var w=this.a,v=w.b
v.sS(0,v.a)
w.b.A6(0,0).bU(new A.e2X(w),x.P)},
$S:z+4}
A.e2X.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e31.prototype={
$1(d){B.a75().$1(J.cc(d))
return!1},
$S:751}
A.e2S.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e2T.prototype={
$1(d){return d.e},
$S:z+53}
A.e2U.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e2R.prototype={
$1(d){return d.Q&&this.a!==D.CB},
$S:z+7}
A.e2P.prototype={
$1(d){return!0},
$S:z+7}
A.e2Q.prototype={
$1(d){return!0},
$S:z+7}
A.e2W.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iEZ.prototype={
$1(d){return new A.Hw(d)},
$S:z+38}
A.iEW.prototype={
$1(d){return this.a.bhN(d,!1,this.b)},
$S:z+9}
A.iEX.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_W(w.e,u.c)
w=w.gaHb()
t.a.toString
return new A.K7(v,null,s,w,u,new A.aZm(v,u))},
$S:z+40}
A.iEY.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.W(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.W(w,v)
return t},
$S:z+41}
A.iEQ.prototype={
$1(d){if(this.b)this.a.cZz(d)},
$S:z+42}
A.iER.prototype={
$1(d){return this.a.bhN(d,this.c,this.b)},
$S:z+9}
A.iES.prototype={
$2(d,e){var w=this.a
return C.e.W(A.kpH(d.e).bb(0,w).gzQ(),A.kpH(e.e).bb(0,w).gzQ())},
$S:z+43}
A.iEU.prototype={
$1(d){this.a.bsc()},
$S:z+3}
A.iET.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b6(0)
w.z=B.h3(new B.dr(15e4),w.gcZA())},
$S:z+4}
A.iEV.prototype={
$0(){},
$S:0}
A.e39.prototype={
$1(d){var w,v=d.ox(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cO("Missing value for placeholder: {"+B.e(d.ox(1))+"}",null))},
$S:79}
A.jqO.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aK(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.an(s)
v=B.ci(s)
r.d.pw(w,v)
J.klI(r.e.c2())
return}},
$S:712}
A.jqP.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dqL.prototype={
$1(d){this.a.bB(0)
return null},
$S:1171}
A.dqM.prototype={
$1(d){this.a.bB(0)
return null},
$S:111}
A.dqN.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.Ad("URL",v.a,!0,C.kN,w,w,w,C.iw,!1,!0,!0,C.vR,w,u),B.Ad("Fallback URL",v.b,!0,C.kN,w,w,w,C.iw,!1,!0,!0,C.vR,w,u),B.Ad("Current provider",this.b,!0,C.kN,w,w,w,C.iw,!1,!0,!0,C.vR,w,x.fK)],x.bw)},
$S:164}
A.dqH.prototype={
$0(){return B.qK(new A.dqI(this.a))},
$S:0}
A.dqI.prototype={
$0(){var w=$.v7.EN$
w===$&&B.c()
return w.aE_(this.a)},
$S:0}
A.dqG.prototype={
$1(d){return B.avz(d).bU(this.a,x.E)},
$S:5650}
A.dqJ.prototype={
bOq(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.klW("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.d(r.d.le(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.d(A.lEg(s,new A.dqK(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c4e(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bOq(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5651}
A.dqK.prototype={
$2(d,e){this.a.a.L(0,new A.IX(d,e))
return null},
$S:5652}
A.dqF.prototype={
$2$bytes$headers(d,e){return},
$S:5653}
A.cMr.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5654}
A.e3b.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:128}
A.e3c.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aSd||w instanceof A.aSc||w instanceof A.aS7))e.a.pj(0,d)},
$S:z+44}
A.cWs.prototype={
$1(d){return this.b.yv(d,this.a.a)},
$S:z+45}
A.cWt.prototype={
$1(d){return A.axq(d,-(this.a.f*0.017453292519943295))},
$S:335}
A.cWr.prototype={
$1(d){return A.axq(d,-(this.a.f*0.017453292519943295))},
$S:335}
A.fFa.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fF9.prototype={
$2(d,e){var w,v=this.a
v.ddQ(e)
w=v.e
w===$&&B.c()
return new A.aeF(new A.fF8(v,this.b),w,null)},
$S:z+46}
A.fF8.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aeE(new A.cWL(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fF7.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pm(new A.bxI(D.i2k,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cd(v,C.eM,x.w).w.a.G(0,C.bD))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dwf(w.gdY())
w.dDd(t.d,t.e,!1,C.ab,D.ak_)}}},
$S:17}
A.ds7.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OY.b9H(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tX.N2(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.Cg(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:128}
A.dOh.prototype={
$0(){return this.a.a=!0},
$S:27}
A.dOi.prototype={
$1(d){},
$S:712}
A.dOj.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6X.prototype
w.c9w=w.F
w=A.brV.prototype
w.c6m=w.bQ
w=A.a33.prototype
w.c7x=w.D
w=A.bgz.prototype
w.cc0=w.F
w=A.bJD.prototype
w.c8U=w.F
w=A.bfH.prototype
w.cb4=w.ap
w=A.bfI.prototype
w.cb5=w.F
w=A.bxp.prototype
w.c74=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bf1.prototype,"gdfW","Zy",1)
v(o,"gdfV","aeW",1)
w(o,"gcY6","ac_",1)
v(o=A.bf2.prototype,"gdfX","aeY",1)
u(o,"gcSM","cSN",22)
w(o,"gcy9","a8_",1)
w(o=A.aYy.prototype,"gd9c","d9d",0)
w(o,"gd9e","d9f",0)
w(o,"gd9g","d9h",0)
u(o,"gd96","d97",29)
t(o,"gd9a","d9b",17)
w(o,"gd98","d99",0)
s(A,"lLF",2,null,["$1$2","$2"],["kNg",function(d,e){return A.kNg(d,e,x.C)}],48,0)
r(A,"lLG","lrB",49)
u(A.amB.prototype,"gbpf","cOK",8)
w(o=A.aSe.prototype,"gbJY","dEj",0)
u(o,"gb1E","dr3",23)
u(o,"gcSC","cSD",25)
u(o,"gcSK","cSL",12)
u(o,"gcSA","cSB",33)
u(o,"gcSE","cSF",34)
u(o,"gcSG","cSH",39)
u(o,"gcSI","cSJ",13)
u(o,"gcH7","cH8",14)
u(o,"gcH9","cHa",15)
u(o,"gcH5","cH6",16)
u(o,"gcOI","cOJ",5)
u(o,"gcHj","cHk",5)
u(o,"gcET","cEU",5)
u(o,"gcDD","cDE",5)
u(o,"gctl","ctm",8)
w(o,"gcDF","cDG",0)
u(o,"gcG6","cG7",18)
w(o,"gcE1","cE2",0)
w(o,"gd1A","axF",0)
u(o,"gcyL","cyM",8)
t(o,"gcSl","cSm",19)
q(o=A.bdd.prototype,"gd8N",0,0,function(){return[null]},["$1","$0"],["bvQ","bvP"],20,0,0)
u(o,"gcYK","cYL",21)
u(o,"gcTn","cTo",10)
w(o=A.bDq.prototype,"gF3","dEE",0)
w(o,"gb5s","b5t",0)
w(o,"gCB","dEi",0)
u(o,"gaiL","SG",10)
w(A.bdx.prototype,"gbqC","cTw",0)
u(o=A.al9.prototype,"gdg3","dg4",2)
u(o,"gdg5","dg6",2)
u(o,"gdg7","dg8",2)
t(o=A.wg.prototype,"gcSh","cSi",26)
t(o,"gcSg","bqs",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b23","F"],28,0,0)
u(o=A.bdw.prototype,"gcTz","cTA",36)
q(o,"gcTx",0,3,null,["$3"],["cTy"],37,0,0)
w(o,"gcZA","bsc",0)
w(o=A.aS4.prototype,"gcCH","cCI",0)
w(o,"gix","F",0)
r(A,"lK2","kGm",50)
p(A,"mjS","a6E",51)
r(A,"mjT","a6F",52)
p(A,"mjR","kOU",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajR,A.bbH,A.bu_,A.aNQ,A.aCV,A.aYy,A.bYl,A.cGW,A.dEX,A.iKA,A.aRz,A.r6,A.amB,A.bDq,A.aBD,A.bxN,A.b8r,A.bgd,A.brV,A.aQe,A.buN,A.a33,A.hLH,A.ee9,A.bIy,A.e2L,A.e2M,A.bJC,A.e2N,A.e2O,A.e2V,A.bJD,A.bQH,A.cMp,A.e3a,A.bJE,A.ajL,A.bJF,A.Hw,A.VQ,A.cy9,A.cya,A.a5M,A.cWL,A.cHQ,A.bwd,A.bwO,A.awC,A.bwb,A.ds6,A.bxp,A.cpY,A.cXC,A.ud])
u(B.mP,[A.jxM,A.k09,A.k0a,A.k0b,A.k0c,A.iYl,A.iYk,A.iYv,A.iYw,A.iYx,A.i5a,A.iYJ,A.iYK,A.iYA,A.iYO,A.cYt,A.e_l,A.dEZ,A.djf,A.djh,A.djj,A.djd,A.djl,A.djc,A.djn,A.djD,A.djA,A.djB,A.djt,A.djq,A.djr,A.djs,A.djp,A.djo,A.iBK,A.hss,A.hsu,A.hNd,A.hNe,A.dEY,A.e30,A.e3_,A.e33,A.e32,A.e38,A.e34,A.e37,A.e36,A.e35,A.e2Z,A.e2Y,A.e2X,A.e31,A.e2S,A.e2T,A.e2U,A.e2R,A.e2P,A.e2Q,A.e2W,A.iEZ,A.iEW,A.iEX,A.iEQ,A.iER,A.iEU,A.iET,A.e39,A.jqO,A.dqL,A.dqM,A.dqG,A.dqJ,A.dqF,A.cMr,A.cWs,A.cWt,A.cWr,A.fFa,A.fF8,A.fF7,A.dOi,A.dOj])
u(B.u2,[A.a5_,A.a50])
u(B.uN,[A.bf1,A.bf2])
u(B.p8,[A.iYm,A.iYo,A.iYp,A.iYi,A.iYj,A.iYn,A.iYu,A.iYt,A.iYs,A.iYy,A.iYr,A.iYz,A.iYq,A.i57,A.i56,A.iYB,A.iYC,A.iYI,A.iYH,A.iYG,A.iYL,A.iYD,A.iYE,A.iYF,A.iYN,A.iYP,A.iYM,A.e_m,A.djE,A.dje,A.djg,A.dji,A.djk,A.djm,A.djC,A.djx,A.djy,A.djz,A.dju,A.djw,A.hst,A.hNf,A.hNa,A.hNb,A.hN9,A.hNc,A.cU0,A.dYN,A.iF_,A.ehB,A.iEV,A.jqP,A.dqN,A.dqH,A.dqI,A.e3b,A.ds7,A.dOh])
u(B.T,[A.aA9,A.aeF,A.aUO,A.aSh,A.bDF,A.K7,A.aZn,A.aPr])
u(B.ac,[A.c8h,A.b6X,A.bdd,A.c_n,A.bg8,A.bdx,A.bgz,A.bfH])
u(B.a_T,[A.c8m,A.bg9])
u(B.qW,[A.cYu,A.djv,A.iF0,A.iEY,A.iES,A.dqK,A.e3c,A.fF9])
t(A.IX,A.bYl)
t(A.cGX,A.cGW)
t(A.cSA,A.cGX)
t(A.dZg,A.dEX)
t(A.aRA,B.dG)
u(B.amj,[A.uh,A.al8,A.duV,A.bFY,A.cT8,A.amo,A.cHS])
u(A.r6,[A.bxL,A.aSd,A.aSc,A.aS7,A.awB,A.aS9,A.bxG,A.bxH,A.aS6,A.bxE,A.aS5,A.aSb,A.aSa])
u(A.bxL,[A.aS8,A.bxF,A.bxD,A.bxK,A.bxJ,A.bxI])
u(B.a9r,[A.bg4,A.cgd,A.bfP])
t(A.an6,A.bg4)
t(A.aFA,A.cgd)
t(A.b5J,A.bfP)
t(A.aSe,A.b6X)
u(B.au,[A.bHl,A.awN])
t(A.bga,A.bg9)
t(A.b8q,A.bga)
t(A.ah0,A.b8r)
t(A.ah1,A.bDF)
t(A.b8p,A.bg8)
t(A.Fg,A.bgd)
t(A.dYM,A.hLH)
t(A.ehA,A.e2L)
t(A.al9,A.e2M)
t(A.uv,B.mW)
t(A.Qv,A.e2N)
t(A.wg,B.ry)
t(A.aZm,B.Cj)
t(A.bdw,A.bgz)
t(A.cxj,A.bQH)
t(A.hGp,B.arh)
t(A.W3,B.v_)
t(A.dqO,A.bJD)
u(A.e3a,[A.brn,A.atj])
t(A.ecG,A.cy9)
t(A.cWq,A.cya)
t(A.aS4,B.f1)
t(A.aeE,B.x1)
t(A.bfI,A.bfH)
t(A.bWA,A.bfI)
t(A.cpZ,A.bxp)
t(A.bFZ,B.ar1)
t(A.bIp,B.aKP)
t(A.bOe,A.bIp)
t(A.bkj,A.bOe)
w(A.bYl,B.dL)
v(A.b6X,B.m7)
w(A.bfP,A.amB)
w(A.bg4,A.amB)
w(A.cgd,A.amB)
w(A.b8r,A.aQe)
v(A.bg8,A.a33)
w(A.bg9,A.buN)
w(A.bga,A.brV)
w(A.bgd,A.aQe)
v(A.bgz,B.m7)
w(A.bQH,A.cMp)
v(A.bfH,B.Lw)
v(A.bfI,B.m7)
w(A.bOe,B.ZF)})()
B.px(b.typeUniverse,JSON.parse('{"aA9":{"T":[],"q":[],"w":[]},"a5_":{"T":[],"q":[],"w":[]},"bf1":{"ac":["a5_"]},"c8h":{"ac":["aA9"]},"c8m":{"cK":[]},"a50":{"T":[],"q":[],"w":[]},"bf2":{"ac":["a50"]},"aNQ":{"dO0":["0&"]},"aCV":{"dO0":["1"]},"aRA":{"dG":["ud"],"dx":["ud"],"dx.T":"ud","dG.T":"ud"},"bxL":{"r6":[]},"aSd":{"r6":[]},"aSc":{"r6":[]},"aS7":{"r6":[]},"aS8":{"r6":[]},"awB":{"r6":[]},"aS9":{"r6":[]},"bxF":{"r6":[]},"bxG":{"r6":[]},"bxH":{"r6":[]},"aS6":{"r6":[]},"bxD":{"r6":[]},"bxK":{"r6":[]},"bxE":{"r6":[]},"aS5":{"r6":[]},"bxJ":{"r6":[]},"aSb":{"r6":[]},"aSa":{"r6":[]},"bxI":{"r6":[]},"an6":{"eW":["1"],"cK":[]},"aFA":{"eW":["ad"],"cK":[]},"aeF":{"T":[],"q":[],"w":[]},"b5J":{"eW":["1"],"cK":[]},"aSe":{"ac":["aeF"]},"aUO":{"T":[],"q":[],"w":[]},"bdd":{"ac":["aUO"]},"bHl":{"au":[],"q":[],"w":[]},"aSh":{"T":[],"q":[],"w":[]},"c_n":{"ac":["aSh"]},"ah1":{"T":[],"q":[],"w":[]},"b8q":{"buN":["1","Fg<1>"],"cK":[]},"b8p":{"a33":["Fg<1>","ah0<1>","ah1<1>"],"ac":["ah1<1>"],"a33.0":"Fg<1>"},"bDF":{"T":[],"q":[],"w":[]},"awN":{"au":[],"q":[],"w":[]},"K7":{"T":[],"q":[],"w":[]},"bdx":{"ac":["K7"]},"uv":{"mW":["r"],"mW.T":"r"},"wg":{"cK":[]},"aZm":{"Cj":[],"pm":[]},"aZn":{"T":[],"q":[],"w":[]},"bdw":{"ac":["aZn"]},"W3":{"v_":["W3"],"v_.T":"W3"},"aS4":{"f1":["a5M"],"cK":[]},"aeE":{"x1":["amo"],"eA":[],"ei":[],"q":[],"w":[],"x1.T":"amo"},"aPr":{"T":[],"q":[],"w":[]},"bWA":{"ac":["aPr"]},"bFZ":{"a9g":[]},"bkj":{"ZF":[]}}'))
B.ks9(b.typeUniverse,JSON.parse('{"amB":1,"bfP":1,"bg4":1,"b8r":1,"bg8":1,"bg9":1,"bga":1,"bgd":1,"aQe":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("ZF"),R:w("u_<C>"),F:w("aZ<LD>"),e:w("cP<f?>"),E:w("u1"),r:w("aT<f>"),Y:w("cG"),d:w("bu_<@>"),W:w("M<Q>"),x:w("M<~>"),G:w("j_<Eb>"),Z:w("j_<Ep>"),c:w("j_<JO>"),f:w("j_<yj>"),b2:w("j_<CX>"),aI:w("a0Z<kJ>"),B:w("uX<~()>"),fA:w("IX"),bw:w("P<tp>"),I:w("P<aT<f>>"),O:w("P<bM>"),k:w("P<ud>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bxN>"),g:w("P<ad>"),ds:w("P<axM>"),v:w("P<mT>"),h6:w("P<ah0<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dO0<h<r>>>"),s:w("P<f>"),gM:w("P<uv>"),l:w("P<wg>"),eP:w("P<ajL>"),o:w("P<ajR>"),p:w("P<q>"),cM:w("P<bbH>"),u:w("P<C>"),A:w("P<~(A_)>"),gG:w("aRA"),j:w("h<@>"),J:w("h<r>"),gY:w("aeE"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cm"),fK:w("W3"),P:w("bG"),U:w("W8"),X:w("e8<~(A_)>"),n:w("ad"),b:w("bN"),D:w("mW<r>"),ej:w("a2V"),d9:w("ah1<at>"),cv:w("ah0<at>"),cB:w("+bytes,response(fW,zr)"),fW:w("b2"),er:w("CN<h<r>>"),fM:w("aYy<h<r>>"),da:w("zr"),N:w("f"),ap:w("iv<W3>"),aH:w("Xi"),m:w("uv"),K:w("wg"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zA"),d_:w("f1<Q>"),dT:w("al9"),f2:w("mZ<r6>"),gf:w("dp<h<@>>"),h:w("dp<~>"),ex:w("a5n"),gk:w("cb<h<@>>"),fg:w("cb<fW>"),ek:w("cb<Q>"),V:w("cb<~>"),q:w("yz"),f5:w("bd4<fW>"),Q:w("iN<EE>"),bz:w("iN<uv>"),bf:w("iN<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auK=new B.Au(A.lLF(),B.aB("Au<de>"))
D.bQB=new A.cpY()
D.lSL=new A.cHS(1,"offset")
D.lSq=new A.cHQ()
D.bR4=new B.uS(B.aB("uS<uv>"))
D.tX=new A.iKA()
D.lTz=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OY=new A.dZg()
D.lTy=new B.p(-180,180)
D.OV=new A.cSA()
D.Hq=new A.Qv()
D.bRe=new A.cXC()
D.rb=new A.bwO()
D.Ht=new A.bIy()
D.bSM=new A.ecG()
D.cCL=new B.bo(28,28,28,28)
D.CB=new A.cT8(0,"none")
D.e2F=new B.ah(58492,"MaterialIcons",null,!1)
D.e5y=new B.ah(984557,"MaterialIcons",null,!1)
D.edp=new B.av(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egK=new B.av(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egL=new B.av(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eid=new B.av(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekd=new B.av(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.emM=new A.bwd(9)
D.aLz=new A.ud(0,0)
D.aeZ=new A.ud(0,180)
D.eHj=new A.ud(0,-180)
D.Th=new A.ud(50.5,30.51)
D.lvp=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOX=new B.cP(null,null,D.lvp,x.e)
D.kUE=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bPg=new B.cP("leve",null,D.kUE,x.e)
D.lsC=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bOO=new B.cP("moderada",null,D.lsC,x.e)
D.l4D=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bPA=new B.cP("vigorosa",null,D.l4D,x.e)
D.hbM=w([D.bOX,D.bPg,D.bOO,D.bPA],B.aB("P<cP<f?>>"))
D.hdW=w(["a","b","c"],x.s)
D.hnB=w([],x.o)
D.b2y=w([],x.L)
D.jgt=new B.p(0,1)
D.jh3=new B.p(1,0)
D.hNt=w([C.xT,D.jgt,D.jh3,C.bq5],B.aB("P<+(r,r)>"))
D.i_5=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ak_=new A.uh(0,"mapController")
D.ak0=new A.uh(1,"tap")
D.a0k=new A.uh(10,"onMultiFinger")
D.i2i=new A.uh(11,"multiFingerEnd")
D.a0l=new A.uh(12,"flingAnimationController")
D.a0m=new A.uh(13,"doubleTapZoomAnimationController")
D.a0n=new A.uh(14,"interactiveFlagsChanged")
D.i2j=new A.uh(16,"custom")
D.a0o=new A.uh(17,"scrollWheel")
D.i2k=new A.uh(18,"nonRotatedSizeChange")
D.ak1=new A.uh(19,"cursorKeyboardRotation")
D.ak2=new A.uh(2,"secondaryTap")
D.a0p=new A.uh(20,"keyboard")
D.ak3=new A.uh(3,"longPress")
D.bcf=new A.uh(4,"doubleTap")
D.bcg=new A.uh(5,"doubleTapHold")
D.bch=new A.uh(6,"dragStart")
D.bci=new A.uh(7,"onDrag")
D.i2l=new A.uh(8,"dragEnd")
D.ak4=new A.uh(9,"multiFingerGestureStart")
D.bkR=new A.duV(0,"none")
D.jbX=new B.mW(1,1,x.D)
D.kcd=new A.bFY(0,"disabled")
D.kce=new A.bFY(1,"server")
D.lqN=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kru=new A.bHl(null)
D.bxh=new B.b2(-1/0,-1/0)
D.lse=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.kuF=new B.d6(D.lse,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lzC=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.kvm=new B.d6(D.lzC,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l_k=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l4Q=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lty=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lAr=new A.bJC(!1,0)
D.a5f=new A.al8(0,"hit")
D.a5g=new A.al8(1,"visible")
D.a5h=new A.al8(2,"invisible")
D.ym=new A.amo(0,"camera")
D.lLx=new A.amo(1,"controller")})();(function staticFields(){$.kCS=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"m00","l_z",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"m01","kxj",()=>B.kHF(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"m02","l_A",()=>{var u=B.aB("Hw")
return B.lsH(new A.e3c(),null,u,u)})
w($,"lW4","kYh",()=>B.d3([C.ni,C.nh,C.o6],B.aB("b0")))
v($,"mmu","klv",()=>$.l_R())})()};
(a=>{a["a4U53GUiZwRDRaemjxmqWQAZ3oo="]=a.current})($__dart_deferred_initializers__);