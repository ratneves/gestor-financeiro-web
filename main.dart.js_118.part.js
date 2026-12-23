((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kAj(d){var w,v,u,t,s,r=null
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
return new A.aj9(v,u,s,w==null?r:w,r)},
kIr(d,e,f,g){var w=new A.joq(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lp6(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kIr(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.bz(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kjI(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
luw(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lBh(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f7(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lDl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b1O
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jRx(),w).aV(0,C.ji)
u=new B.a1(d,new A.jRy(),w).aV(0,C.ft)
t=new B.a1(d,new A.jRz(),w).aV(0,C.ji)
s=new B.a1(d,new A.jRA(),w).aV(0,C.ft)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b1O
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b8q(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
aj9:function aj9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
joq:function joq(){},
jRx:function jRx(){},
jRy:function jRy(){},
jRz:function jRz(){},
jRA:function jRA(){},
kBl(d){return new A.a4q(d,null)},
leL(){return new A.a4r(null)},
a4q:function a4q(d,e){this.d=d
this.a=e},
bar:function bar(d,e,f){this.a=d
this.b=e
this.c=f},
bdK:function bdK(d,e,f,g,h,i,j,k){var _=this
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
iRo:function iRo(d){this.a=d},
iRp:function iRp(d){this.a=d},
iRr:function iRr(d){this.a=d},
iRs:function iRs(d){this.a=d},
iRn:function iRn(){},
iRl:function iRl(d){this.a=d},
iRm:function iRm(d){this.a=d},
iRq:function iRq(d,e,f){this.a=d
this.b=e
this.c=f},
iRy:function iRy(d){this.a=d},
iRx:function iRx(d,e){this.a=d
this.b=e},
iRz:function iRz(d){this.a=d},
iRw:function iRw(){},
iRA:function iRA(d){this.a=d},
iRv:function iRv(d,e){this.a=d
this.b=e},
iRB:function iRB(d,e){this.a=d
this.b=e},
iRu:function iRu(d,e){this.a=d
this.b=e},
iRC:function iRC(d){this.a=d},
iRt:function iRt(d){this.a=d},
azg:function azg(d,e){this.c=d
this.a=e},
c6z:function c6z(){this.d=!1
this.c=this.a=null},
i_x:function i_x(d){this.a=d},
i_w:function i_w(d){this.a=d},
c6E:function c6E(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i_A:function i_A(d,e,f){this.a=d
this.b=e
this.c=f},
a4r:function a4r(d){this.a=d},
bdL:function bdL(d,e){var _=this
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
iRE:function iRE(d){this.a=d},
iRF:function iRF(d){this.a=d},
iRL:function iRL(d){this.a=d},
iRM:function iRM(d){this.a=d},
iRK:function iRK(d,e){this.a=d
this.b=e},
iRN:function iRN(d){this.a=d},
iRJ:function iRJ(){},
iRO:function iRO(d){this.a=d},
iRG:function iRG(d){this.a=d},
iRH:function iRH(d){this.a=d},
iRI:function iRI(d){this.a=d},
iRD:function iRD(){},
iRR:function iRR(d){this.a=d},
iRQ:function iRQ(d,e){this.a=d
this.b=e},
iRS:function iRS(d){this.a=d},
iRP:function iRP(d){this.a=d},
bsD:function bsD(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cWd:function cWd(d,e){this.a=d
this.b=e},
cWe:function cWe(d){this.a=d},
aMO:function aMO(d,e){this.a=d
this.b=e},
aBZ:function aBZ(d,e){this.a=d
this.$ti=e},
aXv:function aXv(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dX5:function dX5(d,e){this.a=d
this.b=e},
dX4:function dX4(d){this.a=d},
ID:function ID(d,e){this.a=d
this.b=e},
bWP:function bWP(){},
kzz(d){var w=Math.sin(A.khG(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
khG(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cEL:function cEL(){},
cEM:function cEM(){},
cQk:function cQk(){},
dCH:function dCH(){},
dCJ:function dCJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dW2:function dW2(){},
iEx:function iEx(){},
l5i(d,e,f,g){var w=e/2
return new A.aQw(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kdP(d,e,f,g){return new A.aQw(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l5j(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kdP(u,s,t,v)},
aQw:function aQw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQx:function aQx(d,e){this.a=d
this.b=e},
l5O(d,e,f,g,h){var w
A:{if(D.a02===h){w=new A.bwj(h,d)
break A}if(D.a03===h){w=new A.bwh(h,d)
break A}if(D.a05===h){w=new A.bwo(h,d)
break A}if(D.bby===h||D.a01===h||D.bbw===h||D.ajv===h||D.a06===h||D.i_P===h){w=new A.aR5(f,h,d)
break A}w=null
break A}return w},
u1:function u1(d,e){this.a=d
this.b=e},
qW:function qW(){},
bwp:function bwp(){},
aRa:function aRa(d,e){this.a=d
this.b=e},
aR9:function aR9(d,e){this.a=d
this.b=e},
aR4:function aR4(d,e){this.a=d
this.b=e},
aR5:function aR5(d,e,f){this.f=d
this.a=e
this.b=f},
avG:function avG(d,e){this.a=d
this.b=e},
aR6:function aR6(d,e){this.a=d
this.b=e},
bwj:function bwj(d,e){this.a=d
this.b=e},
bwk:function bwk(d,e){this.a=d
this.b=e},
bwl:function bwl(d,e){this.a=d
this.b=e},
aR3:function aR3(d,e){this.a=d
this.b=e},
bwh:function bwh(d,e){this.a=d
this.b=e},
bwo:function bwo(d,e){this.a=d
this.b=e},
bwi:function bwi(d,e){this.a=d
this.b=e},
aR2:function aR2(d,e){this.a=d
this.b=e},
bwn:function bwn(d,e,f){this.f=d
this.a=e
this.b=f},
aR8:function aR8(d,e){this.a=d
this.b=e},
aR7:function aR7(d,e){this.a=d
this.b=e},
bwm:function bwm(d,e){this.a=d
this.b=e},
kCn(d,e,f){return new A.ame(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uI(B.I(x.M,x.S),x.B),0,f.j("ame<0>"))},
lg9(d,e){return new A.aEz(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uI(B.I(x.M,x.S),x.B),0)},
kCe(d,e,f){return new A.b4C(null,d,e,new B.e4(B.a([],x.A),x.X),new B.uI(B.I(x.M,x.S),x.B),0,f.j("b4C<0>"))},
l5P(d,e,f){var w,v=d.gjS()
if(v>0)return d.jg(0,v)
w=e.gjS()
if(w>0)return e.jg(0,w)
return f},
alN:function alN(){},
ame:function ame(d,e,f,g,h,i,j){var _=this
_.aDr$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hN$=h
_.Ca$=i
_.$ti=j},
aEz:function aEz(d,e,f,g,h,i){var _=this
_.aDr$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hN$=h
_.Ca$=i},
b4C:function b4C(d,e,f,g,h,i,j){var _=this
_.aDr$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hN$=h
_.Ca$=i
_.$ti=j},
ae_:function ae_(d,e,f){this.c=d
this.d=e
this.a=f},
aRb:function aRb(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dhn:function dhn(){},
dgY:function dgY(d){this.a=d},
dgZ:function dgZ(d){this.a=d},
dh_:function dh_(d){this.a=d},
dh0:function dh0(d){this.a=d},
dh1:function dh1(d){this.a=d},
dh2:function dh2(d,e){this.a=d
this.b=e},
dgX:function dgX(){},
dh3:function dh3(d){this.a=d},
dh4:function dh4(d,e){this.a=d
this.b=e},
dgW:function dgW(){},
dh5:function dh5(d){this.a=d},
dh6:function dh6(d){this.a=d},
dhm:function dhm(d){this.a=d},
dhj:function dhj(d){this.a=d},
dhl:function dhl(d,e,f){this.a=d
this.b=e
this.c=f},
dhk:function dhk(d,e,f){this.a=d
this.b=e
this.c=f},
dhg:function dhg(d,e,f){this.a=d
this.b=e
this.c=f},
dhh:function dhh(d,e){this.a=d
this.b=e},
dhi:function dhi(d,e){this.a=d
this.b=e},
dhc:function dhc(){},
dhe:function dhe(d,e){this.a=d
this.b=e},
dhd:function dhd(d,e){this.a=d
this.b=e},
dhf:function dhf(d,e){this.a=d
this.b=e},
dh9:function dh9(d,e){this.a=d
this.b=e},
dha:function dha(d,e){this.a=d
this.b=e},
dhb:function dhb(d,e){this.a=d
this.b=e},
dh8:function dh8(d,e,f){this.a=d
this.b=e
this.c=f},
dh7:function dh7(d){this.a=d},
b5M:function b5M(){},
bey:function bey(){},
beO:function beO(){},
cem:function cem(){},
aTL:function aTL(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bbX:function bbX(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
ivJ:function ivJ(){},
bC3:function bC3(){this.a=null},
aAI:function aAI(d,e){this.a=d
this.b=e},
bFY:function bFY(d){this.a=d},
kwg(d,e,f,g){return new A.bwr(f,d,g,e)},
bwr:function bwr(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRe:function aRe(d,e){this.c=d
this.a=e},
bYR:function bYR(){var _=this
_.c=_.a=_.e=_.d=null},
hnE:function hnE(d,e){this.a=d
this.b=e},
hnF:function hnF(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hnG:function hnG(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7d:function b7d(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b1Q$=h
_.dsW$=i
_.a=j
_.$ti=k},
hHO:function hHO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hHQ:function hHQ(d,e,f){this.a=d
this.b=e
this.c=f},
hHP:function hHP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agj:function agj(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agk:function agk(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7c:function b7c(d,e,f,g,h){var _=this
_.b1N$=d
_.b1O$=e
_.b1P$=f
_.bEx$=g
_.c=_.a=null
_.$ti=h},
hHL:function hHL(d,e){this.a=d
this.b=e},
hHM:function hHM(d,e){this.a=d
this.b=e},
hHK:function hHK(d){this.a=d},
hHN:function hHN(d,e){this.a=d
this.b=e},
EW:function EW(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7e:function b7e(){},
beS:function beS(){},
beT:function beT(){},
beU:function beU(){},
beX:function beX(){},
bqy:function bqy(){},
cRL:function cRL(d,e){this.a=d
this.b=e},
ako:function ako(d,e){this.a=d
this.b=e},
aPc:function aPc(){},
btq:function btq(){},
a2A:function a2A(){},
dCI:function dCI(){},
bCj:function bCj(){},
eaB(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lej(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.eaB(p,o,t,t,r,q),k=A.eaB(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.eaA(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.eaB(v,u,t,t,r,q)
o=u
p=v}else{k=A.eaB(v,u,t,t,r,q)
m=u
n=v}}},
dVy:function dVy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dVz:function dVz(d,e){this.a=d
this.b=e},
hGj:function hGj(){},
eaA:function eaA(d,e){this.a=d
this.b=e},
bH9:function bH9(){},
dsF:function dsF(d,e){this.a=d
this.b=e},
avS:function avS(d,e){this.c=d
this.a=e},
JN:function JN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcg:function bcg(){this.c=this.a=null},
iyY:function iyY(){},
iyZ:function iyZ(d){this.a=d},
kA6(d,e,f){return new A.edE(B.I(x.S,x.dT),d,f,e)},
e_f:function e_f(){},
edE:function edE(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
edF:function edF(d,e){this.a=d
this.b=e},
e_g:function e_g(){},
akp:function akp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uf:function uf(d,e,f){this.c=d
this.a=e
this.b=f},
bIb:function bIb(d,e){this.a=d
this.b=e},
e_h:function e_h(){},
Q8:function Q8(){},
lck(d,e,f,g,h,i,j,k){return new A.w2(j.a2C(new A.e_u(k),new A.e_v()),k,e,h,i,j,f,d,g,$.a2())},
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
e_v:function e_v(){},
e_u:function e_u(d){this.a=d},
e_y:function e_y(d){this.a=d},
e_x:function e_x(d){this.a=d},
e_D:function e_D(d,e){this.a=d
this.b=e},
e_z:function e_z(d){this.a=d},
e_C:function e_C(d,e){this.a=d
this.b=e},
e_B:function e_B(d){this.a=d},
e_A:function e_A(d){this.a=d},
e_t:function e_t(d){this.a=d},
e_s:function e_s(d,e){this.a=d
this.b=e},
e_r:function e_r(d){this.a=d},
e_w:function e_w(){},
e_i:function e_i(d,e,f){this.a=d
this.b=e
this.c=f},
e_m:function e_m(){},
e_n:function e_n(){},
e_o:function e_o(d,e){this.a=d
this.b=e},
e_l:function e_l(d){this.a=d},
e_j:function e_j(){},
e_k:function e_k(){},
e_p:function e_p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e_q:function e_q(d){this.a=d},
aYj:function aYj(d,e){this.a=d
this.b=e},
bEB:function bEB(d,e){this.a=d
this.b=e},
cQT:function cQT(d,e){this.a=d
this.b=e},
aYk:function aYk(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bcf:function bcf(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kv$=e
_.dD$=f
_.c=_.a=null},
iyX:function iyX(){},
iyU:function iyU(d,e){this.a=d
this.b=e},
iyV:function iyV(d,e){this.a=d
this.b=e},
iyW:function iyW(d){this.a=d},
iyO:function iyO(d,e){this.a=d
this.b=e},
iyP:function iyP(d,e,f){this.a=d
this.b=e
this.c=f},
iyQ:function iyQ(d){this.a=d},
iyS:function iyS(d){this.a=d},
iyR:function iyR(d){this.a=d},
iyT:function iyT(){},
bfi:function bfi(){},
bIc:function bIc(){},
e_E:function e_E(d){this.a=d},
cv8:function cv8(){},
bPc:function bPc(){},
cKe:function cKe(){},
lsB(d,e){var w,v={},u=new B.c9($.cp,x.fg),t=new B.bbO(u,x.f5),s=new A.hBm(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eP()
w.sm_(d.w.hs(new A.jhu(v,s,e,t,w),!0,new A.jhv(s,t),t.gb_R()))
return u},
jhu:function jhu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jhv:function jhv(d,e){this.a=d
this.b=e},
hBm:function hBm(d){this.a=d
this.b=0
this.c=null},
VB:function VB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dov:function dov(d){this.a=d},
dow:function dow(d){this.a=d},
dox:function dox(d,e){this.a=d
this.b=e},
dor:function dor(d){this.a=d},
dos:function dos(d){this.a=d},
doq:function doq(d){this.a=d},
dot:function dot(d,e,f){this.a=d
this.b=e
this.c=f},
dou:function dou(d){this.a=d},
dop:function dop(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doy:function doy(d,e,f){this.f=d
this.r=e
this.a=f},
kEj(d){return new B.mT(C.e.f7(d.a),C.e.f7(d.b),x.D)},
kt9(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kEj(new B.ad(u,t).jg(0,e))
v=A.d8O(w,w)}else{u=A.kEj(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d8O(u,new B.mT(C.e.f3(t.a),C.e.f3(t.b),x.D).ba(0,D.j9g))}return new A.asm(v,f)},
e_F:function e_F(){},
bq0:function bq0(d){this.a=d},
asm:function asm(d,e){this.b=d
this.a=e},
cKg:function cKg(d){this.a=d},
bId:function bId(d){this.a=d},
aj3:function aj3(d,e){this.a=d
this.b=e},
bIe:function bIe(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e_G:function e_G(d,e,f){this.a=d
this.b=e
this.c=f},
Hb:function Hb(d){this.a=d},
e_H:function e_H(){},
dgV(d,e,f,g,h,i,j,k){return new A.Vn(e,g,f,d,k,i,h,j)},
kwe(d){return new A.Vn(D.OC,null,null,D.SX,13,0,D.bwq,null)},
l5N(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b0(t*v+s*u,s*v+t*u)},
Vn:function Vn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cvZ:function cvZ(){},
e9a:function e9a(){},
cw_:function cw_(){},
cUa:function cUa(d,e,f){this.a=d
this.b=e
this.c=f},
cUc:function cUc(d,e){this.a=d
this.b=e},
cUd:function cUd(d){this.a=d},
cUb:function cUb(d){this.a=d},
aR1:function aR1(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5a:function a5a(d,e,f){this.a=d
this.b=e
this.c=f},
a1G(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
adZ:function adZ(d,e,f){this.w=d
this.b=e
this.a=f},
cUv:function cUv(d,e,f){this.a=d
this.b=e
this.c=f},
alA:function alA(d,e){this.a=d
this.b=e},
cFH:function cFH(d,e){this.a=d
this.b=e},
cFF:function cFF(){},
kvr(d,e){return 0.002777777777777778*e.e*d},
buS:function buS(d){this.a=d},
bvs:function bvs(){},
avH:function avH(d,e){this.e=d
this.dx=e},
aOp:function aOp(d,e,f){this.c=d
this.d=e
this.a=f},
bV3:function bV3(d,e,f){var _=this
_.d=!1
_.e=$
_.kv$=d
_.dD$=e
_.oo$=f
_.c=_.a=null},
fAW:function fAW(d){this.a=d},
fAV:function fAV(d,e){this.a=d
this.b=e},
fAU:function fAU(d,e){this.a=d
this.b=e},
fAT:function fAT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beq:function beq(){},
ber:function ber(){},
d8O(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.buQ(new B.mT(s,v,t),new B.mT(r,u,t))},
buQ:function buQ(d,e){this.a=d
this.b=e},
dpR:function dpR(d,e,f){this.a=d
this.b=e
this.c=f},
dpS:function dpS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cnN:function cnN(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cnM:function cnM(){},
cVm:function cVm(){},
bw3:function bw3(){},
a63(d){return d.b===503},
a64(d,e){return!1},
kE_(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bEC:function bEC(d){this.a=d},
dM1:function dM1(d){this.a=d},
dM2:function dM2(){},
dM3:function dM3(){},
lbx(d,e){var w=null,v=B.y6(w,w,w,w,!0,x.J),u=$.bho()
if(!u.b.test(d))B.W(B.cH(d,"method","Not a valid method"))
u=x.N
return new A.bH0(v,d,e,B.iQ(new B.a7Y(),new B.a7Z(),u,u))},
kY0(d,e,f){var w=null,v=B.y6(w,w,w,w,!0,x.J),u=$.bho()
if(!u.b.test(d))B.W(B.cH(d,"method","Not a valid method"))
u=x.N
return new A.biY(f,v,d,e,B.iQ(new B.a7Y(),new B.a7Z(),u,u))},
bH0:function bH0(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
biY:function biY(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bMN:function bMN(){},
tY:function tY(d,e){this.a=d
this.b=e},
l5M(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dW(r,r.r,r.e,e.$ti.j("dW<1>"))
r=B.Y(f)
w=new B.C4(J.X(f.a),f.b,r.j("C4<1,2>"))
v=q.l()
u=w.l()
r=r.y[1]
for(;;){if(!(v&&u))break
t=q.d
s=w.a
d.i(0,t,s==null?r.a(s):s)
v=q.l()
u=w.l()}if(v||u)throw B.J(B.cM("Iterables do not have same length.",null))},
l4P(d,e){var w,v,u
for(w=B.Y(d),v=new B.C4(J.X(d.a),d.b,w.j("C4<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
kZl(){var w=$.krX
if(w==null)w=$.krX=new A.cv8()
return w},
kf3(d){return new B.ad(d.a,d.b)},
awv(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kfq(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.uY(new B.ad(t,s),new B.ad(v,u))},
l9K(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kJj(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kiU(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eP()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kJj(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c3()-e>1)A.kiU(d,e,m.c3(),g,h)
h.push(d[m.c3()])
if(f-m.c3()>1)A.kiU(d,m.c3(),f,g,h)}},
lFU(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kiU(e,0,w,f*f,v)
v.push(e[w])
return v},
lx_(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tM.b6o(0,0,w)
u=f*e
t=D.tM.b6o(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.aj9.prototype={
bA(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4q.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bdK(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),B.a([],x.cM),D.hlj)}}
A.bar.prototype={}
A.bdK.prototype={
ap(){this.aw()
this.aen()},
aen(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aen=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jK(),x.U)
a0=B
a1=J
w=4
return B.e(t.ajR(new B.A(Date.now(),0,!1).aN(-3456e10),new B.A(Date.now(),0,!1)),$async$aen)
case 4:s=a0.cd(a1.ay(a3,new A.iRo(d)))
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
if(A.kAj(k)!=null){j=A.kAj(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.alN(d),$async$aen)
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
h.cz(0,h.a.H4(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cz(0,g.a.H4(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cz(0,i.a.H4(C.F,C.G,j))
q.push(new A.bar(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iRp(u))
return B.k(null,v)}})
return B.l($async$aen,v)},
Ze(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Ze=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.krB)
w=1
break}r.k(new A.iRr(r))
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
for(f=r.ch,e=f.length,d=0;d<f.length;f.length===e||(0,B.t)(f),++d)g.push(f[d].bA())
h.i(0,"route",g)}p=h
t=4
o=r.a.d
w=o==null?7:9
break
case 7:w=10
return B.e(q.aeK(p),$async$Ze)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Ze)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.aj_(h,n),$async$Ze)
case 14:case 13:n=$.Fg().$1(30)
if(a3.e==null)B.W(B.aa(y.b))
a3.gag().a6(n)
n=r.c
if(n!=null){n=B.ao(n).c
n===$&&B.c()
n.V(null)}t=2
w=6
break
case 4:t=3
a5=s.pop()
l=B.an(a5)
if(r.c!=null){r.k(new A.iRs(r))
r.c.af(x.q).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Ze,v)},
aem(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aem=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aW(null,null,!0,null,new A.iRn(),p,null,!0,!0,x.y),$async$aem)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jK(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aem)
case 4:r=$.Fg().$1(30)
if(p.e==null)B.W(B.aa(y.b))
p.gag().a6(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.V(null)}case 1:return B.k(u,v)}})
return B.l($async$aem,v)},
abq(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abq=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ei(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.ba,new B.A(Date.now(),0,!1).aN(864e8)),$async$abq)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.nf(p,null,new B.eO(B.dB(s),B.ew(s))),$async$abq)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iRq(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abq,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Ba
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bgK(k.w,k.x)
t=B.a0(k.gv().n(0,$.YV(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bE,j,j,j,j,k.gdda(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.EY.gbG(C.EY),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oW,q,!0,!1,p,j,new A.iRy(k),j,j,x.N)
p=k.y
p=B.a9(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JD,j,j,j,j,j,k.gcVI(),!1,j,j,j,j,j,C.bzZ,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dB(p)),2,"0")+":"+C.c.P(C.h.q(B.ew(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a7(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.ei6,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iRz(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lE,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.ega,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hG(!1,j,new A.iRA(k),D.h9v,B.d2([k.x],o),!0,o)
t=B.a7(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lE,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ebo,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bg,p,w,C.bg,o,C.bg,t,C.bg,B.b("Pontos cardio: "+B.kk1(v==null?B.kJI(B.bgK(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.R,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a7(B.a([new B.cJ(4,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJF,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a6,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.eeJ,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a6,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.eeI,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dk(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iRB(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aX,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cQ(C.bi,j,j,B.cv(C.az,D.kWV,new A.iRC(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.R,v,C.q,new A.azg(t,j),C.S,B.b("Subida: "+B.eR(A.kjI(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bg)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.us,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l1)
v=k.cy
t=v?j:k.gddb()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.C,j,C.B,!1),j,j)}}
A.azg.prototype={
N(){return new A.c6z()}}
A.c6z.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.tY(u.a,u.b))}w=B.cA(12)
if(o.d&&k.length>1){t=B.chS()
t=new A.bEC(t==null?new B.ZT(B.a([],x.O)):t)
B.oK(3,"retries")
s=x.N
t=new A.doy(t,!0,B.I(s,s))
s=$.kPt()
t=new A.aYk("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.k9k
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agj(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kwg(B.cc(n,n,C.N,n,n,new B.cm(s,n,B.jE(C.aq,2),n,n,n,n,C.dk),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOp(B.a([t,new A.agk(r,0.3,n,x.d9),new A.aRe(B.a([q,A.kwg(B.cc(n,n,C.N,n,n,new B.cm(p,n,B.jE(C.aq,2),n,n,n,n,C.dk),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kox],x.p),new A.avH(new A.cUa(k,D.cBg,18),D.ekD),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lDl(l)
r=m.CW
if(r==null)r=m.y
t=B.q4(new B.D(C.C,B.kt(n,n,n,new A.c6E(s,m.b,r,n),C.bB),n),new B.cm(t,n,n,n,n,n,n,C.aI),C.h5)}t=B.a([new B.Tz(1.4,B.kV(w,t,C.ce),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e3B:C.ac8,n,n,n)
t.push(new B.cQ(C.bi,n,n,B.cv(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i_x(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.H(t,C.t,n,C.i,C.l,0,C.n)}}
A.c6E.prototype={
bP(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnq()
v=new A.i_A((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fn(u.r,C.bZ,null,null,t)
s.bU(new B.md(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h5(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jP(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bU()
u=B.cj()
t=this.c
u.r=t.gR(t)
u.b=C.da
u.c=4
u.d=C.vd
u.e=C.Gd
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
A.a4r.prototype={
N(){return new A.bdL(C.c7,B.a([],x.o))}}
A.bdL.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kaU().CK(0,!1)
this.ai()},
VW(){var w=0,v=B.m(x.y),u,t=this,s
var $async$VW=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.chX().aEF(),$async$VW)
case 3:if(!e){t.k(new A.iRE(t))
u=!1
w=1
break}w=4
return B.e($.chX().Lb(),$async$VW)
case 4:s=e
w=s===C.Ld?5:6
break
case 5:w=7
return B.e($.chX().wJ(0),$async$VW)
case 7:s=e
case 6:if(s===C.Ld||s===C.a_T){t.k(new A.iRF(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$VW,v)},
aeo(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeo=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iRL(t))
w=3
return B.e(t.VW(),$async$aeo)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kaU().CK(0,!0),$async$aeo)
case 4:t.ay=$.chX().b8l(new A.cnN(D.bPS,C.hYB,3,null)).a0V(t.gcQo(),new A.iRM(t))
t.ch=B.w3(C.lc,new A.iRN(t))
t.k(new A.iRO(t))
case 1:return B.k(u,v)}})
return B.l($async$aeo,v)},
cQp(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.aj9(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lp6(s,u))return
if(s!=null)r.ax=r.ax+A.kIr(s.a,s.b,w,v)
t.push(u)},
a7v(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7v=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kaU().CK(0,!1),$async$a7v)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iRG(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.ksh)
w=1
break}r.k(new A.iRH(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.luw(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bA())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jK(),x.U).aeK(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ec(r.ax),"elevation_m",C.e.ec(A.kjI(g)),"source","gps","route",n],x.N,x.z)),$async$a7v)
case 8:g=$.Fg().$1(30)
if(p.e==null)B.W(B.aa(y.b))
p.gag().a6(g)
p=r.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.V(null)}t=2
w=7
break
case 5:t=4
f=s.pop()
m=B.an(f)
if(r.c!=null){r.k(new A.iRI(r))
r.c.af(x.q).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7v,v)},
cki(d){var w=new A.iRD(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.YV(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bgK(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bAE)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hXC[n]
l=C.EY.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oW,q,!0,!1,p,j,new A.iRR(k),j,j,x.N))}r.push(C.c5)
q=k.cki(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0a(C.p0),j,j,j))
r.push(C.R)
q=k.adr("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adr("Ritmo",A.lBh(f)+" /km")
o=k.at
r.push(B.bc(C.px,B.a([q,p,k.adr("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adr("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adr("Subida",B.eR(A.kjI(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.R)
if(o.length>1)r.push(new A.azg(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.lW,B.b(h,j,j,j,j,j,B.bs(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c7(B.H(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.B),1)],s)
if(!k.x)h.push(B.cw(!1,C.N,j,C.DG,j,j,C.bAt,j,j,j,k.gddc(k),j,j))
else{g=k.y
r=B.aK(g?C.u8:D.e0K,j,j,j)
r=B.af(B.c1(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iRS(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a7(B.a([r,C.lE,B.af(B.cw(!1,C.N,j,C.Se,j,j,q,j,j,j,g?j:k.gcvX(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dB1(!u,B.aD(t,j,new B.D(C.C,B.H(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adr(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.H(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bsD.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.J(B.aa("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bT(new A.cWd(u,v),x.P).hg(new A.cWe(u))},
bC(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aMO.prototype={
byF(d){d.kr(this.a,this.b)},
ga4(d){return(J.b8(this.a)^B.kv(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aMO&&J.G(this.a,e.a)&&this.b===e.b},
$idLL:1}
A.aBZ.prototype={
byF(d){d.L(0,this.a)},
ga4(d){return(J.b8(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aBZ&&J.G(this.a,e.a)},
$idLL:1}
A.aXv.prototype={
c2D(d){var w,v,u,t=this,s=B.y6(null,t.gd6B(),t.gd6D(),t.gd6F(),!1,t.$ti.c)
s.r=new A.dX5(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].byF(s)
if(t.f)t.e.L(0,s.bC(0))
else t.d.L(0,s)
return new B.kS(s,B.Y(s).j("kS<1>"))},
d6C(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pE(0)
else v.b=v.a.op(v.gd6v(),v.gd6x(),v.gd6z())},
d6E(){if(!this.d.eJ(0,new A.dX4(this)))return
this.b.wF(0)},
d6G(){this.b.pE(0)},
d6u(d){var w=this.d
w.U(0,d)
if(w.a!==0)return
this.b.wF(0)},
d6w(d){var w,v,u
this.c.push(new A.aBZ(d,this.$ti.j("aBZ<1>")))
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d6A(d,e){var w,v,u
this.c.push(new A.aMO(d,e))
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).kr(d,e)}},
d6y(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.ez(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bC(0))}}}
A.ID.prototype={}
A.bWP.prototype={}
A.cEL.prototype={}
A.cEM.prototype={
bIm(d,e){var w=D.tM.b6o(d.a,d.b,256*Math.pow(2,e))
return new A.tY(A.khG((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.khG(w.a*57.29577951308232/6378137,180))},
bXo(d){var w=256*Math.pow(2,d),v=D.tM.MU(0,-20037508.342789244,-20037508.342789244,w),u=D.tM.MU(0,20037508.342789244,20037508.342789244,w)
return B.uY(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cQk.prototype={
Sd(d,e){var w=D.tM.MU(0,111319.49079327358*d.b,A.kzz(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dCH.prototype={
b56(d){var w=this.a1y(d)
return new B.ad(w.a,w.b)},
b8J(){var w=this.a1y(D.aKT).a,v=this.a1y(D.aeu).a
return 2*(w>v?w-v:v-w)},
dDy(d,e){var w=B.eP(),v=this.b8J()
return B.yX(d.length,new A.dCJ(this,null,w,d,!1,v),!1,x.n)}}
A.dW2.prototype={
a1y(d){return new B.p(111319.49079327358*d.b,A.kzz(d.a))}}
A.iEx.prototype={
MU(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b6o(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aQw.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aQw&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aQx.prototype={
nB(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.tY(v+(t-v)*d,w+(u.b-w)*d)}}
A.u1.prototype={
a8(){return"MapEventSource."+this.b}}
A.qW.prototype={}
A.bwp.prototype={}
A.aRa.prototype={}
A.aR9.prototype={}
A.aR4.prototype={}
A.aR5.prototype={
gaK(d){return this.f}}
A.avG.prototype={}
A.aR6.prototype={}
A.bwj.prototype={}
A.bwk.prototype={}
A.bwl.prototype={}
A.aR3.prototype={}
A.bwh.prototype={}
A.bwo.prototype={}
A.bwi.prototype={}
A.aR2.prototype={}
A.bwn.prototype={
gaK(d){return this.f}}
A.aR8.prototype={}
A.aR7.prototype={}
A.bwm.prototype={}
A.alN.prototype={
ag2(){var w,v=this,u=v.a,t=v.gkW()
u.b1(0,t)
w=v.gbo9()
u.nZ(w)
u=v.b
u.b1(0,t)
u.nZ(w)},
ag3(){var w,v=this,u=v.a,t=v.gkW()
u.aC(0,t)
w=v.gbo9()
u.k6(w)
u=v.b
u.aC(0,t)
u.k6(w)},
cMq(d){var w=this
if(w.gbt(w)!==w.aDr$){w.aDr$=w.gbt(w)
w.Ss(w.gbt(w))}}}
A.ame.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aEz.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b4C.prototype={
gbt(d){var w=this.b
switch(w.gbt(w).a){case 3:w=C.j_
break
case 1:w=C.j_
break
case 0:w=C.cI
break
case 2:w=C.im
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbt(w)!==C.dI)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.ae_.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cp,t=x.V,s=x.h
return new A.aRb(new A.bC3(),new B.aOK(B.I(x.S,x.ex)),new B.f_(!1,w,v),new B.dm(new B.c9(u,t),s),new B.dm(new B.c9(u,t),s),new B.dm(new B.c9(u,t),s),new B.f_(!1,w,v),new B.f_(!1,w,v),new B.f_(!1,w,v),null,null)},
dhA(d,e,f){return this.c.$3(d,e,f)}}
A.aRb.prototype={
gar8(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.ff(u,u,u,1,u,v)
v.fx!==$&&B.bJ()
v.fx=w
t=w}return t},
gapR(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.ff(null,C.bL,null,1,null,v)
v.go!==$&&B.bJ()
v.go=w
u=w}return u},
bny(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP2(){var w=this.xr
w===$&&B.c()
return w},
gaSO(){var w=this.y1
w===$&&B.c()
return w},
gaSN(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.aw()
w=v.a.d
w.x=v
w.b1(0,v.gbIA())
w=v.gar8()
w.fO()
w.hN$.L(0,v.gcBO())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcwy())
w=v.gapR()
w.fO()
w.hN$.L(0,v.gcBr())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcr9())
w=$.iI.kU$
w===$&&B.c()
w.aAn(v.gb0D())
v.a.d.gfZ(0)
w=B.oe(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bmM()},
e0(){var w=this
w.f=w.bgs((w.a.d.gfZ(0).dx.a&1)!==0)
w.hf()},
F(){var w,v=this
v.a.d.aC(0,v.gbIA())
v.gar8().F()
v.gapR().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iI.kU$
w===$&&B.c()
w.aiX(v.gb0D())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bhD()
v.c7z()},
dBm(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdW().e
w=v.a.d
if(u!==w.gdW().e){v.x1=w.gdW().e
v.x2=v.bny(w.gdW().e)
w=v.gP2().h(0,C.FA).a
w[5].sQr(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP2().h(0,C.Fz).a
w[5].sQr(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP2().h(0,C.Fy).a
w[5].sQr(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP2().h(0,C.Fx).a
w[5].sQr(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.dhn())},
doa(d){var w
if(d instanceof B.Ve||d instanceof B.E3){this.a.d.gfZ(0)
w=$.kNf()
w=w.gfw(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bgs(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yi,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NJ,new B.iV(new A.dgY(v),new A.dgZ(v),x.f))
u.i(0,C.NI,new B.iV(new A.dh_(v),new A.dh0(v),x.Z))
if(d)u.i(0,C.NL,new B.iV(new A.dh1(v),new A.dh2(v,w),x.b2))
if(d)u.i(0,C.NK,new B.iV(new A.dh3(v),new A.dh4(v,w),x.G))
u.i(0,C.bDi,new B.iV(new A.dh5(v),new A.dh6(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.dhA(d,q.gfZ(0),q.gdW())
r=v==null?C.ld:v
return B.wL(!0,s,B.Gq(C.js,new A.aTL(new B.xV(q,u,s,!1,s),t.gcMo(),t.gcF5(),t.gcBp(),t.gcCF(),r,t.d,s),s,t.gcQc(),t.gcQe(),t.gcQg(),t.gcQi(),s,t.gcQk(),t.gcQm()),"FlutterMap",s,s,w,!0,s,s,s,t.gcPY(),s,s)},
cQf(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdW().f
v.k3=v.aIL(d.gj9())
w=v.a.d
w.ph(new A.aR8(D.ajx,w.gdW()))}v.a.d.gfZ(0)},
cQn(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdW().f)w.b5U(v.aIL(d.gj9()),!0,D.ajx)
v.a.d.gfZ(0)},
cQd(d){--this.x
this.a.d.gfZ(0)},
cQh(d){this.a.d.gfZ(0)},
cQj(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aIL(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b5U(w,!0,D.ajx)
t.a.d.gfZ(0)},
cQl(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAN().b!==0)$.tX.js$.b5u(0,d,new A.dhm(this))},
bkn(d){return 7},
aIL(d){var w,v=this.c
v.toString
w=B.cf(v,C.eU,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
Js(d){var w,v,u=this
u.ax=!1
w=u.gar8()
v=w.r
if(v!=null&&v.a!=null){w.dZ(0)
u.y=!1
w=u.a.d
w.ph(new A.aR3(d,w.gdW()))}},
Jr(d){var w=this.gapR(),v=w.r
if(v!=null&&v.a!=null){w.dZ(0)
this.y=!1
w=this.a.d
w.ph(new A.aR2(d,w.gdW()))}},
cEV(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbx:D.ajA
u.Js(w)
u.Jr(w)
u.w=0
t=u.a.d
u.dx=t.gdW().e
u.db=t.gdW().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdW().ai1(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cEX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.ba(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kvr(v.b,w.gdW())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mj(w.gdW().d,t,!0,D.bbw)}return}s=d.r*57.29577951308232
if(e.r)e.cER(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bkn(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdW().d
n=w.gdW().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.bl4(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.ph(new A.avG(D.ajA,w.gdW()))}}}if(p){w=e.a.d
m=w.gdW().yp(w.gdW().d,n)
w=e.a.d.gdW()
v=e.dy
v===$&&B.c()
l=w.bIl(v,n)
k=e.a.d.gdW().yp(l,n)
v=e.a.d.gdW()
w=e.fr
w===$&&B.c()
j=v.yp(w,n).ba(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.bsE(w.ba(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdW().MW(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.ph(new A.avG(D.ajA,w.gdW()))}}}if(e.Q||e.as)e.a.d.Mj(o,n,!0,D.a01)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.ph(new A.aR8(D.a01,w.gdW()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdW().aiC(w.gdW().d)
w=e.a.d
v=w.gdW()
w=w.gdW()
u=e.cx
u===$&&B.c()
f=v.aiC(w.ai1(u))
o=f.aO(0,A.awv(m.ba(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdW().ajp(o)
v=e.a.d
u.dAd(w,v.gdW().e,v.gdW().f+g,!0,C.ab,D.a01)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cER(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.ph(new A.avG(D.bbx,w.gdW()))}w=t.cx
w===$&&B.c()
v=t.bsE(w.ba(0,d.c))
w=t.a.d
u=w.gdW().aiC(w.gdW().d).aO(0,v)
w.Mj(w.gdW().ajp(u),w.gdW().e,!0,D.bby)}},
cET(d){var w,v,u,t,s,r,q,p=this
p.awS()
w=p.r?D.i_R:D.i_O
if(p.z){p.z=!1
v=p.a.d
v.ph(new A.aR7(w,v.gdW()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.ph(new A.aR6(w,v.gdW()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjS()
if(t<800||v){if(!v){v=p.a.d
v.ph(new A.bwk(w,v.gdW()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.ba(0,s)
v=p.cy
v===$&&B.c()
q=A.l5P(v.ba(0,s),r,u.jg(0,t))
u=p.a.d.gdW().r
u=r.aO(0,q.be(0,new B.aZ(0,0,0+u.a,0+u.b).gnq()))
s=x.dJ
v=p.gar8()
p.fy=new B.dv(v,new B.dG(r,u,s),s.j("dv<dw.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b1X(B.bGO(1,5,1000),t/1000)},
cMp(d){var w,v=this
if(v.k2.a)return
v.Js(D.ajw)
v.Jr(D.ajw)
w=v.a.d
w.gdW().ai1(d.b)
w.gfZ(0)
w.ph(new A.aRa(D.ajw,w.gdW()))},
cF6(d){var w
this.Js(D.ajy)
this.Jr(D.ajy)
w=this.a.d
w.gdW().ai1(d.b)
w.gfZ(0)
w.ph(new A.aR9(D.ajy,w.gdW()))},
cCG(d){var w,v=this
if(v.k2.a)return
v.awS()
v.Js(D.ajz)
v.Jr(D.ajz)
w=v.a.d
w.gdW().ai1(d.b)
w.gfZ(0)
w.ph(new A.aR4(D.ajz,w.gdW()))},
cBq(d){var w,v,u,t,s,r,q=this
q.awS()
q.Js(D.bbv)
q.Jr(D.bbv)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.bl4(w.gdW().e,2)
u=q.a.d.gdW().bES(d.b,v)
w=q.a.d
t=w.gdW()
s=x.e7
w.gfZ(0)
w=s.j("kR<dw.T>")
r=q.gapR()
q.id=new B.dv(r,new B.kR(new B.nK(C.d3),new B.dG(t.e,v,s),w),w.j("dv<dw.T>"))
w=q.a.d
s=w.gdW()
w.gfZ(0)
w=x.gG.j("kR<dw.T>")
q.k1=new B.dv(r,new B.kR(new B.nK(C.d3),new A.aQx(s.d,u),w),w.j("dv<dw.T>"))
r.A1(0,0)}},
cra(d){var w,v=this
if(d===C.j_){w=v.a.d
w.ph(new A.bwi(D.a03,w.gdW()))
v.y=!0}else if(d===C.dI){v.y=!1
w=v.a.d
w.ph(new A.aR2(D.a03,w.gdW()))}},
cBs(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mj(w,t.b.bE(0,v.gR(v)),!0,D.a03)},
cDU(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.h0(C.ld,w.gd_9())},
cBP(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.ph(new A.bwl(D.a02,w.gdW()))
p.y=!0}w=p.a.d.gdW()
v=p.db
v===$&&B.c()
v=w.aiC(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.awv(w.b.bE(0,u.gR(u)),p.a.d.gdW().f*0.017453292519943295))
w=p.a.d
w.gdW()
w.gdW()
s=256*Math.pow(2,w.gdW().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdW().ajp(r)
w=p.a.d
w.Mj(q,w.gdW().e,!0,D.a02)},
awS(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cwz(d){var w
if(d===C.dI){this.y=this.ax=!1
w=this.a.d
w.ph(new A.aR3(D.a02,w.gdW()))}},
bmM(){var w=this,v=w.x2=w.bny(w.a.d.gdW().e),u=-v,t=x.b,s=x.n
w.xr=w.aQ9(B.R([C.FA,new B.ad(0,u),C.Fz,new B.ad(0,v),C.Fy,new B.ad(u,0),C.Fx,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQ9(B.R([C.an_,-0.03,C.an1,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQ9(B.R([C.an0,-3,C.amZ,3],t,s),0,s)
s=w.bnx()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bhD(){var w,v,u,t,s=this,r=s.p3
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
t=t.gw2()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hN$.a.am(0)
u.yS()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw2()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hN$.a.am(0)
w.yS()}for(r=s.gaSO(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw2()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hN$.a.am(0)
u.yS()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw2()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hN$.a.am(0)
w.yS()}for(r=s.gaSN(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
u=w[1]
u.r.F()
u.r=null
t=u.jd$
t.b=!1
C.b.am(t.a)
t=t.gw2()
if(t.a>0){t.b=t.c=t.d=t.e=null
t.a=0}u.hN$.a.am(0)
u.yS()
w=w[4]
w.r.F()
w.r=null
u=w.jd$
u.b=!1
C.b.am(u.a)
u=u.gw2()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}w.hN$.a.am(0)
w.yS()}},
cPZ(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kg(new A.dhg(u,e,D.r6))
if(w.lV()!=null){if(e instanceof B.E3){v=w.lV().r
if(v!=null&&v.a!=null){u.p4.lI(0)
u.p4=new B.dm(new B.c9($.cp,x.V),x.h)}J.kXp(w.lV())}if(e instanceof B.Vf)new A.dhj(D.r6).$3$cancelLeap$leapingIndicator(w.lV(),u.p4.a,u.rx)
return C.h6}B.Kg(new A.dhh(u,e))
B.Kg(new A.dhi(u,e))
return C.hj},
bnx(){return new B.iK(this.cKv(),x.bf)},
cKv(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bnx(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dhc()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP2(),new A.dh9(w,D.r6),A.lA0(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaSO(),new A.dha(w,D.r6),D.aua,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaSN(),new A.dhb(w,D.r6),D.aua,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQ9(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qG,dG<0>,eU<0>,qG,dG<0>)")
u=B.h6(new B.bH(d,u),new A.dh8(this,e,f),u.j("F.E"),t)
w=B.iQ(null,null,x.b,t)
A.l5M(w,new B.bB(d,v.j("bB<1>")),u)
return w},
bl4(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdW().bAz(w)},
bsE(d){var w,v,u,t,s=this.a.d.gdW().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b5M.prototype={
e4(){this.fg()
this.fd()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.gls())
w.dD$=null
w.ai()}}
A.bey.prototype={}
A.beO.prototype={}
A.cem.prototype={}
A.aTL.prototype={
N(){var w=null
return new A.bbX(B.y6(w,w,w,w,!1,x.aH))}}
A.bbX.prototype={
ap(){this.bwz()
this.buF()
this.aw()},
c6(d){var w,v=this
v.cm(d)
if(v.a.y!==d.y)v.bwz()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bT(v.gd6b(),x.H)}},
buG(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kS<1>")
u=B.kgI(new B.kS(w,v),null,null,v.j("er.T"))
t.e!==$&&B.bJ()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bFi(t.gcWl(),new A.ivJ()).l8(t.gcR_())},
buF(){return this.buG(null)},
bwz(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cWm(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Km(v,w.a.e)},
cR0(d){if(this.x==null)this.x=d
else this.cF4(d)},
cF4(d){var w,v,u,t,s=this,r=s.x
if(r==null)return
w=r.a
v=d.a
u=w.a-v.a
t=w.b-v.b
v=Math.sqrt(u*u+t*t)
w=s.a
if(v<=48)s.Km(d,w.r)
else{s.Km(r,w.e)
s.Km(d,s.a.e)}},
cR3(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cQM(){var w=this,v=w.w
if(v==null)return
w.Km(v,w.a.f)
w.w=null},
cQ3(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Km(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Km(d,e){return this.cWn(d,e)},
cWn(d,e){var w=0,v=B.m(x.H),u=this
var $async$Km=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aAI(d.a,d.b))
return B.k(null,v)}})
return B.l($async$Km,v)},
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
A.bC3.prototype={
dBG(){var w=this.a
return w==null?null:w.cR3()},
b4u(){var w=this.a
return w==null?null:w.cQM()},
dBl(){var w=this.a
return w==null?null:w.cQ3()},
Sv(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aAI.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aAI))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFY.prototype={
D(d){var w=null,v=B.v(d)
return B.i4(!0,new B.cQ(C.a6_,w,w,B.PB(B.kY(w,new B.D(C.ayG,B.a7(B.a([D.l1n,B.qb(D.ln1,C.cL,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.e7),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bwr.prototype={}
A.aRe.prototype={
N(){return new A.bYR()}}
A.bYR.prototype={
c6(d){this.cm(d)
this.d=null},
cWV(d){this.a.toString
return B.yX(2,new A.hnE(this,D.OF),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1G(d,D.ye),o=p==null?q:p.a
if(o==null)o=B.W(B.aa(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cWV(w)}u=o.b8K()
p=Math.pow(2,o.e)
t=o.gaiu()
s=o.gaGg()
return new A.avS(new B.jd(C.dY,q,C.ew,C.v,J.nH(new A.hnF(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7d.prototype={
drR(d,e,f){return this.bMn(new A.hHO(this,d,d.a,f))},
bP(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c4p(d,e)
w=$.bU().r
v=x.v
o.a=new B.fn(w,C.bZ,p,p,B.a([],v))
o.b=new B.fn(w,C.bZ,p,p,B.a([],v))
o.c=new B.fn(w,C.bZ,p,p,B.a([],v))
o.d=B.cj()
o.e=!1
o.f=o.r=o.w=null
u=new A.hHQ(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bMn(new A.hHP(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agj.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agj&&v.b===e.b&&v.d.G(0,e.d)&&C.Hx.G(0,C.Hx)&&D.Ha.G(0,D.Ha)&&B.jC(u,u)&&B.jC(u,u)&&B.jC(v.a,e.a)
else w=!0
return w},
gbKa(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.Hx,null,null,D.Ha,C.vd,C.Gd,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbKa())
v=w.ax=B.cV(v)}return v},
gb2L(){return null}}
A.agk.prototype={
N(){var w=this.$ti
return new A.b7c($,null,B.I(x.S,w.j("h<EW<1>>")),null,w.j("b7c<1>"))}}
A.b7c.prototype={
D(d){var w,v,u,t=this,s=null
t.c5A(d)
w=A.a1G(d,D.ye)
v=w==null?s:w.a
if(v==null)v=B.W(B.aa(y.a))
t.a.toString
w=t.b1N$
w===$&&B.c()
w=t.bdd(v,10,w,D.OF)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7d(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7d<1>"))
w.f=new A.dpR(v,v.gaGg(),!0)
return new A.avS(B.kt(s,s,s,w,v.gab(0)),s)},
bdd(d,e,f,g){return new B.iK(this.ce_(d,e,f,g),this.$ti.j("iK<EW<1>>"))},
ce_(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdd(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cld()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kdP(m,Math.min(90,b5.a+o),l,n)
j=B.uY(s.b56(new A.tY(k.b,k.d)),s.b56(new A.tY(k.a,k.c)))
b4.a=null
b4.a=s.a1y(D.eFa).a
b4.b=null
b4.b=s.a1y(D.aeu).a
n=t.length,m=w.$ti.j("EW<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l5j(a3.a)
if(!new A.hHL(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kfq(a2.b)
a2.c!==$&&B.bJ()
a2.c=a6
a5=a6}r=new A.hHN(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hHK(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hHM(k,a4).$0()){r=3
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
a9=A.l9K(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.EW(a3,C.b.d_(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.EW(a3,C.b.kQ(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.EW.prototype={
gb2L(){return null}}
A.b7e.prototype={}
A.beS.prototype={
c6(d){this.cm(d)
this.b1O$=null
this.b1P$.am(0)}}
A.beT.prototype={}
A.beU.prototype={}
A.beX.prototype={}
A.bqy.prototype={
bP(d,e){this.b1Q$=new B.aZ(0,0,0+e.a,0+e.b)},
bza(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b1Q$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q1(new B.aZ(r-e,s-e,w+e,v+e))},
bMn(d){var w,v,u,t={}
t.a=0
w=this.d.b8K()
v=new A.cRL(t,w)
v.$0()
if(d.$1(0)===D.a4S)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a4S:return!0
case D.a4U:break A
case D.a4T:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a4S:return!0
case D.a4U:return!1
case D.a4T:break}}}}
A.ako.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPc.prototype={}
A.btq.prototype={
a0B(d){var w,v,u,t,s,r=this
C.b.am(r.dsW$)
w=r.d
v=w.ajp(w.gaGg().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb2L()
if(t)continue
t=r.drR(s,v,d)
if(t)s.gb2L()}if(!t)return!1
return!0}}
A.a2A.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1G(d,D.ye),o=p==null?null:p.a
if(o==null)o=B.W(B.aa(y.a))
w=q.b1O$
if(w==null){q.a.toString
p=q.$ti
v=J.qU(1,p.j("a2A.0"))
for(p=p.j("EW<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.EW(t,D.OF.dDy(t.a,!1),p)}q.b1O$=v
w=v}if(q.a.c===0)q.b1N$=w
else{s=B.cf(d,C.lL,x.w).w.b
if(s!==q.bEx$){q.bEx$=s
q.b1P$.am(0)}p=q.b1P$
t=C.e.f7(o.e)
r=p.h(0,t)
if(r==null){r=q.bud(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b1N$=p}return new B.cq(new A.dCI(),null)},
bud(d,e,f,g){return new B.iK(this.d4Y(d,e,f,g),this.$ti.j("iK<a2A.0>"))},
d4Y(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$bud(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lx_(v.a,u,t,C.e.f7(v.e))
o=s.length,n=w.$ti.j("EW<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.EW(l.a,A.lFU(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bCj.prototype={}
A.dVy.prototype={
dec(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dVz(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lej(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bWv(){return 1}}
A.hGj.prototype={
cbD(d,e,f,g,h,i){var w,v=this,u=v.czz()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cA2(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dAz()
u=v.bWv()
v.r!==$&&B.cB()
v.r=u},
dAz(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
czz(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cA2(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.eaA.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bH9.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bH9
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dsF.prototype={
a8(){return"PatternFit."+this.b}}
A.avS.prototype={
D(d){var w,v,u,t=A.a1G(d,D.ye),s=t==null?null:t.a
if(s==null)s=B.W(B.aa(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kx1(C.aa,B.aYw(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JN.prototype={
N(){return new A.bcg()}}
A.bcg.prototype={
ap(){this.aw()
this.a.c.b1(0,this.gbpv())},
F(){this.a.c.aC(0,this.gbpv())
this.ai()},
cR8(){if(this.c!=null)this.k(new A.iyY())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gd8A()
return B.n8(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gd8A(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjG(u)
return B.kfn(C.aa,v,v,v,v,C.oG,C.au1,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tL(w.a.c.gdN(0),x.R),C.q6,1,v)}else return B.o4(t,new A.iyZ(w),v)}}
A.e_f.prototype={
bad(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.edE.prototype={
aZX(d){return this.d.b8(0,d,new A.edF(this,d))}}
A.e_g.prototype={}
A.akp.prototype={
bMo(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zf(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zf(w,t):w
return new A.uf(e.c,u,t)},
dK0(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLi()
u=d.gLi()
return new B.N(u,v.gddj(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dwH(u.a.b,u.b.b)
if(v.b)return w.gLi()
return w.gLi().aM(0,v.gddl())}else if(v.d!=null){u=v.a.b
w=d.dwG(u.a.a,u.b.a)
if(v.b)return w.gLi()
return w.gLi().aM(0,v.gddn())}else throw B.J(B.hd("Wrapped bounds must wrap on at least one axis"))},
ddk(d){var w,v=this,u=v.c
u.toString
u=v.Zf(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uf(d.c,u,v.Zf(d.b,w)))},
ddm(d){var w,v=this.c
v.toString
w=this.Zf(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
ddo(d){var w,v=this.d
v.toString
w=this.Zf(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zf(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.d(w.c)+", "+B.d(w.d)+")"}}
A.uf.prototype={
q(d){return"TileCoordinate("+B.d(this.a)+", "+B.d(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.uf&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga4(d){return(this.a^this.b<<24^C.h.fS(this.c,48))>>>0}}
A.bIb.prototype={
kC(d,e){var w,v,u,t,s
if(!this.a)return e
w=e.c
v=w+this.b
if(v<0)return e
u=C.h.ds(1,v)
t=e.a
while(t<0)t+=u
while(t>=u)t-=u
s=e.b
while(s<0)s+=u
while(s>=u)s-=u
return new A.uf(w,t,s)}}
A.e_h.prototype={
bMj(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2C(d,e){return this.bMj(d,e,x.z)},
dKr(d){return this.bMj(d,null,x.z)}}
A.Q8.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Q8},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.w2.prototype={
gdN(d){var w=this.w.a2C(new A.e_x(this),new A.e_y(this))
w.toString
return w},
sdGS(d){var w=this,v=w.w
w.w=d
v.a2C(new A.e_C(w,d),new A.e_D(w,d))
if(!w.a)w.bo()},
M9(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.A(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.b9(C.aIJ)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.kXQ(t,s)}t=new B.xI(p.gcPU(),null,p.gcPT(),!0)
p.ch=t
p.ay.b1(0,t)}}catch(q){v=B.an(q)
u=B.ci(q)
p.bpl(v,u)}},
cPV(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bhB(0)
w.f.$1(w.e)}},
bpl(d,e){var w=this
w.Q=!0
if(!w.a){w.bhB(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bhB(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2C(new A.e_s(w,v!=null),new A.e_t(w))},
b12(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aD6().hg(new A.e_w())}catch(v){w=B.an(v)
B.a6u().$1(J.cb(w))}s.y.lI(0)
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
u.aC(0,t)}s.ka()},
F(){return this.b12(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.w2&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e_i.prototype={
gdfi(){return A.l4P(this.b.ghp(0),new A.e_m())},
bXV(d){var w,v,u,t,s,r=this.aQx(d,d).gdFC(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pK(r,r.z5(),w.j("pK<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kC(0,t))
if(s!=null)q.push(new A.aj3(s,t))}return q},
aQx(d,e){return new A.e_p(this.b,this.a,e,d,this.c)},
dfj(d,e){var w=this.b.ghp(0)
return B.h6(w,new A.e_n(),B.Y(w).j("F.E"),x.m).eJ(0,new A.e_o(e,d))},
bCg(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dK0(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kC(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dJF(d){var w,v,u
for(w=this.b.ghp(0),v=B.Y(w),w=new B.C4(J.X(w.a),w.b,v.j("C4<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdGS(d)}},
aXW(d,e,f){var w,v,u,t,s=this,r=s.a
r.U(0,e)
w=s.c.kC(0,e)
for(v=B.Y(r),r=new B.pK(r,r.z5(),v.j("pK<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kC(0,u).G(0,w))return}t=s.b.U(0,w)
if(t!=null)t.b12(f.$1(t))},
bsa(d,e){this.aXW(0,d,new A.e_l(e))},
p5(d){var w,v,u=B.dX(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsa(u[v],d)},
dET(d,e){var w,v,u,t,s,r=B.dX(this.b.ghp(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b7X(e.aZX(s.c).bMo(0,s),d,t.y.a)
t.z=s
t.M9(0)}},
bEb(d,e,f){var w=this.aQx(f.rA(0,e),f)
this.cuh(w,d)
this.br4(w,d)},
cuh(d,e){var w,v,u
switch(e.a){case 2:for(w=d.biF(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aXW(0,w[u],new A.e_j())
break
case 3:for(w=d.biF(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aXW(0,w[u],new A.e_k())
break
case 1:case 0:return}},
br4(d,e){var w,v
for(w=d.gc2H(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsa(v.gt(v),e)}}
A.e_p.prototype={
biF(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pK(w,w.z5(),v.j("pK<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aBB(0,r,s))continue
q=u.h(0,t.kC(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc2H(){var w,v,u,t,s,r,q=this,p=x.m,o=B.kZ(p),n=B.kZ(p)
for(p=q.b,w=B.Y(p),p=new B.pK(p,p.z5(),w.j("pK<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aBB(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aWp(n,s,r,t,t-5))q.aWq(n,s,r,t,t+2)}return new B.N(o,new A.e_q(n),B.Y(o).j("N<cr.E>"))},
gdFC(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.kZ(x.m)
for(w=m.b,v=B.Y(w),w=new B.pK(w,w.z5(),v.j("pK<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aBB(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kC(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aWp(l,o,n,q,q-5))m.aWq(l,o,n,q,q+2)}}return l},
aWp(d,e,f,g,h){var w=C.e.f7(e/2),v=C.e.f7(f/2),u=g-1,t=new A.uf(u,w,v),s=this.a.h(0,this.e.kC(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aWp(d,w,v,u,h)
return!1},
aWq(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hL0[q]
o=u+p.a
p=t+p.b
n=new A.uf(w,o,p)
m=s.h(0,r.kC(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aWq(d,o,p,w,h)}}}
A.aYj.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYj&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YF(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bEB.prototype={
a8(){return"RetinaMode."+this.b}}
A.cQT.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYk.prototype={
N(){var w=null,v=x.m
return new A.bcf(new A.e_i(B.kZ(v),B.ma(w,w,w,v,x.K),D.lwB),w,w)}}
A.bcf.prototype={
dcS(){return},
gGz(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.aw()
w.a.toString
w.Q=null
w.r=new A.bId(w.gGz())
w.dcS()},
e0(){var w,v,u,t,s,r,q=this,p=null
q.hf()
w=q.c
w.toString
w=A.a1G(w,D.ye)
v=w==null?p:w.a
if(v==null)v=B.W(B.aa(y.a))
w=q.c
w.toString
w=A.a1G(w,D.lHD)
u=w==null?p:w.b
if(u==null)u=B.W(B.aa("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIb(!0,t)
if(q.x!==B.kv(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kv(u)
w=u.w
t=B.Y(w).j("kr<1>")
q.y=q.a.id.E7(new B.pM(new A.iyX(),new B.kr(w,t),t.j("pM<er.T,Hb>"))).l8(q.gcRb())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGz()
q.a.toString
r=w.bad(v.a,t,p)}else r=!0
if(r){w=q.gGz()
q.a.toString
q.f=A.kA6(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGz()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bIe(v.a,q.gGz(),B.I(x.S,x.i))
r=!0}if(r)q.bnZ(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cm(d)
q.r=new A.bId(q.gGz())
w=q.f
w===$&&B.c()
v=q.gGz()
q.a.toString
u=w.bad(w.a,v,null)
if(u){w=q.f
v=q.gGz()
q.a.toString
q.f=A.kA6(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGz()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bIe(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mu(u,!q.e.dfj(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.aju.ku(C.m,C.m)){w=q.a
w.toString
q.e.dET(w,q.f)}}if(u){q.a.toString
q.e.p5(D.Cn)
w=q.c
w.toString
w=A.a1G(w,D.ye)
w=w==null?null:w.a
w.toString
q.bnZ(w)}else{q.a.toString
if(!D.H7.G(0,D.H7))q.e.dJF(D.H7)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p5(D.Cn)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.ca3()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1G(d,D.ye),n=o==null?p:o.a
if(n==null)n=B.W(B.aa(y.a))
o=n.e
if(q.aUs(C.e.a_(o)))return C.a4
w=q.ao_(o)
v=q.f
v===$&&B.c()
u=v.aZX(w)
v=q.r
v===$&&B.c()
t=v.bA7(n,w)
v=q.e
v.bCg(t,u,new A.iyU(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bXV(t)
v=B.T(o).j("a1<1,JN>")
r=B.E(new B.a1(o,new A.iyV(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iyW(w))
return new A.avS(new B.jd(C.dY,p,C.ew,C.v,r,p),p)},
bgJ(d,e,f){var w,v,u,t=this,s=new B.c9($.cp,x.V),r=t.a.ch
r===$&&B.c()
w=f.bMo(0,d)
v=t.a
v.toString
u=r.b7X(w,v,s)
t.a.toString
return A.lck(new B.dm(s,x.h),d,null,u,new A.iyO(t,e),t.gcR9(),D.H7,t)},
cRc(d){var w,v,u=this,t=u.ao_(d.ga2K(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_h(w,w.d,t,d.ga2K(0))
s=u.aUs(t)
if(!s)u.bo1(v,!0)
u.a.toString
u.e.bEb(D.Cn,3,v)},
bnZ(d){var w,v=this,u=v.ao_(d.e),t=v.r
t===$&&B.c()
w=t.bA7(d,u)
if(!v.aUs(u))v.bo1(w,!0)
v.a.toString
v.e.bEb(D.Cn,Math.max(1,2),w)},
bo1(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rA(0,1)
v=r.f
v===$&&B.c()
u=v.aZX(d.a)
t=r.e.bCg(w,u,new A.iyP(r,u,!0))
v=w.b
C.b.a3(t,new A.iyQ(A.kf3(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].M9(0)},
ao_(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cRa(d,e,f){B.a6u().$1(J.cb(e))
this.a.toString},
cXa(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdfi())return
w.a.toString
D.H7.a2C(new A.iyR(w),new A.iyS(w))},
br5(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1G(s,D.ye)
w=s==null?null:s.a
if(w==null)w=B.W(B.aa(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_h(w,w.d,t.ao_(v),v)
v=t.e
t.a.toString
v.br4(v.aQx(u.rA(0,Math.max(1,2)),u),D.Cn)
t.k(new A.iyT())},
aUs(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bfi.prototype={
e4(){this.fg()
this.fd()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.gls())
w.dD$=null
w.ai()}}
A.bIc.prototype={
F(){},
dD1(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hbD[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.k9l?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.ng(d,$.kPs(),new A.e_E(t),null)},
bXU(d,e){return null}}
A.cv8.prototype={}
A.bPc.prototype={}
A.cKe.prototype={}
A.hBm.prototype={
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
A.VB.prototype={
HV(d,e){var w=null,v=B.y6(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cLB(d,new B.F_(v,u.j("F_<1>")),e)
t.hQ(new A.dov(v),new A.dow(v),x.H)
return B.aRQ(new B.kS(v,u.j("kS<1>")),t,d.a,new A.dox(this,d),1)},
xl(d,e,f,g){return this.cLC(d,e,f,g)},
cLB(d,e,f){return this.xl(d,e,f,!1)},
cLC(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xl=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dor(c9)
c3=new A.doq(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.eF(q,0,null)}catch(d3){if(x.Y.b(B.an(d3))){c2.$0()
d0.a.bC(0)
throw d3}else throw d3}p=new A.dot(c1,r,d0)
o=null
a9=A.kZl()
n=a9
m=new A.dop(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.SL()
a6=!new B.A(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.SL()),$async$xl)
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
h=o==null?null:B.SL().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_d[B.e6(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jz[B.z(b0)-1]
b4=C.h.q(B.u(b0))
b5=B.dB(b0)<=9?" 0":" "
b6=C.h.q(B.dB(b0))
b7=B.ew(b0)<=9?":0":":"
b8=C.h.q(B.ew(b0))
b9=B.x0(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x0(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.SL().c
e=null
if(f!=null){e=f
J.bn(i,"if-none-match",e)}i=i}w=14
return B.e(p.$1$additionalHeaders(i),$async$xl)
case 14:d=d5
k=d.a
j=d.b
w=!l&&o!=null&&j.b===304?15:16
break
case 15:a0=B.eP()
t=18
c8=a0
w=21
return B.e(c3.$1(B.SL()),$async$xl)
case 21:c8.sm_(d5)
t=4
w=20
break
case 18:t=17
c5=s.pop()
l=!0
w=22
return B.e(p.$0(),$async$xl)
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
return B.e(c3.$1(k),$async$xl)
case 25:i=d5
u=i
w=1
break
case 24:i=J.aJ(k)
if(i===0){i=B.kwN(j.b,c1.a)
throw B.J(i)}c2.$0()
t=27
w=30
return B.e(c3.$1(k),$async$xl)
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
B.Uk(new B.aeE("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
return B.e(c3.$1($.kmy()),$async$xl)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.TV?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kmy()),$async$xl)
case 40:u=d5
w=1
break
case 39:if(d2||r.b==null)throw c7
u=r.xl(c9,d0,d1,!0)
w=1
break
w=36
break
case 37:c2.$0()
if(d2||r.b==null)throw c7
u=r.xl(c9,d0,d1,!0)
w=1
break
case 36:case 32:w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$xl,v)},
I5(d){return new B.ip(this,x.ap)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.VB&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.doy.prototype={
b7X(d,e,f){var w=this,v=w.dD1(e.c,d,e),u=w.bXU(d,e)
return new A.VB(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bC(0)
u.c6X()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e_F.prototype={}
A.bq0.prototype={
gLi(){return D.bPI}}
A.asm.prototype={
rA(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asm(w.bEg(0,new B.mT(v.a-e,v.b-e,u)).bEg(0,new B.mT(t.a+e,t.b+e,u)),this.a)},
dwG(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bq0(this.a)
w=x.D
v=v.b
return new A.asm(A.d8O(new B.mT(Math.max(t,d),u.b,w),new B.mT(Math.min(v.a,e),v.b,w)),this.a)},
dwH(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bq0(this.a)
w=x.D
v=v.b
return new A.asm(A.d8O(new B.mT(u.a,Math.max(t,d),w),new B.mT(v.a,Math.min(v.b,e),w)),this.a)},
aBB(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cKg(C.h.ds(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aBB(0,e,!1)},
gLi(){return new B.iK(this.djV(),x.bz)},
djV(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLi(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.uf(r,n,q),1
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
A.bId.prototype={
b_h(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aJy(g==null?d.e:g,f)
u=d.yp(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kt9(B.uY(w.ba(0,v.L7(0,C.ab)),w.aO(0,v.L7(0,C.ab))),this.a,f)},
bA7(d,e){return this.b_h(d,null,e,null)}}
A.aj3.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.aj3&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bIe.prototype={
bZ9(d,e){return this.d.b8(0,e,new A.e_G(this,d,e))}}
A.Hb.prototype={
ga2K(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.Vn.prototype={
cld(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiu(),m=o.e,l=o.MW(new B.ad(n.a,n.d),m)
n=o.gaiu()
w=o.MW(new B.ad(n.c,n.b),m)
v=o.aJx(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kdP(t,q,r,u)}p=o.MW(o.gaiu().gea(),m)
n=o.gaiu()
return A.l5i(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.l5N(w.f,w.r):v},
gaGg(){var w=this,v=w.z
return v==null?w.z=w.yp(w.d,w.e).ba(0,w.gab(0).pq(C.ab)):v},
dKu(d){var w=this
if(d.G(0,w.r))return w
return A.dgV(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dKw(d){var w=this
if(d===w.f)return w
return A.dgV(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dKv(d){var w=this
if(D.OC===w.a)return w
return A.dgV(w.d,D.OC,null,null,w.r,w.f,w.w,w.e)},
bMm(d,e){var w=this,v=w.cdQ(d)
return A.dgV(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
cdQ(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.tY(d.a,w)},
yp(d,e){var w=e==null?this.e:e
return this.a.Sd(d,w)},
aiC(d){return this.yp(d,null)},
MW(d,e){var w=e==null?this.e:e
return this.a.bIm(d,w)},
ajp(d){return this.MW(d,null)},
aJx(d){var w=this,v=d==null,u=w.yp(D.aKT,v?w.e:d)
return 2*Math.abs(w.yp(D.aeu,v?w.e:d).a-u.a)},
b8K(){return this.aJx(null)},
aJy(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiu(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aJy(t,t)
w=u.gab(0).jg(0,v*2)}t=u.yp(u.d,t)
t=u.x=B.ayS(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bKD(d,e,f){var w=f?-1:1,v=B.lP(),u=d.a,t=d.b
v.jJ(u,t,0,1)
v.Ay(this.f*0.017453292519943295*w)
v.jJ(-u,-t,0,1)
return B.h7(v,e)},
bKC(d,e){return this.bKD(d,e,!0)},
bAz(d){return C.e.ah(d,-1/0,1/0)},
bIl(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.yp(w.d,u).aO(0,A.awv(d.ba(0,w.r.pq(C.ab)),w.f*0.017453292519943295)),s=w.aJx(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MW(new B.ad(r,t.b),v)},
ai1(d){return this.bIl(d,null)},
bES(d,e){var w=this,v=A.awv(d.ba(0,w.r.pq(C.ab)),w.f*0.017453292519943295).be(0,1-1/w.aJy(e,w.e))
return w.ajp(w.aiC(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.Vn&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cvZ.prototype={}
A.e9a.prototype={}
A.cw_.prototype={}
A.cUa.prototype={
dtl(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.cyh(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cUc(r,d),w),new A.cUd(d),v),v.j("ak.E"))
u=A.kfq(q)
t=o.ba(0,p).jg(0,2)
return d.bMm(d.MW(A.awv(u.gea().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
cyh(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.ba(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sd(r,u))}w=x._
l=B.E(new B.a1(l,new A.cUb(d),w),w.j("ak.E"))
q=A.kfq(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aR1.prototype={
gfZ(d){var w=this.a.b
return w},
gdW(){var w=this.a.a
return w==null?B.W(B.hd("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b3X(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdW().yp(d,e)
v=q.gdW().MW(q.gdW().bKC(w,w.ba(0,h)),e)}else v=d
u=q.gdW().bMm(v,q.gdW().bAz(e))
q.gfZ(0)
t=u.d.G(0,q.gdW().d)&&u.e===q.gdW().e
if(t)return!1
s=q.gdW()
t=q.a
q.cz(0,new A.a5a(u,t.b,t.c))
r=A.l5O(q.gdW(),f,g,s,i)
if(r!=null)q.ph(r)
q.gfZ(0)
return!0},
Mj(d,e,f,g){return this.b3X(d,e,f,null,C.ab,g)},
dAi(d,e,f,g,h){return this.b3X(d,e,f,null,g,h)},
bKE(d,e,f,g){var w,v,u=this
if(d===u.gdW().f)return!1
u.gfZ(0)
w=u.gdW().dKw(d)
u.gdW()
v=u.a
u.cz(0,new A.a5a(w,v.b,v.c))
u.ph(new A.bwn(f,g,u.gdW()))
return!0},
b5U(d,e,f){return this.bKE(d,e,null,f)},
dAd(d,e,f,g,h,i){return new B.c3g(this.b3X(d,e,!0,null,h,i),this.bKE(f,!0,null,i))},
c0M(d){var w,v=this
if(!d.G(0,D.bwq)&&!d.G(0,v.gdW().r)){w=v.a
v.cz(0,new A.a5a(v.gdW().dKu(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dKv(e)
if(o==null)o=A.kwe(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bgs(u)
if((w&2)===0)q.Js(D.a04)
if((w&16)!==0)q.Jr(D.a04)
t=q.bkn(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.ph(new A.aR7(D.a04,p.gdW()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.ph(new A.aR6(D.a04,p.gdW()))}p=$.iI.kU$
p===$&&B.c()
w=q.gb0D()
p.aiX(w)
p=$.iI.kU$
p===$&&B.c()
p.aAn(w)
if(!D.r6.G(0,D.r6)){q.bhD()
q.bmM()}}r.cz(0,new A.a5a(o,e,r.a.c))},
ph(d){var w,v=d.a
if(v===D.ajv&&d instanceof A.aR5){w=this.x
w===$&&B.c()
if(w.y){w.Jr(v)
w.Js(v)}}this.gfZ(0)
this.w.L(0,d)},
cAu(){},
F(){this.w.bC(0)
var w=this.a.c
if(w!=null)w.F()
this.ka()}}
A.a5a.prototype={}
A.adZ.prototype={
i0(d){return this.w!==d.w},
a2o(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.alA)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cUv.prototype={}
A.alA.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cFH.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cFF.prototype={}
A.buS.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.buS)if(this.a===e.a)w=D.r6.G(0,D.r6)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lyp(),C.bL,C.d3,5,D.r6,C.d,C.d,C.d,C.d,C.d)}}
A.bvs.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8q,C.yS,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bvs
else w=!0
return w}}
A.avH.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.avH)if(D.SX.G(0,D.SX))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cV([D.OC,D.SX,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRq,null,!1,this.dx,C.ka])}}
A.aOp.prototype={
N(){return new A.bV3(null,null,null)}}
A.bV3.prototype={
ap(){this.c97()
this.d3m()
$.bv.T$.push(new A.fAW(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cm(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.c98()},
D(d){var w,v=this,u=null
v.NP(d)
v.a.toString
w=B.a([B.W_(0,B.PB(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Ch(B.lN(new A.fAV(v,B.I8(new B.jd(C.dY,u,C.ew,C.v,w,u),C.v,u))),u)},
db5(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdW()
if(u.c0M(new B.b0(d.b,d.d))){v=this.e.gdW()
$.bv.T$.push(new A.fAT(this,w,v,d))}},
gFk(){this.a.toString
return!1},
d3m(){var w=null,v=this.a.d,u=A.kwe(v),t=B.ff(w,w,w,1,w,this)
v=new A.aR1(new B.mV(w,w,x.f2),new A.a5a(u,v,t),$.a2())
t.fO()
t.hN$.L(0,v.gcAt())
this.e=v}}
A.beq.prototype={
ap(){this.aw()
this.a.toString},
nc(){var w=this.oo$
if(w!=null){w.bo()
w.ka()
this.oo$=null}this.x7()}}
A.ber.prototype={
e4(){this.fg()
this.fd()
this.lF()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.gls())
w.dD$=null
w.ai()}}
A.buQ.prototype={
bEg(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.buQ(new B.mT(Math.min(w,v.a),Math.min(u,v.b),t),new B.mT(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dpR.prototype={
b8g(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dpS(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tM.MU(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cnN.prototype={
bA(){var w=this.c57(),v=this.r.bA()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cnM.prototype={
bA(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cVm.prototype={
bA(){var w=D.bPe.bA()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bw3.prototype={
bA(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bEC.prototype={
lc(d,e){return this.c_e(0,e)},
c_e(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$lc=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aXv(b3.a0o(),B.a([],x.b5),B.aH(x.er),new A.bsD(new B.dm(new B.c9($.cp,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQe()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQe()
if(j==null)j=x.x.a(j)
j.nn(new A.dM1(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.la2(f)
throw B.J(a2)}a2=J.kXX(b0)
l=null
if(m){l=b3.gQe()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQe()
a4=A.kY0(g,f,j==null?d.a(j):j)}else a4=A.lbx(g,f)
a3=b3.gaBE()
a4.anA()
a4.c=a3
a4.anA()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.anA()
a4.f=a3
a4.anA()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("F_<1>")
a6=new B.F_(a3,a5)
a7=new B.F_(a3,a5)
a2.a.adz(a6.gqi(a6),new B.F_(a3,a5).gBT(),a7.geQ(a7),!0)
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
A.a64(a2,a3)
if(a1.b(A.a64(a2,a3)))a2=A.a64(a2,a3)
else{A.a64(a2,a3)
A.a64(a2,a3)
A.a64(a2,a3)
a5=new B.c9($.cp,a0)
A.a64(a2,a3)
a5.a=8
a5.c=A.a64(a2,a3)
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
A.a63(a2)
if(a1.b(A.a63(a2)))a2=A.a63(a2)
else{A.a63(a2)
A.a63(a2)
A.a63(a2)
a3=new B.c9($.cp,a0)
A.a63(a2)
a3.a=8
a3.c=A.a63(a2)
a2=a3}w=22
return B.e(a2,$async$lc)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.hs(new A.dM2(),null,null,null).b4(0).hg(new A.dM3())
case 18:w=23
return B.e(B.A8(A.kE_(q),null,i),$async$lc)
case 23:a2=new B.c9($.cp,k)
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
A.bH0.prototype={
a0o(){this.aKA()
var w=this.x
return new B.Pn(new B.kS(w,B.Y(w).j("kS<1>")))}}
A.biY.prototype={
gQe(){return this.CW}}
A.bMN.prototype={}
A.tY.prototype={
bA(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z1(w,null).m(this.a)+", longitude:"+B.z1(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.tY&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(uf)","bF(kdH)","bF(Q8)","~(aAI)","C(aj9)","Q(w2)","~(zN)","w2(uf)","~(WP)","ako(C)","~(GU)","~(xT)","~(ahH)","~(ahI)","~(a30)","~(au,en)","~(JH)","xN(kK,qV)","~([@])","~(@)","~(Ek)","Q(qV)","akp()","~(GS)","~(wO,Q)","~(au,en?)","~({evictImageFromCache:Q})","~(au?)","qG(Q8)","C(kdH)","C(Q8)","~(VX)","~(MU)","dq(r)","~(Hb)","~(w2,au,en?)","Hb(qW)","~(GT)","JN(aj3)","r(JN,JN)","~(uf)","r(w2,w2)","~(Hb,mv<Hb>)","ad(tY)","ae_(B,bY)","adZ(B,avH,Vn)","ame<0^>(eU<0^>,eU<0^>)<de>","aEz(eU<ad>,eU<ad>)","C(C,Vn)","Q(ZO)","Q(au,en)","uf(w2)"])
A.joq.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jRx.prototype={
$1(d){return d.a},
$S:z+6}
A.jRy.prototype={
$1(d){return d.a},
$S:z+6}
A.jRz.prototype={
$1(d){return d.b},
$S:z+6}
A.jRA.prototype={
$1(d){return d.b},
$S:z+6}
A.iRo.prototype={
$1(d){return J.G(J.o(d,"id"),this.a)},
$S:2}
A.iRp.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iRr.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iRs.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iRn.prototype={
$1(d){var w=null
return B.bd(B.a([B.am(!1,C.a0,w,w,!0,w,w,new A.iRl(d),w,w),B.aY(C.fN,w,new A.iRm(d),w)],x.p),w,w,w,D.lpM)},
$S:6}
A.iRl.prototype={
$0(){B.a3(this.a,!1).V(!1)
return null},
$S:0}
A.iRm.prototype={
$0(){B.a3(this.a,!1).V(!0)
return null},
$S:0}
A.iRq.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iRy.prototype={
$1(d){var w=this.a
return w.k(new A.iRx(w,d))},
$S:5}
A.iRx.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iRz.prototype={
$1(d){return this.a.k(new A.iRw())},
$S:3}
A.iRw.prototype={
$0(){},
$S:0}
A.iRA.prototype={
$1(d){var w=this.a
return w.k(new A.iRv(w,d))},
$S:5514}
A.iRv.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iRB.prototype={
$0(){var w=this.a
return w.k(new A.iRu(w,this.b))},
$S:0}
A.iRu.prototype={
$0(){return C.b.ck(this.a.ay,this.b)},
$S:0}
A.iRC.prototype={
$0(){var w=this.a
return w.k(new A.iRt(w))},
$S:0}
A.iRt.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.M,v),t=new B.Z(C.M,v)
v=new B.Z(C.M,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.bar(u,t,v))},
$S:0}
A.i_x.prototype={
$0(){var w=this.a
return w.k(new A.i_w(w))},
$S:0}
A.i_w.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i_A.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5515}
A.iRE.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iRF.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iRL.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iRM.prototype={
$1(d){var w=this.a
return w.k(new A.iRK(w,d))},
$S:631}
A.iRK.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iRN.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.bz(v).a)}t.as=u
if(t.c!=null)t.k(new A.iRJ())},
$S:136}
A.iRJ.prototype={
$0(){},
$S:0}
A.iRO.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iRG.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iRH.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iRI.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iRD.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iRR.prototype={
$1(d){var w=this.a
return w.k(new A.iRQ(w,d))},
$S:5}
A.iRQ.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iRS.prototype={
$0(){var w=this.a
return w.k(new A.iRP(w))},
$S:0}
A.iRP.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cWd.prototype={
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
A.cWe.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pr(d,e)},
$S:70}
A.dX5.prototype={
$0(){return this.a.d6u(this.b)},
$S:0}
A.dX4.prototype={
$1(d){return d.ga0O()},
$S(){return this.a.$ti.j("Q(Cv<1>)")}}
A.dCJ.prototype={
$1(d){var w,v,u=this,t=u.a.a1y(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c3()>v/2)s-=v
else if(s-w.c3()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:835}
A.dhn.prototype={
$0(){},
$S:0}
A.dgY.prototype={
$0(){return B.WQ(this.a,-1,null)},
$S:527}
A.dgZ.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaid()
d.T=u
d.aL=w.gcDT()
d.aP=v.gES()
d.bj=v.gb4t()
d.bn=u},
$S:528}
A.dh_.prototype={
$0(){return B.adP(this.a,null,null)},
$S:568}
A.dh0.prototype={
$1(d){d.p2=this.a.d.gCu()},
$S:569}
A.dh1.prototype={
$0(){return B.ead(this.a,null)},
$S:541}
A.dh2.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dgX()},
$S:542}
A.dgX.prototype={
$1(d){},
$S:74}
A.dh3.prototype={
$0(){return B.aPk(this.a,null)},
$S:570}
A.dh4.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dgW()},
$S:571}
A.dgW.prototype={
$1(d){},
$S:74}
A.dh5.prototype={
$0(){return B.kz3(this.a,null)},
$S:1396}
A.dh6.prototype={
$1(d){var w=this.a
d.ax=w.gcEU()
d.ay=w.gcEW()
d.ch=w.gcES()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1398}
A.dhm.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdW()
w=d.gAN()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdW().bES(d.gj9(),v)
t.Js(D.a05)
t.Jr(D.a05)
t.a.d.Mj(u,v,!0,D.a05)},
$S:572}
A.dhj.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.ho(0)
return}w=new A.dhl(d,this.a,f)
d.fO()
d.hN$.L(0,w)
f.sR(0,!0)
e.bT(new A.dhk(d,w,f),x.P)},
$S:5516}
A.dhl.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.ho(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.dhk.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dhg.prototype={
$0(){var w,v=this.a.gP2(),u=this.b.a
A:{C.an3.G(0,u)
C.amX.G(0,u)
C.an2.G(0,u)
C.amY.G(0,u)
w=C.FA.G(0,u)
if(w){w=C.FA
break A}w=C.Fy.G(0,u)
if(w){w=C.Fy
break A}w=C.Fz.G(0,u)
if(w){w=C.Fz
break A}w=C.Fx.G(0,u)
if(w){w=C.Fx
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:889}
A.dhh.prototype={
$0(){var w=this.a.gaSO().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:889}
A.dhi.prototype={
$0(){var w=this.a.gaSN().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:889}
A.dhc.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kfN(new B.bH(d,w),1,w.j("F.E")).I(0,A.kCe(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dhe(f,g),g.j("eU<0>"))
w=new A.dhd(e,v)
v.b1(0,w)
return new A.dhf(v,w)},
$S:5518}
A.dhe.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kCe(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qG,dG<0>,eU<0>,qG,dG<0>))")}}
A.dhd.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dhf.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dh9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzL(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjS()).be(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.be(0,5)
m=l.a.d
k=m.gdW()
v=m.gdW()
u=m.gdW()
t=v.d
s=v.e
r=v.yp(t,s).ba(0,v.r.pq(C.ab))
q=v.a
p=q.Sd(u.d,s)
o=q.Sd(t,s)
v=(v.f!==0?v.bKD(o,p,!1):p).ba(0,r).aO(0,w)
n=k.r.pq(C.ab).ba(0,v)
v=k.a
u=k.e
o=v.Sd(k.d,u)
p=o.ba(0,n)
m.Mj(v.bIm(k.f!==0?k.bKC(o,p):p,u),l.a.d.gdW().e,!0,D.a06)},
$S:272}
A.dha.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mj(w.gdW().d,w.gdW().e+v,!0,D.a06)},
$S:982}
A.dhb.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b5U(w.gdW().f+v,!0,D.a06)},
$S:982}
A.dh8.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.ff(t,C.lc,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.ff(t,C.a8q,C.yS,1,t,s)
w.fO()
q=w.jd$
q.b=!0
q.a.push(new A.dh7(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kR<dw.T>")
return new B.c53([new B.dv(w,new B.kR(new B.nK(C.nJ),u,s),s.j("dv<dw.T>")),w,u,new B.dv(r,v,q.j("dv<dw.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qG,dG<0>,eU<0>,qG,dG<0>)(0)")}}
A.dh7.prototype={
$1(d){if(d.gvy())this.a.dZ(0)
if(d===C.dI)this.a.a1Q(0)},
$S:69}
A.ivJ.prototype={
$1(d){return d instanceof B.Nr},
$S:67}
A.hnE.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.J(B.ii("All markers must have finite `point`s"))
return this.b.b56(w)},
$S:835}
A.hnF.prototype={
$0(){return new B.iK(this.bOA(),x.Q)},
bOA(){var w=this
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
a2=new A.hnG(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5520}
A.hnG.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q1(B.uY(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).ba(0,t.w)
r=t.x
t.a.a.toString
return B.n8(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5521}
A.hHO.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8g(o.b.b,d).a
v=o.c.b
if(!n.bza(w,v))return D.a4U
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kJj(s,t,q.a,q.b,p.a,p.b)<=m)return D.a4S}return D.a4T},
$S:z+11}
A.hHQ.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b1Q$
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
A.hHP.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8g(n.c.b,d).a
v=B.eP()
l=n.d
v.sm_(l.b)
if(!m.bza(w,v.c3()))return D.a4U
u=l.gbKa()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c3()
r=D.Ha.G(0,D.Ha)
$.bU()
q=B.cj()
q.c=v.c3()
q.d=C.vd
q.e=C.Gd
q.b=C.da
q.a=C.jh
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dVy(w,!1,l,m,D.bk5,s)
o.cbD(m,!1,w,D.bk5,l,s)
o.dec(p)}return D.a4T},
$S:z+11}
A.hHL.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hHM.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hHK.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hHN.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cRL.prototype={
$0(){if(++this.a.a>30)throw B.J(B.Bm("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dCI.prototype={
$1(d){return B.W(B.jo("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5522}
A.dVz.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bj9(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jP(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iyY.prototype={
$0(){},
$S:0}
A.iyZ.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjG(u)
return B.kfn(C.aa,w,w,w,w,C.oG,C.au1,w,u,!1,!1,!1,v.a.c.b,C.q6,1,w)},
$S:5523}
A.edF.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bXo(t)
r.toString
u=u.b
w=C.e.f7(s.Sd(new A.tY(0,-180),t).a/u)
v=C.e.f3(s.Sd(new A.tY(0,180),t).a/u)
return new A.akp(A.kt9(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e_v.prototype={
$1(d){return null},
$S:z+3}
A.e_u.prototype={
$1(d){return B.ff(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e_y.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e_x.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e_D.prototype={
$1(d){this.b.dKr(new A.e_z(this.a))},
$S:z+3}
A.e_z.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.ff(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e_C.prototype={
$1(d){var w=this.a
this.b.a2C(new A.e_A(w),new A.e_B(w))},
$S:z+4}
A.e_B.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e_A.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e_t.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e_s.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A1(0,0).bT(new A.e_r(w),x.P)},
$S:z+4}
A.e_r.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e_w.prototype={
$1(d){B.a6u().$1(J.cb(d))
return!1},
$S:695}
A.e_m.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e_n.prototype={
$1(d){return d.e},
$S:z+53}
A.e_o.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e_l.prototype={
$1(d){return d.Q&&this.a!==D.Cn},
$S:z+7}
A.e_j.prototype={
$1(d){return!0},
$S:z+7}
A.e_k.prototype={
$1(d){return!0},
$S:z+7}
A.e_q.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iyX.prototype={
$1(d){return new A.Hb(d)},
$S:z+38}
A.iyU.prototype={
$1(d){return this.a.bgJ(d,!1,this.b)},
$S:z+9}
A.iyV.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.bZ9(w.e,u.c)
w=w.gaGg()
t.a.toString
return new A.JN(v,null,s,w,u,new A.aYj(v,u))},
$S:z+40}
A.iyW.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iyO.prototype={
$1(d){if(this.b)this.a.cXa(d)},
$S:z+42}
A.iyP.prototype={
$1(d){return this.a.bgJ(d,this.c,this.b)},
$S:z+9}
A.iyQ.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kf3(d.e).ba(0,w).gzL(),A.kf3(e.e).ba(0,w).gzL())},
$S:z+43}
A.iyS.prototype={
$1(d){this.a.br5()},
$S:z+3}
A.iyR.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.h0(new B.dq(15e4),w.gcXb())},
$S:z+4}
A.iyT.prototype={
$0(){},
$S:0}
A.e_E.prototype={
$1(d){var w,v=d.ou(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.J(B.cM("Missing value for placeholder: {"+B.d(d.ou(1))+"}",null))},
$S:80}
A.jhu.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.an(s)
v=B.ci(s)
r.d.pr(w,v)
J.kb6(r.e.c3())
return}},
$S:679}
A.jhv.prototype={
$0(){var w=this.a
w.bC(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dov.prototype={
$1(d){this.a.bC(0)
return null},
$S:1238}
A.dow.prototype={
$1(d){this.a.bC(0)
return null},
$S:111}
A.dox.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A_("URL",v.a,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,u),B.A_("Fallback URL",v.b,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,u),B.A_("Current provider",this.b,!0,C.kJ,w,w,w,C.is,!1,!0,!0,C.vH,w,x.fK)],x.bw)},
$S:158}
A.dor.prototype={
$0(){return B.qz(new A.dos(this.a))},
$S:0}
A.dos.prototype={
$0(){var w=$.uT.EB$
w===$&&B.c()
return w.aD7(this.a)},
$S:0}
A.doq.prototype={
$1(d){return B.auD(d).bT(this.a,x.E)},
$S:5524}
A.dot.prototype={
bN0(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.kbj("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.lc(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lsB(s,new A.dou(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c2x(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bN0(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5525}
A.dou.prototype={
$2(d,e){this.a.a.L(0,new A.ID(d,e))
return null},
$S:5526}
A.dop.prototype={
$2$bytes$headers(d,e){return},
$S:5527}
A.cKg.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5528}
A.e_G.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:128}
A.e_H.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRa||w instanceof A.aR9||w instanceof A.aR4))e.a.pe(0,d)},
$S:z+44}
A.cUc.prototype={
$1(d){return this.b.yp(d,this.a.a)},
$S:z+45}
A.cUd.prototype={
$1(d){return A.awv(d,-(this.a.f*0.017453292519943295))},
$S:328}
A.cUb.prototype={
$1(d){return A.awv(d,-(this.a.f*0.017453292519943295))},
$S:328}
A.fAW.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fAV.prototype={
$2(d,e){var w,v=this.a
v.db5(e)
w=v.e
w===$&&B.c()
return new A.ae_(new A.fAU(v,this.b),w,null)},
$S:z+46}
A.fAU.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.adZ(new A.cUv(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fAT.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.ph(new A.bwm(D.i_Q,this.c))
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
t=s.dtl(w.gdW())
w.dAi(t.d,t.e,!1,C.ab,D.ajv)}}},
$S:17}
A.dpS.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OF.b8J(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eP(),h=B.eP()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tM.MU(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C_(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c3()},
$S:128}
A.dM1.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dM2.prototype={
$1(d){},
$S:679}
A.dM3.prototype={
$1(d){},
$S:41};(function aliases(){var w=A.b5M.prototype
w.c7z=w.F
w=A.bqy.prototype
w.c4p=w.bP
w=A.a2A.prototype
w.c5A=w.D
w=A.bfi.prototype
w.ca3=w.F
w=A.bIc.prototype
w.c6X=w.F
w=A.beq.prototype
w.c97=w.ap
w=A.ber.prototype
w.c98=w.F
w=A.bw3.prototype
w.c57=w.bA})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bdK.prototype,"gddb","Ze",1)
v(o,"gdda","aem",1)
w(o,"gcVI","abq",1)
v(o=A.bdL.prototype,"gddc","aeo",1)
u(o,"gcQo","cQp",22)
w(o,"gcvX","a7v",1)
w(o=A.aXv.prototype,"gd6B","d6C",0)
w(o,"gd6D","d6E",0)
w(o,"gd6F","d6G",0)
u(o,"gd6v","d6w",29)
t(o,"gd6z","d6A",17)
w(o,"gd6x","d6y",0)
s(A,"lA_",2,null,["$1$2","$2"],["kCn",function(d,e){return A.kCn(d,e,x.C)}],48,0)
r(A,"lA0","lg9",49)
u(A.alN.prototype,"gbo9","cMq",8)
w(o=A.aRb.prototype,"gbIA","dBm",0)
u(o,"gb0D","doa",23)
u(o,"gcQe","cQf",25)
u(o,"gcQm","cQn",12)
u(o,"gcQc","cQd",33)
u(o,"gcQg","cQh",34)
u(o,"gcQi","cQj",39)
u(o,"gcQk","cQl",13)
u(o,"gcEU","cEV",14)
u(o,"gcEW","cEX",15)
u(o,"gcES","cET",16)
u(o,"gcMo","cMp",5)
u(o,"gcF5","cF6",5)
u(o,"gcCF","cCG",5)
u(o,"gcBp","cBq",5)
u(o,"gcr9","cra",8)
w(o,"gcBr","cBs",0)
u(o,"gcDT","cDU",18)
w(o,"gcBO","cBP",0)
w(o,"gd_9","awS",0)
u(o,"gcwy","cwz",8)
t(o,"gcPY","cPZ",19)
q(o=A.bbX.prototype,"gd6b",0,0,function(){return[null]},["$1","$0"],["buG","buF"],20,0,0)
u(o,"gcWl","cWm",21)
u(o,"gcR_","cR0",10)
w(o=A.bC3.prototype,"gES","dBG",0)
w(o,"gb4t","b4u",0)
w(o,"gCu","dBl",0)
u(o,"gaid","Sv",10)
w(A.bcg.prototype,"gbpv","cR8",0)
u(o=A.akp.prototype,"gddj","ddk",2)
u(o,"gddl","ddm",2)
u(o,"gddn","ddo",2)
t(o=A.w2.prototype,"gcPU","cPV",26)
t(o,"gcPT","bpl",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b12","F"],28,0,0)
u(o=A.bcf.prototype,"gcRb","cRc",36)
q(o,"gcR9",0,3,null,["$3"],["cRa"],37,0,0)
w(o,"gcXb","br5",0)
w(o=A.aR1.prototype,"gcAt","cAu",0)
w(o,"gix","F",0)
r(A,"lyp","kvr",50)
p(A,"m7I","a63",51)
r(A,"m7J","a64",52)
p(A,"m7H","kE_",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.au,[A.aj9,A.bar,A.bsD,A.aMO,A.aBZ,A.aXv,A.bWP,A.cEL,A.dCH,A.iEx,A.aQw,A.qW,A.alN,A.bC3,A.aAI,A.bwr,A.b7e,A.beX,A.bqy,A.aPc,A.btq,A.a2A,A.hGj,A.eaA,A.bH9,A.e_f,A.e_g,A.bIb,A.e_h,A.e_i,A.e_p,A.bIc,A.bPc,A.cKe,A.e_F,A.bId,A.aj3,A.bIe,A.Hb,A.Vn,A.cvZ,A.cw_,A.a5a,A.cUv,A.cFF,A.buS,A.bvs,A.avH,A.buQ,A.dpR,A.bw3,A.cnM,A.cVm,A.tY])
u(B.mM,[A.joq,A.jRx,A.jRy,A.jRz,A.jRA,A.iRo,A.iRn,A.iRy,A.iRz,A.iRA,A.i_A,A.iRM,A.iRN,A.iRD,A.iRR,A.cWd,A.dX4,A.dCJ,A.dgZ,A.dh0,A.dh2,A.dgX,A.dh4,A.dgW,A.dh6,A.dhm,A.dhj,A.dhk,A.dhc,A.dh9,A.dha,A.dhb,A.dh8,A.dh7,A.ivJ,A.hnE,A.hnG,A.hHO,A.hHP,A.dCI,A.e_v,A.e_u,A.e_y,A.e_x,A.e_D,A.e_z,A.e_C,A.e_B,A.e_A,A.e_t,A.e_s,A.e_r,A.e_w,A.e_m,A.e_n,A.e_o,A.e_l,A.e_j,A.e_k,A.e_q,A.iyX,A.iyU,A.iyV,A.iyO,A.iyP,A.iyS,A.iyR,A.e_E,A.jhu,A.dov,A.dow,A.doq,A.dot,A.dop,A.cKg,A.cUc,A.cUd,A.cUb,A.fAW,A.fAU,A.fAT,A.dM2,A.dM3])
u(B.tO,[A.a4q,A.a4r])
u(B.uz,[A.bdK,A.bdL])
u(B.oX,[A.iRp,A.iRr,A.iRs,A.iRl,A.iRm,A.iRq,A.iRx,A.iRw,A.iRv,A.iRB,A.iRu,A.iRC,A.iRt,A.i_x,A.i_w,A.iRE,A.iRF,A.iRL,A.iRK,A.iRJ,A.iRO,A.iRG,A.iRH,A.iRI,A.iRQ,A.iRS,A.iRP,A.dX5,A.dhn,A.dgY,A.dh_,A.dh1,A.dh3,A.dh5,A.dhl,A.dhg,A.dhh,A.dhi,A.dhd,A.dhf,A.hnF,A.hHQ,A.hHL,A.hHM,A.hHK,A.hHN,A.cRL,A.dVz,A.iyY,A.edF,A.iyT,A.jhv,A.dox,A.dor,A.dos,A.e_G,A.dpS,A.dM1])
u(B.U,[A.azg,A.ae_,A.aTL,A.aRe,A.bCj,A.JN,A.aYk,A.aOp])
u(B.ac,[A.c6z,A.b5M,A.bbX,A.bYR,A.beS,A.bcg,A.bfi,A.beq])
u(B.a_t,[A.c6E,A.beT])
u(B.qL,[A.cWe,A.dhe,A.iyZ,A.iyW,A.iyQ,A.dou,A.e_H,A.fAV])
t(A.ID,A.bWP)
t(A.cEM,A.cEL)
t(A.cQk,A.cEM)
t(A.dW2,A.dCH)
t(A.aQx,B.dG)
u(B.alx,[A.u1,A.ako,A.dsF,A.bEB,A.cQT,A.alA,A.cFH])
u(A.qW,[A.bwp,A.aRa,A.aR9,A.aR4,A.avG,A.aR6,A.bwk,A.bwl,A.aR3,A.bwi,A.aR2,A.aR8,A.aR7])
u(A.bwp,[A.aR5,A.bwj,A.bwh,A.bwo,A.bwn,A.bwm])
u(B.a8N,[A.beO,A.cem,A.bey])
t(A.ame,A.beO)
t(A.aEz,A.cem)
t(A.b4C,A.bey)
t(A.aRb,A.b5M)
u(B.aw,[A.bFY,A.avS])
t(A.beU,A.beT)
t(A.b7d,A.beU)
t(A.agj,A.b7e)
t(A.agk,A.bCj)
t(A.b7c,A.beS)
t(A.EW,A.beX)
t(A.dVy,A.hGj)
t(A.edE,A.e_f)
t(A.akp,A.e_g)
t(A.uf,B.mT)
t(A.Q8,A.e_h)
t(A.w2,B.rk)
t(A.aYj,B.C2)
t(A.bcf,A.bfi)
t(A.cv8,A.bPc)
t(A.hBm,B.aqk)
t(A.VB,B.uL)
t(A.doy,A.bIc)
u(A.e_F,[A.bq0,A.asm])
t(A.e9a,A.cvZ)
t(A.cUa,A.cw_)
t(A.aR1,B.f_)
t(A.adZ,B.wP)
t(A.ber,A.beq)
t(A.bV3,A.ber)
t(A.cnN,A.bw3)
t(A.bEC,B.aq4)
t(A.bH0,B.aJN)
t(A.bMN,A.bH0)
t(A.biY,A.bMN)
w(A.bWP,B.dJ)
v(A.b5M,B.m1)
w(A.bey,A.alN)
w(A.beO,A.alN)
w(A.cem,A.alN)
w(A.b7e,A.aPc)
v(A.beS,A.a2A)
w(A.beT,A.btq)
w(A.beU,A.bqy)
w(A.beX,A.aPc)
v(A.bfi,B.m1)
w(A.bPc,A.cKe)
v(A.beq,B.Lb)
v(A.ber,B.m1)
w(A.bMN,B.Zf)})()
B.pl(b.typeUniverse,JSON.parse('{"azg":{"U":[],"q":[],"w":[]},"a4q":{"U":[],"q":[],"w":[]},"bdK":{"ac":["a4q"]},"c6z":{"ac":["azg"]},"c6E":{"cG":[]},"a4r":{"U":[],"q":[],"w":[]},"bdL":{"ac":["a4r"]},"aMO":{"dLL":["0&"]},"aBZ":{"dLL":["1"]},"aQx":{"dG":["tY"],"dw":["tY"],"dw.T":"tY","dG.T":"tY"},"bwp":{"qW":[]},"aRa":{"qW":[]},"aR9":{"qW":[]},"aR4":{"qW":[]},"aR5":{"qW":[]},"avG":{"qW":[]},"aR6":{"qW":[]},"bwj":{"qW":[]},"bwk":{"qW":[]},"bwl":{"qW":[]},"aR3":{"qW":[]},"bwh":{"qW":[]},"bwo":{"qW":[]},"bwi":{"qW":[]},"aR2":{"qW":[]},"bwn":{"qW":[]},"aR8":{"qW":[]},"aR7":{"qW":[]},"bwm":{"qW":[]},"ame":{"eU":["1"],"cG":[]},"aEz":{"eU":["ad"],"cG":[]},"ae_":{"U":[],"q":[],"w":[]},"b4C":{"eU":["1"],"cG":[]},"aRb":{"ac":["ae_"]},"aTL":{"U":[],"q":[],"w":[]},"bbX":{"ac":["aTL"]},"bFY":{"aw":[],"q":[],"w":[]},"aRe":{"U":[],"q":[],"w":[]},"bYR":{"ac":["aRe"]},"agk":{"U":[],"q":[],"w":[]},"b7d":{"btq":["1","EW<1>"],"cG":[]},"b7c":{"a2A":["EW<1>","agj<1>","agk<1>"],"ac":["agk<1>"],"a2A.0":"EW<1>"},"bCj":{"U":[],"q":[],"w":[]},"avS":{"aw":[],"q":[],"w":[]},"JN":{"U":[],"q":[],"w":[]},"bcg":{"ac":["JN"]},"uf":{"mT":["r"],"mT.T":"r"},"w2":{"cG":[]},"aYj":{"C2":[],"pb":[]},"aYk":{"U":[],"q":[],"w":[]},"bcf":{"ac":["aYk"]},"VB":{"uL":["VB"],"uL.T":"VB"},"aR1":{"f_":["a5a"],"cG":[]},"adZ":{"wP":["alA"],"ex":[],"eg":[],"q":[],"w":[],"wP.T":"alA"},"aOp":{"U":[],"q":[],"w":[]},"bV3":{"ac":["aOp"]},"bEC":{"a8C":[]},"biY":{"Zf":[]}}'))
B.kht(b.typeUniverse,JSON.parse('{"alN":1,"bey":1,"beO":1,"b7e":1,"beS":1,"beT":1,"beU":1,"beX":1,"aPc":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zf"),R:w("tL<C>"),F:w("b1<Li>"),e:w("cS<f?>"),E:w("tN"),r:w("aT<f>"),Y:w("cD"),d:w("bsD<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iV<DU>"),Z:w("iV<E7>"),c:w("iV<Js>"),f:w("iV<y7>"),b2:w("iV<CF>"),aI:w("a0y<kD>"),B:w("uI<~()>"),fA:w("ID"),bw:w("P<tb>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<tY>"),gL:w("P<h<r>>"),t:w("P<K<f,@>>"),ch:w("P<bwr>"),g:w("P<ad>"),ds:w("P<awR>"),v:w("P<mQ>"),h6:w("P<agj<au>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dLL<h<r>>>"),s:w("P<f>"),gM:w("P<uf>"),l:w("P<w2>"),eP:w("P<aj3>"),o:w("P<aj9>"),p:w("P<q>"),cM:w("P<bar>"),u:w("P<C>"),A:w("P<~(zN)>"),gG:w("aQx"),j:w("h<@>"),J:w("h<r>"),gY:w("adZ"),eO:w("K<@,@>"),_:w("a1<ad,ad>"),w:w("C5"),fK:w("VB"),P:w("bF"),U:w("VG"),X:w("e4<~(zN)>"),n:w("ad"),b:w("bL"),D:w("mT<r>"),ej:w("a2t"),d9:w("agk<au>"),cv:w("agj<au>"),cB:w("+bytes,response(h3,zf)"),fW:w("b0"),er:w("Cv<h<r>>"),fM:w("aXv<h<r>>"),da:w("zf"),N:w("f"),ap:w("ip<VB>"),aH:w("WP"),m:w("uf"),K:w("w2"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zn"),d_:w("f_<Q>"),dT:w("akp"),f2:w("mV<qW>"),gf:w("dm<h<@>>"),h:w("dm<~>"),ex:w("a4N"),gk:w("c9<h<@>>"),fg:w("c9<h3>"),ek:w("c9<Q>"),V:w("c9<~>"),q:w("yn"),f5:w("bbO<h3>"),Q:w("iK<El>"),bz:w("iK<uf>"),bf:w("iK<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("au?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.aua=new B.Ag(A.lA_(),B.aB("Ag<de>"))
D.bPe=new A.cnM()
D.lON=new A.cFH(1,"offset")
D.lOs=new A.cFF()
D.bPI=new B.uE(B.aB("uE<uf>"))
D.tM=new A.iEx()
D.lPB=new B.aZ(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OF=new A.dW2()
D.lPA=new B.p(-180,180)
D.OC=new A.cQk()
D.H7=new A.Q8()
D.bPS=new A.cVm()
D.r6=new A.bvs()
D.Ha=new A.bH9()
D.bRq=new A.e9a()
D.cBg=new B.bp(28,28,28,28)
D.Cn=new A.cQT(0,"none")
D.e0K=new B.ag(58492,"MaterialIcons",null,!1)
D.e3B=new B.ag(984557,"MaterialIcons",null,!1)
D.ebo=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeI=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eeJ=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ega=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ei6=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.ekD=new A.buS(9)
D.aKT=new A.tY(0,0)
D.aeu=new A.tY(0,180)
D.eFa=new A.tY(0,-180)
D.SX=new A.tY(50.5,30.51)
D.lrD=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bND=new B.cS(null,null,D.lrD,x.e)
D.kRj=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bNW=new B.cS("leve",null,D.kRj,x.e)
D.loQ=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bNv=new B.cS("moderada",null,D.loQ,x.e)
D.l1a=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOf=new B.cS("vigorosa",null,D.l1a,x.e)
D.h9v=w([D.bND,D.bNW,D.bNv,D.bOf],B.aB("P<cS<f?>>"))
D.hbD=w(["a","b","c"],x.s)
D.hlj=w([],x.o)
D.b1O=w([],x.L)
D.jdJ=new B.p(0,1)
D.jei=new B.p(1,0)
D.hL0=w([C.xL,D.jdJ,D.jei,C.bpf],B.aB("P<+(r,r)>"))
D.hXC=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajv=new A.u1(0,"mapController")
D.ajw=new A.u1(1,"tap")
D.a01=new A.u1(10,"onMultiFinger")
D.i_O=new A.u1(11,"multiFingerEnd")
D.a02=new A.u1(12,"flingAnimationController")
D.a03=new A.u1(13,"doubleTapZoomAnimationController")
D.a04=new A.u1(14,"interactiveFlagsChanged")
D.i_P=new A.u1(16,"custom")
D.a05=new A.u1(17,"scrollWheel")
D.i_Q=new A.u1(18,"nonRotatedSizeChange")
D.ajx=new A.u1(19,"cursorKeyboardRotation")
D.ajy=new A.u1(2,"secondaryTap")
D.a06=new A.u1(20,"keyboard")
D.ajz=new A.u1(3,"longPress")
D.bbv=new A.u1(4,"doubleTap")
D.bbw=new A.u1(5,"doubleTapHold")
D.bbx=new A.u1(6,"dragStart")
D.bby=new A.u1(7,"onDrag")
D.i_R=new A.u1(8,"dragEnd")
D.ajA=new A.u1(9,"multiFingerGestureStart")
D.bk5=new A.dsF(0,"none")
D.j9g=new B.mT(1,1,x.D)
D.k9k=new A.bEB(0,"disabled")
D.k9l=new A.bEB(1,"server")
D.ln1=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kox=new A.bFY(null)
D.bwq=new B.b0(-1/0,-1/0)
D.los=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.krB=new B.d5(D.los,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lvN=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.ksh=new B.d5(D.lvN,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kWV=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l1n=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lpM=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lwB=new A.bIb(!1,0)
D.a4S=new A.ako(0,"hit")
D.a4T=new A.ako(1,"visible")
D.a4U=new A.ako(2,"invisible")
D.ye=new A.alA(0,"camera")
D.lHD=new A.alA(1,"controller")})();(function staticFields(){$.krX=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lP8","kPs",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lP9","kmy",()=>B.kwK(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lPa","kPt",()=>{var u=B.aB("Hb")
return B.lhg(new A.e_H(),null,u,u)})
w($,"lKk","kNf",()=>B.d2([C.nh,C.ng,C.o2],B.aB("b_")))
v($,"ma0","kaU",()=>$.kPK())})()};
(a=>{a["3Xi8/8HHquNr8Ukw1pwzOfkhRZc="]=a.current})($__dart_deferred_initializers__);