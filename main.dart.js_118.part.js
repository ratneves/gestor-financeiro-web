((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kER(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bh(w.h(d,"lat"))
if(v==null)v=r
u=B.bh(w.h(d,"lon"))
if(u==null)u=r
t=B.aV(B.d(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bS()
w=B.bh(w.h(d,"alt"))
return new A.ajy(v,u,s,w==null?r:w,r)},
kN2(d,e,f,g){var w=new A.jsc(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lu5(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kN2(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
koc(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lzv(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lGf(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lIj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b25
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jVv(),w).aV(0,C.jl)
u=new B.a1(d,new A.jVw(),w).aV(0,C.fu)
t=new B.a1(d,new A.jVx(),w).aV(0,C.jl)
s=new B.a1(d,new A.jVy(),w).aV(0,C.fu)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b25
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b98(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajy:function ajy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jsc:function jsc(){},
jVv:function jVv(){},
jVw:function jVw(){},
jVx:function jVx(){},
jVy:function jVy(){},
kFT(d){return new A.a4N(d,null)},
ljE(){return new A.a4O(null)},
a4N:function a4N(d,e){this.d=d
this.a=e},
bbb:function bbb(d,e,f){this.a=d
this.b=e
this.c=f},
bev:function bev(d,e,f,g,h,i,j,k){var _=this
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
iV3:function iV3(d){this.a=d},
iV4:function iV4(d){this.a=d},
iV6:function iV6(d){this.a=d},
iV7:function iV7(d){this.a=d},
iV2:function iV2(){},
iV0:function iV0(d){this.a=d},
iV1:function iV1(d){this.a=d},
iV5:function iV5(d,e,f){this.a=d
this.b=e
this.c=f},
iVd:function iVd(d){this.a=d},
iVc:function iVc(d,e){this.a=d
this.b=e},
iVe:function iVe(d){this.a=d},
iVb:function iVb(){},
iVf:function iVf(d){this.a=d},
iVa:function iVa(d,e){this.a=d
this.b=e},
iVg:function iVg(d,e){this.a=d
this.b=e},
iV9:function iV9(d,e){this.a=d
this.b=e},
iVh:function iVh(d){this.a=d},
iV8:function iV8(d){this.a=d},
azK:function azK(d,e){this.c=d
this.a=e},
c7z:function c7z(){this.d=!1
this.c=this.a=null},
i2a:function i2a(d){this.a=d},
i29:function i29(d){this.a=d},
c7E:function c7E(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i2d:function i2d(d,e,f){this.a=d
this.b=e
this.c=f},
a4O:function a4O(d){this.a=d},
bew:function bew(d,e){var _=this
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
iVj:function iVj(d){this.a=d},
iVk:function iVk(d){this.a=d},
iVq:function iVq(d){this.a=d},
iVr:function iVr(d){this.a=d},
iVp:function iVp(d,e){this.a=d
this.b=e},
iVs:function iVs(d){this.a=d},
iVo:function iVo(){},
iVt:function iVt(d){this.a=d},
iVl:function iVl(d){this.a=d},
iVm:function iVm(d){this.a=d},
iVn:function iVn(d){this.a=d},
iVi:function iVi(){},
iVw:function iVw(d){this.a=d},
iVv:function iVv(d,e){this.a=d
this.b=e},
iVx:function iVx(d){this.a=d},
iVu:function iVu(d){this.a=d},
btr:function btr(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXm:function cXm(d){this.a=d},
aNm:function aNm(d,e){this.a=d
this.b=e},
aCr:function aCr(d,e){this.a=d
this.$ti=e},
aY4:function aY4(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dYh:function dYh(d,e){this.a=d
this.b=e},
dYg:function dYg(d){this.a=d},
IP:function IP(d,e){this.a=d
this.b=e},
bXL:function bXL(){},
kE8(d){var w=Math.sin(A.kma(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
kma(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFP:function cFP(){},
cFQ:function cFQ(){},
cRs:function cRs(){},
dDP:function dDP(){},
dDR:function dDR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dXb:function dXb(){},
iHm:function iHm(){},
la7(d,e,f,g){var w=e/2
return new A.aR5(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kig(d,e,f,g){return new A.aR5(e,f,d,g,(d+g)/2,Math.abs(d-g))},
la8(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kig(u,s,t,v)},
aR5:function aR5(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aR6:function aR6(d,e){this.a=d
this.b=e},
laD(d,e,f,g,h){var w
A:{if(D.a08===h){w=new A.bx6(h,d)
break A}if(D.a09===h){w=new A.bx4(h,d)
break A}if(D.a0b===h){w=new A.bxb(h,d)
break A}if(D.bbP===h||D.a07===h||D.bbN===h||D.ajH===h||D.a0c===h||D.i0W===h){w=new A.aRF(f,h,d)
break A}w=null
break A}return w},
ub:function ub(d,e){this.a=d
this.b=e},
r0:function r0(){},
bxc:function bxc(){},
aRK:function aRK(d,e){this.a=d
this.b=e},
aRJ:function aRJ(d,e){this.a=d
this.b=e},
aRE:function aRE(d,e){this.a=d
this.b=e},
aRF:function aRF(d,e,f){this.f=d
this.a=e
this.b=f},
awa:function awa(d,e){this.a=d
this.b=e},
aRG:function aRG(d,e){this.a=d
this.b=e},
bx6:function bx6(d,e){this.a=d
this.b=e},
bx7:function bx7(d,e){this.a=d
this.b=e},
bx8:function bx8(d,e){this.a=d
this.b=e},
aRD:function aRD(d,e){this.a=d
this.b=e},
bx4:function bx4(d,e){this.a=d
this.b=e},
bxb:function bxb(d,e){this.a=d
this.b=e},
bx5:function bx5(d,e){this.a=d
this.b=e},
aRC:function aRC(d,e){this.a=d
this.b=e},
bxa:function bxa(d,e,f){this.f=d
this.a=e
this.b=f},
aRI:function aRI(d,e){this.a=d
this.b=e},
aRH:function aRH(d,e){this.a=d
this.b=e},
bx9:function bx9(d,e){this.a=d
this.b=e},
kGV(d,e,f){return new A.amG(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("amG<0>"))},
ll3(d,e){return new A.aF5(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0)},
kGM(d,e,f){return new A.b5f(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("b5f<0>"))},
laE(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
ame:function ame(){},
amG:function amG(d,e,f,g,h,i,j){var _=this
_.aE2$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aF5:function aF5(d,e,f,g,h,i){var _=this
_.aE2$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i},
b5f:function b5f(d,e,f,g,h,i,j){var _=this
_.aE2$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aeo:function aeo(d,e,f){this.c=d
this.d=e
this.a=f},
aRL:function aRL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
diw:function diw(){},
di6:function di6(d){this.a=d},
di7:function di7(d){this.a=d},
di8:function di8(d){this.a=d},
di9:function di9(d){this.a=d},
dia:function dia(d){this.a=d},
dib:function dib(d,e){this.a=d
this.b=e},
di5:function di5(){},
dic:function dic(d){this.a=d},
did:function did(d,e){this.a=d
this.b=e},
di4:function di4(){},
die:function die(d){this.a=d},
dif:function dif(d){this.a=d},
div:function div(d){this.a=d},
dis:function dis(d){this.a=d},
diu:function diu(d,e,f){this.a=d
this.b=e
this.c=f},
dit:function dit(d,e,f){this.a=d
this.b=e
this.c=f},
dip:function dip(d,e,f){this.a=d
this.b=e
this.c=f},
diq:function diq(d,e){this.a=d
this.b=e},
dir:function dir(d,e){this.a=d
this.b=e},
dil:function dil(){},
din:function din(d,e){this.a=d
this.b=e},
dim:function dim(d,e){this.a=d
this.b=e},
dio:function dio(d,e){this.a=d
this.b=e},
dii:function dii(d,e){this.a=d
this.b=e},
dij:function dij(d,e){this.a=d
this.b=e},
dik:function dik(d,e){this.a=d
this.b=e},
dih:function dih(d,e,f){this.a=d
this.b=e
this.c=f},
dig:function dig(d){this.a=d},
b6s:function b6s(){},
bfi:function bfi(){},
bfy:function bfy(){},
cfq:function cfq(){},
aUk:function aUk(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcH:function bcH(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iyw:function iyw(){},
bCR:function bCR(){this.a=null},
aBa:function aBa(d,e){this.a=d
this.b=e},
bGM:function bGM(d){this.a=d},
kAR(d,e,f,g){return new A.bxe(f,d,g,e)},
bxe:function bxe(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRO:function aRO(d,e){this.c=d
this.a=e},
bZM:function bZM(){var _=this
_.c=_.a=_.e=_.d=null},
hq2:function hq2(d,e){this.a=d
this.b=e},
hq3:function hq3(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hq4:function hq4(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7V:function b7V(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2y$=h
_.duB$=i
_.a=j
_.$ti=k},
hKo:function hKo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hKq:function hKq(d,e,f){this.a=d
this.b=e
this.c=f},
hKp:function hKp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agJ:function agJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agK:function agK(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7U:function b7U(d,e,f,g,h){var _=this
_.b2v$=d
_.b2w$=e
_.b2x$=f
_.bFq$=g
_.c=_.a=null
_.$ti=h},
hKl:function hKl(d,e){this.a=d
this.b=e},
hKm:function hKm(d,e){this.a=d
this.b=e},
hKk:function hKk(d){this.a=d},
hKn:function hKn(d,e){this.a=d
this.b=e},
F6:function F6(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7W:function b7W(){},
bfC:function bfC(){},
bfD:function bfD(){},
bfE:function bfE(){},
bfH:function bfH(){},
brm:function brm(){},
cST:function cST(d,e){this.a=d
this.b=e},
akQ:function akQ(d,e){this.a=d
this.b=e},
aPL:function aPL(){},
bue:function bue(){},
a2U:function a2U(){},
dDQ:function dDQ(){},
bD5:function bD5(){},
ec1(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lja(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ec1(p,o,t,t,r,q),k=A.ec1(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ec0(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ec1(v,u,t,t,r,q)
o=u
p=v}else{k=A.ec1(v,u,t,t,r,q)
m=u
n=v}}},
dWH:function dWH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWI:function dWI(d,e){this.a=d
this.b=e},
hIS:function hIS(){},
ec0:function ec0(d,e){this.a=d
this.b=e},
bHZ:function bHZ(){},
dtN:function dtN(d,e){this.a=d
this.b=e},
awm:function awm(d,e){this.c=d
this.a=e},
K0:function K0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bd0:function bd0(){this.c=this.a=null},
iBM:function iBM(){},
iBN:function iBN(d){this.a=d},
kEE(d,e,f){return new A.efk(B.I(x.S,x.dT),d,f,e)},
e0G:function e0G(){},
efk:function efk(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
efl:function efl(d,e){this.a=d
this.b=e},
e0H:function e0H(){},
akR:function akR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
up:function up(d,e,f){this.c=d
this.a=e
this.b=f},
bJ2:function bJ2(d,e){this.a=d
this.b=e},
e0I:function e0I(){},
Ql:function Ql(){},
lhb(d,e,f,g,h,i,j,k){return new A.wb(j.a2W(new A.e0V(k),new A.e0W()),k,e,h,i,j,f,d,g,$.a2())},
wb:function wb(d,e,f,g,h,i,j,k,l,m){var _=this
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
e0W:function e0W(){},
e0V:function e0V(d){this.a=d},
e0Z:function e0Z(d){this.a=d},
e0Y:function e0Y(d){this.a=d},
e13:function e13(d,e){this.a=d
this.b=e},
e1_:function e1_(d){this.a=d},
e12:function e12(d,e){this.a=d
this.b=e},
e11:function e11(d){this.a=d},
e10:function e10(d){this.a=d},
e0U:function e0U(d){this.a=d},
e0T:function e0T(d,e){this.a=d
this.b=e},
e0S:function e0S(d){this.a=d},
e0X:function e0X(){},
e0J:function e0J(d,e,f){this.a=d
this.b=e
this.c=f},
e0N:function e0N(){},
e0O:function e0O(){},
e0P:function e0P(d,e){this.a=d
this.b=e},
e0M:function e0M(d){this.a=d},
e0K:function e0K(){},
e0L:function e0L(){},
e0Q:function e0Q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0R:function e0R(d){this.a=d},
aYT:function aYT(d,e){this.a=d
this.b=e},
bFo:function bFo(d,e){this.a=d
this.b=e},
cS0:function cS0(d,e){this.a=d
this.b=e},
aYU:function aYU(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bd_:function bd_(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kw$=e
_.dD$=f
_.c=_.a=null},
iBL:function iBL(){},
iBI:function iBI(d,e){this.a=d
this.b=e},
iBJ:function iBJ(d,e){this.a=d
this.b=e},
iBK:function iBK(d){this.a=d},
iBC:function iBC(d,e){this.a=d
this.b=e},
iBD:function iBD(d,e,f){this.a=d
this.b=e
this.c=f},
iBE:function iBE(d){this.a=d},
iBG:function iBG(d){this.a=d},
iBF:function iBF(d){this.a=d},
iBH:function iBH(){},
bg2:function bg2(){},
bJ3:function bJ3(){},
e14:function e14(d){this.a=d},
cwc:function cwc(){},
bQ7:function bQ7(){},
cLi:function cLi(){},
lxA(d,e){var w,v={},u=new B.ca($.cr,x.fg),t=new B.bcy(u,x.f5),s=new A.hDQ(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.sly(d.w.h2(new A.jle(v,s,e,t,w),!0,new A.jlf(s,t),t.gb0y()))
return u},
jle:function jle(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jlf:function jlf(d,e){this.a=d
this.b=e},
hDQ:function hDQ(d){this.a=d
this.b=0
this.c=null},
VT:function VT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpD:function dpD(d){this.a=d},
dpE:function dpE(d){this.a=d},
dpF:function dpF(d,e){this.a=d
this.b=e},
dpz:function dpz(d){this.a=d},
dpA:function dpA(d){this.a=d},
dpy:function dpy(d){this.a=d},
dpB:function dpB(d,e,f){this.a=d
this.b=e
this.c=f},
dpC:function dpC(d){this.a=d},
dpx:function dpx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpG:function dpG(d,e,f){this.f=d
this.r=e
this.a=f},
kIR(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kxK(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kIR(new B.ad(u,t).jg(0,e))
v=A.d9X(w,w)}else{u=A.kIR(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9X(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.jas))}return new A.asS(v,f)},
e15:function e15(){},
bqP:function bqP(d){this.a=d},
asS:function asS(d,e){this.b=d
this.a=e},
cLk:function cLk(d){this.a=d},
bJ4:function bJ4(d){this.a=d},
ajs:function ajs(d,e){this.a=d
this.b=e},
bJ5:function bJ5(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e16:function e16(d,e,f){this.a=d
this.b=e
this.c=f},
Hl:function Hl(d){this.a=d},
e17:function e17(){},
di3(d,e,f,g,h,i,j,k){return new A.VF(e,g,f,d,k,i,h,j)},
kAP(d){return new A.VF(D.OK,null,null,D.T5,13,0,D.bwO,null)},
laC(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VF:function VF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cx2:function cx2(){},
eaB:function eaB(){},
cx3:function cx3(){},
cVi:function cVi(d,e,f){this.a=d
this.b=e
this.c=f},
cVk:function cVk(d,e){this.a=d
this.b=e},
cVl:function cVl(d){this.a=d},
cVj:function cVj(d){this.a=d},
aRB:function aRB(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5z:function a5z(d,e,f){this.a=d
this.b=e
this.c=f},
a1Y(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
aen:function aen(d,e,f){this.w=d
this.b=e
this.a=f},
cVD:function cVD(d,e,f){this.a=d
this.b=e
this.c=f},
am1:function am1(d,e){this.a=d
this.b=e},
cGL:function cGL(d,e){this.a=d
this.b=e},
cGJ:function cGJ(){},
kA1(d,e){return 0.002777777777777778*e.e*d},
bvF:function bvF(d){this.a=d},
bwf:function bwf(){},
awb:function awb(d,e){this.e=d
this.dx=e},
aOY:function aOY(d,e,f){this.c=d
this.d=e
this.a=f},
bW_:function bW_(d,e,f){var _=this
_.d=!1
_.e=$
_.kw$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCQ:function fCQ(d){this.a=d},
fCP:function fCP(d,e){this.a=d
this.b=e},
fCO:function fCO(d,e){this.a=d
this.b=e},
fCN:function fCN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfa:function bfa(){},
bfb:function bfb(){},
d9X(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvD(new B.mU(s,v,t),new B.mU(r,u,t))},
bvD:function bvD(d,e){this.a=d
this.b=e},
dqZ:function dqZ(d,e,f){this.a=d
this.b=e
this.c=f},
dr_:function dr_(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
coS:function coS(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
coR:function coR(){},
cWu:function cWu(){},
bwR:function bwR(){},
a6r(d){return d.b===503},
a6s(d,e){return!1},
kIx(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bFp:function bFp(d){this.a=d},
dN9:function dN9(d){this.a=d},
dNa:function dNa(){},
dNb:function dNb(){},
lgo(d,e){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bia()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bHQ(v,d,e,B.iT(new B.a8m(),new B.a8n(),u,u))},
l1Q(d,e,f){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bia()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bjL(f,v,d,e,B.iT(new B.a8m(),new B.a8n(),u,u))},
bHQ:function bHQ(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjL:function bjL(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNG:function bNG(){},
u7:function u7(d,e){this.a=d
this.b=e},
laB(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
r=B.Y(f)
w=new B.Cd(J.X(f.a),f.b,r.j("Cd<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.K(B.cN("Iterables do not have same length.",null))},
l9E(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cd(J.X(d.a),d.b,w.j("Cd<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l3a(){var w=$.kwx
if(w==null)w=$.kwx=new A.cwc()
return w},
kjv(d){return new B.ad(d.a,d.b)},
ax_(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kjS(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v6(new B.ad(t,s),new B.ad(v,u))},
leA(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kNY(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
knp(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kNY(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.knp(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.knp(d,m.c2(),f,g,h)}},
lKR(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.knp(e,0,w,f*f,v)
v.push(e[w])
return v},
lBY(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tS.b75(0,0,w)
u=f*e
t=D.tS.b75(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajy.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4N.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bev(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hml)}}
A.bbb.prototype={}
A.bev.prototype={
ap(){this.az()
this.aeN()},
aeN(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeN=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.e(t.akd(new B.A(Date.now(),0,!1).aN(-3456e10),new B.A(Date.now(),0,!1)),$async$aeN)
case 4:s=a0.cd(a1.ay(a3,new A.iV3(d)))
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
if(A.kER(k)!=null){j=A.kER(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.ama(d),$async$aeN)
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
h.cv(0,h.a.C6(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cv(0,g.a.C6(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cv(0,i.a.C6(C.F,C.G,j))
q.push(new A.bbb(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iV4(u))
return B.k(null,v)}})
return B.l($async$aeN,v)},
Zs(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zs=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.kt3)
w=1
break}r.k(new A.iV6(r))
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
h.i(0,"avg_hr",B.cE(C.c.C(r.at.a.a),null))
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
return B.e(q.af9(p),$async$Zs)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Zs)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aN(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.ajm(h,n),$async$Zs)
case 14:case 13:n=$.Fr().$1(30)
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
if(r.c!=null){r.k(new A.iV7(r))
r.c.af(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zs,v)},
aeM(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeM=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aU(null,null,!0,null,new A.iV2(),p,null,!0,!0,x.y),$async$aeM)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeM)
case 4:r=$.Fr().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aeM,v)},
abQ(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abQ=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ek(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.bb,new B.A(Date.now(),0,!1).aN(864e8)),$async$abQ)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.ng(p,null,new B.eP(B.dy(s),B.er(s))),$async$abQ)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iV5(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abQ,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Be
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhx(k.w,k.x)
t=B.a0(k.gv().n(0,$.Za(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdeS(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F5.gbF(C.F5),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oY,q,!0,!1,p,j,new A.iVd(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JK,j,j,j,j,j,k.gcXb(),!1,j,j,j,j,j,C.bAo,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ej4,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iVe(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lI,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.eh7,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hA(!1,j,new A.iVf(k),D.hax,B.d3([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lI,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.eck,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.kow(v==null?B.kOn(B.bhx(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cJ(4,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJV,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efG,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efF,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.di(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iVg(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aT,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cK(C.ba,j,j,B.cv(C.az,D.kYz,new A.iVh(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.azK(t,j),C.R,B.b("Subida: "+B.eR(A.koc(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uB,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gdeT()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.B,j,C.A,!1),j,j)}}
A.azK.prototype={
N(){return new A.c7z()}}
A.c7z.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u7(u.a,u.b))}w=B.ck(12)
if(o.d&&k.length>1){t=B.ciX()
t=new A.bFp(t==null?new B.a_7(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dpG(t,!0,B.I(s,s))
s=$.kU8()
t=new A.aYU("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kaG
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agJ(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kAR(B.c8(n,n,C.M,n,n,new B.cg(s,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOY(B.a([t,new A.agK(r,0.3,n,x.d9),new A.aRO(B.a([q,A.kAR(B.c8(n,n,C.M,n,n,new B.cg(p,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kpT],x.p),new A.awb(new A.cVi(k,D.cBS,18),D.elB),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lIj(l)
r=m.CW
if(r==null)r=m.y
t=B.q8(new B.D(C.B,B.ky(n,n,n,new A.c7E(s,m.b,r,n),C.bC),n),new B.cg(t,n,n,n,n,n,n,C.aF),C.h5)}t=B.a([new B.TQ(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e4w:C.acj,n,n,n)
t.push(new B.cK(C.ba,n,n,B.cv(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i2a(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7E.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gns()
v=new A.i2d((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fo(u.r,C.bZ,null,null,t)
s.bV(new B.mk(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h7(v.$1(q).a,v.$1(q).b)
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
u.e=C.Gm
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
A.a4O.prototype={
N(){return new A.bew(C.c8,B.a([],x.o))}}
A.bew.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kfk().CO(0,!1)
this.ai()},
W4(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W4=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.cj1().aFh(),$async$W4)
case 3:if(!e){t.k(new A.iVj(t))
u=!1
w=1
break}w=4
return B.e($.cj1().Lg(),$async$W4)
case 4:s=e
w=s===C.Lm?5:6
break
case 5:w=7
return B.e($.cj1().wM(0),$async$W4)
case 7:s=e
case 6:if(s===C.Lm||s===C.a_Z){t.k(new A.iVk(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W4,v)},
aeO(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeO=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iVq(t))
w=3
return B.e(t.W4(),$async$aeO)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c8
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kfk().CO(0,!0),$async$aeO)
case 4:t.ay=$.cj1().b92(new A.coS(D.bQq,C.hZH,3,null)).a1c(t.gcRR(),new A.iVr(t))
t.ch=B.uq(C.ld,new A.iVs(t))
t.k(new A.iVt(t))
case 1:return B.k(u,v)}})
return B.l($async$aeO,v)},
cRS(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajy(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lu5(s,u))return
if(s!=null)r.ax=r.ax+A.kN2(s.a,s.b,w,v)
t.push(u)},
a7Q(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7Q=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kfk().CO(0,!1),$async$a7Q)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iVl(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ktL)
w=1
break}r.k(new A.iVm(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lzv(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aN(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af9(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.koc(g)),"source","gps","route",n],x.N,x.z)),$async$a7Q)
case 8:g=$.Fr().$1(30)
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
if(r.c!=null){r.k(new A.iVn(r))
r.c.af(x.q).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7Q,v)},
cly(d){var w=new A.iVi(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Za(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhx(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bB3)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hYI[n]
l=C.F5.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oY,q,!0,!1,p,j,new A.iVw(k),j,j,x.N))}r.push(C.c2)
q=k.cly(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0S(C.p2),j,j,j))
r.push(C.S)
q=k.adR("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adR("Ritmo",A.lGf(f)+" /km")
o=k.at
r.push(B.bd(C.pB,B.a([q,p,k.adR("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adR("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adR("Subida",B.eR(A.koc(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.azK(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m0,B.b(h,j,j,j,j,j,B.bs(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c6(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cu(!1,C.M,j,C.DN,j,j,C.bAT,j,j,j,k.gdeU(k),j,j))
else{g=k.y
r=B.aK(g?C.uf:D.e1D,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iVx(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lI,B.af(B.cu(!1,C.M,j,C.Sm,j,j,q,j,j,j,g?j:k.gcxf(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dC9(!u,B.aD(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adR(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.btr.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cXl(u,v),x.P).hh(new A.cXm(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dh<1>")
v=B.E(new B.dh(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNm.prototype={
bzu(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNm&&J.H(this.a,e.a)&&this.b===e.b},
$idMT:1}
A.aCr.prototype={
bzu(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCr&&J.H(this.a,e.a)},
$idMT:1}
A.aY4.prototype={
c3K(d){var w,v,u,t=this,s=B.yc(null,t.gd8g(),t.gd8i(),t.gd8k(),!1,t.$ti.c)
s.r=new A.dYh(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzu(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d8h(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd8a(),v.gd8c(),v.gd8e())},
d8j(){if(!this.d.ej(0,new A.dYg(this)))return
this.b.wI(0)},
d8l(){this.b.pH(0)},
d89(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d8b(d){var w,v,u
this.c.push(new A.aCr(d,this.$ti.j("aCr<1>")))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d8f(d,e){var w,v,u
this.c.push(new A.aNm(d,e))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d8d(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IP.prototype={}
A.bXL.prototype={}
A.cFP.prototype={}
A.cFQ.prototype={
bJh(d,e){var w=D.tS.b75(d.a,d.b,256*Math.pow(2,e))
return new A.u7(A.kma((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.kma(w.a*57.29577951308232/6378137,180))},
bYt(d){var w=256*Math.pow(2,d),v=D.tS.MY(0,-20037508.342789244,-20037508.342789244,w),u=D.tS.MY(0,20037508.342789244,20037508.342789244,w)
return B.v6(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cRs.prototype={
Sk(d,e){var w=D.tS.MY(0,111319.49079327358*d.b,A.kE8(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDP.prototype={
b5P(d){var w=this.a1R(d)
return new B.ad(w.a,w.b)},
b9q(){var w=this.a1R(D.aL8).a,v=this.a1R(D.aeG).a
return 2*(w>v?w-v:v-w)},
dFh(d,e){var w=B.eN(),v=this.b9q()
return B.z3(d.length,new A.dDR(this,null,w,d,!1,v),!1,x.n)}}
A.dXb.prototype={
a1R(d){return new B.p(111319.49079327358*d.b,A.kE8(d.a))}}
A.iHm.prototype={
MY(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b75(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aR5.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aR5&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aR6.prototype={
nD(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u7(v+(t-v)*d,w+(u.b-w)*d)}}
A.ub.prototype={
a8(){return"MapEventSource."+this.b}}
A.r0.prototype={}
A.bxc.prototype={}
A.aRK.prototype={}
A.aRJ.prototype={}
A.aRE.prototype={}
A.aRF.prototype={
gaJ(d){return this.f}}
A.awa.prototype={}
A.aRG.prototype={}
A.bx6.prototype={}
A.bx7.prototype={}
A.bx8.prototype={}
A.aRD.prototype={}
A.bx4.prototype={}
A.bxb.prototype={}
A.bx5.prototype={}
A.aRC.prototype={}
A.bxa.prototype={
gaJ(d){return this.f}}
A.aRI.prototype={}
A.aRH.prototype={}
A.bx9.prototype={}
A.ame.prototype={
ags(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gboW()
u.o_(w)
u=v.b
u.b0(0,t)
u.o_(w)},
agt(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboW()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cNP(d){var w=this
if(w.gbs(w)!==w.aE2$){w.aE2$=w.gbs(w)
w.Sz(w.gbs(w))}}}
A.amG.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aF5.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b5f.prototype={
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
if(w.gbs(w)!==C.dK)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.aeo.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRL(new A.bCR(),new B.aPi(B.I(x.S,x.ex)),new B.f0(!1,w,v),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.f0(!1,w,v),new B.f0(!1,w,v),new B.f0(!1,w,v),null,null)},
djk(d,e,f){return this.c.$3(d,e,f)}}
A.aRL.prototype={
garA(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bJ()
v.fx=w
t=w}return t},
gaqh(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bJ()
v.go=w
u=w}return u},
bol(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP6(){var w=this.xr
w===$&&B.c()
return w},
gaTs(){var w=this.y1
w===$&&B.c()
return w},
gaTr(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJw())
w=v.garA()
w.fP()
w.hP$.L(0,v.gcD7())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcxR())
w=v.gaqh()
w.fP()
w.hP$.L(0,v.gcCL())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcss())
w=$.iK.kW$
w===$&&B.c()
w.aAY(v.gb1m())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bnx()},
e2(){var w=this
w.f=w.bhd((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJw())
v.garA().F()
v.gaqh().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iK.kW$
w===$&&B.c()
w.ajj(v.gb1m())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bip()
v.c8H()},
dD4(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bol(w.gdY().e)
w=v.gP6().h(0,C.FI).a
w[5].sQx(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP6().h(0,C.FH).a
w[5].sQx(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP6().h(0,C.FG).a
w[5].sQx(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP6().h(0,C.FF).a
w[5].sQx(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.diw())},
dpR(d){var w
if(d instanceof B.Vw||d instanceof B.Ec){this.a.d.gfZ(0)
w=$.kRV()
w=w.gfB(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bhd(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NR,new B.iZ(new A.di6(v),new A.di7(v),x.f))
u.i(0,C.NQ,new B.iZ(new A.di8(v),new A.di9(v),x.Z))
if(d)u.i(0,C.NT,new B.iZ(new A.dia(v),new A.dib(v,w),x.b2))
if(d)u.i(0,C.NS,new B.iZ(new A.dic(v),new A.did(v,w),x.G))
u.i(0,C.bDK,new B.iZ(new A.die(v),new A.dif(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c8
u=t.f
u===$&&B.c()
q=r.djk(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wR(!0,s,B.GB(C.ju,new A.aUk(new B.y0(q,u,s,!1,s),t.gcNN(),t.gcGp(),t.gcCJ(),t.gcDZ(),r,t.d,s),s,t.gcRF(),t.gcRH(),t.gcRJ(),t.gcRL(),s,t.gcRN(),t.gcRP()),"FlutterMap",s,s,w,!0,s,s,s,t.gcRq(),s,s)},
cRI(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJp(d.gj9())
w=v.a.d
w.pk(new A.aRI(D.ajJ,w.gdY()))}v.a.d.gfZ(0)},
cRQ(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6C(v.aJp(d.gj9()),!0,D.ajJ)
v.a.d.gfZ(0)},
cRG(d){--this.x
this.a.d.gfZ(0)},
cRK(d){this.a.d.gfZ(0)},
cRM(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJp(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6C(w,!0,D.ajJ)
t.a.d.gfZ(0)},
cRO(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u6.js$.b6c(0,d,new A.div(this))},
bl8(d){return 7},
aJp(d){var w,v=this.c
v.toString
w=B.cf(v,C.eJ,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JA(d){var w,v,u=this
u.ax=!1
w=u.garA()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pk(new A.aRD(d,w.gdY()))}},
Jz(d){var w=this.gaqh(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pk(new A.aRC(d,w.gdY()))}},
cGe(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbO:D.ajM
u.JA(w)
u.Jz(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().aio(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cGg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kA1(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mo(w.gdY().d,t,!0,D.bbN)}return}s=d.r*57.29577951308232
if(e.r)e.cGa(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bl8(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blQ(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.awa(D.ajM,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJg(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btr(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().N_(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.awa(D.ajM,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mo(o,n,!0,D.a07)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRI(D.a07,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aiZ(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aiZ(w.aio(u))
o=f.aO(0,A.ax_(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajM(o)
v=e.a.d
u.dBU(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a07)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cGa(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.awa(D.bbO,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btr(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiZ(w.gdY().d).aO(0,v)
w.Mo(w.gdY().ajM(u),w.gdY().e,!0,D.bbP)}},
cGc(d){var w,v,u,t,s,r,q,p=this
p.axp()
w=p.r?D.i0Y:D.i0V
if(p.z){p.z=!1
v=p.a.d
v.pk(new A.aRH(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pk(new A.aRG(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pk(new A.bx7(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.laE(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gns()))
s=x.dJ
v=p.garA()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2F(B.bHC(1,5,1000),t/1000)},
cNO(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajI)
v.Jz(D.ajI)
w=v.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRK(D.ajI,w.gdY()))},
cGq(d){var w
this.JA(D.ajK)
this.Jz(D.ajK)
w=this.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRJ(D.ajK,w.gdY()))},
cE_(d){var w,v=this
if(v.k2.a)return
v.axp()
v.JA(D.ajL)
v.Jz(D.ajL)
w=v.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRE(D.ajL,w.gdY()))},
cCK(d){var w,v,u,t,s,r,q=this
q.axp()
q.JA(D.bbM)
q.Jz(D.bbM)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blQ(w.gdY().e,2)
u=q.a.d.gdY().bFL(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gfZ(0)
w=s.j("kU<dx.T>")
r=q.gaqh()
q.id=new B.dw(r,new B.kU(new B.nN(C.d5),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gfZ(0)
w=x.gG.j("kU<dx.T>")
q.k1=new B.dw(r,new B.kU(new B.nN(C.d5),new A.aR6(s.d,u),w),w.j("dw<dx.T>"))
r.A2(0,0)}},
cst(d){var w,v=this
if(d===C.j0){w=v.a.d
w.pk(new A.bx5(D.a09,w.gdY()))
v.y=!0}else if(d===C.dK){v.y=!1
w=v.a.d
w.pk(new A.aRC(D.a09,w.gdY()))}},
cCM(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mo(w,t.b.bE(0,v.gR(v)),!0,D.a09)},
cFd(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0F())},
cD8(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bx8(D.a08,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aiZ(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.ax_(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajM(r)
w=p.a.d
w.Mo(q,w.gdY().e,!0,D.a08)},
axp(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxS(d){var w
if(d===C.dK){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRD(D.a08,w.gdY()))}},
bnx(){var w=this,v=w.x2=w.bol(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQP(B.R([C.FI,new B.ad(0,u),C.FH,new B.ad(0,v),C.FG,new B.ad(u,0),C.FF,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQP(B.R([C.anb,-0.03,C.and,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQP(B.R([C.anc,-3,C.ana,3],t,s),0,s)
s=w.bok()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bip(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP6(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw6()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yU()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw6()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yU()}for(r=s.gaTs(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw6()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yU()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw6()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yU()}for(r=s.gaTr(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw6()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hP$.a.am(0)
u.yU()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw6()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hP$.a.am(0)
w.yU()}},
cRr(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Ku(new A.dip(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.Ec){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.ca($.cr,x.V),x.h)}J.l1f(w.lX())}if(e instanceof B.Vx)new A.dis(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h7}B.Ku(new A.diq(u,e))
B.Ku(new A.dir(u,e))
return C.hl},
bok(){return new B.iM(this.cLS(),x.bf)},
cLS(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bok(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dil()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP6(),new A.dii(w,D.r8),A.lF_(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTs(),new A.dij(w,D.r8),D.auo,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTr(),new A.dik(w,D.r8),D.auo,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQP(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h8(new B.bH(d,u),new A.dih(this,e,f),u.j("F.E"),t)
w=B.iT(null,null,x.b,t)
A.laB(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blQ(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBq(w)},
btr(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6s.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bfi.prototype={}
A.bfy.prototype={}
A.cfq.prototype={}
A.aUk.prototype={
N(){var w=null
return new A.bcH(B.yc(w,w,w,w,!1,x.aH))}}
A.bcH.prototype={
ap(){this.bxp()
this.bvt()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxp()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7R(),x.H)}},
bvu(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.klb(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bGc(t.gcXP(),new A.iyw()).l3(t.gcSs())},
bvt(){return this.bvu(null)},
bxp(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXQ(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Ku(v,w.a.e)},
cSt(d){if(this.x==null)this.x=d
else this.cGo(d)},
cGo(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Ku(d,w.r)
else{s.Ku(r,w.e)
s.Ku(d,s.a.e)}},
cSw(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cSe(){var w=this,v=w.w
if(v==null)return
w.Ku(v,w.a.f)
w.w=null},
cRw(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Ku(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Ku(d,e){return this.cXR(d,e)},
cXR(d,e){var w=0,v=B.m(x.H),u=this
var $async$Ku=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aBa(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Ku,v)},
F(){var w,v=this
v.d.bB(0)
w=v.f
w===$&&B.c()
w.b4(0)
w=v.r
if(w!=null)w.a=null
v.ai()},
D(d){var w=this.a
w=w.c
return w}}
A.bCR.prototype={
dDp(){var w=this.a
return w==null?null:w.cSw()},
b5c(){var w=this.a
return w==null?null:w.cSe()},
dD3(){var w=this.a
return w==null?null:w.cRw()},
SC(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aBa.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aBa))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGM.prototype={
D(d){var w=null,v=B.v(d)
return B.hY(!0,new B.cK(C.a68,w,w,B.PM(B.l_(w,new B.D(C.ayX,B.a6(B.a([D.l33,B.qf(D.loV,C.cL,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ea),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bxe.prototype={}
A.aRO.prototype={
N(){return new A.bZM()}}
A.bZM.prototype={
c6(d){this.cn(d)
this.d=null},
cYo(d){this.a.toString
return B.z3(2,new A.hq2(this,D.ON),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1Y(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cYo(w)}u=o.b9r()
p=Math.pow(2,o.e)
t=o.gaiR()
s=o.gaGV()
return new A.awm(new B.jf(C.e0,q,C.ew,C.v,J.nk(new A.hq3(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7V.prototype={
dtx(d,e,f){return this.bNk(new A.hKo(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5x(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.cl()
o.e=!1
o.f=o.r=o.w=null
u=new A.hKq(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNk(new A.hKp(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agJ.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agJ&&v.b===e.b&&v.d.G(0,e.d)&&C.HF.G(0,C.HF)&&D.Hi.G(0,D.Hi)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbL7(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HF,null,null,D.Hi,C.vk,C.Gm,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbL7())
v=w.ax=B.cW(v)}return v},
gb3t(){return null}}
A.agK.prototype={
N(){var w=this.$ti
return new A.b7U($,null,B.I(x.S,w.j("h<F6<1>>")),null,w.j("b7U<1>"))}}
A.b7U.prototype={
D(d){var w,v,u,t=this,s=null
t.c6I(d)
w=A.a1Y(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2v$
w===$&&B.c()
w=t.bdY(v,10,w,D.ON)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7V(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7V<1>"))
w.f=new A.dqZ(v,v.gaGV(),!0)
return new A.awm(B.ky(s,s,s,w,v.gab(0)),s)},
bdY(d,e,f,g){return new B.iM(this.cfd(d,e,f,g),this.$ti.j("iM<F6<1>>"))},
cfd(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdY(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cmv()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kig(m,Math.min(90,b5.a+o),l,n)
j=B.v6(s.b5P(new A.u7(k.b,k.d)),s.b5P(new A.u7(k.a,k.c)))
b4.a=null
b4.a=s.a1R(D.eG8).a
b4.b=null
b4.b=s.a1R(D.aeG).a
n=t.length,m=w.$ti.j("F6<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.la8(a3.a)
if(!new A.hKl(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kjS(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hKn(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hKk(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hKm(k,a4).$0()){r=3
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
a9=A.leA(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F6(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F6(a3,C.b.kR(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F6.prototype={
gb3t(){return null}}
A.b7W.prototype={}
A.bfC.prototype={
c6(d){this.cn(d)
this.b2w$=null
this.b2x$.am(0)}}
A.bfD.prototype={}
A.bfE.prototype={}
A.bfH.prototype={}
A.brm.prototype={
bQ(d,e){this.b2y$=new B.b_(0,0,0+e.a,0+e.b)},
bA_(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2y$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bNk(d){var w,v,u,t={}
t.a=0
w=this.d.b9r()
v=new A.cST(t,w)
v.$0()
if(d.$1(0)===D.a50)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a50:return!0
case D.a52:break A
case D.a51:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a50:return!0
case D.a52:return!1
case D.a51:break}}}}
A.akQ.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPL.prototype={}
A.bue.prototype={
a0T(d){var w,v,u,t,s,r=this
C.b.am(r.duB$)
w=r.d
v=w.ajM(w.gaGV().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3t()
if(t)continue
t=r.dtx(s,v,d)
if(t)s.gb3t()}if(!t)return!1
return!0}}
A.a2U.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1Y(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2w$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2U.0"))
for(p=p.j("F6<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F6(t,D.ON.dFh(t.a,!1),p)}q.b2w$=v
w=v}if(q.a.c===0)q.b2v$=w
else{s=B.cf(d,C.lP,x.w).w.b
if(s!==q.bFq$){q.bFq$=s
q.b2x$.am(0)}p=q.b2x$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.bv1(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2v$=p}return new B.cs(new A.dDQ(),null)},
bv1(d,e,f,g){return new B.iM(this.d6B(d,e,f,g),this.$ti.j("iM<a2U.0>"))},
d6B(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bv1(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lBY(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F6<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F6(l.a,A.lKR(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bD5.prototype={}
A.dWH.prototype={
dfV(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWI(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lja(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXA(){return 1}}
A.hIS.prototype={
ccO(d,e,f,g,h,i){var w,v=this,u=v.cAS()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cBm(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dCh()
u=v.bXA()
v.r!==$&&B.cB()
v.r=u},
dCh(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAS(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cBm(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ec0.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHZ.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHZ
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtN.prototype={
a8(){return"PatternFit."+this.b}}
A.awm.prototype={
D(d){var w,v,u,t=A.a1Y(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kBC(C.aa,B.aZ5(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.K0.prototype={
N(){return new A.bd0()}}
A.bd0.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqi())},
F(){this.a.c.aC(0,this.gbqi())
this.ai()},
cSB(){if(this.c!=null)this.k(new A.iBM())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gdag()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gdag(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kjP(C.aa,v,v,v,v,C.oJ,C.auf,v,u,!1,!1,!1,w.a.c.gdO(0)===1?v:new B.tU(w.a.c.gdO(0),x.R),C.q8,1,v)}else return B.o7(t,new A.iBN(w),v)}}
A.e0G.prototype={
baV(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.efk.prototype={
b_E(d){return this.d.b9(0,d,new A.efl(this,d))}}
A.e0H.prototype={}
A.akR.prototype={
bNl(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zt(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zt(w,t):w
return new A.up(e.c,u,t)},
dLM(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLn()
u=d.gLn()
return new B.M(u,v.gdf0(),u.$ti.j("M<F.E>"))}else if(u){u=v.a.b
w=d.dym(u.a.b,u.b.b)
if(v.b)return w.gLn()
return w.gLn().aM(0,v.gdf2())}else if(v.d!=null){u=v.a.b
w=d.dyl(u.a.a,u.b.a)
if(v.b)return w.gLn()
return w.gLn().aM(0,v.gdf4())}else throw B.K(B.he("Wrapped bounds must wrap on at least one axis"))},
df1(d){var w,v=this,u=v.c
u.toString
u=v.Zt(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.up(d.c,u,v.Zt(d.b,w)))},
df3(d){var w,v=this.c
v.toString
w=this.Zt(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
df5(d){var w,v=this.d
v.toString
w=this.Zt(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zt(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.d(w.c)+", "+B.d(w.d)+")"}}
A.up.prototype={
q(d){return"TileCoordinate("+B.d(this.a)+", "+B.d(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.up&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga4(d){return(this.a^this.b<<24^C.h.fT(this.c,48))>>>0}}
A.bJ2.prototype={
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
return new A.up(w,t,s)}}
A.e0I.prototype={
bNg(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2W(d,e){return this.bNg(d,e,x.z)},
dMc(d){return this.bNg(d,null,x.z)}}
A.Ql.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Ql},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wb.prototype={
gdO(d){var w=this.w.a2W(new A.e0Y(this),new A.e0Z(this))
w.toString
return w},
sdID(d){var w=this,v=w.w
w.w=d
v.a2W(new A.e12(w,d),new A.e13(w,d))
if(!w.a)w.bo()},
Me(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.A(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aIZ)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l1F(t,s)}t=new B.xO(p.gcRm(),null,p.gcRl(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ci(q)
p.bq8(v,u)}},
cRn(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bin(0)
w.f.$1(w.e)}},
bq8(d,e){var w=this
w.Q=!0
if(!w.a){w.bin(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bin(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2W(new A.e0T(w,v!=null),new A.e0U(w))},
b1M(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDI().hh(new A.e0X())}catch(v){w=B.am(v)
B.a6T().$1(J.cc(w))}s.y.lK(0)
s.c=!1
u=s.b
if(u!=null)u.NO(0,!1)
u=s.b
if(u!=null)u.sR(0,0)
s.bo()
u=s.b
if(u!=null)u.F()
u=s.ay
if(u!=null){t=s.ch
t===$&&B.c()
u.aC(0,t)}s.kc()},
F(){return this.b1M(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wb&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0J.prototype={
gdh0(){return A.l9E(this.b.ghk(0),new A.e0N())},
bZ_(d){var w,v,u,t,s,r=this.aRc(d,d).gdHm(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pO(r,r.z6(),w.j("pO<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kD(0,t))
if(s!=null)q.push(new A.ajs(s,t))}return q},
aRc(d,e){return new A.e0Q(this.b,this.a,e,d,this.c)},
dh1(d,e){var w=this.b.ghk(0)
return B.h8(w,new A.e0O(),B.Y(w).j("F.E"),x.m).ej(0,new A.e0P(e,d))},
bD8(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLM(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kD(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dLq(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cd(J.X(w.a),w.b,v.j("Cd<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdID(d)}},
aYB(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kD(0,e)
for(v=B.Y(r),r=new B.pO(r,r.z6(),v.j("pO<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kD(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1M(f.$1(t))},
bsY(d,e){this.aYB(0,d,new A.e0M(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsY(u[v],d)},
dGD(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8E(e.b_E(s.c).bNl(0,s),d,t.y.a)
t.z=s
t.Me(0)}},
bF4(d,e,f){var w=this.aRc(f.rB(0,e),f)
this.cvA(w,d)
this.brS(w,d)},
cvA(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjq(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYB(0,w[u],new A.e0K())
break
case 3:for(w=d.bjq(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYB(0,w[u],new A.e0L())
break
case 1:case 0:return}},
brS(d,e){var w,v
for(w=d.gc3O(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsY(v.gt(v),e)}}
A.e0Q.prototype={
bjq(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aCc(0,r,s))continue
q=u.h(0,t.kD(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3O(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pO(p,p.z6(),w.j("pO<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aCc(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aX3(n,s,r,t,t-5))q.aX4(n,s,r,t,t+2)}return new B.M(o,new A.e0R(n),B.Y(o).j("M<cq.E>"))},
gdHm(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
for(w=m.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aCc(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kD(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aX3(l,o,n,q,q-5))m.aX4(l,o,n,q,q+2)}}return l},
aX3(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.up(u,w,v),s=this.a.h(0,this.e.kD(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aX3(d,w,v,u,h)
return!1},
aX4(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hM6[q]
o=u+p.a
p=t+p.b
n=new A.up(w,o,p)
m=s.h(0,r.kD(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aX4(d,o,p,w,h)}}}
A.aYT.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYT&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YW(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFo.prototype={
a8(){return"RetinaMode."+this.b}}
A.cS0.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYU.prototype={
N(){var w=null,v=x.m
return new A.bd_(new A.e0J(B.l0(v),B.mh(w,w,w,v,x.K),D.lyw),w,w)}}
A.bd_.prototype={
dez(){return},
gGF(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJ4(w.gGF())
w.dez()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1Y(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1Y(w,D.lJA)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bJ2(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ec(new B.mI(new A.iBL(),new B.kv(w,t),t.j("mI<dW.T,Hl>"))).l3(q.gcSE())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGF()
q.a.toString
r=w.baV(v.a,t,p)}else r=!0
if(r){w=q.gGF()
q.a.toString
q.f=A.kEE(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGF()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJ5(v.a,q.gGF(),B.I(x.S,x.i))
r=!0}if(r)q.boL(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJ4(q.gGF())
w=q.f
w===$&&B.c()
v=q.gGF()
q.a.toString
u=w.baV(w.a,v,null)
if(u){w=q.f
v=q.gGF()
q.a.toString
q.f=A.kEE(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGF()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJ5(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mw(u,!q.e.dh1(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajG.kv(C.m,C.m)){w=q.a
w.toString
q.e.dGD(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cs)
w=q.c
w.toString
w=A.a1Y(w,D.yh)
w=w==null?null:w.a
w.toString
q.boL(w)}else{q.a.toString
if(!D.Hf.G(0,D.Hf))q.e.dLq(D.Hf)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cs)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cbb()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1Y(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aV6(C.e.a_(o)))return C.a4
w=q.aoq(o)
v=q.f
v===$&&B.c()
u=v.b_E(w)
v=q.r
v===$&&B.c()
t=v.bAX(n,w)
v=q.e
v.bD8(t,u,new A.iBI(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bZ_(t)
v=B.T(o).j("a1<1,K0>")
r=B.E(new B.a1(o,new A.iBJ(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iBK(w))
return new A.awm(new B.jf(C.e0,p,C.ew,C.v,r,p),p)},
bhu(d,e,f){var w,v,u,t=this,s=new B.ca($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNl(0,d)
v=t.a
v.toString
u=r.b8E(w,v,s)
t.a.toString
return A.lhb(new B.dn(s,x.h),d,null,u,new A.iBC(t,e),t.gcSC(),D.Hf,t)},
cSF(d){var w,v,u=this,t=u.aoq(d.ga33(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_Z(w,w.d,t,d.ga33(0))
s=u.aV6(t)
if(!s)u.boO(v,!0)
u.a.toString
u.e.bF4(D.Cs,3,v)},
boL(d){var w,v=this,u=v.aoq(d.e),t=v.r
t===$&&B.c()
w=t.bAX(d,u)
if(!v.aV6(u))v.boO(w,!0)
v.a.toString
v.e.bF4(D.Cs,Math.max(1,2),w)},
boO(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_E(d.a)
t=r.e.bD8(w,u,new A.iBD(r,u,!0))
v=w.b
C.b.a3(t,new A.iBE(A.kjv(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Me(0)},
aoq(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSD(d,e,f){B.a6T().$1(J.cc(e))
this.a.toString},
cYE(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdh0())return
w.a.toString
D.Hf.a2W(new A.iBF(w),new A.iBG(w))},
brT(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1Y(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_Z(w,w.d,t.aoq(v),v)
v=t.e
t.a.toString
v.brS(v.aRc(u.rB(0,Math.max(1,2)),u),D.Cs)
t.k(new A.iBH())},
aV6(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bg2.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bJ3.prototype={
F(){},
dEL(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hcG[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kaH?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kU7(),new A.e14(t),null)},
bYZ(d,e){return null}}
A.cwc.prototype={}
A.bQ7.prototype={}
A.cLi.prototype={}
A.hDQ.prototype={
L(d,e){this.a.push(e)
this.b=this.b+J.aJ(e)},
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
A.VT.prototype={
I1(d,e){var w=null,v=B.yc(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMZ(d,new B.Fa(v,u.j("Fa<1>")),e)
t.hL(new A.dpD(v),new A.dpE(v),x.H)
return B.aSp(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpF(this,d),1)},
xn(d,e,f,g){return this.cN_(d,e,f,g)},
cMZ(d,e,f){return this.xn(d,e,f,!1)},
cN_(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dpz(c9)
c3=new A.dpy(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpB(c1,r,d0)
o=null
a9=A.l3a()
n=a9
m=new A.dpx(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.T0()
a6=!new B.A(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.T0()),$async$xn)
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
h=o==null?null:B.T0().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_t[B.e4(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jz[B.z(b0)-1]
b4=C.h.q(B.u(b0))
b5=B.dy(b0)<=9?" 0":" "
b6=C.h.q(B.dy(b0))
b7=B.er(b0)<=9?":0":":"
b8=C.h.q(B.er(b0))
b9=B.x7(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x7(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.T0().c
e=null
if(f!=null){e=f
J.bn(i,"if-none-match",e)}i=i}w=14
return B.e(p.$1$additionalHeaders(i),$async$xn)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eN()
t=18
c8=a0
w=21
return B.e(c3.$1(B.T0()),$async$xn)
case 21:c8.sly(d5)
t=4
w=20
break
case 18:t=17
c5=s.pop()
l=!0
w=22
return B.e(p.$0(),$async$xn)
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
return B.e(c3.$1(k),$async$xn)
case 25:i=d5
u=i
w=1
break
case 24:i=J.aJ(k)
if(i===0){i=B.kBn(j.b,c1.a)
throw B.K(i)}c2.$0()
t=27
w=30
return B.e(c3.$1(k),$async$xn)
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
B.UC(new B.af2("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Ry?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kr4()),$async$xn)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Uc?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kr4()),$async$xn)
case 40:u=d5
w=1
break
case 39:if(d2||r.b==null)throw c7
u=r.xn(c9,d0,d1,!0)
w=1
break
w=36
break
case 37:c2.$0()
if(d2||r.b==null)throw c7
u=r.xn(c9,d0,d1,!0)
w=1
break
case 36:case 32:w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$xn,v)},
Ic(d){return new B.is(this,x.ap)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.VT&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dpG.prototype={
b8E(d,e,f){var w=this,v=w.dEL(e.c,d,e),u=w.bYZ(d,e)
return new A.VT(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c84()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e15.prototype={}
A.bqP.prototype={
gLn(){return D.bQg}}
A.asS.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asS(w.bF9(0,new B.mU(v.a-e,v.b-e,u)).bF9(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dyl(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqP(this.a)
w=x.D
v=v.b
return new A.asS(A.d9X(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dym(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqP(this.a)
w=x.D
v=v.b
return new A.asS(A.d9X(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aCc(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cLk(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aCc(0,e,!1)},
gLn(){return new B.iM(this.dlC(),x.bz)},
dlC(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLn(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.up(r,n,q),1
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
A.bJ4.prototype={
b_Z(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aKc(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kxK(B.v6(w.bb(0,v.Lc(0,C.ab)),w.aO(0,v.Lc(0,C.ab))),this.a,f)},
bAX(d,e){return this.b_Z(d,null,e,null)}}
A.ajs.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajs&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bJ5.prototype={
c_e(d,e){return this.d.b9(0,e,new A.e16(this,d,e))}}
A.Hl.prototype={
ga33(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VF.prototype={
cmv(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiR(),m=o.e,l=o.N_(new B.ad(n.a,n.d),m)
n=o.gaiR()
w=o.N_(new B.ad(n.c,n.b),m)
v=o.aKb(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kig(t,q,r,u)}p=o.N_(o.gaiR().geb(),m)
n=o.gaiR()
return A.la7(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.laC(w.f,w.r):v},
gaGV(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dMf(d){var w=this
if(d.G(0,w.r))return w
return A.di3(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dMh(d){var w=this
if(d===w.f)return w
return A.di3(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dMg(d){var w=this
if(D.OK===w.a)return w
return A.di3(w.d,D.OK,null,null,w.r,w.f,w.w,w.e)},
bNj(d,e){var w=this,v=w.cf3(d)
return A.di3(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cf3(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u7(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Sk(d,w)},
aiZ(d){return this.ys(d,null)},
N_(d,e){var w=e==null?this.e:e
return this.a.bJh(d,w)},
ajM(d){return this.N_(d,null)},
aKb(d){var w=this,v=d==null,u=w.ys(D.aL8,v?w.e:d)
return 2*Math.abs(w.ys(D.aeG,v?w.e:d).a-u.a)},
b9r(){return this.aKb(null)},
aKc(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiR(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aKc(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.azl(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLA(d,e,f){var w=f?-1:1,v=B.lT(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h9(v,e)},
bLz(d,e){return this.bLA(d,e,!0)},
bBq(d){return C.e.ah(d,-1/0,1/0)},
bJg(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.ax_(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aKb(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.N_(new B.ad(r,t.b),v)},
aio(d){return this.bJg(d,null)},
bFL(d,e){var w=this,v=A.ax_(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aKc(e,w.e))
return w.ajM(w.aiZ(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VF&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cx2.prototype={}
A.eaB.prototype={}
A.cx3.prototype={}
A.cVi.prototype={
dv0(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czA(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cVk(r,d),w),new A.cVl(d),v),v.j("ak.E"))
u=A.kjS(q)
t=o.bb(0,p).jg(0,2)
return d.bNj(d.N_(A.ax_(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czA(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sk(r,u))}w=x._
l=B.E(new B.a1(l,new A.cVj(d),w),w.j("ak.E"))
q=A.kjS(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRB.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.he("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4F(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().N_(q.gdY().bLz(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNj(v,q.gdY().bBq(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5z(u,t.b,t.c))
r=A.laD(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mo(d,e,f,g){return this.b4F(d,e,f,null,C.ab,g)},
dBZ(d,e,f,g,h){return this.b4F(d,e,f,null,g,h)},
bLB(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dMh(d)
u.gdY()
v=u.a
u.cv(0,new A.a5z(w,v.b,v.c))
u.pk(new A.bxa(f,g,u.gdY()))
return!0},
b6C(d,e,f){return this.bLB(d,e,null,f)},
dBU(d,e,f,g,h,i){return new B.c4f(this.b4F(d,e,!0,null,h,i),this.bLB(f,!0,null,i))},
c1S(d){var w,v=this
if(!d.G(0,D.bwO)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5z(v.gdY().dMf(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dMg(e)
if(o==null)o=A.kAP(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhd(u)
if((w&2)===0)q.JA(D.a0a)
if((w&16)!==0)q.Jz(D.a0a)
t=q.bl8(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRH(D.a0a,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRG(D.a0a,p.gdY()))}p=$.iK.kW$
p===$&&B.c()
w=q.gb1m()
p.ajj(w)
p=$.iK.kW$
p===$&&B.c()
p.aAY(w)
if(!D.r8.G(0,D.r8)){q.bip()
q.bnx()}}r.cv(0,new A.a5z(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajH&&d instanceof A.aRF){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBO(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kc()}}
A.a5z.prototype={}
A.aen.prototype={
i1(d){return this.w!==d.w},
a2H(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.am1)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVD.prototype={}
A.am1.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGL.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGJ.prototype={}
A.bvF.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvF)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lDm(),C.bK,C.d5,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bwf.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8A,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwf
else w=!0
return w}}
A.awb.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.awb)if(D.T5.G(0,D.T5))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OK,D.T5,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRY,null,!1,this.dx,C.ka])}}
A.aOY.prototype={
N(){return new A.bW_(null,null,null)}}
A.bW_.prototype={
ap(){this.caf()
this.d4V()
$.bu.T$.push(new A.fCQ(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cag()},
D(d){var w,v=this,u=null
v.NT(d)
v.a.toString
w=B.a([B.Wh(0,B.PM(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Cr(B.lR(new A.fCP(v,B.Ii(new B.jf(C.e0,u,C.ew,C.v,w,u),C.v,u))),u)},
dcN(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1S(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bu.T$.push(new A.fCN(this,w,v,d))}},
gFp(){this.a.toString
return!1},
d4V(){var w=null,v=this.a.d,u=A.kAP(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRB(new B.mW(w,w,x.f2),new A.a5z(u,v,t),$.a2())
t.fP()
t.hP$.L(0,v.gcBN())
this.e=v}}
A.bfa.prototype={
ap(){this.az()
this.a.toString},
ne(){var w=this.oq$
if(w!=null){w.bo()
w.kc()
this.oq$=null}this.x9()}}
A.bfb.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bvD.prototype={
bF9(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvD(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqZ.prototype={
b8Y(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dr_(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tS.MY(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.coS.prototype={
bC(){var w=this.c6f(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.coR.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cWu.prototype={
bC(){var w=D.bPN.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwR.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFp.prototype={
ld(d,e){return this.c0j(0,e)},
c0j(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aY4(b3.a0F(),B.a([],x.b5),B.aH(x.er),new A.btr(new B.dn(new B.ca($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQk()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQk()
if(j==null)j=x.x.a(j)
j.np(new A.dN9(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.leT(f)
throw B.K(a2)}a2=J.l1M(b0)
l=null
if(m){l=b3.gQk()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQk()
a4=A.l1Q(g,f,j==null?d.a(j):j)}else a4=A.lgo(g,f)
a3=b3.gaCf()
a4.ao0()
a4.c=a3
a4.ao0()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.ao0()
a4.f=a3
a4.ao0()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("Fa<1>")
a6=new B.Fa(a3,a5)
a7=new B.Fa(a3,a5)
a2.a.adZ(a6.gqj(a6),new B.Fa(a3,a5).gBW(),a7.geQ(a7),!0)
w=9
return B.e(e.ld(0,a4),$async$ld)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.Ry?10:12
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
A.a6s(a2,a3)
if(a1.b(A.a6s(a2,a3)))a2=A.a6s(a2,a3)
else{A.a6s(a2,a3)
A.a6s(a2,a3)
A.a6s(a2,a3)
a5=new B.ca($.cr,a0)
A.a6s(a2,a3)
a5.a=8
a5.c=A.a6s(a2,a3)
a2=a5}w=16
return B.e(a2,$async$ld)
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
A.a6r(a2)
if(a1.b(A.a6r(a2)))a2=A.a6r(a2)
else{A.a6r(a2)
A.a6r(a2)
A.a6r(a2)
a3=new B.ca($.cr,a0)
A.a6r(a2)
a3.a=8
a3.c=A.a6r(a2)
a2=a3}w=22
return B.e(a2,$async$ld)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dNa(),null,null,null).b4(0).hh(new A.dNb())
case 18:w=23
return B.e(B.Ae(A.kIx(q),null,i),$async$ld)
case 23:a2=new B.ca($.cr,k)
a2.a=8
w=24
return B.e(a2,$async$ld)
case 24:++q
w=3
break
case 4:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$ld,v)},
bB(d){return this.a.bB(0)}}
A.bHQ.prototype={
a0F(){this.aLe()
var w=this.x
return new B.Py(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjL.prototype={
gQk(){return this.CW}}
A.bNG.prototype={}
A.u7.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z8(w,null).m(this.a)+", longitude:"+B.z8(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u7&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(up)","bG(ki8)","bG(Ql)","~(aBa)","C(ajy)","Q(wb)","~(zT)","wb(up)","~(X6)","akQ(C)","~(H2)","~(xY)","~(ai6)","~(ai7)","~(a3l)","~(at,el)","~(JV)","xT(kN,r_)","~([@])","~(@)","~(Eu)","Q(r_)","akR()","~(H0)","~(wU,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qL(Ql)","C(ki8)","C(Ql)","~(We)","~(N6)","dq(r)","~(Hl)","~(wb,at,el?)","Hl(r0)","~(H1)","K0(ajs)","r(K0,K0)","~(up)","r(wb,wb)","~(Hl,mz<Hl>)","ad(u7)","aeo(B,bY)","aen(B,awb,VF)","amG<0^>(eU<0^>,eU<0^>)<de>","aF5(eU<ad>,eU<ad>)","C(C,VF)","Q(a_2)","Q(at,el)","up(wb)"])
A.jsc.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jVv.prototype={
$1(d){return d.a},
$S:z+6}
A.jVw.prototype={
$1(d){return d.a},
$S:z+6}
A.jVx.prototype={
$1(d){return d.b},
$S:z+6}
A.jVy.prototype={
$1(d){return d.b},
$S:z+6}
A.iV3.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iV4.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iV6.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iV7.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iV2.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a1,w,w,!0,w,w,new A.iV0(d),w,w),B.aY(C.fN,w,new A.iV1(d),w)],x.p),w,w,w,D.lrG)},
$S:6}
A.iV0.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iV1.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iV5.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iVd.prototype={
$1(d){var w=this.a
return w.k(new A.iVc(w,d))},
$S:5}
A.iVc.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iVe.prototype={
$1(d){return this.a.k(new A.iVb())},
$S:3}
A.iVb.prototype={
$0(){},
$S:0}
A.iVf.prototype={
$1(d){var w=this.a
return w.k(new A.iVa(w,d))},
$S:5575}
A.iVa.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iVg.prototype={
$0(){var w=this.a
return w.k(new A.iV9(w,this.b))},
$S:0}
A.iV9.prototype={
$0(){return C.b.cc(this.a.ay,this.b)},
$S:0}
A.iVh.prototype={
$0(){var w=this.a
return w.k(new A.iV8(w))},
$S:0}
A.iV8.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bbb(u,t,v))},
$S:0}
A.i2a.prototype={
$0(){var w=this.a
return w.k(new A.i29(w))},
$S:0}
A.i29.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i2d.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5576}
A.iVj.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iVk.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iVq.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iVr.prototype={
$1(d){var w=this.a
return w.k(new A.iVp(w,d))},
$S:907}
A.iVp.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iVs.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iVo())},
$S:136}
A.iVo.prototype={
$0(){},
$S:0}
A.iVt.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iVl.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iVm.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iVn.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iVi.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iVw.prototype={
$1(d){var w=this.a
return w.k(new A.iVv(w,d))},
$S:5}
A.iVv.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iVx.prototype={
$0(){var w=this.a
return w.k(new A.iVu(w))},
$S:0}
A.iVu.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cXl.prototype={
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
A.cXm.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:70}
A.dYh.prototype={
$0(){return this.a.d89(this.b)},
$S:0}
A.dYg.prototype={
$1(d){return d.ga15()},
$S(){return this.a.$ti.j("Q(CF<1>)")}}
A.dDR.prototype={
$1(d){var w,v,u=this,t=u.a.a1R(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:896}
A.diw.prototype={
$0(){},
$S:0}
A.di6.prototype={
$0(){return B.X7(this.a,-1,null)},
$S:592}
A.di7.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiA()
d.T=u
d.aL=w.gcFc()
d.aP=v.gEX()
d.bj=v.gb5b()
d.bn=u},
$S:594}
A.di8.prototype={
$0(){return B.aec(this.a,null,null)},
$S:508}
A.di9.prototype={
$1(d){d.p2=this.a.d.gCy()},
$S:506}
A.dia.prototype={
$0(){return B.ebE(this.a,null)},
$S:596}
A.dib.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di5()},
$S:593}
A.di5.prototype={
$1(d){},
$S:74}
A.dic.prototype={
$0(){return B.aPT(this.a,null)},
$S:501}
A.did.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di4()},
$S:495}
A.di4.prototype={
$1(d){},
$S:74}
A.die.prototype={
$0(){return B.kDD(this.a,null)},
$S:1019}
A.dif.prototype={
$1(d){var w=this.a
d.ax=w.gcGd()
d.ay=w.gcGf()
d.ch=w.gcGb()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1018}
A.div.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFL(d.gj9(),v)
t.JA(D.a0b)
t.Jz(D.a0b)
t.a.d.Mo(u,v,!0,D.a0b)},
$S:616}
A.dis.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.diu(d,this.a,f)
d.fP()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.dit(d,w,f),x.P)},
$S:5577}
A.diu.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.dit.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dip.prototype={
$0(){var w,v=this.a.gP6(),u=this.b.a
A:{C.anf.G(0,u)
C.an8.G(0,u)
C.ane.G(0,u)
C.an9.G(0,u)
w=C.FI.G(0,u)
if(w){w=C.FI
break A}w=C.FG.G(0,u)
if(w){w=C.FG
break A}w=C.FH.G(0,u)
if(w){w=C.FH
break A}w=C.FF.G(0,u)
if(w){w=C.FF
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:902}
A.diq.prototype={
$0(){var w=this.a.gaTs().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:902}
A.dir.prototype={
$0(){var w=this.a.gaTr().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:902}
A.dil.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kke(new B.bH(d,w),1,w.j("F.E")).I(0,A.kGM(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.din(f,g),g.j("eU<0>"))
w=new A.dim(e,v)
v.b0(0,w)
return new A.dio(v,w)},
$S:5579}
A.din.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kGM(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.dim.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dio.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dii.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzM(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjW()).bg(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bg(0,5)
m=l.a.d
k=m.gdY()
v=m.gdY()
u=m.gdY()
t=v.d
s=v.e
r=v.ys(t,s).bb(0,v.r.pt(C.ab))
q=v.a
p=q.Sk(u.d,s)
o=q.Sk(t,s)
v=(v.f!==0?v.bLA(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sk(k.d,u)
p=o.bb(0,n)
m.Mo(v.bJh(k.f!==0?k.bLz(o,p):p,u),l.a.d.gdY().e,!0,D.a0c)},
$S:288}
A.dij.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mo(w.gdY().d,w.gdY().e+v,!0,D.a0c)},
$S:1059}
A.dik.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6C(w.gdY().f+v,!0,D.a0c)},
$S:1059}
A.dih.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8A,C.yV,1,t,s)
w.fP()
q=w.jd$
q.b=!0
q.a.push(new A.dig(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c62([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.dig.prototype={
$1(d){if(d.gvA())this.a.e0(0)
if(d===C.dK)this.a.a28(0)},
$S:69}
A.iyw.prototype={
$1(d){return d instanceof B.NC},
$S:66}
A.hq2.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5P(w)},
$S:896}
A.hq3.prototype={
$0(){return new B.iM(this.bPy(),x.Q)},
bPy(){var w=this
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
a1=D.tS.MY(0,a0.a,a0.b,o)
a2=new A.hq4(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5581}
A.hq4.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q2(B.v6(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5582}
A.hKo.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8Y(o.b.b,d).a
v=o.c.b
if(!n.bA_(w,v))return D.a52
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kNY(s,t,q.a,q.b,p.a,p.b)<=m)return D.a50}return D.a51},
$S:z+11}
A.hKq.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2y$
if(w==null)w=C.cO
$.bU()
r.c.oe(w,B.cl())}w=r.c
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
A.hKp.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8Y(n.c.b,d).a
v=B.eN()
l=n.d
v.sly(l.b)
if(!m.bA_(w,v.c2()))return D.a52
u=l.gbL7()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.Hi.G(0,D.Hi)
$.bU()
q=B.cl()
q.c=v.c2()
q.d=C.vk
q.e=C.Gm
q.b=C.db
q.a=C.jk
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dWH(w,!1,l,m,D.bkn,s)
o.ccO(m,!1,w,D.bkn,l,s)
o.dfV(p)}return D.a51},
$S:z+11}
A.hKl.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hKm.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hKk.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hKn.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cST.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDQ.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5583}
A.dWI.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjX(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iBM.prototype={
$0(){},
$S:0}
A.iBN.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kjP(C.aa,w,w,w,w,C.oJ,C.auf,w,u,!1,!1,!1,v.a.c.b,C.q8,1,w)},
$S:5584}
A.efl.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bYt(t)
r.toString
u=u.b
w=C.e.f8(s.Sk(new A.u7(0,-180),t).a/u)
v=C.e.f3(s.Sk(new A.u7(0,180),t).a/u)
return new A.akR(A.kxK(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0W.prototype={
$1(d){return null},
$S:z+3}
A.e0V.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0Z.prototype={
$1(d){return this.a.c?d.gdO(d):0},
$S:z+31}
A.e0Y.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e13.prototype={
$1(d){this.b.dMc(new A.e1_(this.a))},
$S:z+3}
A.e1_.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e12.prototype={
$1(d){var w=this.a
this.b.a2W(new A.e10(w),new A.e11(w))},
$S:z+4}
A.e11.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e10.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0U.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0T.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0S(w),x.P)},
$S:z+4}
A.e0S.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0X.prototype={
$1(d){B.a6T().$1(J.cc(d))
return!1},
$S:826}
A.e0N.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0O.prototype={
$1(d){return d.e},
$S:z+53}
A.e0P.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0M.prototype={
$1(d){return d.Q&&this.a!==D.Cs},
$S:z+7}
A.e0K.prototype={
$1(d){return!0},
$S:z+7}
A.e0L.prototype={
$1(d){return!0},
$S:z+7}
A.e0R.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iBL.prototype={
$1(d){return new A.Hl(d)},
$S:z+38}
A.iBI.prototype={
$1(d){return this.a.bhu(d,!1,this.b)},
$S:z+9}
A.iBJ.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_e(w.e,u.c)
w=w.gaGV()
t.a.toString
return new A.K0(v,null,s,w,u,new A.aYT(v,u))},
$S:z+40}
A.iBK.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iBC.prototype={
$1(d){if(this.b)this.a.cYE(d)},
$S:z+42}
A.iBD.prototype={
$1(d){return this.a.bhu(d,this.c,this.b)},
$S:z+9}
A.iBE.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kjv(d.e).bb(0,w).gzM(),A.kjv(e.e).bb(0,w).gzM())},
$S:z+43}
A.iBG.prototype={
$1(d){this.a.brT()},
$S:z+3}
A.iBF.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYF())},
$S:z+4}
A.iBH.prototype={
$0(){},
$S:0}
A.e14.prototype={
$1(d){var w,v=d.ow(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cN("Missing value for placeholder: {"+B.d(d.ow(1))+"}",null))},
$S:82}
A.jle.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ci(s)
r.d.pu(w,v)
J.kfx(r.e.c2())
return}},
$S:865}
A.jlf.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpD.prototype={
$1(d){this.a.bB(0)
return null},
$S:1058}
A.dpE.prototype={
$1(d){this.a.bB(0)
return null},
$S:111}
A.dpF.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A5("URL",v.a,!0,C.kK,w,w,w,C.iw,!1,!0,!0,C.vN,w,u),B.A5("Fallback URL",v.b,!0,C.kK,w,w,w,C.iw,!1,!0,!0,C.vN,w,u),B.A5("Current provider",this.b,!0,C.kK,w,w,w,C.iw,!1,!0,!0,C.vN,w,x.fK)],x.bw)},
$S:165}
A.dpz.prototype={
$0(){return B.qE(new A.dpA(this.a))},
$S:0}
A.dpA.prototype={
$0(){var w=$.v1.EG$
w===$&&B.c()
return w.aDJ(this.a)},
$S:0}
A.dpy.prototype={
$1(d){return B.av8(d).bU(this.a,x.E)},
$S:5585}
A.dpB.prototype={
bNY(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kfL("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lxA(s,new A.dpC(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3w(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNY(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5586}
A.dpC.prototype={
$2(d,e){this.a.a.L(0,new A.IP(d,e))
return null},
$S:5587}
A.dpx.prototype={
$2$bytes$headers(d,e){return},
$S:5588}
A.cLk.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5589}
A.e16.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:130}
A.e17.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRK||w instanceof A.aRJ||w instanceof A.aRE))e.a.ph(0,d)},
$S:z+44}
A.cVk.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cVl.prototype={
$1(d){return A.ax_(d,-(this.a.f*0.017453292519943295))},
$S:306}
A.cVj.prototype={
$1(d){return A.ax_(d,-(this.a.f*0.017453292519943295))},
$S:306}
A.fCQ.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCP.prototype={
$2(d,e){var w,v=this.a
v.dcN(e)
w=v.e
w===$&&B.c()
return new A.aeo(new A.fCO(v,this.b),w,null)},
$S:z+46}
A.fCO.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aen(new A.cVD(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCN.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bx9(D.i0X,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cf(v,C.eJ,x.w).w.a.G(0,C.bC))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dv0(w.gdY())
w.dBZ(t.d,t.e,!1,C.ab,D.ajH)}}},
$S:17}
A.dr_.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.ON.b9q(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tS.MY(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C8(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:130}
A.dN9.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dNa.prototype={
$1(d){},
$S:865}
A.dNb.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6s.prototype
w.c8H=w.F
w=A.brm.prototype
w.c5x=w.bQ
w=A.a2U.prototype
w.c6I=w.D
w=A.bg2.prototype
w.cbb=w.F
w=A.bJ3.prototype
w.c84=w.F
w=A.bfa.prototype
w.caf=w.ap
w=A.bfb.prototype
w.cag=w.F
w=A.bwR.prototype
w.c6f=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bev.prototype,"gdeT","Zs",1)
v(o,"gdeS","aeM",1)
w(o,"gcXb","abQ",1)
v(o=A.bew.prototype,"gdeU","aeO",1)
u(o,"gcRR","cRS",22)
w(o,"gcxf","a7Q",1)
w(o=A.aY4.prototype,"gd8g","d8h",0)
w(o,"gd8i","d8j",0)
w(o,"gd8k","d8l",0)
u(o,"gd8a","d8b",29)
t(o,"gd8e","d8f",17)
w(o,"gd8c","d8d",0)
s(A,"lEZ",2,null,["$1$2","$2"],["kGV",function(d,e){return A.kGV(d,e,x.C)}],48,0)
r(A,"lF_","ll3",49)
u(A.ame.prototype,"gboW","cNP",8)
w(o=A.aRL.prototype,"gbJw","dD4",0)
u(o,"gb1m","dpR",23)
u(o,"gcRH","cRI",25)
u(o,"gcRP","cRQ",12)
u(o,"gcRF","cRG",33)
u(o,"gcRJ","cRK",34)
u(o,"gcRL","cRM",39)
u(o,"gcRN","cRO",13)
u(o,"gcGd","cGe",14)
u(o,"gcGf","cGg",15)
u(o,"gcGb","cGc",16)
u(o,"gcNN","cNO",5)
u(o,"gcGp","cGq",5)
u(o,"gcDZ","cE_",5)
u(o,"gcCJ","cCK",5)
u(o,"gcss","cst",8)
w(o,"gcCL","cCM",0)
u(o,"gcFc","cFd",18)
w(o,"gcD7","cD8",0)
w(o,"gd0F","axp",0)
u(o,"gcxR","cxS",8)
t(o,"gcRq","cRr",19)
q(o=A.bcH.prototype,"gd7R",0,0,function(){return[null]},["$1","$0"],["bvu","bvt"],20,0,0)
u(o,"gcXP","cXQ",21)
u(o,"gcSs","cSt",10)
w(o=A.bCR.prototype,"gEX","dDp",0)
w(o,"gb5b","b5c",0)
w(o,"gCy","dD3",0)
u(o,"gaiA","SC",10)
w(A.bd0.prototype,"gbqi","cSB",0)
u(o=A.akR.prototype,"gdf0","df1",2)
u(o,"gdf2","df3",2)
u(o,"gdf4","df5",2)
t(o=A.wb.prototype,"gcRm","cRn",26)
t(o,"gcRl","bq8",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1M","F"],28,0,0)
u(o=A.bd_.prototype,"gcSE","cSF",36)
q(o,"gcSC",0,3,null,["$3"],["cSD"],37,0,0)
w(o,"gcYF","brT",0)
w(o=A.aRB.prototype,"gcBN","cBO",0)
w(o,"gix","F",0)
r(A,"lDm","kA1",50)
p(A,"mcV","a6r",51)
r(A,"mcW","a6s",52)
p(A,"mcU","kIx",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajy,A.bbb,A.btr,A.aNm,A.aCr,A.aY4,A.bXL,A.cFP,A.dDP,A.iHm,A.aR5,A.r0,A.ame,A.bCR,A.aBa,A.bxe,A.b7W,A.bfH,A.brm,A.aPL,A.bue,A.a2U,A.hIS,A.ec0,A.bHZ,A.e0G,A.e0H,A.bJ2,A.e0I,A.e0J,A.e0Q,A.bJ3,A.bQ7,A.cLi,A.e15,A.bJ4,A.ajs,A.bJ5,A.Hl,A.VF,A.cx2,A.cx3,A.a5z,A.cVD,A.cGJ,A.bvF,A.bwf,A.awb,A.bvD,A.dqZ,A.bwR,A.coR,A.cWu,A.u7])
u(B.mN,[A.jsc,A.jVv,A.jVw,A.jVx,A.jVy,A.iV3,A.iV2,A.iVd,A.iVe,A.iVf,A.i2d,A.iVr,A.iVs,A.iVi,A.iVw,A.cXl,A.dYg,A.dDR,A.di7,A.di9,A.dib,A.di5,A.did,A.di4,A.dif,A.div,A.dis,A.dit,A.dil,A.dii,A.dij,A.dik,A.dih,A.dig,A.iyw,A.hq2,A.hq4,A.hKo,A.hKp,A.dDQ,A.e0W,A.e0V,A.e0Z,A.e0Y,A.e13,A.e1_,A.e12,A.e11,A.e10,A.e0U,A.e0T,A.e0S,A.e0X,A.e0N,A.e0O,A.e0P,A.e0M,A.e0K,A.e0L,A.e0R,A.iBL,A.iBI,A.iBJ,A.iBC,A.iBD,A.iBG,A.iBF,A.e14,A.jle,A.dpD,A.dpE,A.dpy,A.dpB,A.dpx,A.cLk,A.cVk,A.cVl,A.cVj,A.fCQ,A.fCO,A.fCN,A.dNa,A.dNb])
u(B.tX,[A.a4N,A.a4O])
u(B.uH,[A.bev,A.bew])
u(B.p0,[A.iV4,A.iV6,A.iV7,A.iV0,A.iV1,A.iV5,A.iVc,A.iVb,A.iVa,A.iVg,A.iV9,A.iVh,A.iV8,A.i2a,A.i29,A.iVj,A.iVk,A.iVq,A.iVp,A.iVo,A.iVt,A.iVl,A.iVm,A.iVn,A.iVv,A.iVx,A.iVu,A.dYh,A.diw,A.di6,A.di8,A.dia,A.dic,A.die,A.diu,A.dip,A.diq,A.dir,A.dim,A.dio,A.hq3,A.hKq,A.hKl,A.hKm,A.hKk,A.hKn,A.cST,A.dWI,A.iBM,A.efl,A.iBH,A.jlf,A.dpF,A.dpz,A.dpA,A.e16,A.dr_,A.dN9])
u(B.U,[A.azK,A.aeo,A.aUk,A.aRO,A.bD5,A.K0,A.aYU,A.aOY])
u(B.ac,[A.c7z,A.b6s,A.bcH,A.bZM,A.bfC,A.bd0,A.bg2,A.bfa])
u(B.a_I,[A.c7E,A.bfD])
u(B.qQ,[A.cXm,A.din,A.iBN,A.iBK,A.iBE,A.dpC,A.e17,A.fCP])
t(A.IP,A.bXL)
t(A.cFQ,A.cFP)
t(A.cRs,A.cFQ)
t(A.dXb,A.dDP)
t(A.aR6,B.dG)
u(B.alZ,[A.ub,A.akQ,A.dtN,A.bFo,A.cS0,A.am1,A.cGL])
u(A.r0,[A.bxc,A.aRK,A.aRJ,A.aRE,A.awa,A.aRG,A.bx7,A.bx8,A.aRD,A.bx5,A.aRC,A.aRI,A.aRH])
u(A.bxc,[A.aRF,A.bx6,A.bx4,A.bxb,A.bxa,A.bx9])
u(B.a9b,[A.bfy,A.cfq,A.bfi])
t(A.amG,A.bfy)
t(A.aF5,A.cfq)
t(A.b5f,A.bfi)
t(A.aRL,A.b6s)
u(B.av,[A.bGM,A.awm])
t(A.bfE,A.bfD)
t(A.b7V,A.bfE)
t(A.agJ,A.b7W)
t(A.agK,A.bD5)
t(A.b7U,A.bfC)
t(A.F6,A.bfH)
t(A.dWH,A.hIS)
t(A.efk,A.e0G)
t(A.akR,A.e0H)
t(A.up,B.mU)
t(A.Ql,A.e0I)
t(A.wb,B.rt)
t(A.aYT,B.Cb)
t(A.bd_,A.bg2)
t(A.cwc,A.bQ7)
t(A.hDQ,B.aqQ)
t(A.VT,B.uU)
t(A.dpG,A.bJ3)
u(A.e15,[A.bqP,A.asS])
t(A.eaB,A.cx2)
t(A.cVi,A.cx3)
t(A.aRB,B.f0)
t(A.aen,B.wV)
t(A.bfb,A.bfa)
t(A.bW_,A.bfb)
t(A.coS,A.bwR)
t(A.bFp,B.aqA)
t(A.bHQ,B.aKl)
t(A.bNG,A.bHQ)
t(A.bjL,A.bNG)
w(A.bXL,B.dL)
v(A.b6s,B.m7)
w(A.bfi,A.ame)
w(A.bfy,A.ame)
w(A.cfq,A.ame)
w(A.b7W,A.aPL)
v(A.bfC,A.a2U)
w(A.bfD,A.bue)
w(A.bfE,A.brm)
w(A.bfH,A.aPL)
v(A.bg2,B.m7)
w(A.bQ7,A.cLi)
v(A.bfa,B.Ln)
v(A.bfb,B.m7)
w(A.bNG,B.Zv)})()
B.pq(b.typeUniverse,JSON.parse('{"azK":{"U":[],"q":[],"w":[]},"a4N":{"U":[],"q":[],"w":[]},"bev":{"ac":["a4N"]},"c7z":{"ac":["azK"]},"c7E":{"cH":[]},"a4O":{"U":[],"q":[],"w":[]},"bew":{"ac":["a4O"]},"aNm":{"dMT":["0&"]},"aCr":{"dMT":["1"]},"aR6":{"dG":["u7"],"dx":["u7"],"dx.T":"u7","dG.T":"u7"},"bxc":{"r0":[]},"aRK":{"r0":[]},"aRJ":{"r0":[]},"aRE":{"r0":[]},"aRF":{"r0":[]},"awa":{"r0":[]},"aRG":{"r0":[]},"bx6":{"r0":[]},"bx7":{"r0":[]},"bx8":{"r0":[]},"aRD":{"r0":[]},"bx4":{"r0":[]},"bxb":{"r0":[]},"bx5":{"r0":[]},"aRC":{"r0":[]},"bxa":{"r0":[]},"aRI":{"r0":[]},"aRH":{"r0":[]},"bx9":{"r0":[]},"amG":{"eU":["1"],"cH":[]},"aF5":{"eU":["ad"],"cH":[]},"aeo":{"U":[],"q":[],"w":[]},"b5f":{"eU":["1"],"cH":[]},"aRL":{"ac":["aeo"]},"aUk":{"U":[],"q":[],"w":[]},"bcH":{"ac":["aUk"]},"bGM":{"av":[],"q":[],"w":[]},"aRO":{"U":[],"q":[],"w":[]},"bZM":{"ac":["aRO"]},"agK":{"U":[],"q":[],"w":[]},"b7V":{"bue":["1","F6<1>"],"cH":[]},"b7U":{"a2U":["F6<1>","agJ<1>","agK<1>"],"ac":["agK<1>"],"a2U.0":"F6<1>"},"bD5":{"U":[],"q":[],"w":[]},"awm":{"av":[],"q":[],"w":[]},"K0":{"U":[],"q":[],"w":[]},"bd0":{"ac":["K0"]},"up":{"mU":["r"],"mU.T":"r"},"wb":{"cH":[]},"aYT":{"Cb":[],"pf":[]},"aYU":{"U":[],"q":[],"w":[]},"bd_":{"ac":["aYU"]},"VT":{"uU":["VT"],"uU.T":"VT"},"aRB":{"f0":["a5z"],"cH":[]},"aen":{"wV":["am1"],"ey":[],"eh":[],"q":[],"w":[],"wV.T":"am1"},"aOY":{"U":[],"q":[],"w":[]},"bW_":{"ac":["aOY"]},"bFp":{"a90":[]},"bjL":{"Zv":[]}}'))
B.klY(b.typeUniverse,JSON.parse('{"ame":1,"bfi":1,"bfy":1,"b7W":1,"bfC":1,"bfD":1,"bfE":1,"bfH":1,"aPL":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zv"),R:w("tU<C>"),F:w("aZ<Lu>"),e:w("cR<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("btr<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iZ<E2>"),Z:w("iZ<Eg>"),c:w("iZ<JG>"),f:w("iZ<yd>"),b2:w("iZ<CP>"),aI:w("a0O<kG>"),B:w("uR<~()>"),fA:w("IP"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u7>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bxe>"),g:w("P<ad>"),ds:w("P<axl>"),v:w("P<mR>"),h6:w("P<agJ<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMT<h<r>>>"),s:w("P<f>"),gM:w("P<up>"),l:w("P<wb>"),eP:w("P<ajs>"),o:w("P<ajy>"),p:w("P<q>"),cM:w("P<bbb>"),u:w("P<C>"),A:w("P<~(zT)>"),gG:w("aR6"),j:w("h<@>"),J:w("h<r>"),gY:w("aen"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Ce"),fK:w("VT"),P:w("bG"),U:w("VY"),X:w("e7<~(zT)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2K"),d9:w("agK<at>"),cv:w("agJ<at>"),cB:w("+bytes,response(h4,zm)"),fW:w("b2"),er:w("CF<h<r>>"),fM:w("aY4<h<r>>"),da:w("zm"),N:w("f"),ap:w("is<VT>"),aH:w("X6"),m:w("up"),K:w("wb"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zu"),d_:w("f0<Q>"),dT:w("akR"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a5a"),gk:w("ca<h<@>>"),fg:w("ca<h4>"),ek:w("ca<Q>"),V:w("ca<~>"),q:w("yt"),f5:w("bcy<h4>"),Q:w("iM<Ev>"),bz:w("iM<up>"),bf:w("iM<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auo=new B.Am(A.lEZ(),B.aB("Am<de>"))
D.bPN=new A.coR()
D.lQL=new A.cGL(1,"offset")
D.lQq=new A.cGJ()
D.bQg=new B.uM(B.aB("uM<up>"))
D.tS=new A.iHm()
D.lRz=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.ON=new A.dXb()
D.lRy=new B.p(-180,180)
D.OK=new A.cRs()
D.Hf=new A.Ql()
D.bQq=new A.cWu()
D.r8=new A.bwf()
D.Hi=new A.bHZ()
D.bRY=new A.eaB()
D.cBS=new B.bo(28,28,28,28)
D.Cs=new A.cS0(0,"none")
D.e1D=new B.ah(58492,"MaterialIcons",null,!1)
D.e4w=new B.ah(984557,"MaterialIcons",null,!1)
D.eck=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efF=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efG=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh7=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ej4=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elB=new A.bvF(9)
D.aL8=new A.u7(0,0)
D.aeG=new A.u7(0,180)
D.eG8=new A.u7(0,-180)
D.T5=new A.u7(50.5,30.51)
D.ltx=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOb=new B.cR(null,null,D.ltx,x.e)
D.kSW=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOu=new B.cR("leve",null,D.kSW,x.e)
D.lqK=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bO3=new B.cR("moderada",null,D.lqK,x.e)
D.l2R=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOO=new B.cR("vigorosa",null,D.l2R,x.e)
D.hax=w([D.bOb,D.bOu,D.bO3,D.bOO],B.aB("P<cR<f?>>"))
D.hcG=w(["a","b","c"],x.s)
D.hml=w([],x.o)
D.b25=w([],x.L)
D.jeW=new B.p(0,1)
D.jfw=new B.p(1,0)
D.hM6=w([C.xO,D.jeW,D.jfw,C.bpC],B.aB("P<+(r,r)>"))
D.hYI=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajH=new A.ub(0,"mapController")
D.ajI=new A.ub(1,"tap")
D.a07=new A.ub(10,"onMultiFinger")
D.i0V=new A.ub(11,"multiFingerEnd")
D.a08=new A.ub(12,"flingAnimationController")
D.a09=new A.ub(13,"doubleTapZoomAnimationController")
D.a0a=new A.ub(14,"interactiveFlagsChanged")
D.i0W=new A.ub(16,"custom")
D.a0b=new A.ub(17,"scrollWheel")
D.i0X=new A.ub(18,"nonRotatedSizeChange")
D.ajJ=new A.ub(19,"cursorKeyboardRotation")
D.ajK=new A.ub(2,"secondaryTap")
D.a0c=new A.ub(20,"keyboard")
D.ajL=new A.ub(3,"longPress")
D.bbM=new A.ub(4,"doubleTap")
D.bbN=new A.ub(5,"doubleTapHold")
D.bbO=new A.ub(6,"dragStart")
D.bbP=new A.ub(7,"onDrag")
D.i0Y=new A.ub(8,"dragEnd")
D.ajM=new A.ub(9,"multiFingerGestureStart")
D.bkn=new A.dtN(0,"none")
D.jas=new B.mU(1,1,x.D)
D.kaG=new A.bFo(0,"disabled")
D.kaH=new A.bFo(1,"server")
D.loV=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kpT=new A.bGM(null)
D.bwO=new B.b2(-1/0,-1/0)
D.lqm=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.kt3=new B.d4(D.lqm,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lxI=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktL=new B.d4(D.lxI,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kYz=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l33=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lrG=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lyw=new A.bJ2(!1,0)
D.a50=new A.akQ(0,"hit")
D.a51=new A.akQ(1,"visible")
D.a52=new A.akQ(2,"invisible")
D.yh=new A.am1(0,"camera")
D.lJA=new A.am1(1,"controller")})();(function staticFields(){$.kwx=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lUc","kU7",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lUd","kr4",()=>B.kBk(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lUe","kU8",()=>{var u=B.aB("Hl")
return B.lma(new A.e17(),null,u,u)})
w($,"lPo","kRV",()=>B.d3([C.nh,C.ng,C.o5],B.aB("b0")))
v($,"mfm","kfk",()=>$.kUp())})()};
(a=>{a["XAvTrsHIFNd7tVrSKuGj8Wg1RBg="]=a.current})($__dart_deferred_initializers__);