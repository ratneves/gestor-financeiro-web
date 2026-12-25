((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kAP(d){var w,v,u,t,s,r=null
if(!x.eO.b(d))return r
w=J.x(d)
v=B.bj(w.h(d,"lat"))
if(v==null)v=r
u=B.bj(w.h(d,"lon"))
if(u==null)u=r
t=B.aV(B.d(w.h(d,"t")))
if(v==null||u==null||t==null)return r
s=t.bV()
w=B.bj(w.h(d,"alt"))
return new A.aja(v,u,s,w==null?r:w,r)},
kIX(d,e,f,g){var w=new A.joS(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lpD(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kIX(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.bz(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kkc(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lv2(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lBO(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f7(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lDS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b1P
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jRZ(),w).aV(0,C.jj)
u=new B.a1(d,new A.jS_(),w).aV(0,C.ft)
t=new B.a1(d,new A.jS0(),w).aV(0,C.jj)
s=new B.a1(d,new A.jS1(),w).aV(0,C.ft)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b1P
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b8s(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
aja:function aja(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
joS:function joS(){},
jRZ:function jRZ(){},
jS_:function jS_(){},
jS0:function jS0(){},
jS1:function jS1(){},
kBR(d){return new A.a4t(d,null)},
lfg(){return new A.a4u(null)},
a4t:function a4t(d,e){this.d=d
this.a=e},
bat:function bat(d,e,f){this.a=d
this.b=e
this.c=f},
bdM:function bdM(d,e,f,g,h,i,j,k){var _=this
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
iRP:function iRP(d){this.a=d},
iRQ:function iRQ(d){this.a=d},
iRS:function iRS(d){this.a=d},
iRT:function iRT(d){this.a=d},
iRO:function iRO(){},
iRM:function iRM(d){this.a=d},
iRN:function iRN(d){this.a=d},
iRR:function iRR(d,e,f){this.a=d
this.b=e
this.c=f},
iRZ:function iRZ(d){this.a=d},
iRY:function iRY(d,e){this.a=d
this.b=e},
iS_:function iS_(d){this.a=d},
iRX:function iRX(){},
iS0:function iS0(d){this.a=d},
iRW:function iRW(d,e){this.a=d
this.b=e},
iS1:function iS1(d,e){this.a=d
this.b=e},
iRV:function iRV(d,e){this.a=d
this.b=e},
iS2:function iS2(d){this.a=d},
iRU:function iRU(d){this.a=d},
azh:function azh(d,e){this.c=d
this.a=e},
c6D:function c6D(){this.d=!1
this.c=this.a=null},
i_I:function i_I(d){this.a=d},
i_H:function i_H(d){this.a=d},
c6I:function c6I(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i_L:function i_L(d,e,f){this.a=d
this.b=e
this.c=f},
a4u:function a4u(d){this.a=d},
bdN:function bdN(d,e){var _=this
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
iS4:function iS4(d){this.a=d},
iS5:function iS5(d){this.a=d},
iSb:function iSb(d){this.a=d},
iSc:function iSc(d){this.a=d},
iSa:function iSa(d,e){this.a=d
this.b=e},
iSd:function iSd(d){this.a=d},
iS9:function iS9(){},
iSe:function iSe(d){this.a=d},
iS6:function iS6(d){this.a=d},
iS7:function iS7(d){this.a=d},
iS8:function iS8(d){this.a=d},
iS3:function iS3(){},
iSh:function iSh(d){this.a=d},
iSg:function iSg(d,e){this.a=d
this.b=e},
iSi:function iSi(d){this.a=d},
iSf:function iSf(d){this.a=d},
bsH:function bsH(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cWg:function cWg(d,e){this.a=d
this.b=e},
cWh:function cWh(d){this.a=d},
aMP:function aMP(d,e){this.a=d
this.b=e},
aBZ:function aBZ(d,e){this.a=d
this.$ti=e},
aXw:function aXw(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dXa:function dXa(d,e){this.a=d
this.b=e},
dX9:function dX9(d){this.a=d},
IE:function IE(d,e){this.a=d
this.b=e},
bWT:function bWT(){},
kA5(d){var w=Math.sin(A.kia(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
kia(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cEO:function cEO(){},
cEP:function cEP(){},
cQn:function cQn(){},
dCK:function dCK(){},
dCM:function dCM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dW5:function dW5(){},
iEU:function iEU(){},
l5O(d,e,f,g){var w=e/2
return new A.aQx(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kei(d,e,f,g){return new A.aQx(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l5P(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kei(u,s,t,v)},
aQx:function aQx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQy:function aQy(d,e){this.a=d
this.b=e},
l6j(d,e,f,g,h){var w
A:{if(D.a03===h){w=new A.bwn(h,d)
break A}if(D.a04===h){w=new A.bwl(h,d)
break A}if(D.a06===h){w=new A.bws(h,d)
break A}if(D.bbz===h||D.a02===h||D.bbx===h||D.ajv===h||D.a07===h||D.i_U===h){w=new A.aR6(f,h,d)
break A}w=null
break A}return w},
u1:function u1(d,e){this.a=d
this.b=e},
qX:function qX(){},
bwt:function bwt(){},
aRb:function aRb(d,e){this.a=d
this.b=e},
aRa:function aRa(d,e){this.a=d
this.b=e},
aR5:function aR5(d,e){this.a=d
this.b=e},
aR6:function aR6(d,e,f){this.f=d
this.a=e
this.b=f},
avH:function avH(d,e){this.a=d
this.b=e},
aR7:function aR7(d,e){this.a=d
this.b=e},
bwn:function bwn(d,e){this.a=d
this.b=e},
bwo:function bwo(d,e){this.a=d
this.b=e},
bwp:function bwp(d,e){this.a=d
this.b=e},
aR4:function aR4(d,e){this.a=d
this.b=e},
bwl:function bwl(d,e){this.a=d
this.b=e},
bws:function bws(d,e){this.a=d
this.b=e},
bwm:function bwm(d,e){this.a=d
this.b=e},
aR3:function aR3(d,e){this.a=d
this.b=e},
bwr:function bwr(d,e,f){this.f=d
this.a=e
this.b=f},
aR9:function aR9(d,e){this.a=d
this.b=e},
aR8:function aR8(d,e){this.a=d
this.b=e},
bwq:function bwq(d,e){this.a=d
this.b=e},
kCT(d,e,f){return new A.amf(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uJ(B.I(x.M,x.S),x.B),0,f.j("amf<0>"))},
lgF(d,e){return new A.aEz(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uJ(B.I(x.M,x.S),x.B),0)},
kCK(d,e,f){return new A.b4D(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uJ(B.I(x.M,x.S),x.B),0,f.j("b4D<0>"))},
l6k(d,e,f){var w,v=d.gjU()
if(v>0)return d.jg(0,v)
w=e.gjU()
if(w>0)return e.jg(0,w)
return f},
alO:function alO(){},
amf:function amf(d,e,f,g,h,i,j){var _=this
_.aDy$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hO$=h
_.Ca$=i
_.$ti=j},
aEz:function aEz(d,e,f,g,h,i){var _=this
_.aDy$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hO$=h
_.Ca$=i},
b4D:function b4D(d,e,f,g,h,i,j){var _=this
_.aDy$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hO$=h
_.Ca$=i
_.$ti=j},
ae1:function ae1(d,e,f){this.c=d
this.d=e
this.a=f},
aRc:function aRc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.kv$=m
_.dD$=n
_.c=_.a=null},
dhq:function dhq(){},
dh0:function dh0(d){this.a=d},
dh1:function dh1(d){this.a=d},
dh2:function dh2(d){this.a=d},
dh3:function dh3(d){this.a=d},
dh4:function dh4(d){this.a=d},
dh5:function dh5(d,e){this.a=d
this.b=e},
dh_:function dh_(){},
dh6:function dh6(d){this.a=d},
dh7:function dh7(d,e){this.a=d
this.b=e},
dgZ:function dgZ(){},
dh8:function dh8(d){this.a=d},
dh9:function dh9(d){this.a=d},
dhp:function dhp(d){this.a=d},
dhm:function dhm(d){this.a=d},
dho:function dho(d,e,f){this.a=d
this.b=e
this.c=f},
dhn:function dhn(d,e,f){this.a=d
this.b=e
this.c=f},
dhj:function dhj(d,e,f){this.a=d
this.b=e
this.c=f},
dhk:function dhk(d,e){this.a=d
this.b=e},
dhl:function dhl(d,e){this.a=d
this.b=e},
dhf:function dhf(){},
dhh:function dhh(d,e){this.a=d
this.b=e},
dhg:function dhg(d,e){this.a=d
this.b=e},
dhi:function dhi(d,e){this.a=d
this.b=e},
dhc:function dhc(d,e){this.a=d
this.b=e},
dhd:function dhd(d,e){this.a=d
this.b=e},
dhe:function dhe(d,e){this.a=d
this.b=e},
dhb:function dhb(d,e,f){this.a=d
this.b=e
this.c=f},
dha:function dha(d){this.a=d},
b5N:function b5N(){},
beA:function beA(){},
beQ:function beQ(){},
ceq:function ceq(){},
aTM:function aTM(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bbZ:function bbZ(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
iw3:function iw3(){},
bC7:function bC7(){this.a=null},
aAI:function aAI(d,e){this.a=d
this.b=e},
bG1:function bG1(d){this.a=d},
kwN(d,e,f,g){return new A.bwv(f,d,g,e)},
bwv:function bwv(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRf:function aRf(d,e){this.c=d
this.a=e},
bYV:function bYV(){var _=this
_.c=_.a=_.e=_.d=null},
hnO:function hnO(d,e){this.a=d
this.b=e},
hnP:function hnP(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hnQ:function hnQ(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7e:function b7e(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b1Z$=h
_.dtd$=i
_.a=j
_.$ti=k},
hHY:function hHY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hI_:function hI_(d,e,f){this.a=d
this.b=e
this.c=f},
hHZ:function hHZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agl:function agl(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agm:function agm(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7d:function b7d(d,e,f,g,h){var _=this
_.b1W$=d
_.b1X$=e
_.b1Y$=f
_.bEK$=g
_.c=_.a=null
_.$ti=h},
hHV:function hHV(d,e){this.a=d
this.b=e},
hHW:function hHW(d,e){this.a=d
this.b=e},
hHU:function hHU(d){this.a=d},
hHX:function hHX(d,e){this.a=d
this.b=e},
EY:function EY(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7f:function b7f(){},
beU:function beU(){},
beV:function beV(){},
beW:function beW(){},
beZ:function beZ(){},
bqC:function bqC(){},
cRO:function cRO(d,e){this.a=d
this.b=e},
akp:function akp(d,e){this.a=d
this.b=e},
aPd:function aPd(){},
btu:function btu(){},
a2B:function a2B(){},
dCL:function dCL(){},
bCn:function bCn(){},
eaG(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
leQ(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.eaG(p,o,t,t,r,q),k=A.eaG(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.eaF(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.eaG(v,u,t,t,r,q)
o=u
p=v}else{k=A.eaG(v,u,t,t,r,q)
m=u
n=v}}},
dVB:function dVB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dVC:function dVC(d,e){this.a=d
this.b=e},
hGt:function hGt(){},
eaF:function eaF(d,e){this.a=d
this.b=e},
bHd:function bHd(){},
dsI:function dsI(d,e){this.a=d
this.b=e},
avT:function avT(d,e){this.c=d
this.a=e},
JP:function JP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bci:function bci(){this.c=this.a=null},
izj:function izj(){},
izk:function izk(d){this.a=d},
kAC(d,e,f){return new A.edJ(B.I(x.S,x.dT),d,f,e)},
e_k:function e_k(){},
edJ:function edJ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
edK:function edK(d,e){this.a=d
this.b=e},
e_l:function e_l(){},
akq:function akq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ug:function ug(d,e,f){this.c=d
this.a=e
this.b=f},
bIf:function bIf(d,e){this.a=d
this.b=e},
e_m:function e_m(){},
Q9:function Q9(){},
lcQ(d,e,f,g,h,i,j,k){return new A.w2(j.a2J(new A.e_z(k),new A.e_A()),k,e,h,i,j,f,d,g,$.a2())},
w2:function w2(d,e,f,g,h,i,j,k,l,m){var _=this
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
e_A:function e_A(){},
e_z:function e_z(d){this.a=d},
e_D:function e_D(d){this.a=d},
e_C:function e_C(d){this.a=d},
e_I:function e_I(d,e){this.a=d
this.b=e},
e_E:function e_E(d){this.a=d},
e_H:function e_H(d,e){this.a=d
this.b=e},
e_G:function e_G(d){this.a=d},
e_F:function e_F(d){this.a=d},
e_y:function e_y(d){this.a=d},
e_x:function e_x(d,e){this.a=d
this.b=e},
e_w:function e_w(d){this.a=d},
e_B:function e_B(){},
e_n:function e_n(d,e,f){this.a=d
this.b=e
this.c=f},
e_r:function e_r(){},
e_s:function e_s(){},
e_t:function e_t(d,e){this.a=d
this.b=e},
e_q:function e_q(d){this.a=d},
e_o:function e_o(){},
e_p:function e_p(){},
e_u:function e_u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e_v:function e_v(d){this.a=d},
aYk:function aYk(d,e){this.a=d
this.b=e},
bEF:function bEF(d,e){this.a=d
this.b=e},
cQW:function cQW(d,e){this.a=d
this.b=e},
aYl:function aYl(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bch:function bch(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kv$=e
_.dD$=f
_.c=_.a=null},
izi:function izi(){},
izf:function izf(d,e){this.a=d
this.b=e},
izg:function izg(d,e){this.a=d
this.b=e},
izh:function izh(d){this.a=d},
iz9:function iz9(d,e){this.a=d
this.b=e},
iza:function iza(d,e,f){this.a=d
this.b=e
this.c=f},
izb:function izb(d){this.a=d},
izd:function izd(d){this.a=d},
izc:function izc(d){this.a=d},
ize:function ize(){},
bfk:function bfk(){},
bIg:function bIg(){},
e_J:function e_J(d){this.a=d},
cvb:function cvb(){},
bPg:function bPg(){},
cKh:function cKh(){},
lt7(d,e){var w,v={},u=new B.c9($.cq,x.fg),t=new B.bbQ(u,x.f5),s=new A.hBw(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eP()
w.sm_(d.w.hs(new A.jhW(v,s,e,t,w),!0,new A.jhX(s,t),t.gb_Z()))
return u},
jhW:function jhW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jhX:function jhX(d,e){this.a=d
this.b=e},
hBw:function hBw(d){this.a=d
this.b=0
this.c=null},
VC:function VC(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
doy:function doy(d){this.a=d},
doz:function doz(d){this.a=d},
doA:function doA(d,e){this.a=d
this.b=e},
dou:function dou(d){this.a=d},
dov:function dov(d){this.a=d},
dot:function dot(d){this.a=d},
dow:function dow(d,e,f){this.a=d
this.b=e
this.c=f},
dox:function dox(d){this.a=d},
dos:function dos(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doB:function doB(d,e,f){this.f=d
this.r=e
this.a=f},
kEP(d){return new B.mT(C.e.f7(d.a),C.e.f7(d.b),x.D)},
ktG(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kEP(new B.ad(u,t).jg(0,e))
v=A.d8R(w,w)}else{u=A.kEP(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d8R(u,new B.mT(C.e.f3(t.a),C.e.f3(t.b),x.D).ba(0,D.j9l))}return new A.asn(v,f)},
e_K:function e_K(){},
bq4:function bq4(d){this.a=d},
asn:function asn(d,e){this.b=d
this.a=e},
cKj:function cKj(d){this.a=d},
bIh:function bIh(d){this.a=d},
aj4:function aj4(d,e){this.a=d
this.b=e},
bIi:function bIi(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e_L:function e_L(d,e,f){this.a=d
this.b=e
this.c=f},
Hd:function Hd(d){this.a=d},
e_M:function e_M(){},
dgY(d,e,f,g,h,i,j,k){return new A.Vo(e,g,f,d,k,i,h,j)},
kwL(d){return new A.Vo(D.OC,null,null,D.SY,13,0,D.bwr,null)},
l6i(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b1(t*v+s*u,s*v+t*u)},
Vo:function Vo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cw1:function cw1(){},
e9f:function e9f(){},
cw2:function cw2(){},
cUd:function cUd(d,e,f){this.a=d
this.b=e
this.c=f},
cUf:function cUf(d,e){this.a=d
this.b=e},
cUg:function cUg(d){this.a=d},
cUe:function cUe(d){this.a=d},
aR2:function aR2(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5d:function a5d(d,e,f){this.a=d
this.b=e
this.c=f},
a1H(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
ae0:function ae0(d,e,f){this.w=d
this.b=e
this.a=f},
cUy:function cUy(d,e,f){this.a=d
this.b=e
this.c=f},
alB:function alB(d,e){this.a=d
this.b=e},
cFK:function cFK(d,e){this.a=d
this.b=e},
cFI:function cFI(){},
kvY(d,e){return 0.002777777777777778*e.e*d},
buW:function buW(d){this.a=d},
bvw:function bvw(){},
avI:function avI(d,e){this.e=d
this.dx=e},
aOq:function aOq(d,e,f){this.c=d
this.d=e
this.a=f},
bV7:function bV7(d,e,f){var _=this
_.d=!1
_.e=$
_.kv$=d
_.dD$=e
_.oo$=f
_.c=_.a=null},
fB0:function fB0(d){this.a=d},
fB_:function fB_(d,e){this.a=d
this.b=e},
fAZ:function fAZ(d,e){this.a=d
this.b=e},
fAY:function fAY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bes:function bes(){},
bet:function bet(){},
d8R(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.buU(new B.mT(s,v,t),new B.mT(r,u,t))},
buU:function buU(d,e){this.a=d
this.b=e},
dpU:function dpU(d,e,f){this.a=d
this.b=e
this.c=f},
dpV:function dpV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cnQ:function cnQ(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cnP:function cnP(){},
cVp:function cVp(){},
bw7:function bw7(){},
a66(d){return d.b===503},
a67(d,e){return!1},
kEv(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bEG:function bEG(d){this.a=d},
dM4:function dM4(d){this.a=d},
dM5:function dM5(){},
dM6:function dM6(){},
lc2(d,e){var w=null,v=B.y6(w,w,w,w,!0,x.J),u=$.bhs()
if(!u.b.test(d))B.W(B.cH(d,"method","Not a valid method"))
u=x.N
return new A.bH4(v,d,e,B.iQ(new B.a80(),new B.a81(),u,u))},
kYw(d,e,f){var w=null,v=B.y6(w,w,w,w,!0,x.J),u=$.bhs()
if(!u.b.test(d))B.W(B.cH(d,"method","Not a valid method"))
u=x.N
return new A.bj1(f,v,d,e,B.iQ(new B.a80(),new B.a81(),u,u))},
bH4:function bH4(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bj1:function bj1(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bMR:function bMR(){},
tY:function tY(d,e){this.a=d
this.b=e},
l6h(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dW(r,r.r,r.e,e.$ti.j("dW<1>"))
r=B.Y(f)
w=new B.C5(J.X(f.a),f.b,r.j("C5<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.J(B.cM("Iterables do not have same length.",null))},
l5k(d,e){var w,v,u
for(w=B.Y(d),v=new B.C5(J.X(d.a),d.b,w.j("C5<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
kZR(){var w=$.kst
if(w==null)w=$.kst=new A.cvb()
return w},
kfx(d){return new B.ad(d.a,d.b)},
aww(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kfU(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.uZ(new B.ad(t,s),new B.ad(v,u))},
laf(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kJP(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kjo(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eP()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kJP(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c3()-e>1)A.kjo(d,e,m.c3(),g,h)
h.push(d[m.c3()])
if(f-m.c3()>1)A.kjo(d,m.c3(),f,g,h)}},
lGq(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kjo(e,0,w,f*f,v)
v.push(e[w])
return v},
lxw(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tM.b6x(0,0,w)
u=f*e
t=D.tM.b6x(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.aja.prototype={
bB(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4t.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bdM(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),B.a([],x.cM),D.hln)}}
A.bat.prototype={}
A.bdM.prototype={
ap(){this.az()
this.aew()},
aew(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aew=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jK(),x.U)
a0=B
a1=J
w=4
return B.e(t.ajZ(new B.A(Date.now(),0,!1).aN(-3456e10),new B.A(Date.now(),0,!1)),$async$aew)
case 4:s=a0.cd(a1.ay(a3,new A.iRP(d)))
if(s!=null){r=J.x(s)
q=B.a5(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a5(r.h(s,"intensity"))
u.y=B.ba(B.d(r.h(s,"started_at"))).bV()
p=r.h(s,"ended_at")==null?null:B.ba(B.d(r.h(s,"ended_at"))).bV()
if(p!=null)u.z.san(0,C.h.q(C.e.a_(C.h.a9(p.bz(u.y).a,1e6)/60)))
o=B.bj(r.h(s,"distance_m"))
if(o==null)o=null
if(o!=null){q=C.e.A(o/1000,2)
u.Q.san(0,B.V(q,".",","))}n=B.bj(r.h(s,"calories"))
if(n!=null)u.as.san(0,C.h.q(C.e.a_(n)))
m=B.bj(r.h(s,"avg_hr"))
if(m!=null)u.at.san(0,C.e.q(m))
q=B.a5(r.h(s,"notes"))
if(q==null)q=""
u.ax.san(0,q)
q=B.a5(r.h(s,"source"))
u.CW=q==null?"manual":q
l=r.h(s,"route")
if(x.j.b(l)){r=B.a([],x.o)
for(q=J.X(l);q.l();){k=q.gt(q)
if(A.kAP(k)!=null){j=A.kAP(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.alV(d),$async$aew)
case 5:r=a0.X(a3),q=u.ay
case 6:if(!r.l()){w=7
break}j=r.gt(r)
i=$.a2()
h=new B.Z(C.M,i)
g=new B.Z(C.M,i)
i=new B.Z(C.M,i)
f=J.x(j)
e=B.a5(f.h(j,"exercise"))
if(e==null)e=""
h.cz(0,h.a.H7(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cz(0,g.a.H7(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cz(0,i.a.H7(C.F,C.G,j))
q.push(new A.bat(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iRQ(u))
return B.k(null,v)}})
return B.l($async$aew,v)},
Zk(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zk=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.krK)
w=1
break}r.k(new A.iRS(r))
a3=r.gv()
q=a3.n(0,$.jK(),x.U)
k=C.c.C(r.Q.a.a)
j=B.ae(B.V(k,",","."))
k=x.N
i=x.z
h=B.I(k,i)
h.i(0,"type",r.w)
h.i(0,"intensity",r.x)
h.i(0,"started_at",r.y.bw().aa())
h.i(0,"ended_at",r.y.aN(B.dR(0,0,0,0,0,C.e.a_(a4*60)).a).bw().aa())
h.i(0,"distance_m",j==null?null:j*1000)
g=C.c.C(r.as.a.a)
h.i(0,"calories",B.ae(B.V(g,",",".")))
h.i(0,"avg_hr",B.cE(C.c.C(r.at.a.a),null))
g=C.c.C(r.ax.a.a)
h.i(0,"notes",g.length===0?null:g)
h.i(0,"source",r.CW)
if(r.ch.length!==0){g=B.a([],x.t)
for(f=r.ch,e=f.length,d=0;d<f.length;f.length===e||(0,B.t)(f),++d)g.push(f[d].bB())
h.i(0,"route",g)}p=h
t=4
o=r.a.d
w=o==null?7:9
break
case 7:w=10
return B.e(q.aeT(p),$async$Zk)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aC(0,p).O("id",h),$async$Zk)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.aj7(h,n),$async$Zk)
case 14:case 13:n=$.Fi().$1(30)
if(a3.e==null)B.W(B.aa(y.b))
a3.gag().a6(n)
n=r.c
if(n!=null){n=B.ao(n).c
n===$&&B.c()
n.U(null)}t=2
w=6
break
case 4:t=3
a5=s.pop()
l=B.an(a5)
if(r.c!=null){r.k(new A.iRT(r))
r.c.af(x.q).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zk,v)},
aev(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aev=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aW(null,null,!0,null,new A.iRO(),p,null,!0,!0,x.y),$async$aev)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jK(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aC(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aev)
case 4:r=$.Fi().$1(30)
if(p.e==null)B.W(B.aa(y.b))
p.gag().a6(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aev,v)},
abz(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abz=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ei(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.ba,new B.A(Date.now(),0,!1).aN(864e8)),$async$abz)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.nf(p,null,new B.eO(B.dB(s),B.ew(s))),$async$abz)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iRR(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abz,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bb
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bgO(k.w,k.x)
t=B.a0(k.gv().n(0,$.YV(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.ar(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gddu(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.EZ.gbG(C.EZ),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oW,q,!0,!1,p,j,new A.iRZ(k),j,j,x.N)
p=k.y
p=B.a9(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JE,j,j,j,j,j,k.gcW1(),!1,j,j,j,j,j,C.bA0,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dB(p)),2,"0")+":"+C.c.P(C.h.q(B.ew(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a7(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.eib,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iS_(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lE,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.egf,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hG(!1,j,new A.iS0(k),D.h9A,B.d2([k.x],o),!0,o)
t=B.a7(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lE,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ebt,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bg,p,w,C.bg,o,C.bg,t,C.bg,B.b("Pontos cardio: "+B.kkw(v==null?B.kKd(B.bgO(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.R,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a7(B.a([new B.cJ(4,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJG,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a6,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.eeO,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a6,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.eeN,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dk(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iS1(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aX,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cQ(C.bi,j,j,B.cv(C.az,D.kX6,new A.iS2(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.R,v,C.q,new A.azh(t,j),C.S,B.b("Subida: "+B.eR(A.kkc(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bg)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.us,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l1)
v=k.cy
t=v?j:k.gddv()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.C,j,C.B,!1),j,j)}}
A.azh.prototype={
N(){return new A.c6D()}}
A.c6D.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.tY(u.a,u.b))}w=B.cA(12)
if(o.d&&k.length>1){t=B.chV()
t=new A.bEG(t==null?new B.ZT(B.a([],x.O)):t)
B.oL(3,"retries")
s=x.N
t=new A.doB(t,!0,B.I(s,s))
s=$.kPZ()
t=new A.aYl("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.k9p
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agl(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kwN(B.cc(n,n,C.N,n,n,new B.cm(s,n,B.jE(C.aq,2),n,n,n,n,C.dk),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOq(B.a([t,new A.agm(r,0.3,n,x.d9),new A.aRf(B.a([q,A.kwN(B.cc(n,n,C.N,n,n,new B.cm(p,n,B.jE(C.aq,2),n,n,n,n,C.dk),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.koC],x.p),new A.avI(new A.cUd(k,D.cBh,18),D.ekI),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lDS(l)
r=m.CW
if(r==null)r=m.y
t=B.q5(new B.D(C.C,B.kt(n,n,n,new A.c6I(s,m.b,r,n),C.bB),n),new B.cm(t,n,n,n,n,n,n,C.aI),C.h5)}t=B.a([new B.TA(1.4,B.kV(w,t,C.ce),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e3E:C.ac8,n,n,n)
t.push(new B.cQ(C.bi,n,n,B.cv(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i_I(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.H(t,C.t,n,C.i,C.l,0,C.n)}}
A.c6I.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnq()
v=new A.i_L((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fn(u.r,C.bZ,null,null,t)
s.bU(new B.mf(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h5(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jR(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bU()
u=B.cj()
t=this.c
u.r=t.gR(t)
u.b=C.da
u.c=4
u.d=C.vd
u.e=C.Ge
d.kH(s,u)
u=v.$1(C.b.gK(n))
r=B.cj()
r.r=t.gR(t)
d.jD(u,6,r)
n=v.$1(C.b.gae(n))
r=B.cj()
u=this.d
r.r=u.gR(u)
d.jD(n,6,r)},
jh(d){return d.b!==this.b}}
A.a4u.prototype={
N(){return new A.bdN(C.c7,B.a([],x.o))}}
A.bdN.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kbn().CK(0,!1)
this.ai()},
VY(){var w=0,v=B.m(x.y),u,t=this,s
var $async$VY=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.ci_().aEM(),$async$VY)
case 3:if(!e){t.k(new A.iS4(t))
u=!1
w=1
break}w=4
return B.e($.ci_().Le(),$async$VY)
case 4:s=e
w=s===C.Ld?5:6
break
case 5:w=7
return B.e($.ci_().wK(0),$async$VY)
case 7:s=e
case 6:if(s===C.Ld||s===C.a_U){t.k(new A.iS5(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$VY,v)},
aex(d){var w=0,v=B.m(x.H),u,t=this
var $async$aex=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iSb(t))
w=3
return B.e(t.VY(),$async$aex)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kbn().CK(0,!0),$async$aex)
case 4:t.ay=$.ci_().b8u(new A.cnQ(D.bPU,C.hYG,3,null)).a11(t.gcQH(),new A.iSc(t))
t.ch=B.w3(C.lc,new A.iSd(t))
t.k(new A.iSe(t))
case 1:return B.k(u,v)}})
return B.l($async$aex,v)},
cQI(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.aja(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lpD(s,u))return
if(s!=null)r.ax=r.ax+A.kIX(s.a,s.b,w,v)
t.push(u)},
a7C(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7C=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kbn().CK(0,!1),$async$a7C)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iS6(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ksq)
w=1
break}r.k(new A.iS7(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lv2(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bB())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jK(),x.U).aeT(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ec(r.ax),"elevation_m",C.e.ec(A.kkc(g)),"source","gps","route",n],x.N,x.z)),$async$a7C)
case 8:g=$.Fi().$1(30)
if(p.e==null)B.W(B.aa(y.b))
p.gag().a6(g)
p=r.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}t=2
w=7
break
case 5:t=4
f=s.pop()
m=B.an(f)
if(r.c!=null){r.k(new A.iS8(r))
r.c.af(x.q).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7C,v)},
ckA(d){var w=new A.iS3(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.YV(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bgO(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bAG)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hXH[n]
l=C.EZ.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oW,q,!0,!1,p,j,new A.iSh(k),j,j,x.N))}r.push(C.c5)
q=k.ckA(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0i(C.p0),j,j,j))
r.push(C.R)
q=k.adA("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adA("Ritmo",A.lBO(f)+" /km")
o=k.at
r.push(B.bc(C.px,B.a([q,p,k.adA("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adA("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adA("Subida",B.eR(A.kkc(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.R)
if(o.length>1)r.push(new A.azh(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.lW,B.b(h,j,j,j,j,j,B.bs(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c7(B.H(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.B),1)],s)
if(!k.x)h.push(B.cw(!1,C.N,j,C.DG,j,j,C.bAv,j,j,j,k.gddw(k),j,j))
else{g=k.y
r=B.aK(g?C.u8:D.e0M,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iSi(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a7(B.a([r,C.lE,B.af(B.cw(!1,C.N,j,C.Sf,j,j,q,j,j,j,g?j:k.gcwd(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dB4(!u,B.aD(t,j,new B.D(C.C,B.H(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adA(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.H(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bsH.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.J(B.aa("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bT(new A.cWg(u,v),x.P).hg(new A.cWh(u))},
bC(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aMP.prototype={
byQ(d){d.kr(this.a,this.b)},
ga4(d){return(J.b8(this.a)^B.kv(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aMP&&J.G(this.a,e.a)&&this.b===e.b},
$idLO:1}
A.aBZ.prototype={
byQ(d){d.L(0,this.a)},
ga4(d){return(J.b8(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aBZ&&J.G(this.a,e.a)},
$idLO:1}
A.aXw.prototype={
c2S(d){var w,v,u,t=this,s=B.y6(null,t.gd6V(),t.gd6X(),t.gd6Z(),!1,t.$ti.c)
s.r=new A.dXa(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].byQ(s)
if(t.f)t.e.L(0,s.bC(0))
else t.d.L(0,s)
return new B.kS(s,B.Y(s).j("kS<1>"))},
d6W(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pE(0)
else v.b=v.a.op(v.gd6P(),v.gd6R(),v.gd6T())},
d6Y(){if(!this.d.eJ(0,new A.dX9(this)))return
this.b.wG(0)},
d7_(){this.b.pE(0)},
d6O(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wG(0)},
d6Q(d){var w,v,u
this.c.push(new A.aBZ(d,this.$ti.j("aBZ<1>")))
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d6U(d,e){var w,v,u
this.c.push(new A.aMP(d,e))
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).kr(d,e)}},
d6S(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bC(0))}}}
A.IE.prototype={}
A.bWT.prototype={}
A.cEO.prototype={}
A.cEP.prototype={
bIz(d,e){var w=D.tM.b6x(d.a,d.b,256*Math.pow(2,e))
return new A.tY(A.kia((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.kia(w.a*57.29577951308232/6378137,180))},
bXC(d){var w=256*Math.pow(2,d),v=D.tM.MU(0,-20037508.342789244,-20037508.342789244,w),u=D.tM.MU(0,20037508.342789244,20037508.342789244,w)
return B.uZ(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cQn.prototype={
Se(d,e){var w=D.tM.MU(0,111319.49079327358*d.b,A.kA5(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dCK.prototype={
b5f(d){var w=this.a1F(d)
return new B.ad(w.a,w.b)},
b8S(){var w=this.a1F(D.aKU).a,v=this.a1F(D.aeu).a
return 2*(w>v?w-v:v-w)},
dDS(d,e){var w=B.eP(),v=this.b8S()
return B.yY(d.length,new A.dCM(this,null,w,d,!1,v),!1,x.n)}}
A.dW5.prototype={
a1F(d){return new B.p(111319.49079327358*d.b,A.kA5(d.a))}}
A.iEU.prototype={
MU(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b6x(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aQx.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aQx&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aQy.prototype={
nB(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.tY(v+(t-v)*d,w+(u.b-w)*d)}}
A.u1.prototype={
a8(){return"MapEventSource."+this.b}}
A.qX.prototype={}
A.bwt.prototype={}
A.aRb.prototype={}
A.aRa.prototype={}
A.aR5.prototype={}
A.aR6.prototype={
gaK(d){return this.f}}
A.avH.prototype={}
A.aR7.prototype={}
A.bwn.prototype={}
A.bwo.prototype={}
A.bwp.prototype={}
A.aR4.prototype={}
A.bwl.prototype={}
A.bws.prototype={}
A.bwm.prototype={}
A.aR3.prototype={}
A.bwr.prototype={
gaK(d){return this.f}}
A.aR9.prototype={}
A.aR8.prototype={}
A.bwq.prototype={}
A.alO.prototype={
agb(){var w,v=this,u=v.a,t=v.gkX()
u.b0(0,t)
w=v.gboi()
u.nZ(w)
u=v.b
u.b0(0,t)
u.nZ(w)},
agc(){var w,v=this,u=v.a,t=v.gkX()
u.aB(0,t)
w=v.gboi()
u.k6(w)
u=v.b
u.aB(0,t)
u.k6(w)},
cMH(d){var w=this
if(w.gbt(w)!==w.aDy$){w.aDy$=w.gbt(w)
w.St(w.gbt(w))}}}
A.amf.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aEz.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b4D.prototype={
gbt(d){var w=this.b
switch(w.gbt(w).a){case 3:w=C.j_
break
case 1:w=C.j_
break
case 0:w=C.cI
break
case 2:w=C.ip
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbt(w)!==C.dJ)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.ae1.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cq,t=x.V,s=x.h
return new A.aRc(new A.bC7(),new B.aOL(B.I(x.S,x.ex)),new B.f_(!1,w,v),new B.dm(new B.c9(u,t),s),new B.dm(new B.c9(u,t),s),new B.dm(new B.c9(u,t),s),new B.f_(!1,w,v),new B.f_(!1,w,v),new B.f_(!1,w,v),null,null)},
dhV(d,e,f){return this.c.$3(d,e,f)}}
A.aRc.prototype={
garh(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.ff(u,u,u,1,u,v)
v.fx!==$&&B.bJ()
v.fx=w
t=w}return t},
gapZ(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.ff(null,C.bL,null,1,null,v)
v.go!==$&&B.bJ()
v.go=w
u=w}return u},
bnH(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP2(){var w=this.xr
w===$&&B.c()
return w},
gaSV(){var w=this.y1
w===$&&B.c()
return w},
gaSU(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbIO())
w=v.garh()
w.fO()
w.hO$.L(0,v.gcC4())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcwP())
w=v.gapZ()
w.fO()
w.hO$.L(0,v.gcBI())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcrr())
w=$.iI.kU$
w===$&&B.c()
w.aAu(v.gb0M())
v.a.d.gfZ(0)
w=B.of(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bmV()},
e1(){var w=this
w.f=w.bgB((w.a.d.gfZ(0).dx.a&1)!==0)
w.hf()},
F(){var w,v=this
v.a.d.aB(0,v.gbIO())
v.garh().F()
v.gapZ().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iI.kU$
w===$&&B.c()
w.aj4(v.gb0M())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bhM()
v.c7O()},
dBG(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdW().e
w=v.a.d
if(u!==w.gdW().e){v.x1=w.gdW().e
v.x2=v.bnH(w.gdW().e)
w=v.gP2().h(0,C.FB).a
w[5].sQr(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP2().h(0,C.FA).a
w[5].sQr(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP2().h(0,C.Fz).a
w[5].sQr(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP2().h(0,C.Fy).a
w[5].sQr(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.dhq())},
dot(d){var w
if(d instanceof B.Vf||d instanceof B.E4){this.a.d.gfZ(0)
w=$.kNL()
w=w.gfz(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bgB(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yj,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NJ,new B.iV(new A.dh0(v),new A.dh1(v),x.f))
u.i(0,C.NI,new B.iV(new A.dh2(v),new A.dh3(v),x.Z))
if(d)u.i(0,C.NL,new B.iV(new A.dh4(v),new A.dh5(v,w),x.b2))
if(d)u.i(0,C.NK,new B.iV(new A.dh6(v),new A.dh7(v,w),x.G))
u.i(0,C.bDk,new B.iV(new A.dh8(v),new A.dh9(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.dhV(d,q.gfZ(0),q.gdW())
r=v==null?C.ld:v
return B.wL(!0,s,B.Gs(C.js,new A.aTM(new B.xV(q,u,s,!1,s),t.gcMF(),t.gcFm(),t.gcBG(),t.gcCW(),r,t.d,s),s,t.gcQv(),t.gcQx(),t.gcQz(),t.gcQB(),s,t.gcQD(),t.gcQF()),"FlutterMap",s,s,w,!0,s,s,s,t.gcQg(),s,s)},
cQy(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdW().f
v.k3=v.aIS(d.gj9())
w=v.a.d
w.ph(new A.aR9(D.ajx,w.gdW()))}v.a.d.gfZ(0)},
cQG(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdW().f)w.b62(v.aIS(d.gj9()),!0,D.ajx)
v.a.d.gfZ(0)},
cQw(d){--this.x
this.a.d.gfZ(0)},
cQA(d){this.a.d.gfZ(0)},
cQC(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aIS(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b62(w,!0,D.ajx)
t.a.d.gfZ(0)},
cQE(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAN().b!==0)$.tX.js$.b5D(0,d,new A.dhp(this))},
bkw(d){return 7},
aIS(d){var w,v=this.c
v.toString
w=B.cf(v,C.eU,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
Jx(d){var w,v,u=this
u.ax=!1
w=u.garh()
v=w.r
if(v!=null&&v.a!=null){w.dZ(0)
u.y=!1
w=u.a.d
w.ph(new A.aR4(d,w.gdW()))}},
Jw(d){var w=this.gapZ(),v=w.r
if(v!=null&&v.a!=null){w.dZ(0)
this.y=!1
w=this.a.d
w.ph(new A.aR3(d,w.gdW()))}},
cFb(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bby:D.ajA
u.Jx(w)
u.Jw(w)
u.w=0
t=u.a.d
u.dx=t.gdW().e
u.db=t.gdW().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdW().ai9(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cFd(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.ba(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kvY(v.b,w.gdW())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mk(w.gdW().d,t,!0,D.bbx)}return}s=d.r*57.29577951308232
if(e.r)e.cF7(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bkw(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdW().d
n=w.gdW().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.bld(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.ph(new A.avH(D.ajA,w.gdW()))}}}if(p){w=e.a.d
m=w.gdW().yr(w.gdW().d,n)
w=e.a.d.gdW()
v=e.dy
v===$&&B.c()
l=w.bIy(v,n)
k=e.a.d.gdW().yr(l,n)
v=e.a.d.gdW()
w=e.fr
w===$&&B.c()
j=v.yr(w,n).ba(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.bsN(w.ba(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdW().MW(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.ph(new A.avH(D.ajA,w.gdW()))}}}if(e.Q||e.as)e.a.d.Mk(o,n,!0,D.a02)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.ph(new A.aR9(D.a02,w.gdW()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdW().aiK(w.gdW().d)
w=e.a.d
v=w.gdW()
w=w.gdW()
u=e.cx
u===$&&B.c()
f=v.aiK(w.ai9(u))
o=f.aO(0,A.aww(m.ba(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdW().ajx(o)
v=e.a.d
u.dAv(w,v.gdW().e,v.gdW().f+g,!0,C.ab,D.a02)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cF7(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.ph(new A.avH(D.bby,w.gdW()))}w=t.cx
w===$&&B.c()
v=t.bsN(w.ba(0,d.c))
w=t.a.d
u=w.gdW().aiK(w.gdW().d).aO(0,v)
w.Mk(w.gdW().ajx(u),w.gdW().e,!0,D.bbz)}},
cF9(d){var w,v,u,t,s,r,q,p=this
p.ax_()
w=p.r?D.i_W:D.i_T
if(p.z){p.z=!1
v=p.a.d
v.ph(new A.aR8(w,v.gdW()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.ph(new A.aR7(w,v.gdW()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjU()
if(t<800||v){if(!v){v=p.a.d
v.ph(new A.bwo(w,v.gdW()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.ba(0,s)
v=p.cy
v===$&&B.c()
q=A.l6k(v.ba(0,s),r,u.jg(0,t))
u=p.a.d.gdW().r
u=r.aO(0,q.bf(0,new B.aZ(0,0,0+u.a,0+u.b).gnq()))
s=x.dJ
v=p.garh()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b25(B.bGS(1,5,1000),t/1000)},
cMG(d){var w,v=this
if(v.k2.a)return
v.Jx(D.ajw)
v.Jw(D.ajw)
w=v.a.d
w.gdW().ai9(d.b)
w.gfZ(0)
w.ph(new A.aRb(D.ajw,w.gdW()))},
cFn(d){var w
this.Jx(D.ajy)
this.Jw(D.ajy)
w=this.a.d
w.gdW().ai9(d.b)
w.gfZ(0)
w.ph(new A.aRa(D.ajy,w.gdW()))},
cCX(d){var w,v=this
if(v.k2.a)return
v.ax_()
v.Jx(D.ajz)
v.Jw(D.ajz)
w=v.a.d
w.gdW().ai9(d.b)
w.gfZ(0)
w.ph(new A.aR5(D.ajz,w.gdW()))},
cBH(d){var w,v,u,t,s,r,q=this
q.ax_()
q.Jx(D.bbw)
q.Jw(D.bbw)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.bld(w.gdW().e,2)
u=q.a.d.gdW().bF4(d.b,v)
w=q.a.d
t=w.gdW()
s=x.e7
w.gfZ(0)
w=s.j("kR<dx.T>")
r=q.gapZ()
q.id=new B.dw(r,new B.kR(new B.nL(C.d3),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdW()
w.gfZ(0)
w=x.gG.j("kR<dx.T>")
q.k1=new B.dw(r,new B.kR(new B.nL(C.d3),new A.aQy(s.d,u),w),w.j("dw<dx.T>"))
r.A1(0,0)}},
crs(d){var w,v=this
if(d===C.j_){w=v.a.d
w.ph(new A.bwm(D.a04,w.gdW()))
v.y=!0}else if(d===C.dJ){v.y=!1
w=v.a.d
w.ph(new A.aR3(D.a04,w.gdW()))}},
cBJ(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mk(w,t.b.bE(0,v.gR(v)),!0,D.a04)},
cEa(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.h0(C.ld,w.gd_t())},
cC5(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.ph(new A.bwp(D.a03,w.gdW()))
p.y=!0}w=p.a.d.gdW()
v=p.db
v===$&&B.c()
v=w.aiK(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.aww(w.b.bE(0,u.gR(u)),p.a.d.gdW().f*0.017453292519943295))
w=p.a.d
w.gdW()
w.gdW()
s=256*Math.pow(2,w.gdW().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdW().ajx(r)
w=p.a.d
w.Mk(q,w.gdW().e,!0,D.a03)},
ax_(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cwQ(d){var w
if(d===C.dJ){this.y=this.ax=!1
w=this.a.d
w.ph(new A.aR4(D.a03,w.gdW()))}},
bmV(){var w=this,v=w.x2=w.bnH(w.a.d.gdW().e),u=-v,t=x.b,s=x.n
w.xr=w.aQg(B.R([C.FB,new B.ad(0,u),C.FA,new B.ad(0,v),C.Fz,new B.ad(u,0),C.Fy,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQg(B.R([C.an_,-0.03,C.an1,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQg(B.R([C.an0,-3,C.amZ,3],t,s),0,s)
s=w.bnG()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bhM(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP2(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw4()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hO$.a.am(0)
u.yT()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw4()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hO$.a.am(0)
w.yT()}for(r=s.gaSV(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw4()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hO$.a.am(0)
u.yT()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw4()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hO$.a.am(0)
w.yT()}for(r=s.gaSU(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw4()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hO$.a.am(0)
u.yT()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw4()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hO$.a.am(0)
w.yT()}},
cQh(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Ki(new A.dhj(u,e,D.r7))
if(w.lV()!=null){if(e instanceof B.E4){v=w.lV().r
if(v!=null&&v.a!=null){u.p4.lI(0)
u.p4=new B.dm(new B.c9($.cq,x.V),x.h)}J.kXV(w.lV())}if(e instanceof B.Vg)new A.dhm(D.r7).$3$cancelLeap$leapingIndicator(w.lV(),u.p4.a,u.rx)
return C.h6}B.Ki(new A.dhk(u,e))
B.Ki(new A.dhl(u,e))
return C.hl},
bnG(){return new B.iK(this.cKM(),x.bf)},
cKM(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bnG(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dhf()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP2(),new A.dhc(w,D.r7),A.lAx(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaSV(),new A.dhd(w,D.r7),D.aua,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaSU(),new A.dhe(w,D.r7),D.aua,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQg(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qH,dG<0>,eU<0>,qH,dG<0>)")
u=B.h6(new B.bH(d,u),new A.dhb(this,e,f),u.j("F.E"),t)
w=B.iQ(null,null,x.b,t)
A.l6h(w,new B.bB(d,v.j("bB<1>")),u)
return w},
bld(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdW().bAK(w)},
bsN(d){var w,v,u,t,s=this.a.d.gdW().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b5N.prototype={
e_(){this.fg()
this.fc()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aB(0,w.gls())
w.dD$=null
w.ai()}}
A.beA.prototype={}
A.beQ.prototype={}
A.ceq.prototype={}
A.aTM.prototype={
N(){var w=null
return new A.bbZ(B.y6(w,w,w,w,!1,x.aH))}}
A.bbZ.prototype={
ap(){this.bwK()
this.buO()
this.az()},
c6(d){var w,v=this
v.cm(d)
if(v.a.y!==d.y)v.bwK()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bT(v.gd6v(),x.H)}},
buP(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kS<1>")
u=B.khc(new B.kS(w,v),null,null,v.j("es.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bFv(t.gcWF(),new A.iw3()).l8(t.gcRi())},
buO(){return this.buP(null)},
bwK(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cWG(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kr(v,w.a.e)},
cRj(d){if(this.x==null)this.x=d
else this.cFl(d)},
cFl(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Kr(d,w.r)
else{s.Kr(r,w.e)
s.Kr(d,s.a.e)}},
cRm(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cR4(){var w=this,v=w.w
if(v==null)return
w.Kr(v,w.a.f)
w.w=null},
cQm(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kr(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kr(d,e){return this.cWH(d,e)},
cWH(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kr=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aAI(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Kr,v)},
F(){var w,v=this
v.d.bC(0)
w=v.f
w===$&&B.c()
w.b4(0)
w=v.r
if(w!=null)w.a=null
v.ai()},
D(d){var w=this.a
w=w.c
return w}}
A.bC7.prototype={
dC_(){var w=this.a
return w==null?null:w.cRm()},
b4D(){var w=this.a
return w==null?null:w.cR4()},
dBF(){var w=this.a
return w==null?null:w.cQm()},
Sw(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aAI.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aAI))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bG1.prototype={
D(d){var w=null,v=B.v(d)
return B.i4(!0,new B.cQ(C.a60,w,w,B.PC(B.kY(w,new B.D(C.ayH,B.a7(B.a([D.l1z,B.qc(D.lnh,C.cL,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.e7),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bwv.prototype={}
A.aRf.prototype={
N(){return new A.bYV()}}
A.bYV.prototype={
c6(d){this.cm(d)
this.d=null},
cXe(d){this.a.toString
return B.yY(2,new A.hnO(this,D.OF),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1H(d,D.yf),o=p==null?q:p.a
if(o==null)o=B.W(B.aa(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cXe(w)}u=o.b8T()
p=Math.pow(2,o.e)
t=o.gaiC()
s=o.gaGn()
return new A.avT(new B.jd(C.dY,q,C.ew,C.v,J.nI(new A.hnP(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7e.prototype={
ds9(d,e,f){return this.bMB(new A.hHY(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c4E(d,e)
w=$.bU().r
v=x.v
o.a=new B.fn(w,C.bZ,p,p,B.a([],v))
o.b=new B.fn(w,C.bZ,p,p,B.a([],v))
o.c=new B.fn(w,C.bZ,p,p,B.a([],v))
o.d=B.cj()
o.e=!1
o.f=o.r=o.w=null
u=new A.hI_(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bMB(new A.hHZ(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agl.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agl&&v.b===e.b&&v.d.G(0,e.d)&&C.Hy.G(0,C.Hy)&&D.Hb.G(0,D.Hb)&&B.jC(u,u)&&B.jC(u,u)&&B.jC(v.a,e.a)
else w=!0
return w},
gbKo(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.Hy,null,null,D.Hb,C.vd,C.Ge,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbKo())
v=w.ax=B.cV(v)}return v},
gb2U(){return null}}
A.agm.prototype={
N(){var w=this.$ti
return new A.b7d($,null,B.I(x.S,w.j("h<EY<1>>")),null,w.j("b7d<1>"))}}
A.b7d.prototype={
D(d){var w,v,u,t=this,s=null
t.c5P(d)
w=A.a1H(d,D.yf)
v=w==null?s:w.a
if(v==null)v=B.W(B.aa(y.a))
t.a.toString
w=t.b1W$
w===$&&B.c()
w=t.bdm(v,10,w,D.OF)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7e(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7e<1>"))
w.f=new A.dpU(v,v.gaGn(),!0)
return new A.avT(B.kt(s,s,s,w,v.gab(0)),s)},
bdm(d,e,f,g){return new B.iK(this.cef(d,e,f,g),this.$ti.j("iK<EY<1>>"))},
cef(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdm(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.clv()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kei(m,Math.min(90,b5.a+o),l,n)
j=B.uZ(s.b5f(new A.tY(k.b,k.d)),s.b5f(new A.tY(k.a,k.c)))
b4.a=null
b4.a=s.a1F(D.eFf).a
b4.b=null
b4.b=s.a1F(D.aeu).a
n=t.length,m=w.$ti.j("EY<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l5P(a3.a)
if(!new A.hHV(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kfU(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hHX(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hHU(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hHW(k,a4).$0()){r=3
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
a9=A.laf(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.EY(a3,C.b.d_(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.EY(a3,C.b.kQ(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.EY.prototype={
gb2U(){return null}}
A.b7f.prototype={}
A.beU.prototype={
c6(d){this.cm(d)
this.b1X$=null
this.b1Y$.am(0)}}
A.beV.prototype={}
A.beW.prototype={}
A.beZ.prototype={}
A.bqC.prototype={
bQ(d,e){this.b1Z$=new B.aZ(0,0,0+e.a,0+e.b)},
bzl(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b1Z$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q1(new B.aZ(r-e,s-e,w+e,v+e))},
bMB(d){var w,v,u,t={}
t.a=0
w=this.d.b8T()
v=new A.cRO(t,w)
v.$0()
if(d.$1(0)===D.a4T)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a4T:return!0
case D.a4V:break A
case D.a4U:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a4T:return!0
case D.a4V:return!1
case D.a4U:break}}}}
A.akp.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPd.prototype={}
A.btu.prototype={
a0I(d){var w,v,u,t,s,r=this
C.b.am(r.dtd$)
w=r.d
v=w.ajx(w.gaGn().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb2U()
if(t)continue
t=r.ds9(s,v,d)
if(t)s.gb2U()}if(!t)return!1
return!0}}
A.a2B.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1H(d,D.yf),o=p==null?null:p.a
if(o==null)o=B.W(B.aa(y.a))
w=q.b1X$
if(w==null){q.a.toString
p=q.$ti
v=J.qV(1,p.j("a2B.0"))
for(p=p.j("EY<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.EY(t,D.OF.dDS(t.a,!1),p)}q.b1X$=v
w=v}if(q.a.c===0)q.b1W$=w
else{s=B.cf(d,C.lL,x.w).w.b
if(s!==q.bEK$){q.bEK$=s
q.b1Y$.am(0)}p=q.b1Y$
t=C.e.f7(o.e)
r=p.h(0,t)
if(r==null){r=q.bum(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b1W$=p}return new B.cr(new A.dCL(),null)},
bum(d,e,f,g){return new B.iK(this.d5h(d,e,f,g),this.$ti.j("iK<a2B.0>"))},
d5h(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bum(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lxw(v.a,u,t,C.e.f7(v.e))
o=s.length,n=w.$ti.j("EY<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.EY(l.a,A.lGq(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bCn.prototype={}
A.dVB.prototype={
dex(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dVC(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.leQ(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bWJ(){return 1}}
A.hGt.prototype={
cbT(d,e,f,g,h,i){var w,v=this,u=v.czQ()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cAj(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dAT()
u=v.bWJ()
v.r!==$&&B.cB()
v.r=u},
dAT(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
czQ(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cAj(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.eaF.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHd.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHd
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dsI.prototype={
a8(){return"PatternFit."+this.b}}
A.avT.prototype={
D(d){var w,v,u,t=A.a1H(d,D.yf),s=t==null?null:t.a
if(s==null)s=B.W(B.aa(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kxy(C.aa,B.aYx(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JP.prototype={
N(){return new A.bci()}}
A.bci.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbpE())},
F(){this.a.c.aB(0,this.gbpE())
this.ai()},
cRr(){if(this.c!=null)this.k(new A.izj())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gd8U()
return B.n8(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gd8U(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjG(u)
return B.kfR(C.aa,v,v,v,v,C.oG,C.au1,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tL(w.a.c.gdN(0),x.R),C.q6,1,v)}else return B.o5(t,new A.izk(w),v)}}
A.e_k.prototype={
bam(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.edJ.prototype={
b_4(d){return this.d.b8(0,d,new A.edK(this,d))}}
A.e_l.prototype={}
A.akq.prototype={
bMC(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zl(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zl(w,t):w
return new A.ug(e.c,u,t)},
dKl(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLl()
u=d.gLl()
return new B.N(u,v.gddD(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dwZ(u.a.b,u.b.b)
if(v.b)return w.gLl()
return w.gLl().aM(0,v.gddF())}else if(v.d!=null){u=v.a.b
w=d.dwY(u.a.a,u.b.a)
if(v.b)return w.gLl()
return w.gLl().aM(0,v.gddH())}else throw B.J(B.hd("Wrapped bounds must wrap on at least one axis"))},
ddE(d){var w,v=this,u=v.c
u.toString
u=v.Zl(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.ug(d.c,u,v.Zl(d.b,w)))},
ddG(d){var w,v=this.c
v.toString
w=this.Zl(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
ddI(d){var w,v=this.d
v.toString
w=this.Zl(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zl(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.d(w.c)+", "+B.d(w.d)+")"}}
A.ug.prototype={
q(d){return"TileCoordinate("+B.d(this.a)+", "+B.d(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.ug&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga4(d){return(this.a^this.b<<24^C.h.fS(this.c,48))>>>0}}
A.bIf.prototype={
kC(d,e){var w,v,u,t,s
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
return new A.ug(w,t,s)}}
A.e_m.prototype={
bMx(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2J(d,e){return this.bMx(d,e,x.z)},
dKM(d){return this.bMx(d,null,x.z)}}
A.Q9.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Q9},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.w2.prototype={
gdN(d){var w=this.w.a2J(new A.e_C(this),new A.e_D(this))
w.toString
return w},
sdHc(d){var w=this,v=w.w
w.w=d
v.a2J(new A.e_H(w,d),new A.e_I(w,d))
if(!w.a)w.bo()},
Ma(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.A(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.b9(C.aIK)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.kYl(t,s)}t=new B.xJ(p.gcQc(),null,p.gcQb(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.an(q)
u=B.ci(q)
p.bpu(v,u)}},
cQd(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bhK(0)
w.f.$1(w.e)}},
bpu(d,e){var w=this
w.Q=!0
if(!w.a){w.bhK(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bhK(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2J(new A.e_x(w,v!=null),new A.e_y(w))},
b1b(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDd().hg(new A.e_B())}catch(v){w=B.an(v)
B.a6x().$1(J.cb(w))}s.y.lI(0)
s.c=!1
u=s.b
if(u!=null)u.NK(0,!1)
u=s.b
if(u!=null)u.sR(0,0)
s.bo()
u=s.b
if(u!=null)u.F()
u=s.ay
if(u!=null){t=s.ch
t===$&&B.c()
u.aB(0,t)}s.ka()},
F(){return this.b1b(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.w2&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e_n.prototype={
gdfD(){return A.l5k(this.b.ghp(0),new A.e_r())},
bY8(d){var w,v,u,t,s,r=this.aQE(d,d).gdFX(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pK(r,r.z6(),w.j("pK<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kC(0,t))
if(s!=null)q.push(new A.aj4(s,t))}return q},
aQE(d,e){return new A.e_u(this.b,this.a,e,d,this.c)},
dfE(d,e){var w=this.b.ghp(0)
return B.h6(w,new A.e_s(),B.Y(w).j("F.E"),x.m).eJ(0,new A.e_t(e,d))},
bCt(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dKl(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kC(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dK_(d){var w,v,u
for(w=this.b.ghp(0),v=B.Y(w),w=new B.C5(J.X(w.a),w.b,v.j("C5<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdHc(d)}},
aY2(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kC(0,e)
for(v=B.Y(r),r=new B.pK(r,r.z6(),v.j("pK<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kC(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1b(f.$1(t))},
bsj(d,e){this.aY2(0,d,new A.e_q(e))},
p5(d){var w,v,u=B.dX(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsj(u[v],d)},
dFd(d,e){var w,v,u,t,s,r=B.dX(this.b.ghp(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b85(e.b_4(s.c).bMC(0,s),d,t.y.a)
t.z=s
t.Ma(0)}},
bEo(d,e,f){var w=this.aQE(f.rA(0,e),f)
this.cuy(w,d)
this.brd(w,d)},
cuy(d,e){var w,v,u
switch(e.a){case 2:for(w=d.biO(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aY2(0,w[u],new A.e_o())
break
case 3:for(w=d.biO(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aY2(0,w[u],new A.e_p())
break
case 1:case 0:return}},
brd(d,e){var w,v
for(w=d.gc2W(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsj(v.gt(v),e)}}
A.e_u.prototype={
biO(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pK(w,w.z6(),v.j("pK<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aBI(0,r,s))continue
q=u.h(0,t.kC(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc2W(){var w,v,u,t,s,r,q=this,p=x.m,o=B.kZ(p),n=B.kZ(p)
for(p=q.b,w=B.Y(p),p=new B.pK(p,p.z6(),w.j("pK<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aBI(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aWw(n,s,r,t,t-5))q.aWx(n,s,r,t,t+2)}return new B.N(o,new A.e_v(n),B.Y(o).j("N<cp.E>"))},
gdFX(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.kZ(x.m)
for(w=m.b,v=B.Y(w),w=new B.pK(w,w.z6(),v.j("pK<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aBI(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kC(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aWw(l,o,n,q,q-5))m.aWx(l,o,n,q,q+2)}}return l},
aWw(d,e,f,g,h){var w=C.e.f7(e/2),v=C.e.f7(f/2),u=g-1,t=new A.ug(u,w,v),s=this.a.h(0,this.e.kC(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aWw(d,w,v,u,h)
return!1},
aWx(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hL5[q]
o=u+p.a
p=t+p.b
n=new A.ug(w,o,p)
m=s.h(0,r.kC(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aWx(d,o,p,w,h)}}}
A.aYk.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYk&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YF(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bEF.prototype={
a8(){return"RetinaMode."+this.b}}
A.cQW.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYl.prototype={
N(){var w=null,v=x.m
return new A.bch(new A.e_n(B.kZ(v),B.mc(w,w,w,v,x.K),D.lwR),w,w)}}
A.bch.prototype={
ddb(){return},
gGB(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bIh(w.gGB())
w.ddb()},
e1(){var w,v,u,t,s,r,q=this,p=null
q.hf()
w=q.c
w.toString
w=A.a1H(w,D.yf)
v=w==null?p:w.a
if(v==null)v=B.W(B.aa(y.a))
w=q.c
w.toString
w=A.a1H(w,D.lHT)
u=w==null?p:w.b
if(u==null)u=B.W(B.aa("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIf(!0,t)
if(q.x!==B.kv(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kv(u)
w=u.w
t=B.Y(w).j("kr<1>")
q.y=q.a.id.E8(new B.pM(new A.izi(),new B.kr(w,t),t.j("pM<es.T,Hd>"))).l8(q.gcRu())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGB()
q.a.toString
r=w.bam(v.a,t,p)}else r=!0
if(r){w=q.gGB()
q.a.toString
q.f=A.kAC(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGB()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bIi(v.a,q.gGB(),B.I(x.S,x.i))
r=!0}if(r)q.bo7(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cm(d)
q.r=new A.bIh(q.gGB())
w=q.f
w===$&&B.c()
v=q.gGB()
q.a.toString
u=w.bam(w.a,v,null)
if(u){w=q.f
v=q.gGB()
q.a.toString
q.f=A.kAC(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGB()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bIi(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mv(u,!q.e.dfE(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.aju.ku(C.m,C.m)){w=q.a
w.toString
q.e.dFd(w,q.f)}}if(u){q.a.toString
q.e.p5(D.Co)
w=q.c
w.toString
w=A.a1H(w,D.yf)
w=w==null?null:w.a
w.toString
q.bo7(w)}else{q.a.toString
if(!D.H8.G(0,D.H8))q.e.dK_(D.H8)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p5(D.Co)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.cai()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1H(d,D.yf),n=o==null?p:o.a
if(n==null)n=B.W(B.aa(y.a))
o=n.e
if(q.aUz(C.e.a_(o)))return C.a4
w=q.ao7(o)
v=q.f
v===$&&B.c()
u=v.b_4(w)
v=q.r
v===$&&B.c()
t=v.bAi(n,w)
v=q.e
v.bCt(t,u,new A.izf(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bY8(t)
v=B.T(o).j("a1<1,JP>")
r=B.E(new B.a1(o,new A.izg(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.izh(w))
return new A.avT(new B.jd(C.dY,p,C.ew,C.v,r,p),p)},
bgS(d,e,f){var w,v,u,t=this,s=new B.c9($.cq,x.V),r=t.a.ch
r===$&&B.c()
w=f.bMC(0,d)
v=t.a
v.toString
u=r.b85(w,v,s)
t.a.toString
return A.lcQ(new B.dm(s,x.h),d,null,u,new A.iz9(t,e),t.gcRs(),D.H8,t)},
cRv(d){var w,v,u=this,t=u.ao7(d.ga2R(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_p(w,w.d,t,d.ga2R(0))
s=u.aUz(t)
if(!s)u.boa(v,!0)
u.a.toString
u.e.bEo(D.Co,3,v)},
bo7(d){var w,v=this,u=v.ao7(d.e),t=v.r
t===$&&B.c()
w=t.bAi(d,u)
if(!v.aUz(u))v.boa(w,!0)
v.a.toString
v.e.bEo(D.Co,Math.max(1,2),w)},
boa(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rA(0,1)
v=r.f
v===$&&B.c()
u=v.b_4(d.a)
t=r.e.bCt(w,u,new A.iza(r,u,!0))
v=w.b
C.b.a3(t,new A.izb(A.kfx(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Ma(0)},
ao7(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cRt(d,e,f){B.a6x().$1(J.cb(e))
this.a.toString},
cXu(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdfD())return
w.a.toString
D.H8.a2J(new A.izc(w),new A.izd(w))},
bre(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1H(s,D.yf)
w=s==null?null:s.a
if(w==null)w=B.W(B.aa(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_p(w,w.d,t.ao7(v),v)
v=t.e
t.a.toString
v.brd(v.aQE(u.rA(0,Math.max(1,2)),u),D.Co)
t.k(new A.ize())},
aUz(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bfk.prototype={
e_(){this.fg()
this.fc()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aB(0,w.gls())
w.dD$=null
w.ai()}}
A.bIg.prototype={
F(){},
dDl(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hbI[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.k9q?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.ng(d,$.kPY(),new A.e_J(t),null)},
bY7(d,e){return null}}
A.cvb.prototype={}
A.bPg.prototype={}
A.cKh.prototype={}
A.hBw.prototype={
L(d,e){this.a.push(e)
this.b=this.b+J.aJ(e)},
bC(d){var w,v,u,t,s,r,q,p=this
if(p.c!=null)return
w=p.b
p.c=new Uint8Array(w)
for(w=p.a,v=w.length,u=0,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=p.c
r.toString
q=J.x(s)
C.a7.fL(r,u,u+q.gE(s),s)
u+=q.gE(s)}p.a=null}}
A.VC.prototype={
HZ(d,e){var w=null,v=B.y6(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cLS(d,new B.F1(v,u.j("F1<1>")),e)
t.hK(new A.doy(v),new A.doz(v),x.H)
return B.aRR(new B.kS(v,u.j("kS<1>")),t,d.a,new A.doA(this,d),1)},
xm(d,e,f,g){return this.cLT(d,e,f,g)},
cLS(d,e,f){return this.xm(d,e,f,!1)},
cLT(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xm=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dou(c9)
c3=new A.dot(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.eF(q,0,null)}catch(d3){if(x.Y.b(B.an(d3))){c2.$0()
d0.a.bC(0)
throw d3}else throw d3}p=new A.dow(c1,r,d0)
o=null
a9=A.kZR()
n=a9
m=new A.dos(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.SM()
a6=!new B.A(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.SM()),$async$xm)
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
h=o==null?null:B.SM().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_e[B.e6(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jz[B.z(b0)-1]
b4=C.h.q(B.u(b0))
b5=B.dB(b0)<=9?" 0":" "
b6=C.h.q(B.dB(b0))
b7=B.ew(b0)<=9?":0":":"
b8=C.h.q(B.ew(b0))
b9=B.x1(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x1(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.SM().c
e=null
if(f!=null){e=f
J.bn(i,"if-none-match",e)}i=i}w=14
return B.e(p.$1$additionalHeaders(i),$async$xm)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eP()
t=18
c8=a0
w=21
return B.e(c3.$1(B.SM()),$async$xm)
case 21:c8.sm_(d5)
t=4
w=20
break
case 18:t=17
c5=s.pop()
l=!0
w=22
return B.e(p.$0(),$async$xm)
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
i=a0.c3()
u=i
w=1
break}case 16:w=j.b===200?23:24
break
case 23:m.$2$bytes$headers(k,j.e)
w=25
return B.e(c3.$1(k),$async$xm)
case 25:i=d5
u=i
w=1
break
case 24:i=J.aJ(k)
if(i===0){i=B.kxj(j.b,c1.a)
throw B.J(i)}c2.$0()
t=27
w=30
return B.e(c3.$1(k),$async$xm)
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
B.Ul(new B.aeG("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Rm?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kn2()),$async$xm)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.TW?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kn2()),$async$xm)
case 40:u=d5
w=1
break
case 39:if(d2||r.b==null)throw c7
u=r.xm(c9,d0,d1,!0)
w=1
break
w=36
break
case 37:c2.$0()
if(d2||r.b==null)throw c7
u=r.xm(c9,d0,d1,!0)
w=1
break
case 36:case 32:w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$xm,v)},
I9(d){return new B.ip(this,x.ap)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.VC&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.doB.prototype={
b85(d,e,f){var w=this,v=w.dDl(e.c,d,e),u=w.bY7(d,e)
return new A.VC(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bC(0)
u.c7b()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e_K.prototype={}
A.bq4.prototype={
gLl(){return D.bPK}}
A.asn.prototype={
rA(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asn(w.bEt(0,new B.mT(v.a-e,v.b-e,u)).bEt(0,new B.mT(t.a+e,t.b+e,u)),this.a)},
dwY(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bq4(this.a)
w=x.D
v=v.b
return new A.asn(A.d8R(new B.mT(Math.max(t,d),u.b,w),new B.mT(Math.min(v.a,e),v.b,w)),this.a)},
dwZ(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bq4(this.a)
w=x.D
v=v.b
return new A.asn(A.d8R(new B.mT(u.a,Math.max(t,d),w),new B.mT(v.a,Math.min(v.b,e),w)),this.a)},
aBI(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cKj(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aBI(0,e,!1)},
gLl(){return new B.iK(this.dkf(),x.bz)},
dkf(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLl(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.ug(r,n,q),1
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
A.bIh.prototype={
b_p(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aJF(g==null?d.e:g,f)
u=d.yr(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.ktG(B.uZ(w.ba(0,v.La(0,C.ab)),w.aO(0,v.La(0,C.ab))),this.a,f)},
bAi(d,e){return this.b_p(d,null,e,null)}}
A.aj4.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.aj4&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bIi.prototype={
bZn(d,e){return this.d.b8(0,e,new A.e_L(this,d,e))}}
A.Hd.prototype={
ga2R(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.Vo.prototype={
clv(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiC(),m=o.e,l=o.MW(new B.ad(n.a,n.d),m)
n=o.gaiC()
w=o.MW(new B.ad(n.c,n.b),m)
v=o.aJE(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kei(t,q,r,u)}p=o.MW(o.gaiC().gea(),m)
n=o.gaiC()
return A.l5O(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.l6i(w.f,w.r):v},
gaGn(){var w=this,v=w.z
return v==null?w.z=w.yr(w.d,w.e).ba(0,w.gab(0).pq(C.ab)):v},
dKP(d){var w=this
if(d.G(0,w.r))return w
return A.dgY(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dKR(d){var w=this
if(d===w.f)return w
return A.dgY(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dKQ(d){var w=this
if(D.OC===w.a)return w
return A.dgY(w.d,D.OC,null,null,w.r,w.f,w.w,w.e)},
bMA(d,e){var w=this,v=w.ce5(d)
return A.dgY(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
ce5(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.tY(d.a,w)},
yr(d,e){var w=e==null?this.e:e
return this.a.Se(d,w)},
aiK(d){return this.yr(d,null)},
MW(d,e){var w=e==null?this.e:e
return this.a.bIz(d,w)},
ajx(d){return this.MW(d,null)},
aJE(d){var w=this,v=d==null,u=w.yr(D.aKU,v?w.e:d)
return 2*Math.abs(w.yr(D.aeu,v?w.e:d).a-u.a)},
b8T(){return this.aJE(null)},
aJF(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiC(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aJF(t,t)
w=u.gab(0).jg(0,v*2)}t=u.yr(u.d,t)
t=u.x=B.ayT(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bKR(d,e,f){var w=f?-1:1,v=B.lP(),u=d.a,t=d.b
v.jJ(u,t,0,1)
v.Ay(this.f*0.017453292519943295*w)
v.jJ(-u,-t,0,1)
return B.h7(v,e)},
bKQ(d,e){return this.bKR(d,e,!0)},
bAK(d){return C.e.ah(d,-1/0,1/0)},
bIy(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.yr(w.d,u).aO(0,A.aww(d.ba(0,w.r.pq(C.ab)),w.f*0.017453292519943295)),s=w.aJE(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MW(new B.ad(r,t.b),v)},
ai9(d){return this.bIy(d,null)},
bF4(d,e){var w=this,v=A.aww(d.ba(0,w.r.pq(C.ab)),w.f*0.017453292519943295).bf(0,1-1/w.aJF(e,w.e))
return w.ajx(w.aiK(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.Vo&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cw1.prototype={}
A.e9f.prototype={}
A.cw2.prototype={}
A.cUd.prototype={
dtD(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.cyy(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cUf(r,d),w),new A.cUg(d),v),v.j("ak.E"))
u=A.kfU(q)
t=o.ba(0,p).jg(0,2)
return d.bMA(d.MW(A.aww(u.gea().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
cyy(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.ba(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Se(r,u))}w=x._
l=B.E(new B.a1(l,new A.cUe(d),w),w.j("ak.E"))
q=A.kfU(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aR2.prototype={
gfZ(d){var w=this.a.b
return w},
gdW(){var w=this.a.a
return w==null?B.W(B.hd("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b45(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdW().yr(d,e)
v=q.gdW().MW(q.gdW().bKQ(w,w.ba(0,h)),e)}else v=d
u=q.gdW().bMA(v,q.gdW().bAK(e))
q.gfZ(0)
t=u.d.G(0,q.gdW().d)&&u.e===q.gdW().e
if(t)return!1
s=q.gdW()
t=q.a
q.cz(0,new A.a5d(u,t.b,t.c))
r=A.l6j(q.gdW(),f,g,s,i)
if(r!=null)q.ph(r)
q.gfZ(0)
return!0},
Mk(d,e,f,g){return this.b45(d,e,f,null,C.ab,g)},
dAA(d,e,f,g,h){return this.b45(d,e,f,null,g,h)},
bKS(d,e,f,g){var w,v,u=this
if(d===u.gdW().f)return!1
u.gfZ(0)
w=u.gdW().dKR(d)
u.gdW()
v=u.a
u.cz(0,new A.a5d(w,v.b,v.c))
u.ph(new A.bwr(f,g,u.gdW()))
return!0},
b62(d,e,f){return this.bKS(d,e,null,f)},
dAv(d,e,f,g,h,i){return new B.c3k(this.b45(d,e,!0,null,h,i),this.bKS(f,!0,null,i))},
c1_(d){var w,v=this
if(!d.G(0,D.bwr)&&!d.G(0,v.gdW().r)){w=v.a
v.cz(0,new A.a5d(v.gdW().dKP(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dKQ(e)
if(o==null)o=A.kwL(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bgB(u)
if((w&2)===0)q.Jx(D.a05)
if((w&16)!==0)q.Jw(D.a05)
t=q.bkw(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.ph(new A.aR8(D.a05,p.gdW()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.ph(new A.aR7(D.a05,p.gdW()))}p=$.iI.kU$
p===$&&B.c()
w=q.gb0M()
p.aj4(w)
p=$.iI.kU$
p===$&&B.c()
p.aAu(w)
if(!D.r7.G(0,D.r7)){q.bhM()
q.bmV()}}r.cz(0,new A.a5d(o,e,r.a.c))},
ph(d){var w,v=d.a
if(v===D.ajv&&d instanceof A.aR6){w=this.x
w===$&&B.c()
if(w.y){w.Jw(v)
w.Jx(v)}}this.gfZ(0)
this.w.L(0,d)},
cAL(){},
F(){this.w.bC(0)
var w=this.a.c
if(w!=null)w.F()
this.ka()}}
A.a5d.prototype={}
A.ae0.prototype={
i0(d){return this.w!==d.w},
a2v(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.alB)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cUy.prototype={}
A.alB.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cFK.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cFI.prototype={}
A.buW.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.buW)if(this.a===e.a)w=D.r7.G(0,D.r7)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lyW(),C.bL,C.d3,5,D.r7,C.d,C.d,C.d,C.d,C.d)}}
A.bvw.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8r,C.yT,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bvw
else w=!0
return w}}
A.avI.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.avI)if(D.SY.G(0,D.SY))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cV([D.OC,D.SY,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRs,null,!1,this.dx,C.ka])}}
A.aOq.prototype={
N(){return new A.bV7(null,null,null)}}
A.bV7.prototype={
ap(){this.c9m()
this.d3G()
$.bv.T$.push(new A.fB0(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cm(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.c9n()},
D(d){var w,v=this,u=null
v.NP(d)
v.a.toString
w=B.a([B.W0(0,B.PC(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Ci(B.lN(new A.fB_(v,B.I9(new B.jd(C.dY,u,C.ew,C.v,w,u),C.v,u))),u)},
dbp(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdW()
if(u.c1_(new B.b1(d.b,d.d))){v=this.e.gdW()
$.bv.T$.push(new A.fAY(this,w,v,d))}},
gFm(){this.a.toString
return!1},
d3G(){var w=null,v=this.a.d,u=A.kwL(v),t=B.ff(w,w,w,1,w,this)
v=new A.aR2(new B.mV(w,w,x.f2),new A.a5d(u,v,t),$.a2())
t.fO()
t.hO$.L(0,v.gcAK())
this.e=v}}
A.bes.prototype={
ap(){this.az()
this.a.toString},
nd(){var w=this.oo$
if(w!=null){w.bo()
w.ka()
this.oo$=null}this.x8()}}
A.bet.prototype={
e_(){this.fg()
this.fc()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aB(0,w.gls())
w.dD$=null
w.ai()}}
A.buU.prototype={
bEt(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.buU(new B.mT(Math.min(w,v.a),Math.min(u,v.b),t),new B.mT(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dpU.prototype={
b8p(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dpV(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tM.MU(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cnQ.prototype={
bB(){var w=this.c5m(),v=this.r.bB()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cnP.prototype={
bB(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cVp.prototype={
bB(){var w=D.bPg.bB()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bw7.prototype={
bB(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bEG.prototype={
lc(d,e){return this.c_s(0,e)},
c_s(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$lc=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aXw(b3.a0u(),B.a([],x.b5),B.aH(x.er),new A.bsH(new B.dm(new B.c9($.cq,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQe()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQe()
if(j==null)j=x.x.a(j)
j.nn(new A.dM4(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.lay(f)
throw B.J(a2)}a2=J.kYs(b0)
l=null
if(m){l=b3.gQe()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQe()
a4=A.kYw(g,f,j==null?d.a(j):j)}else a4=A.lc2(g,f)
a3=b3.gaBL()
a4.anI()
a4.c=a3
a4.anI()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.anI()
a4.f=a3
a4.anI()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("F1<1>")
a6=new B.F1(a3,a5)
a7=new B.F1(a3,a5)
a2.a.adI(a6.gqi(a6),new B.F1(a3,a5).gBT(),a7.geQ(a7),!0)
w=9
return B.e(e.lc(0,a4),$async$lc)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.an(b1)
w=a2 instanceof B.Rm?10:12
break
case 10:throw b1
w=11
break
case 12:o=a2
n=B.ci(b1)
w=!J.G(q,3)?13:15
break
case 13:a2=o
a3=n
A.a67(a2,a3)
if(a1.b(A.a67(a2,a3)))a2=A.a67(a2,a3)
else{A.a67(a2,a3)
A.a67(a2,a3)
A.a67(a2,a3)
a5=new B.c9($.cq,a0)
A.a67(a2,a3)
a5.a=8
a5.c=A.a67(a2,a3)
a2=a5}w=16
return B.e(a2,$async$lc)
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
case 17:w=!J.G(q,3)?19:21
break
case 19:a2=p
A.a66(a2)
if(a1.b(A.a66(a2)))a2=A.a66(a2)
else{A.a66(a2)
A.a66(a2)
A.a66(a2)
a3=new B.c9($.cq,a0)
A.a66(a2)
a3.a=8
a3.c=A.a66(a2)
a2=a3}w=22
return B.e(a2,$async$lc)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.hs(new A.dM5(),null,null,null).b4(0).hg(new A.dM6())
case 18:w=23
return B.e(B.A8(A.kEv(q),null,i),$async$lc)
case 23:a2=new B.c9($.cq,k)
a2.a=8
w=24
return B.e(a2,$async$lc)
case 24:++q
w=3
break
case 4:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$lc,v)},
bC(d){return this.a.bC(0)}}
A.bH4.prototype={
a0u(){this.aKH()
var w=this.x
return new B.Po(new B.kS(w,B.Y(w).j("kS<1>")))}}
A.bj1.prototype={
gQe(){return this.CW}}
A.bMR.prototype={}
A.tY.prototype={
bB(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z2(w,null).m(this.a)+", longitude:"+B.z2(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.tY&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(ug)","bF(kea)","bF(Q9)","~(aAI)","C(aja)","Q(w2)","~(zN)","w2(ug)","~(WQ)","akp(C)","~(GW)","~(xT)","~(ahJ)","~(ahK)","~(a31)","~(au,en)","~(JJ)","xO(kK,qW)","~([@])","~(@)","~(El)","Q(qW)","akq()","~(GU)","~(wO,Q)","~(au,en?)","~({evictImageFromCache:Q})","~(au?)","qH(Q9)","C(kea)","C(Q9)","~(VY)","~(MX)","dq(r)","~(Hd)","~(w2,au,en?)","Hd(qX)","~(GV)","JP(aj4)","r(JP,JP)","~(ug)","r(w2,w2)","~(Hd,my<Hd>)","ad(tY)","ae1(B,bY)","ae0(B,avI,Vo)","amf<0^>(eU<0^>,eU<0^>)<de>","aEz(eU<ad>,eU<ad>)","C(C,Vo)","Q(ZO)","Q(au,en)","ug(w2)"])
A.joS.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jRZ.prototype={
$1(d){return d.a},
$S:z+6}
A.jS_.prototype={
$1(d){return d.a},
$S:z+6}
A.jS0.prototype={
$1(d){return d.b},
$S:z+6}
A.jS1.prototype={
$1(d){return d.b},
$S:z+6}
A.iRP.prototype={
$1(d){return J.G(J.o(d,"id"),this.a)},
$S:2}
A.iRQ.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iRS.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iRT.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iRO.prototype={
$1(d){var w=null
return B.bd(B.a([B.am(!1,C.a_,w,w,!0,w,w,new A.iRM(d),w,w),B.aY(C.fN,w,new A.iRN(d),w)],x.p),w,w,w,D.lq1)},
$S:6}
A.iRM.prototype={
$0(){B.a3(this.a,!1).U(!1)
return null},
$S:0}
A.iRN.prototype={
$0(){B.a3(this.a,!1).U(!0)
return null},
$S:0}
A.iRR.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iRZ.prototype={
$1(d){var w=this.a
return w.k(new A.iRY(w,d))},
$S:5}
A.iRY.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iS_.prototype={
$1(d){return this.a.k(new A.iRX())},
$S:3}
A.iRX.prototype={
$0(){},
$S:0}
A.iS0.prototype={
$1(d){var w=this.a
return w.k(new A.iRW(w,d))},
$S:5515}
A.iRW.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iS1.prototype={
$0(){var w=this.a
return w.k(new A.iRV(w,this.b))},
$S:0}
A.iRV.prototype={
$0(){return C.b.ck(this.a.ay,this.b)},
$S:0}
A.iS2.prototype={
$0(){var w=this.a
return w.k(new A.iRU(w))},
$S:0}
A.iRU.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.M,v),t=new B.Z(C.M,v)
v=new B.Z(C.M,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bat(u,t,v))},
$S:0}
A.i_I.prototype={
$0(){var w=this.a
return w.k(new A.i_H(w))},
$S:0}
A.i_H.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i_L.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5516}
A.iS4.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iS5.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iSb.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iSc.prototype={
$1(d){var w=this.a
return w.k(new A.iSa(w,d))},
$S:867}
A.iSa.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iSd.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.bz(v).a)}t.as=u
if(t.c!=null)t.k(new A.iS9())},
$S:135}
A.iS9.prototype={
$0(){},
$S:0}
A.iSe.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iS6.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iS7.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iS8.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iS3.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iSh.prototype={
$1(d){var w=this.a
return w.k(new A.iSg(w,d))},
$S:5}
A.iSg.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iSi.prototype={
$0(){var w=this.a
return w.k(new A.iSf(w))},
$S:0}
A.iSf.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cWg.prototype={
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
$S(){return this.a.$ti.j("bF(1)")}}
A.cWh.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pr(d,e)},
$S:70}
A.dXa.prototype={
$0(){return this.a.d6O(this.b)},
$S:0}
A.dX9.prototype={
$1(d){return d.ga0V()},
$S(){return this.a.$ti.j("Q(Cw<1>)")}}
A.dCM.prototype={
$1(d){var w,v,u=this,t=u.a.a1F(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c3()>v/2)s-=v
else if(s-w.c3()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:893}
A.dhq.prototype={
$0(){},
$S:0}
A.dh0.prototype={
$0(){return B.WR(this.a,-1,null)},
$S:577}
A.dh1.prototype={
$1(d){var w=this.a,v=w.d,u=v.gail()
d.T=u
d.aL=w.gcE9()
d.aP=v.gEU()
d.bj=v.gb4C()
d.bn=u},
$S:575}
A.dh2.prototype={
$0(){return B.adR(this.a,null,null)},
$S:558}
A.dh3.prototype={
$1(d){d.p2=this.a.d.gCu()},
$S:553}
A.dh4.prototype={
$0(){return B.eai(this.a,null)},
$S:542}
A.dh5.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dh_()},
$S:540}
A.dh_.prototype={
$1(d){},
$S:74}
A.dh6.prototype={
$0(){return B.aPl(this.a,null)},
$S:549}
A.dh7.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dgZ()},
$S:541}
A.dgZ.prototype={
$1(d){},
$S:74}
A.dh8.prototype={
$0(){return B.kzA(this.a,null)},
$S:1014}
A.dh9.prototype={
$1(d){var w=this.a
d.ax=w.gcFa()
d.ay=w.gcFc()
d.ch=w.gcF8()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1013}
A.dhp.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdW()
w=d.gAN()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdW().bF4(d.gj9(),v)
t.Jx(D.a06)
t.Jw(D.a06)
t.a.d.Mk(u,v,!0,D.a06)},
$S:538}
A.dhm.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.ho(0)
return}w=new A.dho(d,this.a,f)
d.fO()
d.hO$.L(0,w)
f.sR(0,!0)
e.bT(new A.dhn(d,w,f),x.P)},
$S:5517}
A.dho.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.ho(0)
w.aB(0,this)
this.c.sR(0,!1)}},
$S:0}
A.dhn.prototype={
$1(d){this.a.aB(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dhj.prototype={
$0(){var w,v=this.a.gP2(),u=this.b.a
A:{C.an3.G(0,u)
C.amX.G(0,u)
C.an2.G(0,u)
C.amY.G(0,u)
w=C.FB.G(0,u)
if(w){w=C.FB
break A}w=C.Fz.G(0,u)
if(w){w=C.Fz
break A}w=C.FA.G(0,u)
if(w){w=C.FA
break A}w=C.Fy.G(0,u)
if(w){w=C.Fy
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:899}
A.dhk.prototype={
$0(){var w=this.a.gaSV().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:899}
A.dhl.prototype={
$0(){var w=this.a.gaSU().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:899}
A.dhf.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kgg(new B.bH(d,w),1,w.j("F.E")).I(0,A.kCK(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dhh(f,g),g.j("eU<0>"))
w=new A.dhg(e,v)
v.b0(0,w)
return new A.dhi(v,w)},
$S:5519}
A.dhh.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kCK(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qH,dG<0>,eU<0>,qH,dG<0>))")}}
A.dhg.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dhi.prototype={
$0(){return this.a.aB(0,this.b)},
$S:0}
A.dhc.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzL(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjU()).bf(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bf(0,5)
m=l.a.d
k=m.gdW()
v=m.gdW()
u=m.gdW()
t=v.d
s=v.e
r=v.yr(t,s).ba(0,v.r.pq(C.ab))
q=v.a
p=q.Se(u.d,s)
o=q.Se(t,s)
v=(v.f!==0?v.bKR(o,p,!1):p).ba(0,r).aO(0,w)
n=k.r.pq(C.ab).ba(0,v)
v=k.a
u=k.e
o=v.Se(k.d,u)
p=o.ba(0,n)
m.Mk(v.bIz(k.f!==0?k.bKQ(o,p):p,u),l.a.d.gdW().e,!0,D.a07)},
$S:282}
A.dhd.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mk(w.gdW().d,w.gdW().e+v,!0,D.a07)},
$S:1056}
A.dhe.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b62(w.gdW().f+v,!0,D.a07)},
$S:1056}
A.dhb.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.ff(t,C.lc,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.ff(t,C.a8r,C.yT,1,t,s)
w.fO()
q=w.jd$
q.b=!0
q.a.push(new A.dha(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kR<dx.T>")
return new B.c57([new B.dw(w,new B.kR(new B.nL(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qH,dG<0>,eU<0>,qH,dG<0>)(0)")}}
A.dha.prototype={
$1(d){if(d.gvz())this.a.dZ(0)
if(d===C.dJ)this.a.a1X(0)},
$S:69}
A.iw3.prototype={
$1(d){return d instanceof B.Ns},
$S:64}
A.hnO.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.J(B.ij("All markers must have finite `point`s"))
return this.b.b5f(w)},
$S:893}
A.hnP.prototype={
$0(){return new B.iK(this.bOO(),x.Q)},
bOO(){var w=this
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
a1=D.tM.MU(0,a0.a,a0.b,o)
a2=new A.hnQ(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5521}
A.hnQ.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q1(B.uZ(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).ba(0,t.w)
r=t.x
t.a.a.toString
return B.n8(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5522}
A.hHY.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8p(o.b.b,d).a
v=o.c.b
if(!n.bzl(w,v))return D.a4V
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kJP(s,t,q.a,q.b,p.a,p.b)<=m)return D.a4T}return D.a4U},
$S:z+11}
A.hI_.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b1Z$
if(w==null)w=C.cO
$.bU()
r.c.od(w,B.cj())}w=r.c
v=p.b
u=p.w
u.toString
w.kH(v,u)
u=$.bU().r
v=x.v
p.b=new B.fn(u,C.bZ,q,q,B.a([],v))
p.w=null
if(p.e){t=p.c
s=p.r
s.toString
w.kH(t,s)
p.c=new B.fn(u,C.bZ,q,q,B.a([],v))
p.r=null
w.a.restore()}}r.c.kH(p.a,p.d)
p.a=new B.fn($.bU().r,C.bZ,q,q,B.a([],x.v))
p.d=B.cj()},
$S:0}
A.hHZ.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8p(n.c.b,d).a
v=B.eP()
l=n.d
v.sm_(l.b)
if(!m.bzl(w,v.c3()))return D.a4V
u=l.gbKo()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c3()
r=D.Hb.G(0,D.Hb)
$.bU()
q=B.cj()
q.c=v.c3()
q.d=C.vd
q.e=C.Ge
q.b=C.da
q.a=C.ji
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dVB(w,!1,l,m,D.bk6,s)
o.cbT(m,!1,w,D.bk6,l,s)
o.dex(p)}return D.a4U},
$S:z+11}
A.hHV.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hHW.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hHU.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hHX.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cRO.prototype={
$0(){if(++this.a.a>30)throw B.J(B.Bn("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dCL.prototype={
$1(d){return B.W(B.jo("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5523}
A.dVC.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjd(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jR(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.izj.prototype={
$0(){},
$S:0}
A.izk.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjG(u)
return B.kfR(C.aa,w,w,w,w,C.oG,C.au1,w,u,!1,!1,!1,v.a.c.b,C.q6,1,w)},
$S:5524}
A.edK.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bXC(t)
r.toString
u=u.b
w=C.e.f7(s.Se(new A.tY(0,-180),t).a/u)
v=C.e.f3(s.Se(new A.tY(0,180),t).a/u)
return new A.akq(A.ktG(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e_A.prototype={
$1(d){return null},
$S:z+3}
A.e_z.prototype={
$1(d){return B.ff(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e_D.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e_C.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e_I.prototype={
$1(d){this.b.dKM(new A.e_E(this.a))},
$S:z+3}
A.e_E.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.ff(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e_H.prototype={
$1(d){var w=this.a
this.b.a2J(new A.e_F(w),new A.e_G(w))},
$S:z+4}
A.e_G.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e_F.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e_y.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e_x.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A1(0,0).bT(new A.e_w(w),x.P)},
$S:z+4}
A.e_w.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e_B.prototype={
$1(d){B.a6x().$1(J.cb(d))
return!1},
$S:823}
A.e_r.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e_s.prototype={
$1(d){return d.e},
$S:z+53}
A.e_t.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e_q.prototype={
$1(d){return d.Q&&this.a!==D.Co},
$S:z+7}
A.e_o.prototype={
$1(d){return!0},
$S:z+7}
A.e_p.prototype={
$1(d){return!0},
$S:z+7}
A.e_v.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.izi.prototype={
$1(d){return new A.Hd(d)},
$S:z+38}
A.izf.prototype={
$1(d){return this.a.bgS(d,!1,this.b)},
$S:z+9}
A.izg.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.bZn(w.e,u.c)
w=w.gaGn()
t.a.toString
return new A.JP(v,null,s,w,u,new A.aYk(v,u))},
$S:z+40}
A.izh.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iz9.prototype={
$1(d){if(this.b)this.a.cXu(d)},
$S:z+42}
A.iza.prototype={
$1(d){return this.a.bgS(d,this.c,this.b)},
$S:z+9}
A.izb.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kfx(d.e).ba(0,w).gzL(),A.kfx(e.e).ba(0,w).gzL())},
$S:z+43}
A.izd.prototype={
$1(d){this.a.bre()},
$S:z+3}
A.izc.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.h0(new B.dq(15e4),w.gcXv())},
$S:z+4}
A.ize.prototype={
$0(){},
$S:0}
A.e_J.prototype={
$1(d){var w,v=d.ou(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.J(B.cM("Missing value for placeholder: {"+B.d(d.ou(1))+"}",null))},
$S:81}
A.jhW.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.an(s)
v=B.ci(s)
r.d.pr(w,v)
J.kbA(r.e.c3())
return}},
$S:862}
A.jhX.prototype={
$0(){var w=this.a
w.bC(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.doy.prototype={
$1(d){this.a.bC(0)
return null},
$S:910}
A.doz.prototype={
$1(d){this.a.bC(0)
return null},
$S:113}
A.doA.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A_("URL",v.a,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,u),B.A_("Fallback URL",v.b,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,u),B.A_("Current provider",this.b,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,x.fK)],x.bw)},
$S:161}
A.dou.prototype={
$0(){return B.qA(new A.dov(this.a))},
$S:0}
A.dov.prototype={
$0(){var w=$.uU.ED$
w===$&&B.c()
return w.aDe(this.a)},
$S:0}
A.dot.prototype={
$1(d){return B.auE(d).bT(this.a,x.E)},
$S:5525}
A.dow.prototype={
bNe(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kbN("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.lc(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lt7(s,new A.dox(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c2B(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNe(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5526}
A.dox.prototype={
$2(d,e){this.a.a.L(0,new A.IE(d,e))
return null},
$S:5527}
A.dos.prototype={
$2$bytes$headers(d,e){return},
$S:5528}
A.cKj.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5529}
A.e_L.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:129}
A.e_M.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRb||w instanceof A.aRa||w instanceof A.aR5))e.a.pe(0,d)},
$S:z+44}
A.cUf.prototype={
$1(d){return this.b.yr(d,this.a.a)},
$S:z+45}
A.cUg.prototype={
$1(d){return A.aww(d,-(this.a.f*0.017453292519943295))},
$S:329}
A.cUe.prototype={
$1(d){return A.aww(d,-(this.a.f*0.017453292519943295))},
$S:329}
A.fB0.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fB_.prototype={
$2(d,e){var w,v=this.a
v.dbp(e)
w=v.e
w===$&&B.c()
return new A.ae1(new A.fAZ(v,this.b),w,null)},
$S:z+46}
A.fAZ.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.ae0(new A.cUy(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fAY.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.ph(new A.bwq(D.i_V,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cf(v,C.eU,x.w).w.a.G(0,C.bB))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dtD(w.gdW())
w.dAA(t.d,t.e,!1,C.ab,D.ajv)}}},
$S:17}
A.dpV.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OF.b8S(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eP(),h=B.eP()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tM.MU(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C0(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c3()},
$S:129}
A.dM4.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dM5.prototype={
$1(d){},
$S:862}
A.dM6.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b5N.prototype
w.c7O=w.F
w=A.bqC.prototype
w.c4E=w.bQ
w=A.a2B.prototype
w.c5P=w.D
w=A.bfk.prototype
w.cai=w.F
w=A.bIg.prototype
w.c7b=w.F
w=A.bes.prototype
w.c9m=w.ap
w=A.bet.prototype
w.c9n=w.F
w=A.bw7.prototype
w.c5m=w.bB})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bdM.prototype,"gddv","Zk",1)
v(o,"gddu","aev",1)
w(o,"gcW1","abz",1)
v(o=A.bdN.prototype,"gddw","aex",1)
u(o,"gcQH","cQI",22)
w(o,"gcwd","a7C",1)
w(o=A.aXw.prototype,"gd6V","d6W",0)
w(o,"gd6X","d6Y",0)
w(o,"gd6Z","d7_",0)
u(o,"gd6P","d6Q",29)
t(o,"gd6T","d6U",17)
w(o,"gd6R","d6S",0)
s(A,"lAw",2,null,["$1$2","$2"],["kCT",function(d,e){return A.kCT(d,e,x.C)}],48,0)
r(A,"lAx","lgF",49)
u(A.alO.prototype,"gboi","cMH",8)
w(o=A.aRc.prototype,"gbIO","dBG",0)
u(o,"gb0M","dot",23)
u(o,"gcQx","cQy",25)
u(o,"gcQF","cQG",12)
u(o,"gcQv","cQw",33)
u(o,"gcQz","cQA",34)
u(o,"gcQB","cQC",39)
u(o,"gcQD","cQE",13)
u(o,"gcFa","cFb",14)
u(o,"gcFc","cFd",15)
u(o,"gcF8","cF9",16)
u(o,"gcMF","cMG",5)
u(o,"gcFm","cFn",5)
u(o,"gcCW","cCX",5)
u(o,"gcBG","cBH",5)
u(o,"gcrr","crs",8)
w(o,"gcBI","cBJ",0)
u(o,"gcE9","cEa",18)
w(o,"gcC4","cC5",0)
w(o,"gd_t","ax_",0)
u(o,"gcwP","cwQ",8)
t(o,"gcQg","cQh",19)
q(o=A.bbZ.prototype,"gd6v",0,0,function(){return[null]},["$1","$0"],["buP","buO"],20,0,0)
u(o,"gcWF","cWG",21)
u(o,"gcRi","cRj",10)
w(o=A.bC7.prototype,"gEU","dC_",0)
w(o,"gb4C","b4D",0)
w(o,"gCu","dBF",0)
u(o,"gail","Sw",10)
w(A.bci.prototype,"gbpE","cRr",0)
u(o=A.akq.prototype,"gddD","ddE",2)
u(o,"gddF","ddG",2)
u(o,"gddH","ddI",2)
t(o=A.w2.prototype,"gcQc","cQd",26)
t(o,"gcQb","bpu",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1b","F"],28,0,0)
u(o=A.bch.prototype,"gcRu","cRv",36)
q(o,"gcRs",0,3,null,["$3"],["cRt"],37,0,0)
w(o,"gcXv","bre",0)
w(o=A.aR2.prototype,"gcAK","cAL",0)
w(o,"gix","F",0)
r(A,"lyW","kvY",50)
p(A,"m8e","a66",51)
r(A,"m8f","a67",52)
p(A,"m8d","kEv",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.au,[A.aja,A.bat,A.bsH,A.aMP,A.aBZ,A.aXw,A.bWT,A.cEO,A.dCK,A.iEU,A.aQx,A.qX,A.alO,A.bC7,A.aAI,A.bwv,A.b7f,A.beZ,A.bqC,A.aPd,A.btu,A.a2B,A.hGt,A.eaF,A.bHd,A.e_k,A.e_l,A.bIf,A.e_m,A.e_n,A.e_u,A.bIg,A.bPg,A.cKh,A.e_K,A.bIh,A.aj4,A.bIi,A.Hd,A.Vo,A.cw1,A.cw2,A.a5d,A.cUy,A.cFI,A.buW,A.bvw,A.avI,A.buU,A.dpU,A.bw7,A.cnP,A.cVp,A.tY])
u(B.mM,[A.joS,A.jRZ,A.jS_,A.jS0,A.jS1,A.iRP,A.iRO,A.iRZ,A.iS_,A.iS0,A.i_L,A.iSc,A.iSd,A.iS3,A.iSh,A.cWg,A.dX9,A.dCM,A.dh1,A.dh3,A.dh5,A.dh_,A.dh7,A.dgZ,A.dh9,A.dhp,A.dhm,A.dhn,A.dhf,A.dhc,A.dhd,A.dhe,A.dhb,A.dha,A.iw3,A.hnO,A.hnQ,A.hHY,A.hHZ,A.dCL,A.e_A,A.e_z,A.e_D,A.e_C,A.e_I,A.e_E,A.e_H,A.e_G,A.e_F,A.e_y,A.e_x,A.e_w,A.e_B,A.e_r,A.e_s,A.e_t,A.e_q,A.e_o,A.e_p,A.e_v,A.izi,A.izf,A.izg,A.iz9,A.iza,A.izd,A.izc,A.e_J,A.jhW,A.doy,A.doz,A.dot,A.dow,A.dos,A.cKj,A.cUf,A.cUg,A.cUe,A.fB0,A.fAZ,A.fAY,A.dM5,A.dM6])
u(B.tO,[A.a4t,A.a4u])
u(B.uA,[A.bdM,A.bdN])
u(B.oY,[A.iRQ,A.iRS,A.iRT,A.iRM,A.iRN,A.iRR,A.iRY,A.iRX,A.iRW,A.iS1,A.iRV,A.iS2,A.iRU,A.i_I,A.i_H,A.iS4,A.iS5,A.iSb,A.iSa,A.iS9,A.iSe,A.iS6,A.iS7,A.iS8,A.iSg,A.iSi,A.iSf,A.dXa,A.dhq,A.dh0,A.dh2,A.dh4,A.dh6,A.dh8,A.dho,A.dhj,A.dhk,A.dhl,A.dhg,A.dhi,A.hnP,A.hI_,A.hHV,A.hHW,A.hHU,A.hHX,A.cRO,A.dVC,A.izj,A.edK,A.ize,A.jhX,A.doA,A.dou,A.dov,A.e_L,A.dpV,A.dM4])
u(B.U,[A.azh,A.ae1,A.aTM,A.aRf,A.bCn,A.JP,A.aYl,A.aOq])
u(B.ac,[A.c6D,A.b5N,A.bbZ,A.bYV,A.beU,A.bci,A.bfk,A.bes])
u(B.a_t,[A.c6I,A.beV])
u(B.qM,[A.cWh,A.dhh,A.izk,A.izh,A.izb,A.dox,A.e_M,A.fB_])
t(A.IE,A.bWT)
t(A.cEP,A.cEO)
t(A.cQn,A.cEP)
t(A.dW5,A.dCK)
t(A.aQy,B.dG)
u(B.aly,[A.u1,A.akp,A.dsI,A.bEF,A.cQW,A.alB,A.cFK])
u(A.qX,[A.bwt,A.aRb,A.aRa,A.aR5,A.avH,A.aR7,A.bwo,A.bwp,A.aR4,A.bwm,A.aR3,A.aR9,A.aR8])
u(A.bwt,[A.aR6,A.bwn,A.bwl,A.bws,A.bwr,A.bwq])
u(B.a8Q,[A.beQ,A.ceq,A.beA])
t(A.amf,A.beQ)
t(A.aEz,A.ceq)
t(A.b4D,A.beA)
t(A.aRc,A.b5N)
u(B.aw,[A.bG1,A.avT])
t(A.beW,A.beV)
t(A.b7e,A.beW)
t(A.agl,A.b7f)
t(A.agm,A.bCn)
t(A.b7d,A.beU)
t(A.EY,A.beZ)
t(A.dVB,A.hGt)
t(A.edJ,A.e_k)
t(A.akq,A.e_l)
t(A.ug,B.mT)
t(A.Q9,A.e_m)
t(A.w2,B.rl)
t(A.aYk,B.C3)
t(A.bch,A.bfk)
t(A.cvb,A.bPg)
t(A.hBw,B.aql)
t(A.VC,B.uM)
t(A.doB,A.bIg)
u(A.e_K,[A.bq4,A.asn])
t(A.e9f,A.cw1)
t(A.cUd,A.cw2)
t(A.aR2,B.f_)
t(A.ae0,B.wP)
t(A.bet,A.bes)
t(A.bV7,A.bet)
t(A.cnQ,A.bw7)
t(A.bEG,B.aq5)
t(A.bH4,B.aJO)
t(A.bMR,A.bH4)
t(A.bj1,A.bMR)
w(A.bWT,B.dJ)
v(A.b5N,B.m3)
w(A.beA,A.alO)
w(A.beQ,A.alO)
w(A.ceq,A.alO)
w(A.b7f,A.aPd)
v(A.beU,A.a2B)
w(A.beV,A.btu)
w(A.beW,A.bqC)
w(A.beZ,A.aPd)
v(A.bfk,B.m3)
w(A.bPg,A.cKh)
v(A.bes,B.Ld)
v(A.bet,B.m3)
w(A.bMR,B.Zf)})()
B.pm(b.typeUniverse,JSON.parse('{"azh":{"U":[],"q":[],"w":[]},"a4t":{"U":[],"q":[],"w":[]},"bdM":{"ac":["a4t"]},"c6D":{"ac":["azh"]},"c6I":{"cG":[]},"a4u":{"U":[],"q":[],"w":[]},"bdN":{"ac":["a4u"]},"aMP":{"dLO":["0&"]},"aBZ":{"dLO":["1"]},"aQy":{"dG":["tY"],"dx":["tY"],"dx.T":"tY","dG.T":"tY"},"bwt":{"qX":[]},"aRb":{"qX":[]},"aRa":{"qX":[]},"aR5":{"qX":[]},"aR6":{"qX":[]},"avH":{"qX":[]},"aR7":{"qX":[]},"bwn":{"qX":[]},"bwo":{"qX":[]},"bwp":{"qX":[]},"aR4":{"qX":[]},"bwl":{"qX":[]},"bws":{"qX":[]},"bwm":{"qX":[]},"aR3":{"qX":[]},"bwr":{"qX":[]},"aR9":{"qX":[]},"aR8":{"qX":[]},"bwq":{"qX":[]},"amf":{"eU":["1"],"cG":[]},"aEz":{"eU":["ad"],"cG":[]},"ae1":{"U":[],"q":[],"w":[]},"b4D":{"eU":["1"],"cG":[]},"aRc":{"ac":["ae1"]},"aTM":{"U":[],"q":[],"w":[]},"bbZ":{"ac":["aTM"]},"bG1":{"aw":[],"q":[],"w":[]},"aRf":{"U":[],"q":[],"w":[]},"bYV":{"ac":["aRf"]},"agm":{"U":[],"q":[],"w":[]},"b7e":{"btu":["1","EY<1>"],"cG":[]},"b7d":{"a2B":["EY<1>","agl<1>","agm<1>"],"ac":["agm<1>"],"a2B.0":"EY<1>"},"bCn":{"U":[],"q":[],"w":[]},"avT":{"aw":[],"q":[],"w":[]},"JP":{"U":[],"q":[],"w":[]},"bci":{"ac":["JP"]},"ug":{"mT":["r"],"mT.T":"r"},"w2":{"cG":[]},"aYk":{"C3":[],"pc":[]},"aYl":{"U":[],"q":[],"w":[]},"bch":{"ac":["aYl"]},"VC":{"uM":["VC"],"uM.T":"VC"},"aR2":{"f_":["a5d"],"cG":[]},"ae0":{"wP":["alB"],"ex":[],"eg":[],"q":[],"w":[],"wP.T":"alB"},"aOq":{"U":[],"q":[],"w":[]},"bV7":{"ac":["aOq"]},"bEG":{"a8F":[]},"bj1":{"Zf":[]}}'))
B.khY(b.typeUniverse,JSON.parse('{"alO":1,"beA":1,"beQ":1,"b7f":1,"beU":1,"beV":1,"beW":1,"beZ":1,"aPd":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zf"),R:w("tL<C>"),F:w("b2<Lk>"),e:w("cS<f?>"),E:w("tN"),r:w("aT<f>"),Y:w("cD"),d:w("bsH<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iV<DV>"),Z:w("iV<E8>"),c:w("iV<Jt>"),f:w("iV<y7>"),b2:w("iV<CG>"),aI:w("a0y<kD>"),B:w("uJ<~()>"),fA:w("IE"),bw:w("P<tc>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<tY>"),gL:w("P<h<r>>"),t:w("P<K<f,@>>"),ch:w("P<bwv>"),g:w("P<ad>"),ds:w("P<awS>"),v:w("P<mQ>"),h6:w("P<agl<au>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dLO<h<r>>>"),s:w("P<f>"),gM:w("P<ug>"),l:w("P<w2>"),eP:w("P<aj4>"),o:w("P<aja>"),p:w("P<q>"),cM:w("P<bat>"),u:w("P<C>"),A:w("P<~(zN)>"),gG:w("aQy"),j:w("h<@>"),J:w("h<r>"),gY:w("ae0"),eO:w("K<@,@>"),_:w("a1<ad,ad>"),w:w("C6"),fK:w("VC"),P:w("bF"),U:w("VH"),X:w("e4<~(zN)>"),n:w("ad"),b:w("bL"),D:w("mT<r>"),ej:w("a2u"),d9:w("agm<au>"),cv:w("agl<au>"),cB:w("+bytes,response(h3,zg)"),fW:w("b1"),er:w("Cw<h<r>>"),fM:w("aXw<h<r>>"),da:w("zg"),N:w("f"),ap:w("ip<VC>"),aH:w("WQ"),m:w("ug"),K:w("w2"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zo"),d_:w("f_<Q>"),dT:w("akq"),f2:w("mV<qX>"),gf:w("dm<h<@>>"),h:w("dm<~>"),ex:w("a4Q"),gk:w("c9<h<@>>"),fg:w("c9<h3>"),ek:w("c9<Q>"),V:w("c9<~>"),q:w("yn"),f5:w("bbQ<h3>"),Q:w("iK<Em>"),bz:w("iK<ug>"),bf:w("iK<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("au?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.aua=new B.Ag(A.lAw(),B.aB("Ag<de>"))
D.bPg=new A.cnP()
D.lP2=new A.cFK(1,"offset")
D.lOI=new A.cFI()
D.bPK=new B.uF(B.aB("uF<ug>"))
D.tM=new A.iEU()
D.lPR=new B.aZ(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OF=new A.dW5()
D.lPQ=new B.p(-180,180)
D.OC=new A.cQn()
D.H8=new A.Q9()
D.bPU=new A.cVp()
D.r7=new A.bvw()
D.Hb=new A.bHd()
D.bRs=new A.e9f()
D.cBh=new B.bp(28,28,28,28)
D.Co=new A.cQW(0,"none")
D.e0M=new B.ag(58492,"MaterialIcons",null,!1)
D.e3E=new B.ag(984557,"MaterialIcons",null,!1)
D.ebt=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeN=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeO=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egf=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eib=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekI=new A.buW(9)
D.aKU=new A.tY(0,0)
D.aeu=new A.tY(0,180)
D.eFf=new A.tY(0,-180)
D.SY=new A.tY(50.5,30.51)
D.lrT=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bNF=new B.cS(null,null,D.lrT,x.e)
D.kRu=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bNY=new B.cS("leve",null,D.kRu,x.e)
D.lp5=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bNx=new B.cS("moderada",null,D.lp5,x.e)
D.l1m=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOh=new B.cS("vigorosa",null,D.l1m,x.e)
D.h9A=w([D.bNF,D.bNY,D.bNx,D.bOh],B.aB("P<cS<f?>>"))
D.hbI=w(["a","b","c"],x.s)
D.hln=w([],x.o)
D.b1P=w([],x.L)
D.jdO=new B.p(0,1)
D.jen=new B.p(1,0)
D.hL5=w([C.xM,D.jdO,D.jen,C.bpg],B.aB("P<+(r,r)>"))
D.hXH=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajv=new A.u1(0,"mapController")
D.ajw=new A.u1(1,"tap")
D.a02=new A.u1(10,"onMultiFinger")
D.i_T=new A.u1(11,"multiFingerEnd")
D.a03=new A.u1(12,"flingAnimationController")
D.a04=new A.u1(13,"doubleTapZoomAnimationController")
D.a05=new A.u1(14,"interactiveFlagsChanged")
D.i_U=new A.u1(16,"custom")
D.a06=new A.u1(17,"scrollWheel")
D.i_V=new A.u1(18,"nonRotatedSizeChange")
D.ajx=new A.u1(19,"cursorKeyboardRotation")
D.ajy=new A.u1(2,"secondaryTap")
D.a07=new A.u1(20,"keyboard")
D.ajz=new A.u1(3,"longPress")
D.bbw=new A.u1(4,"doubleTap")
D.bbx=new A.u1(5,"doubleTapHold")
D.bby=new A.u1(6,"dragStart")
D.bbz=new A.u1(7,"onDrag")
D.i_W=new A.u1(8,"dragEnd")
D.ajA=new A.u1(9,"multiFingerGestureStart")
D.bk6=new A.dsI(0,"none")
D.j9l=new B.mT(1,1,x.D)
D.k9p=new A.bEF(0,"disabled")
D.k9q=new A.bEF(1,"server")
D.lnh=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.koC=new A.bG1(null)
D.bwr=new B.b1(-1/0,-1/0)
D.loI=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.krK=new B.d3(D.loI,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lw2=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ksq=new B.d3(D.lw2,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kX6=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l1z=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lq1=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lwR=new A.bIf(!1,0)
D.a4T=new A.akp(0,"hit")
D.a4U=new A.akp(1,"visible")
D.a4V=new A.akp(2,"invisible")
D.yf=new A.alB(0,"camera")
D.lHT=new A.alB(1,"controller")})();(function staticFields(){$.kst=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lPF","kPY",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lPG","kn2",()=>B.kxg(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lPH","kPZ",()=>{var u=B.aB("Hd")
return B.lhM(new A.e_M(),null,u,u)})
w($,"lKR","kNL",()=>B.d2([C.nh,C.ng,C.o2],B.aB("b_")))
v($,"maz","kbn",()=>$.kQf())})()};
(a=>{a["QWjztBRmDIyloKHYGzcKKKfzMc4="]=a.current})($__dart_deferred_initializers__);