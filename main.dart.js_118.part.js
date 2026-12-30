((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kEs(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bj(w.h(d,"lat"))
if(v==null)v=r
u=B.bj(w.h(d,"lon"))
if(u==null)u=r
t=B.aW(B.d(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bT()
w=B.bj(w.h(d,"alt"))
return new A.ajv(v,u,s,w==null?r:w,r)},
kMD(d,e,f,g){var w=new A.jrV(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
ltF(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kMD(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
knP(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lz4(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lFO(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lHS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b25
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jV9(),w).aV(0,C.jl)
u=new B.a1(d,new A.jVa(),w).aV(0,C.fu)
t=new B.a1(d,new A.jVb(),w).aV(0,C.jl)
s=new B.a1(d,new A.jVc(),w).aV(0,C.fu)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b25
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b93(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajv:function ajv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jrV:function jrV(){},
jV9:function jV9(){},
jVa:function jVa(){},
jVb:function jVb(){},
jVc:function jVc(){},
kFu(d){return new A.a4M(d,null)},
ljd(){return new A.a4N(null)},
a4M:function a4M(d,e){this.d=d
this.a=e},
bb6:function bb6(d,e,f){this.a=d
this.b=e
this.c=f},
beq:function beq(d,e,f,g,h,i,j,k){var _=this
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
iUO:function iUO(d){this.a=d},
iUP:function iUP(d){this.a=d},
iUR:function iUR(d){this.a=d},
iUS:function iUS(d){this.a=d},
iUN:function iUN(){},
iUL:function iUL(d){this.a=d},
iUM:function iUM(d){this.a=d},
iUQ:function iUQ(d,e,f){this.a=d
this.b=e
this.c=f},
iUY:function iUY(d){this.a=d},
iUX:function iUX(d,e){this.a=d
this.b=e},
iUZ:function iUZ(d){this.a=d},
iUW:function iUW(){},
iV_:function iV_(d){this.a=d},
iUV:function iUV(d,e){this.a=d
this.b=e},
iV0:function iV0(d,e){this.a=d
this.b=e},
iUU:function iUU(d,e){this.a=d
this.b=e},
iV1:function iV1(d){this.a=d},
iUT:function iUT(d){this.a=d},
azF:function azF(d,e){this.c=d
this.a=e},
c7v:function c7v(){this.d=!1
this.c=this.a=null},
i1W:function i1W(d){this.a=d},
i1V:function i1V(d){this.a=d},
c7A:function c7A(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i1Z:function i1Z(d,e,f){this.a=d
this.b=e
this.c=f},
a4N:function a4N(d){this.a=d},
ber:function ber(d,e){var _=this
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
iV3:function iV3(d){this.a=d},
iV4:function iV4(d){this.a=d},
iVa:function iVa(d){this.a=d},
iVb:function iVb(d){this.a=d},
iV9:function iV9(d,e){this.a=d
this.b=e},
iVc:function iVc(d){this.a=d},
iV8:function iV8(){},
iVd:function iVd(d){this.a=d},
iV5:function iV5(d){this.a=d},
iV6:function iV6(d){this.a=d},
iV7:function iV7(d){this.a=d},
iV2:function iV2(){},
iVg:function iVg(d){this.a=d},
iVf:function iVf(d,e){this.a=d
this.b=e},
iVh:function iVh(d){this.a=d},
iVe:function iVe(d){this.a=d},
btm:function btm(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cXi:function cXi(d,e){this.a=d
this.b=e},
cXj:function cXj(d){this.a=d},
aNh:function aNh(d,e){this.a=d
this.b=e},
aCm:function aCm(d,e){this.a=d
this.$ti=e},
aY0:function aY0(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dYe:function dYe(d,e){this.a=d
this.b=e},
dYd:function dYd(d){this.a=d},
IN:function IN(d,e){this.a=d
this.b=e},
bXH:function bXH(){},
kDK(d){var w=Math.sin(A.klO(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
klO(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFM:function cFM(){},
cFN:function cFN(){},
cRp:function cRp(){},
dDM:function dDM(){},
dDO:function dDO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dX8:function dX8(){},
iH7:function iH7(){},
l9H(d,e,f,g){var w=e/2
return new A.aR0(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
khU(d,e,f,g){return new A.aR0(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l9I(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.khU(u,s,t,v)},
aR0:function aR0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aR1:function aR1(d,e){this.a=d
this.b=e},
lac(d,e,f,g,h){var w
A:{if(D.a08===h){w=new A.bx1(h,d)
break A}if(D.a09===h){w=new A.bx_(h,d)
break A}if(D.a0b===h){w=new A.bx6(h,d)
break A}if(D.bbP===h||D.a07===h||D.bbN===h||D.ajG===h||D.a0c===h||D.i0V===h){w=new A.aRA(f,h,d)
break A}w=null
break A}return w},
ub:function ub(d,e){this.a=d
this.b=e},
r0:function r0(){},
bx7:function bx7(){},
aRF:function aRF(d,e){this.a=d
this.b=e},
aRE:function aRE(d,e){this.a=d
this.b=e},
aRz:function aRz(d,e){this.a=d
this.b=e},
aRA:function aRA(d,e,f){this.f=d
this.a=e
this.b=f},
aw6:function aw6(d,e){this.a=d
this.b=e},
aRB:function aRB(d,e){this.a=d
this.b=e},
bx1:function bx1(d,e){this.a=d
this.b=e},
bx2:function bx2(d,e){this.a=d
this.b=e},
bx3:function bx3(d,e){this.a=d
this.b=e},
aRy:function aRy(d,e){this.a=d
this.b=e},
bx_:function bx_(d,e){this.a=d
this.b=e},
bx6:function bx6(d,e){this.a=d
this.b=e},
bx0:function bx0(d,e){this.a=d
this.b=e},
aRx:function aRx(d,e){this.a=d
this.b=e},
bx5:function bx5(d,e,f){this.f=d
this.a=e
this.b=f},
aRD:function aRD(d,e){this.a=d
this.b=e},
aRC:function aRC(d,e){this.a=d
this.b=e},
bx4:function bx4(d,e){this.a=d
this.b=e},
kGw(d,e,f){return new A.amD(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("amD<0>"))},
lkD(d,e){return new A.aF0(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0)},
kGn(d,e,f){return new A.b5b(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uR(B.I(x.M,x.S),x.B),0,f.j("b5b<0>"))},
lad(d,e,f){var w,v=d.gjW()
if(v>0)return d.jg(0,v)
w=e.gjW()
if(w>0)return e.jg(0,w)
return f},
amb:function amb(){},
amD:function amD(d,e,f,g,h,i,j){var _=this
_.aE_$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aF0:function aF0(d,e,f,g,h,i){var _=this
_.aE_$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i},
b5b:function b5b(d,e,f,g,h,i,j){var _=this
_.aE_$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Cf$=i
_.$ti=j},
aem:function aem(d,e,f){this.c=d
this.d=e
this.a=f},
aRG:function aRG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dit:function dit(){},
di3:function di3(d){this.a=d},
di4:function di4(d){this.a=d},
di5:function di5(d){this.a=d},
di6:function di6(d){this.a=d},
di7:function di7(d){this.a=d},
di8:function di8(d,e){this.a=d
this.b=e},
di2:function di2(){},
di9:function di9(d){this.a=d},
dia:function dia(d,e){this.a=d
this.b=e},
di1:function di1(){},
dib:function dib(d){this.a=d},
dic:function dic(d){this.a=d},
dis:function dis(d){this.a=d},
dip:function dip(d){this.a=d},
dir:function dir(d,e,f){this.a=d
this.b=e
this.c=f},
diq:function diq(d,e,f){this.a=d
this.b=e
this.c=f},
dim:function dim(d,e,f){this.a=d
this.b=e
this.c=f},
din:function din(d,e){this.a=d
this.b=e},
dio:function dio(d,e){this.a=d
this.b=e},
dii:function dii(){},
dik:function dik(d,e){this.a=d
this.b=e},
dij:function dij(d,e){this.a=d
this.b=e},
dil:function dil(d,e){this.a=d
this.b=e},
dif:function dif(d,e){this.a=d
this.b=e},
dig:function dig(d,e){this.a=d
this.b=e},
dih:function dih(d,e){this.a=d
this.b=e},
die:function die(d,e,f){this.a=d
this.b=e
this.c=f},
did:function did(d){this.a=d},
b6n:function b6n(){},
bfd:function bfd(){},
bft:function bft(){},
cfm:function cfm(){},
aUf:function aUf(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcC:function bcC(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iyh:function iyh(){},
bCN:function bCN(){this.a=null},
aB5:function aB5(d,e){this.a=d
this.b=e},
bGI:function bGI(d){this.a=d},
kAs(d,e,f,g){return new A.bx9(f,d,g,e)},
bx9:function bx9(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRJ:function aRJ(d,e){this.c=d
this.a=e},
bZJ:function bZJ(){var _=this
_.c=_.a=_.e=_.d=null},
hpV:function hpV(d,e){this.a=d
this.b=e},
hpW:function hpW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hpX:function hpX(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7Q:function b7Q(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2v$=h
_.dut$=i
_.a=j
_.$ti=k},
hK9:function hK9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hKb:function hKb(d,e,f){this.a=d
this.b=e
this.c=f},
hKa:function hKa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agH:function agH(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agI:function agI(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7P:function b7P(d,e,f,g,h){var _=this
_.b2s$=d
_.b2t$=e
_.b2u$=f
_.bFo$=g
_.c=_.a=null
_.$ti=h},
hK6:function hK6(d,e){this.a=d
this.b=e},
hK7:function hK7(d,e){this.a=d
this.b=e},
hK5:function hK5(d){this.a=d},
hK8:function hK8(d,e){this.a=d
this.b=e},
F4:function F4(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7R:function b7R(){},
bfx:function bfx(){},
bfy:function bfy(){},
bfz:function bfz(){},
bfC:function bfC(){},
brh:function brh(){},
cSQ:function cSQ(d,e){this.a=d
this.b=e},
akN:function akN(d,e){this.a=d
this.b=e},
aPG:function aPG(){},
bu9:function bu9(){},
a2T:function a2T(){},
dDN:function dDN(){},
bD1:function bD1(){},
ebZ(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
liK(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ebZ(p,o,t,t,r,q),k=A.ebZ(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ebY(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ebZ(v,u,t,t,r,q)
o=u
p=v}else{k=A.ebZ(v,u,t,t,r,q)
m=u
n=v}}},
dWE:function dWE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWF:function dWF(d,e){this.a=d
this.b=e},
hIF:function hIF(){},
ebY:function ebY(d,e){this.a=d
this.b=e},
bHV:function bHV(){},
dtK:function dtK(d,e){this.a=d
this.b=e},
awi:function awi(d,e){this.c=d
this.a=e},
JY:function JY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcW:function bcW(){this.c=this.a=null},
iBx:function iBx(){},
iBy:function iBy(d){this.a=d},
kEf(d,e,f){return new A.efh(B.I(x.S,x.dT),d,f,e)},
e0D:function e0D(){},
efh:function efh(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
efi:function efi(d,e){this.a=d
this.b=e},
e0E:function e0E(){},
akO:function akO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
up:function up(d,e,f){this.c=d
this.a=e
this.b=f},
bIZ:function bIZ(d,e){this.a=d
this.b=e},
e0F:function e0F(){},
Qj:function Qj(){},
lgL(d,e,f,g,h,i,j,k){return new A.wb(j.a2V(new A.e0S(k),new A.e0T()),k,e,h,i,j,f,d,g,$.a2())},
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
e0T:function e0T(){},
e0S:function e0S(d){this.a=d},
e0W:function e0W(d){this.a=d},
e0V:function e0V(d){this.a=d},
e10:function e10(d,e){this.a=d
this.b=e},
e0X:function e0X(d){this.a=d},
e1_:function e1_(d,e){this.a=d
this.b=e},
e0Z:function e0Z(d){this.a=d},
e0Y:function e0Y(d){this.a=d},
e0R:function e0R(d){this.a=d},
e0Q:function e0Q(d,e){this.a=d
this.b=e},
e0P:function e0P(d){this.a=d},
e0U:function e0U(){},
e0G:function e0G(d,e,f){this.a=d
this.b=e
this.c=f},
e0K:function e0K(){},
e0L:function e0L(){},
e0M:function e0M(d,e){this.a=d
this.b=e},
e0J:function e0J(d){this.a=d},
e0H:function e0H(){},
e0I:function e0I(){},
e0N:function e0N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0O:function e0O(d){this.a=d},
aYP:function aYP(d,e){this.a=d
this.b=e},
bFk:function bFk(d,e){this.a=d
this.b=e},
cRY:function cRY(d,e){this.a=d
this.b=e},
aYQ:function aYQ(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bcV:function bcV(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kw$=e
_.dD$=f
_.c=_.a=null},
iBw:function iBw(){},
iBt:function iBt(d,e){this.a=d
this.b=e},
iBu:function iBu(d,e){this.a=d
this.b=e},
iBv:function iBv(d){this.a=d},
iBn:function iBn(d,e){this.a=d
this.b=e},
iBo:function iBo(d,e,f){this.a=d
this.b=e
this.c=f},
iBp:function iBp(d){this.a=d},
iBr:function iBr(d){this.a=d},
iBq:function iBq(d){this.a=d},
iBs:function iBs(){},
bfY:function bfY(){},
bJ_:function bJ_(){},
e11:function e11(d){this.a=d},
cw9:function cw9(){},
bQ3:function bQ3(){},
cLf:function cLf(){},
lx9(d,e){var w,v={},u=new B.ca($.cr,x.fg),t=new B.bct(u,x.f5),s=new A.hDI(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slx(d.w.h2(new A.jkZ(v,s,e,t,w),!0,new A.jl_(s,t),t.gb0v()))
return u},
jkZ:function jkZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jl_:function jl_(d,e){this.a=d
this.b=e},
hDI:function hDI(d){this.a=d
this.b=0
this.c=null},
VR:function VR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpA:function dpA(d){this.a=d},
dpB:function dpB(d){this.a=d},
dpC:function dpC(d,e){this.a=d
this.b=e},
dpw:function dpw(d){this.a=d},
dpx:function dpx(d){this.a=d},
dpv:function dpv(d){this.a=d},
dpy:function dpy(d,e,f){this.a=d
this.b=e
this.c=f},
dpz:function dpz(d){this.a=d},
dpu:function dpu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpD:function dpD(d,e,f){this.f=d
this.r=e
this.a=f},
kIs(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kxl(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kIs(new B.ad(u,t).jg(0,e))
v=A.d9U(w,w)}else{u=A.kIs(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9U(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.jar))}return new A.asO(v,f)},
e12:function e12(){},
bqK:function bqK(d){this.a=d},
asO:function asO(d,e){this.b=d
this.a=e},
cLh:function cLh(d){this.a=d},
bJ0:function bJ0(d){this.a=d},
ajp:function ajp(d,e){this.a=d
this.b=e},
bJ1:function bJ1(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e13:function e13(d,e,f){this.a=d
this.b=e
this.c=f},
Hk:function Hk(d){this.a=d},
e14:function e14(){},
di0(d,e,f,g,h,i,j,k){return new A.VD(e,g,f,d,k,i,h,j)},
kAq(d){return new A.VD(D.OK,null,null,D.T5,13,0,D.bwO,null)},
lab(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VD:function VD(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cx_:function cx_(){},
eay:function eay(){},
cx0:function cx0(){},
cVf:function cVf(d,e,f){this.a=d
this.b=e
this.c=f},
cVh:function cVh(d,e){this.a=d
this.b=e},
cVi:function cVi(d){this.a=d},
cVg:function cVg(d){this.a=d},
aRw:function aRw(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5x:function a5x(d,e,f){this.a=d
this.b=e
this.c=f},
a1W(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
ael:function ael(d,e,f){this.w=d
this.b=e
this.a=f},
cVA:function cVA(d,e,f){this.a=d
this.b=e
this.c=f},
alZ:function alZ(d,e){this.a=d
this.b=e},
cGI:function cGI(d,e){this.a=d
this.b=e},
cGG:function cGG(){},
kzD(d,e){return 0.002777777777777778*e.e*d},
bvA:function bvA(d){this.a=d},
bwa:function bwa(){},
aw7:function aw7(d,e){this.e=d
this.dx=e},
aOT:function aOT(d,e,f){this.c=d
this.d=e
this.a=f},
bVW:function bVW(d,e,f){var _=this
_.d=!1
_.e=$
_.kw$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCM:function fCM(d){this.a=d},
fCL:function fCL(d,e){this.a=d
this.b=e},
fCK:function fCK(d,e){this.a=d
this.b=e},
fCJ:function fCJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bf5:function bf5(){},
bf6:function bf6(){},
d9U(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvy(new B.mU(s,v,t),new B.mU(r,u,t))},
bvy:function bvy(d,e){this.a=d
this.b=e},
dqW:function dqW(d,e,f){this.a=d
this.b=e
this.c=f},
dqX:function dqX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
coP:function coP(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
coO:function coO(){},
cWr:function cWr(){},
bwM:function bwM(){},
a6p(d){return d.b===503},
a6q(d,e){return!1},
kI8(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bFl:function bFl(d){this.a=d},
dN6:function dN6(d){this.a=d},
dN7:function dN7(){},
dN8:function dN8(){},
lfY(d,e){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bi5()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bHM(v,d,e,B.iS(new B.a8k(),new B.a8l(),u,u))},
l1p(d,e,f){var w=null,v=B.yc(w,w,w,w,!0,x.J),u=$.bi5()
if(!u.b.test(d))B.W(B.cJ(d,"method","Not a valid method"))
u=x.N
return new A.bjG(f,v,d,e,B.iS(new B.a8k(),new B.a8l(),u,u))},
bHM:function bHM(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjG:function bjG(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNC:function bNC(){},
u7:function u7(d,e){this.a=d
this.b=e},
laa(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
r=B.Y(f)
w=new B.Cc(J.X(f.a),f.b,r.j("Cc<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.K(B.cM("Iterables do not have same length.",null))},
l9d(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cc(J.X(d.a),d.b,w.j("Cc<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l2K(){var w=$.kw8
if(w==null)w=$.kw8=new A.cw9()
return w},
kj8(d){return new B.ad(d.a,d.b)},
awV(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kjv(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v6(new B.ad(t,s),new B.ad(v,u))},
le8(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kNy(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kn1(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kNy(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.kn1(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.kn1(d,m.c2(),f,g,h)}},
lKp(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kn1(e,0,w,f*f,v)
v.push(e[w])
return v},
lBx(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tR.b73(0,0,w)
u=f*e
t=D.tR.b73(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajv.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4M.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.beq(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hmk)}}
A.bb6.prototype={}
A.beq.prototype={
ap(){this.az()
this.aeM()},
aeM(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeM=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.e(t.akc(new B.A(Date.now(),0,!1).aN(-3456e10),new B.A(Date.now(),0,!1)),$async$aeM)
case 4:s=a0.cd(a1.ay(a3,new A.iUO(d)))
if(s!=null){r=J.x(s)
q=B.a3(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a3(r.h(s,"intensity"))
u.y=B.ba(B.d(r.h(s,"started_at"))).bT()
p=r.h(s,"ended_at")==null?null:B.ba(B.d(r.h(s,"ended_at"))).bT()
if(p!=null)u.z.san(0,C.h.q(C.e.a_(C.h.a9(p.by(u.y).a,1e6)/60)))
o=B.bj(r.h(s,"distance_m"))
if(o==null)o=null
if(o!=null){q=C.e.A(o/1000,2)
u.Q.san(0,B.V(q,".",","))}n=B.bj(r.h(s,"calories"))
if(n!=null)u.as.san(0,C.h.q(C.e.a_(n)))
m=B.bj(r.h(s,"avg_hr"))
if(m!=null)u.at.san(0,C.e.q(m))
q=B.a3(r.h(s,"notes"))
if(q==null)q=""
u.ax.san(0,q)
q=B.a3(r.h(s,"source"))
u.CW=q==null?"manual":q
l=r.h(s,"route")
if(x.j.b(l)){r=B.a([],x.o)
for(q=J.X(l);q.l();){k=q.gt(q)
if(A.kEs(k)!=null){j=A.kEs(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.am9(d),$async$aeM)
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
q.push(new A.bb6(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iUP(u))
return B.k(null,v)}})
return B.l($async$aeM,v)},
Zr(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zr=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.kt2)
w=1
break}r.k(new A.iUR(r))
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
return B.e(q.af8(p),$async$Zr)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Zr)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.ajl(h,n),$async$Zr)
case 14:case 13:n=$.Fp().$1(30)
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
if(r.c!=null){r.k(new A.iUS(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zr,v)},
aeL(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeL=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aU(null,null,!0,null,new A.iUN(),p,null,!0,!0,x.y),$async$aeL)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeL)
case 4:r=$.Fp().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aeL,v)},
abP(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abP=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ek(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.bb,new B.A(Date.now(),0,!1).aN(864e8)),$async$abP)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.ng(p,null,new B.eP(B.dy(s),B.er(s))),$async$abP)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iUQ(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abP,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bd
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhs(k.w,k.x)
t=B.a0(k.gv().n(0,$.Z8(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdeK(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F5.gbF(C.F5),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oY,q,!0,!1,p,j,new A.iUY(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JK,j,j,j,j,j,k.gcX5(),!1,j,j,j,j,j,C.bAo,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ej4,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iUZ(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lH,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.eh7,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hA(!1,j,new A.iV_(k),D.haw,B.d3([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lH,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.eck,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.ko8(v==null?B.kNY(B.bhs(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cH(4,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJV,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cH(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efG,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cH(2,C.au,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efF,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.aw,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dh(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iV0(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aT,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cN(C.ba,j,j,B.cv(C.az,D.kYy,new A.iV1(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.azF(t,j),C.R,B.b("Subida: "+B.eR(A.knP(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uA,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gdeL()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.B,j,C.A,!1),j,j)}}
A.azF.prototype={
N(){return new A.c7v()}}
A.c7v.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u7(u.a,u.b))}w=B.cn(12)
if(o.d&&k.length>1){t=B.ciU()
t=new A.bFl(t==null?new B.a_5(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dpD(t,!0,B.I(s,s))
s=$.kTL()
t=new A.aYQ("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kaF
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agH(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kAs(B.c8(n,n,C.M,n,n,new B.cg(s,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOT(B.a([t,new A.agI(r,0.3,n,x.d9),new A.aRJ(B.a([q,A.kAs(B.c8(n,n,C.M,n,n,new B.cg(p,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kpS],x.p),new A.aw7(new A.cVf(k,D.cBR,18),D.elB),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lHS(l)
r=m.CW
if(r==null)r=m.y
t=B.q8(new B.D(C.B,B.ky(n,n,n,new A.c7A(s,m.b,r,n),C.bC),n),new B.cg(t,n,n,n,n,n,n,C.aF),C.h5)}t=B.a([new B.TO(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e4w:C.acj,n,n,n)
t.push(new B.cN(C.ba,n,n,B.cv(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i1W(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7A.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gns()
v=new A.i1Z((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fo(u.r,C.bZ,null,null,t)
s.bV(new B.mh(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h6(v.$1(q).a,v.$1(q).b)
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
A.a4N.prototype={
N(){return new A.ber(C.c7,B.a([],x.o))}}
A.ber.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.keY().CO(0,!1)
this.ai()},
W4(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W4=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.ciZ().aFd(),$async$W4)
case 3:if(!e){t.k(new A.iV3(t))
u=!1
w=1
break}w=4
return B.e($.ciZ().Lf(),$async$W4)
case 4:s=e
w=s===C.Lm?5:6
break
case 5:w=7
return B.e($.ciZ().wM(0),$async$W4)
case 7:s=e
case 6:if(s===C.Lm||s===C.a_Z){t.k(new A.iV4(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W4,v)},
aeN(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeN=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iVa(t))
w=3
return B.e(t.W4(),$async$aeN)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.keY().CO(0,!0),$async$aeN)
case 4:t.ay=$.ciZ().b90(new A.coP(D.bQp,C.hZG,3,null)).a1b(t.gcRL(),new A.iVb(t))
t.ch=B.uq(C.ld,new A.iVc(t))
t.k(new A.iVd(t))
case 1:return B.k(u,v)}})
return B.l($async$aeN,v)},
cRM(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajv(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.ltF(s,u))return
if(s!=null)r.ax=r.ax+A.kMD(s.a,s.b,w,v)
t.push(u)},
a7P(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7P=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.keY().CO(0,!1),$async$a7P)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iV5(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ktK)
w=1
break}r.k(new A.iV6(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lz4(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af8(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.knP(g)),"source","gps","route",n],x.N,x.z)),$async$a7P)
case 8:g=$.Fp().$1(30)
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
if(r.c!=null){r.k(new A.iV7(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7P,v)},
clt(d){var w=new A.iV2(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Z8(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhs(k.w,j)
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
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oY,q,!0,!1,p,j,new A.iVg(k),j,j,x.N))}r.push(C.c2)
q=k.clt(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0P(C.p2),j,j,j))
r.push(C.S)
q=k.adQ("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adQ("Ritmo",A.lFO(f)+" /km")
o=k.at
r.push(B.bd(C.pB,B.a([q,p,k.adQ("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adQ("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adQ("Subida",B.eR(A.knP(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.azF(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m_,B.b(h,j,j,j,j,j,B.bs(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c6(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cu(!1,C.M,j,C.DM,j,j,C.bAT,j,j,j,k.gdeM(k),j,j))
else{g=k.y
r=B.aK(g?C.ue:D.e1D,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iVh(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lH,B.af(B.cu(!1,C.M,j,C.Sm,j,j,q,j,j,j,g?j:k.gcxa(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dC6(!u,B.aD(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adQ(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.btm.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cXi(u,v),x.P).hh(new A.cXj(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNh.prototype={
bzs(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNh&&J.H(this.a,e.a)&&this.b===e.b},
$idMQ:1}
A.aCm.prototype={
bzs(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCm&&J.H(this.a,e.a)},
$idMQ:1}
A.aY0.prototype={
c3F(d){var w,v,u,t=this,s=B.yc(null,t.gd88(),t.gd8a(),t.gd8c(),!1,t.$ti.c)
s.r=new A.dYe(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzs(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d89(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd82(),v.gd84(),v.gd86())},
d8b(){if(!this.d.ej(0,new A.dYd(this)))return
this.b.wI(0)},
d8d(){this.b.pH(0)},
d81(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d83(d){var w,v,u
this.c.push(new A.aCm(d,this.$ti.j("aCm<1>")))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d87(d,e){var w,v,u
this.c.push(new A.aNh(d,e))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d85(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IN.prototype={}
A.bXH.prototype={}
A.cFM.prototype={}
A.cFN.prototype={
bJf(d,e){var w=D.tR.b73(d.a,d.b,256*Math.pow(2,e))
return new A.u7(A.klO((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.klO(w.a*57.29577951308232/6378137,180))},
bYo(d){var w=256*Math.pow(2,d),v=D.tR.MX(0,-20037508.342789244,-20037508.342789244,w),u=D.tR.MX(0,20037508.342789244,20037508.342789244,w)
return B.v6(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cRp.prototype={
Sk(d,e){var w=D.tR.MX(0,111319.49079327358*d.b,A.kDK(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDM.prototype={
b5N(d){var w=this.a1Q(d)
return new B.ad(w.a,w.b)},
b9o(){var w=this.a1Q(D.aL8).a,v=this.a1Q(D.aeF).a
return 2*(w>v?w-v:v-w)},
dF9(d,e){var w=B.eN(),v=this.b9o()
return B.z3(d.length,new A.dDO(this,null,w,d,!1,v),!1,x.n)}}
A.dX8.prototype={
a1Q(d){return new B.p(111319.49079327358*d.b,A.kDK(d.a))}}
A.iH7.prototype={
MX(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b73(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aR0.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aR0&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aR1.prototype={
nD(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u7(v+(t-v)*d,w+(u.b-w)*d)}}
A.ub.prototype={
a8(){return"MapEventSource."+this.b}}
A.r0.prototype={}
A.bx7.prototype={}
A.aRF.prototype={}
A.aRE.prototype={}
A.aRz.prototype={}
A.aRA.prototype={
gaJ(d){return this.f}}
A.aw6.prototype={}
A.aRB.prototype={}
A.bx1.prototype={}
A.bx2.prototype={}
A.bx3.prototype={}
A.aRy.prototype={}
A.bx_.prototype={}
A.bx6.prototype={}
A.bx0.prototype={}
A.aRx.prototype={}
A.bx5.prototype={
gaJ(d){return this.f}}
A.aRD.prototype={}
A.aRC.prototype={}
A.bx4.prototype={}
A.amb.prototype={
agr(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gboU()
u.o_(w)
u=v.b
u.b0(0,t)
u.o_(w)},
ags(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboU()
u.k8(w)
u=v.b
u.aC(0,t)
u.k8(w)},
cNJ(d){var w=this
if(w.gbs(w)!==w.aE_$){w.aE_$=w.gbs(w)
w.Sz(w.gbs(w))}}}
A.amD.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aF0.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b5b.prototype={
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
A.aem.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRG(new A.bCN(),new B.aPd(B.I(x.S,x.ex)),new B.f0(!1,w,v),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.f0(!1,w,v),new B.f0(!1,w,v),new B.f0(!1,w,v),null,null)},
djc(d,e,f){return this.c.$3(d,e,f)}}
A.aRG.prototype={
garz(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bJ()
v.fx=w
t=w}return t},
gaqg(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bJ()
v.go=w
u=w}return u},
boj(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP5(){var w=this.xr
w===$&&B.c()
return w},
gaTp(){var w=this.y1
w===$&&B.c()
return w},
gaTo(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJu())
w=v.garz()
w.fP()
w.hP$.L(0,v.gcD2())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcxM())
w=v.gaqg()
w.fP()
w.hP$.L(0,v.gcCG())
w.fP()
w=w.jd$
w.b=!0
w.a.push(v.gcsm())
w=$.iK.kW$
w===$&&B.c()
w.aAV(v.gb1j())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bnv()},
e2(){var w=this
w.f=w.bhb((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJu())
v.garz().F()
v.gaqg().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iK.kW$
w===$&&B.c()
w.aji(v.gb1j())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bin()
v.c8C()},
dCX(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.boj(w.gdY().e)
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
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.dit())},
dpJ(d){var w
if(d instanceof B.Vu||d instanceof B.Ea){this.a.d.gfZ(0)
w=$.kRx()
w=w.gfA(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bhb(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NR,new B.iZ(new A.di3(v),new A.di4(v),x.f))
u.i(0,C.NQ,new B.iZ(new A.di5(v),new A.di6(v),x.Z))
if(d)u.i(0,C.NT,new B.iZ(new A.di7(v),new A.di8(v,w),x.b2))
if(d)u.i(0,C.NS,new B.iZ(new A.di9(v),new A.dia(v,w),x.G))
u.i(0,C.bDK,new B.iZ(new A.dib(v),new A.dic(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.djc(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wS(!0,s,B.Gz(C.ju,new A.aUf(new B.y0(q,u,s,!1,s),t.gcNH(),t.gcGk(),t.gcCE(),t.gcDU(),r,t.d,s),s,t.gcRz(),t.gcRB(),t.gcRD(),t.gcRF(),s,t.gcRH(),t.gcRJ()),"FlutterMap",s,s,w,!0,s,s,s,t.gcRk(),s,s)},
cRC(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJl(d.gj9())
w=v.a.d
w.pk(new A.aRD(D.ajI,w.gdY()))}v.a.d.gfZ(0)},
cRK(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6A(v.aJl(d.gj9()),!0,D.ajI)
v.a.d.gfZ(0)},
cRA(d){--this.x
this.a.d.gfZ(0)},
cRE(d){this.a.d.gfZ(0)},
cRG(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJl(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6A(w,!0,D.ajI)
t.a.d.gfZ(0)},
cRI(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u6.js$.b6a(0,d,new A.dis(this))},
bl6(d){return 7},
aJl(d){var w,v=this.c
v.toString
w=B.cf(v,C.eJ,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JA(d){var w,v,u=this
u.ax=!1
w=u.garz()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pk(new A.aRy(d,w.gdY()))}},
Jz(d){var w=this.gaqg(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pk(new A.aRx(d,w.gdY()))}},
cG9(d){var w,v,u=this,t=u.x===1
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
u.fr=t.gdY().aim(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cGb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kzD(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mn(w.gdY().d,t,!0,D.bbN)}return}s=d.r*57.29577951308232
if(e.r)e.cG5(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bl6(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blO(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.aw6(D.ajL,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJe(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btp(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().MZ(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.aw6(D.ajL,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mn(o,n,!0,D.a07)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRD(D.a07,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aiY(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aiY(w.aim(u))
o=f.aO(0,A.awV(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajL(o)
v=e.a.d
u.dBM(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a07)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cG5(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.aw6(D.bbO,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btp(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiY(w.gdY().d).aO(0,v)
w.Mn(w.gdY().ajL(u),w.gdY().e,!0,D.bbP)}},
cG7(d){var w,v,u,t,s,r,q,p=this
p.axn()
w=p.r?D.i0X:D.i0U
if(p.z){p.z=!1
v=p.a.d
v.pk(new A.aRC(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pk(new A.aRB(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjW()
if(t<800||v){if(!v){v=p.a.d
v.pk(new A.bx2(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.lad(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gns()))
s=x.dJ
v=p.garz()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2C(B.bHy(1,5,1000),t/1000)},
cNI(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajH)
v.Jz(D.ajH)
w=v.a.d
w.gdY().aim(d.b)
w.gfZ(0)
w.pk(new A.aRF(D.ajH,w.gdY()))},
cGl(d){var w
this.JA(D.ajJ)
this.Jz(D.ajJ)
w=this.a.d
w.gdY().aim(d.b)
w.gfZ(0)
w.pk(new A.aRE(D.ajJ,w.gdY()))},
cDV(d){var w,v=this
if(v.k2.a)return
v.axn()
v.JA(D.ajK)
v.Jz(D.ajK)
w=v.a.d
w.gdY().aim(d.b)
w.gfZ(0)
w.pk(new A.aRz(D.ajK,w.gdY()))},
cCF(d){var w,v,u,t,s,r,q=this
q.axn()
q.JA(D.bbM)
q.Jz(D.bbM)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blO(w.gdY().e,2)
u=q.a.d.gdY().bFJ(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gfZ(0)
w=s.j("kU<dx.T>")
r=q.gaqg()
q.id=new B.dw(r,new B.kU(new B.nN(C.d5),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gfZ(0)
w=x.gG.j("kU<dx.T>")
q.k1=new B.dw(r,new B.kU(new B.nN(C.d5),new A.aR1(s.d,u),w),w.j("dw<dx.T>"))
r.A2(0,0)}},
csn(d){var w,v=this
if(d===C.j0){w=v.a.d
w.pk(new A.bx0(D.a09,w.gdY()))
v.y=!0}else if(d===C.dK){v.y=!1
w=v.a.d
w.pk(new A.aRx(D.a09,w.gdY()))}},
cCH(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mn(w,t.b.bE(0,v.gR(v)),!0,D.a09)},
cF8(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0z())},
cD3(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bx3(D.a08,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aiY(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.awV(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajL(r)
w=p.a.d
w.Mn(q,w.gdY().e,!0,D.a08)},
axn(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxN(d){var w
if(d===C.dK){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRy(D.a08,w.gdY()))}},
bnv(){var w=this,v=w.x2=w.boj(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQL(B.R([C.FI,new B.ad(0,u),C.FH,new B.ad(0,v),C.FG,new B.ad(u,0),C.FF,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQL(B.R([C.ana,-0.03,C.anc,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQL(B.R([C.anb,-3,C.an9,3],t,s),0,s)
s=w.boi()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bin(){var w,v,u,t,s=this,r=s.p3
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
w.yU()}for(r=s.gaTo(),r=new B.cm(r,r.r,r.e,B.Y(r).j("cm<2>"));r.l();){w=r.d.a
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
cRl(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kr(new A.dim(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.Ea){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.ca($.cr,x.V),x.h)}J.l0P(w.lX())}if(e instanceof B.Vv)new A.dip(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h7}B.Kr(new A.din(u,e))
B.Kr(new A.dio(u,e))
return C.hl},
boi(){return new B.iM(this.cLM(),x.bf)},
cLM(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$boi(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dii()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP5(),new A.dif(w,D.r8),A.lEy(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTp(),new A.dig(w,D.r8),D.aun,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTo(),new A.dih(w,D.r8),D.aun,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQL(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h7(new B.bH(d,u),new A.die(this,e,f),u.j("F.E"),t)
w=B.iS(null,null,x.b,t)
A.laa(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blO(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBo(w)},
btp(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6n.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bfd.prototype={}
A.bft.prototype={}
A.cfm.prototype={}
A.aUf.prototype={
N(){var w=null
return new A.bcC(B.yc(w,w,w,w,!1,x.aH))}}
A.bcC.prototype={
ap(){this.bxn()
this.bvr()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxn()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7J(),x.H)}},
bvs(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.kkP(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bGa(t.gcXJ(),new A.iyh()).l3(t.gcSm())},
bvr(){return this.bvs(null)},
bxn(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXK(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kt(v,w.a.e)},
cSn(d){if(this.x==null)this.x=d
else this.cGj(d)},
cGj(d){var w,v,u,t,s=this,r=s.x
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
cSq(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cS8(){var w=this,v=w.w
if(v==null)return
w.Kt(v,w.a.f)
w.w=null},
cRq(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kt(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kt(d,e){return this.cXL(d,e)},
cXL(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kt=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aB5(d.a,d.b))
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
A.bCN.prototype={
dDh(){var w=this.a
return w==null?null:w.cSq()},
b5a(){var w=this.a
return w==null?null:w.cS8()},
dCW(){var w=this.a
return w==null?null:w.cRq()},
SC(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aB5.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aB5))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGI.prototype={
D(d){var w=null,v=B.v(d)
return B.hY(!0,new B.cN(C.a68,w,w,B.PK(B.l_(w,new B.D(C.ayW,B.a6(B.a([D.l32,B.qf(D.loR,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ea),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bx9.prototype={}
A.aRJ.prototype={
N(){return new A.bZJ()}}
A.bZJ.prototype={
c6(d){this.cn(d)
this.d=null},
cYi(d){this.a.toString
return B.z3(2,new A.hpV(this,D.ON),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1W(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cYi(w)}u=o.b9p()
p=Math.pow(2,o.e)
t=o.gaiQ()
s=o.gaGR()
return new A.awi(new B.jf(C.e0,q,C.ew,C.v,J.nk(new A.hpW(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7Q.prototype={
dtp(d,e,f){return this.bNi(new A.hK9(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5s(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.ck()
o.e=!1
o.f=o.r=o.w=null
u=new A.hKb(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNi(new A.hKa(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agH.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agH&&v.b===e.b&&v.d.G(0,e.d)&&C.HF.G(0,C.HF)&&D.Hi.G(0,D.Hi)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbL5(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HF,null,null,D.Hi,C.vk,C.Gm,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbL5())
v=w.ax=B.cW(v)}return v},
gb3q(){return null}}
A.agI.prototype={
N(){var w=this.$ti
return new A.b7P($,null,B.I(x.S,w.j("h<F4<1>>")),null,w.j("b7P<1>"))}}
A.b7P.prototype={
D(d){var w,v,u,t=this,s=null
t.c6D(d)
w=A.a1W(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2s$
w===$&&B.c()
w=t.bdW(v,10,w,D.ON)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7Q(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7Q<1>"))
w.f=new A.dqW(v,v.gaGR(),!0)
return new A.awi(B.ky(s,s,s,w,v.gab(0)),s)},
bdW(d,e,f,g){return new B.iM(this.cf8(d,e,f,g),this.$ti.j("iM<F4<1>>"))},
cf8(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdW(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cmq()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.khU(m,Math.min(90,b5.a+o),l,n)
j=B.v6(s.b5N(new A.u7(k.b,k.d)),s.b5N(new A.u7(k.a,k.c)))
b4.a=null
b4.a=s.a1Q(D.eG8).a
b4.b=null
b4.b=s.a1Q(D.aeF).a
n=t.length,m=w.$ti.j("F4<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l9I(a3.a)
if(!new A.hK6(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kjv(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hK8(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hK5(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hK7(k,a4).$0()){r=3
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
a9=A.le8(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F4(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F4(a3,C.b.kR(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F4.prototype={
gb3q(){return null}}
A.b7R.prototype={}
A.bfx.prototype={
c6(d){this.cn(d)
this.b2t$=null
this.b2u$.am(0)}}
A.bfy.prototype={}
A.bfz.prototype={}
A.bfC.prototype={}
A.brh.prototype={
bQ(d,e){this.b2v$=new B.b_(0,0,0+e.a,0+e.b)},
bzY(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2v$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bNi(d){var w,v,u,t={}
t.a=0
w=this.d.b9p()
v=new A.cSQ(t,w)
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
A.akN.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPG.prototype={}
A.bu9.prototype={
a0S(d){var w,v,u,t,s,r=this
C.b.am(r.dut$)
w=r.d
v=w.ajL(w.gaGR().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3q()
if(t)continue
t=r.dtp(s,v,d)
if(t)s.gb3q()}if(!t)return!1
return!0}}
A.a2T.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1W(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2t$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2T.0"))
for(p=p.j("F4<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F4(t,D.ON.dF9(t.a,!1),p)}q.b2t$=v
w=v}if(q.a.c===0)q.b2s$=w
else{s=B.cf(d,C.lO,x.w).w.b
if(s!==q.bFo$){q.bFo$=s
q.b2u$.am(0)}p=q.b2u$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.bv_(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2s$=p}return new B.cs(new A.dDN(),null)},
bv_(d,e,f,g){return new B.iM(this.d6t(d,e,f,g),this.$ti.j("iM<a2T.0>"))},
d6t(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bv_(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lBx(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F4<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F4(l.a,A.lKp(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bD1.prototype={}
A.dWE.prototype={
dfN(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWF(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.liK(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXv(){return 1}}
A.hIF.prototype={
ccJ(d,e,f,g,h,i){var w,v=this,u=v.cAN()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cBh(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dC9()
u=v.bXv()
v.r!==$&&B.cB()
v.r=u},
dC9(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAN(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cBh(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ebY.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHV.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHV
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtK.prototype={
a8(){return"PatternFit."+this.b}}
A.awi.prototype={
D(d){var w,v,u,t=A.a1W(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kBd(C.aa,B.aZ1(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JY.prototype={
N(){return new A.bcW()}}
A.bcW.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqg())},
F(){this.a.c.aC(0,this.gbqg())
this.ai()},
cSv(){if(this.c!=null)this.k(new A.iBx())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gda8()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gda8(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kjs(C.aa,v,v,v,v,C.oI,C.aue,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tU(w.a.c.gdN(0),x.R),C.q8,1,v)}else return B.o7(t,new A.iBy(w),v)}}
A.e0D.prototype={
baT(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.efh.prototype={
b_B(d){return this.d.b9(0,d,new A.efi(this,d))}}
A.e0E.prototype={}
A.akO.prototype={
bNj(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zs(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zs(w,t):w
return new A.up(e.c,u,t)},
dLE(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLm()
u=d.gLm()
return new B.N(u,v.gdeT(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dye(u.a.b,u.b.b)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdeV())}else if(v.d!=null){u=v.a.b
w=d.dyd(u.a.a,u.b.a)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdeX())}else throw B.K(B.he("Wrapped bounds must wrap on at least one axis"))},
deU(d){var w,v=this,u=v.c
u.toString
u=v.Zs(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.up(d.c,u,v.Zs(d.b,w)))},
deW(d){var w,v=this.c
v.toString
w=this.Zs(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
deY(d){var w,v=this.d
v.toString
w=this.Zs(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zs(d,e){var w=e.a,v=e.b+1-w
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
A.bIZ.prototype={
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
A.e0F.prototype={
bNe(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2V(d,e){return this.bNe(d,e,x.z)},
dM4(d){return this.bNe(d,null,x.z)}}
A.Qj.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qj},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wb.prototype={
gdN(d){var w=this.w.a2V(new A.e0V(this),new A.e0W(this))
w.toString
return w},
sdIv(d){var w=this,v=w.w
w.w=d
v.a2V(new A.e1_(w,d),new A.e10(w,d))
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
J.l1e(t,s)}t=new B.xO(p.gcRg(),null,p.gcRf(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ci(q)
p.bq6(v,u)}},
cRh(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bil(0)
w.f.$1(w.e)}},
bq6(d,e){var w=this
w.Q=!0
if(!w.a){w.bil(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bil(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2V(new A.e0Q(w,v!=null),new A.e0R(w))},
b1J(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDF().hh(new A.e0U())}catch(v){w=B.am(v)
B.a6R().$1(J.cc(w))}s.y.lK(0)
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
F(){return this.b1J(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wb&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0G.prototype={
gdgT(){return A.l9d(this.b.ghk(0),new A.e0K())},
bYV(d){var w,v,u,t,s,r=this.aR8(d,d).gdHe(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pO(r,r.z6(),w.j("pO<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kD(0,t))
if(s!=null)q.push(new A.ajp(s,t))}return q},
aR8(d,e){return new A.e0N(this.b,this.a,e,d,this.c)},
dgU(d,e){var w=this.b.ghk(0)
return B.h7(w,new A.e0L(),B.Y(w).j("F.E"),x.m).ej(0,new A.e0M(e,d))},
bD6(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLE(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kD(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dLi(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cc(J.X(w.a),w.b,v.j("Cc<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdIv(d)}},
aYy(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kD(0,e)
for(v=B.Y(r),r=new B.pO(r,r.z6(),v.j("pO<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kD(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1J(f.$1(t))},
bsW(d,e){this.aYy(0,d,new A.e0J(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsW(u[v],d)},
dGv(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8C(e.b_B(s.c).bNj(0,s),d,t.y.a)
t.z=s
t.Md(0)}},
bF2(d,e,f){var w=this.aR8(f.rB(0,e),f)
this.cvv(w,d)
this.brQ(w,d)},
cvv(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjo(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYy(0,w[u],new A.e0H())
break
case 3:for(w=d.bjo(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYy(0,w[u],new A.e0I())
break
case 1:case 0:return}},
brQ(d,e){var w,v
for(w=d.gc3J(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsW(v.gt(v),e)}}
A.e0N.prototype={
bjo(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aC9(0,r,s))continue
q=u.h(0,t.kD(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3J(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pO(p,p.z6(),w.j("pO<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aC9(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aX0(n,s,r,t,t-5))q.aX1(n,s,r,t,t+2)}return new B.N(o,new A.e0O(n),B.Y(o).j("N<cq.E>"))},
gdHe(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
for(w=m.b,v=B.Y(w),w=new B.pO(w,w.z6(),v.j("pO<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aC9(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kD(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aX0(l,o,n,q,q-5))m.aX1(l,o,n,q,q+2)}}return l},
aX0(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.up(u,w,v),s=this.a.h(0,this.e.kD(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aX0(d,w,v,u,h)
return!1},
aX1(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hM5[q]
o=u+p.a
p=t+p.b
n=new A.up(w,o,p)
m=s.h(0,r.kD(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aX1(d,o,p,w,h)}}}
A.aYP.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYP&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YU(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFk.prototype={
a8(){return"RetinaMode."+this.b}}
A.cRY.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYQ.prototype={
N(){var w=null,v=x.m
return new A.bcV(new A.e0G(B.l0(v),B.me(w,w,w,v,x.K),D.lys),w,w)}}
A.bcV.prototype={
der(){return},
gGF(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bJ0(w.gGF())
w.der()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1W(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1W(w,D.lJx)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIZ(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Ec(new B.mI(new A.iBw(),new B.kv(w,t),t.j("mI<dW.T,Hk>"))).l3(q.gcSy())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGF()
q.a.toString
r=w.baT(v.a,t,p)}else r=!0
if(r){w=q.gGF()
q.a.toString
q.f=A.kEf(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGF()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bJ1(v.a,q.gGF(),B.I(x.S,x.i))
r=!0}if(r)q.boJ(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bJ0(q.gGF())
w=q.f
w===$&&B.c()
v=q.gGF()
q.a.toString
u=w.baT(w.a,v,null)
if(u){w=q.f
v=q.gGF()
q.a.toString
q.f=A.kEf(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGF()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bJ1(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mw(u,!q.e.dgU(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajF.kv(C.m,C.m)){w=q.a
w.toString
q.e.dGv(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cr)
w=q.c
w.toString
w=A.a1W(w,D.yh)
w=w==null?null:w.a
w.toString
q.boJ(w)}else{q.a.toString
if(!D.Hf.G(0,D.Hf))q.e.dLi(D.Hf)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cr)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cb6()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1W(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aV3(C.e.a_(o)))return C.a4
w=q.aop(o)
v=q.f
v===$&&B.c()
u=v.b_B(w)
v=q.r
v===$&&B.c()
t=v.bAV(n,w)
v=q.e
v.bD6(t,u,new A.iBt(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bYV(t)
v=B.T(o).j("a1<1,JY>")
r=B.E(new B.a1(o,new A.iBu(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iBv(w))
return new A.awi(new B.jf(C.e0,p,C.ew,C.v,r,p),p)},
bhs(d,e,f){var w,v,u,t=this,s=new B.ca($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNj(0,d)
v=t.a
v.toString
u=r.b8C(w,v,s)
t.a.toString
return A.lgL(new B.dn(s,x.h),d,null,u,new A.iBn(t,e),t.gcSw(),D.Hf,t)},
cSz(d){var w,v,u=this,t=u.aop(d.ga32(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_W(w,w.d,t,d.ga32(0))
s=u.aV3(t)
if(!s)u.boM(v,!0)
u.a.toString
u.e.bF2(D.Cr,3,v)},
boJ(d){var w,v=this,u=v.aop(d.e),t=v.r
t===$&&B.c()
w=t.bAV(d,u)
if(!v.aV3(u))v.boM(w,!0)
v.a.toString
v.e.bF2(D.Cr,Math.max(1,2),w)},
boM(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_B(d.a)
t=r.e.bD6(w,u,new A.iBo(r,u,!0))
v=w.b
C.b.a3(t,new A.iBp(A.kj8(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Md(0)},
aop(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSx(d,e,f){B.a6R().$1(J.cc(e))
this.a.toString},
cYy(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdgT())return
w.a.toString
D.Hf.a2V(new A.iBq(w),new A.iBr(w))},
brR(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1W(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_W(w,w.d,t.aop(v),v)
v=t.e
t.a.toString
v.brQ(v.aR8(u.rB(0,Math.max(1,2)),u),D.Cr)
t.k(new A.iBs())},
aV3(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bfY.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bJ_.prototype={
F(){},
dED(d,e,f){var w,v,u,t=f.at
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
return B.nh(d,$.kTK(),new A.e11(t),null)},
bYU(d,e){return null}}
A.cw9.prototype={}
A.bQ3.prototype={}
A.cLf.prototype={}
A.hDI.prototype={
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
A.VR.prototype={
I1(d,e){var w=null,v=B.yc(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMT(d,new B.F8(v,u.j("F8<1>")),e)
t.hL(new A.dpA(v),new A.dpB(v),x.H)
return B.aSk(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpC(this,d),1)},
xn(d,e,f,g){return this.cMU(d,e,f,g)},
cMT(d,e,f){return this.xn(d,e,f,!1)},
cMU(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dpw(c9)
c3=new A.dpv(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpy(c1,r,d0)
o=null
a9=A.l2K()
n=a9
m=new A.dpu(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.SZ()
a6=!new B.A(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.SZ()),$async$xn)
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
h=o==null?null:B.SZ().b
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
b9=B.x8(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x8(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.SZ().c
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
return B.e(c3.$1(B.SZ()),$async$xn)
case 21:c8.slx(d5)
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
if(i===0){i=B.kAZ(j.b,c1.a)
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
B.UA(new B.af0("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Rw?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kqH()),$async$xn)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.Ua?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kqH()),$async$xn)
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
if(this!==e)w=e instanceof A.VR&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dpD.prototype={
b8C(d,e,f){var w=this,v=w.dED(e.c,d,e),u=w.bYU(d,e)
return new A.VR(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c8_()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e12.prototype={}
A.bqK.prototype={
gLm(){return D.bQf}}
A.asO.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asO(w.bF7(0,new B.mU(v.a-e,v.b-e,u)).bF7(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dyd(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqK(this.a)
w=x.D
v=v.b
return new A.asO(A.d9U(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dye(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqK(this.a)
w=x.D
v=v.b
return new A.asO(A.d9U(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aC9(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cLh(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aC9(0,e,!1)},
gLm(){return new B.iM(this.dlu(),x.bz)},
dlu(){var w=this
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
A.bJ0.prototype={
b_W(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aK8(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kxl(B.v6(w.bb(0,v.Lb(0,C.ab)),w.aO(0,v.Lb(0,C.ab))),this.a,f)},
bAV(d,e){return this.b_W(d,null,e,null)}}
A.ajp.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajp&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bJ1.prototype={
c_9(d,e){return this.d.b9(0,e,new A.e13(this,d,e))}}
A.Hk.prototype={
ga32(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VD.prototype={
cmq(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiQ(),m=o.e,l=o.MZ(new B.ad(n.a,n.d),m)
n=o.gaiQ()
w=o.MZ(new B.ad(n.c,n.b),m)
v=o.aK7(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.khU(t,q,r,u)}p=o.MZ(o.gaiQ().geb(),m)
n=o.gaiQ()
return A.l9H(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.lab(w.f,w.r):v},
gaGR(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dM7(d){var w=this
if(d.G(0,w.r))return w
return A.di0(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dM9(d){var w=this
if(d===w.f)return w
return A.di0(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dM8(d){var w=this
if(D.OK===w.a)return w
return A.di0(w.d,D.OK,null,null,w.r,w.f,w.w,w.e)},
bNh(d,e){var w=this,v=w.ceZ(d)
return A.di0(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
ceZ(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u7(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Sk(d,w)},
aiY(d){return this.ys(d,null)},
MZ(d,e){var w=e==null?this.e:e
return this.a.bJf(d,w)},
ajL(d){return this.MZ(d,null)},
aK7(d){var w=this,v=d==null,u=w.ys(D.aL8,v?w.e:d)
return 2*Math.abs(w.ys(D.aeF,v?w.e:d).a-u.a)},
b9p(){return this.aK7(null)},
aK8(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiQ(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aK8(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.azg(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLy(d,e,f){var w=f?-1:1,v=B.lT(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h8(v,e)},
bLx(d,e){return this.bLy(d,e,!0)},
bBo(d){return C.e.ah(d,-1/0,1/0)},
bJe(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.awV(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aK7(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MZ(new B.ad(r,t.b),v)},
aim(d){return this.bJe(d,null)},
bFJ(d,e){var w=this,v=A.awV(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aK8(e,w.e))
return w.ajL(w.aiY(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VD&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cx_.prototype={}
A.eay.prototype={}
A.cx0.prototype={}
A.cVf.prototype={
duT(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czv(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cVh(r,d),w),new A.cVi(d),v),v.j("ak.E"))
u=A.kjv(q)
t=o.bb(0,p).jg(0,2)
return d.bNh(d.MZ(A.awV(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czv(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sk(r,u))}w=x._
l=B.E(new B.a1(l,new A.cVg(d),w),w.j("ak.E"))
q=A.kjv(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRw.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.he("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4D(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().MZ(q.gdY().bLx(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNh(v,q.gdY().bBo(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cv(0,new A.a5x(u,t.b,t.c))
r=A.lac(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mn(d,e,f,g){return this.b4D(d,e,f,null,C.ab,g)},
dBR(d,e,f,g,h){return this.b4D(d,e,f,null,g,h)},
bLz(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dM9(d)
u.gdY()
v=u.a
u.cv(0,new A.a5x(w,v.b,v.c))
u.pk(new A.bx5(f,g,u.gdY()))
return!0},
b6A(d,e,f){return this.bLz(d,e,null,f)},
dBM(d,e,f,g,h,i){return new B.c4b(this.b4D(d,e,!0,null,h,i),this.bLz(f,!0,null,i))},
c1N(d){var w,v=this
if(!d.G(0,D.bwO)&&!d.G(0,v.gdY().r)){w=v.a
v.cv(0,new A.a5x(v.gdY().dM7(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dM8(e)
if(o==null)o=A.kAq(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bhb(u)
if((w&2)===0)q.JA(D.a0a)
if((w&16)!==0)q.Jz(D.a0a)
t=q.bl6(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRC(D.a0a,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRB(D.a0a,p.gdY()))}p=$.iK.kW$
p===$&&B.c()
w=q.gb1j()
p.aji(w)
p=$.iK.kW$
p===$&&B.c()
p.aAV(w)
if(!D.r8.G(0,D.r8)){q.bin()
q.bnv()}}r.cv(0,new A.a5x(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajG&&d instanceof A.aRA){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBJ(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kc()}}
A.a5x.prototype={}
A.ael.prototype={
i1(d){return this.w!==d.w},
a2G(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.alZ)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVA.prototype={}
A.alZ.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGI.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGG.prototype={}
A.bvA.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvA)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lCW(),C.bK,C.d5,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bwa.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8A,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bwa
else w=!0
return w}}
A.aw7.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.aw7)if(D.T5.G(0,D.T5))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OK,D.T5,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRX,null,!1,this.dx,C.ka])}}
A.aOT.prototype={
N(){return new A.bVW(null,null,null)}}
A.bVW.prototype={
ap(){this.caa()
this.d4P()
$.bu.T$.push(new A.fCM(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.cab()},
D(d){var w,v=this,u=null
v.NS(d)
v.a.toString
w=B.a([B.Wf(0,B.PK(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Cp(B.lR(new A.fCL(v,B.Ig(new B.jf(C.e0,u,C.ew,C.v,w,u),C.v,u))),u)},
dcF(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1N(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bu.T$.push(new A.fCJ(this,w,v,d))}},
gFp(){this.a.toString
return!1},
d4P(){var w=null,v=this.a.d,u=A.kAq(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRw(new B.mW(w,w,x.f2),new A.a5x(u,v,t),$.a2())
t.fP()
t.hP$.L(0,v.gcBI())
this.e=v}}
A.bf5.prototype={
ap(){this.az()
this.a.toString},
ne(){var w=this.oq$
if(w!=null){w.bo()
w.kc()
this.oq$=null}this.x9()}}
A.bf6.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bvy.prototype={
bF7(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvy(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqW.prototype={
b8W(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dqX(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tR.MX(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.coP.prototype={
bC(){var w=this.c6a(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.coO.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cWr.prototype={
bC(){var w=D.bPM.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwM.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFl.prototype={
ld(d,e){return this.c0e(0,e)},
c0e(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aY0(b3.a0E(),B.a([],x.b5),B.aH(x.er),new A.btm(new B.dn(new B.ca($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQk()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQk()
if(j==null)j=x.x.a(j)
j.np(new A.dN6(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.ler(f)
throw B.K(a2)}a2=J.l1l(b0)
l=null
if(m){l=b3.gQk()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQk()
a4=A.l1p(g,f,j==null?d.a(j):j)}else a4=A.lfY(g,f)
a3=b3.gaCc()
a4.ao_()
a4.c=a3
a4.ao_()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.ao_()
a4.f=a3
a4.ao_()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("F8<1>")
a6=new B.F8(a3,a5)
a7=new B.F8(a3,a5)
a2.a.adY(a6.gqj(a6),new B.F8(a3,a5).gBW(),a7.geQ(a7),!0)
w=9
return B.e(e.ld(0,a4),$async$ld)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.Rw?10:12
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
A.a6q(a2,a3)
if(a1.b(A.a6q(a2,a3)))a2=A.a6q(a2,a3)
else{A.a6q(a2,a3)
A.a6q(a2,a3)
A.a6q(a2,a3)
a5=new B.ca($.cr,a0)
A.a6q(a2,a3)
a5.a=8
a5.c=A.a6q(a2,a3)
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
A.a6p(a2)
if(a1.b(A.a6p(a2)))a2=A.a6p(a2)
else{A.a6p(a2)
A.a6p(a2)
A.a6p(a2)
a3=new B.ca($.cr,a0)
A.a6p(a2)
a3.a=8
a3.c=A.a6p(a2)
a2=a3}w=22
return B.e(a2,$async$ld)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dN7(),null,null,null).b4(0).hh(new A.dN8())
case 18:w=23
return B.e(B.Ae(A.kI8(q),null,i),$async$ld)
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
A.bHM.prototype={
a0E(){this.aLa()
var w=this.x
return new B.Pw(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjG.prototype={
gQk(){return this.CW}}
A.bNC.prototype={}
A.u7.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z8(w,null).m(this.a)+", longitude:"+B.z8(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u7&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(up)","bG(khM)","bG(Qj)","~(aB5)","C(ajv)","Q(wb)","~(zT)","wb(up)","~(X4)","akN(C)","~(H1)","~(xY)","~(ai3)","~(ai4)","~(a3k)","~(at,el)","~(JS)","xT(kN,r_)","~([@])","~(@)","~(Es)","Q(r_)","akO()","~(H_)","~(wV,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qL(Qj)","C(khM)","C(Qj)","~(Wc)","~(N4)","dq(r)","~(Hk)","~(wb,at,el?)","Hk(r0)","~(H0)","JY(ajp)","r(JY,JY)","~(up)","r(wb,wb)","~(Hk,my<Hk>)","ad(u7)","aem(B,bY)","ael(B,aw7,VD)","amD<0^>(eU<0^>,eU<0^>)<de>","aF0(eU<ad>,eU<ad>)","C(C,VD)","Q(a_0)","Q(at,el)","up(wb)"])
A.jrV.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jV9.prototype={
$1(d){return d.a},
$S:z+6}
A.jVa.prototype={
$1(d){return d.a},
$S:z+6}
A.jVb.prototype={
$1(d){return d.b},
$S:z+6}
A.jVc.prototype={
$1(d){return d.b},
$S:z+6}
A.iUO.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iUP.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iUR.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iUS.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iUN.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a1,w,w,!0,w,w,new A.iUL(d),w,w),B.aY(C.fN,w,new A.iUM(d),w)],x.p),w,w,w,D.lrC)},
$S:6}
A.iUL.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iUM.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iUQ.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iUY.prototype={
$1(d){var w=this.a
return w.k(new A.iUX(w,d))},
$S:5}
A.iUX.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iUZ.prototype={
$1(d){return this.a.k(new A.iUW())},
$S:3}
A.iUW.prototype={
$0(){},
$S:0}
A.iV_.prototype={
$1(d){var w=this.a
return w.k(new A.iUV(w,d))},
$S:5567}
A.iUV.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iV0.prototype={
$0(){var w=this.a
return w.k(new A.iUU(w,this.b))},
$S:0}
A.iUU.prototype={
$0(){return C.b.cc(this.a.ay,this.b)},
$S:0}
A.iV1.prototype={
$0(){var w=this.a
return w.k(new A.iUT(w))},
$S:0}
A.iUT.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bb6(u,t,v))},
$S:0}
A.i1W.prototype={
$0(){var w=this.a
return w.k(new A.i1V(w))},
$S:0}
A.i1V.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i1Z.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5568}
A.iV3.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iV4.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iVa.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iVb.prototype={
$1(d){var w=this.a
return w.k(new A.iV9(w,d))},
$S:665}
A.iV9.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iVc.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iV8())},
$S:136}
A.iV8.prototype={
$0(){},
$S:0}
A.iVd.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iV5.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iV6.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iV7.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iV2.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iVg.prototype={
$1(d){var w=this.a
return w.k(new A.iVf(w,d))},
$S:5}
A.iVf.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iVh.prototype={
$0(){var w=this.a
return w.k(new A.iVe(w))},
$S:0}
A.iVe.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cXi.prototype={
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
A.cXj.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:69}
A.dYe.prototype={
$0(){return this.a.d81(this.b)},
$S:0}
A.dYd.prototype={
$1(d){return d.ga14()},
$S(){return this.a.$ti.j("Q(CD<1>)")}}
A.dDO.prototype={
$1(d){var w,v,u=this,t=u.a.a1Q(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:734}
A.dit.prototype={
$0(){},
$S:0}
A.di3.prototype={
$0(){return B.X5(this.a,-1,null)},
$S:531}
A.di4.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiz()
d.T=u
d.aL=w.gcF7()
d.aP=v.gEX()
d.bj=v.gb59()
d.bn=u},
$S:532}
A.di5.prototype={
$0(){return B.aea(this.a,null,null)},
$S:572}
A.di6.prototype={
$1(d){d.p2=this.a.d.gCy()},
$S:573}
A.di7.prototype={
$0(){return B.ebB(this.a,null)},
$S:545}
A.di8.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di2()},
$S:546}
A.di2.prototype={
$1(d){},
$S:74}
A.di9.prototype={
$0(){return B.aPO(this.a,null)},
$S:574}
A.dia.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.di1()},
$S:617}
A.di1.prototype={
$1(d){},
$S:74}
A.dib.prototype={
$0(){return B.kDe(this.a,null)},
$S:1399}
A.dic.prototype={
$1(d){var w=this.a
d.ax=w.gcG8()
d.ay=w.gcGa()
d.ch=w.gcG6()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1400}
A.dis.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFJ(d.gj9(),v)
t.JA(D.a0b)
t.Jz(D.a0b)
t.a.d.Mn(u,v,!0,D.a0b)},
$S:576}
A.dip.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.dir(d,this.a,f)
d.fP()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.diq(d,w,f),x.P)},
$S:5569}
A.dir.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.diq.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dim.prototype={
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
$S:783}
A.din.prototype={
$0(){var w=this.a.gaTp().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:783}
A.dio.prototype={
$0(){var w=this.a.gaTo().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:783}
A.dii.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kjS(new B.bH(d,w),1,w.j("F.E")).I(0,A.kGn(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dik(f,g),g.j("eU<0>"))
w=new A.dij(e,v)
v.b0(0,w)
return new A.dil(v,w)},
$S:5571}
A.dik.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kGn(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.dij.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dil.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dif.prototype={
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
v=(v.f!==0?v.bLy(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sk(k.d,u)
p=o.bb(0,n)
m.Mn(v.bJf(k.f!==0?k.bLx(o,p):p,u),l.a.d.gdY().e,!0,D.a0c)},
$S:276}
A.dig.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mn(w.gdY().d,w.gdY().e+v,!0,D.a0c)},
$S:1534}
A.dih.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6A(w.gdY().f+v,!0,D.a0c)},
$S:1534}
A.die.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8A,C.yV,1,t,s)
w.fP()
q=w.jd$
q.b=!0
q.a.push(new A.did(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c5Z([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.did.prototype={
$1(d){if(d.gvA())this.a.e0(0)
if(d===C.dK)this.a.a27(0)},
$S:70}
A.iyh.prototype={
$1(d){return d instanceof B.NA},
$S:66}
A.hpV.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5N(w)},
$S:734}
A.hpW.prototype={
$0(){return new B.iM(this.bPw(),x.Q)},
bPw(){var w=this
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
a1=D.tR.MX(0,a0.a,a0.b,o)
a2=new A.hpX(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5573}
A.hpX.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q2(B.v6(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5574}
A.hK9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8W(o.b.b,d).a
v=o.c.b
if(!n.bzY(w,v))return D.a52
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kNy(s,t,q.a,q.b,p.a,p.b)<=m)return D.a50}return D.a51},
$S:z+11}
A.hKb.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2v$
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
A.hKa.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8W(n.c.b,d).a
v=B.eN()
l=n.d
v.slx(l.b)
if(!m.bzY(w,v.c2()))return D.a52
u=l.gbL5()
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
o=new A.dWE(w,!1,l,m,D.bkn,s)
o.ccJ(m,!1,w,D.bkn,l,s)
o.dfN(p)}return D.a51},
$S:z+11}
A.hK6.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hK7.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hK5.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hK8.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cSQ.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDN.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5575}
A.dWF.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjS(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jT(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iBx.prototype={
$0(){},
$S:0}
A.iBy.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kjs(C.aa,w,w,w,w,C.oI,C.aue,w,u,!1,!1,!1,v.a.c.b,C.q8,1,w)},
$S:5576}
A.efi.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bYo(t)
r.toString
u=u.b
w=C.e.f8(s.Sk(new A.u7(0,-180),t).a/u)
v=C.e.f3(s.Sk(new A.u7(0,180),t).a/u)
return new A.akO(A.kxl(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0T.prototype={
$1(d){return null},
$S:z+3}
A.e0S.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0W.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e0V.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e10.prototype={
$1(d){this.b.dM4(new A.e0X(this.a))},
$S:z+3}
A.e0X.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e1_.prototype={
$1(d){var w=this.a
this.b.a2V(new A.e0Y(w),new A.e0Z(w))},
$S:z+4}
A.e0Z.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e0Y.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0R.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0Q.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0P(w),x.P)},
$S:z+4}
A.e0P.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0U.prototype={
$1(d){B.a6R().$1(J.cc(d))
return!1},
$S:858}
A.e0K.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0L.prototype={
$1(d){return d.e},
$S:z+53}
A.e0M.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0J.prototype={
$1(d){return d.Q&&this.a!==D.Cr},
$S:z+7}
A.e0H.prototype={
$1(d){return!0},
$S:z+7}
A.e0I.prototype={
$1(d){return!0},
$S:z+7}
A.e0O.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iBw.prototype={
$1(d){return new A.Hk(d)},
$S:z+38}
A.iBt.prototype={
$1(d){return this.a.bhs(d,!1,this.b)},
$S:z+9}
A.iBu.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_9(w.e,u.c)
w=w.gaGR()
t.a.toString
return new A.JY(v,null,s,w,u,new A.aYP(v,u))},
$S:z+40}
A.iBv.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iBn.prototype={
$1(d){if(this.b)this.a.cYy(d)},
$S:z+42}
A.iBo.prototype={
$1(d){return this.a.bhs(d,this.c,this.b)},
$S:z+9}
A.iBp.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kj8(d.e).bb(0,w).gzM(),A.kj8(e.e).bb(0,w).gzM())},
$S:z+43}
A.iBr.prototype={
$1(d){this.a.brR()},
$S:z+3}
A.iBq.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYz())},
$S:z+4}
A.iBs.prototype={
$0(){},
$S:0}
A.e11.prototype={
$1(d){var w,v=d.ow(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cM("Missing value for placeholder: {"+B.d(d.ow(1))+"}",null))},
$S:81}
A.jkZ.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ci(s)
r.d.pu(w,v)
J.kfa(r.e.c2())
return}},
$S:760}
A.jl_.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpA.prototype={
$1(d){this.a.bB(0)
return null},
$S:1335}
A.dpB.prototype={
$1(d){this.a.bB(0)
return null},
$S:109}
A.dpC.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A5("URL",v.a,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,u),B.A5("Fallback URL",v.b,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,u),B.A5("Current provider",this.b,!0,C.kK,w,w,w,C.iv,!1,!0,!0,C.vN,w,x.fK)],x.bw)},
$S:160}
A.dpw.prototype={
$0(){return B.qE(new A.dpx(this.a))},
$S:0}
A.dpx.prototype={
$0(){var w=$.v1.EG$
w===$&&B.c()
return w.aDG(this.a)},
$S:0}
A.dpv.prototype={
$1(d){return B.av4(d).bU(this.a,x.E)},
$S:5577}
A.dpy.prototype={
bNW(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kfo("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lx9(s,new A.dpz(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3s(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNW(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5578}
A.dpz.prototype={
$2(d,e){this.a.a.L(0,new A.IN(d,e))
return null},
$S:5579}
A.dpu.prototype={
$2$bytes$headers(d,e){return},
$S:5580}
A.cLh.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5581}
A.e13.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:131}
A.e14.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRF||w instanceof A.aRE||w instanceof A.aRz))e.a.ph(0,d)},
$S:z+44}
A.cVh.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cVi.prototype={
$1(d){return A.awV(d,-(this.a.f*0.017453292519943295))},
$S:300}
A.cVg.prototype={
$1(d){return A.awV(d,-(this.a.f*0.017453292519943295))},
$S:300}
A.fCM.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCL.prototype={
$2(d,e){var w,v=this.a
v.dcF(e)
w=v.e
w===$&&B.c()
return new A.aem(new A.fCK(v,this.b),w,null)},
$S:z+46}
A.fCK.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.ael(new A.cVA(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCJ.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bx4(D.i0W,this.c))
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
t=s.duT(w.gdY())
w.dBR(t.d,t.e,!1,C.ab,D.ajG)}}},
$S:17}
A.dqX.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.ON.b9o(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tR.MX(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C7(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:131}
A.dN6.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dN7.prototype={
$1(d){},
$S:760}
A.dN8.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6n.prototype
w.c8C=w.F
w=A.brh.prototype
w.c5s=w.bQ
w=A.a2T.prototype
w.c6D=w.D
w=A.bfY.prototype
w.cb6=w.F
w=A.bJ_.prototype
w.c8_=w.F
w=A.bf5.prototype
w.caa=w.ap
w=A.bf6.prototype
w.cab=w.F
w=A.bwM.prototype
w.c6a=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.beq.prototype,"gdeL","Zr",1)
v(o,"gdeK","aeL",1)
w(o,"gcX5","abP",1)
v(o=A.ber.prototype,"gdeM","aeN",1)
u(o,"gcRL","cRM",22)
w(o,"gcxa","a7P",1)
w(o=A.aY0.prototype,"gd88","d89",0)
w(o,"gd8a","d8b",0)
w(o,"gd8c","d8d",0)
u(o,"gd82","d83",29)
t(o,"gd86","d87",17)
w(o,"gd84","d85",0)
s(A,"lEx",2,null,["$1$2","$2"],["kGw",function(d,e){return A.kGw(d,e,x.C)}],48,0)
r(A,"lEy","lkD",49)
u(A.amb.prototype,"gboU","cNJ",8)
w(o=A.aRG.prototype,"gbJu","dCX",0)
u(o,"gb1j","dpJ",23)
u(o,"gcRB","cRC",25)
u(o,"gcRJ","cRK",12)
u(o,"gcRz","cRA",33)
u(o,"gcRD","cRE",34)
u(o,"gcRF","cRG",39)
u(o,"gcRH","cRI",13)
u(o,"gcG8","cG9",14)
u(o,"gcGa","cGb",15)
u(o,"gcG6","cG7",16)
u(o,"gcNH","cNI",5)
u(o,"gcGk","cGl",5)
u(o,"gcDU","cDV",5)
u(o,"gcCE","cCF",5)
u(o,"gcsm","csn",8)
w(o,"gcCG","cCH",0)
u(o,"gcF7","cF8",18)
w(o,"gcD2","cD3",0)
w(o,"gd0z","axn",0)
u(o,"gcxM","cxN",8)
t(o,"gcRk","cRl",19)
q(o=A.bcC.prototype,"gd7J",0,0,function(){return[null]},["$1","$0"],["bvs","bvr"],20,0,0)
u(o,"gcXJ","cXK",21)
u(o,"gcSm","cSn",10)
w(o=A.bCN.prototype,"gEX","dDh",0)
w(o,"gb59","b5a",0)
w(o,"gCy","dCW",0)
u(o,"gaiz","SC",10)
w(A.bcW.prototype,"gbqg","cSv",0)
u(o=A.akO.prototype,"gdeT","deU",2)
u(o,"gdeV","deW",2)
u(o,"gdeX","deY",2)
t(o=A.wb.prototype,"gcRg","cRh",26)
t(o,"gcRf","bq6",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1J","F"],28,0,0)
u(o=A.bcV.prototype,"gcSy","cSz",36)
q(o,"gcSw",0,3,null,["$3"],["cSx"],37,0,0)
w(o,"gcYz","brR",0)
w(o=A.aRw.prototype,"gcBI","cBJ",0)
w(o,"gix","F",0)
r(A,"lCW","kzD",50)
p(A,"mcp","a6p",51)
r(A,"mcq","a6q",52)
p(A,"mco","kI8",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajv,A.bb6,A.btm,A.aNh,A.aCm,A.aY0,A.bXH,A.cFM,A.dDM,A.iH7,A.aR0,A.r0,A.amb,A.bCN,A.aB5,A.bx9,A.b7R,A.bfC,A.brh,A.aPG,A.bu9,A.a2T,A.hIF,A.ebY,A.bHV,A.e0D,A.e0E,A.bIZ,A.e0F,A.e0G,A.e0N,A.bJ_,A.bQ3,A.cLf,A.e12,A.bJ0,A.ajp,A.bJ1,A.Hk,A.VD,A.cx_,A.cx0,A.a5x,A.cVA,A.cGG,A.bvA,A.bwa,A.aw7,A.bvy,A.dqW,A.bwM,A.coO,A.cWr,A.u7])
u(B.mN,[A.jrV,A.jV9,A.jVa,A.jVb,A.jVc,A.iUO,A.iUN,A.iUY,A.iUZ,A.iV_,A.i1Z,A.iVb,A.iVc,A.iV2,A.iVg,A.cXi,A.dYd,A.dDO,A.di4,A.di6,A.di8,A.di2,A.dia,A.di1,A.dic,A.dis,A.dip,A.diq,A.dii,A.dif,A.dig,A.dih,A.die,A.did,A.iyh,A.hpV,A.hpX,A.hK9,A.hKa,A.dDN,A.e0T,A.e0S,A.e0W,A.e0V,A.e10,A.e0X,A.e1_,A.e0Z,A.e0Y,A.e0R,A.e0Q,A.e0P,A.e0U,A.e0K,A.e0L,A.e0M,A.e0J,A.e0H,A.e0I,A.e0O,A.iBw,A.iBt,A.iBu,A.iBn,A.iBo,A.iBr,A.iBq,A.e11,A.jkZ,A.dpA,A.dpB,A.dpv,A.dpy,A.dpu,A.cLh,A.cVh,A.cVi,A.cVg,A.fCM,A.fCK,A.fCJ,A.dN7,A.dN8])
u(B.tX,[A.a4M,A.a4N])
u(B.uH,[A.beq,A.ber])
u(B.p0,[A.iUP,A.iUR,A.iUS,A.iUL,A.iUM,A.iUQ,A.iUX,A.iUW,A.iUV,A.iV0,A.iUU,A.iV1,A.iUT,A.i1W,A.i1V,A.iV3,A.iV4,A.iVa,A.iV9,A.iV8,A.iVd,A.iV5,A.iV6,A.iV7,A.iVf,A.iVh,A.iVe,A.dYe,A.dit,A.di3,A.di5,A.di7,A.di9,A.dib,A.dir,A.dim,A.din,A.dio,A.dij,A.dil,A.hpW,A.hKb,A.hK6,A.hK7,A.hK5,A.hK8,A.cSQ,A.dWF,A.iBx,A.efi,A.iBs,A.jl_,A.dpC,A.dpw,A.dpx,A.e13,A.dqX,A.dN6])
u(B.U,[A.azF,A.aem,A.aUf,A.aRJ,A.bD1,A.JY,A.aYQ,A.aOT])
u(B.ac,[A.c7v,A.b6n,A.bcC,A.bZJ,A.bfx,A.bcW,A.bfY,A.bf5])
u(B.a_G,[A.c7A,A.bfy])
u(B.qQ,[A.cXj,A.dik,A.iBy,A.iBv,A.iBp,A.dpz,A.e14,A.fCL])
t(A.IN,A.bXH)
t(A.cFN,A.cFM)
t(A.cRp,A.cFN)
t(A.dX8,A.dDM)
t(A.aR1,B.dG)
u(B.alW,[A.ub,A.akN,A.dtK,A.bFk,A.cRY,A.alZ,A.cGI])
u(A.r0,[A.bx7,A.aRF,A.aRE,A.aRz,A.aw6,A.aRB,A.bx2,A.bx3,A.aRy,A.bx0,A.aRx,A.aRD,A.aRC])
u(A.bx7,[A.aRA,A.bx1,A.bx_,A.bx6,A.bx5,A.bx4])
u(B.a99,[A.bft,A.cfm,A.bfd])
t(A.amD,A.bft)
t(A.aF0,A.cfm)
t(A.b5b,A.bfd)
t(A.aRG,A.b6n)
u(B.av,[A.bGI,A.awi])
t(A.bfz,A.bfy)
t(A.b7Q,A.bfz)
t(A.agH,A.b7R)
t(A.agI,A.bD1)
t(A.b7P,A.bfx)
t(A.F4,A.bfC)
t(A.dWE,A.hIF)
t(A.efh,A.e0D)
t(A.akO,A.e0E)
t(A.up,B.mU)
t(A.Qj,A.e0F)
t(A.wb,B.rt)
t(A.aYP,B.Ca)
t(A.bcV,A.bfY)
t(A.cw9,A.bQ3)
t(A.hDI,B.aqM)
t(A.VR,B.uU)
t(A.dpD,A.bJ_)
u(A.e12,[A.bqK,A.asO])
t(A.eay,A.cx_)
t(A.cVf,A.cx0)
t(A.aRw,B.f0)
t(A.ael,B.wW)
t(A.bf6,A.bf5)
t(A.bVW,A.bf6)
t(A.coP,A.bwM)
t(A.bFl,B.aqw)
t(A.bHM,B.aKg)
t(A.bNC,A.bHM)
t(A.bjG,A.bNC)
w(A.bXH,B.dL)
v(A.b6n,B.m5)
w(A.bfd,A.amb)
w(A.bft,A.amb)
w(A.cfm,A.amb)
w(A.b7R,A.aPG)
v(A.bfx,A.a2T)
w(A.bfy,A.bu9)
w(A.bfz,A.brh)
w(A.bfC,A.aPG)
v(A.bfY,B.m5)
w(A.bQ3,A.cLf)
v(A.bf5,B.Ll)
v(A.bf6,B.m5)
w(A.bNC,B.Zt)})()
B.pq(b.typeUniverse,JSON.parse('{"azF":{"U":[],"q":[],"w":[]},"a4M":{"U":[],"q":[],"w":[]},"beq":{"ac":["a4M"]},"c7v":{"ac":["azF"]},"c7A":{"cI":[]},"a4N":{"U":[],"q":[],"w":[]},"ber":{"ac":["a4N"]},"aNh":{"dMQ":["0&"]},"aCm":{"dMQ":["1"]},"aR1":{"dG":["u7"],"dx":["u7"],"dx.T":"u7","dG.T":"u7"},"bx7":{"r0":[]},"aRF":{"r0":[]},"aRE":{"r0":[]},"aRz":{"r0":[]},"aRA":{"r0":[]},"aw6":{"r0":[]},"aRB":{"r0":[]},"bx1":{"r0":[]},"bx2":{"r0":[]},"bx3":{"r0":[]},"aRy":{"r0":[]},"bx_":{"r0":[]},"bx6":{"r0":[]},"bx0":{"r0":[]},"aRx":{"r0":[]},"bx5":{"r0":[]},"aRD":{"r0":[]},"aRC":{"r0":[]},"bx4":{"r0":[]},"amD":{"eU":["1"],"cI":[]},"aF0":{"eU":["ad"],"cI":[]},"aem":{"U":[],"q":[],"w":[]},"b5b":{"eU":["1"],"cI":[]},"aRG":{"ac":["aem"]},"aUf":{"U":[],"q":[],"w":[]},"bcC":{"ac":["aUf"]},"bGI":{"av":[],"q":[],"w":[]},"aRJ":{"U":[],"q":[],"w":[]},"bZJ":{"ac":["aRJ"]},"agI":{"U":[],"q":[],"w":[]},"b7Q":{"bu9":["1","F4<1>"],"cI":[]},"b7P":{"a2T":["F4<1>","agH<1>","agI<1>"],"ac":["agI<1>"],"a2T.0":"F4<1>"},"bD1":{"U":[],"q":[],"w":[]},"awi":{"av":[],"q":[],"w":[]},"JY":{"U":[],"q":[],"w":[]},"bcW":{"ac":["JY"]},"up":{"mU":["r"],"mU.T":"r"},"wb":{"cI":[]},"aYP":{"Ca":[],"pf":[]},"aYQ":{"U":[],"q":[],"w":[]},"bcV":{"ac":["aYQ"]},"VR":{"uU":["VR"],"uU.T":"VR"},"aRw":{"f0":["a5x"],"cI":[]},"ael":{"wW":["alZ"],"ey":[],"eh":[],"q":[],"w":[],"wW.T":"alZ"},"aOT":{"U":[],"q":[],"w":[]},"bVW":{"ac":["aOT"]},"bFl":{"a8Z":[]},"bjG":{"Zt":[]}}'))
B.klB(b.typeUniverse,JSON.parse('{"amb":1,"bfd":1,"bft":1,"b7R":1,"bfx":1,"bfy":1,"bfz":1,"bfC":1,"aPG":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zt"),R:w("tU<C>"),F:w("aZ<Ls>"),e:w("cR<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("btm<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iZ<E0>"),Z:w("iZ<Ee>"),c:w("iZ<JD>"),f:w("iZ<yd>"),b2:w("iZ<CN>"),aI:w("a0M<kG>"),B:w("uR<~()>"),fA:w("IN"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u7>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bx9>"),g:w("P<ad>"),ds:w("P<axg>"),v:w("P<mR>"),h6:w("P<agH<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMQ<h<r>>>"),s:w("P<f>"),gM:w("P<up>"),l:w("P<wb>"),eP:w("P<ajp>"),o:w("P<ajv>"),p:w("P<q>"),cM:w("P<bb6>"),u:w("P<C>"),A:w("P<~(zT)>"),gG:w("aR1"),j:w("h<@>"),J:w("h<r>"),gY:w("ael"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cd"),fK:w("VR"),P:w("bG"),U:w("VW"),X:w("e7<~(zT)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2J"),d9:w("agI<at>"),cv:w("agH<at>"),cB:w("+bytes,response(h4,zm)"),fW:w("b2"),er:w("CD<h<r>>"),fM:w("aY0<h<r>>"),da:w("zm"),N:w("f"),ap:w("is<VR>"),aH:w("X4"),m:w("up"),K:w("wb"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zu"),d_:w("f0<Q>"),dT:w("akO"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a59"),gk:w("ca<h<@>>"),fg:w("ca<h4>"),ek:w("ca<Q>"),V:w("ca<~>"),q:w("yt"),f5:w("bct<h4>"),Q:w("iM<Et>"),bz:w("iM<up>"),bf:w("iM<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.aun=new B.Am(A.lEx(),B.aB("Am<de>"))
D.bPM=new A.coO()
D.lQI=new A.cGI(1,"offset")
D.lQn=new A.cGG()
D.bQf=new B.uM(B.aB("uM<up>"))
D.tR=new A.iH7()
D.lRw=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.ON=new A.dX8()
D.lRv=new B.p(-180,180)
D.OK=new A.cRp()
D.Hf=new A.Qj()
D.bQp=new A.cWr()
D.r8=new A.bwa()
D.Hi=new A.bHV()
D.bRX=new A.eay()
D.cBR=new B.bo(28,28,28,28)
D.Cr=new A.cRY(0,"none")
D.e1D=new B.ah(58492,"MaterialIcons",null,!1)
D.e4w=new B.ah(984557,"MaterialIcons",null,!1)
D.eck=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efF=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efG=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eh7=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ej4=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elB=new A.bvA(9)
D.aL8=new A.u7(0,0)
D.aeF=new A.u7(0,180)
D.eG8=new A.u7(0,-180)
D.T5=new A.u7(50.5,30.51)
D.ltt=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bOa=new B.cR(null,null,D.ltt,x.e)
D.kSV=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOt=new B.cR("leve",null,D.kSV,x.e)
D.lqG=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bO2=new B.cR("moderada",null,D.lqG,x.e)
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
D.bkn=new A.dtK(0,"none")
D.jar=new B.mU(1,1,x.D)
D.kaF=new A.bFk(0,"disabled")
D.kaG=new A.bFk(1,"server")
D.loR=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kpS=new A.bGI(null)
D.bwO=new B.b2(-1/0,-1/0)
D.lqi=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.kt2=new B.d4(D.lqi,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lxE=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ktK=new B.d4(D.lxE,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kYy=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l32=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lrC=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lys=new A.bIZ(!1,0)
D.a50=new A.akN(0,"hit")
D.a51=new A.akN(1,"visible")
D.a52=new A.akN(2,"invisible")
D.yh=new A.alZ(0,"camera")
D.lJx=new A.alZ(1,"controller")})();(function staticFields(){$.kw8=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lTL","kTK",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lTM","kqH",()=>B.kAW(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lTN","kTL",()=>{var u=B.aB("Hk")
return B.llK(new A.e14(),null,u,u)})
w($,"lOX","kRx",()=>B.d3([C.nh,C.ng,C.o4],B.aB("b0")))
v($,"meR","keY",()=>$.kU1())})()};
(a=>{a["MKOBdysz/SnNnu+kH24eSlxNjvQ="]=a.current})($__dart_deferred_initializers__);