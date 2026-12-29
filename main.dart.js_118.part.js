((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kDe(d){var w,v,u,t,s,r=null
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
kLm(d,e,f,g){var w=new A.jqV(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lsb(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kLm(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
kmA(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lxB(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a_(u*(d.length-1)/v)])
return w},
lEn(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a_((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lGr(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b21
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jU4(),w).aV(0,C.jk)
u=new B.a1(d,new A.jU5(),w).aV(0,C.fu)
t=new B.a1(d,new A.jU6(),w).aV(0,C.jk)
s=new B.a1(d,new A.jU7(),w).aV(0,C.fu)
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
jqV:function jqV(){},
jU4:function jU4(){},
jU5:function jU5(){},
jU6:function jU6(){},
jU7:function jU7(){},
kEg(d){return new A.a4F(d,null)},
lhL(){return new A.a4G(null)},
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
iTP:function iTP(d){this.a=d},
iTQ:function iTQ(d){this.a=d},
iTS:function iTS(d){this.a=d},
iTT:function iTT(d){this.a=d},
iTO:function iTO(){},
iTM:function iTM(d){this.a=d},
iTN:function iTN(d){this.a=d},
iTR:function iTR(d,e,f){this.a=d
this.b=e
this.c=f},
iTZ:function iTZ(d){this.a=d},
iTY:function iTY(d,e){this.a=d
this.b=e},
iU_:function iU_(d){this.a=d},
iTX:function iTX(){},
iU0:function iU0(d){this.a=d},
iTW:function iTW(d,e){this.a=d
this.b=e},
iU1:function iU1(d,e){this.a=d
this.b=e},
iTV:function iTV(d,e){this.a=d
this.b=e},
iU2:function iU2(d){this.a=d},
iTU:function iTU(d){this.a=d},
azx:function azx(d,e){this.c=d
this.a=e},
c7e:function c7e(){this.d=!1
this.c=this.a=null},
i12:function i12(d){this.a=d},
i11:function i11(d){this.a=d},
c7j:function c7j(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i15:function i15(d,e,f){this.a=d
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
iU4:function iU4(d){this.a=d},
iU5:function iU5(d){this.a=d},
iUb:function iUb(d){this.a=d},
iUc:function iUc(d){this.a=d},
iUa:function iUa(d,e){this.a=d
this.b=e},
iUd:function iUd(d){this.a=d},
iU9:function iU9(){},
iUe:function iUe(d){this.a=d},
iU6:function iU6(d){this.a=d},
iU7:function iU7(d){this.a=d},
iU8:function iU8(d){this.a=d},
iU3:function iU3(){},
iUh:function iUh(d){this.a=d},
iUg:function iUg(d,e){this.a=d
this.b=e},
iUi:function iUi(d){this.a=d},
iUf:function iUf(d){this.a=d},
bt7:function bt7(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cWW:function cWW(d,e){this.a=d
this.b=e},
cWX:function cWX(d){this.a=d},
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
dXQ:function dXQ(d,e){this.a=d
this.b=e},
dXP:function dXP(d){this.a=d},
IL:function IL(d,e){this.a=d
this.b=e},
bXr:function bXr(){},
kCw(d){var w=Math.sin(A.kkz(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
kkz(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFt:function cFt(){},
cFu:function cFu(){},
cR2:function cR2(){},
dDo:function dDo(){},
dDq:function dDq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dWK:function dWK(){},
iGe:function iGe(){},
l8e(d,e,f,g){var w=e/2
return new A.aQQ(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
kgF(d,e,f,g){return new A.aQQ(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l8f(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.kgF(u,s,t,v)},
aQQ:function aQQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQR:function aQR(d,e){this.a=d
this.b=e},
l8K(d,e,f,g,h){var w
A:{if(D.a05===h){w=new A.bwN(h,d)
break A}if(D.a06===h){w=new A.bwL(h,d)
break A}if(D.a08===h){w=new A.bwS(h,d)
break A}if(D.bbL===h||D.a04===h||D.bbJ===h||D.ajD===h||D.a09===h||D.i0k===h){w=new A.aRp(f,h,d)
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
kFi(d,e,f){return new A.amu(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("amu<0>"))},
lja(d,e){return new A.aEQ(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0)},
kF9(d,e,f){return new A.b4Z(null,d,e,new B.e6(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("b4Z<0>"))},
l8L(d,e,f){var w,v=d.gjV()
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
di5:function di5(){},
dhG:function dhG(d){this.a=d},
dhH:function dhH(d){this.a=d},
dhI:function dhI(d){this.a=d},
dhJ:function dhJ(d){this.a=d},
dhK:function dhK(d){this.a=d},
dhL:function dhL(d,e){this.a=d
this.b=e},
dhF:function dhF(){},
dhM:function dhM(d){this.a=d},
dhN:function dhN(d,e){this.a=d
this.b=e},
dhE:function dhE(){},
dhO:function dhO(d){this.a=d},
dhP:function dhP(d){this.a=d},
di4:function di4(d){this.a=d},
di1:function di1(d){this.a=d},
di3:function di3(d,e,f){this.a=d
this.b=e
this.c=f},
di2:function di2(d,e,f){this.a=d
this.b=e
this.c=f},
dhZ:function dhZ(d,e,f){this.a=d
this.b=e
this.c=f},
di_:function di_(d,e){this.a=d
this.b=e},
di0:function di0(d,e){this.a=d
this.b=e},
dhV:function dhV(){},
dhX:function dhX(d,e){this.a=d
this.b=e},
dhW:function dhW(d,e){this.a=d
this.b=e},
dhY:function dhY(d,e){this.a=d
this.b=e},
dhS:function dhS(d,e){this.a=d
this.b=e},
dhT:function dhT(d,e){this.a=d
this.b=e},
dhU:function dhU(d,e){this.a=d
this.b=e},
dhR:function dhR(d,e,f){this.a=d
this.b=e
this.c=f},
dhQ:function dhQ(d){this.a=d},
b68:function b68(){},
beY:function beY(){},
bfd:function bfd(){},
cf4:function cf4(){},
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
ixo:function ixo(){},
bCy:function bCy(){this.a=null},
aAY:function aAY(d,e){this.a=d
this.b=e},
bGs:function bGs(d){this.a=d},
kze(d,e,f,g){return new A.bwV(f,d,g,e)},
bwV:function bwV(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRy:function aRy(d,e){this.c=d
this.a=e},
bZt:function bZt(){var _=this
_.c=_.a=_.e=_.d=null},
hp5:function hp5(d,e){this.a=d
this.b=e},
hp6:function hp6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hp7:function hp7(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.b2m$=h
_.du3$=i
_.a=j
_.$ti=k},
hJh:function hJh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hJj:function hJj(d,e,f){this.a=d
this.b=e
this.c=f},
hJi:function hJi(d,e,f,g,h,i){var _=this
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
_.b2j$=d
_.b2k$=e
_.b2l$=f
_.bFc$=g
_.c=_.a=null
_.$ti=h},
hJe:function hJe(d,e){this.a=d
this.b=e},
hJf:function hJf(d,e){this.a=d
this.b=e},
hJd:function hJd(d){this.a=d},
hJg:function hJg(d,e){this.a=d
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
cSt:function cSt(d,e){this.a=d
this.b=e},
akE:function akE(d,e){this.a=d
this.b=e},
aPv:function aPv(){},
btV:function btV(){},
a2M:function a2M(){},
dDp:function dDp(){},
bCN:function bCN(){},
ebA(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lhh(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ebA(p,o,t,t,r,q),k=A.ebA(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ebz(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ebA(v,u,t,t,r,q)
o=u
p=v}else{k=A.ebA(v,u,t,t,r,q)
m=u
n=v}}},
dWf:function dWf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWg:function dWg(d,e){this.a=d
this.b=e},
hHN:function hHN(){},
ebz:function ebz(d,e){this.a=d
this.b=e},
bHF:function bHF(){},
dtm:function dtm(d,e){this.a=d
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
iAE:function iAE(){},
iAF:function iAF(d){this.a=d},
kD1(d,e,f){return new A.eeT(B.I(x.S,x.dT),d,f,e)},
e0e:function e0e(){},
eeT:function eeT(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
eeU:function eeU(d,e){this.a=d
this.b=e},
e0f:function e0f(){},
akF:function akF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uo:function uo(d,e,f){this.c=d
this.a=e
this.b=f},
bIJ:function bIJ(d,e){this.a=d
this.b=e},
e0g:function e0g(){},
Qe:function Qe(){},
lfi(d,e,f,g,h,i,j,k){return new A.wa(j.a2S(new A.e0t(k),new A.e0u()),k,e,h,i,j,f,d,g,$.a2())},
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
e0u:function e0u(){},
e0t:function e0t(d){this.a=d},
e0x:function e0x(d){this.a=d},
e0w:function e0w(d){this.a=d},
e0C:function e0C(d,e){this.a=d
this.b=e},
e0y:function e0y(d){this.a=d},
e0B:function e0B(d,e){this.a=d
this.b=e},
e0A:function e0A(d){this.a=d},
e0z:function e0z(d){this.a=d},
e0s:function e0s(d){this.a=d},
e0r:function e0r(d,e){this.a=d
this.b=e},
e0q:function e0q(d){this.a=d},
e0v:function e0v(){},
e0h:function e0h(d,e,f){this.a=d
this.b=e
this.c=f},
e0l:function e0l(){},
e0m:function e0m(){},
e0n:function e0n(d,e){this.a=d
this.b=e},
e0k:function e0k(d){this.a=d},
e0i:function e0i(){},
e0j:function e0j(){},
e0o:function e0o(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0p:function e0p(d){this.a=d},
aYE:function aYE(d,e){this.a=d
this.b=e},
bF5:function bF5(d,e){this.a=d
this.b=e},
cRB:function cRB(d,e){this.a=d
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
iAD:function iAD(){},
iAA:function iAA(d,e){this.a=d
this.b=e},
iAB:function iAB(d,e){this.a=d
this.b=e},
iAC:function iAC(d){this.a=d},
iAu:function iAu(d,e){this.a=d
this.b=e},
iAv:function iAv(d,e,f){this.a=d
this.b=e
this.c=f},
iAw:function iAw(d){this.a=d},
iAy:function iAy(d){this.a=d},
iAx:function iAx(d){this.a=d},
iAz:function iAz(){},
bfI:function bfI(){},
bIK:function bIK(){},
e0D:function e0D(d){this.a=d},
cvR:function cvR(){},
bPO:function bPO(){},
cKX:function cKX(){},
lvG(d,e){var w,v={},u=new B.c9($.cr,x.fg),t=new B.bcd(u,x.f5),s=new A.hCQ(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slx(d.w.h2(new A.jjZ(v,s,e,t,w),!0,new A.jk_(s,t),t.gb0n()))
return u},
jjZ:function jjZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jk_:function jk_(d,e){this.a=d
this.b=e},
hCQ:function hCQ(d){this.a=d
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
dpc:function dpc(d){this.a=d},
dpd:function dpd(d){this.a=d},
dpe:function dpe(d,e){this.a=d
this.b=e},
dp8:function dp8(d){this.a=d},
dp9:function dp9(d){this.a=d},
dp7:function dp7(d){this.a=d},
dpa:function dpa(d,e,f){this.a=d
this.b=e
this.c=f},
dpb:function dpb(d){this.a=d},
dp6:function dp6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpf:function dpf(d,e,f){this.f=d
this.r=e
this.a=f},
kHe(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kw7(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kHe(new B.ad(u,t).jg(0,e))
v=A.d9w(w,w)}else{u=A.kHe(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9w(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.j9Q))}return new A.asE(v,f)},
e0E:function e0E(){},
bqv:function bqv(d){this.a=d},
asE:function asE(d,e){this.b=d
this.a=e},
cKZ:function cKZ(d){this.a=d},
bIL:function bIL(d){this.a=d},
ajg:function ajg(d,e){this.a=d
this.b=e},
bIM:function bIM(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e0F:function e0F(d,e,f){this.a=d
this.b=e
this.c=f},
Hj:function Hj(d){this.a=d},
e0G:function e0G(){},
dhD(d,e,f,g,h,i,j,k){return new A.Vz(e,g,f,d,k,i,h,j)},
kzc(d){return new A.Vz(D.OH,null,null,D.T1,13,0,D.bwH,null)},
l8J(d,e){var w,v,u,t,s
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
cwH:function cwH(){},
ea9:function ea9(){},
cwI:function cwI(){},
cUT:function cUT(d,e,f){this.a=d
this.b=e
this.c=f},
cUV:function cUV(d,e){this.a=d
this.b=e},
cUW:function cUW(d){this.a=d},
cUU:function cUU(d){this.a=d},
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
cVd:function cVd(d,e,f){this.a=d
this.b=e
this.c=f},
alQ:function alQ(d,e){this.a=d
this.b=e},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGn:function cGn(){},
kyp(d,e){return 0.002777777777777778*e.e*d},
bvl:function bvl(d){this.a=d},
bvW:function bvW(){},
avZ:function avZ(d,e){this.e=d
this.dx=e},
aOI:function aOI(d,e,f){this.c=d
this.d=e
this.a=f},
bVG:function bVG(d,e,f){var _=this
_.d=!1
_.e=$
_.kv$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCi:function fCi(d){this.a=d},
fCh:function fCh(d,e){this.a=d
this.b=e},
fCg:function fCg(d,e){this.a=d
this.b=e},
fCf:function fCf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beQ:function beQ(){},
beR:function beR(){},
d9w(d,e){var w,v,u,t,s=d.a,r=e.a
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
dqy:function dqy(d,e,f){this.a=d
this.b=e
this.c=f},
dqz:function dqz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cow:function cow(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
cov:function cov(){},
cW4:function cW4(){},
bwx:function bwx(){},
a6i(d){return d.b===503},
a6j(d,e){return!1},
kGV(d){return new B.dq(C.e.a_(5e5*Math.pow(1.5,d)))},
bF6:function bF6(d){this.a=d},
dMJ:function dMJ(d){this.a=d},
dMK:function dMK(){},
dML:function dML(){},
lev(d,e){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhR()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bHw(v,d,e,B.iS(new B.a8d(),new B.a8e(),u,u))},
l_X(d,e,f){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhR()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bjr(f,v,d,e,B.iS(new B.a8d(),new B.a8e(),u,u))},
bHw:function bHw(d,e,f,g){var _=this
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
bNm:function bNm(){},
u6:function u6(d,e){this.a=d
this.b=e},
l8I(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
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
l7L(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cc(J.X(d.a),d.b,w.j("Cc<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l1h(){var w=$.kuV
if(w==null)w=$.kuV=new A.cvR()
return w},
khU(d){return new B.ad(d.a,d.b)},
awN(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kig(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v5(new B.ad(t,s),new B.ad(v,u))},
lcG(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kMe(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
klN(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kMe(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.klN(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.klN(d,m.c2(),f,g,h)}},
lJ_(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.klN(e,0,w,f*f,v)
v.push(e[w])
return v},
lA4(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tQ.b6V(0,0,w)
u=f*e
t=D.tQ.b6V(u,u,w)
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
return new A.bea(new B.A(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),new B.Z(C.M,v),B.a([],x.cM),D.hlN)}}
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
case 4:s=a0.cd(a1.ay(a3,new A.iTP(d)))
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
if(A.kDe(k)!=null){j=A.kDe(k)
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
case 7:case 3:if(u.c!=null)u.k(new A.iTQ(u))
return B.k(null,v)}})
return B.l($async$aeJ,v)},
Zo(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zo=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.ksi)
w=1
break}r.k(new A.iTS(r))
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
if(r.c!=null){r.k(new A.iTT(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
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
return B.e(B.aU(null,null,!0,null,new A.iTO(),p,null,!0,!0,x.y),$async$aeI)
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
break}t.k(new A.iTR(t,r,q))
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
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdek(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F2.gbF(C.F2),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oX,q,!0,!1,p,j,new A.iTZ(k),j,j,x.N)
p=k.y
p=B.a9(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JH,j,j,j,j,j,k.gcWK(),!1,j,j,j,j,j,C.bAf,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dz(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.eiA,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iU_(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lF,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.egD,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hG(!1,j,new A.iU0(k),D.ha_,B.d4([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c8(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lF,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ebQ,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bh,p,w,C.bh,o,C.bh,t,C.bh,B.b("Pontos cardio: "+B.kmU(v==null?B.kMD(B.bhc(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.R,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cJ(4,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJR,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efb,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efa,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dk(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iU1(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aX,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cP(C.bc,j,j,B.cx(C.az,D.kXL,new A.iU2(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.R,v,C.q,new A.azx(t,j),C.S,B.b("Subida: "+B.eR(A.kmA(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bh)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uz,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gdel()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.C,j,C.A,!1),j,j)}}
A.azx.prototype={
N(){return new A.c7e()}}
A.c7e.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u6(u.a,u.b))}w=B.co(12)
if(o.d&&k.length>1){t=B.ciB()
t=new A.bF6(t==null?new B.a_1(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dpf(t,!0,B.I(s,s))
s=$.kSm()
t=new A.aYF("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.k9V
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
q=A.kze(B.cb(n,n,C.N,n,n,new B.cj(s,n,B.jv(C.aq,2),n,n,n,n,C.db),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOI(B.a([t,new A.agy(r,0.3,n,x.d9),new A.aRy(B.a([q,A.kze(B.cb(n,n,C.N,n,n,new B.cj(p,n,B.jv(C.aq,2),n,n,n,n,C.db),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kp7],x.p),new A.avZ(new A.cUT(k,D.cBC,18),D.el6),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lGr(l)
r=m.CW
if(r==null)r=m.y
t=B.q7(new B.D(C.C,B.kx(n,n,n,new A.c7j(s,m.b,r,n),C.bB),n),new B.cj(t,n,n,n,n,n,n,C.aG),C.h5)}t=B.a([new B.TJ(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e40:C.acf,n,n,n)
t.push(new B.cP(C.bc,n,n,B.cx(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i12(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.H(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7j.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnr()
v=new A.i15((e.a-w)/2,w,(e.b-w)/2)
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
$.kdJ().CN(0,!1)
this.ai()},
W1(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W1=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.ciG().aF5(),$async$W1)
case 3:if(!e){t.k(new A.iU4(t))
u=!1
w=1
break}w=4
return B.e($.ciG().Lf(),$async$W1)
case 4:s=e
w=s===C.Li?5:6
break
case 5:w=7
return B.e($.ciG().wM(0),$async$W1)
case 7:s=e
case 6:if(s===C.Li||s===C.a_W){t.k(new A.iU5(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W1,v)},
aeK(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeK=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iUb(t))
w=3
return B.e(t.W1(),$async$aeK)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.A(Date.now(),0,!1)
w=4
return B.e($.kdJ().CN(0,!0),$async$aeK)
case 4:t.ay=$.ciG().b8S(new A.cow(D.bQd,C.hZ6,3,null)).a18(t.gcRp(),new A.iUc(t))
t.ch=B.up(C.ld,new A.iUd(t))
t.k(new A.iUe(t))
case 1:return B.k(u,v)}})
return B.l($async$aeK,v)},
cRq(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajm(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lsb(s,u))return
if(s!=null)r.ax=r.ax+A.kLm(s.a,s.b,w,v)
t.push(u)},
a7N(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7N=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kdJ().CN(0,!1),$async$a7N)
case 3:l=r.z
q=l==null?new B.A(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iU6(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.kt_)
w=1
break}r.k(new A.iU7(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lxB(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af5(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.kmA(g)),"source","gps","route",n],x.N,x.z)),$async$a7N)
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
if(r.c!=null){r.k(new A.iU8(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.bZ(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7N,v)},
clb(d){var w=new A.iU3(),v=d.a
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
t=B.aG(j,j,j,j,j,j,j,j,j,C.bAV)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hY7[n]
l=C.F2.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oX,q,!0,!1,p,j,new A.iUh(k),j,j,x.N))}r.push(C.c5)
q=k.clb(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0H(C.p1),j,j,j))
r.push(C.R)
q=k.adN("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adN("Ritmo",A.lEn(f)+" /km")
o=k.at
r.push(B.bd(C.pz,B.a([q,p,k.adN("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adN("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adN("Subida",B.eR(A.kmA(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.R)
if(o.length>1)r.push(new A.azx(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.lY,B.b(h,j,j,j,j,j,B.br(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c7(B.H(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cv(!1,C.N,j,C.DK,j,j,C.bAK,j,j,j,k.gdem(k),j,j))
else{g=k.y
r=B.aK(g?C.ud:D.e17,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iUi(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lF,B.af(B.cv(!1,C.N,j,C.Sj,j,j,q,j,j,j,g?j:k.gcwT(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dBJ(!u,B.aD(t,j,new B.D(C.C,B.H(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adN(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.H(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.bt7.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cWW(u,v),x.P).hh(new A.cWX(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aN6.prototype={
bzg(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aN6&&J.G(this.a,e.a)&&this.b===e.b},
$idMs:1}
A.aCe.prototype={
bzg(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCe&&J.G(this.a,e.a)},
$idMs:1}
A.aXQ.prototype={
c3o(d){var w,v,u,t=this,s=B.yb(null,t.gd7K(),t.gd7M(),t.gd7O(),!1,t.$ti.c)
s.r=new A.dXQ(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzg(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d7L(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd7E(),v.gd7G(),v.gd7I())},
d7N(){if(!this.d.eo(0,new A.dXP(this)))return
this.b.wI(0)},
d7P(){this.b.pH(0)},
d7D(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d7F(d){var w,v,u
this.c.push(new A.aCe(d,this.$ti.j("aCe<1>")))
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d7J(d,e){var w,v,u
this.c.push(new A.aN6(d,e))
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d7H(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eB(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IL.prototype={}
A.bXr.prototype={}
A.cFt.prototype={}
A.cFu.prototype={
bJ2(d,e){var w=D.tQ.b6V(d.a,d.b,256*Math.pow(2,e))
return new A.u6(A.kkz((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.kkz(w.a*57.29577951308232/6378137,180))},
bY7(d){var w=256*Math.pow(2,d),v=D.tQ.MX(0,-20037508.342789244,-20037508.342789244,w),u=D.tQ.MX(0,20037508.342789244,20037508.342789244,w)
return B.v5(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cR2.prototype={
Si(d,e){var w=D.tQ.MX(0,111319.49079327358*d.b,A.kCw(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDo.prototype={
b5E(d){var w=this.a1N(d)
return new B.ad(w.a,w.b)},
b9f(){var w=this.a1N(D.aL4).a,v=this.a1N(D.aeC).a
return 2*(w>v?w-v:v-w)},
dEK(d,e){var w=B.eN(),v=this.b9f()
return B.z2(d.length,new A.dDq(this,null,w,d,!1,v),!1,x.n)}}
A.dWK.prototype={
a1N(d){return new B.p(111319.49079327358*d.b,A.kCw(d.a))}}
A.iGe.prototype={
MX(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b6V(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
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
w=v.gboJ()
u.nZ(w)
u=v.b
u.b0(0,t)
u.nZ(w)},
agp(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboJ()
u.k7(w)
u=v.b
u.aC(0,t)
u.k7(w)},
cNo(d){var w=this
if(w.gbs(w)!==w.aDS$){w.aDS$=w.gbs(w)
w.Sx(w.gbs(w))}}}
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
diN(d,e,f){return this.c.$3(d,e,f)}}
A.aRv.prototype={
garw(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bI()
v.fx=w
t=w}return t},
gaqd(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bL,null,1,null,v)
v.go!==$&&B.bI()
v.go=w
u=w}return u},
bo8(d){var w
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
w.b0(0,v.gbJh())
w=v.garw()
w.fO()
w.hP$.L(0,v.gcCL())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcxu())
w=v.gaqd()
w.fO()
w.hP$.L(0,v.gcCo())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcs4())
w=$.iJ.kV$
w===$&&B.c()
w.aAO(v.gb1a())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bnl()},
e2(){var w=this
w.f=w.bh1((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJh())
v.garw().F()
v.gaqd().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iJ.kV$
w===$&&B.c()
w.ajf(v.gb1a())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bic()
v.c8l()},
dCx(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bo8(w.gdY().e)
w=v.gP5().h(0,C.FF).a
w[5].sQv(new B.ad(0,-v.x2))
w[5].sdE(0,new B.ad(0,-v.x2))
w[2].sdE(0,new B.ad(0,-v.x2))
w=v.gP5().h(0,C.FE).a
w[5].sQv(new B.ad(0,v.x2))
w[5].sdE(0,new B.ad(0,v.x2))
w[2].sdE(0,new B.ad(0,v.x2))
w=v.gP5().h(0,C.FD).a
w[5].sQv(new B.ad(-v.x2,0))
w[5].sdE(0,new B.ad(-v.x2,0))
w[2].sdE(0,new B.ad(-v.x2,0))
w=v.gP5().h(0,C.FC).a
w[5].sQv(new B.ad(v.x2,0))
w[5].sdE(0,new B.ad(v.x2,0))
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.di5())},
dpj(d){var w
if(d instanceof B.Vq||d instanceof B.E9){this.a.d.gfZ(0)
w=$.kQ8()
w=w.gfA(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bh1(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NO,new B.iY(new A.dhG(v),new A.dhH(v),x.f))
u.i(0,C.NN,new B.iY(new A.dhI(v),new A.dhJ(v),x.Z))
if(d)u.i(0,C.NQ,new B.iY(new A.dhK(v),new A.dhL(v,w),x.b2))
if(d)u.i(0,C.NP,new B.iY(new A.dhM(v),new A.dhN(v,w),x.G))
u.i(0,C.bDB,new B.iY(new A.dhO(v),new A.dhP(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.diN(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wR(!0,s,B.Gx(C.jt,new A.aU4(new B.y_(q,u,s,!1,s),t.gcNm(),t.gcG2(),t.gcCm(),t.gcDC(),r,t.d,s),s,t.gcRd(),t.gcRf(),t.gcRh(),t.gcRj(),s,t.gcRl(),t.gcRn()),"FlutterMap",s,s,w,!0,s,s,s,t.gcQZ(),s,s)},
cRg(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJd(d.gj9())
w=v.a.d
w.pk(new A.aRs(D.ajF,w.gdY()))}v.a.d.gfZ(0)},
cRo(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6r(v.aJd(d.gj9()),!0,D.ajF)
v.a.d.gfZ(0)},
cRe(d){--this.x
this.a.d.gfZ(0)},
cRi(d){this.a.d.gfZ(0)},
cRk(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJd(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6r(w,!0,D.ajF)
t.a.d.gfZ(0)},
cRm(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u5.js$.b61(0,d,new A.di4(this))},
bkX(d){return 7},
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
cFS(d){var w,v,u=this,t=u.x===1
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
cFU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kyp(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mn(w.gdY().d,t,!0,D.bbJ)}return}s=d.r*57.29577951308232
if(e.r)e.cFO(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bkX(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blE(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.avY(D.ajI,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJ1(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btd(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().MZ(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.avY(D.ajI,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mn(o,n,!0,D.a04)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRs(D.a04,w.gdY()))}if(e.z){w=e.ch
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
u.dBm(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a04)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cFO(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.avY(D.bbK,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btd(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiV(w.gdY().d).aO(0,v)
w.Mn(w.gdY().ajI(u),w.gdY().e,!0,D.bbL)}},
cFQ(d){var w,v,u,t,s,r,q,p=this
p.axi()
w=p.r?D.i0m:D.i0j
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
q=A.l8L(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bf(0,new B.b_(0,0,0+u.a,0+u.b).gnr()))
s=x.dJ
v=p.garw()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2t(B.bHi(1,5,1000),t/1000)},
cNn(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajE)
v.Jz(D.ajE)
w=v.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRu(D.ajE,w.gdY()))},
cG3(d){var w
this.JA(D.ajG)
this.Jz(D.ajG)
w=this.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRt(D.ajG,w.gdY()))},
cDD(d){var w,v=this
if(v.k2.a)return
v.axi()
v.JA(D.ajH)
v.Jz(D.ajH)
w=v.a.d
w.gdY().aij(d.b)
w.gfZ(0)
w.pk(new A.aRo(D.ajH,w.gdY()))},
cCn(d){var w,v,u,t,s,r,q=this
q.axi()
q.JA(D.bbI)
q.Jz(D.bbI)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blE(w.gdY().e,2)
u=q.a.d.gdY().bFx(d.b,v)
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
cs5(d){var w,v=this
if(d===C.j_){w=v.a.d
w.pk(new A.bwM(D.a06,w.gdY()))
v.y=!0}else if(d===C.dJ){v.y=!1
w=v.a.d
w.pk(new A.aRm(D.a06,w.gdY()))}},
cCp(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mn(w,t.b.bE(0,v.gR(v)),!0,D.a06)},
cER(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0d())},
cCM(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bwP(D.a05,w.gdY()))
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
w.Mn(q,w.gdY().e,!0,D.a05)},
axi(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxv(d){var w
if(d===C.dJ){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRn(D.a05,w.gdY()))}},
bnl(){var w=this,v=w.x2=w.bo8(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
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
s=w.bo7()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bic(){var w,v,u,t,s=this,r=s.p3
r===$&&B.c()
w=r.length
v=0
for(;v<r.length;r.length===w||(0,B.t)(r),++v)r[v].$0()
for(r=s.gP5(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTh(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTg(),r=new B.cn(r,r.r,r.e,B.Y(r).j("cn<2>"));r.l();){w=r.d.a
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
cR_(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kp(new A.dhZ(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.E9){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.c9($.cr,x.V),x.h)}J.l_m(w.lX())}if(e instanceof B.Vr)new A.di1(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h6}B.Kp(new A.di_(u,e))
B.Kp(new A.di0(u,e))
return C.hl},
bo7(){return new B.iL(this.cLs(),x.bf)},
cLs(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$bo7(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.dhV()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP5(),new A.dhS(w,D.r8),A.lD6(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTh(),new A.dhT(w,D.r8),D.auk,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTg(),new A.dhU(w,D.r8),D.auk,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQD(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h7(new B.bH(d,u),new A.dhR(this,e,f),u.j("F.E"),t)
w=B.iS(null,null,x.b,t)
A.l8I(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blE(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBc(w)},
btd(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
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
A.cf4.prototype={}
A.aU4.prototype={
N(){var w=null
return new A.bcm(B.yb(w,w,w,w,!1,x.aH))}}
A.bcm.prototype={
ap(){this.bxb()
this.bvf()
this.az()},
c6(d){var w,v=this
v.cm(d)
if(v.a.y!==d.y)v.bxb()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7k(),x.H)}},
bvg(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.kjA(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bI()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bFY(t.gcXn(),new A.ixo()).l3(t.gcS0())},
bvf(){return this.bvg(null)},
bxb(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXo(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kt(v,w.a.e)},
cS1(d){if(this.x==null)this.x=d
else this.cG1(d)},
cG1(d){var w,v,u,t,s=this,r=s.x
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
cS4(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cRN(){var w=this,v=w.w
if(v==null)return
w.Kt(v,w.a.f)
w.w=null},
cR4(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kt(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kt(d,e){return this.cXp(d,e)},
cXp(d,e){var w=0,v=B.m(x.H),u=this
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
dCS(){var w=this.a
return w==null?null:w.cS4()},
b51(){var w=this.a
return w==null?null:w.cRN()},
dCw(){var w=this.a
return w==null?null:w.cR4()},
SA(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aAY.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aAY))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGs.prototype={
D(d){var w=null,v=B.v(d)
return B.i2(!0,new B.cP(C.a64,w,w,B.PH(B.l_(w,new B.D(C.ayT,B.a6(B.a([D.l2f,B.qe(D.lo0,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.e9),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bwV.prototype={}
A.aRy.prototype={
N(){return new A.bZt()}}
A.bZt.prototype={
c6(d){this.cm(d)
this.d=null},
cXX(d){this.a.toString
return B.z2(2,new A.hp5(this,D.OK),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1Q(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cXX(w)}u=o.b9g()
p=Math.pow(2,o.e)
t=o.gaiN()
s=o.gaGJ()
return new A.aw9(new B.je(C.e_,q,C.ew,C.v,J.nk(new A.hp6(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7B.prototype={
dt_(d,e,f){return this.bN5(new A.hJh(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5b(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.ck()
o.e=!1
o.f=o.r=o.w=null
u=new A.hJj(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bN5(new A.hJi(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agx.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agx&&v.b===e.b&&v.d.G(0,e.d)&&C.HB.G(0,C.HB)&&D.He.G(0,D.He)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbKT(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HB,null,null,D.He,C.vj,C.Gi,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbKT())
v=w.ax=B.cW(v)}return v},
gb3h(){return null}}
A.agy.prototype={
N(){var w=this.$ti
return new A.b7A($,null,B.I(x.S,w.j("h<F2<1>>")),null,w.j("b7A<1>"))}}
A.b7A.prototype={
D(d){var w,v,u,t=this,s=null
t.c6m(d)
w=A.a1Q(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2j$
w===$&&B.c()
w=t.bdM(v,10,w,D.OK)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7B(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7B<1>"))
w.f=new A.dqy(v,v.gaGJ(),!0)
return new A.aw9(B.kx(s,s,s,w,v.gab(0)),s)},
bdM(d,e,f,g){return new B.iL(this.ceS(d,e,f,g),this.$ti.j("iL<F2<1>>"))},
ceS(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdM(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cm7()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.kgF(m,Math.min(90,b5.a+o),l,n)
j=B.v5(s.b5E(new A.u6(k.b,k.d)),s.b5E(new A.u6(k.a,k.c)))
b4.a=null
b4.a=s.a1N(D.eFE).a
b4.b=null
b4.b=s.a1N(D.aeC).a
n=t.length,m=w.$ti.j("F2<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l8f(a3.a)
if(!new A.hJe(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kig(a2.b)
a2.c!==$&&B.bI()
a2.c=a6
a5=a6}r=new A.hJg(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hJd(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hJf(k,a4).$0()){r=3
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
a9=A.lcG(j,b1.a,b1.b,b3.a,b3.b)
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
gb3h(){return null}}
A.b7C.prototype={}
A.bfh.prototype={
c6(d){this.cm(d)
this.b2k$=null
this.b2l$.am(0)}}
A.bfi.prototype={}
A.bfj.prototype={}
A.bfm.prototype={}
A.br2.prototype={
bQ(d,e){this.b2m$=new B.b_(0,0,0+e.a,0+e.b)},
bzM(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2m$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bN5(d){var w,v,u,t={}
t.a=0
w=this.d.b9g()
v=new A.cSt(t,w)
v.$0()
if(d.$1(0)===D.a4X)return!0
if(w===0)return!1
A:for(u=-w;;u-=w){v.$0()
switch(d.$1(u)){case D.a4X:return!0
case D.a4Z:break A
case D.a4Y:break}}for(u=w;;u+=w){v.$0()
switch(d.$1(u)){case D.a4X:return!0
case D.a4Z:return!1
case D.a4Y:break}}}}
A.akE.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPv.prototype={}
A.btV.prototype={
a0P(d){var w,v,u,t,s,r=this
C.b.am(r.du3$)
w=r.d
v=w.ajI(w.gaGJ().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3h()
if(t)continue
t=r.dt_(s,v,d)
if(t)s.gb3h()}if(!t)return!1
return!0}}
A.a2M.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1Q(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2k$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2M.0"))
for(p=p.j("F2<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F2(t,D.OK.dEK(t.a,!1),p)}q.b2k$=v
w=v}if(q.a.c===0)q.b2j$=w
else{s=B.cf(d,C.lM,x.w).w.b
if(s!==q.bFc$){q.bFc$=s
q.b2l$.am(0)}p=q.b2l$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.buO(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2j$=p}return new B.cs(new A.dDp(),null)},
buO(d,e,f,g){return new B.iL(this.d65(d,e,f,g),this.$ti.j("iL<a2M.0>"))},
d65(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$buO(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lA4(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F2<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F2(l.a,A.lJ_(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bCN.prototype={}
A.dWf.prototype={
dfn(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWg(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lhh(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXe(){return 1}}
A.hHN.prototype={
ccs(d,e,f,g,h,i){var w,v=this,u=v.cAv()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cB_(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dBK()
u=v.bXe()
v.r!==$&&B.cB()
v.r=u},
dBK(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAv(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cB_(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ebz.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHF.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHF
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtm.prototype={
a8(){return"PatternFit."+this.b}}
A.aw9.prototype={
D(d){var w,v,u,t=A.a1Q(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kA_(C.aa,B.aYR(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JW.prototype={
N(){return new A.bcG()}}
A.bcG.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbq4())},
F(){this.a.c.aC(0,this.gbq4())
this.ai()},
cS9(){if(this.c!=null)this.k(new A.iAE())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gd9K()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gd9K(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kid(C.aa,v,v,v,v,C.oI,C.aub,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tU(w.a.c.gdN(0),x.R),C.q7,1,v)}else return B.o7(t,new A.iAF(w),v)}}
A.e0e.prototype={
baK(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.eeT.prototype={
b_t(d){return this.d.b9(0,d,new A.eeU(this,d))}}
A.e0f.prototype={}
A.akF.prototype={
bN6(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zp(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zp(w,t):w
return new A.uo(e.c,u,t)},
dLe(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLm()
u=d.gLm()
return new B.N(u,v.gdet(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dxP(u.a.b,u.b.b)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdev())}else if(v.d!=null){u=v.a.b
w=d.dxO(u.a.a,u.b.a)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdex())}else throw B.K(B.hd("Wrapped bounds must wrap on at least one axis"))},
deu(d){var w,v=this,u=v.c
u.toString
u=v.Zp(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uo(d.c,u,v.Zp(d.b,w)))},
dew(d){var w,v=this.c
v.toString
w=this.Zp(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
dey(d){var w,v=this.d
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
A.bIJ.prototype={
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
A.e0g.prototype={
bN1(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2S(d,e){return this.bN1(d,e,x.z)},
dLF(d){return this.bN1(d,null,x.z)}}
A.Qe.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qe},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wa.prototype={
gdN(d){var w=this.w.a2S(new A.e0w(this),new A.e0x(this))
w.toString
return w},
sdI5(d){var w=this,v=w.w
w.w=d
v.a2S(new A.e0B(w,d),new A.e0C(w,d))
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
J.l_M(t,s)}t=new B.xN(p.gcQV(),null,p.gcQU(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ch(q)
p.bpV(v,u)}},
cQW(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bia(0)
w.f.$1(w.e)}},
bpV(d,e){var w=this
w.Q=!0
if(!w.a){w.bia(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bia(d){var w=this,v=w.at
w.at=new B.A(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2S(new A.e0r(w,v!=null),new A.e0s(w))},
b1A(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDx().hh(new A.e0v())}catch(v){w=B.am(v)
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
F(){return this.b1A(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wa&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0h.prototype={
gdgt(){return A.l7L(this.b.ghk(0),new A.e0l())},
bYE(d){var w,v,u,t,s,r=this.aR0(d,d).gdGP(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pN(r,r.z6(),w.j("pN<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kC(0,t))
if(s!=null)q.push(new A.ajg(s,t))}return q},
aR0(d,e){return new A.e0o(this.b,this.a,e,d,this.c)},
dgu(d,e){var w=this.b.ghk(0)
return B.h7(w,new A.e0m(),B.Y(w).j("F.E"),x.m).eo(0,new A.e0n(e,d))},
bCW(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLe(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kC(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dKT(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cc(J.X(w.a),w.b,v.j("Cc<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdI5(d)}},
aYq(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kC(0,e)
for(v=B.Y(r),r=new B.pN(r,r.z6(),v.j("pN<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kC(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1A(f.$1(t))},
bsK(d,e){this.aYq(0,d,new A.e0k(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsK(u[v],d)},
dG5(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8t(e.b_t(s.c).bN6(0,s),d,t.y.a)
t.z=s
t.Md(0)}},
bER(d,e,f){var w=this.aR0(f.rB(0,e),f)
this.cvd(w,d)
this.brE(w,d)},
cvd(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bje(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYq(0,w[u],new A.e0i())
break
case 3:for(w=d.bje(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYq(0,w[u],new A.e0j())
break
case 1:case 0:return}},
brE(d,e){var w,v
for(w=d.gc3s(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsK(v.gt(v),e)}}
A.e0o.prototype={
bje(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pN(w,w.z6(),v.j("pN<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aC1(0,r,s))continue
q=u.h(0,t.kC(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3s(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pN(p,p.z6(),w.j("pN<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aC1(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aWT(n,s,r,t,t-5))q.aWU(n,s,r,t,t+2)}return new B.N(o,new A.e0p(n),B.Y(o).j("N<cq.E>"))},
gdGP(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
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
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hLw[q]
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
A.cRB.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYF.prototype={
N(){var w=null,v=x.m
return new A.bcF(new A.e0h(B.l0(v),B.me(w,w,w,v,x.K),D.lxC),w,w)}}
A.bcF.prototype={
de1(){return},
gGE(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bIL(w.gGE())
w.de1()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1Q(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1Q(w,D.lIH)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a_(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIJ(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("ku<1>")
q.y=q.a.id.Eb(new B.mI(new A.iAD(),new B.ku(w,t),t.j("mI<dW.T,Hj>"))).l3(q.gcSc())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGE()
q.a.toString
r=w.baK(v.a,t,p)}else r=!0
if(r){w=q.gGE()
q.a.toString
q.f=A.kD1(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGE()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bIM(v.a,q.gGE(),B.I(x.S,x.i))
r=!0}if(r)q.boy(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cm(d)
q.r=new A.bIL(q.gGE())
w=q.f
w===$&&B.c()
v=q.gGE()
q.a.toString
u=w.baK(w.a,v,null)
if(u){w=q.f
v=q.gGE()
q.a.toString
q.f=A.kD1(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGE()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bIM(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mv(u,!q.e.dgu(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajC.ku(C.m,C.m)){w=q.a
w.toString
q.e.dG5(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cq)
w=q.c
w.toString
w=A.a1Q(w,D.yh)
w=w==null?null:w.a
w.toString
q.boy(w)}else{q.a.toString
if(!D.Hb.G(0,D.Hb))q.e.dKT(D.Hb)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cq)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.caQ()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1Q(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aUW(C.e.a_(o)))return C.a4
w=q.aom(o)
v=q.f
v===$&&B.c()
u=v.b_t(w)
v=q.r
v===$&&B.c()
t=v.bAJ(n,w)
v=q.e
v.bCW(t,u,new A.iAA(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bYE(t)
v=B.T(o).j("a1<1,JW>")
r=B.E(new B.a1(o,new A.iAB(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iAC(w))
return new A.aw9(new B.je(C.e_,p,C.ew,C.v,r,p),p)},
bhi(d,e,f){var w,v,u,t=this,s=new B.c9($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bN6(0,d)
v=t.a
v.toString
u=r.b8t(w,v,s)
t.a.toString
return A.lfi(new B.dn(s,x.h),d,null,u,new A.iAu(t,e),t.gcSa(),D.Hb,t)},
cSd(d){var w,v,u=this,t=u.aom(d.ga3_(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_O(w,w.d,t,d.ga3_(0))
s=u.aUW(t)
if(!s)u.boB(v,!0)
u.a.toString
u.e.bER(D.Cq,3,v)},
boy(d){var w,v=this,u=v.aom(d.e),t=v.r
t===$&&B.c()
w=t.bAJ(d,u)
if(!v.aUW(u))v.boB(w,!0)
v.a.toString
v.e.bER(D.Cq,Math.max(1,2),w)},
boB(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_t(d.a)
t=r.e.bCW(w,u,new A.iAv(r,u,!0))
v=w.b
C.b.a3(t,new A.iAw(A.khU(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Md(0)},
aom(d){var w=C.e.a_(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSb(d,e,f){B.a6K().$1(J.cc(e))
this.a.toString},
cYc(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdgt())return
w.a.toString
D.Hb.a2S(new A.iAx(w),new A.iAy(w))},
brF(){var w,v,u,t=this,s=t.c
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
v.brE(v.aR0(u.rB(0,Math.max(1,2)),u),D.Cq)
t.k(new A.iAz())},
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
A.bIK.prototype={
F(){},
dEd(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a_(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hc7[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.k9W?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kSl(),new A.e0D(t),null)},
bYD(d,e){return null}}
A.cvR.prototype={}
A.bPO.prototype={}
A.cKX.prototype={}
A.hCQ.prototype={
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
I1(d,e){var w=null,v=B.yb(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMz(d,new B.F6(v,u.j("F6<1>")),e)
t.hL(new A.dpc(v),new A.dpd(v),x.H)
return B.aS9(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpe(this,d),1)},
xn(d,e,f,g){return this.cMA(d,e,f,g)},
cMz(d,e,f){return this.xn(d,e,f,!1)},
cMA(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dp8(c9)
c3=new A.dp7(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpa(c1,r,d0)
o=null
a9=A.l1h()
n=a9
m=new A.dp6(c1,r,d2,n,q)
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
if(i===0){i=B.kzL(j.b,c1.a)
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
return B.e(c3.$1($.kps()),$async$xn)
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
return B.e(c3.$1($.kps()),$async$xn)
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
A.dpf.prototype={
b8t(d,e,f){var w=this,v=w.dEd(e.c,d,e),u=w.bYD(d,e)
return new A.VN(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c7J()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e0E.prototype={}
A.bqv.prototype={
gLm(){return D.bQ3}}
A.asE.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asE(w.bEW(0,new B.mU(v.a-e,v.b-e,u)).bEW(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dxO(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqv(this.a)
w=x.D
v=v.b
return new A.asE(A.d9w(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dxP(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqv(this.a)
w=x.D
v=v.b
return new A.asE(A.d9w(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aC1(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cKZ(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aC1(0,e,!1)},
gLm(){return new B.iL(this.dl4(),x.bz)},
dl4(){var w=this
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
A.bIL.prototype={
b_O(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aK0(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kw7(B.v5(w.bb(0,v.Lb(0,C.ab)),w.aO(0,v.Lb(0,C.ab))),this.a,f)},
bAJ(d,e){return this.b_O(d,null,e,null)}}
A.ajg.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajg&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bIM.prototype={
bZT(d,e){return this.d.b9(0,e,new A.e0F(this,d,e))}}
A.Hj.prototype={
ga3_(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.Vz.prototype={
cm7(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiN(),m=o.e,l=o.MZ(new B.ad(n.a,n.d),m)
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
r=s}return A.kgF(t,q,r,u)}p=o.MZ(o.gaiN().geb(),m)
n=o.gaiN()
return A.l8e(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.l8J(w.f,w.r):v},
gaGJ(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dLI(d){var w=this
if(d.G(0,w.r))return w
return A.dhD(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dLK(d){var w=this
if(d===w.f)return w
return A.dhD(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dLJ(d){var w=this
if(D.OH===w.a)return w
return A.dhD(w.d,D.OH,null,null,w.r,w.f,w.w,w.e)},
bN4(d,e){var w=this,v=w.ceI(d)
return A.dhD(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
ceI(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u6(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Si(d,w)},
aiV(d){return this.ys(d,null)},
MZ(d,e){var w=e==null?this.e:e
return this.a.bJ2(d,w)},
ajI(d){return this.MZ(d,null)},
aK_(d){var w=this,v=d==null,u=w.ys(D.aL4,v?w.e:d)
return 2*Math.abs(w.ys(D.aeC,v?w.e:d).a-u.a)},
b9g(){return this.aK_(null)},
aK0(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiN(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aK0(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.az8(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLl(d,e,f){var w=f?-1:1,v=B.lS(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h8(v,e)},
bLk(d,e){return this.bLl(d,e,!0)},
bBc(d){return C.e.ah(d,-1/0,1/0)},
bJ1(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.awN(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aK_(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MZ(new B.ad(r,t.b),v)},
aij(d){return this.bJ1(d,null)},
bFx(d,e){var w=this,v=A.awN(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bf(0,1-1/w.aK0(e,w.e))
return w.ajI(w.aiV(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.Vz&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cwH.prototype={}
A.ea9.prototype={}
A.cwI.prototype={}
A.cUT.prototype={
dut(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czd(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cUV(r,d),w),new A.cUW(d),v),v.j("ak.E"))
u=A.kig(q)
t=o.bb(0,p).jg(0,2)
return d.bN4(d.MZ(A.awN(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czd(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Si(r,u))}w=x._
l=B.E(new B.a1(l,new A.cUU(d),w),w.j("ak.E"))
q=A.kig(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRl.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.hd("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4u(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().MZ(q.gdY().bLk(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bN4(v,q.gdY().bBc(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cw(0,new A.a5q(u,t.b,t.c))
r=A.l8K(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mn(d,e,f,g){return this.b4u(d,e,f,null,C.ab,g)},
dBr(d,e,f,g,h){return this.b4u(d,e,f,null,g,h)},
bLm(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dLK(d)
u.gdY()
v=u.a
u.cw(0,new A.a5q(w,v.b,v.c))
u.pk(new A.bwR(f,g,u.gdY()))
return!0},
b6r(d,e,f){return this.bLm(d,e,null,f)},
dBm(d,e,f,g,h,i){return new B.c3V(this.b4u(d,e,!0,null,h,i),this.bLm(f,!0,null,i))},
c1w(d){var w,v=this
if(!d.G(0,D.bwH)&&!d.G(0,v.gdY().r)){w=v.a
v.cw(0,new A.a5q(v.gdY().dLI(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dLJ(e)
if(o==null)o=A.kzc(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bh1(u)
if((w&2)===0)q.JA(D.a07)
if((w&16)!==0)q.Jz(D.a07)
t=q.bkX(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRr(D.a07,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRq(D.a07,p.gdY()))}p=$.iJ.kV$
p===$&&B.c()
w=q.gb1a()
p.ajf(w)
p=$.iJ.kV$
p===$&&B.c()
p.aAO(w)
if(!D.r8.G(0,D.r8)){q.bic()
q.bnl()}}r.cw(0,new A.a5q(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajD&&d instanceof A.aRp){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBr(){},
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
A.cVd.prototype={}
A.alQ.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGp.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGn.prototype={}
A.bvl.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvl)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lBu(),C.bL,C.d4,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bvW.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8w,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bvW
else w=!0
return w}}
A.avZ.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.avZ)if(D.T1.G(0,D.T1))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OH,D.T1,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRL,null,!1,this.dx,C.ka])}}
A.aOI.prototype={
N(){return new A.bVG(null,null,null)}}
A.bVG.prototype={
ap(){this.c9U()
this.d4t()
$.bv.T$.push(new A.fCi(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cm(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.c9V()},
D(d){var w,v=this,u=null
v.NS(d)
v.a.toString
w=B.a([B.Wb(0,B.PH(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Co(B.lQ(new A.fCh(v,B.If(new B.je(C.e_,u,C.ew,C.v,w,u),C.v,u))),u)},
dcf(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1w(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bv.T$.push(new A.fCf(this,w,v,d))}},
gFo(){this.a.toString
return!1},
d4t(){var w=null,v=this.a.d,u=A.kzc(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRl(new B.mW(w,w,x.f2),new A.a5q(u,v,t),$.a2())
t.fO()
t.hP$.L(0,v.gcBq())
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
bEW(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvj(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqy.prototype={
b8N(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dqz(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tQ.MX(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.cow.prototype={
bC(){var w=this.c5U(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.cov.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cW4.prototype={
bC(){var w=D.bPA.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwx.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bF6.prototype={
ld(d,e){return this.c_Y(0,e)},
c_Y(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aXQ(b3.a0B(),B.a([],x.b5),B.aH(x.er),new A.bt7(new B.dn(new B.c9($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQi()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQi()
if(j==null)j=x.x.a(j)
j.no(new A.dMJ(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.lcZ(f)
throw B.K(a2)}a2=J.l_T(b0)
l=null
if(m){l=b3.gQi()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQi()
a4=A.l_X(g,f,j==null?d.a(j):j)}else a4=A.lev(g,f)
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
w=!J.G(q,3)?13:15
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
case 17:w=!J.G(q,3)?19:21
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
break}p.w.a.h2(new A.dMK(),null,null,null).b4(0).hh(new A.dML())
case 18:w=23
return B.e(B.Ad(A.kGV(q),null,i),$async$ld)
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
A.bHw.prototype={
a0B(){this.aL2()
var w=this.x
return new B.Pt(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjr.prototype={
gQi(){return this.CW}}
A.bNm.prototype={}
A.u6.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z7(w,null).m(this.a)+", longitude:"+B.z7(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u6&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(uo)","bG(kgx)","bG(Qe)","~(aAY)","C(ajm)","Q(wa)","~(zS)","wa(uo)","~(X0)","akE(C)","~(H0)","~(xX)","~(ahV)","~(ahW)","~(a3d)","~(at,el)","~(JQ)","xS(kN,r_)","~([@])","~(@)","~(Eq)","Q(r_)","akF()","~(GZ)","~(wU,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qL(Qe)","C(kgx)","C(Qe)","~(W8)","~(N1)","dq(r)","~(Hj)","~(wa,at,el?)","Hj(r0)","~(H_)","JW(ajg)","r(JW,JW)","~(uo)","r(wa,wa)","~(Hj,my<Hj>)","ad(u6)","aed(B,bY)","aec(B,avZ,Vz)","amu<0^>(eU<0^>,eU<0^>)<de>","aEQ(eU<ad>,eU<ad>)","C(C,Vz)","Q(ZX)","Q(at,el)","uo(wa)"])
A.jqV.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jU4.prototype={
$1(d){return d.a},
$S:z+6}
A.jU5.prototype={
$1(d){return d.a},
$S:z+6}
A.jU6.prototype={
$1(d){return d.b},
$S:z+6}
A.jU7.prototype={
$1(d){return d.b},
$S:z+6}
A.iTP.prototype={
$1(d){return J.G(J.o(d,"id"),this.a)},
$S:2}
A.iTQ.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iTS.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iTT.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iTO.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a0,w,w,!0,w,w,new A.iTM(d),w,w),B.aY(C.fN,w,new A.iTN(d),w)],x.p),w,w,w,D.lqM)},
$S:6}
A.iTM.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iTN.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iTR.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iTZ.prototype={
$1(d){var w=this.a
return w.k(new A.iTY(w,d))},
$S:5}
A.iTY.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iU_.prototype={
$1(d){return this.a.k(new A.iTX())},
$S:3}
A.iTX.prototype={
$0(){},
$S:0}
A.iU0.prototype={
$1(d){var w=this.a
return w.k(new A.iTW(w,d))},
$S:5548}
A.iTW.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iU1.prototype={
$0(){var w=this.a
return w.k(new A.iTV(w,this.b))},
$S:0}
A.iTV.prototype={
$0(){return C.b.ce(this.a.ay,this.b)},
$S:0}
A.iU2.prototype={
$0(){var w=this.a
return w.k(new A.iTU(w))},
$S:0}
A.iTU.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.M,v),t=new B.Z(C.M,v)
v=new B.Z(C.M,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.baR(u,t,v))},
$S:0}
A.i12.prototype={
$0(){var w=this.a
return w.k(new A.i11(w))},
$S:0}
A.i11.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i15.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5549}
A.iU4.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iU5.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iUb.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iUc.prototype={
$1(d){var w=this.a
return w.k(new A.iUa(w,d))},
$S:869}
A.iUa.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iUd.prototype={
$1(d){var w,v,u=new B.A(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iU9())},
$S:139}
A.iU9.prototype={
$0(){},
$S:0}
A.iUe.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iU6.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iU7.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iU8.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iU3.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iUh.prototype={
$1(d){var w=this.a
return w.k(new A.iUg(w,d))},
$S:5}
A.iUg.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iUi.prototype={
$0(){var w=this.a
return w.k(new A.iUf(w))},
$S:0}
A.iUf.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.A(Date.now(),0,!1)},
$S:0}
A.cWW.prototype={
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
A.cWX.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:70}
A.dXQ.prototype={
$0(){return this.a.d7D(this.b)},
$S:0}
A.dXP.prototype={
$1(d){return d.ga11()},
$S(){return this.a.$ti.j("Q(CC<1>)")}}
A.dDq.prototype={
$1(d){var w,v,u=this,t=u.a.a1N(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:895}
A.di5.prototype={
$0(){},
$S:0}
A.dhG.prototype={
$0(){return B.X1(this.a,-1,null)},
$S:517}
A.dhH.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiw()
d.T=u
d.aL=w.gcEQ()
d.aP=v.gEW()
d.bj=v.gb50()
d.bn=u},
$S:518}
A.dhI.prototype={
$0(){return B.ae2(this.a,null,null)},
$S:581}
A.dhJ.prototype={
$1(d){d.p2=this.a.d.gCx()},
$S:582}
A.dhK.prototype={
$0(){return B.ebc(this.a,null)},
$S:529}
A.dhL.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhF()},
$S:493}
A.dhF.prototype={
$1(d){},
$S:74}
A.dhM.prototype={
$0(){return B.aPD(this.a,null)},
$S:583}
A.dhN.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhE()},
$S:587}
A.dhE.prototype={
$1(d){},
$S:74}
A.dhO.prototype={
$0(){return B.kC0(this.a,null)},
$S:1018}
A.dhP.prototype={
$1(d){var w=this.a
d.ax=w.gcFR()
d.ay=w.gcFT()
d.ch=w.gcFP()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1017}
A.di4.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFx(d.gj9(),v)
t.JA(D.a08)
t.Jz(D.a08)
t.a.d.Mn(u,v,!0,D.a08)},
$S:588}
A.di1.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.di3(d,this.a,f)
d.fO()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.di2(d,w,f),x.P)},
$S:5550}
A.di3.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.di2.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dhZ.prototype={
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
A.di_.prototype={
$0(){var w=this.a.gaTh().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:901}
A.di0.prototype={
$0(){var w=this.a.gaTg().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:901}
A.dhV.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kiD(new B.bH(d,w),1,w.j("F.E")).I(0,A.kF9(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.dhX(f,g),g.j("eU<0>"))
w=new A.dhW(e,v)
v.b0(0,w)
return new A.dhY(v,w)},
$S:5552}
A.dhX.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kF9(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.dhW.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dhY.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.dhS.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=d.gzM(),l=this.a,k=l.x2
k===$&&B.c()
w=m>k*k?d.jg(0,d.gjV()).bf(0,l.x2/Math.sqrt(2)):d
if(l.rx.a)w=w.bf(0,5)
m=l.a.d
k=m.gdY()
v=m.gdY()
u=m.gdY()
t=v.d
s=v.e
r=v.ys(t,s).bb(0,v.r.pt(C.ab))
q=v.a
p=q.Si(u.d,s)
o=q.Si(t,s)
v=(v.f!==0?v.bLl(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Si(k.d,u)
p=o.bb(0,n)
m.Mn(v.bJ2(k.f!==0?k.bLk(o,p):p,u),l.a.d.gdY().e,!0,D.a09)},
$S:285}
A.dhT.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mn(w.gdY().d,w.gdY().e+v,!0,D.a09)},
$S:1058}
A.dhU.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6r(w.gdY().f+v,!0,D.a09)},
$S:1058}
A.dhR.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8w,C.yV,1,t,s)
w.fO()
q=w.jd$
q.b=!0
q.a.push(new A.dhQ(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c5J([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.dhQ.prototype={
$1(d){if(d.gvz())this.a.e0(0)
if(d===C.dJ)this.a.a24(0)},
$S:69}
A.ixo.prototype={
$1(d){return d instanceof B.Nx},
$S:67}
A.hp5.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5E(w)},
$S:895}
A.hp6.prototype={
$0(){return new B.iL(this.bPi(),x.Q)},
bPi(){var w=this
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
a2=new A.hp7(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
A.hp7.prototype={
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
A.hJh.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8N(o.b.b,d).a
v=o.c.b
if(!n.bzM(w,v))return D.a4Z
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kMe(s,t,q.a,q.b,p.a,p.b)<=m)return D.a4X}return D.a4Y},
$S:z+11}
A.hJj.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2m$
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
A.hJi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8N(n.c.b,d).a
v=B.eN()
l=n.d
v.slx(l.b)
if(!m.bzM(w,v.c2()))return D.a4Z
u=l.gbKT()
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
q.a=C.jj
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dWf(w,!1,l,m,D.bki,s)
o.ccs(m,!1,w,D.bki,l,s)
o.dfn(p)}return D.a4Y},
$S:z+11}
A.hJe.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hJf.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hJd.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hJg.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cSt.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDp.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5556}
A.dWg.prototype={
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
A.iAE.prototype={
$0(){},
$S:0}
A.iAF.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kid(C.aa,w,w,w,w,C.oI,C.aub,w,u,!1,!1,!1,v.a.c.b,C.q7,1,w)},
$S:5557}
A.eeU.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bY7(t)
r.toString
u=u.b
w=C.e.f8(s.Si(new A.u6(0,-180),t).a/u)
v=C.e.f3(s.Si(new A.u6(0,180),t).a/u)
return new A.akF(A.kw7(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0u.prototype={
$1(d){return null},
$S:z+3}
A.e0t.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0x.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e0w.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e0C.prototype={
$1(d){this.b.dLF(new A.e0y(this.a))},
$S:z+3}
A.e0y.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e0B.prototype={
$1(d){var w=this.a
this.b.a2S(new A.e0z(w),new A.e0A(w))},
$S:z+4}
A.e0A.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e0z.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0s.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0r.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0q(w),x.P)},
$S:z+4}
A.e0q.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0v.prototype={
$1(d){B.a6K().$1(J.cc(d))
return!1},
$S:825}
A.e0l.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0m.prototype={
$1(d){return d.e},
$S:z+53}
A.e0n.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0k.prototype={
$1(d){return d.Q&&this.a!==D.Cq},
$S:z+7}
A.e0i.prototype={
$1(d){return!0},
$S:z+7}
A.e0j.prototype={
$1(d){return!0},
$S:z+7}
A.e0p.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iAD.prototype={
$1(d){return new A.Hj(d)},
$S:z+38}
A.iAA.prototype={
$1(d){return this.a.bhi(d,!1,this.b)},
$S:z+9}
A.iAB.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.bZT(w.e,u.c)
w=w.gaGJ()
t.a.toString
return new A.JW(v,null,s,w,u,new A.aYE(v,u))},
$S:z+40}
A.iAC.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iAu.prototype={
$1(d){if(this.b)this.a.cYc(d)},
$S:z+42}
A.iAv.prototype={
$1(d){return this.a.bhi(d,this.c,this.b)},
$S:z+9}
A.iAw.prototype={
$2(d,e){var w=this.a
return C.e.X(A.khU(d.e).bb(0,w).gzM(),A.khU(e.e).bb(0,w).gzM())},
$S:z+43}
A.iAy.prototype={
$1(d){this.a.brF()},
$S:z+3}
A.iAx.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYd())},
$S:z+4}
A.iAz.prototype={
$0(){},
$S:0}
A.e0D.prototype={
$1(d){var w,v=d.ov(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cM("Missing value for placeholder: {"+B.d(d.ov(1))+"}",null))},
$S:81}
A.jjZ.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ch(s)
r.d.pu(w,v)
J.kdW(r.e.c2())
return}},
$S:864}
A.jk_.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpc.prototype={
$1(d){this.a.bB(0)
return null},
$S:1367}
A.dpd.prototype={
$1(d){this.a.bB(0)
return null},
$S:110}
A.dpe.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A4("URL",v.a,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,u),B.A4("Fallback URL",v.b,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,u),B.A4("Current provider",this.b,!0,C.kK,w,w,w,C.it,!1,!0,!0,C.vM,w,x.fK)],x.bw)},
$S:159}
A.dp8.prototype={
$0(){return B.qE(new A.dp9(this.a))},
$S:0}
A.dp9.prototype={
$0(){var w=$.v0.EF$
w===$&&B.c()
return w.aDy(this.a)},
$S:0}
A.dp7.prototype={
$1(d){return B.auV(d).bU(this.a,x.E)},
$S:5558}
A.dpa.prototype={
bNJ(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.ke9("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lvG(s,new A.dpb(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3b(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNJ(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5559}
A.dpb.prototype={
$2(d,e){this.a.a.L(0,new A.IL(d,e))
return null},
$S:5560}
A.dp6.prototype={
$2$bytes$headers(d,e){return},
$S:5561}
A.cKZ.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5562}
A.e0F.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:126}
A.e0G.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRu||w instanceof A.aRt||w instanceof A.aRo))e.a.ph(0,d)},
$S:z+44}
A.cUV.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cUW.prototype={
$1(d){return A.awN(d,-(this.a.f*0.017453292519943295))},
$S:305}
A.cUU.prototype={
$1(d){return A.awN(d,-(this.a.f*0.017453292519943295))},
$S:305}
A.fCi.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCh.prototype={
$2(d,e){var w,v=this.a
v.dcf(e)
w=v.e
w===$&&B.c()
return new A.aed(new A.fCg(v,this.b),w,null)},
$S:z+46}
A.fCg.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aec(new A.cVd(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCf.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bwQ(D.i0l,this.c))
w=this.d
v=!1
if(!s.d)if(s.a.d.e!=null){v=s.c
v.toString
u=w.b
w=(u!==0||!B.cf(v,C.eJ,x.w).w.a.G(0,C.bB))&&u>0&&w.d>0}else w=v
else w=v
if(w){s.d=!0
w=s.e
s=s.a.d.e
s.toString
t=s.dut(w.gdY())
w.dBr(t.d,t.e,!1,C.ab,D.ajD)}}},
$S:17}
A.dqz.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OK.b9f(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tQ.MX(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C7(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:126}
A.dMJ.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dMK.prototype={
$1(d){},
$S:864}
A.dML.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b68.prototype
w.c8l=w.F
w=A.br2.prototype
w.c5b=w.bQ
w=A.a2M.prototype
w.c6m=w.D
w=A.bfI.prototype
w.caQ=w.F
w=A.bIK.prototype
w.c7J=w.F
w=A.beQ.prototype
w.c9U=w.ap
w=A.beR.prototype
w.c9V=w.F
w=A.bwx.prototype
w.c5U=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bea.prototype,"gdel","Zo",1)
v(o,"gdek","aeI",1)
w(o,"gcWK","abM",1)
v(o=A.beb.prototype,"gdem","aeK",1)
u(o,"gcRp","cRq",22)
w(o,"gcwT","a7N",1)
w(o=A.aXQ.prototype,"gd7K","d7L",0)
w(o,"gd7M","d7N",0)
w(o,"gd7O","d7P",0)
u(o,"gd7E","d7F",29)
t(o,"gd7I","d7J",17)
w(o,"gd7G","d7H",0)
s(A,"lD5",2,null,["$1$2","$2"],["kFi",function(d,e){return A.kFi(d,e,x.C)}],48,0)
r(A,"lD6","lja",49)
u(A.am2.prototype,"gboJ","cNo",8)
w(o=A.aRv.prototype,"gbJh","dCx",0)
u(o,"gb1a","dpj",23)
u(o,"gcRf","cRg",25)
u(o,"gcRn","cRo",12)
u(o,"gcRd","cRe",33)
u(o,"gcRh","cRi",34)
u(o,"gcRj","cRk",39)
u(o,"gcRl","cRm",13)
u(o,"gcFR","cFS",14)
u(o,"gcFT","cFU",15)
u(o,"gcFP","cFQ",16)
u(o,"gcNm","cNn",5)
u(o,"gcG2","cG3",5)
u(o,"gcDC","cDD",5)
u(o,"gcCm","cCn",5)
u(o,"gcs4","cs5",8)
w(o,"gcCo","cCp",0)
u(o,"gcEQ","cER",18)
w(o,"gcCL","cCM",0)
w(o,"gd0d","axi",0)
u(o,"gcxu","cxv",8)
t(o,"gcQZ","cR_",19)
q(o=A.bcm.prototype,"gd7k",0,0,function(){return[null]},["$1","$0"],["bvg","bvf"],20,0,0)
u(o,"gcXn","cXo",21)
u(o,"gcS0","cS1",10)
w(o=A.bCy.prototype,"gEW","dCS",0)
w(o,"gb50","b51",0)
w(o,"gCx","dCw",0)
u(o,"gaiw","SA",10)
w(A.bcG.prototype,"gbq4","cS9",0)
u(o=A.akF.prototype,"gdet","deu",2)
u(o,"gdev","dew",2)
u(o,"gdex","dey",2)
t(o=A.wa.prototype,"gcQV","cQW",26)
t(o,"gcQU","bpV",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1A","F"],28,0,0)
u(o=A.bcF.prototype,"gcSc","cSd",36)
q(o,"gcSa",0,3,null,["$3"],["cSb"],37,0,0)
w(o,"gcYd","brF",0)
w(o=A.aRl.prototype,"gcBq","cBr",0)
w(o,"gix","F",0)
r(A,"lBu","kyp",50)
p(A,"maU","a6i",51)
r(A,"maV","a6j",52)
p(A,"maT","kGV",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajm,A.baR,A.bt7,A.aN6,A.aCe,A.aXQ,A.bXr,A.cFt,A.dDo,A.iGe,A.aQQ,A.r0,A.am2,A.bCy,A.aAY,A.bwV,A.b7C,A.bfm,A.br2,A.aPv,A.btV,A.a2M,A.hHN,A.ebz,A.bHF,A.e0e,A.e0f,A.bIJ,A.e0g,A.e0h,A.e0o,A.bIK,A.bPO,A.cKX,A.e0E,A.bIL,A.ajg,A.bIM,A.Hj,A.Vz,A.cwH,A.cwI,A.a5q,A.cVd,A.cGn,A.bvl,A.bvW,A.avZ,A.bvj,A.dqy,A.bwx,A.cov,A.cW4,A.u6])
u(B.mN,[A.jqV,A.jU4,A.jU5,A.jU6,A.jU7,A.iTP,A.iTO,A.iTZ,A.iU_,A.iU0,A.i15,A.iUc,A.iUd,A.iU3,A.iUh,A.cWW,A.dXP,A.dDq,A.dhH,A.dhJ,A.dhL,A.dhF,A.dhN,A.dhE,A.dhP,A.di4,A.di1,A.di2,A.dhV,A.dhS,A.dhT,A.dhU,A.dhR,A.dhQ,A.ixo,A.hp5,A.hp7,A.hJh,A.hJi,A.dDp,A.e0u,A.e0t,A.e0x,A.e0w,A.e0C,A.e0y,A.e0B,A.e0A,A.e0z,A.e0s,A.e0r,A.e0q,A.e0v,A.e0l,A.e0m,A.e0n,A.e0k,A.e0i,A.e0j,A.e0p,A.iAD,A.iAA,A.iAB,A.iAu,A.iAv,A.iAy,A.iAx,A.e0D,A.jjZ,A.dpc,A.dpd,A.dp7,A.dpa,A.dp6,A.cKZ,A.cUV,A.cUW,A.cUU,A.fCi,A.fCg,A.fCf,A.dMK,A.dML])
u(B.tX,[A.a4F,A.a4G])
u(B.uG,[A.bea,A.beb])
u(B.p0,[A.iTQ,A.iTS,A.iTT,A.iTM,A.iTN,A.iTR,A.iTY,A.iTX,A.iTW,A.iU1,A.iTV,A.iU2,A.iTU,A.i12,A.i11,A.iU4,A.iU5,A.iUb,A.iUa,A.iU9,A.iUe,A.iU6,A.iU7,A.iU8,A.iUg,A.iUi,A.iUf,A.dXQ,A.di5,A.dhG,A.dhI,A.dhK,A.dhM,A.dhO,A.di3,A.dhZ,A.di_,A.di0,A.dhW,A.dhY,A.hp6,A.hJj,A.hJe,A.hJf,A.hJd,A.hJg,A.cSt,A.dWg,A.iAE,A.eeU,A.iAz,A.jk_,A.dpe,A.dp8,A.dp9,A.e0F,A.dqz,A.dMJ])
u(B.U,[A.azx,A.aed,A.aU4,A.aRy,A.bCN,A.JW,A.aYF,A.aOI])
u(B.ac,[A.c7e,A.b68,A.bcm,A.bZt,A.bfh,A.bcG,A.bfI,A.beQ])
u(B.a_C,[A.c7j,A.bfi])
u(B.qQ,[A.cWX,A.dhX,A.iAF,A.iAC,A.iAw,A.dpb,A.e0G,A.fCh])
t(A.IL,A.bXr)
t(A.cFu,A.cFt)
t(A.cR2,A.cFu)
t(A.dWK,A.dDo)
t(A.aQR,B.dG)
u(B.alN,[A.ua,A.akE,A.dtm,A.bF5,A.cRB,A.alQ,A.cGp])
u(A.r0,[A.bwT,A.aRu,A.aRt,A.aRo,A.avY,A.aRq,A.bwO,A.bwP,A.aRn,A.bwM,A.aRm,A.aRs,A.aRr])
u(A.bwT,[A.aRp,A.bwN,A.bwL,A.bwS,A.bwR,A.bwQ])
u(B.a92,[A.bfd,A.cf4,A.beY])
t(A.amu,A.bfd)
t(A.aEQ,A.cf4)
t(A.b4Z,A.beY)
t(A.aRv,A.b68)
u(B.aw,[A.bGs,A.aw9])
t(A.bfj,A.bfi)
t(A.b7B,A.bfj)
t(A.agx,A.b7C)
t(A.agy,A.bCN)
t(A.b7A,A.bfh)
t(A.F2,A.bfm)
t(A.dWf,A.hHN)
t(A.eeT,A.e0e)
t(A.akF,A.e0f)
t(A.uo,B.mU)
t(A.Qe,A.e0g)
t(A.wa,B.rs)
t(A.aYE,B.Ca)
t(A.bcF,A.bfI)
t(A.cvR,A.bPO)
t(A.hCQ,B.aqC)
t(A.VN,B.uT)
t(A.dpf,A.bIK)
u(A.e0E,[A.bqv,A.asE])
t(A.ea9,A.cwH)
t(A.cUT,A.cwI)
t(A.aRl,B.f_)
t(A.aec,B.wV)
t(A.beR,A.beQ)
t(A.bVG,A.beR)
t(A.cow,A.bwx)
t(A.bF6,B.aqm)
t(A.bHw,B.aK5)
t(A.bNm,A.bHw)
t(A.bjr,A.bNm)
w(A.bXr,B.dK)
v(A.b68,B.m4)
w(A.beY,A.am2)
w(A.bfd,A.am2)
w(A.cf4,A.am2)
w(A.b7C,A.aPv)
v(A.bfh,A.a2M)
w(A.bfi,A.btV)
w(A.bfj,A.br2)
w(A.bfm,A.aPv)
v(A.bfI,B.m4)
w(A.bPO,A.cKX)
v(A.beQ,B.Lj)
v(A.beR,B.m4)
w(A.bNm,B.Zp)})()
B.pq(b.typeUniverse,JSON.parse('{"azx":{"U":[],"q":[],"w":[]},"a4F":{"U":[],"q":[],"w":[]},"bea":{"ac":["a4F"]},"c7e":{"ac":["azx"]},"c7j":{"cH":[]},"a4G":{"U":[],"q":[],"w":[]},"beb":{"ac":["a4G"]},"aN6":{"dMs":["0&"]},"aCe":{"dMs":["1"]},"aQR":{"dG":["u6"],"dx":["u6"],"dx.T":"u6","dG.T":"u6"},"bwT":{"r0":[]},"aRu":{"r0":[]},"aRt":{"r0":[]},"aRo":{"r0":[]},"aRp":{"r0":[]},"avY":{"r0":[]},"aRq":{"r0":[]},"bwN":{"r0":[]},"bwO":{"r0":[]},"bwP":{"r0":[]},"aRn":{"r0":[]},"bwL":{"r0":[]},"bwS":{"r0":[]},"bwM":{"r0":[]},"aRm":{"r0":[]},"bwR":{"r0":[]},"aRs":{"r0":[]},"aRr":{"r0":[]},"bwQ":{"r0":[]},"amu":{"eU":["1"],"cH":[]},"aEQ":{"eU":["ad"],"cH":[]},"aed":{"U":[],"q":[],"w":[]},"b4Z":{"eU":["1"],"cH":[]},"aRv":{"ac":["aed"]},"aU4":{"U":[],"q":[],"w":[]},"bcm":{"ac":["aU4"]},"bGs":{"aw":[],"q":[],"w":[]},"aRy":{"U":[],"q":[],"w":[]},"bZt":{"ac":["aRy"]},"agy":{"U":[],"q":[],"w":[]},"b7B":{"btV":["1","F2<1>"],"cH":[]},"b7A":{"a2M":["F2<1>","agx<1>","agy<1>"],"ac":["agy<1>"],"a2M.0":"F2<1>"},"bCN":{"U":[],"q":[],"w":[]},"aw9":{"aw":[],"q":[],"w":[]},"JW":{"U":[],"q":[],"w":[]},"bcG":{"ac":["JW"]},"uo":{"mU":["r"],"mU.T":"r"},"wa":{"cH":[]},"aYE":{"Ca":[],"pf":[]},"aYF":{"U":[],"q":[],"w":[]},"bcF":{"ac":["aYF"]},"VN":{"uT":["VN"],"uT.T":"VN"},"aRl":{"f_":["a5q"],"cH":[]},"aec":{"wV":["alQ"],"ey":[],"eh":[],"q":[],"w":[],"wV.T":"alQ"},"aOI":{"U":[],"q":[],"w":[]},"bVG":{"ac":["aOI"]},"bF6":{"a8S":[]},"bjr":{"Zp":[]}}'))
B.kkm(b.typeUniverse,JSON.parse('{"am2":1,"beY":1,"bfd":1,"b7C":1,"bfh":1,"bfi":1,"bfj":1,"bfm":1,"aPv":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zp"),R:w("tU<C>"),F:w("aZ<Lq>"),e:w("cS<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("bt7<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iY<E_>"),Z:w("iY<Ed>"),c:w("iY<JB>"),f:w("iY<yc>"),b2:w("iY<CM>"),aI:w("a0H<kG>"),B:w("uQ<~()>"),fA:w("IL"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u6>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bwV>"),g:w("P<ad>"),ds:w("P<ax8>"),v:w("P<mR>"),h6:w("P<agx<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMs<h<r>>>"),s:w("P<f>"),gM:w("P<uo>"),l:w("P<wa>"),eP:w("P<ajg>"),o:w("P<ajm>"),p:w("P<q>"),cM:w("P<baR>"),u:w("P<C>"),A:w("P<~(zS)>"),gG:w("aQR"),j:w("h<@>"),J:w("h<r>"),gY:w("aec"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cd"),fK:w("VN"),P:w("bG"),U:w("VS"),X:w("e6<~(zS)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2D"),d9:w("agy<at>"),cv:w("agx<at>"),cB:w("+bytes,response(h4,zl)"),fW:w("b2"),er:w("CC<h<r>>"),fM:w("aXQ<h<r>>"),da:w("zl"),N:w("f"),ap:w("is<VN>"),aH:w("X0"),m:w("uo"),K:w("wa"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zt"),d_:w("f_<Q>"),dT:w("akF"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a52"),gk:w("c9<h<@>>"),fg:w("c9<h4>"),ek:w("c9<Q>"),V:w("c9<~>"),q:w("ys"),f5:w("bcd<h4>"),Q:w("iL<Er>"),bz:w("iL<uo>"),bf:w("iL<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.auk=new B.Al(A.lD5(),B.aB("Al<de>"))
D.bPA=new A.cov()
D.lPS=new A.cGp(1,"offset")
D.lPx=new A.cGn()
D.bQ3=new B.uL(B.aB("uL<uo>"))
D.tQ=new A.iGe()
D.lQG=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OK=new A.dWK()
D.lQF=new B.p(-180,180)
D.OH=new A.cR2()
D.Hb=new A.Qe()
D.bQd=new A.cW4()
D.r8=new A.bvW()
D.He=new A.bHF()
D.bRL=new A.ea9()
D.cBC=new B.bo(28,28,28,28)
D.Cq=new A.cRB(0,"none")
D.e17=new B.ah(58492,"MaterialIcons",null,!1)
D.e40=new B.ah(984557,"MaterialIcons",null,!1)
D.ebQ=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efa=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efb=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egD=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiA=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.el6=new A.bvl(9)
D.aL4=new A.u6(0,0)
D.aeC=new A.u6(0,180)
D.eFE=new A.u6(0,-180)
D.T1=new A.u6(50.5,30.51)
D.lsD=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bNZ=new B.cS(null,null,D.lsD,x.e)
D.kS7=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOh=new B.cS("leve",null,D.kS7,x.e)
D.lpQ=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bNR=new B.cS("moderada",null,D.lpQ,x.e)
D.l22=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOB=new B.cS("vigorosa",null,D.l22,x.e)
D.ha_=w([D.bNZ,D.bOh,D.bNR,D.bOB],B.aB("P<cS<f?>>"))
D.hc7=w(["a","b","c"],x.s)
D.hlN=w([],x.o)
D.b21=w([],x.L)
D.jej=new B.p(0,1)
D.jeT=new B.p(1,0)
D.hLw=w([C.xO,D.jej,D.jeT,C.bpw],B.aB("P<+(r,r)>"))
D.hY7=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajD=new A.ua(0,"mapController")
D.ajE=new A.ua(1,"tap")
D.a04=new A.ua(10,"onMultiFinger")
D.i0j=new A.ua(11,"multiFingerEnd")
D.a05=new A.ua(12,"flingAnimationController")
D.a06=new A.ua(13,"doubleTapZoomAnimationController")
D.a07=new A.ua(14,"interactiveFlagsChanged")
D.i0k=new A.ua(16,"custom")
D.a08=new A.ua(17,"scrollWheel")
D.i0l=new A.ua(18,"nonRotatedSizeChange")
D.ajF=new A.ua(19,"cursorKeyboardRotation")
D.ajG=new A.ua(2,"secondaryTap")
D.a09=new A.ua(20,"keyboard")
D.ajH=new A.ua(3,"longPress")
D.bbI=new A.ua(4,"doubleTap")
D.bbJ=new A.ua(5,"doubleTapHold")
D.bbK=new A.ua(6,"dragStart")
D.bbL=new A.ua(7,"onDrag")
D.i0m=new A.ua(8,"dragEnd")
D.ajI=new A.ua(9,"multiFingerGestureStart")
D.bki=new A.dtm(0,"none")
D.j9Q=new B.mU(1,1,x.D)
D.k9V=new A.bF5(0,"disabled")
D.k9W=new A.bF5(1,"server")
D.lo0=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kp7=new A.bGs(null)
D.bwH=new B.b2(-1/0,-1/0)
D.lps=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.ksi=new B.d3(D.lps,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lwO=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.kt_=new B.d3(D.lwO,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kXL=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l2f=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lqM=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.lxC=new A.bIJ(!1,0)
D.a4X=new A.akE(0,"hit")
D.a4Y=new A.akE(1,"visible")
D.a4Z=new A.akE(2,"invisible")
D.yh=new A.alQ(0,"camera")
D.lIH=new A.alQ(1,"controller")})();(function staticFields(){$.kuV=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lSj","kSl",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lSk","kps",()=>B.kzI(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lSl","kSm",()=>{var u=B.aB("Hj")
return B.lkh(new A.e0G(),null,u,u)})
w($,"lNv","kQ8",()=>B.d4([C.nh,C.ng,C.o4],B.aB("b0")))
v($,"mdk","kdJ",()=>$.kSD())})()};
(a=>{a["alTIPNiRAGav6H9+jn0icFFm5BU="]=a.current})($__dart_deferred_initializers__);