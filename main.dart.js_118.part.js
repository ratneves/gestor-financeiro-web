((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kEA(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bh(w.h(d,"lat"))
if(v==null)v=r
u=B.bh(w.h(d,"lon"))
if(u==null)u=r
t=B.aW(B.d(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bT()
w=B.bh(w.h(d,"alt"))
return new A.ajw(v,u,s,w==null?r:w,r)},
kML(d,e,f,g){var w=new A.js_(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
ltP(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kML(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
knX(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lze(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lFZ(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lI2(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b25
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jVh(),w).aV(0,C.jl)
u=new B.a1(d,new A.jVi(),w).aV(0,C.fu)
t=new B.a1(d,new A.jVj(),w).aV(0,C.jl)
s=new B.a1(d,new A.jVk(),w).aV(0,C.fu)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b25
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b95(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajw:function ajw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
js_:function js_(){},
jVh:function jVh(){},
jVi:function jVi(){},
jVj:function jVj(){},
jVk:function jVk(){},
kFC(d){return new A.a4N(d,null)},
ljn(){return new A.a4O(null)},
a4N:function a4N(d,e){this.d=d
this.a=e},
bb8:function bb8(d,e,f){this.a=d
this.b=e
this.c=f},
bes:function bes(d,e,f,g,h,i,j,k){var _=this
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
iUT:function iUT(d){this.a=d},
iUU:function iUU(d){this.a=d},
iUW:function iUW(d){this.a=d},
iUX:function iUX(d){this.a=d},
iUS:function iUS(){},
iUQ:function iUQ(d){this.a=d},
iUR:function iUR(d){this.a=d},
iUV:function iUV(d,e,f){this.a=d
this.b=e
this.c=f},
iV2:function iV2(d){this.a=d},
iV1:function iV1(d,e){this.a=d
this.b=e},
iV3:function iV3(d){this.a=d},
iV0:function iV0(){},
iV4:function iV4(d){this.a=d},
iV_:function iV_(d,e){this.a=d
this.b=e},
iV5:function iV5(d,e){this.a=d
this.b=e},
iUZ:function iUZ(d,e){this.a=d
this.b=e},
iV6:function iV6(d){this.a=d},
iUY:function iUY(d){this.a=d},
azG:function azG(d,e){this.c=d
this.a=e},
c7x:function c7x(){this.d=!1
this.c=this.a=null},
i20:function i20(d){this.a=d},
i2_:function i2_(d){this.a=d},
c7C:function c7C(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i23:function i23(d,e,f){this.a=d
this.b=e
this.c=f},
a4O:function a4O(d){this.a=d},
bet:function bet(d,e){var _=this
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
iV8:function iV8(d){this.a=d},
iV9:function iV9(d){this.a=d},
iVf:function iVf(d){this.a=d},
iVg:function iVg(d){this.a=d},
iVe:function iVe(d,e){this.a=d
this.b=e},
iVh:function iVh(d){this.a=d},
iVd:function iVd(){},
iVi:function iVi(d){this.a=d},
iVa:function iVa(d){this.a=d},
iVb:function iVb(d){this.a=d},
iVc:function iVc(d){this.a=d},
iV7:function iV7(){},
iVl:function iVl(d){this.a=d},
iVk:function iVk(d,e){this.a=d
this.b=e},
iVm:function iVm(d){this.a=d},
iVj:function iVj(d){this.a=d},
btp:function btp(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cXj:function cXj(d,e){this.a=d
this.b=e},
cXk:function cXk(d){this.a=d},
aNi:function aNi(d,e){this.a=d
this.b=e},
aCn:function aCn(d,e){this.a=d
this.$ti=e},
aY1:function aY1(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dYf:function dYf(d,e){this.a=d
this.b=e},
dYe:function dYe(d){this.a=d},
IO:function IO(d,e){this.a=d
this.b=e},
bXK:function bXK(){},
kDS(d){var w=Math.sin(A.klW(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
klW(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFN:function cFN(){},
cFO:function cFO(){},
cRq:function cRq(){},
dDN:function dDN(){},
dDP:function dDP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dX9:function dX9(){},
iHc:function iHc(){},
l9R(d,e,f,g){var w=e/2
return new A.aR1(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
ki1(d,e,f,g){return new A.aR1(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l9S(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.ki1(u,s,t,v)},
aR1:function aR1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aR2:function aR2(d,e){this.a=d
this.b=e},
lam(d,e,f,g,h){var w
A:{if(D.a08===h){w=new A.bx4(h,d)
break A}if(D.a09===h){w=new A.bx2(h,d)
break A}if(D.a0b===h){w=new A.bx9(h,d)
break A}if(D.bbP===h||D.a07===h||D.bbN===h||D.ajG===h||D.a0c===h||D.i0V===h){w=new A.aRB(f,h,d)
break A}w=null
break A}return w},
ub:function ub(d,e){this.a=d
this.b=e},
r0:function r0(){},
bxa:function bxa(){},
aRG:function aRG(d,e){this.a=d
this.b=e},
aRF:function aRF(d,e){this.a=d
this.b=e},
aRA:function aRA(d,e){this.a=d
this.b=e},
aRB:function aRB(d,e,f){this.f=d
this.a=e
this.b=f},
aw7:function aw7(d,e){this.a=d
this.b=e},
aRC:function aRC(d,e){this.a=d
this.b=e},
bx4:function bx4(d,e){this.a=d
this.b=e},
bx5:function bx5(d,e){this.a=d
this.b=e},
bx6:function bx6(d,e){this.a=d
this.b=e},
aRz:function aRz(d,e){this.a=d
this.b=e},
bx2:function bx2(d,e){this.a=d
this.b=e},
bx9:function bx9(d,e){this.a=d
this.b=e},
bx3:function bx3(d,e){this.a=d
this.b=e},
aRy:function aRy(d,e){this.a=d
this.b=e},
bx8:function bx8(d,e,f){this.f=d
this.a=e
this.b=f},
aRE:function aRE(d,e){this.a=d
this.b=e},
aRD:function aRD(d,e){this.a=d
this.b=e},
bx7:function bx7(d,e){this.a=d
this.b=e},
kGE(d,e,f){return new A.amE(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("amE<0>"))},
lkN(d,e){return new A.aF1(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0)},
kGv(d,e,f){return new A.b5c(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("b5c<0>"))},
lan(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
amc:function amc(){},
amE:function amE(d,e,f,g,h,i,j){var _=this
_.aE1$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aF1:function aF1(d,e,f,g,h,i){var _=this
_.aE1$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i},
b5c:function b5c(d,e,f,g,h,i,j){var _=this
_.aE1$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aen:function aen(d,e,f){this.c=d
this.d=e
this.a=f},
aRH:function aRH(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
diu:function diu(){},
di4:function di4(d){this.a=d},
di5:function di5(d){this.a=d},
di6:function di6(d){this.a=d},
di7:function di7(d){this.a=d},
di8:function di8(d){this.a=d},
di9:function di9(d,e){this.a=d
this.b=e},
di3:function di3(){},
dia:function dia(d){this.a=d},
dib:function dib(d,e){this.a=d
this.b=e},
di2:function di2(){},
dic:function dic(d){this.a=d},
did:function did(d){this.a=d},
dit:function dit(d){this.a=d},
diq:function diq(d){this.a=d},
dis:function dis(d,e,f){this.a=d
this.b=e
this.c=f},
dir:function dir(d,e,f){this.a=d
this.b=e
this.c=f},
din:function din(d,e,f){this.a=d
this.b=e
this.c=f},
dio:function dio(d,e){this.a=d
this.b=e},
dip:function dip(d,e){this.a=d
this.b=e},
dij:function dij(){},
dil:function dil(d,e){this.a=d
this.b=e},
dik:function dik(d,e){this.a=d
this.b=e},
dim:function dim(d,e){this.a=d
this.b=e},
dig:function dig(d,e){this.a=d
this.b=e},
dih:function dih(d,e){this.a=d
this.b=e},
dii:function dii(d,e){this.a=d
this.b=e},
dif:function dif(d,e,f){this.a=d
this.b=e
this.c=f},
die:function die(d){this.a=d},
b6p:function b6p(){},
bff:function bff(){},
bfv:function bfv(){},
cfo:function cfo(){},
aUg:function aUg(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcE:function bcE(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iym:function iym(){},
bCQ:function bCQ(){this.a=null},
aB6:function aB6(d,e){this.a=d
this.b=e},
bGL:function bGL(d){this.a=d},
kAA(d,e,f,g){return new A.bxc(f,d,g,e)},
bxc:function bxc(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRK:function aRK(d,e){this.c=d
this.a=e},
bZL:function bZL(){var _=this
_.c=_.a=_.e=_.d=null},
hq_:function hq_(d,e){this.a=d
this.b=e},
hq0:function hq0(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hq1:function hq1(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7S:function b7S(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2w$=h
_.dux$=i
_.a=j
_.$ti=k},
hKe:function hKe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hKg:function hKg(d,e,f){this.a=d
this.b=e
this.c=f},
hKf:function hKf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agI:function agI(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agJ:function agJ(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7R:function b7R(d,e,f,g,h){var _=this
_.b2t$=d
_.b2u$=e
_.b2v$=f
_.bFp$=g
_.c=_.a=null
_.$ti=h},
hKb:function hKb(d,e){this.a=d
this.b=e},
hKc:function hKc(d,e){this.a=d
this.b=e},
hKa:function hKa(d){this.a=d},
hKd:function hKd(d,e){this.a=d
this.b=e},
F5:function F5(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7T:function b7T(){},
bfz:function bfz(){},
bfA:function bfA(){},
bfB:function bfB(){},
bfE:function bfE(){},
brk:function brk(){},
cSR:function cSR(d,e){this.a=d
this.b=e},
akO:function akO(d,e){this.a=d
this.b=e},
aPH:function aPH(){},
buc:function buc(){},
a2U:function a2U(){},
dDO:function dDO(){},
bD4:function bD4(){},
ec_(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
liU(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ec_(p,o,t,t,r,q),k=A.ec_(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ebZ(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ec_(v,u,t,t,r,q)
o=u
p=v}else{k=A.ec_(v,u,t,t,r,q)
m=u
n=v}}},
dWF:function dWF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWG:function dWG(d,e){this.a=d
this.b=e},
hIK:function hIK(){},
ebZ:function ebZ(d,e){this.a=d
this.b=e},
bHY:function bHY(){},
dtL:function dtL(d,e){this.a=d
this.b=e},
awj:function awj(d,e){this.c=d
this.a=e},
JZ:function JZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcY:function bcY(){this.c=this.a=null},
iBC:function iBC(){},
iBD:function iBD(d){this.a=d},
kEn(d,e,f){return new A.efi(B.I(x.S,x.dT),d,f,e)},
e0E:function e0E(){},
efi:function efi(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
efj:function efj(d,e){this.a=d
this.b=e},
e0F:function e0F(){},
akP:function akP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
up:function up(d,e,f){this.c=d
this.a=e
this.b=f},
bJ1:function bJ1(d,e){this.a=d
this.b=e},
e0G:function e0G(){},
Qk:function Qk(){},
lgV(d,e,f,g,h,i,j,k){return new A.wb(j.a2W(new A.e0T(k),new A.e0U()),k,e,h,i,j,f,d,g,$.a2())},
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
e0U:function e0U(){},
e0T:function e0T(d){this.a=d},
e0X:function e0X(d){this.a=d},
e0W:function e0W(d){this.a=d},
e11:function e11(d,e){this.a=d
this.b=e},
e0Y:function e0Y(d){this.a=d},
e10:function e10(d,e){this.a=d
this.b=e},
e1_:function e1_(d){this.a=d},
e0Z:function e0Z(d){this.a=d},
e0S:function e0S(d){this.a=d},
e0R:function e0R(d,e){this.a=d
this.b=e},
e0Q:function e0Q(d){this.a=d},
e0V:function e0V(){},
e0H:function e0H(d,e,f){this.a=d
this.b=e
this.c=f},
e0L:function e0L(){},
e0M:function e0M(){},
e0N:function e0N(d,e){this.a=d
this.b=e},
e0K:function e0K(d){this.a=d},
e0I:function e0I(){},
e0J:function e0J(){},
e0O:function e0O(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0P:function e0P(d){this.a=d},
aYQ:function aYQ(d,e){this.a=d
this.b=e},
bFn:function bFn(d,e){this.a=d
this.b=e},
cRZ:function cRZ(d,e){this.a=d
this.b=e},
aYR:function aYR(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bcX:function bcX(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kw$=e
_.dD$=f
_.c=_.a=null},
iBB:function iBB(){},
iBy:function iBy(d,e){this.a=d
this.b=e},
iBz:function iBz(d,e){this.a=d
this.b=e},
iBA:function iBA(d){this.a=d},
iBs:function iBs(d,e){this.a=d
this.b=e},
iBt:function iBt(d,e,f){this.a=d
this.b=e
this.c=f},
iBu:function iBu(d){this.a=d},
iBw:function iBw(d){this.a=d},
iBv:function iBv(d){this.a=d},
iBx:function iBx(){},
bg_:function bg_(){},
bJ2:function bJ2(){},
e12:function e12(d){this.a=d},
cwa:function cwa(){},
bQ6:function bQ6(){},
cLg:function cLg(){},
lxj(d,e){var w,v={},u=new B.ca($.cr,x.fg),t=new B.bcv(u,x.f5),s=new A.hDN(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.sly(d.w.h2(new A.jl3(v,s,e,t,w),!0,new A.jl4(s,t),t.gb0w()))
return u},
jl3:function jl3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jl4:function jl4(d,e){this.a=d
this.b=e},
hDN:function hDN(d){this.a=d
this.b=0
this.c=null},
VS:function VS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpB:function dpB(d){this.a=d},
dpC:function dpC(d){this.a=d},
dpD:function dpD(d,e){this.a=d
this.b=e},
dpx:function dpx(d){this.a=d},
dpy:function dpy(d){this.a=d},
dpw:function dpw(d){this.a=d},
dpz:function dpz(d,e,f){this.a=d
this.b=e
this.c=f},
dpA:function dpA(d){this.a=d},
dpv:function dpv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpE:function dpE(d,e,f){this.f=d
this.r=e
this.a=f},
kIA(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kxt(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kIA(new B.ad(u,t).jg(0,e))
v=A.d9V(w,w)}else{u=A.kIA(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9V(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.jar))}return new A.asP(v,f)},
e13:function e13(){},
bqN:function bqN(d){this.a=d},
asP:function asP(d,e){this.b=d
this.a=e},
cLi:function cLi(d){this.a=d},
bJ3:function bJ3(d){this.a=d},
ajq:function ajq(d,e){this.a=d
this.b=e},
bJ4:function bJ4(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e14:function e14(d,e,f){this.a=d
this.b=e
this.c=f},
Hl:function Hl(d){this.a=d},
e15:function e15(){},
di1(d,e,f,g,h,i,j,k){return new A.VE(e,g,f,d,k,i,h,j)},
kAy(d){return new A.VE(D.OK,null,null,D.T5,13,0,D.bwO,null)},
lal(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VE:function VE(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cx0:function cx0(){},
eaz:function eaz(){},
cx1:function cx1(){},
cVg:function cVg(d,e,f){this.a=d
this.b=e
this.c=f},
cVi:function cVi(d,e){this.a=d
this.b=e},
cVj:function cVj(d){this.a=d},
cVh:function cVh(d){this.a=d},
aRx:function aRx(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5y:function a5y(d,e,f){this.a=d
this.b=e
this.c=f},
a1X(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
aem:function aem(d,e,f){this.w=d
this.b=e
this.a=f},
cVB:function cVB(d,e,f){this.a=d
this.b=e
this.c=f},
am_:function am_(d,e){this.a=d
this.b=e},
cGJ:function cGJ(d,e){this.a=d
this.b=e},
cGH:function cGH(){},
kzL(d,e){return 0.002777777777777778*e.e*d},
bvD:function bvD(d){this.a=d},
bwd:function bwd(){},
aw8:function aw8(d,e){this.e=d
this.dx=e},
aOU:function aOU(d,e,f){this.c=d
this.d=e
this.a=f},
bVZ:function bVZ(d,e,f){var _=this
_.d=!1
_.e=$
_.kw$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCN:function fCN(d){this.a=d},
fCM:function fCM(d,e){this.a=d
this.b=e},
fCL:function fCL(d,e){this.a=d
this.b=e},
fCK:function fCK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bf7:function bf7(){},
bf8:function bf8(){},
d9V(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvB(new B.mU(s,v,t),new B.mU(r,u,t))},
bvB:function bvB(d,e){this.a=d
this.b=e},
dqX:function dqX(d,e,f){this.a=d
this.b=e
this.c=f},
dqY:function dqY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
coQ:function coQ(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
coP:function coP(){},
cWs:function cWs(){},
bwP:function bwP(){},
a6q(d){return d.b===503},
a6r(d,e){return!1},
kIg(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bFo:function bFo(d){this.a=d},
dN7:function dN7(d){this.a=d},
dN8:function dN8(){},
dN9:function dN9(){},
lg7(d,e){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bi8()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bHP(v,d,e,B.iS(new B.a8l(),new B.a8m(),u,u))},
l1z(d,e,f){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bi8()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bjJ(f,v,d,e,B.iS(new B.a8l(),new B.a8m(),u,u))},
bHP:function bHP(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjJ:function bjJ(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNF:function bNF(){},
u7:function u7(d,e){this.a=d
this.b=e},
lak(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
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
u=w.l()}if(v||u)throw B.K(B.cM("Iterables do not have same length.",null))},
l9n(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cd(J.X(d.a),d.b,w.j("Cd<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l2U(){var w=$.kwg
if(w==null)w=$.kwg=new A.cwa()
return w},
kjg(d){return new B.ad(d.a,d.b)},
awW(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kjD(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v6(new B.ad(t,s),new B.ad(v,u))},
lei(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kNG(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kn9(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kNG(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.kn9(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.kn9(d,m.c2(),f,g,h)}},
lKA(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kn9(e,0,w,f*f,v)
v.push(e[w])
return v},
lBH(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tS.b74(0,0,w)
u=f*e
t=D.tS.b74(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajw.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4N.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bes(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hmk)}}
A.bb8.prototype={}
A.bes.prototype={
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
case 4:s=a0.cd(a1.ay(a3,new A.iUT(d)))
if(s!=null){r=J.x(s)
q=B.a3(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a3(r.h(s,"intensity"))
u.y=B.ba(B.d(r.h(s,"started_at"))).bT()
p=r.h(s,"ended_at")==null?null:B.ba(B.d(r.h(s,"ended_at"))).bT()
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
if(A.kEA(k)!=null){j=A.kEA(k)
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
q.push(new A.bb8(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iUU(u))
return B.k(null,v)}})
return B.l($async$aeN,v)},
Zs(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zs=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.kt2)
w=1
break}r.k(new A.iUW(r))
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
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.ajm(h,n),$async$Zs)
case 14:case 13:n=$.Fq().$1(30)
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
if(r.c!=null){r.k(new A.iUX(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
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
return B.e(B.aU(null,null,!0,null,new A.iUS(),p,null,!0,!0,x.y),$async$aeM)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeM)
case 4:r=$.Fq().$1(30)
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
break}t.k(new A.iUV(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abQ,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Be
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhv(k.w,k.x)
t=B.a0(k.gv().n(0,$.Z9(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.at(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdeO(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F5.gbF(C.F5),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oY,q,!0,!1,p,j,new A.iV2(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JK,j,j,j,j,j,k.gcX9(),!1,j,j,j,j,j,C.bAo,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.v(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ej4,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iV3(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lI,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.eh7,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hA(!1,j,new A.iV4(k),D.haw,B.d3([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lI,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.eck,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.kog(v==null?B.kO5(B.bhv(k.w,j)):v,u),j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.u(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cH(4,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJV,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cH(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efG,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cH(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efF,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dh(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iV5(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aT,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cN(C.ba,j,j,B.cv(C.az,D.kYy,new A.iV6(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.u(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.azG(t,j),C.Q,B.b("Subida: "+B.eR(A.knX(t),0)+" m",j,j,j,j,j,B.u(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uB,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gdeP()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.B,j,C.A,!1),j,j)}}
A.azG.prototype={
N(){return new A.c7x()}}
A.c7x.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.u(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u7(u.a,u.b))}w=B.cn(12)
if(o.d&&k.length>1){t=B.ciV()
t=new A.bFo(t==null?new B.a_6(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dpE(t,!0,B.I(s,s))
s=$.kTT()
t=new A.aYR("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kaF
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agI(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kAA(B.c8(n,n,C.M,n,n,new B.cg(s,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOU(B.a([t,new A.agJ(r,0.3,n,x.d9),new A.aRK(B.a([q,A.kAA(B.c8(n,n,C.M,n,n,new B.cg(p,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kpS],x.p),new A.aw8(new A.cVg(k,D.cBR,18),D.elB),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lI2(l)
r=m.CW
if(r==null)r=m.y
t=B.q8(new B.D(C.B,B.ky(n,n,n,new A.c7C(s,m.b,r,n),C.bC),n),new B.cg(t,n,n,n,n,n,n,C.aF),C.h5)}t=B.a([new B.TP(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e4w:C.acj,n,n,n)
t.push(new B.cN(C.ba,n,n,B.cv(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i20(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.u(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7C.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gns()
v=new A.i23((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fo(u.r,C.bZ,null,null,t)
s.bV(new B.mi(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h7(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jT(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bU()
u=B.ck()
t=this.c
u.r=t.gR(t)
u.b=C.db
u.c=4
u.d=C.vk
u.e=C.Gm
d.kI(s,u)
u=v.$1(C.b.gK(n))
r=B.ck()
r.r=t.gR(t)
d.jF(u,6,r)
n=v.$1(C.b.gae(n))
r=B.ck()
u=this.d
r.r=u.gR(u)
d.jF(n,6,r)},
jh(d){return d.b!==this.b}}
A.a4O.prototype={
N(){return new A.bet(C.c7,B.a([],x.o))}}
A.bet.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kf5().CO(0,!1)
this.ai()},
W4(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W4=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.cj_().aFf(),$async$W4)
case 3:if(!e){t.k(new A.iV8(t))
u=!1
w=1
break}w=4
return B.e($.cj_().Lf(),$async$W4)
case 4:s=e
w=s===C.Lm?5:6
break
case 5:w=7
return B.e($.cj_().wM(0),$async$W4)
case 7:s=e
case 6:if(s===C.Lm||s===C.a_Z){t.k(new A.iV9(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W4,v)},
aeO(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeO=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iVf(t))
w=3
return B.e(t.W4(),$async$aeO)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kf5().CO(0,!0),$async$aeO)
case 4:t.ay=$.cj_().b91(new A.coQ(D.bQp,C.hZG,3,null)).a1c(t.gcRP(),new A.iVg(t))
t.ch=B.uq(C.ld,new A.iVh(t))
t.k(new A.iVi(t))
case 1:return B.k(u,v)}})
return B.l($async$aeO,v)},
cRQ(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajw(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.ltP(s,u))return
if(s!=null)r.ax=r.ax+A.kML(s.a,s.b,w,v)
t.push(u)},
a7Q(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7Q=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kf5().CO(0,!1),$async$a7Q)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iVa(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ktK)
w=1
break}r.k(new A.iVb(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lze(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af9(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.knX(g)),"source","gps","route",n],x.N,x.z)),$async$a7Q)
case 8:g=$.Fq().$1(30)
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
if(r.c!=null){r.k(new A.iVc(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7Q,v)},
clw(d){var w=new A.iV7(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Z9(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhv(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bB3)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hYH[n]
l=C.F5.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oY,q,!0,!1,p,j,new A.iVl(k),j,j,x.N))}r.push(C.c2)
q=k.clw(k.Q)
p=B.u(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0Q(C.p2),j,j,j))
r.push(C.S)
q=k.adR("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adR("Ritmo",A.lFZ(f)+" /km")
o=k.at
r.push(B.bd(C.pB,B.a([q,p,k.adR("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adR("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adR("Subida",B.eR(A.knX(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.azG(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m0,B.b(h,j,j,j,j,j,B.bs(j,j,B.u(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c6(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cu(!1,C.M,j,C.DN,j,j,C.bAT,j,j,j,k.gdeQ(k),j,j))
else{g=k.y
r=B.aK(g?C.uf:D.e1D,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iVm(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lI,B.af(B.cu(!1,C.M,j,C.Sm,j,j,q,j,j,j,g?j:k.gcxd(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dC7(!u,B.aD(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adR(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.u(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.u(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.btp.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cXj(u,v),x.P).hh(new A.cXk(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNi.prototype={
bzt(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNi&&J.H(this.a,e.a)&&this.b===e.b},
$idMR:1}
A.aCn.prototype={
bzt(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCn&&J.H(this.a,e.a)},
$idMR:1}
A.aY1.prototype={
c3I(d){var w,v,u,t=this,s=B.yc(null,t.gd8c(),t.gd8e(),t.gd8g(),!1,t.$ti.c)
s.r=new A.dYf(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzt(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d8d(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd86(),v.gd88(),v.gd8a())},
d8f(){if(!this.d.ej(0,new A.dYe(this)))return
this.b.wI(0)},
d8h(){this.b.pH(0)},
d85(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d87(d){var w,v,u
this.c.push(new A.aCn(d,this.$ti.j("aCn<1>")))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d8b(d,e){var w,v,u
this.c.push(new A.aNi(d,e))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d89(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IO.prototype={}
A.bXK.prototype={}
A.cFN.prototype={}
A.cFO.prototype={
bJg(d,e){var w=D.tS.b74(d.a,d.b,256*Math.pow(2,e))
return new A.u7(A.klW((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.klW(w.a*57.29577951308232/6378137,180))},
bYr(d){var w=256*Math.pow(2,d),v=D.tS.MX(0,-20037508.342789244,-20037508.342789244,w),u=D.tS.MX(0,20037508.342789244,20037508.342789244,w)
return B.v6(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cRq.prototype={
Sk(d,e){var w=D.tS.MX(0,111319.49079327358*d.b,A.kDS(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDN.prototype={
b5O(d){var w=this.a1R(d)
return new B.ad(w.a,w.b)},
b9p(){var w=this.a1R(D.aL8).a,v=this.a1R(D.aeF).a
return 2*(w>v?w-v:v-w)},
dFd(d,e){var w=B.eN(),v=this.b9p()
return B.z3(d.length,new A.dDP(this,null,w,d,!1,v),!1,x.n)}}
A.dX9.prototype={
a1R(d){return new B.p(111319.49079327358*d.b,A.kDS(d.a))}}
A.iHc.prototype={
MX(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b74(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aR1.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aR1&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aR2.prototype={
nD(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u7(v+(t-v)*d,w+(u.b-w)*d)}}
A.ub.prototype={
a8(){return"MapEventSource."+this.b}}
A.r0.prototype={}
A.bxa.prototype={}
A.aRG.prototype={}
A.aRF.prototype={}
A.aRA.prototype={}
A.aRB.prototype={
gaJ(d){return this.f}}
A.aw7.prototype={}
A.aRC.prototype={}
A.bx4.prototype={}
A.bx5.prototype={}
A.bx6.prototype={}
A.aRz.prototype={}
A.bx2.prototype={}
A.bx9.prototype={}
A.bx3.prototype={}
A.aRy.prototype={}
A.bx8.prototype={
gaJ(d){return this.f}}
A.aRE.prototype={}
A.aRD.prototype={}
A.bx7.prototype={}
A.amc.prototype={
ags(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gboV()
u.o_(w)
u=v.b
u.b0(0,t)
u.o_(w)},
agt(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboV()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cNN(d){var w=this
if(w.gbs(w)!==w.aE1$){w.aE1$=w.gbs(w)
w.Sz(w.gbs(w))}}}
A.amE.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aF1.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b5c.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j0
break
case 1:w=C.j0
break
case 0:w=C.cI
break
case 2:w=C.is
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbs(w)!==C.dK)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.aen.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRH(new A.bCQ(),new B.aPe(B.I(x.S,x.ex)),new B.f0(!1,w,v),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.f0(!1,w,v),new B.f0(!1,w,v),new B.f0(!1,w,v),null,null)},
djg(d,e,f){return this.c.$3(d,e,f)}}
A.aRH.prototype={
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
bok(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP5(){var w=this.xr
w===$&&B.c()
return w},
gaTq(){var w=this.y1
w===$&&B.c()
return w},
gaTp(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJv())
w=v.garA()
w.fP()
w.hP$.L(0,v.gcD5())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcxP())
w=v.gaqh()
w.fP()
w.hP$.L(0,v.gcCJ())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcsq())
w=$.iK.kW$
w===$&&B.c()
w.aAX(v.gb1k())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bnw()},
e2(){var w=this
w.f=w.bhc((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJv())
v.garA().F()
v.gaqh().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iK.kW$
w===$&&B.c()
w.ajj(v.gb1k())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bio()
v.c8F()},
dD0(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bok(w.gdY().e)
w=v.gP5().h(0,C.FI).a
w[5].sQx(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP5().h(0,C.FH).a
w[5].sQx(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP5().h(0,C.FG).a
w[5].sQx(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP5().h(0,C.FF).a
w[5].sQx(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.diu())},
dpN(d){var w
if(d instanceof B.Vv||d instanceof B.Eb){this.a.d.gfZ(0)
w=$.kRF()
w=w.gfB(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bhc(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NR,new B.iZ(new A.di4(v),new A.di5(v),x.f))
u.i(0,C.NQ,new B.iZ(new A.di6(v),new A.di7(v),x.Z))
if(d)u.i(0,C.NT,new B.iZ(new A.di8(v),new A.di9(v,w),x.b2))
if(d)u.i(0,C.NS,new B.iZ(new A.dia(v),new A.dib(v,w),x.G))
u.i(0,C.bDK,new B.iZ(new A.dic(v),new A.did(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.djg(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wS(!0,s,B.GA(C.ju,new A.aUg(new B.y0(q,u,s,!1,s),t.gcNL(),t.gcGn(),t.gcCH(),t.gcDX(),r,t.d,s),s,t.gcRD(),t.gcRF(),t.gcRH(),t.gcRJ(),s,t.gcRL(),t.gcRN()),"FlutterMap",s,s,w,!0,s,s,s,t.gcRo(),s,s)},
cRG(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJn(d.gj9())
w=v.a.d
w.pk(new A.aRE(D.ajI,w.gdY()))}v.a.d.gfZ(0)},
cRO(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6B(v.aJn(d.gj9()),!0,D.ajI)
v.a.d.gfZ(0)},
cRE(d){--this.x
this.a.d.gfZ(0)},
cRI(d){this.a.d.gfZ(0)},
cRK(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJn(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6B(w,!0,D.ajI)
t.a.d.gfZ(0)},
cRM(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u6.js$.b6b(0,d,new A.dit(this))},
bl7(d){return 7},
aJn(d){var w,v=this.c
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
w.pk(new A.aRz(d,w.gdY()))}},
Jz(d){var w=this.gaqh(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pk(new A.aRy(d,w.gdY()))}},
cGc(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbO:D.ajL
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
cGe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kzL(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mn(w.gdY().d,t,!0,D.bbN)}return}s=d.r*57.29577951308232
if(e.r)e.cG8(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bl7(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blP(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.aw7(D.ajL,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJf(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btq(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().MZ(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.aw7(D.ajL,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mn(o,n,!0,D.a07)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRE(D.a07,w.gdY()))}if(e.z){w=e.ch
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
o=f.aO(0,A.awW(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajM(o)
v=e.a.d
u.dBQ(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a07)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cG8(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.aw7(D.bbO,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btq(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiZ(w.gdY().d).aO(0,v)
w.Mn(w.gdY().ajM(u),w.gdY().e,!0,D.bbP)}},
cGa(d){var w,v,u,t,s,r,q,p=this
p.axp()
w=p.r?D.i0X:D.i0U
if(p.z){p.z=!1
v=p.a.d
v.pk(new A.aRD(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pk(new A.aRC(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pk(new A.bx5(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.lan(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gns()))
s=x.dJ
v=p.garA()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2D(B.bHB(1,5,1000),t/1000)},
cNM(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajH)
v.Jz(D.ajH)
w=v.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRG(D.ajH,w.gdY()))},
cGo(d){var w
this.JA(D.ajJ)
this.Jz(D.ajJ)
w=this.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRF(D.ajJ,w.gdY()))},
cDY(d){var w,v=this
if(v.k2.a)return
v.axp()
v.JA(D.ajK)
v.Jz(D.ajK)
w=v.a.d
w.gdY().aio(d.b)
w.gfZ(0)
w.pk(new A.aRA(D.ajK,w.gdY()))},
cCI(d){var w,v,u,t,s,r,q=this
q.axp()
q.JA(D.bbM)
q.Jz(D.bbM)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blP(w.gdY().e,2)
u=q.a.d.gdY().bFK(d.b,v)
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
q.k1=new B.dw(r,new B.kU(new B.nN(C.d5),new A.aR2(s.d,u),w),w.j("dw<dx.T>"))
r.A2(0,0)}},
csr(d){var w,v=this
if(d===C.j0){w=v.a.d
w.pk(new A.bx3(D.a09,w.gdY()))
v.y=!0}else if(d===C.dK){v.y=!1
w=v.a.d
w.pk(new A.aRy(D.a09,w.gdY()))}},
cCK(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mn(w,t.b.bE(0,v.gR(v)),!0,D.a09)},
cFb(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0D())},
cD6(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bx6(D.a08,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aiZ(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.awW(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajM(r)
w=p.a.d
w.Mn(q,w.gdY().e,!0,D.a08)},
axp(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxQ(d){var w
if(d===C.dK){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRz(D.a08,w.gdY()))}},
bnw(){var w=this,v=w.x2=w.bok(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQN(B.R([C.FI,new B.ad(0,u),C.FH,new B.ad(0,v),C.FG,new B.ad(u,0),C.FF,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQN(B.R([C.ana,-0.03,C.anc,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQN(B.R([C.anb,-3,C.an9,3],t,s),0,s)
s=w.boj()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bio(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP5(),r=new B.cm(r,r.r,r.e,B.Y(r).j("cm<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTq(),r=new B.cm(r,r.r,r.e,B.Y(r).j("cm<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTp(),r=new B.cm(r,r.r,r.e,B.Y(r).j("cm<2>"));r.l();){w=r.d.a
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
cRp(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Ks(new A.din(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.Eb){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.ca($.cr,x.V),x.h)}J.l0Z(w.lX())}if(e instanceof B.Vw)new A.diq(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h7}B.Ks(new A.dio(u,e))
B.Ks(new A.dip(u,e))
return C.hl},
boj(){return new B.iM(this.cLQ(),x.bf)},
cLQ(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$boj(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dij()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP5(),new A.dig(w,D.r8),A.lEJ(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTq(),new A.dih(w,D.r8),D.aun,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTp(),new A.dii(w,D.r8),D.aun,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQN(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h8(new B.bH(d,u),new A.dif(this,e,f),u.j("F.E"),t)
w=B.iS(null,null,x.b,t)
A.lak(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blP(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBp(w)},
btq(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6p.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bff.prototype={}
A.bfv.prototype={}
A.cfo.prototype={}
A.aUg.prototype={
N(){var w=null
return new A.bcE(B.yc(w,w,w,w,!1,x.aH))}}
A.bcE.prototype={
ap(){this.bxo()
this.bvs()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxo()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7N(),x.H)}},
bvt(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.kkX(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bGb(t.gcXN(),new A.iym()).l3(t.gcSq())},
bvs(){return this.bvt(null)},
bxo(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXO(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kt(v,w.a.e)},
cSr(d){if(this.x==null)this.x=d
else this.cGm(d)},
cGm(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Kt(d,w.r)
else{s.Kt(r,w.e)
s.Kt(d,s.a.e)}},
cSu(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cSc(){var w=this,v=w.w
if(v==null)return
w.Kt(v,w.a.f)
w.w=null},
cRu(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kt(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kt(d,e){return this.cXP(d,e)},
cXP(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kt=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aB6(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Kt,v)},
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
A.bCQ.prototype={
dDl(){var w=this.a
return w==null?null:w.cSu()},
b5b(){var w=this.a
return w==null?null:w.cSc()},
dD_(){var w=this.a
return w==null?null:w.cRu()},
SC(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aB6.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aB6))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGL.prototype={
D(d){var w=null,v=B.u(d)
return B.hY(!0,new B.cN(C.a68,w,w,B.PL(B.l_(w,new B.D(C.ayW,B.a6(B.a([D.l32,B.qf(D.loS,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ea),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bxc.prototype={}
A.aRK.prototype={
N(){return new A.bZL()}}
A.bZL.prototype={
c6(d){this.cn(d)
this.d=null},
cYm(d){this.a.toString
return B.z3(2,new A.hq_(this,D.ON),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1X(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cYm(w)}u=o.b9q()
p=Math.pow(2,o.e)
t=o.gaiR()
s=o.gaGT()
return new A.awj(new B.jf(C.e0,q,C.ew,C.v,J.nk(new A.hq0(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7S.prototype={
dtt(d,e,f){return this.bNj(new A.hKe(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5v(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.ck()
o.e=!1
o.f=o.r=o.w=null
u=new A.hKg(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNj(new A.hKf(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agI.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agI&&v.b===e.b&&v.d.G(0,e.d)&&C.HF.G(0,C.HF)&&D.Hi.G(0,D.Hi)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbL6(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HF,null,null,D.Hi,C.vk,C.Gm,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbL6())
v=w.ax=B.cW(v)}return v},
gb3r(){return null}}
A.agJ.prototype={
N(){var w=this.$ti
return new A.b7R($,null,B.I(x.S,w.j("h<F5<1>>")),null,w.j("b7R<1>"))}}
A.b7R.prototype={
D(d){var w,v,u,t=this,s=null
t.c6G(d)
w=A.a1X(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2t$
w===$&&B.c()
w=t.bdX(v,10,w,D.ON)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7S(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7S<1>"))
w.f=new A.dqX(v,v.gaGT(),!0)
return new A.awj(B.ky(s,s,s,w,v.gab(0)),s)},
bdX(d,e,f,g){return new B.iM(this.cfb(d,e,f,g),this.$ti.j("iM<F5<1>>"))},
cfb(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdX(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cmt()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.ki1(m,Math.min(90,b5.a+o),l,n)
j=B.v6(s.b5O(new A.u7(k.b,k.d)),s.b5O(new A.u7(k.a,k.c)))
b4.a=null
b4.a=s.a1R(D.eG8).a
b4.b=null
b4.b=s.a1R(D.aeF).a
n=t.length,m=w.$ti.j("F5<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l9S(a3.a)
if(!new A.hKb(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kjD(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hKd(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hKa(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hKc(k,a4).$0()){r=3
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
a9=A.lei(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F5(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F5(a3,C.b.kR(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F5.prototype={
gb3r(){return null}}
A.b7T.prototype={}
A.bfz.prototype={
c6(d){this.cn(d)
this.b2u$=null
this.b2v$.am(0)}}
A.bfA.prototype={}
A.bfB.prototype={}
A.bfE.prototype={}
A.brk.prototype={
bQ(d,e){this.b2w$=new B.b_(0,0,0+e.a,0+e.b)},
bzZ(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2w$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bNj(d){var w,v,u,t={}
t.a=0
w=this.d.b9q()
v=new A.cSR(t,w)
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
A.akO.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPH.prototype={}
A.buc.prototype={
a0T(d){var w,v,u,t,s,r=this
C.b.am(r.dux$)
w=r.d
v=w.ajM(w.gaGT().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3r()
if(t)continue
t=r.dtt(s,v,d)
if(t)s.gb3r()}if(!t)return!1
return!0}}
A.a2U.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1X(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2u$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2U.0"))
for(p=p.j("F5<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F5(t,D.ON.dFd(t.a,!1),p)}q.b2u$=v
w=v}if(q.a.c===0)q.b2t$=w
else{s=B.cf(d,C.lP,x.w).w.b
if(s!==q.bFp$){q.bFp$=s
q.b2v$.am(0)}p=q.b2v$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.bv0(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2t$=p}return new B.cs(new A.dDO(),null)},
bv0(d,e,f,g){return new B.iM(this.d6x(d,e,f,g),this.$ti.j("iM<a2U.0>"))},
d6x(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bv0(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lBH(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F5<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F5(l.a,A.lKA(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bD4.prototype={}
A.dWF.prototype={
dfR(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWG(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.liU(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXy(){return 1}}
A.hIK.prototype={
ccM(d,e,f,g,h,i){var w,v=this,u=v.cAQ()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cBk(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dCd()
u=v.bXy()
v.r!==$&&B.cB()
v.r=u},
dCd(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAQ(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cBk(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ebZ.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHY.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHY
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtL.prototype={
a8(){return"PatternFit."+this.b}}
A.awj.prototype={
D(d){var w,v,u,t=A.a1X(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kBl(C.aa,B.aZ2(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JZ.prototype={
N(){return new A.bcY()}}
A.bcY.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqh())},
F(){this.a.c.aC(0,this.gbqh())
this.ai()},
cSz(){if(this.c!=null)this.k(new A.iBC())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gdac()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gdac(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kjA(C.aa,v,v,v,v,C.oI,C.aue,v,u,!1,!1,!1,w.a.c.gdO(0)===1?v:new B.tU(w.a.c.gdO(0),x.R),C.q8,1,v)}else return B.o7(t,new A.iBD(w),v)}}
A.e0E.prototype={
baU(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.efi.prototype={
b_C(d){return this.d.b9(0,d,new A.efj(this,d))}}
A.e0F.prototype={}
A.akP.prototype={
bNk(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zt(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zt(w,t):w
return new A.up(e.c,u,t)},
dLI(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLm()
u=d.gLm()
return new B.N(u,v.gdeX(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dyi(u.a.b,u.b.b)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdeZ())}else if(v.d!=null){u=v.a.b
w=d.dyh(u.a.a,u.b.a)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdf0())}else throw B.K(B.he("Wrapped bounds must wrap on at least one axis"))},
deY(d){var w,v=this,u=v.c
u.toString
u=v.Zt(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.up(d.c,u,v.Zt(d.b,w)))},
df_(d){var w,v=this.c
v.toString
w=this.Zt(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
df1(d){var w,v=this.d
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
A.bJ1.prototype={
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
A.e0G.prototype={
bNf(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2W(d,e){return this.bNf(d,e,x.z)},
dM8(d){return this.bNf(d,null,x.z)}}
A.Qk.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qk},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wb.prototype={
gdO(d){var w=this.w.a2W(new A.e0W(this),new A.e0X(this))
w.toString
return w},
sdIz(d){var w=this,v=w.w
w.w=d
v.a2W(new A.e10(w,d),new A.e11(w,d))
if(!w.a)w.bo()},
Md(d){var w,v,u,t,s,r,q,p=this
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
J.l1o(t,s)}t=new B.xO(p.gcRk(),null,p.gcRj(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ci(q)
p.bq7(v,u)}},
cRl(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bim(0)
w.f.$1(w.e)}},
bq7(d,e){var w=this
w.Q=!0
if(!w.a){w.bim(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bim(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2W(new A.e0R(w,v!=null),new A.e0S(w))},
b1K(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDH().hh(new A.e0V())}catch(v){w=B.am(v)
B.a6S().$1(J.cc(w))}s.y.lK(0)
s.c=!1
u=s.b
if(u!=null)u.NN(0,!1)
u=s.b
if(u!=null)u.sR(0,0)
s.bo()
u=s.b
if(u!=null)u.F()
u=s.ay
if(u!=null){t=s.ch
t===$&&B.c()
u.aC(0,t)}s.kc()},
F(){return this.b1K(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wb&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0H.prototype={
gdgX(){return A.l9n(this.b.ghk(0),new A.e0L())},
bYY(d){var w,v,u,t,s,r=this.aRa(d,d).gdHi(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pO(r,r.z6(),w.j("pO<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kD(0,t))
if(s!=null)q.push(new A.ajq(s,t))}return q},
aRa(d,e){return new A.e0O(this.b,this.a,e,d,this.c)},
dgY(d,e){var w=this.b.ghk(0)
return B.h8(w,new A.e0M(),B.Y(w).j("F.E"),x.m).ej(0,new A.e0N(e,d))},
bD7(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLI(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kD(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dLm(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cd(J.X(w.a),w.b,v.j("Cd<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdIz(d)}},
aYz(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kD(0,e)
for(v=B.Y(r),r=new B.pO(r,r.z6(),v.j("pO<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kD(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1K(f.$1(t))},
bsX(d,e){this.aYz(0,d,new A.e0K(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsX(u[v],d)},
dGz(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8D(e.b_C(s.c).bNk(0,s),d,t.y.a)
t.z=s
t.Md(0)}},
bF3(d,e,f){var w=this.aRa(f.rB(0,e),f)
this.cvy(w,d)
this.brR(w,d)},
cvy(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjp(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYz(0,w[u],new A.e0I())
break
case 3:for(w=d.bjp(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYz(0,w[u],new A.e0J())
break
case 1:case 0:return}},
brR(d,e){var w,v
for(w=d.gc3M(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsX(v.gt(v),e)}}
A.e0O.prototype={
bjp(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aCb(0,r,s))continue
q=u.h(0,t.kD(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3M(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pO(p,p.z6(),w.j("pO<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aCb(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aX1(n,s,r,t,t-5))q.aX2(n,s,r,t,t+2)}return new B.N(o,new A.e0P(n),B.Y(o).j("N<cq.E>"))},
gdHi(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
for(w=m.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aCb(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kD(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aX1(l,o,n,q,q-5))m.aX2(l,o,n,q,q+2)}}return l},
aX1(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.up(u,w,v),s=this.a.h(0,this.e.kD(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aX1(d,w,v,u,h)
return!1},
aX2(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hM5[q]
o=u+p.a
p=t+p.b
n=new A.up(w,o,p)
m=s.h(0,r.kD(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aX2(d,o,p,w,h)}}}
A.aYQ.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYQ&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YV(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFn.prototype={
a8(){return"RetinaMode."+this.b}}
A.cRZ.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYR.prototype={
N(){var w=null,v=x.m
return new A.bcX(new A.e0H(B.l0(v),B.mf(w,w,w,v,x.K),D.lyt),w,w)}}
A.bcX.prototype={
dev(){return},
gGF(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJ3(w.gGF())
w.dev()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1X(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1X(w,D.lJy)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bJ1(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ec(new B.mI(new A.iBB(),new B.kv(w,t),t.j("mI<dW.T,Hl>"))).l3(q.gcSC())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGF()
q.a.toString
r=w.baU(v.a,t,p)}else r=!0
if(r){w=q.gGF()
q.a.toString
q.f=A.kEn(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGF()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJ4(v.a,q.gGF(),B.I(x.S,x.i))
r=!0}if(r)q.boK(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJ3(q.gGF())
w=q.f
w===$&&B.c()
v=q.gGF()
q.a.toString
u=w.baU(w.a,v,null)
if(u){w=q.f
v=q.gGF()
q.a.toString
q.f=A.kEn(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGF()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJ4(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mw(u,!q.e.dgY(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajF.kv(C.m,C.m)){w=q.a
w.toString
q.e.dGz(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cs)
w=q.c
w.toString
w=A.a1X(w,D.yh)
w=w==null?null:w.a
w.toString
q.boK(w)}else{q.a.toString
if(!D.Hf.G(0,D.Hf))q.e.dLm(D.Hf)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cs)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cb9()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1X(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aV4(C.e.a_(o)))return C.a4
w=q.aoq(o)
v=q.f
v===$&&B.c()
u=v.b_C(w)
v=q.r
v===$&&B.c()
t=v.bAW(n,w)
v=q.e
v.bD7(t,u,new A.iBy(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bYY(t)
v=B.T(o).j("a1<1,JZ>")
r=B.E(new B.a1(o,new A.iBz(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iBA(w))
return new A.awj(new B.jf(C.e0,p,C.ew,C.v,r,p),p)},
bht(d,e,f){var w,v,u,t=this,s=new B.ca($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNk(0,d)
v=t.a
v.toString
u=r.b8D(w,v,s)
t.a.toString
return A.lgV(new B.dn(s,x.h),d,null,u,new A.iBs(t,e),t.gcSA(),D.Hf,t)},
cSD(d){var w,v,u=this,t=u.aoq(d.ga33(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_X(w,w.d,t,d.ga33(0))
s=u.aV4(t)
if(!s)u.boN(v,!0)
u.a.toString
u.e.bF3(D.Cs,3,v)},
boK(d){var w,v=this,u=v.aoq(d.e),t=v.r
t===$&&B.c()
w=t.bAW(d,u)
if(!v.aV4(u))v.boN(w,!0)
v.a.toString
v.e.bF3(D.Cs,Math.max(1,2),w)},
boN(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_C(d.a)
t=r.e.bD7(w,u,new A.iBt(r,u,!0))
v=w.b
C.b.a3(t,new A.iBu(A.kjg(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Md(0)},
aoq(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSB(d,e,f){B.a6S().$1(J.cc(e))
this.a.toString},
cYC(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdgX())return
w.a.toString
D.Hf.a2W(new A.iBv(w),new A.iBw(w))},
brS(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1X(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_X(w,w.d,t.aoq(v),v)
v=t.e
t.a.toString
v.brR(v.aRa(u.rB(0,Math.max(1,2)),u),D.Cs)
t.k(new A.iBx())},
aV4(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bg_.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bJ2.prototype={
F(){},
dEH(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hcF[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kaG?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kTS(),new A.e12(t),null)},
bYX(d,e){return null}}
A.cwa.prototype={}
A.bQ6.prototype={}
A.cLg.prototype={}
A.hDN.prototype={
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
A.VS.prototype={
I1(d,e){var w=null,v=B.yc(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMX(d,new B.F9(v,u.j("F9<1>")),e)
t.hL(new A.dpB(v),new A.dpC(v),x.H)
return B.aSl(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpD(this,d),1)},
xn(d,e,f,g){return this.cMY(d,e,f,g)},
cMX(d,e,f){return this.xn(d,e,f,!1)},
cMY(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dpx(c9)
c3=new A.dpw(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpz(c1,r,d0)
o=null
a9=A.l2U()
n=a9
m=new A.dpv(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.T_()
a6=!new B.A(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.T_()),$async$xn)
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
h=o==null?null:B.T_().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_t[B.e4(b0)-1]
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
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.T_().c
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
return B.e(c3.$1(B.T_()),$async$xn)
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
if(i===0){i=B.kB6(j.b,c1.a)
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
B.UB(new B.af1("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Rx?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kqP()),$async$xn)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Ub?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kqP()),$async$xn)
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
if(this!==e)w=e instanceof A.VS&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dpE.prototype={
b8D(d,e,f){var w=this,v=w.dEH(e.c,d,e),u=w.bYX(d,e)
return new A.VS(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c82()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e13.prototype={}
A.bqN.prototype={
gLm(){return D.bQf}}
A.asP.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asP(w.bF8(0,new B.mU(v.a-e,v.b-e,u)).bF8(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dyh(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqN(this.a)
w=x.D
v=v.b
return new A.asP(A.d9V(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dyi(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqN(this.a)
w=x.D
v=v.b
return new A.asP(A.d9V(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aCb(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cLi(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aCb(0,e,!1)},
gLm(){return new B.iM(this.dly(),x.bz)},
dly(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLm(d,e,f){if(e===1){t.push(f)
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
A.bJ3.prototype={
b_X(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aKa(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kxt(B.v6(w.bb(0,v.Lb(0,C.ab)),w.aO(0,v.Lb(0,C.ab))),this.a,f)},
bAW(d,e){return this.b_X(d,null,e,null)}}
A.ajq.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajq&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bJ4.prototype={
c_c(d,e){return this.d.b9(0,e,new A.e14(this,d,e))}}
A.Hl.prototype={
ga33(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VE.prototype={
cmt(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiR(),m=o.e,l=o.MZ(new B.ad(n.a,n.d),m)
n=o.gaiR()
w=o.MZ(new B.ad(n.c,n.b),m)
v=o.aK9(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.ki1(t,q,r,u)}p=o.MZ(o.gaiR().geb(),m)
n=o.gaiR()
return A.l9R(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.lal(w.f,w.r):v},
gaGT(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dMb(d){var w=this
if(d.G(0,w.r))return w
return A.di1(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dMd(d){var w=this
if(d===w.f)return w
return A.di1(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dMc(d){var w=this
if(D.OK===w.a)return w
return A.di1(w.d,D.OK,null,null,w.r,w.f,w.w,w.e)},
bNi(d,e){var w=this,v=w.cf1(d)
return A.di1(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cf1(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u7(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Sk(d,w)},
aiZ(d){return this.ys(d,null)},
MZ(d,e){var w=e==null?this.e:e
return this.a.bJg(d,w)},
ajM(d){return this.MZ(d,null)},
aK9(d){var w=this,v=d==null,u=w.ys(D.aL8,v?w.e:d)
return 2*Math.abs(w.ys(D.aeF,v?w.e:d).a-u.a)},
b9q(){return this.aK9(null)},
aKa(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiR(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aKa(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.azh(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLz(d,e,f){var w=f?-1:1,v=B.lT(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h9(v,e)},
bLy(d,e){return this.bLz(d,e,!0)},
bBp(d){return C.e.ah(d,-1/0,1/0)},
bJf(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.awW(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aK9(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MZ(new B.ad(r,t.b),v)},
aio(d){return this.bJf(d,null)},
bFK(d,e){var w=this,v=A.awW(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aKa(e,w.e))
return w.ajM(w.aiZ(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VE&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cx0.prototype={}
A.eaz.prototype={}
A.cx1.prototype={}
A.cVg.prototype={
duX(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czy(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cVi(r,d),w),new A.cVj(d),v),v.j("ak.E"))
u=A.kjD(q)
t=o.bb(0,p).jg(0,2)
return d.bNi(d.MZ(A.awW(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czy(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sk(r,u))}w=x._
l=B.E(new B.a1(l,new A.cVh(d),w),w.j("ak.E"))
q=A.kjD(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRx.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.he("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4E(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().MZ(q.gdY().bLy(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNi(v,q.gdY().bBp(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5y(u,t.b,t.c))
r=A.lam(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mn(d,e,f,g){return this.b4E(d,e,f,null,C.ab,g)},
dBV(d,e,f,g,h){return this.b4E(d,e,f,null,g,h)},
bLA(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dMd(d)
u.gdY()
v=u.a
u.cv(0,new A.a5y(w,v.b,v.c))
u.pk(new A.bx8(f,g,u.gdY()))
return!0},
b6B(d,e,f){return this.bLA(d,e,null,f)},
dBQ(d,e,f,g,h,i){return new B.c4d(this.b4E(d,e,!0,null,h,i),this.bLA(f,!0,null,i))},
c1Q(d){var w,v=this
if(!d.G(0,D.bwO)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5y(v.gdY().dMb(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dMc(e)
if(o==null)o=A.kAy(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhc(u)
if((w&2)===0)q.JA(D.a0a)
if((w&16)!==0)q.Jz(D.a0a)
t=q.bl7(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRD(D.a0a,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRC(D.a0a,p.gdY()))}p=$.iK.kW$
p===$&&B.c()
w=q.gb1k()
p.ajj(w)
p=$.iK.kW$
p===$&&B.c()
p.aAX(w)
if(!D.r8.G(0,D.r8)){q.bio()
q.bnw()}}r.cv(0,new A.a5y(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajG&&d instanceof A.aRB){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBM(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kc()}}
A.a5y.prototype={}
A.aem.prototype={
i1(d){return this.w!==d.w},
a2H(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.am_)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVB.prototype={}
A.am_.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGJ.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGH.prototype={}
A.bvD.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvD)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lD5(),C.bK,C.d5,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bwd.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8A,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwd
else w=!0
return w}}
A.aw8.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.aw8)if(D.T5.G(0,D.T5))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OK,D.T5,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRX,null,!1,this.dx,C.ka])}}
A.aOU.prototype={
N(){return new A.bVZ(null,null,null)}}
A.bVZ.prototype={
ap(){this.cad()
this.d4T()
$.bu.T$.push(new A.fCN(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cae()},
D(d){var w,v=this,u=null
v.NS(d)
v.a.toString
w=B.a([B.Wg(0,B.PL(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Cq(B.lR(new A.fCM(v,B.Ih(new B.jf(C.e0,u,C.ew,C.v,w,u),C.v,u))),u)},
dcJ(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1Q(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bu.T$.push(new A.fCK(this,w,v,d))}},
gFp(){this.a.toString
return!1},
d4T(){var w=null,v=this.a.d,u=A.kAy(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRx(new B.mW(w,w,x.f2),new A.a5y(u,v,t),$.a2())
t.fP()
t.hP$.L(0,v.gcBL())
this.e=v}}
A.bf7.prototype={
ap(){this.az()
this.a.toString},
ne(){var w=this.oq$
if(w!=null){w.bo()
w.kc()
this.oq$=null}this.x9()}}
A.bf8.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glu())
w.dD$=null
w.ai()}}
A.bvB.prototype={
bF8(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvB(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqX.prototype={
b8X(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dqY(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tS.MX(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.coQ.prototype={
bC(){var w=this.c6d(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.coP.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cWs.prototype={
bC(){var w=D.bPM.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwP.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFo.prototype={
ld(d,e){return this.c0h(0,e)},
c0h(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aY1(b3.a0F(),B.a([],x.b5),B.aH(x.er),new A.btp(new B.dn(new B.ca($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQk()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQk()
if(j==null)j=x.x.a(j)
j.np(new A.dN7(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.leC(f)
throw B.K(a2)}a2=J.l1v(b0)
l=null
if(m){l=b3.gQk()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQk()
a4=A.l1z(g,f,j==null?d.a(j):j)}else a4=A.lg7(g,f)
a3=b3.gaCe()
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
a5=B.Y(a3).j("F9<1>")
a6=new B.F9(a3,a5)
a7=new B.F9(a3,a5)
a2.a.adZ(a6.gqj(a6),new B.F9(a3,a5).gBW(),a7.geQ(a7),!0)
w=9
return B.e(e.ld(0,a4),$async$ld)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.Rx?10:12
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
A.a6r(a2,a3)
if(a1.b(A.a6r(a2,a3)))a2=A.a6r(a2,a3)
else{A.a6r(a2,a3)
A.a6r(a2,a3)
A.a6r(a2,a3)
a5=new B.ca($.cr,a0)
A.a6r(a2,a3)
a5.a=8
a5.c=A.a6r(a2,a3)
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
A.a6q(a2)
if(a1.b(A.a6q(a2)))a2=A.a6q(a2)
else{A.a6q(a2)
A.a6q(a2)
A.a6q(a2)
a3=new B.ca($.cr,a0)
A.a6q(a2)
a3.a=8
a3.c=A.a6q(a2)
a2=a3}w=22
return B.e(a2,$async$ld)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dN8(),null,null,null).b4(0).hh(new A.dN9())
case 18:w=23
return B.e(B.Ae(A.kIg(q),null,i),$async$ld)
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
A.bHP.prototype={
a0F(){this.aLc()
var w=this.x
return new B.Px(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjJ.prototype={
gQk(){return this.CW}}
A.bNF.prototype={}
A.u7.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z8(w,null).m(this.a)+", longitude:"+B.z8(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u7&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(up)","bG(khU)","bG(Qk)","~(aB6)","C(ajw)","Q(wb)","~(zT)","wb(up)","~(X5)","akO(C)","~(H2)","~(xY)","~(ai4)","~(ai5)","~(a3l)","~(as,el)","~(JT)","xT(kN,r_)","~([@])","~(@)","~(Et)","Q(r_)","akP()","~(H0)","~(wV,Q)","~(as,el?)","~({evictImageFromCache:Q})","~(as?)","qL(Qk)","C(khU)","C(Qk)","~(Wd)","~(N5)","dq(r)","~(Hl)","~(wb,as,el?)","Hl(r0)","~(H1)","JZ(ajq)","r(JZ,JZ)","~(up)","r(wb,wb)","~(Hl,mz<Hl>)","ad(u7)","aen(B,bY)","aem(B,aw8,VE)","amE<0^>(eU<0^>,eU<0^>)<de>","aF1(eU<ad>,eU<ad>)","C(C,VE)","Q(a_1)","Q(as,el)","up(wb)"])
A.js_.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jVh.prototype={
$1(d){return d.a},
$S:z+6}
A.jVi.prototype={
$1(d){return d.a},
$S:z+6}
A.jVj.prototype={
$1(d){return d.b},
$S:z+6}
A.jVk.prototype={
$1(d){return d.b},
$S:z+6}
A.iUT.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iUU.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iUW.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iUX.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iUS.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a1,w,w,!0,w,w,new A.iUQ(d),w,w),B.aY(C.fN,w,new A.iUR(d),w)],x.p),w,w,w,D.lrD)},
$S:6}
A.iUQ.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iUR.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iUV.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.v(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iV2.prototype={
$1(d){var w=this.a
return w.k(new A.iV1(w,d))},
$S:5}
A.iV1.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iV3.prototype={
$1(d){return this.a.k(new A.iV0())},
$S:3}
A.iV0.prototype={
$0(){},
$S:0}
A.iV4.prototype={
$1(d){var w=this.a
return w.k(new A.iV_(w,d))},
$S:5570}
A.iV_.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iV5.prototype={
$0(){var w=this.a
return w.k(new A.iUZ(w,this.b))},
$S:0}
A.iUZ.prototype={
$0(){return C.b.cc(this.a.ay,this.b)},
$S:0}
A.iV6.prototype={
$0(){var w=this.a
return w.k(new A.iUY(w))},
$S:0}
A.iUY.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bb8(u,t,v))},
$S:0}
A.i20.prototype={
$0(){var w=this.a
return w.k(new A.i2_(w))},
$S:0}
A.i2_.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i23.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5571}
A.iV8.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iV9.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iVf.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iVg.prototype={
$1(d){var w=this.a
return w.k(new A.iVe(w,d))},
$S:870}
A.iVe.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iVh.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iVd())},
$S:137}
A.iVd.prototype={
$0(){},
$S:0}
A.iVi.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iVa.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iVb.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iVc.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iV7.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iVl.prototype={
$1(d){var w=this.a
return w.k(new A.iVk(w,d))},
$S:5}
A.iVk.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iVm.prototype={
$0(){var w=this.a
return w.k(new A.iVj(w))},
$S:0}
A.iVj.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cXj.prototype={
$1(d){var w,v,u=this.a,t=u.c
if((t.a.a&30)!==0)return null
w=--u.a
v=u.e
v[this.b]=d
if(w!==0)return null
if(!u.b)return null
u=u.$ti.j("dg<1>")
u=B.E(new B.dg(v,u),u.j("F.E"))
t.iv(0,u)},
$S(){return this.a.$ti.j("bG(1)")}}
A.cXk.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:69}
A.dYf.prototype={
$0(){return this.a.d85(this.b)},
$S:0}
A.dYe.prototype={
$1(d){return d.ga15()},
$S(){return this.a.$ti.j("Q(CE<1>)")}}
A.dDP.prototype={
$1(d){var w,v,u=this,t=u.a.a1R(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:896}
A.diu.prototype={
$0(){},
$S:0}
A.di4.prototype={
$0(){return B.X6(this.a,-1,null)},
$S:550}
A.di5.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiA()
d.T=u
d.aL=w.gcFa()
d.aP=v.gEX()
d.bj=v.gb5a()
d.bn=u},
$S:549}
A.di6.prototype={
$0(){return B.aeb(this.a,null,null)},
$S:600}
A.di7.prototype={
$1(d){d.p2=this.a.d.gCy()},
$S:593}
A.di8.prototype={
$0(){return B.ebC(this.a,null)},
$S:543}
A.di9.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di3()},
$S:542}
A.di3.prototype={
$1(d){},
$S:74}
A.dia.prototype={
$0(){return B.aPP(this.a,null)},
$S:587}
A.dib.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di2()},
$S:585}
A.di2.prototype={
$1(d){},
$S:74}
A.dic.prototype={
$0(){return B.kDm(this.a,null)},
$S:1019}
A.did.prototype={
$1(d){var w=this.a
d.ax=w.gcGb()
d.ay=w.gcGd()
d.ch=w.gcG9()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1018}
A.dit.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFK(d.gj9(),v)
t.JA(D.a0b)
t.Jz(D.a0b)
t.a.d.Mn(u,v,!0,D.a0b)},
$S:581}
A.diq.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.dis(d,this.a,f)
d.fP()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.dir(d,w,f),x.P)},
$S:5572}
A.dis.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.dir.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.din.prototype={
$0(){var w,v=this.a.gP5(),u=this.b.a
A:{C.ane.G(0,u)
C.an7.G(0,u)
C.and.G(0,u)
C.an8.G(0,u)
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
A.dio.prototype={
$0(){var w=this.a.gaTq().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:902}
A.dip.prototype={
$0(){var w=this.a.gaTp().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:902}
A.dij.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kk_(new B.bH(d,w),1,w.j("F.E")).I(0,A.kGv(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dil(f,g),g.j("eU<0>"))
w=new A.dik(e,v)
v.b0(0,w)
return new A.dim(v,w)},
$S:5574}
A.dil.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kGv(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.dik.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dim.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dig.prototype={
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
v=(v.f!==0?v.bLz(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sk(k.d,u)
p=o.bb(0,n)
m.Mn(v.bJg(k.f!==0?k.bLy(o,p):p,u),l.a.d.gdY().e,!0,D.a0c)},
$S:284}
A.dih.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mn(w.gdY().d,w.gdY().e+v,!0,D.a0c)},
$S:1058}
A.dii.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6B(w.gdY().f+v,!0,D.a0c)},
$S:1058}
A.dif.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8A,C.yV,1,t,s)
w.fP()
q=w.jd$
q.b=!0
q.a.push(new A.die(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c60([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.die.prototype={
$1(d){if(d.gvA())this.a.e0(0)
if(d===C.dK)this.a.a28(0)},
$S:70}
A.iym.prototype={
$1(d){return d instanceof B.NB},
$S:65}
A.hq_.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5O(w)},
$S:896}
A.hq0.prototype={
$0(){return new B.iM(this.bPx(),x.Q)},
bPx(){var w=this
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
a1=D.tS.MX(0,a0.a,a0.b,o)
a2=new A.hq1(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5576}
A.hq1.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q2(B.v6(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5577}
A.hKe.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8X(o.b.b,d).a
v=o.c.b
if(!n.bzZ(w,v))return D.a52
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kNG(s,t,q.a,q.b,p.a,p.b)<=m)return D.a50}return D.a51},
$S:z+11}
A.hKg.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2w$
if(w==null)w=C.cO
$.bU()
r.c.oe(w,B.ck())}w=r.c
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
p.d=B.ck()},
$S:0}
A.hKf.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8X(n.c.b,d).a
v=B.eN()
l=n.d
v.sly(l.b)
if(!m.bzZ(w,v.c2()))return D.a52
u=l.gbL6()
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
q=B.ck()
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
o=new A.dWF(w,!1,l,m,D.bkn,s)
o.ccM(m,!1,w,D.bkn,l,s)
o.dfR(p)}return D.a51},
$S:z+11}
A.hKb.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hKc.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hKa.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hKd.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cSR.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDO.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5578}
A.dWG.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjV(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iBC.prototype={
$0(){},
$S:0}
A.iBD.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kjA(C.aa,w,w,w,w,C.oI,C.aue,w,u,!1,!1,!1,v.a.c.b,C.q8,1,w)},
$S:5579}
A.efj.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bYr(t)
r.toString
u=u.b
w=C.e.f8(s.Sk(new A.u7(0,-180),t).a/u)
v=C.e.f3(s.Sk(new A.u7(0,180),t).a/u)
return new A.akP(A.kxt(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0U.prototype={
$1(d){return null},
$S:z+3}
A.e0T.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0X.prototype={
$1(d){return this.a.c?d.gdO(d):0},
$S:z+31}
A.e0W.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e11.prototype={
$1(d){this.b.dM8(new A.e0Y(this.a))},
$S:z+3}
A.e0Y.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e10.prototype={
$1(d){var w=this.a
this.b.a2W(new A.e0Z(w),new A.e1_(w))},
$S:z+4}
A.e1_.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e0Z.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0S.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0R.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0Q(w),x.P)},
$S:z+4}
A.e0Q.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0V.prototype={
$1(d){B.a6S().$1(J.cc(d))
return!1},
$S:826}
A.e0L.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0M.prototype={
$1(d){return d.e},
$S:z+53}
A.e0N.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0K.prototype={
$1(d){return d.Q&&this.a!==D.Cs},
$S:z+7}
A.e0I.prototype={
$1(d){return!0},
$S:z+7}
A.e0J.prototype={
$1(d){return!0},
$S:z+7}
A.e0P.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iBB.prototype={
$1(d){return new A.Hl(d)},
$S:z+38}
A.iBy.prototype={
$1(d){return this.a.bht(d,!1,this.b)},
$S:z+9}
A.iBz.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_c(w.e,u.c)
w=w.gaGT()
t.a.toString
return new A.JZ(v,null,s,w,u,new A.aYQ(v,u))},
$S:z+40}
A.iBA.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iBs.prototype={
$1(d){if(this.b)this.a.cYC(d)},
$S:z+42}
A.iBt.prototype={
$1(d){return this.a.bht(d,this.c,this.b)},
$S:z+9}
A.iBu.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kjg(d.e).bb(0,w).gzM(),A.kjg(e.e).bb(0,w).gzM())},
$S:z+43}
A.iBw.prototype={
$1(d){this.a.brS()},
$S:z+3}
A.iBv.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYD())},
$S:z+4}
A.iBx.prototype={
$0(){},
$S:0}
A.e12.prototype={
$1(d){var w,v=d.ow(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cM("Missing value for placeholder: {"+B.d(d.ow(1))+"}",null))},
$S:82}
A.jl3.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ci(s)
r.d.pu(w,v)
J.kfi(r.e.c2())
return}},
$S:865}
A.jl4.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpB.prototype={
$1(d){this.a.bB(0)
return null},
$S:1060}
A.dpC.prototype={
$1(d){this.a.bB(0)
return null},
$S:110}
A.dpD.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A5("URL",v.a,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,u),B.A5("Fallback URL",v.b,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,u),B.A5("Current provider",this.b,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,x.fK)],x.bw)},
$S:160}
A.dpx.prototype={
$0(){return B.qE(new A.dpy(this.a))},
$S:0}
A.dpy.prototype={
$0(){var w=$.v1.EG$
w===$&&B.c()
return w.aDI(this.a)},
$S:0}
A.dpw.prototype={
$1(d){return B.av5(d).bU(this.a,x.E)},
$S:5580}
A.dpz.prototype={
bNX(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kfw("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lxj(s,new A.dpA(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3u(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNX(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5581}
A.dpA.prototype={
$2(d,e){this.a.a.L(0,new A.IO(d,e))
return null},
$S:5582}
A.dpv.prototype={
$2$bytes$headers(d,e){return},
$S:5583}
A.cLi.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5584}
A.e14.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:132}
A.e15.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRG||w instanceof A.aRF||w instanceof A.aRA))e.a.ph(0,d)},
$S:z+44}
A.cVi.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cVj.prototype={
$1(d){return A.awW(d,-(this.a.f*0.017453292519943295))},
$S:330}
A.cVh.prototype={
$1(d){return A.awW(d,-(this.a.f*0.017453292519943295))},
$S:330}
A.fCN.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCM.prototype={
$2(d,e){var w,v=this.a
v.dcJ(e)
w=v.e
w===$&&B.c()
return new A.aen(new A.fCL(v,this.b),w,null)},
$S:z+46}
A.fCL.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aem(new A.cVB(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCK.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bx7(D.i0W,this.c))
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
t=s.duX(w.gdY())
w.dBV(t.d,t.e,!1,C.ab,D.ajG)}}},
$S:17}
A.dqY.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.ON.b9p(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tS.MX(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C8(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:132}
A.dN7.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dN8.prototype={
$1(d){},
$S:865}
A.dN9.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6p.prototype
w.c8F=w.F
w=A.brk.prototype
w.c5v=w.bQ
w=A.a2U.prototype
w.c6G=w.D
w=A.bg_.prototype
w.cb9=w.F
w=A.bJ2.prototype
w.c82=w.F
w=A.bf7.prototype
w.cad=w.ap
w=A.bf8.prototype
w.cae=w.F
w=A.bwP.prototype
w.c6d=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bes.prototype,"gdeP","Zs",1)
v(o,"gdeO","aeM",1)
w(o,"gcX9","abQ",1)
v(o=A.bet.prototype,"gdeQ","aeO",1)
u(o,"gcRP","cRQ",22)
w(o,"gcxd","a7Q",1)
w(o=A.aY1.prototype,"gd8c","d8d",0)
w(o,"gd8e","d8f",0)
w(o,"gd8g","d8h",0)
u(o,"gd86","d87",29)
t(o,"gd8a","d8b",17)
w(o,"gd88","d89",0)
s(A,"lEI",2,null,["$1$2","$2"],["kGE",function(d,e){return A.kGE(d,e,x.C)}],48,0)
r(A,"lEJ","lkN",49)
u(A.amc.prototype,"gboV","cNN",8)
w(o=A.aRH.prototype,"gbJv","dD0",0)
u(o,"gb1k","dpN",23)
u(o,"gcRF","cRG",25)
u(o,"gcRN","cRO",12)
u(o,"gcRD","cRE",33)
u(o,"gcRH","cRI",34)
u(o,"gcRJ","cRK",39)
u(o,"gcRL","cRM",13)
u(o,"gcGb","cGc",14)
u(o,"gcGd","cGe",15)
u(o,"gcG9","cGa",16)
u(o,"gcNL","cNM",5)
u(o,"gcGn","cGo",5)
u(o,"gcDX","cDY",5)
u(o,"gcCH","cCI",5)
u(o,"gcsq","csr",8)
w(o,"gcCJ","cCK",0)
u(o,"gcFa","cFb",18)
w(o,"gcD5","cD6",0)
w(o,"gd0D","axp",0)
u(o,"gcxP","cxQ",8)
t(o,"gcRo","cRp",19)
q(o=A.bcE.prototype,"gd7N",0,0,function(){return[null]},["$1","$0"],["bvt","bvs"],20,0,0)
u(o,"gcXN","cXO",21)
u(o,"gcSq","cSr",10)
w(o=A.bCQ.prototype,"gEX","dDl",0)
w(o,"gb5a","b5b",0)
w(o,"gCy","dD_",0)
u(o,"gaiA","SC",10)
w(A.bcY.prototype,"gbqh","cSz",0)
u(o=A.akP.prototype,"gdeX","deY",2)
u(o,"gdeZ","df_",2)
u(o,"gdf0","df1",2)
t(o=A.wb.prototype,"gcRk","cRl",26)
t(o,"gcRj","bq7",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1K","F"],28,0,0)
u(o=A.bcX.prototype,"gcSC","cSD",36)
q(o,"gcSA",0,3,null,["$3"],["cSB"],37,0,0)
w(o,"gcYD","brS",0)
w(o=A.aRx.prototype,"gcBL","cBM",0)
w(o,"gix","F",0)
r(A,"lD5","kzL",50)
p(A,"mcC","a6q",51)
r(A,"mcD","a6r",52)
p(A,"mcB","kIg",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.as,[A.ajw,A.bb8,A.btp,A.aNi,A.aCn,A.aY1,A.bXK,A.cFN,A.dDN,A.iHc,A.aR1,A.r0,A.amc,A.bCQ,A.aB6,A.bxc,A.b7T,A.bfE,A.brk,A.aPH,A.buc,A.a2U,A.hIK,A.ebZ,A.bHY,A.e0E,A.e0F,A.bJ1,A.e0G,A.e0H,A.e0O,A.bJ2,A.bQ6,A.cLg,A.e13,A.bJ3,A.ajq,A.bJ4,A.Hl,A.VE,A.cx0,A.cx1,A.a5y,A.cVB,A.cGH,A.bvD,A.bwd,A.aw8,A.bvB,A.dqX,A.bwP,A.coP,A.cWs,A.u7])
u(B.mN,[A.js_,A.jVh,A.jVi,A.jVj,A.jVk,A.iUT,A.iUS,A.iV2,A.iV3,A.iV4,A.i23,A.iVg,A.iVh,A.iV7,A.iVl,A.cXj,A.dYe,A.dDP,A.di5,A.di7,A.di9,A.di3,A.dib,A.di2,A.did,A.dit,A.diq,A.dir,A.dij,A.dig,A.dih,A.dii,A.dif,A.die,A.iym,A.hq_,A.hq1,A.hKe,A.hKf,A.dDO,A.e0U,A.e0T,A.e0X,A.e0W,A.e11,A.e0Y,A.e10,A.e1_,A.e0Z,A.e0S,A.e0R,A.e0Q,A.e0V,A.e0L,A.e0M,A.e0N,A.e0K,A.e0I,A.e0J,A.e0P,A.iBB,A.iBy,A.iBz,A.iBs,A.iBt,A.iBw,A.iBv,A.e12,A.jl3,A.dpB,A.dpC,A.dpw,A.dpz,A.dpv,A.cLi,A.cVi,A.cVj,A.cVh,A.fCN,A.fCL,A.fCK,A.dN8,A.dN9])
u(B.tX,[A.a4N,A.a4O])
u(B.uH,[A.bes,A.bet])
u(B.p0,[A.iUU,A.iUW,A.iUX,A.iUQ,A.iUR,A.iUV,A.iV1,A.iV0,A.iV_,A.iV5,A.iUZ,A.iV6,A.iUY,A.i20,A.i2_,A.iV8,A.iV9,A.iVf,A.iVe,A.iVd,A.iVi,A.iVa,A.iVb,A.iVc,A.iVk,A.iVm,A.iVj,A.dYf,A.diu,A.di4,A.di6,A.di8,A.dia,A.dic,A.dis,A.din,A.dio,A.dip,A.dik,A.dim,A.hq0,A.hKg,A.hKb,A.hKc,A.hKa,A.hKd,A.cSR,A.dWG,A.iBC,A.efj,A.iBx,A.jl4,A.dpD,A.dpx,A.dpy,A.e14,A.dqY,A.dN7])
u(B.U,[A.azG,A.aen,A.aUg,A.aRK,A.bD4,A.JZ,A.aYR,A.aOU])
u(B.ac,[A.c7x,A.b6p,A.bcE,A.bZL,A.bfz,A.bcY,A.bg_,A.bf7])
u(B.a_H,[A.c7C,A.bfA])
u(B.qQ,[A.cXk,A.dil,A.iBD,A.iBA,A.iBu,A.dpA,A.e15,A.fCM])
t(A.IO,A.bXK)
t(A.cFO,A.cFN)
t(A.cRq,A.cFO)
t(A.dX9,A.dDN)
t(A.aR2,B.dG)
u(B.alX,[A.ub,A.akO,A.dtL,A.bFn,A.cRZ,A.am_,A.cGJ])
u(A.r0,[A.bxa,A.aRG,A.aRF,A.aRA,A.aw7,A.aRC,A.bx5,A.bx6,A.aRz,A.bx3,A.aRy,A.aRE,A.aRD])
u(A.bxa,[A.aRB,A.bx4,A.bx2,A.bx9,A.bx8,A.bx7])
u(B.a9a,[A.bfv,A.cfo,A.bff])
t(A.amE,A.bfv)
t(A.aF1,A.cfo)
t(A.b5c,A.bff)
t(A.aRH,A.b6p)
u(B.av,[A.bGL,A.awj])
t(A.bfB,A.bfA)
t(A.b7S,A.bfB)
t(A.agI,A.b7T)
t(A.agJ,A.bD4)
t(A.b7R,A.bfz)
t(A.F5,A.bfE)
t(A.dWF,A.hIK)
t(A.efi,A.e0E)
t(A.akP,A.e0F)
t(A.up,B.mU)
t(A.Qk,A.e0G)
t(A.wb,B.rt)
t(A.aYQ,B.Cb)
t(A.bcX,A.bg_)
t(A.cwa,A.bQ6)
t(A.hDN,B.aqN)
t(A.VS,B.uU)
t(A.dpE,A.bJ2)
u(A.e13,[A.bqN,A.asP])
t(A.eaz,A.cx0)
t(A.cVg,A.cx1)
t(A.aRx,B.f0)
t(A.aem,B.wW)
t(A.bf8,A.bf7)
t(A.bVZ,A.bf8)
t(A.coQ,A.bwP)
t(A.bFo,B.aqx)
t(A.bHP,B.aKh)
t(A.bNF,A.bHP)
t(A.bjJ,A.bNF)
w(A.bXK,B.dL)
v(A.b6p,B.m5)
w(A.bff,A.amc)
w(A.bfv,A.amc)
w(A.cfo,A.amc)
w(A.b7T,A.aPH)
v(A.bfz,A.a2U)
w(A.bfA,A.buc)
w(A.bfB,A.brk)
w(A.bfE,A.aPH)
v(A.bg_,B.m5)
w(A.bQ6,A.cLg)
v(A.bf7,B.Lm)
v(A.bf8,B.m5)
w(A.bNF,B.Zu)})()
B.pq(b.typeUniverse,JSON.parse('{"azG":{"U":[],"q":[],"w":[]},"a4N":{"U":[],"q":[],"w":[]},"bes":{"ac":["a4N"]},"c7x":{"ac":["azG"]},"c7C":{"cI":[]},"a4O":{"U":[],"q":[],"w":[]},"bet":{"ac":["a4O"]},"aNi":{"dMR":["0&"]},"aCn":{"dMR":["1"]},"aR2":{"dG":["u7"],"dx":["u7"],"dx.T":"u7","dG.T":"u7"},"bxa":{"r0":[]},"aRG":{"r0":[]},"aRF":{"r0":[]},"aRA":{"r0":[]},"aRB":{"r0":[]},"aw7":{"r0":[]},"aRC":{"r0":[]},"bx4":{"r0":[]},"bx5":{"r0":[]},"bx6":{"r0":[]},"aRz":{"r0":[]},"bx2":{"r0":[]},"bx9":{"r0":[]},"bx3":{"r0":[]},"aRy":{"r0":[]},"bx8":{"r0":[]},"aRE":{"r0":[]},"aRD":{"r0":[]},"bx7":{"r0":[]},"amE":{"eU":["1"],"cI":[]},"aF1":{"eU":["ad"],"cI":[]},"aen":{"U":[],"q":[],"w":[]},"b5c":{"eU":["1"],"cI":[]},"aRH":{"ac":["aen"]},"aUg":{"U":[],"q":[],"w":[]},"bcE":{"ac":["aUg"]},"bGL":{"av":[],"q":[],"w":[]},"aRK":{"U":[],"q":[],"w":[]},"bZL":{"ac":["aRK"]},"agJ":{"U":[],"q":[],"w":[]},"b7S":{"buc":["1","F5<1>"],"cI":[]},"b7R":{"a2U":["F5<1>","agI<1>","agJ<1>"],"ac":["agJ<1>"],"a2U.0":"F5<1>"},"bD4":{"U":[],"q":[],"w":[]},"awj":{"av":[],"q":[],"w":[]},"JZ":{"U":[],"q":[],"w":[]},"bcY":{"ac":["JZ"]},"up":{"mU":["r"],"mU.T":"r"},"wb":{"cI":[]},"aYQ":{"Cb":[],"pf":[]},"aYR":{"U":[],"q":[],"w":[]},"bcX":{"ac":["aYR"]},"VS":{"uU":["VS"],"uU.T":"VS"},"aRx":{"f0":["a5y"],"cI":[]},"aem":{"wW":["am_"],"ey":[],"eh":[],"q":[],"w":[],"wW.T":"am_"},"aOU":{"U":[],"q":[],"w":[]},"bVZ":{"ac":["aOU"]},"bFo":{"a9_":[]},"bjJ":{"Zu":[]}}'))
B.klJ(b.typeUniverse,JSON.parse('{"amc":1,"bff":1,"bfv":1,"b7T":1,"bfz":1,"bfA":1,"bfB":1,"bfE":1,"aPH":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zu"),R:w("tU<C>"),F:w("aZ<Lt>"),e:w("cR<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("btp<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iZ<E1>"),Z:w("iZ<Ef>"),c:w("iZ<JE>"),f:w("iZ<yd>"),b2:w("iZ<CO>"),aI:w("a0N<kG>"),B:w("uR<~()>"),fA:w("IO"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u7>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bxc>"),g:w("P<ad>"),ds:w("P<axh>"),v:w("P<mR>"),h6:w("P<agI<as>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMR<h<r>>>"),s:w("P<f>"),gM:w("P<up>"),l:w("P<wb>"),eP:w("P<ajq>"),o:w("P<ajw>"),p:w("P<q>"),cM:w("P<bb8>"),u:w("P<C>"),A:w("P<~(zT)>"),gG:w("aR2"),j:w("h<@>"),J:w("h<r>"),gY:w("aem"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Ce"),fK:w("VS"),P:w("bG"),U:w("VX"),X:w("e7<~(zT)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2K"),d9:w("agJ<as>"),cv:w("agI<as>"),cB:w("+bytes,response(h4,zm)"),fW:w("b2"),er:w("CE<h<r>>"),fM:w("aY1<h<r>>"),da:w("zm"),N:w("f"),ap:w("is<VS>"),aH:w("X5"),m:w("up"),K:w("wb"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zu"),d_:w("f0<Q>"),dT:w("akP"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a5a"),gk:w("ca<h<@>>"),fg:w("ca<h4>"),ek:w("ca<Q>"),V:w("ca<~>"),q:w("yt"),f5:w("bcv<h4>"),Q:w("iM<Eu>"),bz:w("iM<up>"),bf:w("iM<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("as?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.aun=new B.Am(A.lEI(),B.aB("Am<de>"))
D.bPM=new A.coP()
D.lQJ=new A.cGJ(1,"offset")
D.lQo=new A.cGH()
D.bQf=new B.uM(B.aB("uM<up>"))
D.tS=new A.iHc()
D.lRx=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.ON=new A.dX9()
D.lRw=new B.p(-180,180)
D.OK=new A.cRq()
D.Hf=new A.Qk()
D.bQp=new A.cWs()
D.r8=new A.bwd()
D.Hi=new A.bHY()
D.bRX=new A.eaz()
D.cBR=new B.bo(28,28,28,28)
D.Cs=new A.cRZ(0,"none")
D.e1D=new B.ah(58492,"MaterialIcons",null,!1)
D.e4w=new B.ah(984557,"MaterialIcons",null,!1)
D.eck=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efF=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efG=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh7=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ej4=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elB=new A.bvD(9)
D.aL8=new A.u7(0,0)
D.aeF=new A.u7(0,180)
D.eG8=new A.u7(0,-180)
D.T5=new A.u7(50.5,30.51)
D.ltu=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOa=new B.cR(null,null,D.ltu,x.e)
D.kSV=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOt=new B.cR("leve",null,D.kSV,x.e)
D.lqH=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bO2=new B.cR("moderada",null,D.lqH,x.e)
D.l2Q=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bON=new B.cR("vigorosa",null,D.l2Q,x.e)
D.haw=w([D.bOa,D.bOt,D.bO2,D.bON],B.aB("P<cR<f?>>"))
D.hcF=w(["a","b","c"],x.s)
D.hmk=w([],x.o)
D.b25=w([],x.L)
D.jeV=new B.p(0,1)
D.jfv=new B.p(1,0)
D.hM5=w([C.xO,D.jeV,D.jfv,C.bpC],B.aB("P<+(r,r)>"))
D.hYH=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajG=new A.ub(0,"mapController")
D.ajH=new A.ub(1,"tap")
D.a07=new A.ub(10,"onMultiFinger")
D.i0U=new A.ub(11,"multiFingerEnd")
D.a08=new A.ub(12,"flingAnimationController")
D.a09=new A.ub(13,"doubleTapZoomAnimationController")
D.a0a=new A.ub(14,"interactiveFlagsChanged")
D.i0V=new A.ub(16,"custom")
D.a0b=new A.ub(17,"scrollWheel")
D.i0W=new A.ub(18,"nonRotatedSizeChange")
D.ajI=new A.ub(19,"cursorKeyboardRotation")
D.ajJ=new A.ub(2,"secondaryTap")
D.a0c=new A.ub(20,"keyboard")
D.ajK=new A.ub(3,"longPress")
D.bbM=new A.ub(4,"doubleTap")
D.bbN=new A.ub(5,"doubleTapHold")
D.bbO=new A.ub(6,"dragStart")
D.bbP=new A.ub(7,"onDrag")
D.i0X=new A.ub(8,"dragEnd")
D.ajL=new A.ub(9,"multiFingerGestureStart")
D.bkn=new A.dtL(0,"none")
D.jar=new B.mU(1,1,x.D)
D.kaF=new A.bFn(0,"disabled")
D.kaG=new A.bFn(1,"server")
D.loS=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kpS=new A.bGL(null)
D.bwO=new B.b2(-1/0,-1/0)
D.lqj=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.kt2=new B.d4(D.lqj,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lxF=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktK=new B.d4(D.lxF,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kYy=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l32=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lrD=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lyt=new A.bJ1(!1,0)
D.a50=new A.akO(0,"hit")
D.a51=new A.akO(1,"visible")
D.a52=new A.akO(2,"invisible")
D.yh=new A.am_(0,"camera")
D.lJy=new A.am_(1,"controller")})();(function staticFields(){$.kwg=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lTW","kTS",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lTX","kqP",()=>B.kB3(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lTY","kTT",()=>{var u=B.aB("Hl")
return B.llU(new A.e15(),null,u,u)})
w($,"lP7","kRF",()=>B.d3([C.nh,C.ng,C.o4],B.aB("b0")))
v($,"mf3","kf5",()=>$.kU9())})()};
(a=>{a["KIyj0jga5H1VeUa596hj9Hv2PyA="]=a.current})($__dart_deferred_initializers__);