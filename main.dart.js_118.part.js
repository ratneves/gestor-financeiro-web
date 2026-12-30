((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kDk(d){var w,v,u,t,s,r=null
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
return new A.ajm(v,u,s,w==null?r:w,r)},
kLs(d,e,f,g){var w=new A.jqZ(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lsi(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kLs(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kmH(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lxI(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a0(u*(d.length-1)/v)])
return w},
lEu(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a0((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lGy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b21
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jU8(),w).aV(0,C.jl)
u=new B.a1(d,new A.jU9(),w).aV(0,C.fu)
t=new B.a1(d,new A.jUa(),w).aV(0,C.jl)
s=new B.a1(d,new A.jUb(),w).aV(0,C.fu)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b21
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b8P(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajm:function ajm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jqZ:function jqZ(){},
jU8:function jU8(){},
jU9:function jU9(){},
jUa:function jUa(){},
jUb:function jUb(){},
kEm(d){return new A.a4F(d,null)},
lhS(){return new A.a4G(null)},
a4F:function a4F(d,e){this.d=d
this.a=e},
baR:function baR(d,e,f){this.a=d
this.b=e
this.c=f},
bea:function bea(d,e,f,g,h,i,j,k){var _=this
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
iTT:function iTT(d){this.a=d},
iTU:function iTU(d){this.a=d},
iTW:function iTW(d){this.a=d},
iTX:function iTX(d){this.a=d},
iTS:function iTS(){},
iTQ:function iTQ(d){this.a=d},
iTR:function iTR(d){this.a=d},
iTV:function iTV(d,e,f){this.a=d
this.b=e
this.c=f},
iU2:function iU2(d){this.a=d},
iU1:function iU1(d,e){this.a=d
this.b=e},
iU3:function iU3(d){this.a=d},
iU0:function iU0(){},
iU4:function iU4(d){this.a=d},
iU_:function iU_(d,e){this.a=d
this.b=e},
iU5:function iU5(d,e){this.a=d
this.b=e},
iTZ:function iTZ(d,e){this.a=d
this.b=e},
iU6:function iU6(d){this.a=d},
iTY:function iTY(d){this.a=d},
azx:function azx(d,e){this.c=d
this.a=e},
c7f:function c7f(){this.d=!1
this.c=this.a=null},
i14:function i14(d){this.a=d},
i13:function i13(d){this.a=d},
c7k:function c7k(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i17:function i17(d,e,f){this.a=d
this.b=e
this.c=f},
a4G:function a4G(d){this.a=d},
beb:function beb(d,e){var _=this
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
iU8:function iU8(d){this.a=d},
iU9:function iU9(d){this.a=d},
iUf:function iUf(d){this.a=d},
iUg:function iUg(d){this.a=d},
iUe:function iUe(d,e){this.a=d
this.b=e},
iUh:function iUh(d){this.a=d},
iUd:function iUd(){},
iUi:function iUi(d){this.a=d},
iUa:function iUa(d){this.a=d},
iUb:function iUb(d){this.a=d},
iUc:function iUc(d){this.a=d},
iU7:function iU7(){},
iUl:function iUl(d){this.a=d},
iUk:function iUk(d,e){this.a=d
this.b=e},
iUm:function iUm(d){this.a=d},
iUj:function iUj(d){this.a=d},
bt7:function bt7(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cWX:function cWX(d,e){this.a=d
this.b=e},
cWY:function cWY(d){this.a=d},
aN6:function aN6(d,e){this.a=d
this.b=e},
aCe:function aCe(d,e){this.a=d
this.$ti=e},
aXQ:function aXQ(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dXS:function dXS(d,e){this.a=d
this.b=e},
dXR:function dXR(d){this.a=d},
IL:function IL(d,e){this.a=d
this.b=e},
bXs:function bXs(){},
kCC(d){var w=Math.sin(A.kkG(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
kkG(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFu:function cFu(){},
cFv:function cFv(){},
cR3:function cR3(){},
dDp:function dDp(){},
dDr:function dDr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dWM:function dWM(){},
iGg:function iGg(){},
l8l(d,e,f,g){var w=e/2
return new A.aQQ(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kgM(d,e,f,g){return new A.aQQ(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l8m(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kgM(u,s,t,v)},
aQQ:function aQQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQR:function aQR(d,e){this.a=d
this.b=e},
l8R(d,e,f,g,h){var w
A:{if(D.a07===h){w=new A.bwN(h,d)
break A}if(D.a08===h){w=new A.bwL(h,d)
break A}if(D.a0a===h){w=new A.bwS(h,d)
break A}if(D.bbL===h||D.a06===h||D.bbJ===h||D.ajD===h||D.a0b===h||D.i0n===h){w=new A.aRp(f,h,d)
break A}w=null
break A}return w},
ua:function ua(d,e){this.a=d
this.b=e},
r0:function r0(){},
bwT:function bwT(){},
aRu:function aRu(d,e){this.a=d
this.b=e},
aRt:function aRt(d,e){this.a=d
this.b=e},
aRo:function aRo(d,e){this.a=d
this.b=e},
aRp:function aRp(d,e,f){this.f=d
this.a=e
this.b=f},
avY:function avY(d,e){this.a=d
this.b=e},
aRq:function aRq(d,e){this.a=d
this.b=e},
bwN:function bwN(d,e){this.a=d
this.b=e},
bwO:function bwO(d,e){this.a=d
this.b=e},
bwP:function bwP(d,e){this.a=d
this.b=e},
aRn:function aRn(d,e){this.a=d
this.b=e},
bwL:function bwL(d,e){this.a=d
this.b=e},
bwS:function bwS(d,e){this.a=d
this.b=e},
bwM:function bwM(d,e){this.a=d
this.b=e},
aRm:function aRm(d,e){this.a=d
this.b=e},
bwR:function bwR(d,e,f){this.f=d
this.a=e
this.b=f},
aRs:function aRs(d,e){this.a=d
this.b=e},
aRr:function aRr(d,e){this.a=d
this.b=e},
bwQ:function bwQ(d,e){this.a=d
this.b=e},
kFo(d,e,f){return new A.amu(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("amu<0>"))},
ljh(d,e){return new A.aEQ(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0)},
kFf(d,e,f){return new A.b4Z(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("b4Z<0>"))},
l8S(d,e,f){var w,v=d.gjV()
if(v>0)return d.jg(0,v)
w=e.gjV()
if(w>0)return e.jg(0,w)
return f},
am2:function am2(){},
amu:function amu(d,e,f,g,h,i,j){var _=this
_.aDS$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i
_.$ti=j},
aEQ:function aEQ(d,e,f,g,h,i){var _=this
_.aDS$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i},
b4Z:function b4Z(d,e,f,g,h,i,j){var _=this
_.aDS$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i
_.$ti=j},
aed:function aed(d,e,f){this.c=d
this.d=e
this.a=f},
aRv:function aRv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
di6:function di6(){},
dhH:function dhH(d){this.a=d},
dhI:function dhI(d){this.a=d},
dhJ:function dhJ(d){this.a=d},
dhK:function dhK(d){this.a=d},
dhL:function dhL(d){this.a=d},
dhM:function dhM(d,e){this.a=d
this.b=e},
dhG:function dhG(){},
dhN:function dhN(d){this.a=d},
dhO:function dhO(d,e){this.a=d
this.b=e},
dhF:function dhF(){},
dhP:function dhP(d){this.a=d},
dhQ:function dhQ(d){this.a=d},
di5:function di5(d){this.a=d},
di2:function di2(d){this.a=d},
di4:function di4(d,e,f){this.a=d
this.b=e
this.c=f},
di3:function di3(d,e,f){this.a=d
this.b=e
this.c=f},
di_:function di_(d,e,f){this.a=d
this.b=e
this.c=f},
di0:function di0(d,e){this.a=d
this.b=e},
di1:function di1(d,e){this.a=d
this.b=e},
dhW:function dhW(){},
dhY:function dhY(d,e){this.a=d
this.b=e},
dhX:function dhX(d,e){this.a=d
this.b=e},
dhZ:function dhZ(d,e){this.a=d
this.b=e},
dhT:function dhT(d,e){this.a=d
this.b=e},
dhU:function dhU(d,e){this.a=d
this.b=e},
dhV:function dhV(d,e){this.a=d
this.b=e},
dhS:function dhS(d,e,f){this.a=d
this.b=e
this.c=f},
dhR:function dhR(d){this.a=d},
b68:function b68(){},
beY:function beY(){},
bfd:function bfd(){},
cf5:function cf5(){},
aU4:function aU4(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcm:function bcm(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
ixq:function ixq(){},
bCy:function bCy(){this.a=null},
aAY:function aAY(d,e){this.a=d
this.b=e},
bGt:function bGt(d){this.a=d},
kzk(d,e,f,g){return new A.bwV(f,d,g,e)},
bwV:function bwV(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRy:function aRy(d,e){this.c=d
this.a=e},
bZu:function bZu(){var _=this
_.c=_.a=_.e=_.d=null},
hp7:function hp7(d,e){this.a=d
this.b=e},
hp8:function hp8(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hp9:function hp9(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7B:function b7B(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2n$=h
_.du5$=i
_.a=j
_.$ti=k},
hJj:function hJj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hJl:function hJl(d,e,f){this.a=d
this.b=e
this.c=f},
hJk:function hJk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agx:function agx(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agy:function agy(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7A:function b7A(d,e,f,g,h){var _=this
_.b2k$=d
_.b2l$=e
_.b2m$=f
_.bFd$=g
_.c=_.a=null
_.$ti=h},
hJg:function hJg(d,e){this.a=d
this.b=e},
hJh:function hJh(d,e){this.a=d
this.b=e},
hJf:function hJf(d){this.a=d},
hJi:function hJi(d,e){this.a=d
this.b=e},
F2:function F2(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7C:function b7C(){},
bfh:function bfh(){},
bfi:function bfi(){},
bfj:function bfj(){},
bfm:function bfm(){},
br2:function br2(){},
cSu:function cSu(d,e){this.a=d
this.b=e},
akE:function akE(d,e){this.a=d
this.b=e},
aPv:function aPv(){},
btV:function btV(){},
a2M:function a2M(){},
dDq:function dDq(){},
bCN:function bCN(){},
ebC(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lho(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ebC(p,o,t,t,r,q),k=A.ebC(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ebB(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ebC(v,u,t,t,r,q)
o=u
p=v}else{k=A.ebC(v,u,t,t,r,q)
m=u
n=v}}},
dWh:function dWh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWi:function dWi(d,e){this.a=d
this.b=e},
hHP:function hHP(){},
ebB:function ebB(d,e){this.a=d
this.b=e},
bHG:function bHG(){},
dtn:function dtn(d,e){this.a=d
this.b=e},
aw9:function aw9(d,e){this.c=d
this.a=e},
JW:function JW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcG:function bcG(){this.c=this.a=null},
iAG:function iAG(){},
iAH:function iAH(d){this.a=d},
kD7(d,e,f){return new A.eeV(B.I(x.S,x.dT),d,f,e)},
e0g:function e0g(){},
eeV:function eeV(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
eeW:function eeW(d,e){this.a=d
this.b=e},
e0h:function e0h(){},
akF:function akF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uo:function uo(d,e,f){this.c=d
this.a=e
this.b=f},
bIK:function bIK(d,e){this.a=d
this.b=e},
e0i:function e0i(){},
Qe:function Qe(){},
lfp(d,e,f,g,h,i,j,k){return new A.wa(j.a2S(new A.e0v(k),new A.e0w()),k,e,h,i,j,f,d,g,$.a2())},
wa:function wa(d,e,f,g,h,i,j,k,l,m){var _=this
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
e0w:function e0w(){},
e0v:function e0v(d){this.a=d},
e0z:function e0z(d){this.a=d},
e0y:function e0y(d){this.a=d},
e0E:function e0E(d,e){this.a=d
this.b=e},
e0A:function e0A(d){this.a=d},
e0D:function e0D(d,e){this.a=d
this.b=e},
e0C:function e0C(d){this.a=d},
e0B:function e0B(d){this.a=d},
e0u:function e0u(d){this.a=d},
e0t:function e0t(d,e){this.a=d
this.b=e},
e0s:function e0s(d){this.a=d},
e0x:function e0x(){},
e0j:function e0j(d,e,f){this.a=d
this.b=e
this.c=f},
e0n:function e0n(){},
e0o:function e0o(){},
e0p:function e0p(d,e){this.a=d
this.b=e},
e0m:function e0m(d){this.a=d},
e0k:function e0k(){},
e0l:function e0l(){},
e0q:function e0q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0r:function e0r(d){this.a=d},
aYE:function aYE(d,e){this.a=d
this.b=e},
bF5:function bF5(d,e){this.a=d
this.b=e},
cRC:function cRC(d,e){this.a=d
this.b=e},
aYF:function aYF(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bcF:function bcF(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kv$=e
_.dD$=f
_.c=_.a=null},
iAF:function iAF(){},
iAC:function iAC(d,e){this.a=d
this.b=e},
iAD:function iAD(d,e){this.a=d
this.b=e},
iAE:function iAE(d){this.a=d},
iAw:function iAw(d,e){this.a=d
this.b=e},
iAx:function iAx(d,e,f){this.a=d
this.b=e
this.c=f},
iAy:function iAy(d){this.a=d},
iAA:function iAA(d){this.a=d},
iAz:function iAz(d){this.a=d},
iAB:function iAB(){},
bfI:function bfI(){},
bIL:function bIL(){},
e0F:function e0F(d){this.a=d},
cvS:function cvS(){},
bPP:function bPP(){},
cKY:function cKY(){},
lvN(d,e){var w,v={},u=new B.c9($.cr,x.fg),t=new B.bcd(u,x.f5),s=new A.hCS(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slx(d.w.h2(new A.jk2(v,s,e,t,w),!0,new A.jk3(s,t),t.gb0n()))
return u},
jk2:function jk2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jk3:function jk3(d,e){this.a=d
this.b=e},
hCS:function hCS(d){this.a=d
this.b=0
this.c=null},
VN:function VN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpd:function dpd(d){this.a=d},
dpe:function dpe(d){this.a=d},
dpf:function dpf(d,e){this.a=d
this.b=e},
dp9:function dp9(d){this.a=d},
dpa:function dpa(d){this.a=d},
dp8:function dp8(d){this.a=d},
dpb:function dpb(d,e,f){this.a=d
this.b=e
this.c=f},
dpc:function dpc(d){this.a=d},
dp7:function dp7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpg:function dpg(d,e,f){this.f=d
this.r=e
this.a=f},
kHk(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kwd(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kHk(new B.ad(u,t).jg(0,e))
v=A.d9x(w,w)}else{u=A.kHk(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9x(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.j9S))}return new A.asE(v,f)},
e0G:function e0G(){},
bqv:function bqv(d){this.a=d},
asE:function asE(d,e){this.b=d
this.a=e},
cL_:function cL_(d){this.a=d},
bIM:function bIM(d){this.a=d},
ajg:function ajg(d,e){this.a=d
this.b=e},
bIN:function bIN(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e0H:function e0H(d,e,f){this.a=d
this.b=e
this.c=f},
Hj:function Hj(d){this.a=d},
e0I:function e0I(){},
dhE(d,e,f,g,h,i,j,k){return new A.Vz(e,g,f,d,k,i,h,j)},
kzi(d){return new A.Vz(D.OH,null,null,D.T3,13,0,D.bwJ,null)},
l8Q(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
Vz:function Vz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cwI:function cwI(){},
eab:function eab(){},
cwJ:function cwJ(){},
cUU:function cUU(d,e,f){this.a=d
this.b=e
this.c=f},
cUW:function cUW(d,e){this.a=d
this.b=e},
cUX:function cUX(d){this.a=d},
cUV:function cUV(d){this.a=d},
aRl:function aRl(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5q:function a5q(d,e,f){this.a=d
this.b=e
this.c=f},
a1Q(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
aec:function aec(d,e,f){this.w=d
this.b=e
this.a=f},
cVe:function cVe(d,e,f){this.a=d
this.b=e
this.c=f},
alQ:function alQ(d,e){this.a=d
this.b=e},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGo:function cGo(){},
kyv(d,e){return 0.002777777777777778*e.e*d},
bvl:function bvl(d){this.a=d},
bvW:function bvW(){},
avZ:function avZ(d,e){this.e=d
this.dx=e},
aOI:function aOI(d,e,f){this.c=d
this.d=e
this.a=f},
bVH:function bVH(d,e,f){var _=this
_.d=!1
_.e=$
_.kv$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCk:function fCk(d){this.a=d},
fCj:function fCj(d,e){this.a=d
this.b=e},
fCi:function fCi(d,e){this.a=d
this.b=e},
fCh:function fCh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beQ:function beQ(){},
beR:function beR(){},
d9x(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvj(new B.mU(s,v,t),new B.mU(r,u,t))},
bvj:function bvj(d,e){this.a=d
this.b=e},
dqz:function dqz(d,e,f){this.a=d
this.b=e
this.c=f},
dqA:function dqA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cox:function cox(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cow:function cow(){},
cW5:function cW5(){},
bwx:function bwx(){},
a6i(d){return d.b===503},
a6j(d,e){return!1},
kH0(d){return new B.dq(C.e.a0(5e5*Math.pow(1.5,d)))},
bF6:function bF6(d){this.a=d},
dMK:function dMK(d){this.a=d},
dML:function dML(){},
dMM:function dMM(){},
leC(d,e){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhR()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bHx(v,d,e,B.iS(new B.a8d(),new B.a8e(),u,u))},
l03(d,e,f){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhR()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bjr(f,v,d,e,B.iS(new B.a8d(),new B.a8e(),u,u))},
bHx:function bHx(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjr:function bjr(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNn:function bNn(){},
u6:function u6(d,e){this.a=d
this.b=e},
l8P(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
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
l7S(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cc(J.X(d.a),d.b,w.j("Cc<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l1o(){var w=$.kv0
if(w==null)w=$.kv0=new A.cvS()
return w},
ki0(d){return new B.ad(d.a,d.b)},
awN(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kin(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v5(new B.ad(t,s),new B.ad(v,u))},
lcN(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kMk(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
klU(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kMk(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.klU(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.klU(d,m.c2(),f,g,h)}},
lJ6(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.klU(e,0,w,f*f,v)
v.push(e[w])
return v},
lAb(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tQ.b6W(0,0,w)
u=f*e
t=D.tQ.b6W(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajm.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4F.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bea(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),B.a([],x.cM),D.hlQ)}}
A.baR.prototype={}
A.bea.prototype={
ap(){this.az()
this.aeJ()},
aeJ(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeJ=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.e(t.ak9(new B.A(Date.now(),0,!1).aN(-3456e10),new B.A(Date.now(),0,!1)),$async$aeJ)
case 4:s=a0.cd(a1.ay(a3,new A.iTT(d)))
if(s!=null){r=J.x(s)
q=B.a3(r.h(s,"type"))
u.w=q==null?"outro":q
u.x=B.a3(r.h(s,"intensity"))
u.y=B.ba(B.d(r.h(s,"started_at"))).bT()
p=r.h(s,"ended_at")==null?null:B.ba(B.d(r.h(s,"ended_at"))).bT()
if(p!=null)u.z.san(0,C.h.q(C.e.a0(C.h.a9(p.by(u.y).a,1e6)/60)))
o=B.bj(r.h(s,"distance_m"))
if(o==null)o=null
if(o!=null){q=C.e.A(o/1000,2)
u.Q.san(0,B.V(q,".",","))}n=B.bj(r.h(s,"calories"))
if(n!=null)u.as.san(0,C.h.q(C.e.a0(n)))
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
if(A.kDk(k)!=null){j=A.kDk(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.am6(d),$async$aeJ)
case 5:r=a0.X(a3),q=u.ay
case 6:if(!r.l()){w=7
break}j=r.gt(r)
i=$.a2()
h=new B.Z(C.M,i)
g=new B.Z(C.M,i)
i=new B.Z(C.M,i)
f=J.x(j)
e=B.a3(f.h(j,"exercise"))
if(e==null)e=""
h.cw(0,h.a.Ha(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cw(0,g.a.Ha(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cw(0,i.a.Ha(C.F,C.G,j))
q.push(new A.baR(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iTU(u))
return B.k(null,v)}})
return B.l($async$aeJ,v)},
Zo(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zo=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.ksk)
w=1
break}r.k(new A.iTW(r))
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
h.i(0,"ended_at",r.y.aN(B.dQ(0,0,0,0,0,C.e.a0(a4*60)).a).bw().aa())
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
return B.e(q.af5(p),$async$Zo)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Zo)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.aji(h,n),$async$Zo)
case 14:case 13:n=$.Fn().$1(30)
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
if(r.c!=null){r.k(new A.iTX(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zo,v)},
aeI(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeI=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aU(null,null,!0,null,new A.iTS(),p,null,!0,!0,x.y),$async$aeI)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.A(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeI)
case 4:r=$.Fn().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aeI,v)},
abM(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abM=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ej(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.ba,new B.A(Date.now(),0,!1).aN(864e8)),$async$abM)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.ng(p,null,new B.eP(B.dz(s),B.er(s))),$async$abM)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iTV(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abM,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bc
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhc(k.w,k.x)
t=B.a0(k.gv().n(0,$.Z4(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdem(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F2.gbF(C.F2),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oX,q,!0,!1,p,j,new A.iU2(k),j,j,x.N)
p=k.y
p=B.a9(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JH,j,j,j,j,j,k.gcWM(),!1,j,j,j,j,j,C.bAh,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dz(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.eiC,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iU3(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lF,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.egF,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hG(!1,j,new A.iU4(k),D.ha2,B.d4([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lF,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ebS,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bh,p,w,C.bh,o,C.bh,t,C.bh,B.b("Pontos cardio: "+B.kn0(v==null?B.kMJ(B.bhc(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.R,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cJ(4,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJR,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efd,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efc,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dh(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iU5(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aT,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cP(C.bc,j,j,B.cx(C.az,D.kXN,new A.iU6(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.R,v,C.q,new A.azx(t,j),C.S,B.b("Subida: "+B.eR(A.kmH(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bh)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uz,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gden()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.C,j,C.A,!1),j,j)}}
A.azx.prototype={
N(){return new A.c7f()}}
A.c7f.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u6(u.a,u.b))}w=B.cn(12)
if(o.d&&k.length>1){t=B.ciC()
t=new A.bF6(t==null?new B.a_1(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dpg(t,!0,B.I(s,s))
s=$.kSs()
t=new A.aYF("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.k9X
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agx(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kzk(B.cb(n,n,C.N,n,n,new B.cj(s,n,B.jv(C.aq,2),n,n,n,n,C.db),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOI(B.a([t,new A.agy(r,0.3,n,x.d9),new A.aRy(B.a([q,A.kzk(B.cb(n,n,C.N,n,n,new B.cj(p,n,B.jv(C.aq,2),n,n,n,n,C.db),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kp9],x.p),new A.avZ(new A.cUU(k,D.cBE,18),D.el8),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lGy(l)
r=m.CW
if(r==null)r=m.y
t=B.q7(new B.D(C.C,B.ky(n,n,n,new A.c7k(s,m.b,r,n),C.bC),n),new B.cj(t,n,n,n,n,n,n,C.aG),C.h5)}t=B.a([new B.TJ(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e42:C.ach,n,n,n)
t.push(new B.cP(C.bc,n,n,B.cx(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i14(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7k.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnr()
v=new A.i17((e.a-w)/2,w,(e.b-w)/2)
u=$.bU()
t=B.a([],x.v)
s=new B.fo(u.r,C.bZ,null,null,t)
s.bV(new B.mh(v.$1(C.b.gK(n)).a,v.$1(C.b.gK(n)).b))
for(u=B.bq(n,1,null,B.T(n).c),r=u.$ti,u=new B.aP(u,u.gE(0),r.j("aP<ak.E>")),r=r.j("ak.E");u.l();){q=u.d
if(q==null)q=r.a(q)
p=new B.h6(v.$1(q).a,v.$1(q).b)
t.push(p)
o=s.f
if(o!=null)p.jS(o)
p=s.e
if(p!=null)p.a.delete()
s.e=null}$.bU()
u=B.ck()
t=this.c
u.r=t.gR(t)
u.b=C.da
u.c=4
u.d=C.vj
u.e=C.Gi
d.kH(s,u)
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
A.a4G.prototype={
N(){return new A.beb(C.c7,B.a([],x.o))}}
A.beb.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kdQ().CN(0,!1)
this.ai()},
W2(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W2=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.ciH().aF5(),$async$W2)
case 3:if(!e){t.k(new A.iU8(t))
u=!1
w=1
break}w=4
return B.e($.ciH().Lf(),$async$W2)
case 4:s=e
w=s===C.Li?5:6
break
case 5:w=7
return B.e($.ciH().wM(0),$async$W2)
case 7:s=e
case 6:if(s===C.Li||s===C.a_Y){t.k(new A.iU9(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W2,v)},
aeK(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeK=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iUf(t))
w=3
return B.e(t.W2(),$async$aeK)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kdQ().CN(0,!0),$async$aeK)
case 4:t.ay=$.ciH().b8T(new A.cox(D.bQf,C.hZ9,3,null)).a18(t.gcRr(),new A.iUg(t))
t.ch=B.up(C.ld,new A.iUh(t))
t.k(new A.iUi(t))
case 1:return B.k(u,v)}})
return B.l($async$aeK,v)},
cRs(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajm(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lsi(s,u))return
if(s!=null)r.ax=r.ax+A.kLs(s.a,s.b,w,v)
t.push(u)},
a7N(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7N=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kdQ().CN(0,!1),$async$a7N)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iUa(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.kt1)
w=1
break}r.k(new A.iUb(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lxI(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af5(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.kmH(g)),"source","gps","route",n],x.N,x.z)),$async$a7N)
case 8:g=$.Fn().$1(30)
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
if(r.c!=null){r.k(new A.iUc(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7N,v)},
cld(d){var w=new A.iU7(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Z4(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhc(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bAX)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hYa[n]
l=C.F2.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oX,q,!0,!1,p,j,new A.iUl(k),j,j,x.N))}r.push(C.c5)
q=k.cld(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0H(C.p1),j,j,j))
r.push(C.R)
q=k.adN("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adN("Ritmo",A.lEu(f)+" /km")
o=k.at
r.push(B.bd(C.pz,B.a([q,p,k.adN("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adN("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adN("Subida",B.eR(A.kmH(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.R)
if(o.length>1)r.push(new A.azx(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.lY,B.b(h,j,j,j,j,j,B.br(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c7(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cv(!1,C.N,j,C.DK,j,j,C.bAM,j,j,j,k.gdeo(k),j,j))
else{g=k.y
r=B.aK(g?C.ud:D.e19,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iUm(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lF,B.af(B.cv(!1,C.N,j,C.Sj,j,j,q,j,j,j,g?j:k.gcwV(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dBK(!u,B.aD(t,j,new B.D(C.C,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adN(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bt7.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cWX(u,v),x.P).hh(new A.cWY(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aN6.prototype={
bzi(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aN6&&J.H(this.a,e.a)&&this.b===e.b},
$idMt:1}
A.aCe.prototype={
bzi(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCe&&J.H(this.a,e.a)},
$idMt:1}
A.aXQ.prototype={
c3q(d){var w,v,u,t=this,s=B.yb(null,t.gd7M(),t.gd7O(),t.gd7Q(),!1,t.$ti.c)
s.r=new A.dXS(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzi(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d7N(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd7G(),v.gd7I(),v.gd7K())},
d7P(){if(!this.d.eo(0,new A.dXR(this)))return
this.b.wI(0)},
d7R(){this.b.pH(0)},
d7F(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d7H(d){var w,v,u
this.c.push(new A.aCe(d,this.$ti.j("aCe<1>")))
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d7L(d,e){var w,v,u
this.c.push(new A.aN6(d,e))
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d7J(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IL.prototype={}
A.bXs.prototype={}
A.cFu.prototype={}
A.cFv.prototype={
bJ3(d,e){var w=D.tQ.b6W(d.a,d.b,256*Math.pow(2,e))
return new A.u6(A.kkG((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.kkG(w.a*57.29577951308232/6378137,180))},
bY9(d){var w=256*Math.pow(2,d),v=D.tQ.MX(0,-20037508.342789244,-20037508.342789244,w),u=D.tQ.MX(0,20037508.342789244,20037508.342789244,w)
return B.v5(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cR3.prototype={
Sj(d,e){var w=D.tQ.MX(0,111319.49079327358*d.b,A.kCC(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDp.prototype={
b5F(d){var w=this.a1N(d)
return new B.ad(w.a,w.b)},
b9g(){var w=this.a1N(D.aL4).a,v=this.a1N(D.aeC).a
return 2*(w>v?w-v:v-w)},
dEM(d,e){var w=B.eN(),v=this.b9g()
return B.z2(d.length,new A.dDr(this,null,w,d,!1,v),!1,x.n)}}
A.dWM.prototype={
a1N(d){return new B.p(111319.49079327358*d.b,A.kCC(d.a))}}
A.iGg.prototype={
MX(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b6W(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aQQ.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aQQ&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aQR.prototype={
nC(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u6(v+(t-v)*d,w+(u.b-w)*d)}}
A.ua.prototype={
a8(){return"MapEventSource."+this.b}}
A.r0.prototype={}
A.bwT.prototype={}
A.aRu.prototype={}
A.aRt.prototype={}
A.aRo.prototype={}
A.aRp.prototype={
gaJ(d){return this.f}}
A.avY.prototype={}
A.aRq.prototype={}
A.bwN.prototype={}
A.bwO.prototype={}
A.bwP.prototype={}
A.aRn.prototype={}
A.bwL.prototype={}
A.bwS.prototype={}
A.bwM.prototype={}
A.aRm.prototype={}
A.bwR.prototype={
gaJ(d){return this.f}}
A.aRs.prototype={}
A.aRr.prototype={}
A.bwQ.prototype={}
A.am2.prototype={
ago(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gboK()
u.nZ(w)
u=v.b
u.b0(0,t)
u.nZ(w)},
agp(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboK()
u.k7(w)
u=v.b
u.aC(0,t)
u.k7(w)},
cNq(d){var w=this
if(w.gbs(w)!==w.aDS$){w.aDS$=w.gbs(w)
w.Sy(w.gbs(w))}}}
A.amu.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aEQ.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b4Z.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j_
break
case 1:w=C.j_
break
case 0:w=C.cI
break
case 2:w=C.iq
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbs(w)!==C.dJ)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.aed.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRv(new A.bCy(),new B.aP2(B.I(x.S,x.ex)),new B.f_(!1,w,v),new B.dn(new B.c9(u,t),s),new B.dn(new B.c9(u,t),s),new B.dn(new B.c9(u,t),s),new B.f_(!1,w,v),new B.f_(!1,w,v),new B.f_(!1,w,v),null,null)},
diP(d,e,f){return this.c.$3(d,e,f)}}
A.aRv.prototype={
garw(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bI()
v.fx=w
t=w}return t},
gaqd(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bI()
v.go=w
u=w}return u},
bo9(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP5(){var w=this.xr
w===$&&B.c()
return w},
gaTh(){var w=this.y1
w===$&&B.c()
return w},
gaTg(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJi())
w=v.garw()
w.fO()
w.hP$.L(0,v.gcCN())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcxw())
w=v.gaqd()
w.fO()
w.hP$.L(0,v.gcCq())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcs6())
w=$.iJ.kV$
w===$&&B.c()
w.aAO(v.gb1b())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bnm()},
e2(){var w=this
w.f=w.bh2((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJi())
v.garw().F()
v.gaqd().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iJ.kV$
w===$&&B.c()
w.ajf(v.gb1b())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bid()
v.c8n()},
dCz(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bo9(w.gdY().e)
w=v.gP5().h(0,C.FF).a
w[5].sQw(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP5().h(0,C.FE).a
w[5].sQw(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP5().h(0,C.FD).a
w[5].sQw(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP5().h(0,C.FC).a
w[5].sQw(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.di6())},
dpl(d){var w
if(d instanceof B.Vq||d instanceof B.E9){this.a.d.gfZ(0)
w=$.kQe()
w=w.gfA(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bh2(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NO,new B.iY(new A.dhH(v),new A.dhI(v),x.f))
u.i(0,C.NN,new B.iY(new A.dhJ(v),new A.dhK(v),x.Z))
if(d)u.i(0,C.NQ,new B.iY(new A.dhL(v),new A.dhM(v,w),x.b2))
if(d)u.i(0,C.NP,new B.iY(new A.dhN(v),new A.dhO(v,w),x.G))
u.i(0,C.bDD,new B.iY(new A.dhP(v),new A.dhQ(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.diP(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wR(!0,s,B.Gx(C.ju,new A.aU4(new B.y_(q,u,s,!1,s),t.gcNo(),t.gcG4(),t.gcCo(),t.gcDE(),r,t.d,s),s,t.gcRf(),t.gcRh(),t.gcRj(),t.gcRl(),s,t.gcRn(),t.gcRp()),"FlutterMap",s,s,w,!0,s,s,s,t.gcR0(),s,s)},
cRi(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJd(d.gj9())
w=v.a.d
w.pk(new A.aRs(D.ajF,w.gdY()))}v.a.d.gfZ(0)},
cRq(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6s(v.aJd(d.gj9()),!0,D.ajF)
v.a.d.gfZ(0)},
cRg(d){--this.x
this.a.d.gfZ(0)},
cRk(d){this.a.d.gfZ(0)},
cRm(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJd(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6s(w,!0,D.ajF)
t.a.d.gfZ(0)},
cRo(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u5.js$.b62(0,d,new A.di5(this))},
bkY(d){return 7},
aJd(d){var w,v=this.c
v.toString
w=B.cf(v,C.eJ,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JA(d){var w,v,u=this
u.ax=!1
w=u.garw()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pk(new A.aRn(d,w.gdY()))}},
Jz(d){var w=this.gaqd(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pk(new A.aRm(d,w.gdY()))}},
cFU(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbK:D.ajI
u.JA(w)
u.Jz(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().aij(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cFW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kyv(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mn(w.gdY().d,t,!0,D.bbJ)}return}s=d.r*57.29577951308232
if(e.r)e.cFQ(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bkY(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blF(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.avY(D.ajI,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJ2(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btf(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().MZ(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.avY(D.ajI,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mn(o,n,!0,D.a06)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRs(D.a06,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aiV(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aiV(w.aij(u))
o=f.aO(0,A.awN(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajI(o)
v=e.a.d
u.dBo(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a06)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cFQ(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.avY(D.bbK,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btf(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiV(w.gdY().d).aO(0,v)
w.Mn(w.gdY().ajI(u),w.gdY().e,!0,D.bbL)}},
cFS(d){var w,v,u,t,s,r,q,p=this
p.axi()
w=p.r?D.i0p:D.i0m
if(p.z){p.z=!1
v=p.a.d
v.pk(new A.aRr(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pk(new A.aRq(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjV()
if(t<800||v){if(!v){v=p.a.d
v.pk(new A.bwO(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.l8S(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gnr()))
s=x.dJ
v=p.garw()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2u(B.bHj(1,5,1000),t/1000)},
cNp(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajE)
v.Jz(D.ajE)
w=v.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRu(D.ajE,w.gdY()))},
cG5(d){var w
this.JA(D.ajG)
this.Jz(D.ajG)
w=this.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRt(D.ajG,w.gdY()))},
cDF(d){var w,v=this
if(v.k2.a)return
v.axi()
v.JA(D.ajH)
v.Jz(D.ajH)
w=v.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRo(D.ajH,w.gdY()))},
cCp(d){var w,v,u,t,s,r,q=this
q.axi()
q.JA(D.bbI)
q.Jz(D.bbI)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blF(w.gdY().e,2)
u=q.a.d.gdY().bFy(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gfZ(0)
w=s.j("kU<dx.T>")
r=q.gaqd()
q.id=new B.dw(r,new B.kU(new B.nN(C.d4),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gfZ(0)
w=x.gG.j("kU<dx.T>")
q.k1=new B.dw(r,new B.kU(new B.nN(C.d4),new A.aQR(s.d,u),w),w.j("dw<dx.T>"))
r.A2(0,0)}},
cs7(d){var w,v=this
if(d===C.j_){w=v.a.d
w.pk(new A.bwM(D.a08,w.gdY()))
v.y=!0}else if(d===C.dJ){v.y=!1
w=v.a.d
w.pk(new A.aRm(D.a08,w.gdY()))}},
cCr(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mn(w,t.b.bE(0,v.gR(v)),!0,D.a08)},
cET(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0f())},
cCO(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bwP(D.a07,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aiV(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.awN(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajI(r)
w=p.a.d
w.Mn(q,w.gdY().e,!0,D.a07)},
axi(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxx(d){var w
if(d===C.dJ){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRn(D.a07,w.gdY()))}},
bnm(){var w=this,v=w.x2=w.bo9(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQD(B.R([C.FF,new B.ad(0,u),C.FE,new B.ad(0,v),C.FD,new B.ad(u,0),C.FC,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQD(B.R([C.an7,-0.03,C.an9,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQD(B.R([C.an8,-3,C.an6,3],t,s),0,s)
s=w.bo8()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bid(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP5(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTh(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTg(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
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
cR1(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kp(new A.di_(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.E9){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.c9($.cr,x.V),x.h)}J.l_t(w.lX())}if(e instanceof B.Vr)new A.di2(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h7}B.Kp(new A.di0(u,e))
B.Kp(new A.di1(u,e))
return C.hl},
bo8(){return new B.iL(this.cLu(),x.bf)},
cLu(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bo8(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dhW()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP5(),new A.dhT(w,D.r8),A.lDd(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTh(),new A.dhU(w,D.r8),D.auk,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTg(),new A.dhV(w,D.r8),D.auk,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQD(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h7(new B.bH(d,u),new A.dhS(this,e,f),u.j("F.E"),t)
w=B.iS(null,null,x.b,t)
A.l8P(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blF(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBe(w)},
btf(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b68.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.beY.prototype={}
A.bfd.prototype={}
A.cf5.prototype={}
A.aU4.prototype={
N(){var w=null
return new A.bcm(B.yb(w,w,w,w,!1,x.aH))}}
A.bcm.prototype={
ap(){this.bxd()
this.bvh()
this.az()},
c6(d){var w,v=this
v.cm(d)
if(v.a.y!==d.y)v.bxd()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7m(),x.H)}},
bvi(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.kjH(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bI()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bFZ(t.gcXp(),new A.ixq()).l3(t.gcS2())},
bvh(){return this.bvi(null)},
bxd(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXq(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kt(v,w.a.e)},
cS3(d){if(this.x==null)this.x=d
else this.cG3(d)},
cG3(d){var w,v,u,t,s=this,r=s.x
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
cS6(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cRP(){var w=this,v=w.w
if(v==null)return
w.Kt(v,w.a.f)
w.w=null},
cR6(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kt(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kt(d,e){return this.cXr(d,e)},
cXr(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kt=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aAY(d.a,d.b))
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
A.bCy.prototype={
dCU(){var w=this.a
return w==null?null:w.cS6()},
b52(){var w=this.a
return w==null?null:w.cRP()},
dCy(){var w=this.a
return w==null?null:w.cR6()},
SB(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aAY.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aAY))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGt.prototype={
D(d){var w=null,v=B.v(d)
return B.i2(!0,new B.cP(C.a66,w,w,B.PH(B.l_(w,new B.D(C.ayT,B.a6(B.a([D.l2h,B.qe(D.lo2,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.e9),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bwV.prototype={}
A.aRy.prototype={
N(){return new A.bZu()}}
A.bZu.prototype={
c6(d){this.cm(d)
this.d=null},
cXZ(d){this.a.toString
return B.z2(2,new A.hp7(this,D.OK),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1Q(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cXZ(w)}u=o.b9h()
p=Math.pow(2,o.e)
t=o.gaiN()
s=o.gaGJ()
return new A.aw9(new B.je(C.e_,q,C.ew,C.v,J.nk(new A.hp8(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7B.prototype={
dt1(d,e,f){return this.bN6(new A.hJj(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5d(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.ck()
o.e=!1
o.f=o.r=o.w=null
u=new A.hJl(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bN6(new A.hJk(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agx.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agx&&v.b===e.b&&v.d.G(0,e.d)&&C.HB.G(0,C.HB)&&D.He.G(0,D.He)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbKU(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HB,null,null,D.He,C.vj,C.Gi,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbKU())
v=w.ax=B.cW(v)}return v},
gb3i(){return null}}
A.agy.prototype={
N(){var w=this.$ti
return new A.b7A($,null,B.I(x.S,w.j("h<F2<1>>")),null,w.j("b7A<1>"))}}
A.b7A.prototype={
D(d){var w,v,u,t=this,s=null
t.c6o(d)
w=A.a1Q(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2k$
w===$&&B.c()
w=t.bdN(v,10,w,D.OK)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7B(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7B<1>"))
w.f=new A.dqz(v,v.gaGJ(),!0)
return new A.aw9(B.ky(s,s,s,w,v.gab(0)),s)},
bdN(d,e,f,g){return new B.iL(this.ceU(d,e,f,g),this.$ti.j("iL<F2<1>>"))},
ceU(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdN(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cm9()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kgM(m,Math.min(90,b5.a+o),l,n)
j=B.v5(s.b5F(new A.u6(k.b,k.d)),s.b5F(new A.u6(k.a,k.c)))
b4.a=null
b4.a=s.a1N(D.eFG).a
b4.b=null
b4.b=s.a1N(D.aeC).a
n=t.length,m=w.$ti.j("F2<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l8m(a3.a)
if(!new A.hJg(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kin(a2.b)
a2.c!==$&&B.bI()
a2.c=a6
a5=a6}r=new A.hJi(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hJf(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hJh(k,a4).$0()){r=3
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
a9=A.lcN(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F2(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F2(a3,C.b.kQ(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F2.prototype={
gb3i(){return null}}
A.b7C.prototype={}
A.bfh.prototype={
c6(d){this.cm(d)
this.b2l$=null
this.b2m$.am(0)}}
A.bfi.prototype={}
A.bfj.prototype={}
A.bfm.prototype={}
A.br2.prototype={
bQ(d,e){this.b2n$=new B.b_(0,0,0+e.a,0+e.b)},
bzO(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2n$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bN6(d){var w,v,u,t={}
t.a=0
w=this.d.b9h()
v=new A.cSu(t,w)
v.$0()
if(d.$1(0)===D.a4Z)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a4Z:return!0
case D.a50:break A
case D.a5_:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a4Z:return!0
case D.a50:return!1
case D.a5_:break}}}}
A.akE.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPv.prototype={}
A.btV.prototype={
a0P(d){var w,v,u,t,s,r=this
C.b.am(r.du5$)
w=r.d
v=w.ajI(w.gaGJ().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3i()
if(t)continue
t=r.dt1(s,v,d)
if(t)s.gb3i()}if(!t)return!1
return!0}}
A.a2M.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1Q(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2l$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2M.0"))
for(p=p.j("F2<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F2(t,D.OK.dEM(t.a,!1),p)}q.b2l$=v
w=v}if(q.a.c===0)q.b2k$=w
else{s=B.cf(d,C.lM,x.w).w.b
if(s!==q.bFd$){q.bFd$=s
q.b2m$.am(0)}p=q.b2m$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.buQ(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2k$=p}return new B.cs(new A.dDq(),null)},
buQ(d,e,f,g){return new B.iL(this.d67(d,e,f,g),this.$ti.j("iL<a2M.0>"))},
d67(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$buQ(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lAb(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F2<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F2(l.a,A.lJ6(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bCN.prototype={}
A.dWh.prototype={
dfp(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWi(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lho(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXg(){return 1}}
A.hHP.prototype={
ccu(d,e,f,g,h,i){var w,v=this,u=v.cAx()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cB1(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dBM()
u=v.bXg()
v.r!==$&&B.cB()
v.r=u},
dBM(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAx(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cB1(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ebB.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHG.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHG
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtn.prototype={
a8(){return"PatternFit."+this.b}}
A.aw9.prototype={
D(d){var w,v,u,t=A.a1Q(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kA5(C.aa,B.aYR(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JW.prototype={
N(){return new A.bcG()}}
A.bcG.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbq6())},
F(){this.a.c.aC(0,this.gbq6())
this.ai()},
cSb(){if(this.c!=null)this.k(new A.iAG())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gd9M()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gd9M(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kik(C.aa,v,v,v,v,C.oI,C.aub,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tU(w.a.c.gdN(0),x.R),C.q7,1,v)}else return B.o7(t,new A.iAH(w),v)}}
A.e0g.prototype={
baL(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.eeV.prototype={
b_t(d){return this.d.b9(0,d,new A.eeW(this,d))}}
A.e0h.prototype={}
A.akF.prototype={
bN7(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zp(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zp(w,t):w
return new A.uo(e.c,u,t)},
dLg(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLm()
u=d.gLm()
return new B.N(u,v.gdev(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dxR(u.a.b,u.b.b)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdex())}else if(v.d!=null){u=v.a.b
w=d.dxQ(u.a.a,u.b.a)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdez())}else throw B.K(B.hd("Wrapped bounds must wrap on at least one axis"))},
dew(d){var w,v=this,u=v.c
u.toString
u=v.Zp(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uo(d.c,u,v.Zp(d.b,w)))},
dey(d){var w,v=this.c
v.toString
w=this.Zp(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
deA(d){var w,v=this.d
v.toString
w=this.Zp(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zp(d,e){var w=e.a,v=e.b+1-w
return C.h.av(C.h.av(d-w,v)+v,v)+w},
q(d){var w=this
return"WrappedTileBoundsAtZoom("+w.a.q(0)+", "+w.b+", "+B.d(w.c)+", "+B.d(w.d)+")"}}
A.uo.prototype={
q(d){return"TileCoordinate("+B.d(this.a)+", "+B.d(this.b)+", "+this.c+")"},
G(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof A.uo&&e.a===w.a&&e.b===w.b&&e.c===w.c},
ga4(d){return(this.a^this.b<<24^C.h.fS(this.c,48))>>>0}}
A.bIK.prototype={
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
return new A.uo(w,t,s)}}
A.e0i.prototype={
bN2(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2S(d,e){return this.bN2(d,e,x.z)},
dLH(d){return this.bN2(d,null,x.z)}}
A.Qe.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qe},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wa.prototype={
gdN(d){var w=this.w.a2S(new A.e0y(this),new A.e0z(this))
w.toString
return w},
sdI7(d){var w=this,v=w.w
w.w=d
v.a2S(new A.e0D(w,d),new A.e0E(w,d))
if(!w.a)w.bo()},
Md(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.A(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aIV)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l_T(t,s)}t=new B.xN(p.gcQX(),null,p.gcQW(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ch(q)
p.bpX(v,u)}},
cQY(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bib(0)
w.f.$1(w.e)}},
bpX(d,e){var w=this
w.Q=!0
if(!w.a){w.bib(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bib(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2S(new A.e0t(w,v!=null),new A.e0u(w))},
b1B(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDx().hh(new A.e0x())}catch(v){w=B.am(v)
B.a6K().$1(J.cc(w))}s.y.lK(0)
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
u.aC(0,t)}s.kb()},
F(){return this.b1B(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wa&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0j.prototype={
gdgv(){return A.l7S(this.b.ghk(0),new A.e0n())},
bYG(d){var w,v,u,t,s,r=this.aR0(d,d).gdGR(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pN(r,r.z6(),w.j("pN<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kC(0,t))
if(s!=null)q.push(new A.ajg(s,t))}return q},
aR0(d,e){return new A.e0q(this.b,this.a,e,d,this.c)},
dgw(d,e){var w=this.b.ghk(0)
return B.h7(w,new A.e0o(),B.Y(w).j("F.E"),x.m).eo(0,new A.e0p(e,d))},
bCX(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLg(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kC(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dKV(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cc(J.X(w.a),w.b,v.j("Cc<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdI7(d)}},
aYq(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kC(0,e)
for(v=B.Y(r),r=new B.pN(r,r.z6(),v.j("pN<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kC(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1B(f.$1(t))},
bsM(d,e){this.aYq(0,d,new A.e0m(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsM(u[v],d)},
dG7(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8u(e.b_t(s.c).bN7(0,s),d,t.y.a)
t.z=s
t.Md(0)}},
bES(d,e,f){var w=this.aR0(f.rB(0,e),f)
this.cvf(w,d)
this.brG(w,d)},
cvf(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjf(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYq(0,w[u],new A.e0k())
break
case 3:for(w=d.bjf(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYq(0,w[u],new A.e0l())
break
case 1:case 0:return}},
brG(d,e){var w,v
for(w=d.gc3u(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsM(v.gt(v),e)}}
A.e0q.prototype={
bjf(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pN(w,w.z6(),v.j("pN<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aC1(0,r,s))continue
q=u.h(0,t.kC(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3u(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pN(p,p.z6(),w.j("pN<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aC1(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aWT(n,s,r,t,t-5))q.aWU(n,s,r,t,t+2)}return new B.N(o,new A.e0r(n),B.Y(o).j("N<cq.E>"))},
gdGR(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
for(w=m.b,v=B.Y(w),w=new B.pN(w,w.z6(),v.j("pN<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aC1(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kC(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aWT(l,o,n,q,q-5))m.aWU(l,o,n,q,q+2)}}return l},
aWT(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.uo(u,w,v),s=this.a.h(0,this.e.kC(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aWT(d,w,v,u,h)
return!1},
aWU(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hLz[q]
o=u+p.a
p=t+p.b
n=new A.uo(w,o,p)
m=s.h(0,r.kC(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aWU(d,o,p,w,h)}}}
A.aYE.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYE&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YQ(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bF5.prototype={
a8(){return"RetinaMode."+this.b}}
A.cRC.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYF.prototype={
N(){var w=null,v=x.m
return new A.bcF(new A.e0j(B.l0(v),B.me(w,w,w,v,x.K),D.lxE),w,w)}}
A.bcF.prototype={
de3(){return},
gGE(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bIM(w.gGE())
w.de3()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1Q(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1Q(w,D.lIJ)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a0(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIK(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Eb(new B.mI(new A.iAF(),new B.kv(w,t),t.j("mI<dW.T,Hj>"))).l3(q.gcSe())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGE()
q.a.toString
r=w.baL(v.a,t,p)}else r=!0
if(r){w=q.gGE()
q.a.toString
q.f=A.kD7(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGE()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bIN(v.a,q.gGE(),B.I(x.S,x.i))
r=!0}if(r)q.boz(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cm(d)
q.r=new A.bIM(q.gGE())
w=q.f
w===$&&B.c()
v=q.gGE()
q.a.toString
u=w.baL(w.a,v,null)
if(u){w=q.f
v=q.gGE()
q.a.toString
q.f=A.kD7(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGE()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bIN(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mv(u,!q.e.dgw(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajC.ku(C.m,C.m)){w=q.a
w.toString
q.e.dG7(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cq)
w=q.c
w.toString
w=A.a1Q(w,D.yh)
w=w==null?null:w.a
w.toString
q.boz(w)}else{q.a.toString
if(!D.Hb.G(0,D.Hb))q.e.dKV(D.Hb)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cq)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.caS()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1Q(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aUW(C.e.a0(o)))return C.a4
w=q.aom(o)
v=q.f
v===$&&B.c()
u=v.b_t(w)
v=q.r
v===$&&B.c()
t=v.bAL(n,w)
v=q.e
v.bCX(t,u,new A.iAC(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bYG(t)
v=B.T(o).j("a1<1,JW>")
r=B.E(new B.a1(o,new A.iAD(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iAE(w))
return new A.aw9(new B.je(C.e_,p,C.ew,C.v,r,p),p)},
bhj(d,e,f){var w,v,u,t=this,s=new B.c9($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bN7(0,d)
v=t.a
v.toString
u=r.b8u(w,v,s)
t.a.toString
return A.lfp(new B.dn(s,x.h),d,null,u,new A.iAw(t,e),t.gcSc(),D.Hb,t)},
cSf(d){var w,v,u=this,t=u.aom(d.ga3_(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_O(w,w.d,t,d.ga3_(0))
s=u.aUW(t)
if(!s)u.boC(v,!0)
u.a.toString
u.e.bES(D.Cq,3,v)},
boz(d){var w,v=this,u=v.aom(d.e),t=v.r
t===$&&B.c()
w=t.bAL(d,u)
if(!v.aUW(u))v.boC(w,!0)
v.a.toString
v.e.bES(D.Cq,Math.max(1,2),w)},
boC(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_t(d.a)
t=r.e.bCX(w,u,new A.iAx(r,u,!0))
v=w.b
C.b.a3(t,new A.iAy(A.ki0(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Md(0)},
aom(d){var w=C.e.a0(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSd(d,e,f){B.a6K().$1(J.cc(e))
this.a.toString},
cYe(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdgv())return
w.a.toString
D.Hb.a2S(new A.iAz(w),new A.iAA(w))},
brH(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1Q(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_O(w,w.d,t.aom(v),v)
v=t.e
t.a.toString
v.brG(v.aR0(u.rB(0,Math.max(1,2)),u),D.Cq)
t.k(new A.iAB())},
aUW(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bfI.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bIL.prototype={
F(){},
dEf(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a0(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hca[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.k9Y?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kSr(),new A.e0F(t),null)},
bYF(d,e){return null}}
A.cvS.prototype={}
A.bPP.prototype={}
A.cKY.prototype={}
A.hCS.prototype={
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
C.a7.fL(r,u,u+q.gE(s),s)
u+=q.gE(s)}p.a=null}}
A.VN.prototype={
I1(d,e){var w=null,v=B.yb(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMB(d,new B.F6(v,u.j("F6<1>")),e)
t.hL(new A.dpd(v),new A.dpe(v),x.H)
return B.aS9(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpf(this,d),1)},
xn(d,e,f,g){return this.cMC(d,e,f,g)},
cMB(d,e,f){return this.xn(d,e,f,!1)},
cMC(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dp9(c9)
c3=new A.dp8(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpb(c1,r,d0)
o=null
a9=A.l1o()
n=a9
m=new A.dp7(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.SU()
a6=!new B.A(Date.now(),0,!0).cE(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.SU()),$async$xn)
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
h=o==null?null:B.SU().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_p[B.e8(b0)-1]
b1=B.S(b0)<=9?"0":""
b2=C.h.q(B.S(b0))
b3=C.jz[B.z(b0)-1]
b4=C.h.q(B.u(b0))
b5=B.dz(b0)<=9?" 0":" "
b6=C.h.q(B.dz(b0))
b7=B.er(b0)<=9?":0":":"
b8=C.h.q(B.er(b0))
b9=B.x7(b0)<=9?":0":":"
b9=a6+", "+b1+b2+" "+b3+" "+b4+b5+b6+b7+b8+b9+C.h.q(B.x7(b0))+" GMT"
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.SU().c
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
return B.e(c3.$1(B.SU()),$async$xn)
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
if(i===0){i=B.kzR(j.b,c1.a)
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
a4=B.ch(c6)
B.Uw(new B.aeS("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Rr?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kpz()),$async$xn)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.U5?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kpz()),$async$xn)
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
if(this!==e)w=e instanceof A.VN&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dpg.prototype={
b8u(d,e,f){var w=this,v=w.dEf(e.c,d,e),u=w.bYF(d,e)
return new A.VN(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c7L()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e0G.prototype={}
A.bqv.prototype={
gLm(){return D.bQ5}}
A.asE.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asE(w.bEX(0,new B.mU(v.a-e,v.b-e,u)).bEX(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dxQ(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqv(this.a)
w=x.D
v=v.b
return new A.asE(A.d9x(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dxR(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqv(this.a)
w=x.D
v=v.b
return new A.asE(A.d9x(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aC1(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cL_(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aC1(0,e,!1)},
gLm(){return new B.iL(this.dl6(),x.bz)},
dl6(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n
return function $async$gLm(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.a,q=r.b,s=s.b,p=s.b,o=r.a,s=s.a,r=w.a
case 2:if(!(q<=p)){v=4
break}n=o
case 5:if(!(n<=s)){v=7
break}v=8
return d.b=new A.uo(r,n,q),1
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
A.bIM.prototype={
b_O(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aK0(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kwd(B.v5(w.bb(0,v.Lb(0,C.ab)),w.aO(0,v.Lb(0,C.ab))),this.a,f)},
bAL(d,e){return this.b_O(d,null,e,null)}}
A.ajg.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajg&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bIN.prototype={
bZV(d,e){return this.d.b9(0,e,new A.e0H(this,d,e))}}
A.Hj.prototype={
ga3_(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.Vz.prototype={
cm9(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiN(),m=o.e,l=o.MZ(new B.ad(n.a,n.d),m)
n=o.gaiN()
w=o.MZ(new B.ad(n.c,n.b),m)
v=o.aK_(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.kgM(t,q,r,u)}p=o.MZ(o.gaiN().geb(),m)
n=o.gaiN()
return A.l8l(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.l8Q(w.f,w.r):v},
gaGJ(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dLK(d){var w=this
if(d.G(0,w.r))return w
return A.dhE(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dLM(d){var w=this
if(d===w.f)return w
return A.dhE(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dLL(d){var w=this
if(D.OH===w.a)return w
return A.dhE(w.d,D.OH,null,null,w.r,w.f,w.w,w.e)},
bN5(d,e){var w=this,v=w.ceK(d)
return A.dhE(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
ceK(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u6(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Sj(d,w)},
aiV(d){return this.ys(d,null)},
MZ(d,e){var w=e==null?this.e:e
return this.a.bJ3(d,w)},
ajI(d){return this.MZ(d,null)},
aK_(d){var w=this,v=d==null,u=w.ys(D.aL4,v?w.e:d)
return 2*Math.abs(w.ys(D.aeC,v?w.e:d).a-u.a)},
b9h(){return this.aK_(null)},
aK0(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiN(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aK0(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.az8(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLm(d,e,f){var w=f?-1:1,v=B.lT(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h8(v,e)},
bLl(d,e){return this.bLm(d,e,!0)},
bBe(d){return C.e.ah(d,-1/0,1/0)},
bJ2(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.awN(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aK_(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MZ(new B.ad(r,t.b),v)},
aij(d){return this.bJ2(d,null)},
bFy(d,e){var w=this,v=A.awN(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aK0(e,w.e))
return w.ajI(w.aiV(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.Vz&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cwI.prototype={}
A.eab.prototype={}
A.cwJ.prototype={}
A.cUU.prototype={
duv(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czf(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cUW(r,d),w),new A.cUX(d),v),v.j("ak.E"))
u=A.kin(q)
t=o.bb(0,p).jg(0,2)
return d.bN5(d.MZ(A.awN(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czf(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sj(r,u))}w=x._
l=B.E(new B.a1(l,new A.cUV(d),w),w.j("ak.E"))
q=A.kin(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRl.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.hd("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4v(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().MZ(q.gdY().bLl(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bN5(v,q.gdY().bBe(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cw(0,new A.a5q(u,t.b,t.c))
r=A.l8R(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mn(d,e,f,g){return this.b4v(d,e,f,null,C.ab,g)},
dBt(d,e,f,g,h){return this.b4v(d,e,f,null,g,h)},
bLn(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dLM(d)
u.gdY()
v=u.a
u.cw(0,new A.a5q(w,v.b,v.c))
u.pk(new A.bwR(f,g,u.gdY()))
return!0},
b6s(d,e,f){return this.bLn(d,e,null,f)},
dBo(d,e,f,g,h,i){return new B.c3W(this.b4v(d,e,!0,null,h,i),this.bLn(f,!0,null,i))},
c1y(d){var w,v=this
if(!d.G(0,D.bwJ)&&!d.G(0,v.gdY().r)){w=v.a
v.cw(0,new A.a5q(v.gdY().dLK(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dLL(e)
if(o==null)o=A.kzi(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bh2(u)
if((w&2)===0)q.JA(D.a09)
if((w&16)!==0)q.Jz(D.a09)
t=q.bkY(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRr(D.a09,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRq(D.a09,p.gdY()))}p=$.iJ.kV$
p===$&&B.c()
w=q.gb1b()
p.ajf(w)
p=$.iJ.kV$
p===$&&B.c()
p.aAO(w)
if(!D.r8.G(0,D.r8)){q.bid()
q.bnm()}}r.cw(0,new A.a5q(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajD&&d instanceof A.aRp){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBt(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kb()}}
A.a5q.prototype={}
A.aec.prototype={
i1(d){return this.w!==d.w},
a2D(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.alQ)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVe.prototype={}
A.alQ.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGq.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGo.prototype={}
A.bvl.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvl)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lBB(),C.bK,C.d4,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bvW.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8y,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bvW
else w=!0
return w}}
A.avZ.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.avZ)if(D.T3.G(0,D.T3))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OH,D.T3,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRN,null,!1,this.dx,C.ka])}}
A.aOI.prototype={
N(){return new A.bVH(null,null,null)}}
A.bVH.prototype={
ap(){this.c9W()
this.d4v()
$.bv.T$.push(new A.fCk(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cm(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.c9X()},
D(d){var w,v=this,u=null
v.NS(d)
v.a.toString
w=B.a([B.Wb(0,B.PH(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Co(B.lR(new A.fCj(v,B.If(new B.je(C.e_,u,C.ew,C.v,w,u),C.v,u))),u)},
dch(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1y(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bv.T$.push(new A.fCh(this,w,v,d))}},
gFo(){this.a.toString
return!1},
d4v(){var w=null,v=this.a.d,u=A.kzi(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRl(new B.mW(w,w,x.f2),new A.a5q(u,v,t),$.a2())
t.fO()
t.hP$.L(0,v.gcBs())
this.e=v}}
A.beQ.prototype={
ap(){this.az()
this.a.toString},
ne(){var w=this.oq$
if(w!=null){w.bo()
w.kb()
this.oq$=null}this.x9()}}
A.beR.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bvj.prototype={
bEX(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvj(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqz.prototype={
b8O(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dqA(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tQ.MX(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cox.prototype={
bC(){var w=this.c5W(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cow.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cW5.prototype={
bC(){var w=D.bPC.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwx.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bF6.prototype={
ld(d,e){return this.c0_(0,e)},
c0_(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aXQ(b3.a0B(),B.a([],x.b5),B.aH(x.er),new A.bt7(new B.dn(new B.c9($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQj()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQj()
if(j==null)j=x.x.a(j)
j.no(new A.dMK(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.ld5(f)
throw B.K(a2)}a2=J.l0_(b0)
l=null
if(m){l=b3.gQj()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQj()
a4=A.l03(g,f,j==null?d.a(j):j)}else a4=A.leC(g,f)
a3=b3.gaC4()
a4.anX()
a4.c=a3
a4.anX()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.anX()
a4.f=a3
a4.anX()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("F6<1>")
a6=new B.F6(a3,a5)
a7=new B.F6(a3,a5)
a2.a.adV(a6.gqj(a6),new B.F6(a3,a5).gBW(),a7.geQ(a7),!0)
w=9
return B.e(e.ld(0,a4),$async$ld)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.Rr?10:12
break
case 10:throw b1
w=11
break
case 12:o=a2
n=B.ch(b1)
w=!J.H(q,3)?13:15
break
case 13:a2=o
a3=n
A.a6j(a2,a3)
if(a1.b(A.a6j(a2,a3)))a2=A.a6j(a2,a3)
else{A.a6j(a2,a3)
A.a6j(a2,a3)
A.a6j(a2,a3)
a5=new B.c9($.cr,a0)
A.a6j(a2,a3)
a5.a=8
a5.c=A.a6j(a2,a3)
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
A.a6i(a2)
if(a1.b(A.a6i(a2)))a2=A.a6i(a2)
else{A.a6i(a2)
A.a6i(a2)
A.a6i(a2)
a3=new B.c9($.cr,a0)
A.a6i(a2)
a3.a=8
a3.c=A.a6i(a2)
a2=a3}w=22
return B.e(a2,$async$ld)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dML(),null,null,null).b4(0).hh(new A.dMM())
case 18:w=23
return B.e(B.Ad(A.kH0(q),null,i),$async$ld)
case 23:a2=new B.c9($.cr,k)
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
A.bHx.prototype={
a0B(){this.aL2()
var w=this.x
return new B.Pt(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjr.prototype={
gQj(){return this.CW}}
A.bNn.prototype={}
A.u6.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z7(w,null).m(this.a)+", longitude:"+B.z7(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u6&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(uo)","bG(kgE)","bG(Qe)","~(aAY)","C(ajm)","Q(wa)","~(zS)","wa(uo)","~(X0)","akE(C)","~(H0)","~(xX)","~(ahV)","~(ahW)","~(a3d)","~(at,el)","~(JQ)","xS(kN,r_)","~([@])","~(@)","~(Eq)","Q(r_)","akF()","~(GZ)","~(wU,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qL(Qe)","C(kgE)","C(Qe)","~(W8)","~(N1)","dq(r)","~(Hj)","~(wa,at,el?)","Hj(r0)","~(H_)","JW(ajg)","r(JW,JW)","~(uo)","r(wa,wa)","~(Hj,my<Hj>)","ad(u6)","aed(B,bY)","aec(B,avZ,Vz)","amu<0^>(eU<0^>,eU<0^>)<de>","aEQ(eU<ad>,eU<ad>)","C(C,Vz)","Q(ZX)","Q(at,el)","uo(wa)"])
A.jqZ.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jU8.prototype={
$1(d){return d.a},
$S:z+6}
A.jU9.prototype={
$1(d){return d.a},
$S:z+6}
A.jUa.prototype={
$1(d){return d.b},
$S:z+6}
A.jUb.prototype={
$1(d){return d.b},
$S:z+6}
A.iTT.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iTU.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iTW.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iTX.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iTS.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a0,w,w,!0,w,w,new A.iTQ(d),w,w),B.aY(C.fN,w,new A.iTR(d),w)],x.p),w,w,w,D.lqO)},
$S:6}
A.iTQ.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iTR.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iTV.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iU2.prototype={
$1(d){var w=this.a
return w.k(new A.iU1(w,d))},
$S:5}
A.iU1.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iU3.prototype={
$1(d){return this.a.k(new A.iU0())},
$S:3}
A.iU0.prototype={
$0(){},
$S:0}
A.iU4.prototype={
$1(d){var w=this.a
return w.k(new A.iU_(w,d))},
$S:5548}
A.iU_.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iU5.prototype={
$0(){var w=this.a
return w.k(new A.iTZ(w,this.b))},
$S:0}
A.iTZ.prototype={
$0(){return C.b.cc(this.a.ay,this.b)},
$S:0}
A.iU6.prototype={
$0(){var w=this.a
return w.k(new A.iTY(w))},
$S:0}
A.iTY.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.M,v),t=new B.Z(C.M,v)
v=new B.Z(C.M,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.baR(u,t,v))},
$S:0}
A.i14.prototype={
$0(){var w=this.a
return w.k(new A.i13(w))},
$S:0}
A.i13.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i17.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5549}
A.iU8.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iU9.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iUf.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iUg.prototype={
$1(d){var w=this.a
return w.k(new A.iUe(w,d))},
$S:869}
A.iUe.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iUh.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iUd())},
$S:139}
A.iUd.prototype={
$0(){},
$S:0}
A.iUi.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iUa.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iUb.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iUc.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iU7.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iUl.prototype={
$1(d){var w=this.a
return w.k(new A.iUk(w,d))},
$S:5}
A.iUk.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iUm.prototype={
$0(){var w=this.a
return w.k(new A.iUj(w))},
$S:0}
A.iUj.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cWX.prototype={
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
A.cWY.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:70}
A.dXS.prototype={
$0(){return this.a.d7F(this.b)},
$S:0}
A.dXR.prototype={
$1(d){return d.ga11()},
$S(){return this.a.$ti.j("Q(CC<1>)")}}
A.dDr.prototype={
$1(d){var w,v,u=this,t=u.a.a1N(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:895}
A.di6.prototype={
$0(){},
$S:0}
A.dhH.prototype={
$0(){return B.X1(this.a,-1,null)},
$S:517}
A.dhI.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiw()
d.T=u
d.aL=w.gcES()
d.aP=v.gEW()
d.bj=v.gb51()
d.bn=u},
$S:518}
A.dhJ.prototype={
$0(){return B.ae2(this.a,null,null)},
$S:582}
A.dhK.prototype={
$1(d){d.p2=this.a.d.gCx()},
$S:583}
A.dhL.prototype={
$0(){return B.ebe(this.a,null)},
$S:529}
A.dhM.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhG()},
$S:493}
A.dhG.prototype={
$1(d){},
$S:74}
A.dhN.prototype={
$0(){return B.aPD(this.a,null)},
$S:584}
A.dhO.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhF()},
$S:588}
A.dhF.prototype={
$1(d){},
$S:74}
A.dhP.prototype={
$0(){return B.kC6(this.a,null)},
$S:1018}
A.dhQ.prototype={
$1(d){var w=this.a
d.ax=w.gcFT()
d.ay=w.gcFV()
d.ch=w.gcFR()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1017}
A.di5.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFy(d.gj9(),v)
t.JA(D.a0a)
t.Jz(D.a0a)
t.a.d.Mn(u,v,!0,D.a0a)},
$S:590}
A.di2.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.di4(d,this.a,f)
d.fO()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.di3(d,w,f),x.P)},
$S:5550}
A.di4.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.di3.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.di_.prototype={
$0(){var w,v=this.a.gP5(),u=this.b.a
A:{C.anb.G(0,u)
C.an4.G(0,u)
C.ana.G(0,u)
C.an5.G(0,u)
w=C.FF.G(0,u)
if(w){w=C.FF
break A}w=C.FD.G(0,u)
if(w){w=C.FD
break A}w=C.FE.G(0,u)
if(w){w=C.FE
break A}w=C.FC.G(0,u)
if(w){w=C.FC
break A}w=null
break A}w=v.h(0,w)
return w==null?null:w.a[1]},
$S:901}
A.di0.prototype={
$0(){var w=this.a.gaTh().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:901}
A.di1.prototype={
$0(){var w=this.a.gaTg().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:901}
A.dhW.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kiK(new B.bH(d,w),1,w.j("F.E")).I(0,A.kFf(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dhY(f,g),g.j("eU<0>"))
w=new A.dhX(e,v)
v.b0(0,w)
return new A.dhZ(v,w)},
$S:5552}
A.dhY.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kFf(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.dhX.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dhZ.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dhT.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzM(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjV()).bg(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bg(0,5)
m=l.a.d
k=m.gdY()
v=m.gdY()
u=m.gdY()
t=v.d
s=v.e
r=v.ys(t,s).bb(0,v.r.pt(C.ab))
q=v.a
p=q.Sj(u.d,s)
o=q.Sj(t,s)
v=(v.f!==0?v.bLm(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sj(k.d,u)
p=o.bb(0,n)
m.Mn(v.bJ3(k.f!==0?k.bLl(o,p):p,u),l.a.d.gdY().e,!0,D.a0b)},
$S:285}
A.dhU.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mn(w.gdY().d,w.gdY().e+v,!0,D.a0b)},
$S:1058}
A.dhV.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6s(w.gdY().f+v,!0,D.a0b)},
$S:1058}
A.dhS.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8y,C.yV,1,t,s)
w.fO()
q=w.jd$
q.b=!0
q.a.push(new A.dhR(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c5K([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.dhR.prototype={
$1(d){if(d.gvz())this.a.e0(0)
if(d===C.dJ)this.a.a24(0)},
$S:69}
A.ixq.prototype={
$1(d){return d instanceof B.Nx},
$S:67}
A.hp7.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5F(w)},
$S:895}
A.hp8.prototype={
$0(){return new B.iL(this.bPj(),x.Q)},
bPj(){var w=this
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
a1=D.tQ.MX(0,a0.a,a0.b,o)
a2=new A.hp9(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5554}
A.hp9.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q2(B.v5(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5555}
A.hJj.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8O(o.b.b,d).a
v=o.c.b
if(!n.bzO(w,v))return D.a50
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kMk(s,t,q.a,q.b,p.a,p.b)<=m)return D.a4Z}return D.a5_},
$S:z+11}
A.hJl.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2n$
if(w==null)w=C.cO
$.bU()
r.c.oe(w,B.ck())}w=r.c
v=p.b
u=p.w
u.toString
w.kH(v,u)
u=$.bU().r
v=x.v
p.b=new B.fo(u,C.bZ,q,q,B.a([],v))
p.w=null
if(p.e){t=p.c
s=p.r
s.toString
w.kH(t,s)
p.c=new B.fo(u,C.bZ,q,q,B.a([],v))
p.r=null
w.a.restore()}}r.c.kH(p.a,p.d)
p.a=new B.fo($.bU().r,C.bZ,q,q,B.a([],x.v))
p.d=B.ck()},
$S:0}
A.hJk.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8O(n.c.b,d).a
v=B.eN()
l=n.d
v.slx(l.b)
if(!m.bzO(w,v.c2()))return D.a50
u=l.gbKU()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.He.G(0,D.He)
$.bU()
q=B.ck()
q.c=v.c2()
q.d=C.vj
q.e=C.Gi
q.b=C.da
q.a=C.jk
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dWh(w,!1,l,m,D.bki,s)
o.ccu(m,!1,w,D.bki,l,s)
o.dfp(p)}return D.a5_},
$S:z+11}
A.hJg.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hJh.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hJf.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hJi.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cSu.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDq.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5556}
A.dWi.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjD(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jS(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iAG.prototype={
$0(){},
$S:0}
A.iAH.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kik(C.aa,w,w,w,w,C.oI,C.aub,w,u,!1,!1,!1,v.a.c.b,C.q7,1,w)},
$S:5557}
A.eeW.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bY9(t)
r.toString
u=u.b
w=C.e.f8(s.Sj(new A.u6(0,-180),t).a/u)
v=C.e.f3(s.Sj(new A.u6(0,180),t).a/u)
return new A.akF(A.kwd(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0w.prototype={
$1(d){return null},
$S:z+3}
A.e0v.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0z.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e0y.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e0E.prototype={
$1(d){this.b.dLH(new A.e0A(this.a))},
$S:z+3}
A.e0A.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e0D.prototype={
$1(d){var w=this.a
this.b.a2S(new A.e0B(w),new A.e0C(w))},
$S:z+4}
A.e0C.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e0B.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0u.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0t.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0s(w),x.P)},
$S:z+4}
A.e0s.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0x.prototype={
$1(d){B.a6K().$1(J.cc(d))
return!1},
$S:825}
A.e0n.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0o.prototype={
$1(d){return d.e},
$S:z+53}
A.e0p.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0m.prototype={
$1(d){return d.Q&&this.a!==D.Cq},
$S:z+7}
A.e0k.prototype={
$1(d){return!0},
$S:z+7}
A.e0l.prototype={
$1(d){return!0},
$S:z+7}
A.e0r.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iAF.prototype={
$1(d){return new A.Hj(d)},
$S:z+38}
A.iAC.prototype={
$1(d){return this.a.bhj(d,!1,this.b)},
$S:z+9}
A.iAD.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.bZV(w.e,u.c)
w=w.gaGJ()
t.a.toString
return new A.JW(v,null,s,w,u,new A.aYE(v,u))},
$S:z+40}
A.iAE.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iAw.prototype={
$1(d){if(this.b)this.a.cYe(d)},
$S:z+42}
A.iAx.prototype={
$1(d){return this.a.bhj(d,this.c,this.b)},
$S:z+9}
A.iAy.prototype={
$2(d,e){var w=this.a
return C.e.X(A.ki0(d.e).bb(0,w).gzM(),A.ki0(e.e).bb(0,w).gzM())},
$S:z+43}
A.iAA.prototype={
$1(d){this.a.brH()},
$S:z+3}
A.iAz.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYf())},
$S:z+4}
A.iAB.prototype={
$0(){},
$S:0}
A.e0F.prototype={
$1(d){var w,v=d.ow(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cM("Missing value for placeholder: {"+B.d(d.ow(1))+"}",null))},
$S:81}
A.jk2.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ch(s)
r.d.pu(w,v)
J.ke2(r.e.c2())
return}},
$S:864}
A.jk3.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpd.prototype={
$1(d){this.a.bB(0)
return null},
$S:1367}
A.dpe.prototype={
$1(d){this.a.bB(0)
return null},
$S:110}
A.dpf.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A4("URL",v.a,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,u),B.A4("Fallback URL",v.b,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,u),B.A4("Current provider",this.b,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,x.fK)],x.bw)},
$S:159}
A.dp9.prototype={
$0(){return B.qE(new A.dpa(this.a))},
$S:0}
A.dpa.prototype={
$0(){var w=$.v0.EF$
w===$&&B.c()
return w.aDy(this.a)},
$S:0}
A.dp8.prototype={
$1(d){return B.auV(d).bU(this.a,x.E)},
$S:5558}
A.dpb.prototype={
bNK(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.keg("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lvN(s,new A.dpc(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3c(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNK(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5559}
A.dpc.prototype={
$2(d,e){this.a.a.L(0,new A.IL(d,e))
return null},
$S:5560}
A.dp7.prototype={
$2$bytes$headers(d,e){return},
$S:5561}
A.cL_.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5562}
A.e0H.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:126}
A.e0I.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRu||w instanceof A.aRt||w instanceof A.aRo))e.a.ph(0,d)},
$S:z+44}
A.cUW.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cUX.prototype={
$1(d){return A.awN(d,-(this.a.f*0.017453292519943295))},
$S:305}
A.cUV.prototype={
$1(d){return A.awN(d,-(this.a.f*0.017453292519943295))},
$S:305}
A.fCk.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCj.prototype={
$2(d,e){var w,v=this.a
v.dch(e)
w=v.e
w===$&&B.c()
return new A.aed(new A.fCi(v,this.b),w,null)},
$S:z+46}
A.fCi.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aec(new A.cVe(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCh.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bwQ(D.i0o,this.c))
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
t=s.duv(w.gdY())
w.dBt(t.d,t.e,!1,C.ab,D.ajD)}}},
$S:17}
A.dqA.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OK.b9g(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tQ.MX(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C7(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:126}
A.dMK.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dML.prototype={
$1(d){},
$S:864}
A.dMM.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b68.prototype
w.c8n=w.F
w=A.br2.prototype
w.c5d=w.bQ
w=A.a2M.prototype
w.c6o=w.D
w=A.bfI.prototype
w.caS=w.F
w=A.bIL.prototype
w.c7L=w.F
w=A.beQ.prototype
w.c9W=w.ap
w=A.beR.prototype
w.c9X=w.F
w=A.bwx.prototype
w.c5W=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bea.prototype,"gden","Zo",1)
v(o,"gdem","aeI",1)
w(o,"gcWM","abM",1)
v(o=A.beb.prototype,"gdeo","aeK",1)
u(o,"gcRr","cRs",22)
w(o,"gcwV","a7N",1)
w(o=A.aXQ.prototype,"gd7M","d7N",0)
w(o,"gd7O","d7P",0)
w(o,"gd7Q","d7R",0)
u(o,"gd7G","d7H",29)
t(o,"gd7K","d7L",17)
w(o,"gd7I","d7J",0)
s(A,"lDc",2,null,["$1$2","$2"],["kFo",function(d,e){return A.kFo(d,e,x.C)}],48,0)
r(A,"lDd","ljh",49)
u(A.am2.prototype,"gboK","cNq",8)
w(o=A.aRv.prototype,"gbJi","dCz",0)
u(o,"gb1b","dpl",23)
u(o,"gcRh","cRi",25)
u(o,"gcRp","cRq",12)
u(o,"gcRf","cRg",33)
u(o,"gcRj","cRk",34)
u(o,"gcRl","cRm",39)
u(o,"gcRn","cRo",13)
u(o,"gcFT","cFU",14)
u(o,"gcFV","cFW",15)
u(o,"gcFR","cFS",16)
u(o,"gcNo","cNp",5)
u(o,"gcG4","cG5",5)
u(o,"gcDE","cDF",5)
u(o,"gcCo","cCp",5)
u(o,"gcs6","cs7",8)
w(o,"gcCq","cCr",0)
u(o,"gcES","cET",18)
w(o,"gcCN","cCO",0)
w(o,"gd0f","axi",0)
u(o,"gcxw","cxx",8)
t(o,"gcR0","cR1",19)
q(o=A.bcm.prototype,"gd7m",0,0,function(){return[null]},["$1","$0"],["bvi","bvh"],20,0,0)
u(o,"gcXp","cXq",21)
u(o,"gcS2","cS3",10)
w(o=A.bCy.prototype,"gEW","dCU",0)
w(o,"gb51","b52",0)
w(o,"gCx","dCy",0)
u(o,"gaiw","SB",10)
w(A.bcG.prototype,"gbq6","cSb",0)
u(o=A.akF.prototype,"gdev","dew",2)
u(o,"gdex","dey",2)
u(o,"gdez","deA",2)
t(o=A.wa.prototype,"gcQX","cQY",26)
t(o,"gcQW","bpX",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1B","F"],28,0,0)
u(o=A.bcF.prototype,"gcSe","cSf",36)
q(o,"gcSc",0,3,null,["$3"],["cSd"],37,0,0)
w(o,"gcYf","brH",0)
w(o=A.aRl.prototype,"gcBs","cBt",0)
w(o,"gix","F",0)
r(A,"lBB","kyv",50)
p(A,"mb1","a6i",51)
r(A,"mb2","a6j",52)
p(A,"mb0","kH0",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajm,A.baR,A.bt7,A.aN6,A.aCe,A.aXQ,A.bXs,A.cFu,A.dDp,A.iGg,A.aQQ,A.r0,A.am2,A.bCy,A.aAY,A.bwV,A.b7C,A.bfm,A.br2,A.aPv,A.btV,A.a2M,A.hHP,A.ebB,A.bHG,A.e0g,A.e0h,A.bIK,A.e0i,A.e0j,A.e0q,A.bIL,A.bPP,A.cKY,A.e0G,A.bIM,A.ajg,A.bIN,A.Hj,A.Vz,A.cwI,A.cwJ,A.a5q,A.cVe,A.cGo,A.bvl,A.bvW,A.avZ,A.bvj,A.dqz,A.bwx,A.cow,A.cW5,A.u6])
u(B.mN,[A.jqZ,A.jU8,A.jU9,A.jUa,A.jUb,A.iTT,A.iTS,A.iU2,A.iU3,A.iU4,A.i17,A.iUg,A.iUh,A.iU7,A.iUl,A.cWX,A.dXR,A.dDr,A.dhI,A.dhK,A.dhM,A.dhG,A.dhO,A.dhF,A.dhQ,A.di5,A.di2,A.di3,A.dhW,A.dhT,A.dhU,A.dhV,A.dhS,A.dhR,A.ixq,A.hp7,A.hp9,A.hJj,A.hJk,A.dDq,A.e0w,A.e0v,A.e0z,A.e0y,A.e0E,A.e0A,A.e0D,A.e0C,A.e0B,A.e0u,A.e0t,A.e0s,A.e0x,A.e0n,A.e0o,A.e0p,A.e0m,A.e0k,A.e0l,A.e0r,A.iAF,A.iAC,A.iAD,A.iAw,A.iAx,A.iAA,A.iAz,A.e0F,A.jk2,A.dpd,A.dpe,A.dp8,A.dpb,A.dp7,A.cL_,A.cUW,A.cUX,A.cUV,A.fCk,A.fCi,A.fCh,A.dML,A.dMM])
u(B.tX,[A.a4F,A.a4G])
u(B.uG,[A.bea,A.beb])
u(B.p0,[A.iTU,A.iTW,A.iTX,A.iTQ,A.iTR,A.iTV,A.iU1,A.iU0,A.iU_,A.iU5,A.iTZ,A.iU6,A.iTY,A.i14,A.i13,A.iU8,A.iU9,A.iUf,A.iUe,A.iUd,A.iUi,A.iUa,A.iUb,A.iUc,A.iUk,A.iUm,A.iUj,A.dXS,A.di6,A.dhH,A.dhJ,A.dhL,A.dhN,A.dhP,A.di4,A.di_,A.di0,A.di1,A.dhX,A.dhZ,A.hp8,A.hJl,A.hJg,A.hJh,A.hJf,A.hJi,A.cSu,A.dWi,A.iAG,A.eeW,A.iAB,A.jk3,A.dpf,A.dp9,A.dpa,A.e0H,A.dqA,A.dMK])
u(B.U,[A.azx,A.aed,A.aU4,A.aRy,A.bCN,A.JW,A.aYF,A.aOI])
u(B.ac,[A.c7f,A.b68,A.bcm,A.bZu,A.bfh,A.bcG,A.bfI,A.beQ])
u(B.a_C,[A.c7k,A.bfi])
u(B.qQ,[A.cWY,A.dhY,A.iAH,A.iAE,A.iAy,A.dpc,A.e0I,A.fCj])
t(A.IL,A.bXs)
t(A.cFv,A.cFu)
t(A.cR3,A.cFv)
t(A.dWM,A.dDp)
t(A.aQR,B.dG)
u(B.alN,[A.ua,A.akE,A.dtn,A.bF5,A.cRC,A.alQ,A.cGq])
u(A.r0,[A.bwT,A.aRu,A.aRt,A.aRo,A.avY,A.aRq,A.bwO,A.bwP,A.aRn,A.bwM,A.aRm,A.aRs,A.aRr])
u(A.bwT,[A.aRp,A.bwN,A.bwL,A.bwS,A.bwR,A.bwQ])
u(B.a92,[A.bfd,A.cf5,A.beY])
t(A.amu,A.bfd)
t(A.aEQ,A.cf5)
t(A.b4Z,A.beY)
t(A.aRv,A.b68)
u(B.aw,[A.bGt,A.aw9])
t(A.bfj,A.bfi)
t(A.b7B,A.bfj)
t(A.agx,A.b7C)
t(A.agy,A.bCN)
t(A.b7A,A.bfh)
t(A.F2,A.bfm)
t(A.dWh,A.hHP)
t(A.eeV,A.e0g)
t(A.akF,A.e0h)
t(A.uo,B.mU)
t(A.Qe,A.e0i)
t(A.wa,B.rs)
t(A.aYE,B.Ca)
t(A.bcF,A.bfI)
t(A.cvS,A.bPP)
t(A.hCS,B.aqC)
t(A.VN,B.uT)
t(A.dpg,A.bIL)
u(A.e0G,[A.bqv,A.asE])
t(A.eab,A.cwI)
t(A.cUU,A.cwJ)
t(A.aRl,B.f_)
t(A.aec,B.wV)
t(A.beR,A.beQ)
t(A.bVH,A.beR)
t(A.cox,A.bwx)
t(A.bF6,B.aqm)
t(A.bHx,B.aK5)
t(A.bNn,A.bHx)
t(A.bjr,A.bNn)
w(A.bXs,B.dK)
v(A.b68,B.m4)
w(A.beY,A.am2)
w(A.bfd,A.am2)
w(A.cf5,A.am2)
w(A.b7C,A.aPv)
v(A.bfh,A.a2M)
w(A.bfi,A.btV)
w(A.bfj,A.br2)
w(A.bfm,A.aPv)
v(A.bfI,B.m4)
w(A.bPP,A.cKY)
v(A.beQ,B.Lj)
v(A.beR,B.m4)
w(A.bNn,B.Zp)})()
B.pq(b.typeUniverse,JSON.parse('{"azx":{"U":[],"q":[],"w":[]},"a4F":{"U":[],"q":[],"w":[]},"bea":{"ac":["a4F"]},"c7f":{"ac":["azx"]},"c7k":{"cH":[]},"a4G":{"U":[],"q":[],"w":[]},"beb":{"ac":["a4G"]},"aN6":{"dMt":["0&"]},"aCe":{"dMt":["1"]},"aQR":{"dG":["u6"],"dx":["u6"],"dx.T":"u6","dG.T":"u6"},"bwT":{"r0":[]},"aRu":{"r0":[]},"aRt":{"r0":[]},"aRo":{"r0":[]},"aRp":{"r0":[]},"avY":{"r0":[]},"aRq":{"r0":[]},"bwN":{"r0":[]},"bwO":{"r0":[]},"bwP":{"r0":[]},"aRn":{"r0":[]},"bwL":{"r0":[]},"bwS":{"r0":[]},"bwM":{"r0":[]},"aRm":{"r0":[]},"bwR":{"r0":[]},"aRs":{"r0":[]},"aRr":{"r0":[]},"bwQ":{"r0":[]},"amu":{"eU":["1"],"cH":[]},"aEQ":{"eU":["ad"],"cH":[]},"aed":{"U":[],"q":[],"w":[]},"b4Z":{"eU":["1"],"cH":[]},"aRv":{"ac":["aed"]},"aU4":{"U":[],"q":[],"w":[]},"bcm":{"ac":["aU4"]},"bGt":{"aw":[],"q":[],"w":[]},"aRy":{"U":[],"q":[],"w":[]},"bZu":{"ac":["aRy"]},"agy":{"U":[],"q":[],"w":[]},"b7B":{"btV":["1","F2<1>"],"cH":[]},"b7A":{"a2M":["F2<1>","agx<1>","agy<1>"],"ac":["agy<1>"],"a2M.0":"F2<1>"},"bCN":{"U":[],"q":[],"w":[]},"aw9":{"aw":[],"q":[],"w":[]},"JW":{"U":[],"q":[],"w":[]},"bcG":{"ac":["JW"]},"uo":{"mU":["r"],"mU.T":"r"},"wa":{"cH":[]},"aYE":{"Ca":[],"pf":[]},"aYF":{"U":[],"q":[],"w":[]},"bcF":{"ac":["aYF"]},"VN":{"uT":["VN"],"uT.T":"VN"},"aRl":{"f_":["a5q"],"cH":[]},"aec":{"wV":["alQ"],"ey":[],"eh":[],"q":[],"w":[],"wV.T":"alQ"},"aOI":{"U":[],"q":[],"w":[]},"bVH":{"ac":["aOI"]},"bF6":{"a8S":[]},"bjr":{"Zp":[]}}'))
B.kkt(b.typeUniverse,JSON.parse('{"am2":1,"beY":1,"bfd":1,"b7C":1,"bfh":1,"bfi":1,"bfj":1,"bfm":1,"aPv":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zp"),R:w("tU<C>"),F:w("aZ<Lq>"),e:w("cS<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("bt7<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iY<E_>"),Z:w("iY<Ed>"),c:w("iY<JB>"),f:w("iY<yc>"),b2:w("iY<CM>"),aI:w("a0H<kG>"),B:w("uQ<~()>"),fA:w("IL"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u6>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bwV>"),g:w("P<ad>"),ds:w("P<ax8>"),v:w("P<mR>"),h6:w("P<agx<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMt<h<r>>>"),s:w("P<f>"),gM:w("P<uo>"),l:w("P<wa>"),eP:w("P<ajg>"),o:w("P<ajm>"),p:w("P<q>"),cM:w("P<baR>"),u:w("P<C>"),A:w("P<~(zS)>"),gG:w("aQR"),j:w("h<@>"),J:w("h<r>"),gY:w("aec"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cd"),fK:w("VN"),P:w("bG"),U:w("VS"),X:w("e6<~(zS)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2D"),d9:w("agy<at>"),cv:w("agx<at>"),cB:w("+bytes,response(h4,zl)"),fW:w("b2"),er:w("CC<h<r>>"),fM:w("aXQ<h<r>>"),da:w("zl"),N:w("f"),ap:w("is<VN>"),aH:w("X0"),m:w("uo"),K:w("wa"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zt"),d_:w("f_<Q>"),dT:w("akF"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a52"),gk:w("c9<h<@>>"),fg:w("c9<h4>"),ek:w("c9<Q>"),V:w("c9<~>"),q:w("ys"),f5:w("bcd<h4>"),Q:w("iL<Er>"),bz:w("iL<uo>"),bf:w("iL<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auk=new B.Al(A.lDc(),B.aB("Al<de>"))
D.bPC=new A.cow()
D.lPU=new A.cGq(1,"offset")
D.lPz=new A.cGo()
D.bQ5=new B.uL(B.aB("uL<uo>"))
D.tQ=new A.iGg()
D.lQI=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OK=new A.dWM()
D.lQH=new B.p(-180,180)
D.OH=new A.cR3()
D.Hb=new A.Qe()
D.bQf=new A.cW5()
D.r8=new A.bvW()
D.He=new A.bHG()
D.bRN=new A.eab()
D.cBE=new B.bo(28,28,28,28)
D.Cq=new A.cRC(0,"none")
D.e19=new B.ah(58492,"MaterialIcons",null,!1)
D.e42=new B.ah(984557,"MaterialIcons",null,!1)
D.ebS=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efc=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efd=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egF=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiC=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.el8=new A.bvl(9)
D.aL4=new A.u6(0,0)
D.aeC=new A.u6(0,180)
D.eFG=new A.u6(0,-180)
D.T3=new A.u6(50.5,30.51)
D.lsF=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bO0=new B.cS(null,null,D.lsF,x.e)
D.kS9=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOj=new B.cS("leve",null,D.kS9,x.e)
D.lpS=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bNT=new B.cS("moderada",null,D.lpS,x.e)
D.l24=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOD=new B.cS("vigorosa",null,D.l24,x.e)
D.ha2=w([D.bO0,D.bOj,D.bNT,D.bOD],B.aB("P<cS<f?>>"))
D.hca=w(["a","b","c"],x.s)
D.hlQ=w([],x.o)
D.b21=w([],x.L)
D.jel=new B.p(0,1)
D.jeV=new B.p(1,0)
D.hLz=w([C.xO,D.jel,D.jeV,C.bpx],B.aB("P<+(r,r)>"))
D.hYa=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajD=new A.ua(0,"mapController")
D.ajE=new A.ua(1,"tap")
D.a06=new A.ua(10,"onMultiFinger")
D.i0m=new A.ua(11,"multiFingerEnd")
D.a07=new A.ua(12,"flingAnimationController")
D.a08=new A.ua(13,"doubleTapZoomAnimationController")
D.a09=new A.ua(14,"interactiveFlagsChanged")
D.i0n=new A.ua(16,"custom")
D.a0a=new A.ua(17,"scrollWheel")
D.i0o=new A.ua(18,"nonRotatedSizeChange")
D.ajF=new A.ua(19,"cursorKeyboardRotation")
D.ajG=new A.ua(2,"secondaryTap")
D.a0b=new A.ua(20,"keyboard")
D.ajH=new A.ua(3,"longPress")
D.bbI=new A.ua(4,"doubleTap")
D.bbJ=new A.ua(5,"doubleTapHold")
D.bbK=new A.ua(6,"dragStart")
D.bbL=new A.ua(7,"onDrag")
D.i0p=new A.ua(8,"dragEnd")
D.ajI=new A.ua(9,"multiFingerGestureStart")
D.bki=new A.dtn(0,"none")
D.j9S=new B.mU(1,1,x.D)
D.k9X=new A.bF5(0,"disabled")
D.k9Y=new A.bF5(1,"server")
D.lo2=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kp9=new A.bGt(null)
D.bwJ=new B.b2(-1/0,-1/0)
D.lpu=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.ksk=new B.d3(D.lpu,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lwQ=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.kt1=new B.d3(D.lwQ,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kXN=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l2h=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lqO=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lxE=new A.bIK(!1,0)
D.a4Z=new A.akE(0,"hit")
D.a5_=new A.akE(1,"visible")
D.a50=new A.akE(2,"invisible")
D.yh=new A.alQ(0,"camera")
D.lIJ=new A.alQ(1,"controller")})();(function staticFields(){$.kv0=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lSr","kSr",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lSs","kpz",()=>B.kzO(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lSt","kSs",()=>{var u=B.aB("Hj")
return B.lko(new A.e0I(),null,u,u)})
w($,"lND","kQe",()=>B.d4([C.nh,C.ng,C.o4],B.aB("b0")))
v($,"mdt","kdQ",()=>$.kSJ())})()};
(a=>{a["nq2ZdU6WbmJLGd/y2TQj/DSvGMs="]=a.current})($__dart_deferred_initializers__);