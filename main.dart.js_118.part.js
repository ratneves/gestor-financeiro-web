((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kFl(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bh(w.h(d,"lat"))
if(v==null)v=r
u=B.bh(w.h(d,"lon"))
if(u==null)u=r
t=B.aU(B.d(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bS()
w=B.bh(w.h(d,"alt"))
return new A.ajB(v,u,s,w==null?r:w,r)},
kNx(d,e,f,g){var w=new A.jsH(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
luC(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kNx(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
koH(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lA1(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lGM(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lIQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b27
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jW_(),w).aV(0,C.jm)
u=new B.a1(d,new A.jW0(),w).aV(0,C.fw)
t=new B.a1(d,new A.jW1(),w).aV(0,C.jm)
s=new B.a1(d,new A.jW2(),w).aV(0,C.fw)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b27
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b9j(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajB:function ajB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jsH:function jsH(){},
jW_:function jW_(){},
jW0:function jW0(){},
jW1:function jW1(){},
jW2:function jW2(){},
kGn(d){return new A.a4P(d,null)},
lka(){return new A.a4Q(null)},
a4P:function a4P(d,e){this.d=d
this.a=e},
bbm:function bbm(d,e,f){this.a=d
this.b=e
this.c=f},
beH:function beH(d,e,f,g,h,i,j,k){var _=this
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
iVx:function iVx(d){this.a=d},
iVy:function iVy(d){this.a=d},
iVA:function iVA(d){this.a=d},
iVB:function iVB(d){this.a=d},
iVw:function iVw(){},
iVu:function iVu(d){this.a=d},
iVv:function iVv(d){this.a=d},
iVz:function iVz(d,e,f){this.a=d
this.b=e
this.c=f},
iVH:function iVH(d){this.a=d},
iVG:function iVG(d,e){this.a=d
this.b=e},
iVI:function iVI(d){this.a=d},
iVF:function iVF(){},
iVJ:function iVJ(d){this.a=d},
iVE:function iVE(d,e){this.a=d
this.b=e},
iVK:function iVK(d,e){this.a=d
this.b=e},
iVD:function iVD(d,e){this.a=d
this.b=e},
iVL:function iVL(d){this.a=d},
iVC:function iVC(d){this.a=d},
azV:function azV(d,e){this.c=d
this.a=e},
c7L:function c7L(){this.d=!1
this.c=this.a=null},
i2n:function i2n(d){this.a=d},
i2m:function i2m(d){this.a=d},
c7Q:function c7Q(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i2q:function i2q(d,e,f){this.a=d
this.b=e
this.c=f},
a4Q:function a4Q(d){this.a=d},
beI:function beI(d,e){var _=this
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
iVN:function iVN(d){this.a=d},
iVO:function iVO(d){this.a=d},
iVU:function iVU(d){this.a=d},
iVV:function iVV(d){this.a=d},
iVT:function iVT(d,e){this.a=d
this.b=e},
iVW:function iVW(d){this.a=d},
iVS:function iVS(){},
iVX:function iVX(d){this.a=d},
iVP:function iVP(d){this.a=d},
iVQ:function iVQ(d){this.a=d},
iVR:function iVR(d){this.a=d},
iVM:function iVM(){},
iW_:function iW_(d){this.a=d},
iVZ:function iVZ(d,e){this.a=d
this.b=e},
iW0:function iW0(d){this.a=d},
iVY:function iVY(d){this.a=d},
btD:function btD(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cXy:function cXy(d,e){this.a=d
this.b=e},
cXz:function cXz(d){this.a=d},
aNx:function aNx(d,e){this.a=d
this.b=e},
aCC:function aCC(d,e){this.a=d
this.$ti=e},
aYf:function aYf(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dYu:function dYu(d,e){this.a=d
this.b=e},
dYt:function dYt(d){this.a=d},
IR:function IR(d,e){this.a=d
this.b=e},
bXX:function bXX(){},
kED(d){var w=Math.sin(A.kmF(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
kmF(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cG1:function cG1(){},
cG2:function cG2(){},
cRF:function cRF(){},
dE1:function dE1(){},
dE3:function dE3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dXo:function dXo(){},
iHQ:function iHQ(){},
laE(d,e,f,g){var w=e/2
return new A.aRg(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kiL(d,e,f,g){return new A.aRg(e,f,d,g,(d+g)/2,Math.abs(d-g))},
laF(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kiL(u,s,t,v)},
aRg:function aRg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aRh:function aRh(d,e){this.a=d
this.b=e},
lb9(d,e,f,g,h){var w
A:{if(D.a08===h){w=new A.bxi(h,d)
break A}if(D.a09===h){w=new A.bxg(h,d)
break A}if(D.a0b===h){w=new A.bxn(h,d)
break A}if(D.bbR===h||D.a07===h||D.bbP===h||D.ajJ===h||D.a0c===h||D.i1c===h){w=new A.aRQ(f,h,d)
break A}w=null
break A}return w},
uc:function uc(d,e){this.a=d
this.b=e},
r1:function r1(){},
bxo:function bxo(){},
aRV:function aRV(d,e){this.a=d
this.b=e},
aRU:function aRU(d,e){this.a=d
this.b=e},
aRP:function aRP(d,e){this.a=d
this.b=e},
aRQ:function aRQ(d,e,f){this.f=d
this.a=e
this.b=f},
awl:function awl(d,e){this.a=d
this.b=e},
aRR:function aRR(d,e){this.a=d
this.b=e},
bxi:function bxi(d,e){this.a=d
this.b=e},
bxj:function bxj(d,e){this.a=d
this.b=e},
bxk:function bxk(d,e){this.a=d
this.b=e},
aRO:function aRO(d,e){this.a=d
this.b=e},
bxg:function bxg(d,e){this.a=d
this.b=e},
bxn:function bxn(d,e){this.a=d
this.b=e},
bxh:function bxh(d,e){this.a=d
this.b=e},
aRN:function aRN(d,e){this.a=d
this.b=e},
bxm:function bxm(d,e,f){this.f=d
this.a=e
this.b=f},
aRT:function aRT(d,e){this.a=d
this.b=e},
aRS:function aRS(d,e){this.a=d
this.b=e},
bxl:function bxl(d,e){this.a=d
this.b=e},
kHp(d,e,f){return new A.amQ(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uS(B.I(x.M,x.S),x.B),0,f.j("amQ<0>"))},
llA(d,e){return new A.aFg(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uS(B.I(x.M,x.S),x.B),0)},
kHg(d,e,f){return new A.b5q(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uS(B.I(x.M,x.S),x.B),0,f.j("b5q<0>"))},
lba(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
amk:function amk(){},
amQ:function amQ(d,e,f,g,h,i,j){var _=this
_.aE8$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cg$=i
_.$ti=j},
aFg:function aFg(d,e,f,g,h,i){var _=this
_.aE8$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cg$=i},
b5q:function b5q(d,e,f,g,h,i,j){var _=this
_.aE8$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cg$=i
_.$ti=j},
aer:function aer(d,e,f){this.c=d
this.d=e
this.a=f},
aRW:function aRW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.kw$=m
_.dD$=n
_.c=_.a=null},
diJ:function diJ(){},
dij:function dij(d){this.a=d},
dik:function dik(d){this.a=d},
dil:function dil(d){this.a=d},
dim:function dim(d){this.a=d},
din:function din(d){this.a=d},
dio:function dio(d,e){this.a=d
this.b=e},
dii:function dii(){},
dip:function dip(d){this.a=d},
diq:function diq(d,e){this.a=d
this.b=e},
dih:function dih(){},
dir:function dir(d){this.a=d},
dis:function dis(d){this.a=d},
diI:function diI(d){this.a=d},
diF:function diF(d){this.a=d},
diH:function diH(d,e,f){this.a=d
this.b=e
this.c=f},
diG:function diG(d,e,f){this.a=d
this.b=e
this.c=f},
diC:function diC(d,e,f){this.a=d
this.b=e
this.c=f},
diD:function diD(d,e){this.a=d
this.b=e},
diE:function diE(d,e){this.a=d
this.b=e},
diy:function diy(){},
diA:function diA(d,e){this.a=d
this.b=e},
diz:function diz(d,e){this.a=d
this.b=e},
diB:function diB(d,e){this.a=d
this.b=e},
div:function div(d,e){this.a=d
this.b=e},
diw:function diw(d,e){this.a=d
this.b=e},
dix:function dix(d,e){this.a=d
this.b=e},
diu:function diu(d,e,f){this.a=d
this.b=e
this.c=f},
dit:function dit(d){this.a=d},
b6D:function b6D(){},
bfu:function bfu(){},
bfK:function bfK(){},
cfD:function cfD(){},
aUv:function aUv(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcT:function bcT(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iz_:function iz_(){},
bD2:function bD2(){this.a=null},
aBl:function aBl(d,e){this.a=d
this.b=e},
bGY:function bGY(d){this.a=d},
kBl(d,e,f,g){return new A.bxq(f,d,g,e)},
bxq:function bxq(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRZ:function aRZ(d,e){this.c=d
this.a=e},
bZY:function bZY(){var _=this
_.c=_.a=_.e=_.d=null},
hqf:function hqf(d,e){this.a=d
this.b=e},
hqg:function hqg(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hqh:function hqh(d,e,f,g,h,i,j,k,l,m){var _=this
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
b85:function b85(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2F$=h
_.dv0$=i
_.a=j
_.$ti=k},
hKB:function hKB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hKD:function hKD(d,e,f){this.a=d
this.b=e
this.c=f},
hKC:function hKC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agM:function agM(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agN:function agN(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b84:function b84(d,e,f,g,h){var _=this
_.b2C$=d
_.b2D$=e
_.b2E$=f
_.bFD$=g
_.c=_.a=null
_.$ti=h},
hKy:function hKy(d,e){this.a=d
this.b=e},
hKz:function hKz(d,e){this.a=d
this.b=e},
hKx:function hKx(d){this.a=d},
hKA:function hKA(d,e){this.a=d
this.b=e},
F8:function F8(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b86:function b86(){},
bfO:function bfO(){},
bfP:function bfP(){},
bfQ:function bfQ(){},
bfT:function bfT(){},
bry:function bry(){},
cT5:function cT5(d,e){this.a=d
this.b=e},
akT:function akT(d,e){this.a=d
this.b=e},
aPW:function aPW(){},
buq:function buq(){},
a2W:function a2W(){},
dE2:function dE2(){},
bDh:function bDh(){},
ece(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
ljH(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ece(p,o,t,t,r,q),k=A.ece(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ecd(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ece(v,u,t,t,r,q)
o=u
p=v}else{k=A.ece(v,u,t,t,r,q)
m=u
n=v}}},
dWU:function dWU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWV:function dWV(d,e){this.a=d
this.b=e},
hJ4:function hJ4(){},
ecd:function ecd(d,e){this.a=d
this.b=e},
bIa:function bIa(){},
du_:function du_(d,e){this.a=d
this.b=e},
awx:function awx(d,e){this.c=d
this.a=e},
K2:function K2(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bdc:function bdc(){this.c=this.a=null},
iCf:function iCf(){},
iCg:function iCg(d){this.a=d},
kF8(d,e,f){return new A.efx(B.I(x.S,x.dT),d,f,e)},
e0T:function e0T(){},
efx:function efx(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
efy:function efy(d,e){this.a=d
this.b=e},
e0U:function e0U(){},
akU:function akU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uq:function uq(d,e,f){this.c=d
this.a=e
this.b=f},
bJe:function bJe(d,e){this.a=d
this.b=e},
e0V:function e0V(){},
Qo:function Qo(){},
lhI(d,e,f,g,h,i,j,k){return new A.wc(j.a3_(new A.e17(k),new A.e18()),k,e,h,i,j,f,d,g,$.a2())},
wc:function wc(d,e,f,g,h,i,j,k,l,m){var _=this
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
e18:function e18(){},
e17:function e17(d){this.a=d},
e1b:function e1b(d){this.a=d},
e1a:function e1a(d){this.a=d},
e1g:function e1g(d,e){this.a=d
this.b=e},
e1c:function e1c(d){this.a=d},
e1f:function e1f(d,e){this.a=d
this.b=e},
e1e:function e1e(d){this.a=d},
e1d:function e1d(d){this.a=d},
e16:function e16(d){this.a=d},
e15:function e15(d,e){this.a=d
this.b=e},
e14:function e14(d){this.a=d},
e19:function e19(){},
e0W:function e0W(d,e,f){this.a=d
this.b=e
this.c=f},
e1_:function e1_(){},
e10:function e10(){},
e11:function e11(d,e){this.a=d
this.b=e},
e0Z:function e0Z(d){this.a=d},
e0X:function e0X(){},
e0Y:function e0Y(){},
e12:function e12(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e13:function e13(d){this.a=d},
aZ3:function aZ3(d,e){this.a=d
this.b=e},
bFA:function bFA(d,e){this.a=d
this.b=e},
cSd:function cSd(d,e){this.a=d
this.b=e},
aZ4:function aZ4(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bdb:function bdb(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kw$=e
_.dD$=f
_.c=_.a=null},
iCe:function iCe(){},
iCb:function iCb(d,e){this.a=d
this.b=e},
iCc:function iCc(d,e){this.a=d
this.b=e},
iCd:function iCd(d){this.a=d},
iC5:function iC5(d,e){this.a=d
this.b=e},
iC6:function iC6(d,e,f){this.a=d
this.b=e
this.c=f},
iC7:function iC7(d){this.a=d},
iC9:function iC9(d){this.a=d},
iC8:function iC8(d){this.a=d},
iCa:function iCa(){},
bge:function bge(){},
bJf:function bJf(){},
e1h:function e1h(d){this.a=d},
cwp:function cwp(){},
bQj:function bQj(){},
cLv:function cLv(){},
ly6(d,e){var w,v={},u=new B.ca($.cr,x.fg),t=new B.bcK(u,x.f5),s=new A.hE2(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slz(d.w.h2(new A.jlJ(v,s,e,t,w),!0,new A.jlK(s,t),t.gb0F()))
return u},
jlJ:function jlJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jlK:function jlK(d,e){this.a=d
this.b=e},
hE2:function hE2(d){this.a=d
this.b=0
this.c=null},
VW:function VW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpQ:function dpQ(d){this.a=d},
dpR:function dpR(d){this.a=d},
dpS:function dpS(d,e){this.a=d
this.b=e},
dpM:function dpM(d){this.a=d},
dpN:function dpN(d){this.a=d},
dpL:function dpL(d){this.a=d},
dpO:function dpO(d,e,f){this.a=d
this.b=e
this.c=f},
dpP:function dpP(d){this.a=d},
dpK:function dpK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpT:function dpT(d,e,f){this.f=d
this.r=e
this.a=f},
kJl(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kye(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kJl(new B.ad(u,t).jg(0,e))
v=A.da9(w,w)}else{u=A.kJl(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.da9(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.jaJ))}return new A.at2(v,f)},
e1i:function e1i(){},
br0:function br0(d){this.a=d},
at2:function at2(d,e){this.b=d
this.a=e},
cLx:function cLx(d){this.a=d},
bJg:function bJg(d){this.a=d},
ajv:function ajv(d,e){this.a=d
this.b=e},
bJh:function bJh(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e1j:function e1j(d,e,f){this.a=d
this.b=e
this.c=f},
Hn:function Hn(d){this.a=d},
e1k:function e1k(){},
dig(d,e,f,g,h,i,j,k){return new A.VI(e,g,f,d,k,i,h,j)},
kBj(d){return new A.VI(D.OK,null,null,D.T5,13,0,D.bwQ,null)},
lb8(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VI:function VI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cxf:function cxf(){},
eaO:function eaO(){},
cxg:function cxg(){},
cVv:function cVv(d,e,f){this.a=d
this.b=e
this.c=f},
cVx:function cVx(d,e){this.a=d
this.b=e},
cVy:function cVy(d){this.a=d},
cVw:function cVw(d){this.a=d},
aRM:function aRM(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5B:function a5B(d,e,f){this.a=d
this.b=e
this.c=f},
a2_(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
aeq:function aeq(d,e,f){this.w=d
this.b=e
this.a=f},
cVQ:function cVQ(d,e,f){this.a=d
this.b=e
this.c=f},
am7:function am7(d,e){this.a=d
this.b=e},
cGY:function cGY(d,e){this.a=d
this.b=e},
cGW:function cGW(){},
kAw(d,e){return 0.002777777777777778*e.e*d},
bvR:function bvR(d){this.a=d},
bwr:function bwr(){},
awm:function awm(d,e){this.e=d
this.dx=e},
aP8:function aP8(d,e,f){this.c=d
this.d=e
this.a=f},
bWb:function bWb(d,e,f){var _=this
_.d=!1
_.e=$
_.kw$=d
_.dD$=e
_.or$=f
_.c=_.a=null},
fD2:function fD2(d){this.a=d},
fD1:function fD1(d,e){this.a=d
this.b=e},
fD0:function fD0(d,e){this.a=d
this.b=e},
fD_:function fD_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfm:function bfm(){},
bfn:function bfn(){},
da9(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvP(new B.mU(s,v,t),new B.mU(r,u,t))},
bvP:function bvP(d,e){this.a=d
this.b=e},
drb:function drb(d,e,f){this.a=d
this.b=e
this.c=f},
drc:function drc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cp4:function cp4(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cp3:function cp3(){},
cWH:function cWH(){},
bx2:function bx2(){},
a6t(d){return d.b===503},
a6u(d,e){return!1},
kJ1(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bFB:function bFB(d){this.a=d},
dNm:function dNm(d){this.a=d},
dNn:function dNn(){},
dNo:function dNo(){},
lgV(d,e){var w=null,v=B.ye(w,w,w,w,!0,x.J),u=$.bim()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bI1(v,d,e,B.iT(new B.a8p(),new B.a8q(),u,u))},
l2m(d,e,f){var w=null,v=B.ye(w,w,w,w,!0,x.J),u=$.bim()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bjX(f,v,d,e,B.iT(new B.a8p(),new B.a8q(),u,u))},
bI1:function bI1(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjX:function bjX(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNS:function bNS(){},
u8:function u8(d,e){this.a=d
this.b=e},
lb7(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
r=B.Y(f)
w=new B.Cf(J.X(f.a),f.b,r.j("Cf<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.K(B.cN("Iterables do not have same length.",null))},
laa(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cf(J.X(d.a),d.b,w.j("Cf<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l3H(){var w=$.kx1
if(w==null)w=$.kx1=new A.cwp()
return w},
kk_(d){return new B.ad(d.a,d.b)},
axa(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kkm(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v7(new B.ad(t,s),new B.ad(v,u))},
lf6(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kOs(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
knU(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kOs(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.knU(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.knU(d,m.c2(),f,g,h)}},
lLn(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.knU(e,0,w,f*f,v)
v.push(e[w])
return v},
lCu(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tS.b7c(0,0,w)
u=f*e
t=D.tS.b7c(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajB.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fJ(C.e.A(v.a,6)))
u.i(0,"lon",B.fJ(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fJ(C.e.A(w,1)))
return u}}
A.a4P.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.beH(new B.B(w,0,!1),new B.Z(new B.aj("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hmw)}}
A.bbm.prototype={}
A.beH.prototype={
ap(){this.az()
this.aeS()},
aeS(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeS=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.e(t.aki(new B.B(Date.now(),0,!1).aN(-3456e10),new B.B(Date.now(),0,!1)),$async$aeS)
case 4:s=a0.cd(a1.ay(a3,new A.iVx(d)))
if(s!=null){r=J.x(s)
q=B.a3(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a3(r.h(s,"intensity"))
u.y=B.ba(B.d(r.h(s,"started_at"))).bS()
p=r.h(s,"ended_at")==null?null:B.ba(B.d(r.h(s,"ended_at"))).bS()
if(p!=null)u.z.san(0,C.h.q(C.e.a_(C.h.a9(p.by(u.y).a,1e6)/60)))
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
if(A.kFl(k)!=null){j=A.kFl(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.amf(d),$async$aeS)
case 5:r=a0.X(a3),q=u.ay
case 6:if(!r.l()){w=7
break}j=r.gt(r)
i=$.a2()
h=new B.Z(C.N,i)
g=new B.Z(C.N,i)
i=new B.Z(C.N,i)
f=J.x(j)
e=B.a3(f.h(j,"exercise"))
if(e==null)e=""
h.cv(0,h.a.C7(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cv(0,g.a.C7(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cv(0,i.a.C7(C.F,C.G,j))
q.push(new A.bbm(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iVy(u))
return B.k(null,v)}})
return B.l($async$aeS,v)},
Zw(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zw=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.ktk)
w=1
break}r.k(new A.iVA(r))
a3=r.gv()
q=a3.n(0,$.jM(),x.U)
k=C.c.C(r.Q.a.a)
j=B.ae(B.V(k,",","."))
k=x.N
i=x.z
h=B.I(k,i)
h.i(0,"type",r.w)
h.i(0,"intensity",r.x)
h.i(0,"started_at",r.y.bw().aa())
h.i(0,"ended_at",r.y.aN(B.dQ(0,0,0,0,0,C.e.a_(a4*60)).a).bw().aa())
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
return B.e(q.afe(p),$async$Zw)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Zw)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cC(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aN(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.ajr(h,n),$async$Zw)
case 14:case 13:n=$.Ft().$1(30)
if(a3.e==null)B.W(B.ab(y.b))
a3.gag().a7(n)
n=r.c
if(n!=null){n=B.ao(n).c
n===$&&B.c()
n.U(null)}t=2
w=6
break
case 4:t=3
a5=s.pop()
l=B.am(a5)
if(r.c!=null){r.k(new A.iVB(r))
r.c.af(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zw,v)},
aeR(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeR=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aV(null,null,!0,null,new A.iVw(),p,null,!0,!0,x.y),$async$aeR)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.B(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeR)
case 4:r=$.Ft().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aeR,v)},
abV(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abV=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ek(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.bd,new B.B(Date.now(),0,!1).aN(864e8)),$async$abV)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.ng(p,null,new B.eP(B.dy(s),B.er(s))),$async$abV)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iVz(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abV,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Be
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhJ(k.w,k.x)
t=B.a0(k.gv().n(0,$.Zd(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.ar(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdfg(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F6.gbF(C.F6),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oZ,q,!0,!1,p,j,new A.iVH(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JK,j,j,j,j,j,k.gcXs(),!1,j,j,j,j,j,C.bAr,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.v(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ejd,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iVI(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),1),C.lJ,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.ehg,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hA(!1,j,new A.iVJ(k),D.haG,B.d4([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),1),C.lJ,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ect,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.kp0(v==null?B.kOS(B.bhJ(k.w,j)):v,u),j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.u(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cu(4,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJX,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),j),C.a5,new B.cu(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efP,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),j),C.a5,new B.cu(2,C.ao,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efO,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j),j),new B.di(j,j,j,j,j,C.fV,j,j,j,j,j,j,new A.iVK(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aU,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cK(C.bb,j,j,B.cw(C.az,D.kYT,new A.iVL(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.u(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.azV(t,j),C.Q,B.b("Subida: "+B.eR(A.koH(t),0)+" m",j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uB,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.B,j,C.E,j,j,j,j))
w.push(C.l4)
v=k.cy
t=v?j:k.gdfh()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.A,j,C.z,!1),j,j)}}
A.azV.prototype={
N(){return new A.c7L()}}
A.c7L.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.u(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u8(u.a,u.b))}w=B.ck(12)
if(o.d&&k.length>1){t=B.cj9()
t=new A.bFB(t==null?new B.a_9(B.a([],x.O)):t)
B.oN(3,"retries")
s=x.N
t=new A.dpT(t,!0,B.I(s,s))
s=$.kUD()
t=new A.aZ4("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kaX
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agM(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kBl(B.c7(n,n,C.M,n,n,new B.cg(s,n,B.jv(C.ar,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aP8(B.a([t,new A.agN(r,0.3,n,x.d9),new A.aRZ(B.a([q,A.kBl(B.c7(n,n,C.M,n,n,new B.cg(p,n,B.jv(C.ar,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kq9],x.p),new A.awm(new A.cVv(k,D.cBY,18),D.elK),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lIQ(l)
r=m.CW
if(r==null)r=m.y
t=B.q9(new B.D(C.A,B.ky(n,n,n,new A.c7Q(s,m.b,r,n),C.bC),n),new B.cg(t,n,n,n,n,n,n,C.aF),C.h7)}t=B.a([new B.TT(1.4,B.kN(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aJ(k?D.e4E:C.ack,n,n,n)
t.push(new B.cK(C.bb,n,n,B.cw(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i2n(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.u(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7Q.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnt()
v=new A.i2q((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fo(u.r,C.bZ,null,null,t)
s.bV(new B.mk(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h8(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jT(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bU()
u=B.cl()
t=this.c
u.r=t.gR(t)
u.b=C.db
u.c=4
u.d=C.vk
u.e=C.Gn
d.kI(s,u)
u=v.$1(C.b.gK(n))
r=B.cl()
r.r=t.gR(t)
d.jF(u,6,r)
n=v.$1(C.b.gae(n))
r=B.cl()
u=this.d
r.r=u.gR(u)
d.jF(n,6,r)},
jh(d){return d.b!==this.b}}
A.a4Q.prototype={
N(){return new A.beI(C.c9,B.a([],x.o))}}
A.beI.prototype={
F(){var w=this.ay
if(w!=null)w.b5(0)
w=this.ch
if(w!=null)w.b5(0)
$.kfP().CP(0,!1)
this.ai()},
W7(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W7=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.cje().aFn(),$async$W7)
case 3:if(!e){t.k(new A.iVN(t))
u=!1
w=1
break}w=4
return B.e($.cje().Lj(),$async$W7)
case 4:s=e
w=s===C.Lm?5:6
break
case 5:w=7
return B.e($.cje().wN(0),$async$W7)
case 7:s=e
case 6:if(s===C.Lm||s===C.a_Z){t.k(new A.iVO(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W7,v)},
aeT(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeT=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iVU(t))
w=3
return B.e(t.W7(),$async$aeT)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c9
t.as=t.z=new B.B(Date.now(),0,!1)
w=4
return B.e($.kfP().CP(0,!0),$async$aeT)
case 4:t.ay=$.cje().b99(new A.cp4(D.bQv,C.hZY,3,null)).a1g(t.gcS7(),new A.iVV(t))
t.ch=B.ur(C.lf,new A.iVW(t))
t.k(new A.iVX(t))
case 1:return B.k(u,v)}})
return B.l($async$aeT,v)},
cS8(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajB(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.luC(s,u))return
if(s!=null)r.ax=r.ax+A.kNx(s.a,s.b,w,v)
t.push(u)},
a7V(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7V=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b5(0)
g=r.ch
if(g!=null)g.b5(0)
w=3
return B.e($.kfP().CP(0,!1),$async$a7V)
case 3:l=r.z
q=l==null?new B.B(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iVP(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ku1)
w=1
break}r.k(new A.iVQ(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lA1(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aN(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).afe(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.koH(g)),"source","gps","route",n],x.N,x.z)),$async$a7V)
case 8:g=$.Ft().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(g)
p=r.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}t=2
w=7
break
case 5:t=4
f=s.pop()
m=B.am(f)
if(r.c!=null){r.k(new A.iVR(r))
r.c.af(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7V,v)},
clO(d){var w=new A.iVM(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Zd(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhJ(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bB6)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hYZ[n]
l=C.F6.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oZ,q,!0,!1,p,j,new A.iW_(k),j,j,x.N))}r.push(C.c2)
q=k.clO(k.Q)
p=B.u(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0Z(C.p3),j,j,j))
r.push(C.S)
q=k.adW("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adW("Ritmo",A.lGM(f)+" /km")
o=k.at
r.push(B.bd(C.pD,B.a([q,p,k.adW("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adW("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adW("Subida",B.eR(A.koH(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.azV(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m1,B.b(h,j,j,j,j,j,B.br(j,j,B.u(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c6(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.z),1)],s)
if(!k.x)h.push(B.cv(!1,C.M,j,C.DO,j,j,C.bAW,j,j,j,k.gdfi(k),j,j))
else{g=k.y
r=B.aJ(g?C.uf:D.e1L,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iW0(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lJ,B.af(B.cv(!1,C.M,j,C.Sm,j,j,q,j,j,j,g?j:k.gcxw(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dCm(!u,B.aD(t,j,new B.D(C.A,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adW(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.u(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.u(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.btD.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cXy(u,v),x.P).hi(new A.cXz(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dh<1>")
v=B.E(new B.dh(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNx.prototype={
bzF(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNx&&J.H(this.a,e.a)&&this.b===e.b},
$idN5:1}
A.aCC.prototype={
bzF(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCC&&J.H(this.a,e.a)},
$idN5:1}
A.aYf.prototype={
c3Y(d){var w,v,u,t=this,s=B.ye(null,t.gd8x(),t.gd8z(),t.gd8B(),!1,t.$ti.c)
s.r=new A.dYu(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzF(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d8y(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pI(0)
else v.b=v.a.o7(v.gd8r(),v.gd8t(),v.gd8v())},
d8A(){if(!this.d.ej(0,new A.dYt(this)))return
this.b.wJ(0)},
d8C(){this.b.pI(0)},
d8q(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wJ(0)},
d8s(d){var w,v,u
this.c.push(new A.aCC(d,this.$ti.j("aCC<1>")))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d8w(d,e){var w,v,u
this.c.push(new A.aNx(d,e))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d8u(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IR.prototype={}
A.bXX.prototype={}
A.cG1.prototype={}
A.cG2.prototype={
bJu(d,e){var w=D.tS.b7c(d.a,d.b,256*Math.pow(2,e))
return new A.u8(A.kmF((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.kmF(w.a*57.29577951308232/6378137,180))},
bYH(d){var w=256*Math.pow(2,d),v=D.tS.N0(0,-20037508.342789244,-20037508.342789244,w),u=D.tS.N0(0,20037508.342789244,20037508.342789244,w)
return B.v7(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cRF.prototype={
Sn(d,e){var w=D.tS.N0(0,111319.49079327358*d.b,A.kED(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dE1.prototype={
b5W(d){var w=this.a1V(d)
return new B.ad(w.a,w.b)},
b9x(){var w=this.a1V(D.aLa).a,v=this.a1V(D.aeH).a
return 2*(w>v?w-v:v-w)},
dFI(d,e){var w=B.eN(),v=this.b9x()
return B.z5(d.length,new A.dE3(this,null,w,d,!1,v),!1,x.n)}}
A.dXo.prototype={
a1V(d){return new B.p(111319.49079327358*d.b,A.kED(d.a))}}
A.iHQ.prototype={
N0(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b7c(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aRg.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aRg&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aRh.prototype={
nE(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u8(v+(t-v)*d,w+(u.b-w)*d)}}
A.uc.prototype={
a8(){return"MapEventSource."+this.b}}
A.r1.prototype={}
A.bxo.prototype={}
A.aRV.prototype={}
A.aRU.prototype={}
A.aRP.prototype={}
A.aRQ.prototype={
gaJ(d){return this.f}}
A.awl.prototype={}
A.aRR.prototype={}
A.bxi.prototype={}
A.bxj.prototype={}
A.bxk.prototype={}
A.aRO.prototype={}
A.bxg.prototype={}
A.bxn.prototype={}
A.bxh.prototype={}
A.aRN.prototype={}
A.bxm.prototype={
gaJ(d){return this.f}}
A.aRT.prototype={}
A.aRS.prototype={}
A.bxl.prototype={}
A.amk.prototype={
agx(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gbp4()
u.o0(w)
u=v.b
u.b0(0,t)
u.o0(w)},
agy(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gbp4()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cO5(d){var w=this
if(w.gbs(w)!==w.aE8$){w.aE8$=w.gbs(w)
w.SC(w.gbs(w))}}}
A.amQ.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aFg.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b5q.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j0
break
case 1:w=C.j0
break
case 0:w=C.cI
break
case 2:w=C.it
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbs(w)!==C.dL)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.aer.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRW(new A.bD2(),new B.aPt(B.I(x.S,x.ex)),new B.f0(!1,w,v),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.f0(!1,w,v),new B.f0(!1,w,v),new B.f0(!1,w,v),null,null)},
djJ(d,e,f){return this.c.$3(d,e,f)}}
A.aRW.prototype={
garG(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bJ()
v.fx=w
t=w}return t},
gaqn(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bJ()
v.go=w
u=w}return u},
bou(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP9(){var w=this.xr
w===$&&B.c()
return w},
gaTy(){var w=this.y1
w===$&&B.c()
return w},
gaTx(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJJ())
w=v.garG()
w.fP()
w.hP$.L(0,v.gcDo())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcy7())
w=v.gaqn()
w.fP()
w.hP$.L(0,v.gcD1())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcsI())
w=$.iK.kW$
w===$&&B.c()
w.aB3(v.gb1t())
v.a.d.gfZ(0)
w=B.oh(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cD()
v.p2=w
v.bnG()},
e2(){var w=this
w.f=w.bhl((w.a.d.gfZ(0).dx.a&1)!==0)
w.hh()},
F(){var w,v=this
v.a.d.aC(0,v.gbJJ())
v.garG().F()
v.gaqn().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iK.kW$
w===$&&B.c()
w.ajo(v.gb1t())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.biy()
v.c8V()},
dDu(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bou(w.gdY().e)
w=v.gP9().h(0,C.FJ).a
w[5].sQA(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP9().h(0,C.FI).a
w[5].sQA(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP9().h(0,C.FH).a
w[5].sQA(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP9().h(0,C.FG).a
w[5].sQA(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.diJ())},
dqf(d){var w
if(d instanceof B.Vz||d instanceof B.Ee){this.a.d.gfZ(0)
w=$.kSp()
w=w.gfB(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bhl(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NR,new B.iZ(new A.dij(v),new A.dik(v),x.f))
u.i(0,C.NQ,new B.iZ(new A.dil(v),new A.dim(v),x.Z))
if(d)u.i(0,C.NT,new B.iZ(new A.din(v),new A.dio(v,w),x.b2))
if(d)u.i(0,C.NS,new B.iZ(new A.dip(v),new A.diq(v,w),x.G))
u.i(0,C.bDN,new B.iZ(new A.dir(v),new A.dis(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c9
u=t.f
u===$&&B.c()
q=r.djJ(d,q.gfZ(0),q.gdY())
r=v==null?C.lg:v
return B.wS(!0,s,B.GD(C.jv,new A.aUv(new B.y2(q,u,s,!1,s),t.gcO3(),t.gcGG(),t.gcD_(),t.gcEf(),r,t.d,s),s,t.gcRW(),t.gcRY(),t.gcS_(),t.gcS1(),s,t.gcS3(),t.gcS5()),"FlutterMap",s,s,w,!0,s,s,s,t.gcRH(),s,s)},
cRZ(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJv(d.gj9())
w=v.a.d
w.pl(new A.aRT(D.ajL,w.gdY()))}v.a.d.gfZ(0)},
cS6(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6J(v.aJv(d.gj9()),!0,D.ajL)
v.a.d.gfZ(0)},
cRX(d){--this.x
this.a.d.gfZ(0)},
cS0(d){this.a.d.gfZ(0)},
cS2(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJv(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6J(w,!0,D.ajL)
t.a.d.gfZ(0)},
cS4(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAR().b!==0)$.u7.js$.b6j(0,d,new A.diI(this))},
blh(d){return 7},
aJv(d){var w,v=this.c
v.toString
w=B.cf(v,C.eL,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JD(d){var w,v,u=this
u.ax=!1
w=u.garG()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pl(new A.aRO(d,w.gdY()))}},
JC(d){var w=this.gaqn(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pl(new A.aRN(d,w.gdY()))}},
cGv(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbQ:D.ajO
u.JD(w)
u.JC(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().ait(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cGx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b5(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kAw(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mr(w.gdY().d,t,!0,D.bbP)}return}s=d.r*57.29577951308232
if(e.r)e.cGr(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.blh(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blZ(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pl(new A.awl(D.ajO,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().yt(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJt(v,n)
k=e.a.d.gdY().yt(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.yt(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btA(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().N2(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pl(new A.awl(D.ajO,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mr(o,n,!0,D.a07)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pl(new A.aRT(D.a07,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aj3(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aj3(w.ait(u))
o=f.aO(0,A.axa(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajR(o)
v=e.a.d
u.dCj(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a07)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cGr(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pl(new A.awl(D.bbQ,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btA(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aj3(w.gdY().d).aO(0,v)
w.Mr(w.gdY().ajR(u),w.gdY().e,!0,D.bbR)}},
cGt(d){var w,v,u,t,s,r,q,p=this
p.axv()
w=p.r?D.i1e:D.i1b
if(p.z){p.z=!1
v=p.a.d
v.pl(new A.aRS(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pl(new A.aRR(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pl(new A.bxj(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.lba(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gnt()))
s=x.dJ
v=p.garG()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2M(B.bHO(1,5,1000),t/1000)},
cO4(d){var w,v=this
if(v.k2.a)return
v.JD(D.ajK)
v.JC(D.ajK)
w=v.a.d
w.gdY().ait(d.b)
w.gfZ(0)
w.pl(new A.aRV(D.ajK,w.gdY()))},
cGH(d){var w
this.JD(D.ajM)
this.JC(D.ajM)
w=this.a.d
w.gdY().ait(d.b)
w.gfZ(0)
w.pl(new A.aRU(D.ajM,w.gdY()))},
cEg(d){var w,v=this
if(v.k2.a)return
v.axv()
v.JD(D.ajN)
v.JC(D.ajN)
w=v.a.d
w.gdY().ait(d.b)
w.gfZ(0)
w.pl(new A.aRP(D.ajN,w.gdY()))},
cD0(d){var w,v,u,t,s,r,q=this
q.axv()
q.JD(D.bbO)
q.JC(D.bbO)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blZ(w.gdY().e,2)
u=q.a.d.gdY().bFY(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gfZ(0)
w=s.j("kU<dx.T>")
r=q.gaqn()
q.id=new B.dw(r,new B.kU(new B.nN(C.d5),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gfZ(0)
w=x.gG.j("kU<dx.T>")
q.k1=new B.dw(r,new B.kU(new B.nN(C.d5),new A.aRh(s.d,u),w),w.j("dw<dx.T>"))
r.A3(0,0)}},
csJ(d){var w,v=this
if(d===C.j0){w=v.a.d
w.pl(new A.bxh(D.a09,w.gdY()))
v.y=!0}else if(d===C.dL){v.y=!1
w=v.a.d
w.pl(new A.aRN(D.a09,w.gdY()))}},
cD2(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mr(w,t.b.bE(0,v.gR(v)),!0,D.a09)},
cFu(d){var w=this,v=w.p1
if(v!=null)v.b5(0)
if(++w.ok===1)w.p1=B.fY(C.lg,w.gd0W())},
cDp(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pl(new A.bxk(D.a08,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aj3(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.axa(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajR(r)
w=p.a.d
w.Mr(q,w.gdY().e,!0,D.a08)},
axv(){var w=this.p1
if(w!=null)w.b5(0)
this.ok=0},
cy8(d){var w
if(d===C.dL){this.y=this.ax=!1
w=this.a.d
w.pl(new A.aRO(D.a08,w.gdY()))}},
bnG(){var w=this,v=w.x2=w.bou(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQV(B.R([C.FJ,new B.ad(0,u),C.FI,new B.ad(0,v),C.FH,new B.ad(u,0),C.FG,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQV(B.R([C.and,-0.03,C.anf,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQV(B.R([C.ane,-3,C.anc,3],t,s),0,s)
s=w.bot()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
biy(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP9(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw7()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yV()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw7()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yV()}for(r=s.gaTy(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw7()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yV()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw7()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yV()}for(r=s.gaTx(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw7()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yV()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw7()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yV()}},
cRI(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kw(new A.diC(u,e,D.r8))
if(w.lY()!=null){if(e instanceof B.Ee){v=w.lY().r
if(v!=null&&v.a!=null){u.p4.lL(0)
u.p4=new B.dn(new B.ca($.cr,x.V),x.h)}J.l1M(w.lY())}if(e instanceof B.VA)new A.diF(D.r8).$3$cancelLeap$leapingIndicator(w.lY(),u.p4.a,u.rx)
return C.h9}B.Kw(new A.diD(u,e))
B.Kw(new A.diE(u,e))
return C.hm},
bot(){return new B.iM(this.cM8(),x.bf)},
cM8(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bot(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.diy()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP9(),new A.div(w,D.r8),A.lFw(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTy(),new A.diw(w,D.r8),D.auq,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTx(),new A.dix(w,D.r8),D.auq,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQV(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qM,dG<0>,eU<0>,qM,dG<0>)")
u=B.fI(new B.bH(d,u),new A.diu(this,e,f),u.j("F.E"),t)
w=B.iT(null,null,x.b,t)
A.lb7(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blZ(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBB(w)},
btA(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6D.prototype={
dW(){this.fe()
this.f9()
this.lI()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glv())
w.dD$=null
w.ai()}}
A.bfu.prototype={}
A.bfK.prototype={}
A.cfD.prototype={}
A.aUv.prototype={
N(){var w=null
return new A.bcT(B.ye(w,w,w,w,!1,x.aH))}}
A.bcT.prototype={
ap(){this.bxA()
this.bvE()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxA()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b5(0).bU(v.gd87(),x.H)}},
bvF(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.klG(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tA(0,t.a.x).bGp(t.gcY5(),new A.iz_()).l3(t.gcSJ())},
bvE(){return this.bvF(null)},
bxA(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cY6(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kx(v,w.a.e)},
cSK(d){if(this.x==null)this.x=d
else this.cGF(d)},
cGF(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Kx(d,w.r)
else{s.Kx(r,w.e)
s.Kx(d,s.a.e)}},
cSN(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cSv(){var w=this,v=w.w
if(v==null)return
w.Kx(v,w.a.f)
w.w=null},
cRN(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kx(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kx(d,e){return this.cY7(d,e)},
cY7(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kx=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aBl(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Kx,v)},
F(){var w,v=this
v.d.bB(0)
w=v.f
w===$&&B.c()
w.b5(0)
w=v.r
if(w!=null)w.a=null
v.ai()},
D(d){var w=this.a
w=w.c
return w}}
A.bD2.prototype={
dDP(){var w=this.a
return w==null?null:w.cSN()},
b5j(){var w=this.a
return w==null?null:w.cSv()},
dDt(){var w=this.a
return w==null?null:w.cRN()},
SF(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aBl.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aBl))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGY.prototype={
D(d){var w=null,v=B.u(d)
return B.hY(!0,new B.cK(C.a69,w,w,B.PP(B.l0(w,new B.D(C.ayZ,B.a6(B.a([D.l3n,B.qg(D.lpf,C.cL,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ea),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bxq.prototype={}
A.aRZ.prototype={
N(){return new A.bZY()}}
A.bZY.prototype={
c6(d){this.cn(d)
this.d=null},
cYF(d){this.a.toString
return B.z5(2,new A.hqf(this,D.ON),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a2_(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cYF(w)}u=o.b9y()
p=Math.pow(2,o.e)
t=o.gaiW()
s=o.gaH0()
return new A.awx(new B.jf(C.e0,q,C.ex,C.v,J.nk(new A.hqg(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b85.prototype={
dtW(d,e,f){return this.bNy(new A.hKB(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5L(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.cl()
o.e=!1
o.f=o.r=o.w=null
u=new A.hKD(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNy(new A.hKC(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agM.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agM&&v.b===e.b&&v.d.G(0,e.d)&&C.HG.G(0,C.HG)&&D.Hj.G(0,D.Hj)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbLk(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HG,null,null,D.Hj,C.vk,C.Gn,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbLk())
v=w.ax=B.cW(v)}return v},
gb3A(){return null}}
A.agN.prototype={
N(){var w=this.$ti
return new A.b84($,null,B.I(x.S,w.j("h<F8<1>>")),null,w.j("b84<1>"))}}
A.b84.prototype={
D(d){var w,v,u,t=this,s=null
t.c6W(d)
w=A.a2_(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2C$
w===$&&B.c()
w=t.be5(v,10,w,D.ON)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b85(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b85<1>"))
w.f=new A.drb(v,v.gaH0(),!0)
return new A.awx(B.ky(s,s,s,w,v.gab(0)),s)},
be5(d,e,f,g){return new B.iM(this.cfr(d,e,f,g),this.$ti.j("iM<F8<1>>"))},
cfr(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$be5(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cmL()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kiL(m,Math.min(90,b5.a+o),l,n)
j=B.v7(s.b5W(new A.u8(k.b,k.d)),s.b5W(new A.u8(k.a,k.c)))
b4.a=null
b4.a=s.a1V(D.eGh).a
b4.b=null
b4.b=s.a1V(D.aeH).a
n=t.length,m=w.$ti.j("F8<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.laF(a3.a)
if(!new A.hKy(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kkm(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hKA(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hKx(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hKz(k,a4).$0()){r=3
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
a9=A.lf6(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F8(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F8(a3,C.b.kR(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F8.prototype={
gb3A(){return null}}
A.b86.prototype={}
A.bfO.prototype={
c6(d){this.cn(d)
this.b2D$=null
this.b2E$.am(0)}}
A.bfP.prototype={}
A.bfQ.prototype={}
A.bfT.prototype={}
A.bry.prototype={
bQ(d,e){this.b2F$=new B.b_(0,0,0+e.a,0+e.b)},
bAa(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2F$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q3(new B.b_(r-e,s-e,w+e,v+e))},
bNy(d){var w,v,u,t={}
t.a=0
w=this.d.b9y()
v=new A.cT5(t,w)
v.$0()
if(d.$1(0)===D.a51)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a51:return!0
case D.a53:break A
case D.a52:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a51:return!0
case D.a53:return!1
case D.a52:break}}}}
A.akT.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPW.prototype={}
A.buq.prototype={
a0X(d){var w,v,u,t,s,r=this
C.b.am(r.dv0$)
w=r.d
v=w.ajR(w.gaH0().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3A()
if(t)continue
t=r.dtW(s,v,d)
if(t)s.gb3A()}if(!t)return!1
return!0}}
A.a2W.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a2_(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2D$
if(w==null){q.a.toString
p=q.$ti
v=J.r_(1,p.j("a2W.0"))
for(p=p.j("F8<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F8(t,D.ON.dFI(t.a,!1),p)}q.b2D$=v
w=v}if(q.a.c===0)q.b2C$=w
else{s=B.cf(d,C.lQ,x.w).w.b
if(s!==q.bFD$){q.bFD$=s
q.b2E$.am(0)}p=q.b2E$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.bvc(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2C$=p}return new B.cs(new A.dE2(),null)},
bvc(d,e,f,g){return new B.iM(this.d6S(d,e,f,g),this.$ti.j("iM<a2W.0>"))},
d6S(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bvc(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lCu(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F8<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F8(l.a,A.lLn(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bDh.prototype={}
A.dWU.prototype={
dgj(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWV(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.ljH(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXO(){return 1}}
A.hJ4.prototype={
cd1(d,e,f,g,h,i){var w,v=this,u=v.cB8()
v.w!==$&&B.cD()
v.w=u
u=v.c
w=v.cBD(u)
v.z!==$&&B.cD()
v.z=w
v.y=u.length-1
v.x=0
v.dCH()
u=v.bXO()
v.r!==$&&B.cD()
v.r=u},
dCH(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cB8(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cBD(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ecd.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bIa.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bIa
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.du_.prototype={
a8(){return"PatternFit."+this.b}}
A.awx.prototype={
D(d){var w,v,u,t=A.a2_(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kC6(C.aa,B.aZg(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.K2.prototype={
N(){return new A.bdc()}}
A.bdc.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqr())},
F(){this.a.c.aC(0,this.gbqr())
this.ai()},
cSS(){if(this.c!=null)this.k(new A.iCf())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gdaF()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gdaF(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kkj(C.aa,v,v,v,v,C.oJ,C.auh,v,u,!1,!1,!1,w.a.c.gdO(0)===1?v:new B.tV(w.a.c.gdO(0),x.R),C.q9,1,v)}else return B.o8(t,new A.iCg(w),v)}}
A.e0T.prototype={
bb2(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.efx.prototype={
b_L(d){return this.d.b9(0,d,new A.efy(this,d))}}
A.e0U.prototype={}
A.akU.prototype={
bNz(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zx(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zx(w,t):w
return new A.uq(e.c,u,t)},
dMd(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLq()
u=d.gLq()
return new B.M(u,v.gdfp(),u.$ti.j("M<F.E>"))}else if(u){u=v.a.b
w=d.dyM(u.a.b,u.b.b)
if(v.b)return w.gLq()
return w.gLq().aM(0,v.gdfr())}else if(v.d!=null){u=v.a.b
w=d.dyL(u.a.a,u.b.a)
if(v.b)return w.gLq()
return w.gLq().aM(0,v.gdft())}else throw B.K(B.he("Wrapped bounds must wrap on at least one axis"))},
dfq(d){var w,v=this,u=v.c
u.toString
u=v.Zx(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uq(d.c,u,v.Zx(d.b,w)))},
dfs(d){var w,v=this.c
v.toString
w=this.Zx(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
dfu(d){var w,v=this.d
v.toString
w=this.Zx(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zx(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.d(w.c)+", "+B.d(w.d)+")"}}
A.uq.prototype={
q(d){return"TileCoordinate("+B.d(this.a)+", "+B.d(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.uq&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga4(d){return(this.a^this.b<<24^C.h.fT(this.c,48))>>>0}}
A.bJe.prototype={
kD(d,e){var w,v,u,t,s
if(!this.a)return e
w=e.c
v=w+this.b
if(v<0)return e
u=C.h.dt(1,v)
t=e.a
while(t<0)t+=u
while(t>=u)t-=u
s=e.b
while(s<0)s+=u
while(s>=u)s-=u
return new A.uq(w,t,s)}}
A.e0V.prototype={
bNu(d,e){var w
A:{w=d.$1(this)
break A}return w},
a3_(d,e){return this.bNu(d,e,x.z)},
dME(d){return this.bNu(d,null,x.z)}}
A.Qo.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qo},
ga4(d){return B.bC(C.fg,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wc.prototype={
gdO(d){var w=this.w.a3_(new A.e1a(this),new A.e1b(this))
w.toString
return w},
sdJ3(d){var w=this,v=w.w
w.w=d
v.a3_(new A.e1f(w,d),new A.e1g(w,d))
if(!w.a)w.bo()},
Mh(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.B(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aJ0)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l2b(t,s)}t=new B.xQ(p.gcRD(),null,p.gcRC(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ci(q)
p.bqh(v,u)}},
cRE(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.biw(0)
w.f.$1(w.e)}},
bqh(d,e){var w=this
w.Q=!0
if(!w.a){w.biw(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
biw(d){var w=this,v=w.at
w.at=new B.B(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a3_(new A.e15(w,v!=null),new A.e16(w))},
b1T(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDO().hi(new A.e19())}catch(v){w=B.am(v)
B.a6V().$1(J.cc(w))}s.y.lL(0)
s.c=!1
u=s.b
if(u!=null)u.NR(0,!1)
u=s.b
if(u!=null)u.sR(0,0)
s.bo()
u=s.b
if(u!=null)u.F()
u=s.ay
if(u!=null){t=s.ch
t===$&&B.c()
u.aC(0,t)}s.kc()},
F(){return this.b1T(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wc&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0W.prototype={
gdhp(){return A.laa(this.b.ghl(0),new A.e1_())},
bZd(d){var w,v,u,t,s,r=this.aRi(d,d).gdHN(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pP(r,r.z7(),w.j("pP<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kD(0,t))
if(s!=null)q.push(new A.ajv(s,t))}return q},
aRi(d,e){return new A.e12(this.b,this.a,e,d,this.c)},
dhq(d,e){var w=this.b.ghl(0)
return B.fI(w,new A.e10(),B.Y(w).j("F.E"),x.m).ej(0,new A.e11(e,d))},
bDj(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dMd(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kD(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dLS(d){var w,v,u
for(w=this.b.ghl(0),v=B.Y(w),w=new B.Cf(J.X(w.a),w.b,v.j("Cf<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdJ3(d)}},
aYI(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kD(0,e)
for(v=B.Y(r),r=new B.pP(r,r.z7(),v.j("pP<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kD(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1T(f.$1(t))},
bt6(d,e){this.aYI(0,d,new A.e0Z(e))},
p8(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bt6(u[v],d)},
dH3(d,e){var w,v,u,t,s,r=B.dY(this.b.ghl(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8L(e.b_L(s.c).bNz(0,s),d,t.y.a)
t.z=s
t.Mh(0)}},
bFh(d,e,f){var w=this.aRi(f.rC(0,e),f)
this.cvR(w,d)
this.bs0(w,d)},
cvR(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjz(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYI(0,w[u],new A.e0X())
break
case 3:for(w=d.bjz(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYI(0,w[u],new A.e0Y())
break
case 1:case 0:return}},
bs0(d,e){var w,v
for(w=d.gc41(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bt6(v.gt(v),e)}}
A.e12.prototype={
bjz(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pP(w,w.z7(),v.j("pP<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aCi(0,r,s))continue
q=u.h(0,t.kD(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc41(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l1(p),n=B.l1(p)
for(p=q.b,w=B.Y(p),p=new B.pP(p,p.z7(),w.j("pP<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aCi(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aX9(n,s,r,t,t-5))q.aXa(n,s,r,t,t+2)}return new B.M(o,new A.e13(n),B.Y(o).j("M<cq.E>"))},
gdHN(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l1(x.m)
for(w=m.b,v=B.Y(w),w=new B.pP(w,w.z7(),v.j("pP<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aCi(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kD(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aX9(l,o,n,q,q-5))m.aXa(l,o,n,q,q+2)}}return l},
aX9(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.uq(u,w,v),s=this.a.h(0,this.e.kD(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aX9(d,w,v,u,h)
return!1},
aXa(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hMn[q]
o=u+p.a
p=t+p.b
n=new A.uq(w,o,p)
m=s.h(0,r.kD(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aXa(d,o,p,w,h)}}}
A.aZ3.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aZ3&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YZ(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFA.prototype={
a8(){return"RetinaMode."+this.b}}
A.cSd.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aZ4.prototype={
N(){var w=null,v=x.m
return new A.bdb(new A.e0W(B.l1(v),B.mh(w,w,w,v,x.K),D.lyS),w,w)}}
A.bdb.prototype={
deY(){return},
gGI(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJg(w.gGI())
w.deY()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hh()
w=q.c
w.toString
w=A.a2_(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a2_(w,D.lJW)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bJe(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b5(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ef(new B.mI(new A.iCe(),new B.kv(w,t),t.j("mI<dW.T,Hn>"))).l3(q.gcSV())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGI()
q.a.toString
r=w.bb2(v.a,t,p)}else r=!0
if(r){w=q.gGI()
q.a.toString
q.f=A.kF8(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGI()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJh(v.a,q.gGI(),B.I(x.S,x.i))
r=!0}if(r)q.boU(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJg(q.gGI())
w=q.f
w===$&&B.c()
v=q.gGI()
q.a.toString
u=w.bb2(w.a,v,null)
if(u){w=q.f
v=q.gGI()
q.a.toString
q.f=A.kF8(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGI()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJh(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mx(u,!q.e.dhq(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajI.kv(C.m,C.m)){w=q.a
w.toString
q.e.dH3(w,q.f)}}if(u){q.a.toString
q.e.p8(D.Ct)
w=q.c
w.toString
w=A.a2_(w,D.yh)
w=w==null?null:w.a
w.toString
q.boU(w)}else{q.a.toString
if(!D.Hg.G(0,D.Hg))q.e.dLS(D.Hg)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b5(0)
w.a.toString
w.e.p8(D.Ct)
v=w.z
if(v!=null)v.b5(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cbp()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a2_(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aVc(C.e.a_(o)))return C.a4
w=q.aow(o)
v=q.f
v===$&&B.c()
u=v.b_L(w)
v=q.r
v===$&&B.c()
t=v.bB7(n,w)
v=q.e
v.bDj(t,u,new A.iCb(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bZd(t)
v=B.T(o).j("a1<1,K2>")
r=B.E(new B.a1(o,new A.iCc(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iCd(w))
return new A.awx(new B.jf(C.e0,p,C.ex,C.v,r,p),p)},
bhC(d,e,f){var w,v,u,t=this,s=new B.ca($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNz(0,d)
v=t.a
v.toString
u=r.b8L(w,v,s)
t.a.toString
return A.lhI(new B.dn(s,x.h),d,null,u,new A.iC5(t,e),t.gcST(),D.Hg,t)},
cSW(d){var w,v,u=this,t=u.aow(d.ga37(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b05(w,w.d,t,d.ga37(0))
s=u.aVc(t)
if(!s)u.boX(v,!0)
u.a.toString
u.e.bFh(D.Ct,3,v)},
boU(d){var w,v=this,u=v.aow(d.e),t=v.r
t===$&&B.c()
w=t.bB7(d,u)
if(!v.aVc(u))v.boX(w,!0)
v.a.toString
v.e.bFh(D.Ct,Math.max(1,2),w)},
boX(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rC(0,1)
v=r.f
v===$&&B.c()
u=v.b_L(d.a)
t=r.e.bDj(w,u,new A.iC6(r,u,!0))
v=w.b
C.b.a3(t,new A.iC7(A.kk_(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Mh(0)},
aow(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSU(d,e,f){B.a6V().$1(J.cc(e))
this.a.toString},
cYV(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdhp())return
w.a.toString
D.Hg.a3_(new A.iC8(w),new A.iC9(w))},
bs1(){var w,v,u,t=this,s=t.c
s.toString
s=A.a2_(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b05(w,w.d,t.aow(v),v)
v=t.e
t.a.toString
v.bs0(v.aRi(u.rC(0,Math.max(1,2)),u),D.Ct)
t.k(new A.iCa())},
aVc(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bge.prototype={
dW(){this.fe()
this.f9()
this.lI()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glv())
w.dD$=null
w.ai()}}
A.bJf.prototype={
F(){},
dFa(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hcP[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kaY?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kUC(),new A.e1h(t),null)},
bZc(d,e){return null}}
A.cwp.prototype={}
A.bQj.prototype={}
A.cLv.prototype={}
A.hE2.prototype={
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
C.a7.fM(r,u,u+q.gE(s),s)
u+=q.gE(s)}p.a=null}}
A.VW.prototype={
I4(d,e){var w=null,v=B.ye(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cNf(d,new B.Fc(v,u.j("Fc<1>")),e)
t.hL(new A.dpQ(v),new A.dpR(v),x.H)
return B.aSA(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpS(this,d),1)},
xo(d,e,f,g){return this.cNg(d,e,f,g)},
cNf(d,e,f){return this.xo(d,e,f,!1)},
cNg(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xo=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dpM(c9)
c3=new A.dpL(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpO(c1,r,d0)
o=null
a9=A.l3H()
n=a9
m=new A.dpK(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.T3()
a6=!new B.B(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.T3()),$async$xo)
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
h=o==null?null:B.T3().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_v[B.e4(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jz[B.z(b0)-1]
b4=C.h.q(B.v(b0))
b5=B.dy(b0)<=9?" 0":" "
b6=C.h.q(B.dy(b0))
b7=B.er(b0)<=9?":0":":"
b8=C.h.q(B.er(b0))
b9=B.x8(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x8(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.T3().c
e=null
if(f!=null){e=f
J.bn(i,"if-none-match",e)}i=i}w=14
return B.e(p.$1$additionalHeaders(i),$async$xo)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eN()
t=18
c8=a0
w=21
return B.e(c3.$1(B.T3()),$async$xo)
case 21:c8.slz(d5)
t=4
w=20
break
case 18:t=17
c5=s.pop()
l=!0
w=22
return B.e(p.$0(),$async$xo)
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
return B.e(c3.$1(k),$async$xo)
case 25:i=d5
u=i
w=1
break
case 24:i=J.aK(k)
if(i===0){i=B.kBS(j.b,c1.a)
throw B.K(i)}c2.$0()
t=27
w=30
return B.e(c3.$1(k),$async$xo)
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
B.UF(new B.af5("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
w=29
break
case 26:w=4
break
case 29:t=2
w=6
break
case 4:t=3
c7=s.pop()
i=B.am(c7)
w=i instanceof B.RB?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.krz()),$async$xo)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Uf?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.krz()),$async$xo)
case 40:u=d5
w=1
break
case 39:if(d2||r.b==null)throw c7
u=r.xo(c9,d0,d1,!0)
w=1
break
w=36
break
case 37:c2.$0()
if(d2||r.b==null)throw c7
u=r.xo(c9,d0,d1,!0)
w=1
break
case 36:case 32:w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$xo,v)},
If(d){return new B.is(this,x.ap)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.VW&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dpT.prototype={
b8L(d,e,f){var w=this,v=w.dFa(e.c,d,e),u=w.bZc(d,e)
return new A.VW(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c8i()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e1i.prototype={}
A.br0.prototype={
gLq(){return D.bQl}}
A.at2.prototype={
rC(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.at2(w.bFm(0,new B.mU(v.a-e,v.b-e,u)).bFm(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dyL(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.br0(this.a)
w=x.D
v=v.b
return new A.at2(A.da9(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dyM(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.br0(this.a)
w=x.D
v=v.b
return new A.at2(A.da9(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aCi(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cLx(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aCi(0,e,!1)},
gLq(){return new B.iM(this.dm0(),x.bz)},
dm0(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLq(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.uq(r,n,q),1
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
A.bJg.prototype={
b05(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aKi(g==null?d.e:g,f)
u=d.yt(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kye(B.v7(w.bb(0,v.Lf(0,C.ab)),w.aO(0,v.Lf(0,C.ab))),this.a,f)},
bB7(d,e){return this.b05(d,null,e,null)}}
A.ajv.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajv&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bJh.prototype={
c_s(d,e){return this.d.b9(0,e,new A.e1j(this,d,e))}}
A.Hn.prototype={
ga37(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VI.prototype={
cmL(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiW(),m=o.e,l=o.N2(new B.ad(n.a,n.d),m)
n=o.gaiW()
w=o.N2(new B.ad(n.c,n.b),m)
v=o.aKh(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kiL(t,q,r,u)}p=o.N2(o.gaiW().geb(),m)
n=o.gaiW()
return A.laE(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.lb8(w.f,w.r):v},
gaH0(){var w=this,v=w.z
return v==null?w.z=w.yt(w.d,w.e).bb(0,w.gab(0).pu(C.ab)):v},
dMH(d){var w=this
if(d.G(0,w.r))return w
return A.dig(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dMJ(d){var w=this
if(d===w.f)return w
return A.dig(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dMI(d){var w=this
if(D.OK===w.a)return w
return A.dig(w.d,D.OK,null,null,w.r,w.f,w.w,w.e)},
bNx(d,e){var w=this,v=w.cfh(d)
return A.dig(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cfh(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u8(d.a,w)},
yt(d,e){var w=e==null?this.e:e
return this.a.Sn(d,w)},
aj3(d){return this.yt(d,null)},
N2(d,e){var w=e==null?this.e:e
return this.a.bJu(d,w)},
ajR(d){return this.N2(d,null)},
aKh(d){var w=this,v=d==null,u=w.yt(D.aLa,v?w.e:d)
return 2*Math.abs(w.yt(D.aeH,v?w.e:d).a-u.a)},
b9y(){return this.aKh(null)},
aKi(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiW(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aKi(t,t)
w=u.gab(0).jg(0,v*2)}t=u.yt(u.d,t)
t=u.x=B.azw(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLN(d,e,f){var w=f?-1:1,v=B.lU(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AC(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h9(v,e)},
bLM(d,e){return this.bLN(d,e,!0)},
bBB(d){return C.e.ah(d,-1/0,1/0)},
bJt(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.yt(w.d,u).aO(0,A.axa(d.bb(0,w.r.pu(C.ab)),w.f*0.017453292519943295)),s=w.aKh(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.N2(new B.ad(r,t.b),v)},
ait(d){return this.bJt(d,null)},
bFY(d,e){var w=this,v=A.axa(d.bb(0,w.r.pu(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aKi(e,w.e))
return w.ajR(w.aj3(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VI&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cxf.prototype={}
A.eaO.prototype={}
A.cxg.prototype={}
A.cVv.prototype={
dvq(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czR(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cVx(r,d),w),new A.cVy(d),v),v.j("ak.E"))
u=A.kkm(q)
t=o.bb(0,p).jg(0,2)
return d.bNx(d.N2(A.axa(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czR(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sn(r,u))}w=x._
l=B.E(new B.a1(l,new A.cVw(d),w),w.j("ak.E"))
q=A.kkm(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRM.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.he("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4M(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().yt(d,e)
v=q.gdY().N2(q.gdY().bLM(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNx(v,q.gdY().bBB(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5B(u,t.b,t.c))
r=A.lb9(q.gdY(),f,g,s,i)
if(r!=null)q.pl(r)
q.gfZ(0)
return!0},
Mr(d,e,f,g){return this.b4M(d,e,f,null,C.ab,g)},
dCo(d,e,f,g,h){return this.b4M(d,e,f,null,g,h)},
bLO(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dMJ(d)
u.gdY()
v=u.a
u.cv(0,new A.a5B(w,v.b,v.c))
u.pl(new A.bxm(f,g,u.gdY()))
return!0},
b6J(d,e,f){return this.bLO(d,e,null,f)},
dCj(d,e,f,g,h,i){return new B.c4r(this.b4M(d,e,!0,null,h,i),this.bLO(f,!0,null,i))},
c25(d){var w,v=this
if(!d.G(0,D.bwQ)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5B(v.gdY().dMH(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dMI(e)
if(o==null)o=A.kBj(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhl(u)
if((w&2)===0)q.JD(D.a0a)
if((w&16)!==0)q.JC(D.a0a)
t=q.blh(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pl(new A.aRS(D.a0a,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pl(new A.aRR(D.a0a,p.gdY()))}p=$.iK.kW$
p===$&&B.c()
w=q.gb1t()
p.ajo(w)
p=$.iK.kW$
p===$&&B.c()
p.aB3(w)
if(!D.r8.G(0,D.r8)){q.biy()
q.bnG()}}r.cv(0,new A.a5B(o,e,r.a.c))},
pl(d){var w,v=d.a
if(v===D.ajJ&&d instanceof A.aRQ){w=this.x
w===$&&B.c()
if(w.y){w.JC(v)
w.JD(v)}}this.gfZ(0)
this.w.L(0,d)},
cC4(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kc()}}
A.a5B.prototype={}
A.aeq.prototype={
i1(d){return this.w!==d.w},
a2L(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.am7)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVQ.prototype={}
A.am7.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGY.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGW.prototype={}
A.bvR.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvR)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lDT(),C.bK,C.d5,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bwr.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8B,C.yV,C.nK,C.fg,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwr
else w=!0
return w}}
A.awm.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.awm)if(D.T5.G(0,D.T5))if(this.e==e.e)if(C.kb.G(0,C.kb))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OK,D.T5,13,0,this.e,null,null,C.kb,null,null,null,null,null,null,null,null,null,D.bS2,null,!1,this.dx,C.kb])}}
A.aP8.prototype={
N(){return new A.bWb(null,null,null)}}
A.bWb.prototype={
ap(){this.cat()
this.d5b()
$.bu.T$.push(new A.fD2(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cau()},
D(d){var w,v=this,u=null
v.NW(d)
v.a.toString
w=B.a([B.Wk(0,B.PP(u,C.kb,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Ct(B.lS(new A.fD1(v,B.Ik(new B.jf(C.e0,u,C.ex,C.v,w,u),C.v,u))),u)},
ddb(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c25(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bu.T$.push(new A.fD_(this,w,v,d))}},
gFs(){this.a.toString
return!1},
d5b(){var w=null,v=this.a.d,u=A.kBj(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRM(new B.mW(w,w,x.f2),new A.a5B(u,v,t),$.a2())
t.fP()
t.hP$.L(0,v.gcC3())
this.e=v}}
A.bfm.prototype={
ap(){this.az()
this.a.toString},
nf(){var w=this.or$
if(w!=null){w.bo()
w.kc()
this.or$=null}this.xa()}}
A.bfn.prototype={
dW(){this.fe()
this.f9()
this.lI()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glv())
w.dD$=null
w.ai()}}
A.bvP.prototype={
bFm(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvP(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.drb.prototype={
b94(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.drc(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tS.N0(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cp4.prototype={
bC(){var w=this.c6t(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cp3.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cWH.prototype={
bC(){var w=D.bPS.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bx2.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFB.prototype={
le(d,e){return this.c0x(0,e)},
c0x(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$le=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aYf(b3.a0J(),B.a([],x.b5),B.aH(x.er),new A.btD(new B.dn(new B.ca($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQn()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQn()
if(j==null)j=x.x.a(j)
j.nq(new A.dNm(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.lfp(f)
throw B.K(a2)}a2=J.l2i(b0)
l=null
if(m){l=b3.gQn()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQn()
a4=A.l2m(g,f,j==null?d.a(j):j)}else a4=A.lgV(g,f)
a3=b3.gaCl()
a4.ao5()
a4.c=a3
a4.ao5()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.ao5()
a4.f=a3
a4.ao5()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("Fc<1>")
a6=new B.Fc(a3,a5)
a7=new B.Fc(a3,a5)
a2.a.ae3(a6.gqk(a6),new B.Fc(a3,a5).gBX(),a7.geQ(a7),!0)
w=9
return B.e(e.le(0,a4),$async$le)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.RB?10:12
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
A.a6u(a2,a3)
if(a1.b(A.a6u(a2,a3)))a2=A.a6u(a2,a3)
else{A.a6u(a2,a3)
A.a6u(a2,a3)
A.a6u(a2,a3)
a5=new B.ca($.cr,a0)
A.a6u(a2,a3)
a5.a=8
a5.c=A.a6u(a2,a3)
a2=a5}w=16
return B.e(a2,$async$le)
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
A.a6t(a2)
if(a1.b(A.a6t(a2)))a2=A.a6t(a2)
else{A.a6t(a2)
A.a6t(a2)
A.a6t(a2)
a3=new B.ca($.cr,a0)
A.a6t(a2)
a3.a=8
a3.c=A.a6t(a2)
a2=a3}w=22
return B.e(a2,$async$le)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dNn(),null,null,null).b5(0).hi(new A.dNo())
case 18:w=23
return B.e(B.Ah(A.kJ1(q),null,i),$async$le)
case 23:a2=new B.ca($.cr,k)
a2.a=8
w=24
return B.e(a2,$async$le)
case 24:++q
w=3
break
case 4:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$le,v)},
bB(d){return this.a.bB(0)}}
A.bI1.prototype={
a0J(){this.aLk()
var w=this.x
return new B.PB(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjX.prototype={
gQn(){return this.CW}}
A.bNS.prototype={}
A.u8.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.za(w,null).m(this.a)+", longitude:"+B.za(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u8&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(uq)","bG(kiD)","bG(Qo)","~(aBl)","C(ajB)","Q(wc)","~(zW)","wc(uq)","~(X9)","akT(C)","~(H4)","~(y_)","~(ai9)","~(aia)","~(a3n)","~(at,el)","~(JX)","xV(kO,r0)","~([@])","~(@)","~(Ew)","Q(r0)","akU()","~(H2)","~(wV,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qM(Qo)","C(kiD)","C(Qo)","~(Wh)","~(N9)","dq(r)","~(Hn)","~(wc,at,el?)","Hn(r1)","~(H3)","K2(ajv)","r(K2,K2)","~(uq)","r(wc,wc)","~(Hn,mz<Hn>)","ad(u8)","aer(A,bY)","aeq(A,awm,VI)","amQ<0^>(eU<0^>,eU<0^>)<de>","aFg(eU<ad>,eU<ad>)","C(C,VI)","Q(a_4)","Q(at,el)","uq(wc)"])
A.jsH.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jW_.prototype={
$1(d){return d.a},
$S:z+6}
A.jW0.prototype={
$1(d){return d.a},
$S:z+6}
A.jW1.prototype={
$1(d){return d.b},
$S:z+6}
A.jW2.prototype={
$1(d){return d.b},
$S:z+6}
A.iVx.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iVy.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iVA.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iVB.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iVw.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a1,w,w,!0,w,w,new A.iVu(d),w,w),B.aY(C.fP,w,new A.iVv(d),w)],x.p),w,w,w,D.ls1)},
$S:6}
A.iVu.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iVv.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iVz.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.v(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iVH.prototype={
$1(d){var w=this.a
return w.k(new A.iVG(w,d))},
$S:5}
A.iVG.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iVI.prototype={
$1(d){return this.a.k(new A.iVF())},
$S:3}
A.iVF.prototype={
$0(){},
$S:0}
A.iVJ.prototype={
$1(d){var w=this.a
return w.k(new A.iVE(w,d))},
$S:5584}
A.iVE.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iVK.prototype={
$0(){var w=this.a
return w.k(new A.iVD(w,this.b))},
$S:0}
A.iVD.prototype={
$0(){return C.b.cd(this.a.ay,this.b)},
$S:0}
A.iVL.prototype={
$0(){var w=this.a
return w.k(new A.iVC(w))},
$S:0}
A.iVC.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bbm(u,t,v))},
$S:0}
A.i2n.prototype={
$0(){var w=this.a
return w.k(new A.i2m(w))},
$S:0}
A.i2m.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i2q.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5585}
A.iVN.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iVO.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iVU.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iVV.prototype={
$1(d){var w=this.a
return w.k(new A.iVT(w,d))},
$S:678}
A.iVT.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iVW.prototype={
$1(d){var w,v,u=new B.B(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iVS())},
$S:136}
A.iVS.prototype={
$0(){},
$S:0}
A.iVX.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iVP.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iVQ.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iVR.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iVM.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iW_.prototype={
$1(d){var w=this.a
return w.k(new A.iVZ(w,d))},
$S:5}
A.iVZ.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iW0.prototype={
$0(){var w=this.a
return w.k(new A.iVY(w))},
$S:0}
A.iVY.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.B(Date.now(),0,!1)},
$S:0}
A.cXy.prototype={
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
A.cXz.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pv(d,e)},
$S:70}
A.dYu.prototype={
$0(){return this.a.d8q(this.b)},
$S:0}
A.dYt.prototype={
$1(d){return d.ga19()},
$S(){return this.a.$ti.j("Q(CH<1>)")}}
A.dE3.prototype={
$1(d){var w,v,u=this,t=u.a.a1V(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:886}
A.diJ.prototype={
$0(){},
$S:0}
A.dij.prototype={
$0(){return B.Xa(this.a,-1,null)},
$S:519}
A.dik.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiF()
d.T=u
d.aL=w.gcFt()
d.aP=v.gF_()
d.bj=v.gb5i()
d.bn=u},
$S:517}
A.dil.prototype={
$0(){return B.aef(this.a,null,null)},
$S:544}
A.dim.prototype={
$1(d){d.p2=this.a.d.gCz()},
$S:545}
A.din.prototype={
$0(){return B.ebR(this.a,null)},
$S:504}
A.dio.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dii()},
$S:502}
A.dii.prototype={
$1(d){},
$S:74}
A.dip.prototype={
$0(){return B.aQ3(this.a,null)},
$S:548}
A.diq.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dih()},
$S:551}
A.dih.prototype={
$1(d){},
$S:74}
A.dir.prototype={
$0(){return B.kE7(this.a,null)},
$S:1399}
A.dis.prototype={
$1(d){var w=this.a
d.ax=w.gcGu()
d.ay=w.gcGw()
d.ch=w.gcGs()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1400}
A.diI.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAR()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFY(d.gj9(),v)
t.JD(D.a0b)
t.JC(D.a0b)
t.a.d.Mr(u,v,!0,D.a0b)},
$S:554}
A.diF.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hr(0)
return}w=new A.diH(d,this.a,f)
d.fP()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.diG(d,w,f),x.P)},
$S:5586}
A.diH.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hr(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.diG.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.diC.prototype={
$0(){var w,v=this.a.gP9(),u=this.b.a
A:{C.anh.G(0,u)
C.ana.G(0,u)
C.ang.G(0,u)
C.anb.G(0,u)
w=C.FJ.G(0,u)
if(w){w=C.FJ
break A}w=C.FH.G(0,u)
if(w){w=C.FH
break A}w=C.FI.G(0,u)
if(w){w=C.FI
break A}w=C.FG.G(0,u)
if(w){w=C.FG
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:831}
A.diD.prototype={
$0(){var w=this.a.gaTy().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:831}
A.diE.prototype={
$0(){var w=this.a.gaTx().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:831}
A.diy.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kkJ(new B.bH(d,w),1,w.j("F.E")).I(0,A.kHg(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.diA(f,g),g.j("eU<0>"))
w=new A.diz(e,v)
v.b0(0,w)
return new A.diB(v,w)},
$S:5588}
A.diA.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kHg(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qM,dG<0>,eU<0>,qM,dG<0>))")}}
A.diz.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.diB.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.div.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzN(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjW()).bg(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bg(0,5)
m=l.a.d
k=m.gdY()
v=m.gdY()
u=m.gdY()
t=v.d
s=v.e
r=v.yt(t,s).bb(0,v.r.pu(C.ab))
q=v.a
p=q.Sn(u.d,s)
o=q.Sn(t,s)
v=(v.f!==0?v.bLN(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pu(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sn(k.d,u)
p=o.bb(0,n)
m.Mr(v.bJu(k.f!==0?k.bLM(o,p):p,u),l.a.d.gdY().e,!0,D.a0c)},
$S:294}
A.diw.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mr(w.gdY().d,w.gdY().e+v,!0,D.a0c)},
$S:1534}
A.dix.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6J(w.gdY().f+v,!0,D.a0c)},
$S:1534}
A.diu.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.lf,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8B,C.yV,1,t,s)
w.fP()
q=w.jd$
q.b=!0
q.a.push(new A.dit(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c6e([new B.dw(w,new B.kU(new B.nN(C.nK),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qM,dG<0>,eU<0>,qM,dG<0>)(0)")}}
A.dit.prototype={
$1(d){if(d.gvB())this.a.e0(0)
if(d===C.dL)this.a.a2c(0)},
$S:69}
A.iz_.prototype={
$1(d){return d instanceof B.NF},
$S:68}
A.hqf.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5W(w)},
$S:886}
A.hqg.prototype={
$0(){return new B.iM(this.bPM(),x.Q)},
bPM(){var w=this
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
a1=D.tS.N0(0,a0.a,a0.b,o)
a2=new A.hqh(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5590}
A.hqh.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q3(B.v7(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5591}
A.hKB.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b94(o.b.b,d).a
v=o.c.b
if(!n.bAa(w,v))return D.a53
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kOs(s,t,q.a,q.b,p.a,p.b)<=m)return D.a51}return D.a52},
$S:z+11}
A.hKD.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2F$
if(w==null)w=C.cO
$.bU()
r.c.of(w,B.cl())}w=r.c
v=p.b
u=p.w
u.toString
w.kI(v,u)
u=$.bU().r
v=x.v
p.b=new B.fo(u,C.bZ,q,q,B.a([],v))
p.w=null
if(p.e){t=p.c
s=p.r
s.toString
w.kI(t,s)
p.c=new B.fo(u,C.bZ,q,q,B.a([],v))
p.r=null
w.a.restore()}}r.c.kI(p.a,p.d)
p.a=new B.fo($.bU().r,C.bZ,q,q,B.a([],x.v))
p.d=B.cl()},
$S:0}
A.hKC.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b94(n.c.b,d).a
v=B.eN()
l=n.d
v.slz(l.b)
if(!m.bAa(w,v.c2()))return D.a53
u=l.gbLk()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.Hj.G(0,D.Hj)
$.bU()
q=B.cl()
q.c=v.c2()
q.d=C.vk
q.e=C.Gn
q.b=C.db
q.a=C.jl
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dWU(w,!1,l,m,D.bkp,s)
o.cd1(m,!1,w,D.bkp,l,s)
o.dgj(p)}return D.a52},
$S:z+11}
A.hKy.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hKz.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hKx.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hKA.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cT5.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bw("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dE2.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5592}
A.dWV.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bk8(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iCf.prototype={
$0(){},
$S:0}
A.iCg.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kkj(C.aa,w,w,w,w,C.oJ,C.auh,w,u,!1,!1,!1,v.a.c.b,C.q9,1,w)},
$S:5593}
A.efy.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bYH(t)
r.toString
u=u.b
w=C.e.f8(s.Sn(new A.u8(0,-180),t).a/u)
v=C.e.f3(s.Sn(new A.u8(0,180),t).a/u)
return new A.akU(A.kye(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e18.prototype={
$1(d){return null},
$S:z+3}
A.e17.prototype={
$1(d){return B.fh(null,C.fg,null,1,null,this.a)},
$S:z+30}
A.e1b.prototype={
$1(d){return this.a.c?d.gdO(d):0},
$S:z+31}
A.e1a.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e1g.prototype={
$1(d){this.b.dME(new A.e1c(this.a))},
$S:z+3}
A.e1c.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.fg,null,1,v,w.d)},
$S:z+4}
A.e1f.prototype={
$1(d){var w=this.a
this.b.a3_(new A.e1d(w),new A.e1e(w))},
$S:z+4}
A.e1e.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e1d.prototype={
$1(d){this.a.b.e=C.fg},
$S:z+4}
A.e16.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e15.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A3(0,0).bU(new A.e14(w),x.P)},
$S:z+4}
A.e14.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e19.prototype={
$1(d){B.a6V().$1(J.cc(d))
return!1},
$S:752}
A.e1_.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e10.prototype={
$1(d){return d.e},
$S:z+53}
A.e11.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0Z.prototype={
$1(d){return d.Q&&this.a!==D.Ct},
$S:z+7}
A.e0X.prototype={
$1(d){return!0},
$S:z+7}
A.e0Y.prototype={
$1(d){return!0},
$S:z+7}
A.e13.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iCe.prototype={
$1(d){return new A.Hn(d)},
$S:z+38}
A.iCb.prototype={
$1(d){return this.a.bhC(d,!1,this.b)},
$S:z+9}
A.iCc.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_s(w.e,u.c)
w=w.gaH0()
t.a.toString
return new A.K2(v,null,s,w,u,new A.aZ3(v,u))},
$S:z+40}
A.iCd.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iC5.prototype={
$1(d){if(this.b)this.a.cYV(d)},
$S:z+42}
A.iC6.prototype={
$1(d){return this.a.bhC(d,this.c,this.b)},
$S:z+9}
A.iC7.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kk_(d.e).bb(0,w).gzN(),A.kk_(e.e).bb(0,w).gzN())},
$S:z+43}
A.iC9.prototype={
$1(d){this.a.bs1()},
$S:z+3}
A.iC8.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b5(0)
w.z=B.fY(new B.dq(15e4),w.gcYW())},
$S:z+4}
A.iCa.prototype={
$0(){},
$S:0}
A.e1h.prototype={
$1(d){var w,v=d.ox(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cN("Missing value for placeholder: {"+B.d(d.ox(1))+"}",null))},
$S:81}
A.jlJ.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aK(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ci(s)
r.d.pv(w,v)
J.kg1(r.e.c2())
return}},
$S:822}
A.jlK.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpQ.prototype={
$1(d){this.a.bB(0)
return null},
$S:1335}
A.dpR.prototype={
$1(d){this.a.bB(0)
return null},
$S:107}
A.dpS.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A8("URL",v.a,!0,C.kL,w,w,w,C.iw,!1,!0,!0,C.vN,w,u),B.A8("Fallback URL",v.b,!0,C.kL,w,w,w,C.iw,!1,!0,!0,C.vN,w,u),B.A8("Current provider",this.b,!0,C.kL,w,w,w,C.iw,!1,!0,!0,C.vN,w,x.fK)],x.bw)},
$S:159}
A.dpM.prototype={
$0(){return B.qF(new A.dpN(this.a))},
$S:0}
A.dpN.prototype={
$0(){var w=$.v2.EJ$
w===$&&B.c()
return w.aDP(this.a)},
$S:0}
A.dpL.prototype={
$1(d){return B.avj(d).bU(this.a,x.E)},
$S:5594}
A.dpO.prototype={
bOb(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kgf("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.le(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.ly6(s,new A.dpP(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3I(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bOb(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5595}
A.dpP.prototype={
$2(d,e){this.a.a.L(0,new A.IR(d,e))
return null},
$S:5596}
A.dpK.prototype={
$2$bytes$headers(d,e){return},
$S:5597}
A.cLx.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5598}
A.e1j.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:128}
A.e1k.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRV||w instanceof A.aRU||w instanceof A.aRP))e.a.pi(0,d)},
$S:z+44}
A.cVx.prototype={
$1(d){return this.b.yt(d,this.a.a)},
$S:z+45}
A.cVy.prototype={
$1(d){return A.axa(d,-(this.a.f*0.017453292519943295))},
$S:325}
A.cVw.prototype={
$1(d){return A.axa(d,-(this.a.f*0.017453292519943295))},
$S:325}
A.fD2.prototype={
$1(d){this.a.a.toString
return null},
$S:16}
A.fD1.prototype={
$2(d,e){var w,v=this.a
v.ddb(e)
w=v.e
w===$&&B.c()
return new A.aer(new A.fD0(v,this.b),w,null)},
$S:z+46}
A.fD0.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aeq(new A.cVQ(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fD_.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pl(new A.bxl(D.i1d,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cf(v,C.eL,x.w).w.a.G(0,C.bC))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dvq(w.gdY())
w.dCo(t.d,t.e,!1,C.ab,D.ajJ)}}},
$S:16}
A.drc.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.ON.b9x(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tS.N0(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.Ca(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:128}
A.dNm.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dNn.prototype={
$1(d){},
$S:822}
A.dNo.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6D.prototype
w.c8V=w.F
w=A.bry.prototype
w.c5L=w.bQ
w=A.a2W.prototype
w.c6W=w.D
w=A.bge.prototype
w.cbp=w.F
w=A.bJf.prototype
w.c8i=w.F
w=A.bfm.prototype
w.cat=w.ap
w=A.bfn.prototype
w.cau=w.F
w=A.bx2.prototype
w.c6t=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.beH.prototype,"gdfh","Zw",1)
v(o,"gdfg","aeR",1)
w(o,"gcXs","abV",1)
v(o=A.beI.prototype,"gdfi","aeT",1)
u(o,"gcS7","cS8",22)
w(o,"gcxw","a7V",1)
w(o=A.aYf.prototype,"gd8x","d8y",0)
w(o,"gd8z","d8A",0)
w(o,"gd8B","d8C",0)
u(o,"gd8r","d8s",29)
t(o,"gd8v","d8w",17)
w(o,"gd8t","d8u",0)
s(A,"lFv",2,null,["$1$2","$2"],["kHp",function(d,e){return A.kHp(d,e,x.C)}],48,0)
r(A,"lFw","llA",49)
u(A.amk.prototype,"gbp4","cO5",8)
w(o=A.aRW.prototype,"gbJJ","dDu",0)
u(o,"gb1t","dqf",23)
u(o,"gcRY","cRZ",25)
u(o,"gcS5","cS6",12)
u(o,"gcRW","cRX",33)
u(o,"gcS_","cS0",34)
u(o,"gcS1","cS2",39)
u(o,"gcS3","cS4",13)
u(o,"gcGu","cGv",14)
u(o,"gcGw","cGx",15)
u(o,"gcGs","cGt",16)
u(o,"gcO3","cO4",5)
u(o,"gcGG","cGH",5)
u(o,"gcEf","cEg",5)
u(o,"gcD_","cD0",5)
u(o,"gcsI","csJ",8)
w(o,"gcD1","cD2",0)
u(o,"gcFt","cFu",18)
w(o,"gcDo","cDp",0)
w(o,"gd0W","axv",0)
u(o,"gcy7","cy8",8)
t(o,"gcRH","cRI",19)
q(o=A.bcT.prototype,"gd87",0,0,function(){return[null]},["$1","$0"],["bvF","bvE"],20,0,0)
u(o,"gcY5","cY6",21)
u(o,"gcSJ","cSK",10)
w(o=A.bD2.prototype,"gF_","dDP",0)
w(o,"gb5i","b5j",0)
w(o,"gCz","dDt",0)
u(o,"gaiF","SF",10)
w(A.bdc.prototype,"gbqr","cSS",0)
u(o=A.akU.prototype,"gdfp","dfq",2)
u(o,"gdfr","dfs",2)
u(o,"gdft","dfu",2)
t(o=A.wc.prototype,"gcRD","cRE",26)
t(o,"gcRC","bqh",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1T","F"],28,0,0)
u(o=A.bdb.prototype,"gcSV","cSW",36)
q(o,"gcST",0,3,null,["$3"],["cSU"],37,0,0)
w(o,"gcYW","bs1",0)
w(o=A.aRM.prototype,"gcC3","cC4",0)
w(o,"gix","F",0)
r(A,"lDT","kAw",50)
p(A,"mdu","a6t",51)
r(A,"mdv","a6u",52)
p(A,"mdt","kJ1",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajB,A.bbm,A.btD,A.aNx,A.aCC,A.aYf,A.bXX,A.cG1,A.dE1,A.iHQ,A.aRg,A.r1,A.amk,A.bD2,A.aBl,A.bxq,A.b86,A.bfT,A.bry,A.aPW,A.buq,A.a2W,A.hJ4,A.ecd,A.bIa,A.e0T,A.e0U,A.bJe,A.e0V,A.e0W,A.e12,A.bJf,A.bQj,A.cLv,A.e1i,A.bJg,A.ajv,A.bJh,A.Hn,A.VI,A.cxf,A.cxg,A.a5B,A.cVQ,A.cGW,A.bvR,A.bwr,A.awm,A.bvP,A.drb,A.bx2,A.cp3,A.cWH,A.u8])
u(B.mN,[A.jsH,A.jW_,A.jW0,A.jW1,A.jW2,A.iVx,A.iVw,A.iVH,A.iVI,A.iVJ,A.i2q,A.iVV,A.iVW,A.iVM,A.iW_,A.cXy,A.dYt,A.dE3,A.dik,A.dim,A.dio,A.dii,A.diq,A.dih,A.dis,A.diI,A.diF,A.diG,A.diy,A.div,A.diw,A.dix,A.diu,A.dit,A.iz_,A.hqf,A.hqh,A.hKB,A.hKC,A.dE2,A.e18,A.e17,A.e1b,A.e1a,A.e1g,A.e1c,A.e1f,A.e1e,A.e1d,A.e16,A.e15,A.e14,A.e19,A.e1_,A.e10,A.e11,A.e0Z,A.e0X,A.e0Y,A.e13,A.iCe,A.iCb,A.iCc,A.iC5,A.iC6,A.iC9,A.iC8,A.e1h,A.jlJ,A.dpQ,A.dpR,A.dpL,A.dpO,A.dpK,A.cLx,A.cVx,A.cVy,A.cVw,A.fD2,A.fD0,A.fD_,A.dNn,A.dNo])
u(B.tY,[A.a4P,A.a4Q])
u(B.uI,[A.beH,A.beI])
u(B.p1,[A.iVy,A.iVA,A.iVB,A.iVu,A.iVv,A.iVz,A.iVG,A.iVF,A.iVE,A.iVK,A.iVD,A.iVL,A.iVC,A.i2n,A.i2m,A.iVN,A.iVO,A.iVU,A.iVT,A.iVS,A.iVX,A.iVP,A.iVQ,A.iVR,A.iVZ,A.iW0,A.iVY,A.dYu,A.diJ,A.dij,A.dil,A.din,A.dip,A.dir,A.diH,A.diC,A.diD,A.diE,A.diz,A.diB,A.hqg,A.hKD,A.hKy,A.hKz,A.hKx,A.hKA,A.cT5,A.dWV,A.iCf,A.efy,A.iCa,A.jlK,A.dpS,A.dpM,A.dpN,A.e1j,A.drc,A.dNm])
u(B.U,[A.azV,A.aer,A.aUv,A.aRZ,A.bDh,A.K2,A.aZ4,A.aP8])
u(B.ac,[A.c7L,A.b6D,A.bcT,A.bZY,A.bfO,A.bdc,A.bge,A.bfm])
u(B.a_K,[A.c7Q,A.bfP])
u(B.qR,[A.cXz,A.diA,A.iCg,A.iCd,A.iC7,A.dpP,A.e1k,A.fD1])
t(A.IR,A.bXX)
t(A.cG2,A.cG1)
t(A.cRF,A.cG2)
t(A.dXo,A.dE1)
t(A.aRh,B.dG)
u(B.am2,[A.uc,A.akT,A.du_,A.bFA,A.cSd,A.am7,A.cGY])
u(A.r1,[A.bxo,A.aRV,A.aRU,A.aRP,A.awl,A.aRR,A.bxj,A.bxk,A.aRO,A.bxh,A.aRN,A.aRT,A.aRS])
u(A.bxo,[A.aRQ,A.bxi,A.bxg,A.bxn,A.bxm,A.bxl])
u(B.a9e,[A.bfK,A.cfD,A.bfu])
t(A.amQ,A.bfK)
t(A.aFg,A.cfD)
t(A.b5q,A.bfu)
t(A.aRW,A.b6D)
u(B.av,[A.bGY,A.awx])
t(A.bfQ,A.bfP)
t(A.b85,A.bfQ)
t(A.agM,A.b86)
t(A.agN,A.bDh)
t(A.b84,A.bfO)
t(A.F8,A.bfT)
t(A.dWU,A.hJ4)
t(A.efx,A.e0T)
t(A.akU,A.e0U)
t(A.uq,B.mU)
t(A.Qo,A.e0V)
t(A.wc,B.ru)
t(A.aZ3,B.Cd)
t(A.bdb,A.bge)
t(A.cwp,A.bQj)
t(A.hE2,B.ar0)
t(A.VW,B.uV)
t(A.dpT,A.bJf)
u(A.e1i,[A.br0,A.at2])
t(A.eaO,A.cxf)
t(A.cVv,A.cxg)
t(A.aRM,B.f0)
t(A.aeq,B.wW)
t(A.bfn,A.bfm)
t(A.bWb,A.bfn)
t(A.cp4,A.bx2)
t(A.bFB,B.aqL)
t(A.bI1,B.aKw)
t(A.bNS,A.bI1)
t(A.bjX,A.bNS)
w(A.bXX,B.dL)
v(A.b6D,B.m7)
w(A.bfu,A.amk)
w(A.bfK,A.amk)
w(A.cfD,A.amk)
w(A.b86,A.aPW)
v(A.bfO,A.a2W)
w(A.bfP,A.buq)
w(A.bfQ,A.bry)
w(A.bfT,A.aPW)
v(A.bge,B.m7)
w(A.bQj,A.cLv)
v(A.bfm,B.Lq)
v(A.bfn,B.m7)
w(A.bNS,B.Zx)})()
B.pr(b.typeUniverse,JSON.parse('{"azV":{"U":[],"q":[],"w":[]},"a4P":{"U":[],"q":[],"w":[]},"beH":{"ac":["a4P"]},"c7L":{"ac":["azV"]},"c7Q":{"cI":[]},"a4Q":{"U":[],"q":[],"w":[]},"beI":{"ac":["a4Q"]},"aNx":{"dN5":["0&"]},"aCC":{"dN5":["1"]},"aRh":{"dG":["u8"],"dx":["u8"],"dx.T":"u8","dG.T":"u8"},"bxo":{"r1":[]},"aRV":{"r1":[]},"aRU":{"r1":[]},"aRP":{"r1":[]},"aRQ":{"r1":[]},"awl":{"r1":[]},"aRR":{"r1":[]},"bxi":{"r1":[]},"bxj":{"r1":[]},"bxk":{"r1":[]},"aRO":{"r1":[]},"bxg":{"r1":[]},"bxn":{"r1":[]},"bxh":{"r1":[]},"aRN":{"r1":[]},"bxm":{"r1":[]},"aRT":{"r1":[]},"aRS":{"r1":[]},"bxl":{"r1":[]},"amQ":{"eU":["1"],"cI":[]},"aFg":{"eU":["ad"],"cI":[]},"aer":{"U":[],"q":[],"w":[]},"b5q":{"eU":["1"],"cI":[]},"aRW":{"ac":["aer"]},"aUv":{"U":[],"q":[],"w":[]},"bcT":{"ac":["aUv"]},"bGY":{"av":[],"q":[],"w":[]},"aRZ":{"U":[],"q":[],"w":[]},"bZY":{"ac":["aRZ"]},"agN":{"U":[],"q":[],"w":[]},"b85":{"buq":["1","F8<1>"],"cI":[]},"b84":{"a2W":["F8<1>","agM<1>","agN<1>"],"ac":["agN<1>"],"a2W.0":"F8<1>"},"bDh":{"U":[],"q":[],"w":[]},"awx":{"av":[],"q":[],"w":[]},"K2":{"U":[],"q":[],"w":[]},"bdc":{"ac":["K2"]},"uq":{"mU":["r"],"mU.T":"r"},"wc":{"cI":[]},"aZ3":{"Cd":[],"pg":[]},"aZ4":{"U":[],"q":[],"w":[]},"bdb":{"ac":["aZ4"]},"VW":{"uV":["VW"],"uV.T":"VW"},"aRM":{"f0":["a5B"],"cI":[]},"aeq":{"wW":["am7"],"ez":[],"eh":[],"q":[],"w":[],"wW.T":"am7"},"aP8":{"U":[],"q":[],"w":[]},"bWb":{"ac":["aP8"]},"bFB":{"a93":[]},"bjX":{"Zx":[]}}'))
B.kms(b.typeUniverse,JSON.parse('{"amk":1,"bfu":1,"bfK":1,"b86":1,"bfO":1,"bfP":1,"bfQ":1,"bfT":1,"aPW":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zx"),R:w("tV<C>"),F:w("aZ<Lx>"),e:w("cR<f?>"),E:w("tX"),r:w("aT<f>"),Y:w("cF"),d:w("btD<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iZ<E4>"),Z:w("iZ<Ei>"),c:w("iZ<JI>"),f:w("iZ<yf>"),b2:w("iZ<CR>"),aI:w("a0Q<kG>"),B:w("uS<~()>"),fA:w("IR"),bw:w("P<tl>"),I:w("P<aT<f>>"),O:w("P<bL>"),k:w("P<u8>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bxq>"),g:w("P<ad>"),ds:w("P<axw>"),v:w("P<mR>"),h6:w("P<agM<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dN5<h<r>>>"),s:w("P<f>"),gM:w("P<uq>"),l:w("P<wc>"),eP:w("P<ajv>"),o:w("P<ajB>"),p:w("P<q>"),cM:w("P<bbm>"),u:w("P<C>"),A:w("P<~(zW)>"),gG:w("aRh"),j:w("h<@>"),J:w("h<r>"),gY:w("aeq"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cg"),fK:w("VW"),P:w("bG"),U:w("W0"),X:w("e7<~(zW)>"),n:w("ad"),b:w("bM"),D:w("mU<r>"),ej:w("a2M"),d9:w("agN<at>"),cv:w("agM<at>"),cB:w("+bytes,response(h5,zo)"),fW:w("b2"),er:w("CH<h<r>>"),fM:w("aYf<h<r>>"),da:w("zo"),N:w("f"),ap:w("is<VW>"),aH:w("X9"),m:w("uq"),K:w("wc"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zw"),d_:w("f0<Q>"),dT:w("akU"),f2:w("mW<r1>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a5c"),gk:w("ca<h<@>>"),fg:w("ca<h5>"),ek:w("ca<Q>"),V:w("ca<~>"),q:w("yv"),f5:w("bcK<h5>"),Q:w("iM<Ex>"),bz:w("iM<uq>"),bf:w("iM<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auq=new B.Ap(A.lFv(),B.aB("Ap<de>"))
D.bPS=new A.cp3()
D.lR6=new A.cGY(1,"offset")
D.lQM=new A.cGW()
D.bQl=new B.uN(B.aB("uN<uq>"))
D.tS=new A.iHQ()
D.lRV=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.ON=new A.dXo()
D.lRU=new B.p(-180,180)
D.OK=new A.cRF()
D.Hg=new A.Qo()
D.bQv=new A.cWH()
D.r8=new A.bwr()
D.Hj=new A.bIa()
D.bS2=new A.eaO()
D.cBY=new B.bo(28,28,28,28)
D.Ct=new A.cSd(0,"none")
D.e1L=new B.ah(58492,"MaterialIcons",null,!1)
D.e4E=new B.ah(984557,"MaterialIcons",null,!1)
D.ect=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efO=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efP=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ehg=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ejd=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elK=new A.bvR(9)
D.aLa=new A.u8(0,0)
D.aeH=new A.u8(0,180)
D.eGh=new A.u8(0,-180)
D.T5=new A.u8(50.5,30.51)
D.ltT=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOg=new B.cR(null,null,D.ltT,x.e)
D.kTf=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOz=new B.cR("leve",null,D.kTf,x.e)
D.lr5=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bO8=new B.cR("moderada",null,D.lr5,x.e)
D.l3a=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOT=new B.cR("vigorosa",null,D.l3a,x.e)
D.haG=w([D.bOg,D.bOz,D.bO8,D.bOT],B.aB("P<cR<f?>>"))
D.hcP=w(["a","b","c"],x.s)
D.hmw=w([],x.o)
D.b27=w([],x.L)
D.jfc=new B.p(0,1)
D.jfN=new B.p(1,0)
D.hMn=w([C.xO,D.jfc,D.jfN,C.bpE],B.aB("P<+(r,r)>"))
D.hYZ=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajJ=new A.uc(0,"mapController")
D.ajK=new A.uc(1,"tap")
D.a07=new A.uc(10,"onMultiFinger")
D.i1b=new A.uc(11,"multiFingerEnd")
D.a08=new A.uc(12,"flingAnimationController")
D.a09=new A.uc(13,"doubleTapZoomAnimationController")
D.a0a=new A.uc(14,"interactiveFlagsChanged")
D.i1c=new A.uc(16,"custom")
D.a0b=new A.uc(17,"scrollWheel")
D.i1d=new A.uc(18,"nonRotatedSizeChange")
D.ajL=new A.uc(19,"cursorKeyboardRotation")
D.ajM=new A.uc(2,"secondaryTap")
D.a0c=new A.uc(20,"keyboard")
D.ajN=new A.uc(3,"longPress")
D.bbO=new A.uc(4,"doubleTap")
D.bbP=new A.uc(5,"doubleTapHold")
D.bbQ=new A.uc(6,"dragStart")
D.bbR=new A.uc(7,"onDrag")
D.i1e=new A.uc(8,"dragEnd")
D.ajO=new A.uc(9,"multiFingerGestureStart")
D.bkp=new A.du_(0,"none")
D.jaJ=new B.mU(1,1,x.D)
D.kaX=new A.bFA(0,"disabled")
D.kaY=new A.bFA(1,"server")
D.lpf=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kq9=new A.bGY(null)
D.bwQ=new B.b2(-1/0,-1/0)
D.lqI=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.ktk=new B.d5(D.lqI,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.ly3=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ku1=new B.d5(D.ly3,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kYT=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l3n=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.ls1=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lyS=new A.bJe(!1,0)
D.a51=new A.akT(0,"hit")
D.a52=new A.akT(1,"visible")
D.a53=new A.akT(2,"invisible")
D.yh=new A.am7(0,"camera")
D.lJW=new A.am7(1,"controller")})();(function staticFields(){$.kx1=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lUJ","kUC",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lUK","krz",()=>B.kBP(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lUL","kUD",()=>{var u=B.aB("Hn")
return B.lmH(new A.e1k(),null,u,u)})
w($,"lPV","kSp",()=>B.d4([C.ni,C.nh,C.o5],B.aB("b0")))
v($,"mfW","kfP",()=>$.kUU())})()};
(a=>{a["UTM0umeJzmICvhXVeOEG1QkDFhA="]=a.current})($__dart_deferred_initializers__);