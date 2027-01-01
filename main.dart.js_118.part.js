((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kLM(d){var w,v,u,t,s,r=null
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
return new A.ajS(v,u,s,w==null?r:w,r)},
kU2(d,e,f,g){var w=new A.jyc(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lBr(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kU2(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.aa(e.c.bz(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kv_(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lGT(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lND(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f9(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lPH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b2z
w=B.U(d).j("a1<1,C>")
v=new B.a1(d,new A.k0A(),w).aW(0,C.jp)
u=new B.a1(d,new A.k0B(),w).aW(0,C.fw)
t=new B.a1(d,new A.k0C(),w).aW(0,C.jp)
s=new B.a1(d,new A.k0D(),w).aW(0,C.fw)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b2z
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b9H(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajS:function ajS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jyc:function jyc(){},
k0A:function k0A(){},
k0B:function k0B(){},
k0C:function k0C(){},
k0D:function k0D(){},
kMR(d){return new A.a51(d,null)},
lqT(){return new A.a52(null)},
a51:function a51(d,e){this.d=d
this.a=e},
bbL:function bbL(d,e,f){this.a=d
this.b=e
this.c=f},
bf5:function bf5(d,e,f,g,h,i,j,k){var _=this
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
iYM:function iYM(d){this.a=d},
iYN:function iYN(d){this.a=d},
iYP:function iYP(d){this.a=d},
iYQ:function iYQ(d){this.a=d},
iYL:function iYL(){},
iYJ:function iYJ(d){this.a=d},
iYK:function iYK(d){this.a=d},
iYO:function iYO(d,e,f){this.a=d
this.b=e
this.c=f},
iYW:function iYW(d){this.a=d},
iYV:function iYV(d,e){this.a=d
this.b=e},
iYX:function iYX(d){this.a=d},
iYU:function iYU(){},
iYY:function iYY(d){this.a=d},
iYT:function iYT(d,e){this.a=d
this.b=e},
iYZ:function iYZ(d,e){this.a=d
this.b=e},
iYS:function iYS(d,e){this.a=d
this.b=e},
iZ_:function iZ_(d){this.a=d},
iYR:function iYR(d){this.a=d},
aAa:function aAa(d,e){this.c=d
this.a=e},
c8q:function c8q(){this.d=!1
this.c=this.a=null},
i5u:function i5u(d){this.a=d},
i5t:function i5t(d){this.a=d},
c8v:function c8v(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i5x:function i5x(d,e,f){this.a=d
this.b=e
this.c=f},
a52:function a52(d){this.a=d},
bf6:function bf6(d,e){var _=this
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
iZ1:function iZ1(d){this.a=d},
iZ2:function iZ2(d){this.a=d},
iZ8:function iZ8(d){this.a=d},
iZ9:function iZ9(d){this.a=d},
iZ7:function iZ7(d,e){this.a=d
this.b=e},
iZa:function iZa(d){this.a=d},
iZ6:function iZ6(){},
iZb:function iZb(d){this.a=d},
iZ3:function iZ3(d){this.a=d},
iZ4:function iZ4(d){this.a=d},
iZ5:function iZ5(d){this.a=d},
iZ0:function iZ0(){},
iZe:function iZe(d){this.a=d},
iZd:function iZd(d,e){this.a=d
this.b=e},
iZf:function iZf(d){this.a=d},
iZc:function iZc(d){this.a=d},
bu2:function bu2(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cYF:function cYF(d,e){this.a=d
this.b=e},
cYG:function cYG(d){this.a=d},
aNU:function aNU(d,e){this.a=d
this.b=e},
aCX:function aCX(d,e){this.a=d
this.$ti=e},
aYB:function aYB(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
e_s:function e_s(d,e){this.a=d
this.b=e},
e_r:function e_r(d){this.a=d},
IZ:function IZ(d,e){this.a=d
this.b=e},
bYu:function bYu(){},
kL2(d){var w=Math.sin(A.ksY(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
ksY(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cH7:function cH7(){},
cH8:function cH8(){},
cSM:function cSM(){},
dF8:function dF8(){},
dFa:function dFa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dZm:function dZm(){},
iKX:function iKX(){},
lhj(d,e,f,g){var w=e/2
return new A.aRC(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kp2(d,e,f,g){return new A.aRC(e,f,d,g,(d+g)/2,Math.abs(d-g))},
lhk(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kp2(u,s,t,v)},
aRC:function aRC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aRD:function aRD(d,e){this.a=d
this.b=e},
lhP(d,e,f,g,h){var w
A:{if(D.a0v===h){w=new A.bxI(h,d)
break A}if(D.a0w===h){w=new A.bxG(h,d)
break A}if(D.a0y===h){w=new A.bxN(h,d)
break A}if(D.bcj===h||D.a0u===h||D.bch===h||D.ak4===h||D.a0z===h||D.i2p===h){w=new A.aSb(f,h,d)
break A}w=null
break A}return w},
uh:function uh(d,e){this.a=d
this.b=e},
r8:function r8(){},
bxO:function bxO(){},
aSg:function aSg(d,e){this.a=d
this.b=e},
aSf:function aSf(d,e){this.a=d
this.b=e},
aSa:function aSa(d,e){this.a=d
this.b=e},
aSb:function aSb(d,e,f){this.f=d
this.a=e
this.b=f},
awC:function awC(d,e){this.a=d
this.b=e},
aSc:function aSc(d,e){this.a=d
this.b=e},
bxI:function bxI(d,e){this.a=d
this.b=e},
bxJ:function bxJ(d,e){this.a=d
this.b=e},
bxK:function bxK(d,e){this.a=d
this.b=e},
aS9:function aS9(d,e){this.a=d
this.b=e},
bxG:function bxG(d,e){this.a=d
this.b=e},
bxN:function bxN(d,e){this.a=d
this.b=e},
bxH:function bxH(d,e){this.a=d
this.b=e},
aS8:function aS8(d,e){this.a=d
this.b=e},
bxM:function bxM(d,e,f){this.f=d
this.a=e
this.b=f},
aSe:function aSe(d,e){this.a=d
this.b=e},
aSd:function aSd(d,e){this.a=d
this.b=e},
bxL:function bxL(d,e){this.a=d
this.b=e},
kNT(d,e,f){return new A.an6(null,d,e,new B.e9(B.a([],x.A),x.X),new B.uY(B.I(x.M,x.S),x.B),0,f.j("an6<0>"))},
lsi(d,e){return new A.aFC(null,d,e,new B.e9(B.a([],x.A),x.X),new B.uY(B.I(x.M,x.S),x.B),0)},
kNK(d,e,f){return new A.b5M(null,d,e,new B.e9(B.a([],x.A),x.X),new B.uY(B.I(x.M,x.S),x.B),0,f.j("b5M<0>"))},
lhQ(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
amB:function amB(){},
an6:function an6(d,e,f,g,h,i,j){var _=this
_.aEl$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cl$=i
_.$ti=j},
aFC:function aFC(d,e,f,g,h,i){var _=this
_.aEl$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cl$=i},
b5M:function b5M(d,e,f,g,h,i,j){var _=this
_.aEl$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cl$=i
_.$ti=j},
aeH:function aeH(d,e,f){this.c=d
this.d=e
this.a=f},
aSh:function aSh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.kz$=m
_.dD$=n
_.c=_.a=null},
djQ:function djQ(){},
djq:function djq(d){this.a=d},
djr:function djr(d){this.a=d},
djs:function djs(d){this.a=d},
djt:function djt(d){this.a=d},
dju:function dju(d){this.a=d},
djv:function djv(d,e){this.a=d
this.b=e},
djp:function djp(){},
djw:function djw(d){this.a=d},
djx:function djx(d,e){this.a=d
this.b=e},
djo:function djo(){},
djy:function djy(d){this.a=d},
djz:function djz(d){this.a=d},
djP:function djP(d){this.a=d},
djM:function djM(d){this.a=d},
djO:function djO(d,e,f){this.a=d
this.b=e
this.c=f},
djN:function djN(d,e,f){this.a=d
this.b=e
this.c=f},
djJ:function djJ(d,e,f){this.a=d
this.b=e
this.c=f},
djK:function djK(d,e){this.a=d
this.b=e},
djL:function djL(d,e){this.a=d
this.b=e},
djF:function djF(){},
djH:function djH(d,e){this.a=d
this.b=e},
djG:function djG(d,e){this.a=d
this.b=e},
djI:function djI(d,e){this.a=d
this.b=e},
djC:function djC(d,e){this.a=d
this.b=e},
djD:function djD(d,e){this.a=d
this.b=e},
djE:function djE(d,e){this.a=d
this.b=e},
djB:function djB(d,e,f){this.a=d
this.b=e
this.c=f},
djA:function djA(d){this.a=d},
b7_:function b7_(){},
bfT:function bfT(){},
bg8:function bg8(){},
cgn:function cgn(){},
aUR:function aUR(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bdh:function bdh(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iC6:function iC6(){},
bDt:function bDt(){this.a=null},
aBE:function aBE(d,e){this.a=d
this.b=e},
bHo:function bHo(d){this.a=d},
kHL(d,e,f,g){return new A.bxQ(f,d,g,e)},
bxQ:function bxQ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aSk:function aSk(d,e){this.c=d
this.a=e},
c_w:function c_w(){var _=this
_.c=_.a=_.e=_.d=null},
hsP:function hsP(d,e){this.a=d
this.b=e},
hsQ:function hsQ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hsR:function hsR(d,e,f,g,h,i,j,k,l,m){var _=this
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
b8t:function b8t(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2T$=h
_.dvZ$=i
_.a=j
_.$ti=k},
hNA:function hNA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hNC:function hNC(d,e,f){this.a=d
this.b=e
this.c=f},
hNB:function hNB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ah2:function ah2(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
ah3:function ah3(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b8s:function b8s(d,e,f,g,h){var _=this
_.b2Q$=d
_.b2R$=e
_.b2S$=f
_.bFW$=g
_.c=_.a=null
_.$ti=h},
hNx:function hNx(d,e){this.a=d
this.b=e},
hNy:function hNy(d,e){this.a=d
this.b=e},
hNw:function hNw(d){this.a=d},
hNz:function hNz(d,e){this.a=d
this.b=e},
Fl:function Fl(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b8u:function b8u(){},
bgc:function bgc(){},
bgd:function bgd(){},
bge:function bge(){},
bgh:function bgh(){},
brY:function brY(){},
cUc:function cUc(d,e){this.a=d
this.b=e},
al9:function al9(d,e){this.a=d
this.b=e},
aQh:function aQh(){},
buQ:function buQ(){},
a35:function a35(){},
dF9:function dF9(){},
bDI:function bDI(){},
eeo(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lqo(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.eeo(p,o,t,t,r,q),k=A.eeo(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.een(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.eeo(v,u,t,t,r,q)
o=u
p=v}else{k=A.eeo(v,u,t,t,r,q)
m=u
n=v}}},
dYS:function dYS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dYT:function dYT(d,e){this.a=d
this.b=e},
hM3:function hM3(){},
een:function een(d,e){this.a=d
this.b=e},
bIB:function bIB(){},
dv6:function dv6(d,e){this.a=d
this.b=e},
awO:function awO(d,e){this.c=d
this.a=e},
K9:function K9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bdB:function bdB(){this.c=this.a=null},
iFm:function iFm(){},
iFn:function iFn(d){this.a=d},
kLz(d,e,f){return new A.ehO(B.I(x.S,x.dT),d,f,e)},
e2R:function e2R(){},
ehO:function ehO(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ehP:function ehP(d,e){this.a=d
this.b=e},
e2S:function e2S(){},
ala:function ala(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uv:function uv(d,e,f){this.c=d
this.a=e
this.b=f},
bJF:function bJF(d,e){this.a=d
this.b=e},
e2T:function e2T(){},
Qx:function Qx(){},
lon(d,e,f,g,h,i,j,k){return new A.wi(j.a32(new A.e35(k),new A.e36()),k,e,h,i,j,f,d,g,$.a4())},
wi:function wi(d,e,f,g,h,i,j,k,l,m){var _=this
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
e36:function e36(){},
e35:function e35(d){this.a=d},
e39:function e39(d){this.a=d},
e38:function e38(d){this.a=d},
e3e:function e3e(d,e){this.a=d
this.b=e},
e3a:function e3a(d){this.a=d},
e3d:function e3d(d,e){this.a=d
this.b=e},
e3c:function e3c(d){this.a=d},
e3b:function e3b(d){this.a=d},
e34:function e34(d){this.a=d},
e33:function e33(d,e){this.a=d
this.b=e},
e32:function e32(d){this.a=d},
e37:function e37(){},
e2U:function e2U(d,e,f){this.a=d
this.b=e
this.c=f},
e2Y:function e2Y(){},
e2Z:function e2Z(){},
e3_:function e3_(d,e){this.a=d
this.b=e},
e2X:function e2X(d){this.a=d},
e2V:function e2V(){},
e2W:function e2W(){},
e30:function e30(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e31:function e31(d){this.a=d},
aZp:function aZp(d,e){this.a=d
this.b=e},
bG0:function bG0(d,e){this.a=d
this.b=e},
cTk:function cTk(d,e){this.a=d
this.b=e},
aZq:function aZq(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bdA:function bdA(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kz$=e
_.dD$=f
_.c=_.a=null},
iFl:function iFl(){},
iFi:function iFi(d,e){this.a=d
this.b=e},
iFj:function iFj(d,e){this.a=d
this.b=e},
iFk:function iFk(d){this.a=d},
iFc:function iFc(d,e){this.a=d
this.b=e},
iFd:function iFd(d,e,f){this.a=d
this.b=e
this.c=f},
iFe:function iFe(d){this.a=d},
iFg:function iFg(d){this.a=d},
iFf:function iFf(d){this.a=d},
iFh:function iFh(){},
bgD:function bgD(){},
bJG:function bJG(){},
e3f:function e3f(d){this.a=d},
cxv:function cxv(){},
bQM:function bQM(){},
cMB:function cMB(){},
lEY(d,e){var w,v={},u=new B.cb($.cr,x.fg),t=new B.bd8(u,x.f5),s=new A.hGM(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eP()
w.slB(d.w.h3(new A.jre(v,s,e,t,w),!0,new A.jrf(s,t),t.gb0S()))
return u},
jre:function jre(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jrf:function jrf(d,e){this.a=d
this.b=e},
hGM:function hGM(d){this.a=d
this.b=0
this.c=null},
W5:function W5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dqX:function dqX(d){this.a=d},
dqY:function dqY(d){this.a=d},
dqZ:function dqZ(d,e){this.a=d
this.b=e},
dqT:function dqT(d){this.a=d},
dqU:function dqU(d){this.a=d},
dqS:function dqS(d){this.a=d},
dqV:function dqV(d,e,f){this.a=d
this.b=e
this.c=f},
dqW:function dqW(d){this.a=d},
dqR:function dqR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dr_:function dr_(d,e,f){this.f=d
this.r=e
this.a=f},
kPR(d){return new B.mX(C.e.f9(d.a),C.e.f9(d.b),x.D)},
kEH(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kPR(new B.ad(u,t).jg(0,e))
v=A.dbg(w,w)}else{u=A.kPR(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.dbg(u,new B.mX(C.e.f5(t.a),C.e.f5(t.b),x.D).bb(0,D.jc2))}return new A.atj(v,f)},
e3g:function e3g(){},
brq:function brq(d){this.a=d},
atj:function atj(d,e){this.b=d
this.a=e},
cMD:function cMD(d){this.a=d},
bJH:function bJH(d){this.a=d},
ajM:function ajM(d,e){this.a=d
this.b=e},
bJI:function bJI(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e3h:function e3h(d,e,f){this.a=d
this.b=e
this.c=f},
Hz:function Hz(d){this.a=d},
e3i:function e3i(){},
djn(d,e,f,g,h,i,j,k){return new A.VS(e,g,f,d,k,i,h,j)},
kHJ(d){return new A.VS(D.P_,null,null,D.Tr,13,0,D.bxi,null)},
lhO(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VS:function VS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cyl:function cyl(){},
ecM:function ecM(){},
cym:function cym(){},
cWC:function cWC(d,e,f){this.a=d
this.b=e
this.c=f},
cWE:function cWE(d,e){this.a=d
this.b=e},
cWF:function cWF(d){this.a=d},
cWD:function cWD(d){this.a=d},
aS7:function aS7(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5O:function a5O(d,e,f){this.a=d
this.b=e
this.c=f},
a29(d,e){var w=B.cd(d,e,x.gY)
return w==null?null:w.w},
aeG:function aeG(d,e,f){this.w=d
this.b=e
this.a=f},
cWX:function cWX(d,e,f){this.a=d
this.b=e
this.c=f},
amo:function amo(d,e){this.a=d
this.b=e},
cI3:function cI3(d,e){this.a=d
this.b=e},
cI1:function cI1(){},
kGW(d,e){return 0.002777777777777778*e.e*d},
bwg:function bwg(d){this.a=d},
bwR:function bwR(){},
awD:function awD(d,e){this.e=d
this.dx=e},
aPu:function aPu(d,e,f){this.c=d
this.d=e
this.a=f},
bWI:function bWI(d,e,f){var _=this
_.d=!1
_.e=$
_.kz$=d
_.dD$=e
_.or$=f
_.c=_.a=null},
fFx:function fFx(d){this.a=d},
fFw:function fFw(d,e){this.a=d
this.b=e},
fFv:function fFv(d,e){this.a=d
this.b=e},
fFu:function fFu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfL:function bfL(){},
bfM:function bfM(){},
dbg(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bwe(new B.mX(s,v,t),new B.mX(r,u,t))},
bwe:function bwe(d,e){this.a=d
this.b=e},
dsi:function dsi(d,e,f){this.a=d
this.b=e
this.c=f},
dsj:function dsj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqa:function cqa(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cq9:function cq9(){},
cXO:function cXO(){},
bxs:function bxs(){},
a6G(d){return d.b===503},
a6H(d,e){return!1},
kPw(d){return new B.dr(C.e.a_(5e5*Math.pow(1.5,d)))},
bG1:function bG1(d){this.a=d},
dOt:function dOt(d){this.a=d},
dOu:function dOu(){},
dOv:function dOv(){},
lnB(d,e){var w=null,v=B.yi(w,w,w,w,!0,x.J),u=$.biL()
if(!u.b.test(d))B.W(B.cL(d,"method","Not a valid method"))
u=x.N
return new A.bIs(v,d,e,B.iW(new B.a8E(),new B.a8F(),u,u))},
l90(d,e,f){var w=null,v=B.yi(w,w,w,w,!0,x.J),u=$.biL()
if(!u.b.test(d))B.W(B.cL(d,"method","Not a valid method"))
u=x.N
return new A.bkm(f,v,d,e,B.iW(new B.a8E(),new B.a8F(),u,u))},
bIs:function bIs(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bkm:function bkm(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bOj:function bOj(){},
ud:function ud(d,e){this.a=d
this.b=e},
lhN(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dZ(r,r.r,r.e,e.$ti.j("dZ<1>"))
r=B.Y(f)
w=new B.Cm(J.X(f.a),f.b,r.j("Cm<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.K(B.cO("Iterables do not have same length.",null))},
lgQ(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cm(J.X(d.a),d.b,w.j("Cm<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
lal(){var w=$.kDu
if(w==null)w=$.kDu=new A.cxv()
return w},
kqi(d){return new B.ad(d.a,d.b)},
axr(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kqF(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.ve(new B.ad(t,s),new B.ad(v,u))},
llL(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kUY(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kuc(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eP()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kUY(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.kuc(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.kuc(d,m.c2(),f,g,h)}},
lSe(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kuc(e,0,w,f*f,v)
v.push(e[w])
return v},
lJl(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.u2.b7p(0,0,w)
u=f*e
t=D.u2.b7p(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajS.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fL(C.e.A(v.a,6)))
u.i(0,"lon",B.fL(C.e.A(v.b,6)))
u.i(0,"t",v.c.bv().a9())
w=v.d
if(w!=null)u.i(0,"alt",B.fL(C.e.A(w,1)))
return u}}
A.a51.prototype={
O(){var w=Date.now(),v=$.a4()
return new A.bf5(new B.B(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hnH)}}
A.bbL.prototype={}
A.bf5.prototype={
ap(){this.az()
this.aeY()},
aeY(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeY=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jN(),x.U)
a0=B
a1=J
w=4
return B.d(t.akq(new B.B(Date.now(),0,!1).aN(-3456e10),new B.B(Date.now(),0,!1)),$async$aeY)
case 4:s=a0.ce(a1.ay(a3,new A.iYM(d)))
if(s!=null){r=J.x(s)
q=B.a3(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a3(r.h(s,"intensity"))
u.y=B.bb(B.e(r.h(s,"started_at"))).bS()
p=r.h(s,"ended_at")==null?null:B.bb(B.e(r.h(s,"ended_at"))).bS()
if(p!=null)u.z.san(0,C.h.q(C.e.a_(C.h.aa(p.bz(u.y).a,1e6)/60)))
o=B.bh(r.h(s,"distance_m"))
if(o==null)o=null
if(o!=null){q=C.e.A(o/1000,2)
u.Q.san(0,B.V(q,".",","))}n=B.bh(r.h(s,"calories"))
if(n!=null)u.as.san(0,C.h.q(C.e.a_(n)))
m=B.bh(r.h(s,"avg_hr"))
if(m!=null)u.at.san(0,C.e.q(m))
q=B.a3(r.h(s,"notes"))
if(q==null)q=""
u.ax.san(0,q)
q=B.a3(r.h(s,"source"))
u.CW=q==null?"manual":q
l=r.h(s,"route")
if(x.j.b(l)){r=B.a([],x.o)
for(q=J.X(l);q.l();){k=q.gt(q)
if(A.kLM(k)!=null){j=A.kLM(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.d(t.amp(d),$async$aeY)
case 5:r=a0.X(a3),q=u.ay
case 6:if(!r.l()){w=7
break}j=r.gt(r)
i=$.a4()
h=new B.Z(C.N,i)
g=new B.Z(C.N,i)
i=new B.Z(C.N,i)
f=J.x(j)
e=B.a3(f.h(j,"exercise"))
if(e==null)e=""
h.cv(0,h.a.Cb(C.F,C.G,e))
e=f.h(j,"reps")
e=B.e(e==null?"":e)
g.cv(0,g.a.Cb(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.e(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cv(0,i.a.Cb(C.F,C.G,j))
q.push(new A.bbL(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iYN(u))
return B.k(null,v)}})
return B.l($async$aeY,v)},
ZA(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$ZA=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.ag(x.q).f.aD(D.kuR)
w=1
break}r.k(new A.iYP(r))
a3=r.gv()
q=a3.n(0,$.jN(),x.U)
k=C.c.C(r.Q.a.a)
j=B.ae(B.V(k,",","."))
k=x.N
i=x.z
h=B.I(k,i)
h.i(0,"type",r.w)
h.i(0,"intensity",r.x)
h.i(0,"started_at",r.y.bv().a9())
h.i(0,"ended_at",r.y.aN(B.dS(0,0,0,0,0,C.e.a_(a4*60)).a).bv().a9())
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
return B.d(q.afk(p),$async$ZA)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.d(q.a.H("workouts").aB(0,p).N("id",h),$async$ZA)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cC(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aN(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.d(q.ajz(h,n),$async$ZA)
case 14:case 13:n=$.FG().$1(30)
if(a3.e==null)B.W(B.aa(y.b))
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
if(r.c!=null){r.k(new A.iYQ(r))
r.c.ag(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$ZA,v)},
aeX(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeX=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.d(B.aU(null,null,!0,null,new A.iYL(),p,null,!0,!0,x.y),$async$aeX)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jN(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.d(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.B(Date.now(),0,!1).bv().a9()],q,q)).N("id",r),$async$aeX)
case 4:r=$.FG().$1(30)
if(p.e==null)B.W(B.aa(y.b))
p.gaf().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.T(null)}case 1:return B.k(u,v)}})
return B.l($async$aeX,v)},
ac0(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$ac0=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.d(B.ec(p,B.L(2020,1,1,0,0,0,0),null,s,C.bk,C.bb,new B.B(Date.now(),0,!1).aN(864e8)),$async$ac0)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.d(B.ni(p,null,new B.eR(B.dy(s),B.er(s))),$async$ac0)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iYO(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$ac0,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bt
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bi7(k.w,k.x)
t=B.a_(k.gv().n(0,$.Zn(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.ar(j,!1,j,j,j,j,j,j,j,j,C.bG,j,j,j,j,k.gdg1(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.Fg.gbF(C.Fg),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bT(C.p3,q,!0,!1,p,j,new A.iYW(k),j,j,x.N)
p=k.y
p=B.ab(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JW,j,j,j,j,j,k.gcYg(),!1,j,j,j,j,j,C.bAT,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.v(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a5(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ekg,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aZ,j,j,j,1,j,j,!1,i,j,new A.iYX(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lP,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.eig,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.av,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hr(!1,j,new A.iYY(k),D.hbQ,B.d3([k.x],o),!0,o)
t=B.a5(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eT(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aZ,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lP,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.eds,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aZ,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.kvj(v==null?B.kVn(B.bi7(k.w,j)):v,u),j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.u(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a5(B.a([new B.cw(4,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aKh,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cw(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.egO,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aZ,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cw(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.egN,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.av,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.di(j,j,j,j,j,C.h_,j,j,j,j,j,j,new A.iYZ(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aU,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cJ(C.b8,j,j,B.cu(C.az,D.l_q,new A.iZ_(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.u(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.aAa(t,j),C.Q,B.b("Subida: "+B.eT(A.kv_(t),0)+" m",j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uM,C.C,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.le)
v=k.cy
t=v?j:k.gdg2()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aC(s,j,B.aM(w,j,j,C.B,j,C.A,!1),j,j)}}
A.aAa.prototype={
O(){return new A.c8q()}}
A.c8q.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.u(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.ud(u.a,u.b))}w=B.cl(12)
if(o.d&&k.length>1){t=B.ck2()
t=new A.bG1(t==null?new B.a_i(B.a([],x.O)):t)
B.oT(3,"retries")
s=x.N
t=new A.dr_(t,!0,B.I(s,s))
s=$.l0d()
t=new A.aZq("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kco
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.ah2(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kHL(B.c5(n,n,C.M,n,n,new B.cf(s,n,B.jv(C.ar,2),n,n,n,n,C.d8),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aPu(B.a([t,new A.ah3(r,0.3,n,x.d9),new A.aSk(B.a([q,A.kHL(B.c5(n,n,C.M,n,n,new B.cf(p,n,B.jv(C.ar,2),n,n,n,n,C.d8),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.krF],x.p),new A.awD(new A.cWC(k,D.cCK,18),D.emP),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lPH(l)
r=m.CW
if(r==null)r=m.y
t=B.qi(new B.D(C.B,B.kz(n,n,n,new A.c8v(s,m.b,r,n),C.bD),n),new B.cf(t,n,n,n,n,n,n,C.aG),C.hb)}t=B.a([new B.U3(1.4,B.kQ(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aJ(k?D.e5C:C.acG,n,n,n)
t.push(new B.cJ(C.b8,n,n,B.cu(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i5u(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.u(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c8v.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnw()
v=new A.i5x((e.a-w)/2,w,(e.b-w)/2)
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
u.b=C.db
u.c=4
u.d=C.vw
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
A.a52.prototype={
O(){return new A.bf6(C.c9,B.a([],x.o))}}
A.bf6.prototype={
F(){var w=this.ay
if(w!=null)w.b6(0)
w=this.ch
if(w!=null)w.b6(0)
$.km3().CT(0,!1)
this.aj()},
Wa(){var w=0,v=B.m(x.y),u,t=this,s
var $async$Wa=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.d($.ck7().aFA(),$async$Wa)
case 3:if(!e){t.k(new A.iZ1(t))
u=!1
w=1
break}w=4
return B.d($.ck7().Ll(),$async$Wa)
case 4:s=e
w=s===C.LA?5:6
break
case 5:w=7
return B.d($.ck7().wR(0),$async$Wa)
case 7:s=e
case 6:if(s===C.LA||s===C.a0l){t.k(new A.iZ2(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$Wa,v)},
aeZ(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeZ=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iZ8(t))
w=3
return B.d(t.Wa(),$async$aeZ)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c9
t.as=t.z=new B.B(Date.now(),0,!1)
w=4
return B.d($.km3().CT(0,!0),$async$aeZ)
case 4:t.ay=$.ck7().b9m(new A.cqa(D.bRa,C.i0a,3,null)).a1l(t.gcSW(),new A.iZ9(t))
t.ch=B.uw(C.lp,new A.iZa(t))
t.k(new A.iZb(t))
case 1:return B.k(u,v)}})
return B.l($async$aeZ,v)},
cSX(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajS(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lBr(s,u))return
if(s!=null)r.ax=r.ax+A.kU2(s.a,s.b,w,v)
t.push(u)},
a81(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a81=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b6(0)
g=r.ch
if(g!=null)g.b6(0)
w=3
return B.d($.km3().CT(0,!1),$async$a81)
case 3:l=r.z
q=l==null?new B.B(Date.now(),0,!1):l
if(C.h.aa(r.Q.a,1e6)/60<1){r.k(new A.iZ3(r))
p=r.c
if(p!=null)p.ag(x.q).f.aD(D.kvy)
w=1
break}r.k(new A.iZ4(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lGT(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aN(p,o.bC())}n=p
p=r.gv()
w=8
return B.d(p.n(0,$.jN(),x.U).afk(B.R(["type",r.w,"started_at",q.bv().a9(),"ended_at",q.aN(r.Q.a).bv().a9(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.kv_(g)),"source","gps","route",n],x.N,x.z)),$async$a81)
case 8:g=$.FG().$1(30)
if(p.e==null)B.W(B.aa(y.b))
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
if(r.c!=null){r.k(new A.iZ5(r))
r.c.ag(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a81,v)},
cml(d){var w=new A.iZ0(),v=d.a
return B.e(w.$1(C.h.aa(v,36e8)))+":"+B.e(w.$1(C.h.av(C.h.aa(v,6e7),60)))+":"+B.e(w.$1(C.h.av(C.h.aa(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.aa(g.a,i)/60/(h/1000)
g=C.h.aa(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a_(k.gv().p($.Zn(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bi7(k.w,j)
g=C.h.aa(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bBA)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.i_b[n]
l=C.Fg.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bT(C.p3,q,!0,!1,p,j,new A.iZe(k),j,j,x.N))}r.push(C.c2)
q=k.cml(k.Q)
p=B.u(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b1b(C.p8),j,j,j))
r.push(C.S)
q=k.ae1("Dist\xe2ncia",B.eT(k.ax/1000,2)+" km")
p=k.ae1("Ritmo",A.lND(f)+" /km")
o=k.at
r.push(B.bc(C.pL,B.a([q,p,k.ae1("Velocidade",w==null?"--":B.eT(w,1)+" km/h"),k.ae1("Calorias",B.eT(h*v*(g/60)/60,0)+" kcal"),k.ae1("Subida",B.eT(A.kv_(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.aAa(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m8,B.b(h,j,j,j,j,j,B.bp(j,j,B.u(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c4(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.C,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.ct(!1,C.M,j,C.DZ,j,j,C.bBp,j,j,j,k.gdg3(k),j,j))
else{g=k.y
r=B.aJ(g?C.uq:D.e2J,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iZf(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a5(B.a([r,C.lP,B.af(B.ct(!1,C.M,j,C.SI,j,j,q,j,j,j,g?j:k.gcyf(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dDt(!u,B.aC(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
ae1(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.u(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.u(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bu2.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.aa("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cYF(u,v),x.P).hi(new A.cYG(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dc<1>")
v=B.E(new B.dc(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNU.prototype={
bzT(d){d.jQ(this.a,this.b)},
ga5(d){return(J.b9(this.a)^B.kC(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNU&&J.H(this.a,e.a)&&this.b===e.b},
$idOc:1}
A.aCX.prototype={
bzT(d){d.L(0,this.a)},
ga5(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCX&&J.H(this.a,e.a)},
$idOc:1}
A.aYB.prototype={
c4E(d){var w,v,u,t=this,s=B.yi(null,t.gd9m(),t.gd9o(),t.gd9q(),!1,t.$ti.c)
s.r=new A.e_s(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzT(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kE(s,B.Y(s).j("kE<1>"))},
d9n(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pJ(0)
else v.b=v.a.o9(v.gd9g(),v.gd9i(),v.gd9k())},
d9p(){if(!this.d.ej(0,new A.e_r(this)))return
this.b.wN(0)},
d9r(){this.b.pJ(0)},
d9f(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wN(0)},
d9h(d){var w,v,u
this.c.push(new A.aCX(d,this.$ti.j("aCX<1>")))
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d9l(d,e){var w,v,u
this.c.push(new A.aNU(d,e))
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d9j(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eD(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IZ.prototype={}
A.bYu.prototype={}
A.cH7.prototype={}
A.cH8.prototype={
bJN(d,e){var w=D.u2.b7p(d.a,d.b,256*Math.pow(2,e))
return new A.ud(A.ksY((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.ksY(w.a*57.29577951308232/6378137,180))},
bZf(d){var w=256*Math.pow(2,d),v=D.u2.N2(0,-20037508.342789244,-20037508.342789244,w),u=D.u2.N2(0,20037508.342789244,20037508.342789244,w)
return B.ve(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cSM.prototype={
Sp(d,e){var w=D.u2.N2(0,111319.49079327358*d.b,A.kL2(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dF8.prototype={
b68(d){var w=this.a1Z(d)
return new B.ad(w.a,w.b)},
b9K(){var w=this.a1Z(D.aLx).a,v=this.a1Z(D.af3).a
return 2*(w>v?w-v:v-w)},
dGG(d,e){var w=B.eP(),v=this.b9K()
return B.za(d.length,new A.dFa(this,null,w,d,!1,v),!1,x.n)}}
A.dZm.prototype={
a1Z(d){return new B.p(111319.49079327358*d.b,A.kL2(d.a))}}
A.iKX.prototype={
N2(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b7p(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aRC.prototype={
ga5(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aRC&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.e(w.a)+", south: "+B.e(w.b)+", east: "+B.e(w.c)+", west: "+B.e(w.d)+") (longitude center: "+B.e(w.e)+") (longitude width: "+B.e(w.f)+")"}}
A.aRD.prototype={
nI(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.ud(v+(t-v)*d,w+(u.b-w)*d)}}
A.uh.prototype={
a8(){return"MapEventSource."+this.b}}
A.r8.prototype={}
A.bxO.prototype={}
A.aSg.prototype={}
A.aSf.prototype={}
A.aSa.prototype={}
A.aSb.prototype={
gaI(d){return this.f}}
A.awC.prototype={}
A.aSc.prototype={}
A.bxI.prototype={}
A.bxJ.prototype={}
A.bxK.prototype={}
A.aS9.prototype={}
A.bxG.prototype={}
A.bxN.prototype={}
A.bxH.prototype={}
A.aS8.prototype={}
A.bxM.prototype={
gaI(d){return this.f}}
A.aSe.prototype={}
A.aSd.prototype={}
A.bxL.prototype={}
A.amB.prototype={
agD(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gbpk()
u.o3(w)
u=v.b
u.b0(0,t)
u.o3(w)},
agE(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gbpk()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cOU(d){var w=this
if(w.gbs(w)!==w.aEl$){w.aEl$=w.gbs(w)
w.SD(w.gbs(w))}}}
A.an6.prototype={
gS(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gS(w)+v.gS(v))}}
A.aFC.prototype={
gS(d){var w=this.a,v=this.b
return w.gS(w).aO(0,v.gS(v))}}
A.b5M.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j4
break
case 1:w=C.j4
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
A.aeH.prototype={
O(){var w=$.a4(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aSh(new A.bDt(),new B.aPP(B.I(x.S,x.ex)),new B.f1(!1,w,v),new B.dq(new B.cb(u,t),s),new B.dq(new B.cb(u,t),s),new B.dq(new B.cb(u,t),s),new B.f1(!1,w,v),new B.f1(!1,w,v),new B.f1(!1,w,v),null,null)},
dkv(d,e,f){return this.c.$3(d,e,f)}}
A.aSh.prototype={
garS(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bK()
v.fx=w
t=w}return t},
gaqA(){var w,v=this,u=v.go
if(u===$){v.a.d.gh_(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bK()
v.go=w
u=w}return u},
boK(d){var w
this.a.d.gh_(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gPb(){var w=this.xr
w===$&&B.c()
return w},
gaTK(){var w=this.y1
w===$&&B.c()
return w},
gaTJ(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbK1())
w=v.garS()
w.fR()
w.hP$.L(0,v.gcE9())
w.fR()
w=w.jd$
w.b=!0
w.a.push(v.gcyR())
w=v.gaqA()
w.fR()
w.hP$.L(0,v.gcDN())
w.fR()
w=w.jd$
w.b=!0
w.a.push(v.gcts())
w=$.iL.kW$
w===$&&B.c()
w.aBe(v.gb1H())
v.a.d.gh_(0)
w=B.oo(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cD()
v.p2=w
v.bnW()},
e2(){var w=this
w.f=w.bhz((w.a.d.gh_(0).dx.a&1)!==0)
w.hh()},
F(){var w,v=this
v.a.d.aC(0,v.gbK1())
v.garS().F()
v.gaqA().F()
w=v.k2
w.p3$=$.a4()
w.p2$=0
w=$.iL.kW$
w===$&&B.c()
w.ajw(v.gb1H())
v.a.d.gh_(0)
w=v.p2
w===$&&B.c()
w.F()
v.biN()
v.c9B()},
dEs(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.boK(w.gdY().e)
w=v.gPb().h(0,C.FS).a
w[5].sQC(new B.ad(0,-v.x2))
w[5].sdF(0,new B.ad(0,-v.x2))
w[2].sdF(0,new B.ad(0,-v.x2))
w=v.gPb().h(0,C.FR).a
w[5].sQC(new B.ad(0,v.x2))
w[5].sdF(0,new B.ad(0,v.x2))
w[2].sdF(0,new B.ad(0,v.x2))
w=v.gPb().h(0,C.FQ).a
w[5].sQC(new B.ad(-v.x2,0))
w[5].sdF(0,new B.ad(-v.x2,0))
w[2].sdF(0,new B.ad(-v.x2,0))
w=v.gPb().h(0,C.FP).a
w[5].sQC(new B.ad(v.x2,0))
w[5].sdF(0,new B.ad(v.x2,0))
w[2].sdF(0,new B.ad(v.x2,0))}v.k(new A.djQ())},
drc(d){var w
if(d instanceof B.VJ||d instanceof B.Eo){this.a.d.gh_(0)
w=$.kYV()
w=w.gfB(w)
w=w.$1(d.b)}else w=!1
this.k2.sS(0,w)
return!1},
bhz(d){var w,v=this,u=v.c
u.toString
w=B.cd(u,C.yw,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.O6,new B.j0(new A.djq(v),new A.djr(v),x.f))
u.i(0,C.O5,new B.j0(new A.djs(v),new A.djt(v),x.Z))
if(d)u.i(0,C.O8,new B.j0(new A.dju(v),new A.djv(v,w),x.b2))
if(d)u.i(0,C.O7,new B.j0(new A.djw(v),new A.djx(v,w),x.G))
u.i(0,C.bEj,new B.j0(new A.djy(v),new A.djz(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gh_(0)
w=t.p2
w===$&&B.c()
v=(q.gh_(0).dx.a&16)!==0?s:C.c9
u=t.f
u===$&&B.c()
q=r.dkv(d,q.gh_(0),q.gdY())
r=v==null?C.lq:v
return B.wY(!0,s,B.GP(C.jz,new A.aUR(new B.y6(q,u,s,!1,s),t.gcOS(),t.gcHt(),t.gcDL(),t.gcF0(),r,t.d,s),s,t.gcSK(),t.gcSM(),t.gcSO(),t.gcSQ(),s,t.gcSS(),t.gcSU()),"FlutterMap",s,s,w,!0,s,s,s,t.gcSv(),s,s)},
cSN(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJI(d.gj9())
w=v.a.d
w.pm(new A.aSe(D.ak6,w.gdY()))}v.a.d.gh_(0)},
cSV(d){var w,v=this;--v.x
w=v.a.d
w.gh_(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6W(v.aJI(d.gj9()),!0,D.ak6)
v.a.d.gh_(0)},
cSL(d){--this.x
this.a.d.gh_(0)},
cSP(d){this.a.d.gh_(0)},
cSR(d){var w,v,u,t=this
t.a.d.gh_(0)
if(!t.k2.a)return
w=t.aJI(d.gj9())
v=t.k3
u=t.a.d
u.gh_(0)
w=C.e.av(t.k4+(w-v),360)
u.b6W(w,!0,D.ak6)
t.a.d.gh_(0)},
cST(d){if(x.ej.b(d)&&(this.a.d.gh_(0).dx.a&64)!==0&&d.gAV().b!==0)$.uc.js$.b6w(0,d,new A.djP(this))},
blx(d){return 7},
aJI(d){var w,v=this.c
v.toString
w=B.cd(v,C.eO,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JF(d){var w,v,u=this
u.ax=!1
w=u.garS()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pm(new A.aS9(d,w.gdY()))}},
JE(d){var w=this.gaqA(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pm(new A.aS8(d,w.gdY()))}},
cHi(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bci:D.ak9
u.JF(w)
u.JE(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().aiB(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cHk(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b6(0)
w=e.a.d
if((w.gh_(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gh_(0)
v=A.kGW(v.b,w.gdY())
w.gh_(0)
w.gh_(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mt(w.gdY().d,t,!0,D.bch)}return}s=d.r*57.29577951308232
if(e.r)e.cHe(d)
else{w=e.a.d
if((w.gh_(0).dx.a&140)!==0){w.gh_(0)
r=e.blx(w.gh_(0).dx)
q=(w.gh_(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gh_(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.bme(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pm(new A.awC(D.ak9,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().yv(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJM(v,n)
k=e.a.d.gdY().yv(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.yv(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btQ(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().N4(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pm(new A.awC(D.ak9,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mt(o,n,!0,D.a0u)}w=e.a.d
if((w.gh_(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pm(new A.aSe(D.a0u,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().ajb(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.ajb(w.aiB(u))
o=f.aO(0,A.axr(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajZ(o)
v=e.a.d
u.dDh(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a0u)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cHe(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gh_(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pm(new A.awC(D.bci,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btQ(w.bb(0,d.c))
w=t.a.d
u=w.gdY().ajb(w.gdY().d).aO(0,v)
w.Mt(w.gdY().ajZ(u),w.gdY().e,!0,D.bcj)}},
cHg(d){var w,v,u,t,s,r,q,p=this
p.axH()
w=p.r?D.i2r:D.i2o
if(p.z){p.z=!1
v=p.a.d
v.pm(new A.aSd(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pm(new A.aSc(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gh_(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pm(new A.bxJ(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.lhQ(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gnw()))
s=x.dJ
v=p.garS()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sS(0,0)
p.a.d.gh_(0)
v.b3_(B.bIe(1,5,1000),t/1000)},
cOT(d){var w,v=this
if(v.k2.a)return
v.JF(D.ak5)
v.JE(D.ak5)
w=v.a.d
w.gdY().aiB(d.b)
w.gh_(0)
w.pm(new A.aSg(D.ak5,w.gdY()))},
cHu(d){var w
this.JF(D.ak7)
this.JE(D.ak7)
w=this.a.d
w.gdY().aiB(d.b)
w.gh_(0)
w.pm(new A.aSf(D.ak7,w.gdY()))},
cF1(d){var w,v=this
if(v.k2.a)return
v.axH()
v.JF(D.ak8)
v.JE(D.ak8)
w=v.a.d
w.gdY().aiB(d.b)
w.gh_(0)
w.pm(new A.aSa(D.ak8,w.gdY()))},
cDM(d){var w,v,u,t,s,r,q=this
q.axH()
q.JF(D.bcg)
q.JE(D.bcg)
w=q.a.d
if((w.gh_(0).dx.a&16)!==0){v=q.bme(w.gdY().e,2)
u=q.a.d.gdY().bGg(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gh_(0)
w=s.j("kX<dx.T>")
r=q.gaqA()
q.id=new B.dw(r,new B.kX(new B.nS(C.d6),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gh_(0)
w=x.gG.j("kX<dx.T>")
q.k1=new B.dw(r,new B.kX(new B.nS(C.d6),new A.aRD(s.d,u),w),w.j("dw<dx.T>"))
r.A6(0,0)}},
ctt(d){var w,v=this
if(d===C.j4){w=v.a.d
w.pm(new A.bxH(D.a0w,w.gdY()))
v.y=!0}else if(d===C.dL){v.y=!1
w=v.a.d
w.pm(new A.aS8(D.a0w,w.gdY()))}},
cDO(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bG(0,w.gS(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mt(w,t.b.bG(0,v.gS(v)),!0,D.a0w)},
cGh(d){var w=this,v=w.p1
if(v!=null)v.b6(0)
if(++w.ok===1)w.p1=B.h2(C.lq,w.gd1K())},
cEa(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pm(new A.bxK(D.a0v,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.ajb(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.axr(w.b.bG(0,u.gS(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajZ(r)
w=p.a.d
w.Mt(q,w.gdY().e,!0,D.a0v)},
axH(){var w=this.p1
if(w!=null)w.b6(0)
this.ok=0},
cyS(d){var w
if(d===C.dL){this.y=this.ax=!1
w=this.a.d
w.pm(new A.aS9(D.a0v,w.gdY()))}},
bnW(){var w=this,v=w.x2=w.boK(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aR9(B.R([C.FS,new B.ad(0,u),C.FR,new B.ad(0,v),C.FQ,new B.ad(u,0),C.FP,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gh_(0)
s.gh_(0)
s=x.i
w.y1=w.aR9(B.R([C.anz,-0.03,C.anB,0.03],t,s),0,s)
v=w.a.d
v.gh_(0)
v.gh_(0)
w.y2=w.aR9(B.R([C.anA,-3,C.any,3],t,s),0,s)
s=w.boJ()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
biN(){var w,v,u,t,s=this,r=s.p3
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
t=t.gw9()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw9()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}for(r=s.gaTK(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw9()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw9()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}for(r=s.gaTJ(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw9()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yY()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw9()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yY()}},
cSw(d,e){var w,v,u=this
u.a.d.gh_(0)
w=B.KD(new A.djJ(u,e,D.rh))
if(w.m_()!=null){if(e instanceof B.Eo){v=w.m_().r
if(v!=null&&v.a!=null){u.p4.lN(0)
u.p4=new B.dq(new B.cb($.cr,x.V),x.h)}J.l8q(w.m_())}if(e instanceof B.VK)new A.djM(D.rh).$3$cancelLeap$leapingIndicator(w.m_(),u.p4.a,u.rx)
return C.hd}B.KD(new A.djK(u,e))
B.KD(new A.djL(u,e))
return C.hq},
boJ(){return new B.iO(this.cMV(),x.bf)},
cMV(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$boJ(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.djF()
w.a.d.gh_(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gPb(),new A.djC(w,D.rh),A.lMn(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTK(),new A.djD(w,D.rh),D.auN,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTJ(),new A.djE(w,D.rh),D.auN,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aR9(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qT,dG<0>,eW<0>,qT,dG<0>)")
u=B.fK(new B.bH(d,u),new A.djB(this,e,f),u.j("F.E"),t)
w=B.iW(null,null,x.b,t)
A.lhN(w,new B.bB(d,v.j("bB<1>")),u)
return w},
bme(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBP(w)},
btQ(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b7_.prototype={
dW(){this.ff()
this.fa()
this.lK()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glx())
w.dD$=null
w.aj()}}
A.bfT.prototype={}
A.bg8.prototype={}
A.cgn.prototype={}
A.aUR.prototype={
O(){var w=null
return new A.bdh(B.yi(w,w,w,w,!1,x.aH))}}
A.bdh.prototype={
ap(){this.bxO()
this.bvU()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxO()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b6(0).bU(v.gd8X(),x.H)}},
bvV(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kE<1>")
u=B.krZ(new B.kE(w,v),null,null,v.j("dY.T"))
t.e!==$&&B.bK()
t.e=u
s=u}t.f=s.tA(0,t.a.x).bGI(t.gcYU(),new A.iC6()).l4(t.gcTx())},
bvU(){return this.bvV(null)},
bxO(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cYV(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kz(v,w.a.e)},
cTy(d){if(this.x==null)this.x=d
else this.cHs(d)},
cHs(d){var w,v,u,t,s=this,r=s.x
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
cTB(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cTj(){var w=this,v=w.w
if(v==null)return
w.Kz(v,w.a.f)
w.w=null},
cSB(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kz(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kz(d,e){return this.cYW(d,e)},
cYW(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kz=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aBE(d.a,d.b))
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
A.bDt.prototype={
dEN(){var w=this.a
return w==null?null:w.cTB()},
b5w(){var w=this.a
return w==null?null:w.cTj()},
dEr(){var w=this.a
return w==null?null:w.cSB()},
SG(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aBE.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aBE))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bHo.prototype={
D(d){var w=null,v=B.u(d)
return B.hV(!0,new B.cJ(C.a6v,w,w,B.PZ(B.l2(w,new B.D(C.azg,B.a5(B.a([D.l4X,B.qo(D.lqO,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.C,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ec),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bxQ.prototype={}
A.aSk.prototype={
O(){return new A.c_w()}}
A.c_w.prototype={
c6(d){this.cn(d)
this.d=null},
cZt(d){this.a.toString
return B.za(2,new A.hsP(this,D.P2),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a29(d,D.ys),o=p==null?q:p.a
if(o==null)o=B.W(B.aa(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cZt(w)}u=o.b9L()
p=Math.pow(2,o.e)
t=o.gaj3()
s=o.gaHc()
return new A.awO(new B.ji(C.e1,q,C.ex,C.v,J.nm(new A.hsQ(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b8t.prototype={
duU(d,e,f){return this.bNR(new A.hNA(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c6r(d,e)
w=$.bV().r
v=x.v
o.a=new B.fp(w,C.bZ,p,p,B.a([],v))
o.b=new B.fp(w,C.bZ,p,p,B.a([],v))
o.c=new B.fp(w,C.bZ,p,p,B.a([],v))
o.d=B.cm()
o.e=!1
o.f=o.r=o.w=null
u=new A.hNC(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNR(new A.hNB(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.ah2.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.ah2&&v.b===e.b&&v.d.G(0,e.d)&&C.HP.G(0,C.HP)&&D.Hs.G(0,D.Hs)&&B.jF(u,u)&&B.jF(u,u)&&B.jF(v.a,e.a)
else w=!0
return w},
gbLD(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HP,null,null,D.Hs,C.vw,C.Gw,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga5(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbLD())
v=w.ax=B.cW(v)}return v},
gb3O(){return null}}
A.ah3.prototype={
O(){var w=this.$ti
return new A.b8s($,null,B.I(x.S,w.j("h<Fl<1>>")),null,w.j("b8s<1>"))}}
A.b8s.prototype={
D(d){var w,v,u,t=this,s=null
t.c7C(d)
w=A.a29(d,D.ys)
v=w==null?s:w.a
if(v==null)v=B.W(B.aa(y.a))
t.a.toString
w=t.b2Q$
w===$&&B.c()
w=t.bej(v,10,w,D.P2)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b8t(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b8t<1>"))
w.f=new A.dsi(v,v.gaHc(),!0)
return new A.awO(B.kz(s,s,s,w,v.gab(0)),s)},
bej(d,e,f,g){return new B.iO(this.cg7(d,e,f,g),this.$ti.j("iO<Fl<1>>"))},
cg7(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bej(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cni()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kp2(m,Math.min(90,b5.a+o),l,n)
j=B.ve(s.b68(new A.ud(k.b,k.d)),s.b68(new A.ud(k.a,k.c)))
b4.a=null
b4.a=s.a1Z(D.eHm).a
b4.b=null
b4.b=s.a1Z(D.af3).a
n=t.length,m=w.$ti.j("Fl<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.lhk(a3.a)
if(!new A.hNx(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kqF(a2.b)
a2.c!==$&&B.bK()
a2.c=a6
a5=a6}r=new A.hNz(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hNw(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hNy(k,a4).$0()){r=3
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
a9=A.llL(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.Fl(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.Fl(a3,C.b.kS(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.Fl.prototype={
gb3O(){return null}}
A.b8u.prototype={}
A.bgc.prototype={
c6(d){this.cn(d)
this.b2R$=null
this.b2S$.am(0)}}
A.bgd.prototype={}
A.bge.prototype={}
A.bgh.prototype={}
A.brY.prototype={
bQ(d,e){this.b2T$=new B.b_(0,0,0+e.a,0+e.b)},
bAo(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2T$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q4(new B.b_(r-e,s-e,w+e,v+e))},
bNR(d){var w,v,u,t={}
t.a=0
w=this.d.b9L()
v=new A.cUc(t,w)
v.$0()
if(d.$1(0)===D.a5o)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a5o:return!0
case D.a5q:break A
case D.a5p:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a5o:return!0
case D.a5q:return!1
case D.a5p:break}}}}
A.al9.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aQh.prototype={}
A.buQ.prototype={
a11(d){var w,v,u,t,s,r=this
C.b.am(r.dvZ$)
w=r.d
v=w.ajZ(w.gaHc().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3O()
if(t)continue
t=r.duU(s,v,d)
if(t)s.gb3O()}if(!t)return!1
return!0}}
A.a35.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a29(d,D.ys),o=p==null?null:p.a
if(o==null)o=B.W(B.aa(y.a))
w=q.b2R$
if(w==null){q.a.toString
p=q.$ti
v=J.r6(1,p.j("a35.0"))
for(p=p.j("Fl<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.Fl(t,D.P2.dGG(t.a,!1),p)}q.b2R$=v
w=v}if(q.a.c===0)q.b2Q$=w
else{s=B.cd(d,C.lX,x.w).w.b
if(s!==q.bFW$){q.bFW$=s
q.b2S$.am(0)}p=q.b2S$
t=C.e.f9(o.e)
r=p.h(0,t)
if(r==null){r=q.bvs(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2Q$=p}return new B.cs(new A.dF9(),null)},
bvs(d,e,f,g){return new B.iO(this.d7H(d,e,f,g),this.$ti.j("iO<a35.0>"))},
d7H(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bvs(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lJl(v.a,u,t,C.e.f9(v.e))
o=s.length,n=w.$ti.j("Fl<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.Fl(l.a,A.lSe(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bDI.prototype={}
A.dYS.prototype={
dh4(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dYT(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lqo(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bYl(){return 1}}
A.hM3.prototype={
cdI(d,e,f,g,h,i){var w,v=this,u=v.cBS()
v.w!==$&&B.cD()
v.w=u
u=v.c
w=v.cCm(u)
v.z!==$&&B.cD()
v.z=w
v.y=u.length-1
v.x=0
v.dDF()
u=v.bYl()
v.r!==$&&B.cD()
v.r=u},
dDF(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cBS(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cCm(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.een.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bIB.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bIB
else w=!0
return w},
ga5(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dv6.prototype={
a8(){return"PatternFit."+this.b}}
A.awO.prototype={
D(d){var w,v,u,t=A.a29(d,D.ys),s=t==null?null:t.a
if(s==null)s=B.W(B.aa(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kIw(C.aa,B.aZC(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.K9.prototype={
O(){return new A.bdB()}}
A.bdB.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqH())},
F(){this.a.c.aC(0,this.gbqH())
this.aj()},
cTG(){if(this.c!=null)this.k(new A.iFm())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gdbt()
return B.nb(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gdbt(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kqC(C.aa,v,v,v,v,C.oP,C.auE,v,u,!1,!1,!1,w.a.c.gdO(0)===1?v:new B.u_(w.a.c.gdO(0),x.R),C.qm,1,v)}else return B.oe(t,new A.iFn(w),v)}}
A.e2R.prototype={
bbg(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.ehO.prototype={
b_Y(d){return this.d.b9(0,d,new A.ehP(this,d))}}
A.e2S.prototype={}
A.ala.prototype={
bNS(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.ZB(t,u):t
t=v.d
w=e.b
t=t!=null?v.ZB(w,t):w
return new A.uv(e.c,u,t)},
dNf(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLs()
u=d.gLs()
return new B.N(u,v.gdga(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dzK(u.a.b,u.b.b)
if(v.b)return w.gLs()
return w.gLs().aM(0,v.gdgc())}else if(v.d!=null){u=v.a.b
w=d.dzJ(u.a.a,u.b.a)
if(v.b)return w.gLs()
return w.gLs().aM(0,v.gdge())}else throw B.K(B.h8("Wrapped bounds must wrap on at least one axis"))},
dgb(d){var w,v=this,u=v.c
u.toString
u=v.ZB(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uv(d.c,u,v.ZB(d.b,w)))},
dgd(d){var w,v=this.c
v.toString
w=this.ZB(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
dgf(d){var w,v=this.d
v.toString
w=this.ZB(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
ZB(d,e){var w=e.a,v=e.b+1-w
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
A.bJF.prototype={
kF(d,e){var w,v,u,t,s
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
A.e2T.prototype={
bNN(d,e){var w
A:{w=d.$1(this)
break A}return w},
a32(d,e){return this.bNN(d,e,x.z)},
dNG(d){return this.bNN(d,null,x.z)}}
A.Qx.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qx},
ga5(d){return B.bC(C.fh,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wi.prototype={
gdO(d){var w=this.w.a32(new A.e38(this),new A.e39(this))
w.toString
return w},
sdK1(d){var w=this,v=w.w
w.w=d
v.a32(new A.e3d(w,d),new A.e3e(w,d))
if(!w.a)w.bo()},
Mj(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.B(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aJi)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l8Q(t,s)}t=new B.xU(p.gcSr(),null,p.gcSq(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.an(q)
u=B.cj(q)
p.bqx(v,u)}},
cSs(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.biL(0)
w.f.$1(w.e)}},
bqx(d,e){var w=this
w.Q=!0
if(!w.a){w.biL(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
biL(d){var w=this,v=w.at
w.at=new B.B(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a32(new A.e33(w,v!=null),new A.e34(w))},
b26(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aE0().hi(new A.e37())}catch(v){w=B.an(v)
B.a77().$1(J.cc(w))}s.y.lN(0)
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
F(){return this.b26(!1)},
ga5(d){return this.e.ga5(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wi&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e2U.prototype={
gdia(){return A.lgQ(this.b.ghl(0),new A.e2Y())},
bZM(d){var w,v,u,t,s,r=this.aRx(d,d).gdIL(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pX(r,r.za(),w.j("pX<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kF(0,t))
if(s!=null)q.push(new A.ajM(s,t))}return q},
aRx(d,e){return new A.e30(this.b,this.a,e,d,this.c)},
dib(d,e){var w=this.b.ghl(0)
return B.fK(w,new A.e2Z(),B.Y(w).j("F.E"),x.m).ej(0,new A.e3_(e,d))},
bDC(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dNf(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kF(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dMT(d){var w,v,u
for(w=this.b.ghl(0),v=B.Y(w),w=new B.Cm(J.X(w.a),w.b,v.j("Cm<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdK1(d)}},
aYV(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kF(0,e)
for(v=B.Y(r),r=new B.pX(r,r.za(),v.j("pX<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kF(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b26(f.$1(t))},
btm(d,e){this.aYV(0,d,new A.e2X(e))},
p9(d){var w,v,u=B.e_(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.btm(u[v],d)},
dI1(d,e){var w,v,u,t,s,r=B.e_(this.b.ghl(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8Y(e.b_Y(s.c).bNS(0,s),d,t.y.a)
t.z=s
t.Mj(0)}},
bFA(d,e,f){var w=this.aRx(f.rC(0,e),f)
this.cwB(w,d)
this.bsg(w,d)},
cwB(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjN(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYV(0,w[u],new A.e2V())
break
case 3:for(w=d.bjN(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYV(0,w[u],new A.e2W())
break
case 1:case 0:return}},
bsg(d,e){var w,v
for(w=d.gc4I(),v=J.X(w.a),w=new B.aV(v,w.b,w.$ti.j("aV<1>"));w.l();)this.btm(v.gt(v),e)}}
A.e30.prototype={
bjN(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pX(w,w.za(),v.j("pX<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aCv(0,r,s))continue
q=u.h(0,t.kF(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc4I(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l3(p),n=B.l3(p)
for(p=q.b,w=B.Y(p),p=new B.pX(p,p.za(),w.j("pX<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aCv(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aXl(n,s,r,t,t-5))q.aXm(n,s,r,t,t+2)}return new B.N(o,new A.e31(n),B.Y(o).j("N<cp.E>"))},
gdIL(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l3(x.m)
for(w=m.b,v=B.Y(w),w=new B.pX(w,w.za(),v.j("pX<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aCv(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kF(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aXl(l,o,n,q,q-5))m.aXm(l,o,n,q,q+2)}}return l},
aXl(d,e,f,g,h){var w=C.e.f9(e/2),v=C.e.f9(f/2),u=g-1,t=new A.uv(u,w,v),s=this.a.h(0,this.e.kF(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aXl(d,w,v,u,h)
return!1},
aXm(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hNz[q]
o=u+p.a
p=t+p.b
n=new A.uv(w,o,p)
m=s.h(0,r.kF(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aXm(d,o,p,w,h)}}}
A.aZp.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aZp&&e.a===this.a&&e.b.G(0,this.b)},
ga5(d){return B.bC(B.Z8(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bG0.prototype={
a8(){return"RetinaMode."+this.b}}
A.cTk.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aZq.prototype={
O(){var w=null,v=x.m
return new A.bdA(new A.e2U(B.l3(v),B.mi(w,w,w,v,x.K),D.lAv),w,w)}}
A.bdA.prototype={
dfJ(){return},
gGM(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJH(w.gGM())
w.dfJ()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hh()
w=q.c
w.toString
w=A.a29(w,D.ys)
v=w==null?p:w.a
if(v==null)v=B.W(B.aa(y.a))
w=q.c
w.toString
w=A.a29(w,D.lLE)
u=w==null?p:w.b
if(u==null)u=B.W(B.aa("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bJF(!0,t)
if(q.x!==B.kC(u)){w=q.y
if(w!=null)w.b6(0)
q.x=B.kC(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ej(new B.mL(new A.iFl(),new B.kv(w,t),t.j("mL<dY.T,Hz>"))).l4(q.gcTJ())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGM()
q.a.toString
r=w.bbg(v.a,t,p)}else r=!0
if(r){w=q.gGM()
q.a.toString
q.f=A.kLz(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGM()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJI(v.a,q.gGM(),B.I(x.S,x.i))
r=!0}if(r)q.bp9(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJH(q.gGM())
w=q.f
w===$&&B.c()
v=q.gGM()
q.a.toString
u=w.bbg(w.a,v,null)
if(u){w=q.f
v=q.gGM()
q.a.toString
q.f=A.kLz(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGM()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJI(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dq.mA(u,!q.e.dib(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ak3.ky(C.m,C.m)){w=q.a
w.toString
q.e.dI1(w,q.f)}}if(u){q.a.toString
q.e.p9(D.CI)
w=q.c
w.toString
w=A.a29(w,D.ys)
w=w==null?null:w.a
w.toString
q.bp9(w)}else{q.a.toString
if(!D.Hp.G(0,D.Hp))q.e.dMT(D.Hp)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b6(0)
w.a.toString
w.e.p9(D.CI)
v=w.z
if(v!=null)v.b6(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cc5()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a29(d,D.ys),n=o==null?p:o.a
if(n==null)n=B.W(B.aa(y.a))
o=n.e
if(q.aVo(C.e.a_(o)))return C.a4
w=q.aoG(o)
v=q.f
v===$&&B.c()
u=v.b_Y(w)
v=q.r
v===$&&B.c()
t=v.bBl(n,w)
v=q.e
v.bDC(t,u,new A.iFi(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bZM(t)
v=B.U(o).j("a1<1,K9>")
r=B.E(new B.a1(o,new A.iFj(q,n),v),v.j("ak.E"))
C.b.a2(r,new A.iFk(w))
return new A.awO(new B.ji(C.e1,p,C.ex,C.v,r,p),p)},
bhQ(d,e,f){var w,v,u,t=this,s=new B.cb($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNS(0,d)
v=t.a
v.toString
u=r.b8Y(w,v,s)
t.a.toString
return A.lon(new B.dq(s,x.h),d,null,u,new A.iFc(t,e),t.gcTH(),D.Hp,t)},
cTK(d){var w,v,u=this,t=u.aoG(d.ga3a(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b0i(w,w.d,t,d.ga3a(0))
s=u.aVo(t)
if(!s)u.bpc(v,!0)
u.a.toString
u.e.bFA(D.CI,3,v)},
bp9(d){var w,v=this,u=v.aoG(d.e),t=v.r
t===$&&B.c()
w=t.bBl(d,u)
if(!v.aVo(u))v.bpc(w,!0)
v.a.toString
v.e.bFA(D.CI,Math.max(1,2),w)},
bpc(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rC(0,1)
v=r.f
v===$&&B.c()
u=v.b_Y(d.a)
t=r.e.bDC(w,u,new A.iFd(r,u,!0))
v=w.b
C.b.a2(t,new A.iFe(A.kqi(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Mj(0)},
aoG(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cTI(d,e,f){B.a77().$1(J.cc(e))
this.a.toString},
cZJ(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdia())return
w.a.toString
D.Hp.a32(new A.iFf(w),new A.iFg(w))},
bsh(){var w,v,u,t=this,s=t.c
s.toString
s=A.a29(s,D.ys)
w=s==null?null:s.a
if(w==null)w=B.W(B.aa(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b0i(w,w.d,t.aoG(v),v)
v=t.e
t.a.toString
v.bsg(v.aRx(u.rC(0,Math.max(1,2)),u),D.CI)
t.k(new A.iFh())},
aVo(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bgD.prototype={
dW(){this.ff()
this.fa()
this.lK()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glx())
w.dD$=null
w.aj()}}
A.bJG.prototype={
F(){},
dG8(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.he1[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kcp?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nj(d,$.l0c(),new A.e3f(t),null)},
bZL(d,e){return null}}
A.cxv.prototype={}
A.bQM.prototype={}
A.cMB.prototype={}
A.hGM.prototype={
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
A.W5.prototype={
I6(d,e){var w=null,v=B.yi(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cO1(d,new B.Fp(v,u.j("Fp<1>")),e)
t.hL(new A.dqX(v),new A.dqY(v),x.H)
return B.aSW(new B.kE(v,u.j("kE<1>")),t,d.a,new A.dqZ(this,d),1)},
xs(d,e,f,g){return this.cO2(d,e,f,g)},
cO1(d,e,f){return this.xs(d,e,f,!1)},
cO2(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xs=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dqT(c9)
c3=new A.dqS(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ez(q,0,null)}catch(d3){if(x.Y.b(B.an(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dqV(c1,r,d0)
o=null
a9=A.lal()
n=a9
m=new A.dqR(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.Te()
a6=!new B.B(Date.now(),0,!0).cD(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.d(c3.$1(B.Te()),$async$xs)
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
h=o==null?null:B.Te().b
g=null
if(h!=null){g=h
b0=g.bv()
a6=C.b_V[B.e5(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jE[B.z(b0)-1]
b4=C.h.q(B.v(b0))
b5=B.dy(b0)<=9?" 0":" "
b6=C.h.q(B.dy(b0))
b7=B.er(b0)<=9?":0":":"
b8=C.h.q(B.er(b0))
b9=B.xe(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.xe(b0))+" GMT"
J.bm(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.Te().c
e=null
if(f!=null){e=f
J.bm(i,"if-none-match",e)}i=i}w=14
return B.d(p.$1$additionalHeaders(i),$async$xs)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eP()
t=18
c8=a0
w=21
return B.d(c3.$1(B.Te()),$async$xs)
case 21:c8.slB(d5)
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
if(i===0){i=B.kIh(j.b,c1.a)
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
a4=B.cj(c6)
B.UP(new B.afl("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.RL?31:33
break
case 31:c2.$0()
w=34
return B.d(c3.$1($.kxV()),$async$xs)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Up?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.d(c3.$1($.kxV()),$async$xs)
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
if(this!==e)w=e instanceof A.W5&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dr_.prototype={
b8Y(d,e,f){var w=this,v=w.dG8(e.c,d,e),u=w.bZL(d,e)
return new A.W5(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c8Z()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e3g.prototype={}
A.brq.prototype={
gLs(){return D.bR0}}
A.atj.prototype={
rC(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.atj(w.bFF(0,new B.mX(v.a-e,v.b-e,u)).bFF(0,new B.mX(t.a+e,t.b+e,u)),this.a)},
dzJ(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.brq(this.a)
w=x.D
v=v.b
return new A.atj(A.dbg(new B.mX(Math.max(t,d),u.b,w),new B.mX(Math.min(v.a,e),v.b,w)),this.a)},
dzK(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.brq(this.a)
w=x.D
v=v.b
return new A.atj(A.dbg(new B.mX(u.a,Math.max(t,d),w),new B.mX(v.a,Math.min(v.b,e),w)),this.a)},
aCv(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cMD(C.h.du(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aCv(0,e,!1)},
gLs(){return new B.iO(this.dmQ(),x.bz)},
dmQ(){var w=this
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
A.bJH.prototype={
b0i(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aKu(g==null?d.e:g,f)
u=d.yv(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kEH(B.ve(w.bb(0,v.Lh(0,C.ab)),w.aO(0,v.Lh(0,C.ab))),this.a,f)},
bBl(d,e){return this.b0i(d,null,e,null)}}
A.ajM.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajM&&e.b.G(0,this.b)},
ga5(d){return this.b.ga5(0)}}
A.bJI.prototype={
c00(d,e){return this.d.b9(0,e,new A.e3h(this,d,e))}}
A.Hz.prototype={
ga3a(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VS.prototype={
cni(){var w,v,u,t,s,r,q,p,o=this,n=o.gaj3(),m=o.e,l=o.N4(new B.ad(n.a,n.d),m)
n=o.gaj3()
w=o.N4(new B.ad(n.c,n.b),m)
v=o.aKt(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kp2(t,q,r,u)}p=o.N4(o.gaj3().geb(),m)
n=o.gaj3()
return A.lhj(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.lhO(w.f,w.r):v},
gaHc(){var w=this,v=w.z
return v==null?w.z=w.yv(w.d,w.e).bb(0,w.gab(0).pv(C.ab)):v},
dNJ(d){var w=this
if(d.G(0,w.r))return w
return A.djn(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dNL(d){var w=this
if(d===w.f)return w
return A.djn(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dNK(d){var w=this
if(D.P_===w.a)return w
return A.djn(w.d,D.P_,null,null,w.r,w.f,w.w,w.e)},
bNQ(d,e){var w=this,v=w.cfY(d)
return A.djn(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cfY(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.ud(d.a,w)},
yv(d,e){var w=e==null?this.e:e
return this.a.Sp(d,w)},
ajb(d){return this.yv(d,null)},
N4(d,e){var w=e==null?this.e:e
return this.a.bJN(d,w)},
ajZ(d){return this.N4(d,null)},
aKt(d){var w=this,v=d==null,u=w.yv(D.aLx,v?w.e:d)
return 2*Math.abs(w.yv(D.af3,v?w.e:d).a-u.a)},
b9L(){return this.aKt(null)},
aKu(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaj3(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aKu(t,t)
w=u.gab(0).jg(0,v*2)}t=u.yv(u.d,t)
t=u.x=B.azM(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bM5(d,e,f){var w=f?-1:1,v=B.lW(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AG(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.hc(v,e)},
bM4(d,e){return this.bM5(d,e,!0)},
bBP(d){return C.e.ah(d,-1/0,1/0)},
bJM(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.yv(w.d,u).aO(0,A.axr(d.bb(0,w.r.pv(C.ab)),w.f*0.017453292519943295)),s=w.aKt(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.N4(new B.ad(r,t.b),v)},
aiB(d){return this.bJM(d,null)},
bGg(d,e){var w=this,v=A.axr(d.bb(0,w.r.pv(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aKu(e,w.e))
return w.ajZ(w.ajb(w.d).aO(0,v))},
ga5(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VS&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cyl.prototype={}
A.ecM.prototype={}
A.cym.prototype={}
A.cWC.prototype={
dwo(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.cAA(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.U(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cWE(r,d),w),new A.cWF(d),v),v.j("ak.E"))
u=A.kqF(q)
t=o.bb(0,p).jg(0,2)
return d.bNQ(d.N4(A.axr(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
cAA(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sp(r,u))}w=x._
l=B.E(new B.a1(l,new A.cWD(d),w),w.j("ak.E"))
q=A.kqF(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aS7.prototype={
gh_(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.h8("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4Z(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().yv(d,e)
v=q.gdY().N4(q.gdY().bM4(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNQ(v,q.gdY().bBP(e))
q.gh_(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5O(u,t.b,t.c))
r=A.lhP(q.gdY(),f,g,s,i)
if(r!=null)q.pm(r)
q.gh_(0)
return!0},
Mt(d,e,f,g){return this.b4Z(d,e,f,null,C.ab,g)},
dDm(d,e,f,g,h){return this.b4Z(d,e,f,null,g,h)},
bM6(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gh_(0)
w=u.gdY().dNL(d)
u.gdY()
v=u.a
u.cv(0,new A.a5O(w,v.b,v.c))
u.pm(new A.bxM(f,g,u.gdY()))
return!0},
b6W(d,e,f){return this.bM6(d,e,null,f)},
dDh(d,e,f,g,h,i){return new B.c56(this.b4Z(d,e,!0,null,h,i),this.bM6(f,!0,null,i))},
c2J(d){var w,v=this
if(!d.G(0,D.bxi)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5O(v.gdY().dNJ(d),w.b,w.c))
return!0}return!1},
sh_(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dNK(e)
if(o==null)o=A.kHJ(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhz(u)
if((w&2)===0)q.JF(D.a0x)
if((w&16)!==0)q.JE(D.a0x)
t=q.blx(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pm(new A.aSd(D.a0x,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pm(new A.aSc(D.a0x,p.gdY()))}p=$.iL.kW$
p===$&&B.c()
w=q.gb1H()
p.ajw(w)
p=$.iL.kW$
p===$&&B.c()
p.aBe(w)
if(!D.rh.G(0,D.rh)){q.biN()
q.bnW()}}r.cv(0,new A.a5O(o,e,r.a.c))},
pm(d){var w,v=d.a
if(v===D.ak4&&d instanceof A.aSb){w=this.x
w===$&&B.c()
if(w.y){w.JE(v)
w.JF(v)}}this.gh_(0)
this.w.L(0,d)},
cCO(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kd()}}
A.a5O.prototype={}
A.aeG.prototype={
i1(d){return this.w!==d.w},
a2P(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.amo)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cWX.prototype={}
A.amo.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cI3.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cI1.prototype={}
A.bwg.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bwg)if(this.a===e.a)w=D.rh.G(0,D.rh)
return w},
ga5(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lKK(),C.bK,C.d6,5,D.rh,C.d,C.d,C.d,C.d,C.d)}}
A.bwR.prototype={
ga5(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8Z,C.z6,C.nQ,C.fh,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwR
else w=!0
return w}}
A.awD.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.awD)if(D.Tr.G(0,D.Tr))if(this.e==e.e)if(C.kh.G(0,C.kh))w=this.dx.G(0,e.dx)
return w},
ga5(d){return B.cW([D.P_,D.Tr,13,0,this.e,null,null,C.kh,null,null,null,null,null,null,null,null,null,D.bSI,null,!1,this.dx,C.kh])}}
A.aPu.prototype={
O(){return new A.bWI(null,null,null)}}
A.bWI.prototype={
ap(){this.cb9()
this.d60()
$.bv.U$.push(new A.fFx(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sh_(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cba()},
D(d){var w,v=this,u=null
v.NX(d)
v.a.toString
w=B.a([B.Wv(0,B.PZ(u,C.kh,!0))],x.p)
C.b.B(w,v.a.c)
return new B.CA(B.lU(new A.fFw(v,B.Iu(new B.ji(C.e1,u,C.ex,C.v,w,u),C.v,u))),u)},
ddW(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c2J(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bv.U$.push(new A.fFu(this,w,v,d))}},
gFx(){this.a.toString
return!1},
d60(){var w=null,v=this.a.d,u=A.kHJ(v),t=B.fh(w,w,w,1,w,this)
v=new A.aS7(new B.mZ(w,w,x.f2),new A.a5O(u,v,t),$.a4())
t.fR()
t.hP$.L(0,v.gcCN())
this.e=v}}
A.bfL.prototype={
ap(){this.az()
this.a.toString},
nh(){var w=this.or$
if(w!=null){w.bo()
w.kd()
this.or$=null}this.xe()}}
A.bfM.prototype={
dW(){this.ff()
this.fa()
this.lK()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glx())
w.dD$=null
w.aj()}}
A.bwe.prototype={
bFF(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bwe(new B.mX(Math.min(w,v.a),Math.min(u,v.b),t),new B.mX(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dsi.prototype={
b9h(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dsj(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.u2.N2(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cqa.prototype={
bC(){var w=this.c79(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cq9.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cXO.prototype={
bC(){var w=D.bQx.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bxs.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bG1.prototype={
lf(d,e){return this.c15(0,e)},
c15(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$lf=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aYB(b3.a0O(),B.a([],x.b5),B.aH(x.er),new A.bu2(new B.dq(new B.cb($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQp()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQp()
if(j==null)j=x.x.a(j)
j.nt(new A.dOt(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.lm3(f)
throw B.K(a2)}a2=J.l8X(b0)
l=null
if(m){l=b3.gQp()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQp()
a4=A.l90(g,f,j==null?d.a(j):j)}else a4=A.lnB(g,f)
a3=b3.gaCy()
a4.aof()
a4.c=a3
a4.aof()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.aof()
a4.f=a3
a4.aof()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("Fp<1>")
a6=new B.Fp(a3,a5)
a7=new B.Fp(a3,a5)
a2.a.ae9(a6.gql(a6),new B.Fp(a3,a5).gC0(),a7.geS(a7),!0)
w=9
return B.d(e.lf(0,a4),$async$lf)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.an(b1)
w=a2 instanceof B.RL?10:12
break
case 10:throw b1
w=11
break
case 12:o=a2
n=B.cj(b1)
w=!J.H(q,3)?13:15
break
case 13:a2=o
a3=n
A.a6H(a2,a3)
if(a1.b(A.a6H(a2,a3)))a2=A.a6H(a2,a3)
else{A.a6H(a2,a3)
A.a6H(a2,a3)
A.a6H(a2,a3)
a5=new B.cb($.cr,a0)
A.a6H(a2,a3)
a5.a=8
a5.c=A.a6H(a2,a3)
a2=a5}w=16
return B.d(a2,$async$lf)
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
A.a6G(a2)
if(a1.b(A.a6G(a2)))a2=A.a6G(a2)
else{A.a6G(a2)
A.a6G(a2)
A.a6G(a2)
a3=new B.cb($.cr,a0)
A.a6G(a2)
a3.a=8
a3.c=A.a6G(a2)
a2=a3}w=22
return B.d(a2,$async$lf)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h3(new A.dOu(),null,null,null).b6(0).hi(new A.dOv())
case 18:w=23
return B.d(B.Am(A.kPw(q),null,i),$async$lf)
case 23:a2=new B.cb($.cr,k)
a2.a=8
w=24
return B.d(a2,$async$lf)
case 24:++q
w=3
break
case 4:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$lf,v)},
bB(d){return this.a.bB(0)}}
A.bIs.prototype={
a0O(){this.aLv()
var w=this.x
return new B.PL(new B.kE(w,B.Y(w).j("kE<1>")))}}
A.bkm.prototype={
gQp(){return this.CW}}
A.bOj.prototype={}
A.ud.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.zf(w,null).m(this.a)+", longitude:"+B.zf(w,null).m(this.b)+")"},
ga5(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.ud&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","M<~>()","Q(uv)","bG(koV)","bG(Qx)","~(aBE)","C(ajS)","Q(wi)","~(A_)","wi(uv)","~(Xk)","al9(C)","~(Hg)","~(y3)","~(aiq)","~(air)","~(a3A)","~(at,el)","~(K3)","xZ(kR,r7)","~([@])","~(@)","~(EG)","Q(r7)","ala()","~(He)","~(x0,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qT(Qx)","C(koV)","C(Qx)","~(Wr)","~(Nj)","dr(r)","~(Hz)","~(wi,at,el?)","Hz(r8)","~(Hf)","K9(ajM)","r(K9,K9)","~(uv)","r(wi,wi)","~(Hz,mB<Hz>)","ad(ud)","aeH(A,bY)","aeG(A,awD,VS)","an6<0^>(eW<0^>,eW<0^>)<df>","aFC(eW<ad>,eW<ad>)","C(C,VS)","Q(a_d)","Q(at,el)","uv(wi)"])
A.jyc.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.k0A.prototype={
$1(d){return d.a},
$S:z+6}
A.k0B.prototype={
$1(d){return d.a},
$S:z+6}
A.k0C.prototype={
$1(d){return d.b},
$S:z+6}
A.k0D.prototype={
$1(d){return d.b},
$S:z+6}
A.iYM.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iYN.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iYP.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iYQ.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iYL.prototype={
$1(d){var w=null
return B.ba(B.a([B.am(!1,C.Z,w,w,!0,w,w,new A.iYJ(d),w,w),B.aY(C.fV,w,new A.iYK(d),w)],x.p),w,w,w,D.ltz)},
$S:6}
A.iYJ.prototype={
$0(){B.a2(this.a,!1).T(!1)
return null},
$S:0}
A.iYK.prototype={
$0(){B.a2(this.a,!1).T(!0)
return null},
$S:0}
A.iYO.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.v(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iYW.prototype={
$1(d){var w=this.a
return w.k(new A.iYV(w,d))},
$S:5}
A.iYV.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iYX.prototype={
$1(d){return this.a.k(new A.iYU())},
$S:3}
A.iYU.prototype={
$0(){},
$S:0}
A.iYY.prototype={
$1(d){var w=this.a
return w.k(new A.iYT(w,d))},
$S:5650}
A.iYT.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iYZ.prototype={
$0(){var w=this.a
return w.k(new A.iYS(w,this.b))},
$S:0}
A.iYS.prototype={
$0(){return C.b.ce(this.a.ay,this.b)},
$S:0}
A.iZ_.prototype={
$0(){var w=this.a
return w.k(new A.iYR(w))},
$S:0}
A.iYR.prototype={
$0(){var w,v=$.a4(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bbL(u,t,v))},
$S:0}
A.i5u.prototype={
$0(){var w=this.a
return w.k(new A.i5t(w))},
$S:0}
A.i5t.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i5x.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5651}
A.iZ1.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iZ2.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iZ8.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iZ9.prototype={
$1(d){var w=this.a
return w.k(new A.iZ7(w,d))},
$S:640}
A.iZ7.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.e(this.b)},
$S:0}
A.iZa.prototype={
$1(d){var w,v,u=new B.B(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dr(w.a+u.bz(v).a)}t.as=u
if(t.c!=null)t.k(new A.iZ6())},
$S:136}
A.iZ6.prototype={
$0(){},
$S:0}
A.iZb.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iZ3.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iZ4.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iZ5.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iZ0.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iZe.prototype={
$1(d){var w=this.a
return w.k(new A.iZd(w,d))},
$S:5}
A.iZd.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iZf.prototype={
$0(){var w=this.a
return w.k(new A.iZc(w))},
$S:0}
A.iZc.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.B(Date.now(),0,!1)},
$S:0}
A.cYF.prototype={
$1(d){var w,v,u=this.a,t=u.c
if((t.a.a&30)!==0)return null
w=--u.a
v=u.e
v[this.b]=d
if(w!==0)return null
if(!u.b)return null
u=u.$ti.j("dc<1>")
u=B.E(new B.dc(v,u),u.j("F.E"))
t.iv(0,u)},
$S(){return this.a.$ti.j("bG(1)")}}
A.cYG.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pw(d,e)},
$S:71}
A.e_s.prototype={
$0(){return this.a.d9f(this.b)},
$S:0}
A.e_r.prototype={
$1(d){return d.ga1e()},
$S(){return this.a.$ti.j("Q(CO<1>)")}}
A.dFa.prototype={
$1(d){var w,v,u=this,t=u.a.a1Z(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:793}
A.djQ.prototype={
$0(){},
$S:0}
A.djq.prototype={
$0(){return B.Xl(this.a,-1,null)},
$S:534}
A.djr.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiN()
d.U=u
d.aL=w.gcGg()
d.aP=v.gF4()
d.bj=v.gb5v()
d.bn=u},
$S:535}
A.djs.prototype={
$0(){return B.aev(this.a,null,null)},
$S:575}
A.djt.prototype={
$1(d){d.p2=this.a.d.gCD()},
$S:576}
A.dju.prototype={
$0(){return B.ee0(this.a,null)},
$S:548}
A.djv.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.djp()},
$S:549}
A.djp.prototype={
$1(d){},
$S:74}
A.djw.prototype={
$0(){return B.aQp(this.a,null)},
$S:577}
A.djx.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.djo()},
$S:578}
A.djo.prototype={
$1(d){},
$S:74}
A.djy.prototype={
$0(){return B.kKx(this.a,null)},
$S:994}
A.djz.prototype={
$1(d){var w=this.a
d.ax=w.gcHh()
d.ay=w.gcHj()
d.ch=w.gcHf()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:993}
A.djP.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gh_(0)
s.gh_(0)
s=s.gdY()
w=d.gAV()
t.a.d.gh_(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bGg(d.gj9(),v)
t.JF(D.a0y)
t.JE(D.a0y)
t.a.d.Mt(u,v,!0,D.a0y)},
$S:579}
A.djM.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hr(0)
return}w=new A.djO(d,this.a,f)
d.fR()
d.hP$.L(0,w)
f.sS(0,!0)
e.bU(new A.djN(d,w,f),x.P)},
$S:5652}
A.djO.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hr(0)
w.aC(0,this)
this.c.sS(0,!1)}},
$S:0}
A.djN.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sS(0,!1)},
$S:9}
A.djJ.prototype={
$0(){var w,v=this.a.gPb(),u=this.b.a
A:{C.anD.G(0,u)
C.anw.G(0,u)
C.anC.G(0,u)
C.anx.G(0,u)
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
$S:753}
A.djK.prototype={
$0(){var w=this.a.gaTK().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:753}
A.djL.prototype={
$0(){var w=this.a.gaTJ().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:753}
A.djF.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kr1(new B.bH(d,w),1,w.j("F.E")).I(0,A.kNK(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.djH(f,g),g.j("eW<0>"))
w=new A.djG(e,v)
v.b0(0,w)
return new A.djI(v,w)},
$S:5654}
A.djH.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kNK(w[3],w[0],this.b))},
$S(){return this.b.j("eW<0>(eW<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qT,dG<0>,eW<0>,qT,dG<0>))")}}
A.djG.prototype={
$0(){var w=this.b
return this.a.$1(w.gS(w))},
$S:0}
A.djI.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.djC.prototype={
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
v=(v.f!==0?v.bM5(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pv(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sp(k.d,u)
p=o.bb(0,n)
m.Mt(v.bJN(k.f!==0?k.bM4(o,p):p,u),l.a.d.gdY().e,!0,D.a0z)},
$S:297}
A.djD.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mt(w.gdY().d,w.gdY().e+v,!0,D.a0z)},
$S:978}
A.djE.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6W(w.gdY().f+v,!0,D.a0z)},
$S:978}
A.djB.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.lp,t,1,t,s),q=s.a.d
q.gh_(0)
q.gh_(0)
w=B.fh(t,C.a8Z,C.z6,1,t,s)
w.fR()
q=w.jd$
q.b=!0
q.a.push(new A.djA(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gh_(0)
s=q.j("kX<dx.T>")
return new B.c6U([new B.dw(w,new B.kX(new B.nS(C.nQ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eW<0>,qT,dG<0>,eW<0>,qT,dG<0>)(0)")}}
A.djA.prototype={
$1(d){if(d.gvD())this.a.e0(0)
if(d===C.dL)this.a.a2g(0)},
$S:69}
A.iC6.prototype={
$1(d){return d instanceof B.NP},
$S:67}
A.hsP.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.iq("All markers must have finite `point`s"))
return this.b.b68(w)},
$S:793}
A.hsQ.prototype={
$0(){return new B.iO(this.bQ9(),x.Q)},
bQ9(){var w=this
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
a1=D.u2.N2(0,a0.a,a0.b,o)
a2=new A.hsR(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5656}
A.hsR.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q4(B.ve(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.nb(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5657}
A.hNA.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b9h(o.b.b,d).a
v=o.c.b
if(!n.bAo(w,v))return D.a5q
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kUY(s,t,q.a,q.b,p.a,p.b)<=m)return D.a5o}return D.a5p},
$S:z+11}
A.hNC.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2T$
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
A.hNB.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b9h(n.c.b,d).a
v=B.eP()
l=n.d
v.slB(l.b)
if(!m.bAo(w,v.c2()))return D.a5q
u=l.gbLD()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.Hs.G(0,D.Hs)
$.bV()
q=B.cm()
q.c=v.c2()
q.d=C.vw
q.e=C.Gw
q.b=C.db
q.a=C.jo
m.d=q
q.r=l.gS(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dYS(w,!1,l,m,D.bkS,s)
o.cdI(m,!1,w,D.bkS,l,s)
o.dh4(p)}return D.a5p},
$S:z+11}
A.hNx.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:27}
A.hNy.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:27}
A.hNw.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:27}
A.hNz.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:27}
A.cUc.prototype={
$0(){if(++this.a.a>30)throw B.K(B.BC("Infinite loop going beyond 30 for world width "+B.e(this.b)))},
$S:0}
A.dF9.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5658}
A.dYT.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bky(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iFm.prototype={
$0(){},
$S:0}
A.iFn.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kqC(C.aa,w,w,w,w,C.oP,C.auE,w,u,!1,!1,!1,v.a.c.b,C.qm,1,w)},
$S:5659}
A.ehP.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bZf(t)
r.toString
u=u.b
w=C.e.f9(s.Sp(new A.ud(0,-180),t).a/u)
v=C.e.f5(s.Sp(new A.ud(0,180),t).a/u)
return new A.ala(A.kEH(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e36.prototype={
$1(d){return null},
$S:z+3}
A.e35.prototype={
$1(d){return B.fh(null,C.fh,null,1,null,this.a)},
$S:z+30}
A.e39.prototype={
$1(d){return this.a.c?d.gdO(d):0},
$S:z+31}
A.e38.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e3e.prototype={
$1(d){this.b.dNG(new A.e3a(this.a))},
$S:z+3}
A.e3a.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.fh,null,1,v,w.d)},
$S:z+4}
A.e3d.prototype={
$1(d){var w=this.a
this.b.a32(new A.e3b(w),new A.e3c(w))},
$S:z+4}
A.e3c.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e3b.prototype={
$1(d){this.a.b.e=C.fh},
$S:z+4}
A.e34.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e33.prototype={
$1(d){var w=this.a,v=w.b
v.sS(0,v.a)
w.b.A6(0,0).bU(new A.e32(w),x.P)},
$S:z+4}
A.e32.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e37.prototype={
$1(d){B.a77().$1(J.cc(d))
return!1},
$S:703}
A.e2Y.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e2Z.prototype={
$1(d){return d.e},
$S:z+53}
A.e3_.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e2X.prototype={
$1(d){return d.Q&&this.a!==D.CI},
$S:z+7}
A.e2V.prototype={
$1(d){return!0},
$S:z+7}
A.e2W.prototype={
$1(d){return!0},
$S:z+7}
A.e31.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iFl.prototype={
$1(d){return new A.Hz(d)},
$S:z+38}
A.iFi.prototype={
$1(d){return this.a.bhQ(d,!1,this.b)},
$S:z+9}
A.iFj.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c00(w.e,u.c)
w=w.gaHc()
t.a.toString
return new A.K9(v,null,s,w,u,new A.aZp(v,u))},
$S:z+40}
A.iFk.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iFc.prototype={
$1(d){if(this.b)this.a.cZJ(d)},
$S:z+42}
A.iFd.prototype={
$1(d){return this.a.bhQ(d,this.c,this.b)},
$S:z+9}
A.iFe.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kqi(d.e).bb(0,w).gzQ(),A.kqi(e.e).bb(0,w).gzQ())},
$S:z+43}
A.iFg.prototype={
$1(d){this.a.bsh()},
$S:z+3}
A.iFf.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b6(0)
w.z=B.h2(new B.dr(15e4),w.gcZK())},
$S:z+4}
A.iFh.prototype={
$0(){},
$S:0}
A.e3f.prototype={
$1(d){var w,v=d.ox(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cO("Missing value for placeholder: {"+B.e(d.ox(1))+"}",null))},
$S:82}
A.jre.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aK(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.an(s)
v=B.cj(s)
r.d.pw(w,v)
J.kmg(r.e.c2())
return}},
$S:687}
A.jrf.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dqX.prototype={
$1(d){this.a.bB(0)
return null},
$S:1283}
A.dqY.prototype={
$1(d){this.a.bB(0)
return null},
$S:109}
A.dqZ.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.Ad("URL",v.a,!0,C.kT,w,w,w,C.iw,!1,!0,!0,C.vY,w,u),B.Ad("Fallback URL",v.b,!0,C.kT,w,w,w,C.iw,!1,!0,!0,C.vY,w,u),B.Ad("Current provider",this.b,!0,C.kT,w,w,w,C.iw,!1,!0,!0,C.vY,w,x.fK)],x.bw)},
$S:165}
A.dqT.prototype={
$0(){return B.qM(new A.dqU(this.a))},
$S:0}
A.dqU.prototype={
$0(){var w=$.v8.EO$
w===$&&B.c()
return w.aE1(this.a)},
$S:0}
A.dqS.prototype={
$1(d){return B.avA(d).bU(this.a,x.E)},
$S:5660}
A.dqV.prototype={
bOu(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kmu("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.d(r.d.lf(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.d(A.lEY(s,new A.dqW(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c4n(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bOu(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5661}
A.dqW.prototype={
$2(d,e){this.a.a.L(0,new A.IZ(d,e))
return null},
$S:5662}
A.dqR.prototype={
$2$bytes$headers(d,e){return},
$S:5663}
A.cMD.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5664}
A.e3h.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:125}
A.e3i.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aSg||w instanceof A.aSf||w instanceof A.aSa))e.a.pj(0,d)},
$S:z+44}
A.cWE.prototype={
$1(d){return this.b.yv(d,this.a.a)},
$S:z+45}
A.cWF.prototype={
$1(d){return A.axr(d,-(this.a.f*0.017453292519943295))},
$S:301}
A.cWD.prototype={
$1(d){return A.axr(d,-(this.a.f*0.017453292519943295))},
$S:301}
A.fFx.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fFw.prototype={
$2(d,e){var w,v=this.a
v.ddW(e)
w=v.e
w===$&&B.c()
return new A.aeH(new A.fFv(v,this.b),w,null)},
$S:z+46}
A.fFv.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aeG(new A.cWX(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fFu.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pm(new A.bxL(D.i2q,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cd(v,C.eO,x.w).w.a.G(0,C.bD))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dwo(w.gdY())
w.dDm(t.d,t.e,!1,C.ab,D.ak4)}}},
$S:17}
A.dsj.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.P2.b9K(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eP(),h=B.eP()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.u2.N2(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.Ch(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:125}
A.dOt.prototype={
$0(){return this.a.a=!0},
$S:27}
A.dOu.prototype={
$1(d){},
$S:687}
A.dOv.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b7_.prototype
w.c9B=w.F
w=A.brY.prototype
w.c6r=w.bQ
w=A.a35.prototype
w.c7C=w.D
w=A.bgD.prototype
w.cc5=w.F
w=A.bJG.prototype
w.c8Z=w.F
w=A.bfL.prototype
w.cb9=w.ap
w=A.bfM.prototype
w.cba=w.F
w=A.bxs.prototype
w.c79=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bf5.prototype,"gdg2","ZA",1)
v(o,"gdg1","aeX",1)
w(o,"gcYg","ac0",1)
v(o=A.bf6.prototype,"gdg3","aeZ",1)
u(o,"gcSW","cSX",22)
w(o,"gcyf","a81",1)
w(o=A.aYB.prototype,"gd9m","d9n",0)
w(o,"gd9o","d9p",0)
w(o,"gd9q","d9r",0)
u(o,"gd9g","d9h",29)
t(o,"gd9k","d9l",17)
w(o,"gd9i","d9j",0)
s(A,"lMm",2,null,["$1$2","$2"],["kNT",function(d,e){return A.kNT(d,e,x.C)}],48,0)
r(A,"lMn","lsi",49)
u(A.amB.prototype,"gbpk","cOU",8)
w(o=A.aSh.prototype,"gbK1","dEs",0)
u(o,"gb1H","drc",23)
u(o,"gcSM","cSN",25)
u(o,"gcSU","cSV",12)
u(o,"gcSK","cSL",33)
u(o,"gcSO","cSP",34)
u(o,"gcSQ","cSR",39)
u(o,"gcSS","cST",13)
u(o,"gcHh","cHi",14)
u(o,"gcHj","cHk",15)
u(o,"gcHf","cHg",16)
u(o,"gcOS","cOT",5)
u(o,"gcHt","cHu",5)
u(o,"gcF0","cF1",5)
u(o,"gcDL","cDM",5)
u(o,"gcts","ctt",8)
w(o,"gcDN","cDO",0)
u(o,"gcGg","cGh",18)
w(o,"gcE9","cEa",0)
w(o,"gd1K","axH",0)
u(o,"gcyR","cyS",8)
t(o,"gcSv","cSw",19)
q(o=A.bdh.prototype,"gd8X",0,0,function(){return[null]},["$1","$0"],["bvV","bvU"],20,0,0)
u(o,"gcYU","cYV",21)
u(o,"gcTx","cTy",10)
w(o=A.bDt.prototype,"gF4","dEN",0)
w(o,"gb5v","b5w",0)
w(o,"gCD","dEr",0)
u(o,"gaiN","SG",10)
w(A.bdB.prototype,"gbqH","cTG",0)
u(o=A.ala.prototype,"gdga","dgb",2)
u(o,"gdgc","dgd",2)
u(o,"gdge","dgf",2)
t(o=A.wi.prototype,"gcSr","cSs",26)
t(o,"gcSq","bqx",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b26","F"],28,0,0)
u(o=A.bdA.prototype,"gcTJ","cTK",36)
q(o,"gcTH",0,3,null,["$3"],["cTI"],37,0,0)
w(o,"gcZK","bsh",0)
w(o=A.aS7.prototype,"gcCN","cCO",0)
w(o,"gix","F",0)
r(A,"lKK","kGW",50)
p(A,"mkE","a6G",51)
r(A,"mkF","a6H",52)
p(A,"mkD","kPw",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajS,A.bbL,A.bu2,A.aNU,A.aCX,A.aYB,A.bYu,A.cH7,A.dF8,A.iKX,A.aRC,A.r8,A.amB,A.bDt,A.aBE,A.bxQ,A.b8u,A.bgh,A.brY,A.aQh,A.buQ,A.a35,A.hM3,A.een,A.bIB,A.e2R,A.e2S,A.bJF,A.e2T,A.e2U,A.e30,A.bJG,A.bQM,A.cMB,A.e3g,A.bJH,A.ajM,A.bJI,A.Hz,A.VS,A.cyl,A.cym,A.a5O,A.cWX,A.cI1,A.bwg,A.bwR,A.awD,A.bwe,A.dsi,A.bxs,A.cq9,A.cXO,A.ud])
u(B.mQ,[A.jyc,A.k0A,A.k0B,A.k0C,A.k0D,A.iYM,A.iYL,A.iYW,A.iYX,A.iYY,A.i5x,A.iZ9,A.iZa,A.iZ0,A.iZe,A.cYF,A.e_r,A.dFa,A.djr,A.djt,A.djv,A.djp,A.djx,A.djo,A.djz,A.djP,A.djM,A.djN,A.djF,A.djC,A.djD,A.djE,A.djB,A.djA,A.iC6,A.hsP,A.hsR,A.hNA,A.hNB,A.dF9,A.e36,A.e35,A.e39,A.e38,A.e3e,A.e3a,A.e3d,A.e3c,A.e3b,A.e34,A.e33,A.e32,A.e37,A.e2Y,A.e2Z,A.e3_,A.e2X,A.e2V,A.e2W,A.e31,A.iFl,A.iFi,A.iFj,A.iFc,A.iFd,A.iFg,A.iFf,A.e3f,A.jre,A.dqX,A.dqY,A.dqS,A.dqV,A.dqR,A.cMD,A.cWE,A.cWF,A.cWD,A.fFx,A.fFv,A.fFu,A.dOu,A.dOv])
u(B.u2,[A.a51,A.a52])
u(B.uO,[A.bf5,A.bf6])
u(B.p8,[A.iYN,A.iYP,A.iYQ,A.iYJ,A.iYK,A.iYO,A.iYV,A.iYU,A.iYT,A.iYZ,A.iYS,A.iZ_,A.iYR,A.i5u,A.i5t,A.iZ1,A.iZ2,A.iZ8,A.iZ7,A.iZ6,A.iZb,A.iZ3,A.iZ4,A.iZ5,A.iZd,A.iZf,A.iZc,A.e_s,A.djQ,A.djq,A.djs,A.dju,A.djw,A.djy,A.djO,A.djJ,A.djK,A.djL,A.djG,A.djI,A.hsQ,A.hNC,A.hNx,A.hNy,A.hNw,A.hNz,A.cUc,A.dYT,A.iFm,A.ehP,A.iFh,A.jrf,A.dqZ,A.dqT,A.dqU,A.e3h,A.dsj,A.dOt])
u(B.T,[A.aAa,A.aeH,A.aUR,A.aSk,A.bDI,A.K9,A.aZq,A.aPu])
u(B.ac,[A.c8q,A.b7_,A.bdh,A.c_w,A.bgc,A.bdB,A.bgD,A.bfL])
u(B.a_U,[A.c8v,A.bgd])
u(B.qY,[A.cYG,A.djH,A.iFn,A.iFk,A.iFe,A.dqW,A.e3i,A.fFw])
t(A.IZ,A.bYu)
t(A.cH8,A.cH7)
t(A.cSM,A.cH8)
t(A.dZm,A.dF8)
t(A.aRD,B.dG)
u(B.amj,[A.uh,A.al9,A.dv6,A.bG0,A.cTk,A.amo,A.cI3])
u(A.r8,[A.bxO,A.aSg,A.aSf,A.aSa,A.awC,A.aSc,A.bxJ,A.bxK,A.aS9,A.bxH,A.aS8,A.aSe,A.aSd])
u(A.bxO,[A.aSb,A.bxI,A.bxG,A.bxN,A.bxM,A.bxL])
u(B.a9t,[A.bg8,A.cgn,A.bfT])
t(A.an6,A.bg8)
t(A.aFC,A.cgn)
t(A.b5M,A.bfT)
t(A.aSh,A.b7_)
u(B.au,[A.bHo,A.awO])
t(A.bge,A.bgd)
t(A.b8t,A.bge)
t(A.ah2,A.b8u)
t(A.ah3,A.bDI)
t(A.b8s,A.bgc)
t(A.Fl,A.bgh)
t(A.dYS,A.hM3)
t(A.ehO,A.e2R)
t(A.ala,A.e2S)
t(A.uv,B.mX)
t(A.Qx,A.e2T)
t(A.wi,B.rz)
t(A.aZp,B.Ck)
t(A.bdA,A.bgD)
t(A.cxv,A.bQM)
t(A.hGM,B.arh)
t(A.W5,B.v0)
t(A.dr_,A.bJG)
u(A.e3g,[A.brq,A.atj])
t(A.ecM,A.cyl)
t(A.cWC,A.cym)
t(A.aS7,B.f1)
t(A.aeG,B.x1)
t(A.bfM,A.bfL)
t(A.bWI,A.bfM)
t(A.cqa,A.bxs)
t(A.bG1,B.ar1)
t(A.bIs,B.aKT)
t(A.bOj,A.bIs)
t(A.bkm,A.bOj)
w(A.bYu,B.dL)
v(A.b7_,B.m8)
w(A.bfT,A.amB)
w(A.bg8,A.amB)
w(A.cgn,A.amB)
w(A.b8u,A.aQh)
v(A.bgc,A.a35)
w(A.bgd,A.buQ)
w(A.bge,A.brY)
w(A.bgh,A.aQh)
v(A.bgD,B.m8)
w(A.bQM,A.cMB)
v(A.bfL,B.Ly)
v(A.bfM,B.m8)
w(A.bOj,B.ZG)})()
B.px(b.typeUniverse,JSON.parse('{"aAa":{"T":[],"q":[],"w":[]},"a51":{"T":[],"q":[],"w":[]},"bf5":{"ac":["a51"]},"c8q":{"ac":["aAa"]},"c8v":{"cK":[]},"a52":{"T":[],"q":[],"w":[]},"bf6":{"ac":["a52"]},"aNU":{"dOc":["0&"]},"aCX":{"dOc":["1"]},"aRD":{"dG":["ud"],"dx":["ud"],"dx.T":"ud","dG.T":"ud"},"bxO":{"r8":[]},"aSg":{"r8":[]},"aSf":{"r8":[]},"aSa":{"r8":[]},"aSb":{"r8":[]},"awC":{"r8":[]},"aSc":{"r8":[]},"bxI":{"r8":[]},"bxJ":{"r8":[]},"bxK":{"r8":[]},"aS9":{"r8":[]},"bxG":{"r8":[]},"bxN":{"r8":[]},"bxH":{"r8":[]},"aS8":{"r8":[]},"bxM":{"r8":[]},"aSe":{"r8":[]},"aSd":{"r8":[]},"bxL":{"r8":[]},"an6":{"eW":["1"],"cK":[]},"aFC":{"eW":["ad"],"cK":[]},"aeH":{"T":[],"q":[],"w":[]},"b5M":{"eW":["1"],"cK":[]},"aSh":{"ac":["aeH"]},"aUR":{"T":[],"q":[],"w":[]},"bdh":{"ac":["aUR"]},"bHo":{"au":[],"q":[],"w":[]},"aSk":{"T":[],"q":[],"w":[]},"c_w":{"ac":["aSk"]},"ah3":{"T":[],"q":[],"w":[]},"b8t":{"buQ":["1","Fl<1>"],"cK":[]},"b8s":{"a35":["Fl<1>","ah2<1>","ah3<1>"],"ac":["ah3<1>"],"a35.0":"Fl<1>"},"bDI":{"T":[],"q":[],"w":[]},"awO":{"au":[],"q":[],"w":[]},"K9":{"T":[],"q":[],"w":[]},"bdB":{"ac":["K9"]},"uv":{"mX":["r"],"mX.T":"r"},"wi":{"cK":[]},"aZp":{"Ck":[],"pm":[]},"aZq":{"T":[],"q":[],"w":[]},"bdA":{"ac":["aZq"]},"W5":{"v0":["W5"],"v0.T":"W5"},"aS7":{"f1":["a5O"],"cK":[]},"aeG":{"x1":["amo"],"eA":[],"ei":[],"q":[],"w":[],"x1.T":"amo"},"aPu":{"T":[],"q":[],"w":[]},"bWI":{"ac":["aPu"]},"bG1":{"a9i":[]},"bkm":{"ZG":[]}}'))
B.ksL(b.typeUniverse,JSON.parse('{"amB":1,"bfT":1,"bg8":1,"b8u":1,"bgc":1,"bgd":1,"bge":1,"bgh":1,"aQh":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("ZG"),R:w("u_<C>"),F:w("aZ<LF>"),e:w("cP<f?>"),E:w("u1"),r:w("aT<f>"),Y:w("cG"),d:w("bu2<@>"),W:w("M<Q>"),x:w("M<~>"),G:w("j0<Ee>"),Z:w("j0<Es>"),c:w("j0<JQ>"),f:w("j0<yk>"),b2:w("j0<CZ>"),aI:w("a1_<kJ>"),B:w("uY<~()>"),fA:w("IZ"),bw:w("P<tp>"),I:w("P<aT<f>>"),O:w("P<bM>"),k:w("P<ud>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bxQ>"),g:w("P<ad>"),ds:w("P<axN>"),v:w("P<mU>"),h6:w("P<ah2<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dOc<h<r>>>"),s:w("P<f>"),gM:w("P<uv>"),l:w("P<wi>"),eP:w("P<ajM>"),o:w("P<ajS>"),p:w("P<q>"),cM:w("P<bbL>"),u:w("P<C>"),A:w("P<~(A_)>"),gG:w("aRD"),j:w("h<@>"),J:w("h<r>"),gY:w("aeG"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cn"),fK:w("W5"),P:w("bG"),U:w("Wa"),X:w("e9<~(A_)>"),n:w("ad"),b:w("bN"),D:w("mX<r>"),ej:w("a2W"),d9:w("ah3<at>"),cv:w("ah2<at>"),cB:w("+bytes,response(fY,zt)"),fW:w("b2"),er:w("CO<h<r>>"),fM:w("aYB<h<r>>"),da:w("zt"),N:w("f"),ap:w("iv<W5>"),aH:w("Xk"),m:w("uv"),K:w("wi"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zB"),d_:w("f1<Q>"),dT:w("ala"),f2:w("mZ<r8>"),gf:w("dq<h<@>>"),h:w("dq<~>"),ex:w("a5q"),gk:w("cb<h<@>>"),fg:w("cb<fY>"),ek:w("cb<Q>"),V:w("cb<~>"),q:w("yA"),f5:w("bd8<fY>"),Q:w("iO<EH>"),bz:w("iO<uv>"),bf:w("iO<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("df"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auN=new B.Au(A.lMm(),B.aB("Au<df>"))
D.bQx=new A.cq9()
D.lSN=new A.cI3(1,"offset")
D.lSs=new A.cI1()
D.bR0=new B.uT(B.aB("uT<uv>"))
D.u2=new A.iKX()
D.lTB=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.P2=new A.dZm()
D.lTA=new B.p(-180,180)
D.P_=new A.cSM()
D.Hp=new A.Qx()
D.bRa=new A.cXO()
D.rh=new A.bwR()
D.Hs=new A.bIB()
D.bSI=new A.ecM()
D.cCK=new B.bo(28,28,28,28)
D.CI=new A.cTk(0,"none")
D.e2J=new B.ah(58492,"MaterialIcons",null,!1)
D.e5C=new B.ah(984557,"MaterialIcons",null,!1)
D.eds=new B.av(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egN=new B.av(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egO=new B.av(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eig=new B.av(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekg=new B.av(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.emP=new A.bwg(9)
D.aLx=new A.ud(0,0)
D.af3=new A.ud(0,180)
D.eHm=new A.ud(0,-180)
D.Tr=new A.ud(50.5,30.51)
D.lvs=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOT=new B.cP(null,null,D.lvs,x.e)
D.kUL=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bPc=new B.cP("leve",null,D.kUL,x.e)
D.lsC=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bOK=new B.cP("moderada",null,D.lsC,x.e)
D.l4K=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bPw=new B.cP("vigorosa",null,D.l4K,x.e)
D.hbQ=w([D.bOT,D.bPc,D.bOK,D.bPw],B.aB("P<cP<f?>>"))
D.he1=w(["a","b","c"],x.s)
D.hnH=w([],x.o)
D.b2z=w([],x.L)
D.jgz=new B.p(0,1)
D.jh9=new B.p(1,0)
D.hNz=w([C.xZ,D.jgz,D.jh9,C.bq6],B.aB("P<+(r,r)>"))
D.i_b=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ak4=new A.uh(0,"mapController")
D.ak5=new A.uh(1,"tap")
D.a0u=new A.uh(10,"onMultiFinger")
D.i2o=new A.uh(11,"multiFingerEnd")
D.a0v=new A.uh(12,"flingAnimationController")
D.a0w=new A.uh(13,"doubleTapZoomAnimationController")
D.a0x=new A.uh(14,"interactiveFlagsChanged")
D.i2p=new A.uh(16,"custom")
D.a0y=new A.uh(17,"scrollWheel")
D.i2q=new A.uh(18,"nonRotatedSizeChange")
D.ak6=new A.uh(19,"cursorKeyboardRotation")
D.ak7=new A.uh(2,"secondaryTap")
D.a0z=new A.uh(20,"keyboard")
D.ak8=new A.uh(3,"longPress")
D.bcg=new A.uh(4,"doubleTap")
D.bch=new A.uh(5,"doubleTapHold")
D.bci=new A.uh(6,"dragStart")
D.bcj=new A.uh(7,"onDrag")
D.i2r=new A.uh(8,"dragEnd")
D.ak9=new A.uh(9,"multiFingerGestureStart")
D.bkS=new A.dv6(0,"none")
D.jc2=new B.mX(1,1,x.D)
D.kco=new A.bG0(0,"disabled")
D.kcp=new A.bG0(1,"server")
D.lqO=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.krF=new A.bHo(null)
D.bxi=new B.b2(-1/0,-1/0)
D.lse=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.kuR=new B.d6(D.lse,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lzG=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.kvy=new B.d6(D.lzG,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.l_q=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l4X=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.ltz=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lAv=new A.bJF(!1,0)
D.a5o=new A.al9(0,"hit")
D.a5p=new A.al9(1,"visible")
D.a5q=new A.al9(2,"invisible")
D.ys=new A.amo(0,"camera")
D.lLE=new A.amo(1,"controller")})();(function staticFields(){$.kDu=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"m0J","l0c",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"m0K","kxV",()=>B.kIe(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"m0L","l0d",()=>{var u=B.aB("Hz")
return B.lto(new A.e3i(),null,u,u)})
w($,"lWN","kYV",()=>B.d3([C.no,C.nn,C.oa],B.aB("b0")))
v($,"mnj","km3",()=>$.l0u())})()};
(a=>{a["i6nptvyWoAHzXVbPto8gAEa5iEo="]=a.current})($__dart_deferred_initializers__);