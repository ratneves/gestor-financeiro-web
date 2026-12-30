((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
kE0(d){var w,v,u,t,s,r=null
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
return new A.ajp(v,u,s,w==null?r:w,r)},
kMb(d,e,f,g){var w=new A.jry(),v=w.$1(f-d),u=w.$1(g-e)
return 12742e3*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin(v/2),2)+Math.cos(w.$1(d))*Math.cos(w.$1(f))*Math.pow(Math.sin(u/2),2))))},
lt8(d,e){var w,v,u=e.e
if(u!=null&&u>35)return!1
if(d==null)return!0
w=A.kMb(d.a,d.b,e.a,e.b)
if(w<4)return!1
v=C.h.a9(e.c.by(d.c).a,1000)/1000
if(v>0&&w/v>12)return!1
return!0},
knn(d){var w,v,u,t,s,r
for(w=d.length,v=0,u=null,t=0;t<w;++t){s=d[t].d
if(s==null)continue
r=u!=null
if(r&&s-u>1)v+=s-u
if(!r||Math.abs(s-u)>1)u=s}return v},
lyy(d,e){var w,v,u
if(d.length<=e||e<2)return d
w=B.a([],x.o)
for(v=e-1,u=0;u<e;++u)w.push(d[C.e.a0(u*(d.length-1)/v)])
return w},
lFi(d){var w,v,u=!0
if(d!=null)if(!isNaN(d))u=d==1/0||d==-1/0||d>99
if(u)return"--:--"
w=C.e.f8(d)
v=C.e.a0((d-w)*60)
return v===60?""+(w+1)+":00":""+w+":"+C.c.P(C.h.q(v),2,"0")},
lHm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.length<2)return D.b24
w=B.T(d).j("a1<1,C>")
v=new B.a1(d,new A.jUJ(),w).aV(0,C.jl)
u=new B.a1(d,new A.jUK(),w).aV(0,C.fu)
t=new B.a1(d,new A.jUL(),w).aV(0,C.jl)
s=new B.a1(d,new A.jUM(),w).aV(0,C.fu)
r=Math.cos((v+u)/2*3.141592653589793/180)
q=(s-t)*r
p=u-v
o=Math.max(q,p)
if(o===0)return D.b24
n=(o-q)/2
m=(o-p)/2
w=B.a([],x.L)
for(l=d.length,k=0;k<d.length;d.length===l||(0,B.t)(d),++k){j=d[k]
w.push(new B.b8X(((j.b-t)*r+n)/o,(j.a-v+m)/o))}return w},
ajp:function ajp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jry:function jry(){},
jUJ:function jUJ(){},
jUK:function jUK(){},
jUL:function jUL(){},
jUM:function jUM(){},
kF2(d){return new A.a4H(d,null)},
liH(){return new A.a4I(null)},
a4H:function a4H(d,e){this.d=d
this.a=e},
baZ:function baZ(d,e,f){this.a=d
this.b=e
this.c=f},
bei:function bei(d,e,f,g,h,i,j,k){var _=this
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
iUr:function iUr(d){this.a=d},
iUs:function iUs(d){this.a=d},
iUu:function iUu(d){this.a=d},
iUv:function iUv(d){this.a=d},
iUq:function iUq(){},
iUo:function iUo(d){this.a=d},
iUp:function iUp(d){this.a=d},
iUt:function iUt(d,e,f){this.a=d
this.b=e
this.c=f},
iUB:function iUB(d){this.a=d},
iUA:function iUA(d,e){this.a=d
this.b=e},
iUC:function iUC(d){this.a=d},
iUz:function iUz(){},
iUD:function iUD(d){this.a=d},
iUy:function iUy(d,e){this.a=d
this.b=e},
iUE:function iUE(d,e){this.a=d
this.b=e},
iUx:function iUx(d,e){this.a=d
this.b=e},
iUF:function iUF(d){this.a=d},
iUw:function iUw(d){this.a=d},
azA:function azA(d,e){this.c=d
this.a=e},
c7q:function c7q(){this.d=!1
this.c=this.a=null},
i1D:function i1D(d){this.a=d},
i1C:function i1C(d){this.a=d},
c7v:function c7v(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
i1G:function i1G(d,e,f){this.a=d
this.b=e
this.c=f},
a4I:function a4I(d){this.a=d},
bej:function bej(d,e){var _=this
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
iUH:function iUH(d){this.a=d},
iUI:function iUI(d){this.a=d},
iUO:function iUO(d){this.a=d},
iUP:function iUP(d){this.a=d},
iUN:function iUN(d,e){this.a=d
this.b=e},
iUQ:function iUQ(d){this.a=d},
iUM:function iUM(){},
iUR:function iUR(d){this.a=d},
iUJ:function iUJ(d){this.a=d},
iUK:function iUK(d){this.a=d},
iUL:function iUL(d){this.a=d},
iUG:function iUG(){},
iUU:function iUU(d){this.a=d},
iUT:function iUT(d,e){this.a=d
this.b=e},
iUV:function iUV(d){this.a=d},
iUS:function iUS(d){this.a=d},
btf:function btf(d,e,f){var _=this
_.a=0
_.b=!1
_.c=d
_.e=e
_.$ti=f},
cX7:function cX7(d,e){this.a=d
this.b=e},
cX8:function cX8(d){this.a=d},
aNc:function aNc(d,e){this.a=d
this.b=e},
aCh:function aCh(d,e){this.a=d
this.$ti=e},
aXW:function aXW(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.e=g
_.f=!1
_.$ti=h},
dY3:function dY3(d,e){this.a=d
this.b=e},
dY2:function dY2(d){this.a=d},
IM:function IM(d,e){this.a=d
this.b=e},
bXB:function bXB(){},
kDi(d){var w=Math.sin(A.klm(d,85.0511287798)*3.141592653589793/180)
return 3189068.5*Math.log((1+w)/(1-w))},
klm(d,e){var w=-e
if(!(d<w))w=d>e?e:d
return w},
cFF:function cFF(){},
cFG:function cFG(){},
cRe:function cRe(){},
dDB:function dDB(){},
dDD:function dDD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dWY:function dWY(){},
iGP:function iGP(){},
l9a(d,e,f,g){var w=e/2
return new A.aQW(f,g,Math.min(d+w,180),Math.max(d-w,-180),d,e)},
khs(d,e,f,g){return new A.aQW(e,f,d,g,(d+g)/2,Math.abs(d-g))},
l9b(d){var w,v,u,t,s,r,q,p,o
for(w=d.length,v=180,u=-180,t=90,s=-90,r=0;r<w;++r){q=d[r]
p=q.b
if(p<v)v=p
if(p>u)u=p
o=q.a
if(o<t)t=o
if(o>s)s=o}return A.khs(u,s,t,v)},
aQW:function aQW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQX:function aQX(d,e){this.a=d
this.b=e},
l9G(d,e,f,g,h){var w
A:{if(D.a07===h){w=new A.bwV(h,d)
break A}if(D.a08===h){w=new A.bwT(h,d)
break A}if(D.a0a===h){w=new A.bx_(h,d)
break A}if(D.bbO===h||D.a06===h||D.bbM===h||D.ajE===h||D.a0b===h||D.i0B===h){w=new A.aRv(f,h,d)
break A}w=null
break A}return w},
ua:function ua(d,e){this.a=d
this.b=e},
r0:function r0(){},
bx0:function bx0(){},
aRA:function aRA(d,e){this.a=d
this.b=e},
aRz:function aRz(d,e){this.a=d
this.b=e},
aRu:function aRu(d,e){this.a=d
this.b=e},
aRv:function aRv(d,e,f){this.f=d
this.a=e
this.b=f},
aw0:function aw0(d,e){this.a=d
this.b=e},
aRw:function aRw(d,e){this.a=d
this.b=e},
bwV:function bwV(d,e){this.a=d
this.b=e},
bwW:function bwW(d,e){this.a=d
this.b=e},
bwX:function bwX(d,e){this.a=d
this.b=e},
aRt:function aRt(d,e){this.a=d
this.b=e},
bwT:function bwT(d,e){this.a=d
this.b=e},
bx_:function bx_(d,e){this.a=d
this.b=e},
bwU:function bwU(d,e){this.a=d
this.b=e},
aRs:function aRs(d,e){this.a=d
this.b=e},
bwZ:function bwZ(d,e,f){this.f=d
this.a=e
this.b=f},
aRy:function aRy(d,e){this.a=d
this.b=e},
aRx:function aRx(d,e){this.a=d
this.b=e},
bwY:function bwY(d,e){this.a=d
this.b=e},
kG4(d,e,f){return new A.amx(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("amx<0>"))},
lk6(d,e){return new A.aEW(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0)},
kFW(d,e,f){return new A.b55(null,d,e,new B.e7(B.a([],x.A),x.X),new B.uQ(B.I(x.M,x.S),x.B),0,f.j("b55<0>"))},
l9H(d,e,f){var w,v=d.gjV()
if(v>0)return d.jg(0,v)
w=e.gjV()
if(w>0)return e.jg(0,w)
return f},
am5:function am5(){},
amx:function amx(d,e,f,g,h,i,j){var _=this
_.aDY$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i
_.$ti=j},
aEW:function aEW(d,e,f,g,h,i){var _=this
_.aDY$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i},
b55:function b55(d,e,f,g,h,i,j){var _=this
_.aDY$=d
_.a=e
_.b=f
_.d=_.c=null
_.jd$=g
_.hP$=h
_.Ce$=i
_.$ti=j},
aeg:function aeg(d,e,f){this.c=d
this.d=e
this.a=f},
aRB:function aRB(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dii:function dii(){},
dhT:function dhT(d){this.a=d},
dhU:function dhU(d){this.a=d},
dhV:function dhV(d){this.a=d},
dhW:function dhW(d){this.a=d},
dhX:function dhX(d){this.a=d},
dhY:function dhY(d,e){this.a=d
this.b=e},
dhS:function dhS(){},
dhZ:function dhZ(d){this.a=d},
di_:function di_(d,e){this.a=d
this.b=e},
dhR:function dhR(){},
di0:function di0(d){this.a=d},
di1:function di1(d){this.a=d},
dih:function dih(d){this.a=d},
die:function die(d){this.a=d},
dig:function dig(d,e,f){this.a=d
this.b=e
this.c=f},
dif:function dif(d,e,f){this.a=d
this.b=e
this.c=f},
dib:function dib(d,e,f){this.a=d
this.b=e
this.c=f},
dic:function dic(d,e){this.a=d
this.b=e},
did:function did(d,e){this.a=d
this.b=e},
di7:function di7(){},
di9:function di9(d,e){this.a=d
this.b=e},
di8:function di8(d,e){this.a=d
this.b=e},
dia:function dia(d,e){this.a=d
this.b=e},
di4:function di4(d,e){this.a=d
this.b=e},
di5:function di5(d,e){this.a=d
this.b=e},
di6:function di6(d,e){this.a=d
this.b=e},
di3:function di3(d,e,f){this.a=d
this.b=e
this.c=f},
di2:function di2(d){this.a=d},
b6g:function b6g(){},
bf5:function bf5(){},
bfl:function bfl(){},
cfg:function cfg(){},
aUa:function aUa(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
bcu:function bcu(d){var _=this
_.d=d
_.f=_.e=$
_.c=_.a=_.x=_.w=_.r=null},
ixZ:function ixZ(){},
bCG:function bCG(){this.a=null},
aB0:function aB0(d,e){this.a=d
this.b=e},
bGB:function bGB(d){this.a=d},
kA0(d,e,f,g){return new A.bx2(f,d,g,e)},
bx2:function bx2(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aRE:function aRE(d,e){this.c=d
this.a=e},
bZD:function bZD(){var _=this
_.c=_.a=_.e=_.d=null},
hpC:function hpC(d,e){this.a=d
this.b=e},
hpD:function hpD(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
hpE:function hpE(d,e,f,g,h,i,j,k,l,m){var _=this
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
b7J:function b7J(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=$
_.b2t$=h
_.duj$=i
_.a=j
_.$ti=k},
hJR:function hJR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hJT:function hJT(d,e,f){this.a=d
this.b=e
this.c=f},
hJS:function hJS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
agA:function agA(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.ax=_.at=_.as=null
_.$ti=g},
agB:function agB(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
b7I:function b7I(d,e,f,g,h){var _=this
_.b2q$=d
_.b2r$=e
_.b2s$=f
_.bFj$=g
_.c=_.a=null
_.$ti=h},
hJO:function hJO(d,e){this.a=d
this.b=e},
hJP:function hJP(d,e){this.a=d
this.b=e},
hJN:function hJN(d){this.a=d},
hJQ:function hJQ(d,e){this.a=d
this.b=e},
F3:function F3(d,e,f){var _=this
_.a=d
_.b=e
_.c=$
_.$ti=f},
b7K:function b7K(){},
bfp:function bfp(){},
bfq:function bfq(){},
bfr:function bfr(){},
bfu:function bfu(){},
bra:function bra(){},
cSF:function cSF(d,e){this.a=d
this.b=e},
akH:function akH(d,e){this.a=d
this.b=e},
aPB:function aPB(){},
bu2:function bu2(){},
a2O:function a2O(){},
dDC:function dDC(){},
bCV:function bCV(){},
ebO(d,e,f,g,h,i){var w
if(d<f)w=1
else w=d>h?2:0
if(e<g)w|=4
else if(e>i)w|=8
return w},
lid(d,e,f,g){var w,v,u,t=-g/2,s=g/2,r=f.a+s,q=f.b+s,p=d.a,o=d.b,n=e.a,m=e.b,l=A.ebO(p,o,t,t,r,q),k=A.ebO(n,m,t,t,r,q)
for(;;){if((l|k)===0)return new A.ebN(new B.ad(p,o),new B.ad(n,m))
if((l&k)!==0)return null
w=l!==0?l:k
if((w&8)!==0){v=p+(n-p)*(q-o)/(m-o)
u=q}else if((w&4)!==0){v=p+(n-p)*(t-o)/(m-o)
u=t}else if((w&2)!==0){u=o+(m-o)*(r-p)/(n-p)
v=r}else{if((w&1)!==0)u=o+(m-o)*(t-p)/(n-p)
else return null
v=t}if(w===l){l=A.ebO(v,u,t,t,r,q)
o=u
p=v}else{k=A.ebO(v,u,t,t,r,q)
m=u
n=v}}},
dWt:function dWt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.Q=_.z=_.y=_.x=_.w=_.r=$},
dWu:function dWu(d,e){this.a=d
this.b=e},
hIm:function hIm(){},
ebN:function ebN(d,e){this.a=d
this.b=e},
bHO:function bHO(){},
dtz:function dtz(d,e){this.a=d
this.b=e},
awc:function awc(d,e){this.c=d
this.a=e},
JX:function JX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcO:function bcO(){this.c=this.a=null},
iBe:function iBe(){},
iBf:function iBf(d){this.a=d},
kDO(d,e,f){return new A.ef8(B.I(x.S,x.dT),d,f,e)},
e0s:function e0s(){},
ef8:function ef8(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ef9:function ef9(d,e){this.a=d
this.b=e},
e0t:function e0t(){},
akI:function akI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uo:function uo(d,e,f){this.c=d
this.a=e
this.b=f},
bIS:function bIS(d,e){this.a=d
this.b=e},
e0u:function e0u(){},
Qg:function Qg(){},
lge(d,e,f,g,h,i,j,k){return new A.wb(j.a2T(new A.e0H(k),new A.e0I()),k,e,h,i,j,f,d,g,$.a2())},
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
e0I:function e0I(){},
e0H:function e0H(d){this.a=d},
e0L:function e0L(d){this.a=d},
e0K:function e0K(d){this.a=d},
e0Q:function e0Q(d,e){this.a=d
this.b=e},
e0M:function e0M(d){this.a=d},
e0P:function e0P(d,e){this.a=d
this.b=e},
e0O:function e0O(d){this.a=d},
e0N:function e0N(d){this.a=d},
e0G:function e0G(d){this.a=d},
e0F:function e0F(d,e){this.a=d
this.b=e},
e0E:function e0E(d){this.a=d},
e0J:function e0J(){},
e0v:function e0v(d,e,f){this.a=d
this.b=e
this.c=f},
e0z:function e0z(){},
e0A:function e0A(){},
e0B:function e0B(d,e){this.a=d
this.b=e},
e0y:function e0y(d){this.a=d},
e0w:function e0w(){},
e0x:function e0x(){},
e0C:function e0C(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0D:function e0D(d){this.a=d},
aYK:function aYK(d,e){this.a=d
this.b=e},
bFd:function bFd(d,e){this.a=d
this.b=e},
cRN:function cRN(d,e){this.a=d
this.b=e},
aYL:function aYL(d,e,f,g){var _=this
_.c=d
_.at=_.Q=_.z=_.y=_.x=_.w=_.r=$
_.ch=e
_.dx=$
_.id=f
_.a=g},
bcN:function bcN(d,e,f){var _=this
_.d=!1
_.e=d
_.w=_.r=_.f=$
_.Q=_.z=_.y=_.x=null
_.kw$=e
_.dD$=f
_.c=_.a=null},
iBd:function iBd(){},
iBa:function iBa(d,e){this.a=d
this.b=e},
iBb:function iBb(d,e){this.a=d
this.b=e},
iBc:function iBc(d){this.a=d},
iB4:function iB4(d,e){this.a=d
this.b=e},
iB5:function iB5(d,e,f){this.a=d
this.b=e
this.c=f},
iB6:function iB6(d){this.a=d},
iB8:function iB8(d){this.a=d},
iB7:function iB7(d){this.a=d},
iB9:function iB9(){},
bfQ:function bfQ(){},
bIT:function bIT(){},
e0R:function e0R(d){this.a=d},
cw2:function cw2(){},
bPY:function bPY(){},
cL8:function cL8(){},
lwD(d,e){var w,v={},u=new B.ca($.cr,x.fg),t=new B.bcl(u,x.f5),s=new A.hDp(B.a([],x.gL)),r=d.d
v.a=r
if(r===-1)v.a=null
v.b=0
w=B.eN()
w.slx(d.w.h2(new A.jkC(v,s,e,t,w),!0,new A.jkD(s,t),t.gb0t()))
return u},
jkC:function jkC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jkD:function jkD(d,e){this.a=d
this.b=e},
hDp:function hDp(d){this.a=d
this.b=0
this.c=null},
VP:function VP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpp:function dpp(d){this.a=d},
dpq:function dpq(d){this.a=d},
dpr:function dpr(d,e){this.a=d
this.b=e},
dpl:function dpl(d){this.a=d},
dpm:function dpm(d){this.a=d},
dpk:function dpk(d){this.a=d},
dpn:function dpn(d,e,f){this.a=d
this.b=e
this.c=f},
dpo:function dpo(d){this.a=d},
dpj:function dpj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dps:function dps(d,e,f){this.f=d
this.r=e
this.a=f},
kI0(d){return new B.mU(C.e.f8(d.a),C.e.f8(d.b),x.D)},
kwU(d,e,f){var w,v,u=d.a,t=d.b
if(d.gY(0)){w=A.kI0(new B.ad(u,t).jg(0,e))
v=A.d9J(w,w)}else{u=A.kI0(new B.ad(u,t).jg(0,e))
t=new B.ad(d.c,d.d).jg(0,e)
v=A.d9J(u,new B.mU(C.e.f3(t.a),C.e.f3(t.b),x.D).bb(0,D.ja7))}return new A.asH(v,f)},
e0S:function e0S(){},
bqD:function bqD(d){this.a=d},
asH:function asH(d,e){this.b=d
this.a=e},
cLa:function cLa(d){this.a=d},
bIU:function bIU(d){this.a=d},
ajj:function ajj(d,e){this.a=d
this.b=e},
bIV:function bIV(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f},
e0T:function e0T(d,e,f){this.a=d
this.b=e
this.c=f},
Hj:function Hj(d){this.a=d},
e0U:function e0U(){},
dhQ(d,e,f,g,h,i,j,k){return new A.VB(e,g,f,d,k,i,h,j)},
kzZ(d){return new A.VB(D.OJ,null,null,D.T4,13,0,D.bwN,null)},
l9F(d,e){var w,v,u,t,s
if(d===0)return e
w=0.017453292519943295*d
v=Math.abs(Math.cos(w))
u=Math.abs(Math.sin(w))
t=e.a
s=e.b
return new B.b2(t*v+s*u,s*v+t*u)},
VB:function VB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.z=_.y=_.x=null},
cwT:function cwT(){},
ean:function ean(){},
cwU:function cwU(){},
cV4:function cV4(d,e,f){this.a=d
this.b=e
this.c=f},
cV6:function cV6(d,e){this.a=d
this.b=e},
cV7:function cV7(d){this.a=d},
cV5:function cV5(d){this.a=d},
aRr:function aRr(d,e,f){var _=this
_.w=d
_.x=$
_.a=e
_.p2$=0
_.p3$=f
_.R8$=_.p4$=0},
a5s:function a5s(d,e,f){this.a=d
this.b=e
this.c=f},
a1S(d,e){var w=B.cf(d,e,x.gY)
return w==null?null:w.w},
aef:function aef(d,e,f){this.w=d
this.b=e
this.a=f},
cVp:function cVp(d,e,f){this.a=d
this.b=e
this.c=f},
alT:function alT(d,e){this.a=d
this.b=e},
cGB:function cGB(d,e){this.a=d
this.b=e},
cGz:function cGz(){},
kzb(d,e){return 0.002777777777777778*e.e*d},
bvt:function bvt(d){this.a=d},
bw3:function bw3(){},
aw1:function aw1(d,e){this.e=d
this.dx=e},
aOO:function aOO(d,e,f){this.c=d
this.d=e
this.a=f},
bVQ:function bVQ(d,e,f){var _=this
_.d=!1
_.e=$
_.kw$=d
_.dD$=e
_.oq$=f
_.c=_.a=null},
fCD:function fCD(d){this.a=d},
fCC:function fCC(d,e){this.a=d
this.b=e},
fCB:function fCB(d,e){this.a=d
this.b=e},
fCA:function fCA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beY:function beY(){},
beZ:function beZ(){},
d9J(d,e){var w,v,u,t,s=d.a,r=e.a
if(s>r){w=r
r=s
s=w}v=d.b
u=e.b
if(v>u){w=u
u=v
v=w}t=x.D
return new A.bvr(new B.mU(s,v,t),new B.mU(r,u,t))},
bvr:function bvr(d,e){this.a=d
this.b=e},
dqL:function dqL(d,e,f){this.a=d
this.b=e
this.c=f},
dqM:function dqM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
coI:function coI(d,e,f,g){var _=this
_.r=d
_.a=e
_.b=f
_.c=g},
coH:function coH(){},
cWg:function cWg(){},
bwF:function bwF(){},
a6k(d){return d.b===503},
a6l(d,e){return!1},
kHH(d){return new B.dq(C.e.a0(5e5*Math.pow(1.5,d)))},
bFe:function bFe(d){this.a=d},
dMW:function dMW(d){this.a=d},
dMX:function dMX(){},
dMY:function dMY(){},
lfr(d,e){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhZ()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bHF(v,d,e,B.iS(new B.a8f(),new B.a8g(),u,u))},
l0T(d,e,f){var w=null,v=B.yb(w,w,w,w,!0,x.J),u=$.bhZ()
if(!u.b.test(d))B.W(B.cI(d,"method","Not a valid method"))
u=x.N
return new A.bjz(f,v,d,e,B.iS(new B.a8f(),new B.a8g(),u,u))},
bHF:function bHF(d,e,f,g){var _=this
_.x=d
_.a=e
_.b=f
_.c=null
_.e=_.d=!0
_.f=5
_.r=g
_.w=!1},
bjz:function bjz(d,e,f,g,h){var _=this
_.CW=d
_.x=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
bNw:function bNw(){},
u6:function u6(d,e){this.a=d
this.b=e},
l9E(d,e,f){var w,v,u,t,s,r=e.a,q=new B.dX(r,r.r,r.e,e.$ti.j("dX<1>"))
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
l8H(d,e){var w,v,u
for(w=B.Y(d),v=new B.Cc(J.X(d.a),d.b,w.j("Cc<1,2>")),w=w.y[1];v.l();){u=v.a
if(e.$1(u==null?w.a(u):u))return!1}return!0},
l2d(){var w=$.kvH
if(w==null)w=$.kvH=new A.cw2()
return w},
kiH(d){return new B.ad(d.a,d.b)},
awQ(d,e){var w=Math.cos(e),v=Math.sin(e),u=d.a,t=d.b
return new B.ad(w*u+v*t,w*t-v*u)},
kj3(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=-1/0,u=-1/0,t=1/0,s=1/0,r=0;r<w;++r){q=d[r]
p=q.a
v=Math.max(p,v)
t=Math.min(p,t)
p=q.b
u=Math.max(p,u)
s=Math.min(p,s)}return B.v5(new B.ad(t,s),new B.ad(v,u))},
ldC(d,e,f,g,h){var w,v,u,t,s=d.a,r=!0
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
kN5(d,e,f,g,h,i){var w,v=h-f,u=i-g
if(v!==0||u!==0){w=((d-f)*v+(e-g)*u)/(v*v+u*u)
if(w>1){v=d-h
u=e-i
return v*v+u*u}else if(w>0){v=d-(f+v*w)
u=e-(g+u*w)
return v*v+u*u}}v=d-f
u=e-g
return v*v+u*u},
kmA(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=d[e],n=d[f],m=B.eN()
for(w=e+1,v=o.a,u=o.b,t=n.a,s=n.b,r=g;w<f;++w){q=d[w]
p=A.kN5(q.a,q.b,v,u,t,s)
if(p>r){m.b=w
r=p}}if(r>g){if(m.c2()-e>1)A.kmA(d,e,m.c2(),g,h)
h.push(d[m.c2()])
if(f-m.c2()>1)A.kmA(d,m.c2(),f,g,h)}},
lJU(d,e,f){var w,v,u=e.length
if(u<=4)return e
w=u-1
v=B.a([e[0]],x.g)
A.kmA(e,0,w,f*f,v)
v.push(e[w])
return v},
lB0(d,e,f,g){var w,v,u,t,s,r
if(f<=0)return 0
w=256*Math.pow(2,g)
v=D.tQ.b71(0,0,w)
u=f*e
t=D.tQ.b71(u,u,w)
s=t.a-v.a
r=t.b-v.b
return Math.sqrt(s*s+r*r)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[16],A)
D=c[87]
A.ajp.prototype={
bC(){var w,v=this,u=B.I(x.N,x.z)
u.i(0,"lat",B.fH(C.e.A(v.a,6)))
u.i(0,"lon",B.fH(C.e.A(v.b,6)))
u.i(0,"t",v.c.bw().aa())
w=v.d
if(w!=null)u.i(0,"alt",B.fH(C.e.A(w,1)))
return u}}
A.a4H.prototype={
N(){var w=Date.now(),v=$.a2()
return new A.bei(new B.B(w,0,!1),new B.Z(new B.ai("45",C.G,C.F),v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),new B.Z(C.N,v),B.a([],x.cM),D.hm1)}}
A.baZ.prototype={}
A.bei.prototype={
ap(){this.az()
this.aeL()},
aeL(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$aeL=B.i(function(a2,a3){if(a2===1)return B.j(a3,v)
for(;;)switch(w){case 0:d=u.a.d
w=d!=null?2:3
break
case 2:t=u.gv().n(0,$.jM(),x.U)
a0=B
a1=J
w=4
return B.e(t.akb(new B.B(Date.now(),0,!1).aN(-3456e10),new B.B(Date.now(),0,!1)),$async$aeL)
case 4:s=a0.cd(a1.ay(a3,new A.iUr(d)))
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
if(A.kE0(k)!=null){j=A.kE0(k)
j.toString
r.push(j)}}u.ch=r}}a0=J
w=5
return B.e(t.am8(d),$async$aeL)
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
h.cw(0,h.a.Ha(C.F,C.G,e))
e=f.h(j,"reps")
e=B.d(e==null?"":e)
g.cw(0,g.a.Ha(C.F,C.G,e))
if(f.h(j,"weight_kg")==null)j=""
else{j=B.d(f.h(j,"weight_kg"))
j=B.V(j,".",",")}i.cw(0,i.a.Ha(C.F,C.G,j))
q.push(new A.baZ(h,g,i))
w=6
break
case 7:case 3:if(u.c!=null)u.k(new A.iUs(u))
return B.k(null,v)}})
return B.l($async$aeL,v)},
Zp(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Zp=B.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a3=C.c.C(r.z.a.a)
a4=B.ae(B.V(a3,",","."))
if(a4==null||a4<=0){r.c.af(x.q).f.aD(D.ksB)
w=1
break}r.k(new A.iUu(r))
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
return B.e(q.af7(p),$async$Zp)
case 10:o=a7
w=8
break
case 9:h=o
w=11
return B.e(q.a.H("workouts").aB(0,p).O("id",h),$async$Zp)
case 11:case 8:w=r.w==="ginasio"?12:13
break
case 12:h=o
n=B.a([],x.t)
for(g=r.ay,f=g.length,d=0;d<g.length;g.length===f||(0,B.t)(g),++d){m=g[d]
if(C.c.C(m.a.a.a).length!==0){e=C.c.C(m.a.a.a)
a0=B.cE(C.c.C(m.b.a.a),null)
a1=C.c.C(m.c.a.a)
J.aM(n,B.R(["exercise",e,"reps",a0,"weight_kg",B.ae(B.V(a1,",","."))],k,i))}}w=14
return B.e(q.ajk(h,n),$async$Zp)
case 14:case 13:n=$.Fo().$1(30)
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
if(r.c!=null){r.k(new A.iUv(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(l),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Zp,v)},
aeK(d){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$aeK=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return B.e(B.aU(null,null,!0,null,new A.iUq(),p,null,!0,!0,x.y),$async$aeK)
case 3:if(f!==!0){w=1
break}p=t.gv()
s=p.n(0,$.jM(),x.U)
r=t.a.d
r.toString
q=x.z
w=4
return B.e(s.a.H("workouts").aB(0,B.R(["deleted_at",new B.B(Date.now(),0,!1).bw().aa()],q,q)).O("id",r),$async$aeK)
case 4:r=$.Fo().$1(30)
if(p.e==null)B.W(B.ab(y.b))
p.gag().a7(r)
p=t.c
if(p!=null){p=B.ao(p).c
p===$&&B.c()
p.U(null)}case 1:return B.k(u,v)}})
return B.l($async$aeK,v)},
abO(){var w=0,v=B.m(x.H),u,t=this,s,r,q,p
var $async$abO=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
s=t.y
w=3
return B.e(B.ek(p,B.L(2020,1,1,0,0,0,0),null,s,C.bl,C.bb,new B.B(Date.now(),0,!1).aN(864e8)),$async$abO)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.c
p.toString
s=t.y
w=4
return B.e(B.ng(p,null,new B.eP(B.dy(s),B.er(s))),$async$abO)
case 4:q=e
if(q==null){w=1
break}t.k(new A.iUt(t,r,q))
case 1:return B.k(u,v)}})
return B.l($async$abO,v)},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
if(k.cx)return C.Bd
w=k.z
v=C.c.C(w.a.a)
u=B.ae(B.V(v,",","."))
if(u==null)u=0
v=B.bhk(k.w,k.x)
t=B.a0(k.gv().n(0,$.Z6(),x.F))
t=t==null?j:t.d
if(t==null)t=70
s=B.b(k.a.d==null?"Novo treino":"Treino",j,j,j,j,j,j,j,j,j)
r=x.p
q=B.a([],r)
if(k.a.d!=null)q.push(B.as(j,!1,j,j,j,j,j,j,j,j,C.bF,j,j,j,j,k.gdeA(k),j,j,j,j,j,"Apagar",j))
s=B.aG(q,j,j,j,j,j,j,j,j,s)
q=k.w
p=B.a([],x.I)
for(o=C.F5.gbF(C.F5),o=o.gJ(o),n=x.r;o.l();){m=o.gt(o)
p.push(new B.aT(m.a,B.b(m.b,j,j,j,j,j,j,j,j,j),C.U,j,n))}q=B.bX(C.oX,q,!0,!1,p,j,new A.iUB(k),j,j,x.N)
p=k.y
p=B.aa(!1,C.H,j,j,!0,j,j,j,!0,j,j,C.JJ,j,j,j,j,j,k.gcWW(),!1,j,j,j,j,j,C.bAm,j,B.b(C.c.P(C.h.q(B.S(p)),2,"0")+"/"+C.c.P(C.h.q(B.z(p)),2,"0")+"/"+B.u(p)+" "+C.c.P(C.h.q(B.dy(p)),2,"0")+":"+C.c.P(C.h.q(B.er(p)),2,"0"),j,j,j,j,j,j,j,j,j),j,j,j)
w=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),w,j,j,j,j,j,2,D.eiL,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,new A.iUC(k),j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lH,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.Q,j,j,j,j,j,2,D.egO,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
o=x.T
o=B.hG(!1,j,new A.iUD(k),D.had,B.d4([k.x],o),!0,o)
t=B.a6(B.a([B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.as,j,j,j,j,j,2,B.c9(j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,"Estimativa: "+B.eR(v*t*u/60,0),j,j,j,j,j,j,j,j,j,j,j,j,j,"Calorias (kcal)",!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1),C.lH,B.af(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.at,j,j,j,j,j,2,D.ec0,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),1)],r),C.o,C.i,C.l,0,j)
v=k.x
w=B.a([q,C.bi,p,w,C.bi,o,C.bi,t,C.bi,B.b("Pontos cardio: "+B.knH(v==null?B.kNu(B.bhk(k.w,j)):v,u),j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r)
if(k.w==="ginasio"){v=B.a([C.S,B.b("S\xe9ries",j,j,j,j,j,B.v(d).ok.w,j,j,j)],r)
for(t=k.ay,l=0;l<t.length;++l)v.push(B.a6(B.a([new B.cJ(4,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].a,j,j,j,j,j,2,C.aJU,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].b,j,j,j,j,j,2,D.efm,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.b_,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),C.a5,new B.cJ(2,C.av,B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),t[l].c,j,j,j,j,j,2,D.efl,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,C.ax,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j),j),new B.dh(j,j,j,j,j,C.fT,j,j,j,j,j,j,new A.iUE(k,l),j,j,!1,"Fechar",j,j,j,j,j,C.aT,j)],r),C.o,C.i,C.l,0,j))
v.push(new B.cN(C.ba,j,j,B.cu(C.az,D.kY6,new A.iUF(k),j),j))
C.b.B(w,v)}if(k.ch.length>1){v=B.b("Percurso",j,j,j,j,j,B.v(d).ok.w,j,j,j)
t=k.ch
C.b.B(w,B.a([C.S,v,C.q,new A.azA(t,j),C.R,B.b("Subida: "+B.eR(A.knn(t),0)+" m",j,j,j,j,j,B.v(d).ok.Q,j,j,j)],r))}w.push(C.bi)
w.push(B.aE(j,C.p,!1,j,!0,C.v,j,B.aF(),k.ax,j,j,j,j,j,2,C.uz,C.D,!0,j,!0,j,!1,j,C.K,j,j,j,j,j,j,j,j,j,2,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,C.L,j,j,j,j,j,j,j,j,j,j,j,j,!0,C.z,j,C.E,j,j,j,j))
w.push(C.l2)
v=k.cy
t=v?j:k.gdeB()
w.push(B.aY(B.b(v?"A guardar\u2026":"Guardar",j,j,j,j,j,j,j,j,j),j,t,j))
return B.aD(s,j,B.aL(w,j,j,C.B,j,C.A,!1),j,j)}}
A.azA.prototype={
N(){return new A.c7q()}}
A.c7q.prototype={
D(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=B.v(d).ax,l=o.a.c,k=B.a([],x.k)
for(w=l.length,v=0;v<l.length;l.length===w||(0,B.t)(l),++v){u=l[v]
k.push(new A.u6(u.a,u.b))}w=B.cm(12)
if(o.d&&k.length>1){t=B.ciN()
t=new A.bFe(t==null?new B.a_3(B.a([],x.O)):t)
B.oM(3,"retries")
s=x.N
t=new A.dps(t,!0,B.I(s,s))
s=$.kTh()
t=new A.aYL("https://tile.openstreetmap.org/{z}/{x}/{y}.png",t,s,n)
t.dx=D.kad
t.y=1/0
t.Q=19
t.x=0
s=t.z=0
t.at=s
t.r=null
t.w=256
s=m.b
r=B.a([new A.agA(k,5,s,x.cv)],x.h6)
q=C.b.gK(k)
q=A.kA0(B.c8(n,n,C.M,n,n,new B.cg(s,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,q,16)
s=C.b.gae(k)
p=m.CW
if(p==null)p=m.y
s=new A.aOO(B.a([t,new A.agB(r,0.3,n,x.d9),new A.aRE(B.a([q,A.kA0(B.c8(n,n,C.M,n,n,new B.cg(p,n,B.jv(C.aq,2),n,n,n,n,C.d9),n,n,n,n,n,n,n,n),16,s,16)],x.ch),n),D.kpq],x.p),new A.aw1(new A.cV4(k,D.cBO,18),D.elh),n)
t=s}else{t=m.RG
if(t==null)t=m.k2
s=A.lHm(l)
r=m.CW
if(r==null)r=m.y
t=B.q7(new B.D(C.B,B.ky(n,n,n,new A.c7v(s,m.b,r,n),C.bC),n),new B.cg(t,n,n,n,n,n,n,C.aF),C.h5)}t=B.a([new B.TL(1.4,B.kM(w,t,C.cd),n)],x.p)
if(k.length>1){k=o.d
w=B.aK(k?D.e4d:C.ach,n,n,n)
t.push(new B.cN(C.ba,n,n,B.cu(w,B.b(k?"S\xf3 o desenho":"Ver no mapa",n,n,n,n,n,n,n,n,n),new A.i1D(o),n),n))}if(o.d)t.push(B.b("O mapa carrega do OpenStreetMap e mostra-lhe a zona do percurso.",n,n,n,n,n,B.v(d).ok.ax,n,n,n))
return B.G(t,C.t,n,C.i,C.l,0,C.n)}}
A.c7v.prototype={
bQ(d,e){var w,v,u,t,s,r,q,p,o,n=this.b
if(n.length<2)return
w=e.gnr()
v=new A.i1G((e.a-w)/2,w,(e.b-w)/2)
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
u.b=C.db
u.c=4
u.d=C.vj
u.e=C.Gl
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
A.a4I.prototype={
N(){return new A.bej(C.c7,B.a([],x.o))}}
A.bej.prototype={
F(){var w=this.ay
if(w!=null)w.b4(0)
w=this.ch
if(w!=null)w.b4(0)
$.kew().CN(0,!1)
this.ai()},
W3(){var w=0,v=B.m(x.y),u,t=this,s
var $async$W3=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:w=3
return B.e($.ciS().aFb(),$async$W3)
case 3:if(!e){t.k(new A.iUH(t))
u=!1
w=1
break}w=4
return B.e($.ciS().Lf(),$async$W3)
case 4:s=e
w=s===C.Lk?5:6
break
case 5:w=7
return B.e($.ciS().wM(0),$async$W3)
case 7:s=e
case 6:if(s===C.Lk||s===C.a_Y){t.k(new A.iUI(t))
u=!1
w=1
break}u=!0
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$W3,v)},
aeM(d){var w=0,v=B.m(x.H),u,t=this
var $async$aeM=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:t.k(new A.iUO(t))
w=3
return B.e(t.W3(),$async$aeM)
case 3:if(!f){w=1
break}C.b.am(t.at)
t.ax=0
t.Q=C.c7
t.as=t.z=new B.B(Date.now(),0,!1)
w=4
return B.e($.kew().CN(0,!0),$async$aeM)
case 4:t.ay=$.ciS().b8Z(new A.coI(D.bQm,C.hZm,3,null)).a19(t.gcRB(),new A.iUP(t))
t.ch=B.up(C.ld,new A.iUQ(t))
t.k(new A.iUR(t))
case 1:return B.k(u,v)}})
return B.l($async$aeM,v)},
cRC(d){var w,v,u,t,s,r=this
if(r.y)return
w=d.a
v=d.b
u=new A.ajp(w,v,d.c,d.d,d.f)
t=r.at
s=t.length===0?null:C.b.gae(t)
if(!A.lt8(s,u))return
if(s!=null)r.ax=r.ax+A.kMb(s.a,s.b,w,v)
t.push(u)},
a7O(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a7O=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=r.ay
if(g!=null)g.b4(0)
g=r.ch
if(g!=null)g.b4(0)
w=3
return B.e($.kew().CN(0,!1),$async$a7O)
case 3:l=r.z
q=l==null?new B.B(Date.now(),0,!1):l
if(C.h.a9(r.Q.a,1e6)/60<1){r.k(new A.iUJ(r))
p=r.c
if(p!=null)p.af(x.q).f.aD(D.kti)
w=1
break}r.k(new A.iUK(r))
t=5
p=B.a([],x.t)
for(g=r.at,k=A.lyy(g,400),j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){o=k[i]
J.aM(p,o.bC())}n=p
p=r.gv()
w=8
return B.e(p.n(0,$.jM(),x.U).af7(B.R(["type",r.w,"started_at",q.bw().aa(),"ended_at",q.aN(r.Q.a).bw().aa(),"distance_m",C.e.ed(r.ax),"elevation_m",C.e.ed(A.knn(g)),"source","gps","route",n],x.N,x.z)),$async$a7O)
case 8:g=$.Fo().$1(30)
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
if(r.c!=null){r.k(new A.iUL(r))
r.c.af(x.q).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o foi poss\xedvel guardar: "+B.c_(m),null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=7
break
case 4:w=2
break
case 7:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$a7O,v)},
cll(d){var w=new A.iUG(),v=d.a
return B.d(w.$1(C.h.a9(v,36e8)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,6e7),60)))+":"+B.d(w.$1(C.h.av(C.h.a9(v,1e6),60)))},
D(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=1e6,h=k.ax,g=k.Q,f=h<50?j:C.h.a9(g.a,i)/60/(h/1000)
g=C.h.a9(g.a,i)
w=g===0?j:h/1000/(g/3600)
h=B.a0(k.gv().p($.Z6(),x.F))
v=h==null?j:h.d
if(v==null)v=70
h=B.bhk(k.w,j)
g=C.h.a9(k.Q.a,i)
u=k.x
t=B.aG(j,j,j,j,j,j,j,j,j,C.bB1)
s=x.p
r=B.a([],s)
if(!k.x){q=k.w
p=B.a([],x.I)
for(o=x.r,n=0;n<4;++n){m=D.hYn[n]
l=C.F5.h(0,m)
l.toString
p.push(new B.aT(m,B.b(l,j,j,j,j,j,j,j,j,j),C.U,j,o))}r.push(B.bX(C.oX,q,!0,!1,p,j,new A.iUU(k),j,j,x.N))}r.push(C.c5)
q=k.cll(k.Q)
p=B.v(d).ok.b
r.push(B.b(q,j,j,j,j,j,p==null?j:p.b0N(C.p1),j,j,j))
r.push(C.S)
q=k.adP("Dist\xe2ncia",B.eR(k.ax/1000,2)+" km")
p=k.adP("Ritmo",A.lFi(f)+" /km")
o=k.at
r.push(B.bd(C.pA,B.a([q,p,k.adP("Velocidade",w==null?"--":B.eR(w,1)+" km/h"),k.adP("Calorias",B.eR(h*v*(g/60)/60,0)+" kcal"),k.adP("Subida",B.eR(A.knn(o),0)+" m")],s),C.X,C.O,12,28))
r.push(C.S)
if(o.length>1)r.push(new A.azA(o,j))
h=k.CW
if(h!=null)r.push(new B.D(C.m_,B.b(h,j,j,j,j,j,B.bs(j,j,B.v(d).ax.fy,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j))
h=B.a([B.af(B.c6(B.G(r,C.o,j,C.i,C.l,0,C.n),j,C.D,j,j,j,j,C.A),1)],s)
if(!k.x)h.push(B.cw(!1,C.M,j,C.DM,j,j,C.bAR,j,j,j,k.gdeC(k),j,j))
else{g=k.y
r=B.aK(g?C.ud:D.e1k,j,j,j)
r=B.af(B.c0(r,B.b(g?"Continuar":"Pausa",j,j,j,j,j,j,j,j,j),new A.iUV(k)),1)
g=k.cx
q=B.b(g?"A guardar\u2026":"Terminar",j,j,j,j,j,j,j,j,j)
h.push(B.a6(B.a([r,C.lH,B.af(B.cw(!1,C.M,j,C.Sl,j,j,q,j,j,j,g?j:k.gcx2(),j,j),1)],s),C.o,C.i,C.l,0,j))}return B.dBW(!u,B.aD(t,j,new B.D(C.B,B.G(h,C.o,j,C.i,C.l,0,C.n),j),j,j),j,x.z)},
adP(d,e){var w,v=null,u=this.c
u.toString
u=B.b(e,v,v,v,v,v,B.v(u).ok.r,v,v,v)
w=this.c
w.toString
return B.G(B.a([u,B.b(d,v,v,v,v,v,B.v(w).ok.ax,v,v,v)],x.p),C.o,v,C.i,C.l,0,C.n)}}
A.btf.prototype={
L(d,e){var w,v,u=this
if(u.b)throw B.K(B.ab("The FutureGroup is closed."))
w=u.e
v=w.length
w.push(null);++u.a
e.bU(new A.cX7(u,v),x.P).hh(new A.cX8(u))},
bB(d){var w,v,u=this
u.b=!0
if(u.a!==0)return
w=u.c
if((w.a.a&30)!==0)return
v=u.$ti.j("dg<1>")
v=B.E(new B.dg(u.e,v),v.j("F.E"))
w.iv(0,v)}}
A.aNc.prototype={
bzo(d){d.jQ(this.a,this.b)},
ga4(d){return(J.b9(this.a)^B.kA(this.b)^492929599)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aNc&&J.H(this.a,e.a)&&this.b===e.b},
$idMF:1}
A.aCh.prototype={
bzo(d){d.L(0,this.a)},
ga4(d){return(J.b9(this.a)^842997089)>>>0},
G(d,e){if(e==null)return!1
return e instanceof A.aCh&&J.H(this.a,e.a)},
$idMF:1}
A.aXW.prototype={
c3x(d){var w,v,u,t=this,s=B.yb(null,t.gd7Z(),t.gd80(),t.gd82(),!1,t.$ti.c)
s.r=new A.dY3(t,s)
for(w=t.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)w[u].bzo(s)
if(t.f)t.e.L(0,s.bB(0))
else t.d.L(0,s)
return new B.kB(s,B.Y(s).j("kB<1>"))},
d8_(){var w,v=this
if(v.f)return
w=v.b
if(w!=null)w.pH(0)
else v.b=v.a.o6(v.gd7T(),v.gd7V(),v.gd7X())},
d81(){if(!this.d.eo(0,new A.dY2(this)))return
this.b.wI(0)},
d83(){this.b.pH(0)},
d7S(d){var w=this.d
w.V(0,d)
if(w.a!==0)return
this.b.wI(0)},
d7U(d){var w,v,u
this.c.push(new A.aCh(d,this.$ti.j("aCh<1>")))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).L(0,d)}},
d7Y(d,e){var w,v,u
this.c.push(new A.aNc(d,e))
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=w.$ti.c;w.l();){u=w.d;(u==null?v.a(u):u).jQ(d,e)}},
d7W(){var w,v,u,t
this.f=!0
for(w=this.d,w=B.eC(w,w.r,B.Y(w).c),v=this.e,u=w.$ti.c;w.l();){t=w.d
v.L(0,(t==null?u.a(t):t).bB(0))}}}
A.IM.prototype={}
A.bXB.prototype={}
A.cFF.prototype={}
A.cFG.prototype={
bJ9(d,e){var w=D.tQ.b71(d.a,d.b,256*Math.pow(2,e))
return new A.u6(A.klm((2*Math.atan(Math.exp(w.b/6378137))-1.5707963267948966)*57.29577951308232,90),A.klm(w.a*57.29577951308232/6378137,180))},
bYg(d){var w=256*Math.pow(2,d),v=D.tQ.MX(0,-20037508.342789244,-20037508.342789244,w),u=D.tQ.MX(0,20037508.342789244,20037508.342789244,w)
return B.v5(new B.ad(v.a,v.b),new B.ad(u.a,u.b))}}
A.cRe.prototype={
Sk(d,e){var w=D.tQ.MX(0,111319.49079327358*d.b,A.kDi(d.a),256*Math.pow(2,e))
return new B.ad(w.a,w.b)}}
A.dDB.prototype={
b5L(d){var w=this.a1O(d)
return new B.ad(w.a,w.b)},
b9m(){var w=this.a1O(D.aL7).a,v=this.a1O(D.aeD).a
return 2*(w>v?w-v:v-w)},
dF_(d,e){var w=B.eN(),v=this.b9m()
return B.z2(d.length,new A.dDD(this,null,w,d,!1,v),!1,x.n)}}
A.dWY.prototype={
a1O(d){return new B.p(111319.49079327358*d.b,A.kDi(d.a))}}
A.iGP.prototype={
MX(d,e,f,g){return new B.p(g*(2495320233665337e-23*e+0.5),g*(-2495320233665337e-23*f+0.5))},
b71(d,e,f){return new B.p((d/f-0.5)/2495320233665337e-23,(e/f-0.5)/-2495320233665337e-23)}}
A.aQW.prototype={
ga4(d){var w=this
return B.bC(w.b,w.a,w.c,w.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.aQW&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d===v.d
else w=!0
return w},
q(d){var w=this
return"LatLngBounds(north: "+B.d(w.a)+", south: "+B.d(w.b)+", east: "+B.d(w.c)+", west: "+B.d(w.d)+") (longitude center: "+B.d(w.e)+") (longitude width: "+B.d(w.f)+")"}}
A.aQX.prototype={
nC(d){var w=this.a,v=w.a,u=this.b,t=u.a
w=w.b
return new A.u6(v+(t-v)*d,w+(u.b-w)*d)}}
A.ua.prototype={
a8(){return"MapEventSource."+this.b}}
A.r0.prototype={}
A.bx0.prototype={}
A.aRA.prototype={}
A.aRz.prototype={}
A.aRu.prototype={}
A.aRv.prototype={
gaJ(d){return this.f}}
A.aw0.prototype={}
A.aRw.prototype={}
A.bwV.prototype={}
A.bwW.prototype={}
A.bwX.prototype={}
A.aRt.prototype={}
A.bwT.prototype={}
A.bx_.prototype={}
A.bwU.prototype={}
A.aRs.prototype={}
A.bwZ.prototype={
gaJ(d){return this.f}}
A.aRy.prototype={}
A.aRx.prototype={}
A.bwY.prototype={}
A.am5.prototype={
agq(){var w,v=this,u=v.a,t=v.gkY()
u.b0(0,t)
w=v.gboQ()
u.nZ(w)
u=v.b
u.b0(0,t)
u.nZ(w)},
agr(){var w,v=this,u=v.a,t=v.gkY()
u.aC(0,t)
w=v.gboQ()
u.k7(w)
u=v.b
u.aC(0,t)
u.k7(w)},
cNz(d){var w=this
if(w.gbs(w)!==w.aDY$){w.aDY$=w.gbs(w)
w.Sz(w.gbs(w))}}}
A.amx.prototype={
gR(d){var w=this.a,v=this.b
return this.$ti.c.a(w.gR(w)+v.gR(v))}}
A.aEW.prototype={
gR(d){var w=this.a,v=this.b
return w.gR(w).aO(0,v.gR(v))}}
A.b55.prototype={
gbs(d){var w=this.b
switch(w.gbs(w).a){case 3:w=C.j_
break
case 1:w=C.j_
break
case 0:w=C.cI
break
case 2:w=C.ir
break
default:w=null}return w},
gR(d){var w=this.b
if(w.gbs(w)!==C.dK)w=w.gR(w)
else{w=this.a
w=w.gR(w)}return w}}
A.aeg.prototype={
N(){var w=$.a2(),v=x.d_,u=$.cr,t=x.V,s=x.h
return new A.aRB(new A.bCG(),new B.aP8(B.I(x.S,x.ex)),new B.f0(!1,w,v),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.dn(new B.ca(u,t),s),new B.f0(!1,w,v),new B.f0(!1,w,v),new B.f0(!1,w,v),null,null)},
dj2(d,e,f){return this.c.$3(d,e,f)}}
A.aRB.prototype={
gary(){var w,v=this,u=null,t=v.fx
if(t===$){w=B.fh(u,u,u,1,u,v)
v.fx!==$&&B.bI()
v.fx=w
t=w}return t},
gaqf(){var w,v=this,u=v.go
if(u===$){v.a.d.gfZ(0)
w=B.fh(null,C.bK,null,1,null,v)
v.go!==$&&B.bI()
v.go=w
u=w}return u},
bof(d){var w
this.a.d.gfZ(0)
w=Math.log(0.15*d+1)
return 5*w+1},
gP5(){var w=this.xr
w===$&&B.c()
return w},
gaTn(){var w=this.y1
w===$&&B.c()
return w},
gaTm(){var w=this.y2
w===$&&B.c()
return w},
ap(){var w,v=this
v.az()
w=v.a.d
w.x=v
w.b0(0,v.gbJo())
w=v.gary()
w.fO()
w.hP$.L(0,v.gcCV())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcxE())
w=v.gaqf()
w.fO()
w.hP$.L(0,v.gcCy())
w.fO()
w=w.jd$
w.b=!0
w.a.push(v.gcse())
w=$.iJ.kW$
w===$&&B.c()
w.aAT(v.gb1h())
v.a.d.gfZ(0)
w=B.og(!0,"FlutterMap",!0,!0,null,null,!1)
v.p2!==$&&B.cB()
v.p2=w
v.bns()},
e2(){var w=this
w.f=w.bh8((w.a.d.gfZ(0).dx.a&1)!==0)
w.hg()},
F(){var w,v=this
v.a.d.aC(0,v.gbJo())
v.gary().F()
v.gaqf().F()
w=v.k2
w.p3$=$.a2()
w.p2$=0
w=$.iJ.kW$
w===$&&B.c()
w.ajh(v.gb1h())
v.a.d.gfZ(0)
w=v.p2
w===$&&B.c()
w.F()
v.bik()
v.c8u()},
dCN(){var w,v=this,u=v.x1
if(u===$)u=v.x1=v.a.d.gdY().e
w=v.a.d
if(u!==w.gdY().e){v.x1=w.gdY().e
v.x2=v.bof(w.gdY().e)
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
w[2].sdE(0,new B.ad(v.x2,0))}v.k(new A.dii())},
dpz(d){var w
if(d instanceof B.Vs||d instanceof B.E9){this.a.d.gfZ(0)
w=$.kR3()
w=w.gfA(w)
w=w.$1(d.b)}else w=!1
this.k2.sR(0,w)
return!1},
bh8(d){var w,v=this,u=v.c
u.toString
w=B.cf(u,C.yl,x.w).w.cx
u=B.I(x.dd,x.aI)
u.i(0,C.NQ,new B.iZ(new A.dhT(v),new A.dhU(v),x.f))
u.i(0,C.NP,new B.iZ(new A.dhV(v),new A.dhW(v),x.Z))
if(d)u.i(0,C.NS,new B.iZ(new A.dhX(v),new A.dhY(v,w),x.b2))
if(d)u.i(0,C.NR,new B.iZ(new A.dhZ(v),new A.di_(v,w),x.G))
u.i(0,C.bDI,new B.iZ(new A.di0(v),new A.di1(v),x.c))
return u},
D(d){var w,v,u,t=this,s=null,r=t.a,q=r.d
q.gfZ(0)
w=t.p2
w===$&&B.c()
v=(q.gfZ(0).dx.a&16)!==0?s:C.c7
u=t.f
u===$&&B.c()
q=r.dj2(d,q.gfZ(0),q.gdY())
r=v==null?C.le:v
return B.wR(!0,s,B.Gy(C.ju,new A.aUa(new B.y_(q,u,s,!1,s),t.gcNx(),t.gcGc(),t.gcCw(),t.gcDM(),r,t.d,s),s,t.gcRp(),t.gcRr(),t.gcRt(),t.gcRv(),s,t.gcRx(),t.gcRz()),"FlutterMap",s,s,w,!0,s,s,s,t.gcRa(),s,s)},
cRs(d){var w,v=this;++v.x
if(v.k2.a){v.k4=v.a.d.gdY().f
v.k3=v.aJj(d.gj9())
w=v.a.d
w.pk(new A.aRy(D.ajG,w.gdY()))}v.a.d.gfZ(0)},
cRA(d){var w,v=this;--v.x
w=v.a.d
w.gfZ(0)
if(v.k2.a&&v.k4===w.gdY().f)w.b6y(v.aJj(d.gj9()),!0,D.ajG)
v.a.d.gfZ(0)},
cRq(d){--this.x
this.a.d.gfZ(0)},
cRu(d){this.a.d.gfZ(0)},
cRw(d){var w,v,u,t=this
t.a.d.gfZ(0)
if(!t.k2.a)return
w=t.aJj(d.gj9())
v=t.k3
u=t.a.d
u.gfZ(0)
w=C.e.av(t.k4+(w-v),360)
u.b6y(w,!0,D.ajG)
t.a.d.gfZ(0)},
cRy(d){if(x.ej.b(d)&&(this.a.d.gfZ(0).dx.a&64)!==0&&d.gAQ().b!==0)$.u5.js$.b68(0,d,new A.dih(this))},
bl3(d){return 7},
aJj(d){var w,v=this.c
v.toString
w=B.cf(v,C.eJ,x.w).w.a
return-Math.atan2(d.a-w.a/2,d.b-w.b/2)*57.29577951308232+180},
JA(d){var w,v,u=this
u.ax=!1
w=u.gary()
v=w.r
if(v!=null&&v.a!=null){w.e0(0)
u.y=!1
w=u.a.d
w.pk(new A.aRt(d,w.gdY()))}},
Jz(d){var w=this.gaqf(),v=w.r
if(v!=null&&v.a!=null){w.e0(0)
this.y=!1
w=this.a.d
w.pk(new A.aRs(d,w.gdY()))}},
cG1(d){var w,v,u=this,t=u.x===1
u.r=t
w=t?D.bbN:D.ajJ
u.JA(w)
u.Jz(w)
u.w=0
t=u.a.d
u.dx=t.gdY().e
u.db=t.gdY().d
v=d.b
u.dy=u.cx=u.cy=v
u.fr=t.gdY().ail(v)
u.z=u.as=u.Q=u.at=!1
u.ay=u.ch=0
u.CW=1},
cG3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(e.ok===1){w=e.p1
if(w!=null)w.b4(0)
w=e.a.d
if((w.gfZ(0).dx.a&32)!==0){v=e.dy
v===$&&B.c()
v=v.bb(0,d.c)
u=e.dx
u===$&&B.c()
w.gfZ(0)
v=A.kzb(v.b,w.gdY())
w.gfZ(0)
w.gfZ(0)
t=Math.max(0,Math.min(1/0,u-v))
w.Mn(w.gdY().d,t,!0,D.bbM)}return}s=d.r*57.29577951308232
if(e.r)e.cFY(d)
else{w=e.a.d
if((w.gfZ(0).dx.a&140)!==0){w.gfZ(0)
r=e.bl3(w.gfZ(0).dx)
q=(w.gfZ(0).dx.a&8)!==0&&(r&2)!==0
p=(w.gfZ(0).dx.a&4)!==0&&(r&1)!==0
if(q||p){o=w.gdY().d
n=w.gdY().e
if(q&&d.d>0){w=e.dx
w===$&&B.c()
v=e.ay
v===$&&B.c()
n=e.blL(w,d.d+v)
if(!e.Q&&n!==e.dx){e.Q=!0
if(!e.as){w=e.a.d
w.pk(new A.aw0(D.ajJ,w.gdY()))}}}if(p){w=e.a.d
m=w.gdY().ys(w.gdY().d,n)
w=e.a.d.gdY()
v=e.dy
v===$&&B.c()
l=w.bJ8(v,n)
k=e.a.d.gdY().ys(l,n)
v=e.a.d.gdY()
w=e.fr
w===$&&B.c()
j=v.ys(w,n).bb(0,k)
w=e.dy
v=e.cx
v===$&&B.c()
i=e.btl(w.bb(0,v))
h=m.aO(0,j).aO(0,i)
o=e.a.d.gdY().MZ(h,n)
if(!e.as&&!e.cx.G(0,d.c)){e.as=!0
if(!e.Q){w=e.a.d
w.pk(new A.aw0(D.ajJ,w.gdY()))}}}if(e.Q||e.as)e.a.d.Mn(o,n,!0,D.a06)}w=e.a.d
if((w.gfZ(0).dx.a&128)!==0&&(r&4)!==0){if(!e.z&&s!==0){e.z=!0
w.pk(new A.aRy(D.a06,w.gdY()))}if(e.z){w=e.ch
w===$&&B.c()
g=s-w
w=e.a.d
m=w.gdY().aiX(w.gdY().d)
w=e.a.d
v=w.gdY()
w=w.gdY()
u=e.cx
u===$&&B.c()
f=v.aiX(w.ail(u))
o=f.aO(0,A.awQ(m.bb(0,f),0.017453292519943295*g))
u=e.a.d
w=u.gdY().ajK(o)
v=e.a.d
u.dBC(w,v.gdY().e,v.gdY().f+g,!0,C.ab,D.a06)}}}}e.ch=s
e.CW=d.d
w=e.cx
w===$&&B.c()
e.cy=w
e.cx=d.c},
cFY(d){var w,v,u,t=this
if(t.k2.a)return
w=t.a.d
if((w.gfZ(0).dx.a&1)!==0){if(!t.at){t.at=!0
w.pk(new A.aw0(D.bbN,w.gdY()))}w=t.cx
w===$&&B.c()
v=t.btl(w.bb(0,d.c))
w=t.a.d
u=w.gdY().aiX(w.gdY().d).aO(0,v)
w.Mn(w.gdY().ajK(u),w.gdY().e,!0,D.bbO)}},
cG_(d){var w,v,u,t,s,r,q,p=this
p.axl()
w=p.r?D.i0D:D.i0A
if(p.z){p.z=!1
v=p.a.d
v.pk(new A.aRx(w,v.gdY()))}if(p.at||p.Q||p.as){p.at=p.Q=p.as=!1
v=p.a.d
v.pk(new A.aRw(w,v.gdY()))}if(p.k2.a)return
v=(p.a.d.gfZ(0).dx.a&2)===0
u=d.a.a
t=u.gjV()
if(t<800||v){if(!v){v=p.a.d
v.pk(new A.bwW(w,v.gdY()))}return}v=p.dy
v===$&&B.c()
s=p.cx
s===$&&B.c()
r=v.bb(0,s)
v=p.cy
v===$&&B.c()
q=A.l9H(v.bb(0,s),r,u.jg(0,t))
u=p.a.d.gdY().r
u=r.aO(0,q.bg(0,new B.b_(0,0,0+u.a,0+u.b).gnr()))
s=x.dJ
v=p.gary()
p.fy=new B.dw(v,new B.dG(r,u,s),s.j("dw<dx.T>"))
v.sR(0,0)
p.a.d.gfZ(0)
v.b2A(B.bHr(1,5,1000),t/1000)},
cNy(d){var w,v=this
if(v.k2.a)return
v.JA(D.ajF)
v.Jz(D.ajF)
w=v.a.d
w.gdY().ail(d.b)
w.gfZ(0)
w.pk(new A.aRA(D.ajF,w.gdY()))},
cGd(d){var w
this.JA(D.ajH)
this.Jz(D.ajH)
w=this.a.d
w.gdY().ail(d.b)
w.gfZ(0)
w.pk(new A.aRz(D.ajH,w.gdY()))},
cDN(d){var w,v=this
if(v.k2.a)return
v.axl()
v.JA(D.ajI)
v.Jz(D.ajI)
w=v.a.d
w.gdY().ail(d.b)
w.gfZ(0)
w.pk(new A.aRu(D.ajI,w.gdY()))},
cCx(d){var w,v,u,t,s,r,q=this
q.axl()
q.JA(D.bbL)
q.Jz(D.bbL)
w=q.a.d
if((w.gfZ(0).dx.a&16)!==0){v=q.blL(w.gdY().e,2)
u=q.a.d.gdY().bFE(d.b,v)
w=q.a.d
t=w.gdY()
s=x.e7
w.gfZ(0)
w=s.j("kU<dx.T>")
r=q.gaqf()
q.id=new B.dw(r,new B.kU(new B.nN(C.d5),new B.dG(t.e,v,s),w),w.j("dw<dx.T>"))
w=q.a.d
s=w.gdY()
w.gfZ(0)
w=x.gG.j("kU<dx.T>")
q.k1=new B.dw(r,new B.kU(new B.nN(C.d5),new A.aQX(s.d,u),w),w.j("dw<dx.T>"))
r.A2(0,0)}},
csf(d){var w,v=this
if(d===C.j_){w=v.a.d
w.pk(new A.bwU(D.a08,w.gdY()))
v.y=!0}else if(d===C.dK){v.y=!1
w=v.a.d
w.pk(new A.aRs(D.a08,w.gdY()))}},
cCz(){var w,v,u=this.a.d,t=this.k1
t===$&&B.c()
w=t.a
w=t.b.bE(0,w.gR(w))
t=this.id
t===$&&B.c()
v=t.a
u.Mn(w,t.b.bE(0,v.gR(v)),!0,D.a08)},
cF0(d){var w=this,v=w.p1
if(v!=null)v.b4(0)
if(++w.ok===1)w.p1=B.fX(C.le,w.gd0p())},
cCW(){var w,v,u,t,s,r,q,p=this
if(!p.ax){p.ax=!0
w=p.a.d
w.pk(new A.bwX(D.a07,w.gdY()))
p.y=!0}w=p.a.d.gdY()
v=p.db
v===$&&B.c()
v=w.aiX(v)
w=p.fy
w===$&&B.c()
u=w.a
t=v.aO(0,A.awQ(w.b.bE(0,u.gR(u)),p.a.d.gdY().f*0.017453292519943295))
w=p.a.d
w.gdY()
w.gdY()
s=256*Math.pow(2,w.gdY().e)
w=t.a
if(w>s)r=new B.ad(w-s,t.b)
else r=w<0?new B.ad(w+s,t.b):t
q=p.a.d.gdY().ajK(r)
w=p.a.d
w.Mn(q,w.gdY().e,!0,D.a07)},
axl(){var w=this.p1
if(w!=null)w.b4(0)
this.ok=0},
cxF(d){var w
if(d===C.dK){this.y=this.ax=!1
w=this.a.d
w.pk(new A.aRt(D.a07,w.gdY()))}},
bns(){var w=this,v=w.x2=w.bof(w.a.d.gdY().e),u=-v,t=x.b,s=x.n
w.xr=w.aQJ(B.R([C.FI,new B.ad(0,u),C.FH,new B.ad(0,v),C.FG,new B.ad(u,0),C.FF,new B.ad(v,0)],t,s),C.ab,s)
s=w.a.d
s.gfZ(0)
s.gfZ(0)
s=x.i
w.y1=w.aQJ(B.R([C.an8,-0.03,C.ana,0.03],t,s),0,s)
v=w.a.d
v.gfZ(0)
v.gfZ(0)
w.y2=w.aQJ(B.R([C.an9,-3,C.an7,3],t,s),0,s)
s=w.boe()
v=B.E(s,s.$ti.j("F.E"))
v.$flags=1
w.p3=v},
bik(){var w,v,u,t,s=this,r=s.p3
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
w.yU()}for(r=s.gaTn(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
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
w.yU()}for(r=s.gaTm(),r=new B.co(r,r.r,r.e,B.Y(r).j("co<2>"));r.l();){w=r.d.a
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
cRb(d,e){var w,v,u=this
u.a.d.gfZ(0)
w=B.Kq(new A.dib(u,e,D.r8))
if(w.lX()!=null){if(e instanceof B.E9){v=w.lX().r
if(v!=null&&v.a!=null){u.p4.lK(0)
u.p4=new B.dn(new B.ca($.cr,x.V),x.h)}J.l0i(w.lX())}if(e instanceof B.Vt)new A.die(D.r8).$3$cancelLeap$leapingIndicator(w.lX(),u.p4.a,u.rx)
return C.h8}B.Kq(new A.dic(u,e))
B.Kq(new A.did(u,e))
return C.hl},
boe(){return new B.iL(this.cLC(),x.bf)},
cLC(){var w=this
return function(){var v=0,u=1,t=[],s,r
return function $async$boe(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:r=new A.di7()
w.a.d.gfZ(0)
v=2
return d.b=r.$1$3$manager$onTick$sum(w.gP5(),new A.di4(w,D.r8),A.lE2(),x.n),1
case 2:s=x.C
v=3
return d.b=r.$1$3$manager$onTick$sum(w.gaTn(),new A.di5(w,D.r8),D.aum,s),1
case 3:v=4
return d.b=r.$1$3$manager$onTick$sum(w.gaTm(),new A.di6(w,D.r8),D.aum,s),1
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
aQJ(d,e,f){var w,v=B.Y(d),u=v.j("bH<2>"),t=f.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)")
u=B.h7(new B.bH(d,u),new A.di3(this,e,f),u.j("F.E"),t)
w=B.iS(null,null,x.b,t)
A.l9E(w,new B.bB(d,v.j("bB<1>")),u)
return w},
blL(d,e){var w=e===1?d:d+Math.log(e)/0.6931471805599453
return this.a.d.gdY().bBk(w)},
btl(d){var w,v,u,t,s=this.a.d.gdY().f*0.017453292519943295
if(s!==0){w=Math.cos(s)
v=Math.sin(s)
u=d.a
t=d.b
return new B.ad(w*u+v*t,w*t-v*u)}return d}}
A.b6g.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bf5.prototype={}
A.bfl.prototype={}
A.cfg.prototype={}
A.aUa.prototype={
N(){var w=null
return new A.bcu(B.yb(w,w,w,w,!1,x.aH))}}
A.bcu.prototype={
ap(){this.bxj()
this.bvn()
this.az()},
c6(d){var w,v=this
v.cn(d)
if(v.a.y!==d.y)v.bxj()
w=v.a.x
if(w.a!==d.x.a){w=v.f
w===$&&B.c()
w.b4(0).bU(v.gd7z(),x.H)}},
bvo(d){var w,v,u,t=this,s=t.e
if(s===$){w=t.d
v=B.Y(w).j("kB<1>")
u=B.kkn(new B.kB(w,v),null,null,v.j("dW.T"))
t.e!==$&&B.bI()
t.e=u
s=u}t.f=s.tz(0,t.a.x).bG4(t.gcXz(),new A.ixZ()).l3(t.gcSc())},
bvn(){return this.bvo(null)},
bxj(){var w=this,v=w.r
if(v!=null)v.a=null
v=w.a.y
v.a=w
w.r=v},
cXA(d){var w=this,v=w.x
if(v!=null&&w.w==null)w.Kt(v,w.a.e)},
cSd(d){if(this.x==null)this.x=d
else this.cGb(d)},
cGb(d){var w,v,u,t,s=this,r=s.x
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
cSg(){var w=this,v=w.w
if(v==null)return
w.a.toString
w.d.L(0,v)
w.w=null},
cRZ(){var w=this,v=w.w
if(v==null)return
w.Kt(v,w.a.f)
w.w=null},
cRg(){var w=this,v=w.w
if(v!=null)if(w.x==null)w.Kt(v,w.a.w)
else{w.d.L(0,v)
w.w=null}},
Kt(d,e){return this.cXB(d,e)},
cXB(d,e){var w=0,v=B.m(x.H),u=this
var $async$Kt=B.i(function(f,g){if(f===1)return B.j(g,v)
for(;;)switch(w){case 0:u.x=null
e.$1(new A.aB0(d.a,d.b))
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
A.bCG.prototype={
dD7(){var w=this.a
return w==null?null:w.cSg()},
b58(){var w=this.a
return w==null?null:w.cRZ()},
dCM(){var w=this.a
return w==null?null:w.cRg()},
SC(d){var w=this.a
if(w!=null)w.w=d
return null}}
A.aB0.prototype={
G(d,e){if(e==null)return!1
if(!(e instanceof A.aB0))return!1
return this.a.G(0,e.a)&&this.b.G(0,e.b)},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bGB.prototype={
D(d){var w=null,v=B.v(d)
return B.hY(!0,new B.cN(C.a66,w,w,B.PJ(B.l_(w,new B.D(C.ayV,B.a6(B.a([D.l2B,B.qe(D.lop,C.cM,w,w,w,w,w)],x.p),C.o,C.i,C.P,0,w),w),C.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,C.ea),v.ax.k2,!0),w),!0,!1,C.H,!0,!0)}}
A.bx2.prototype={}
A.aRE.prototype={
N(){return new A.bZD()}}
A.bZD.prototype={
c6(d){this.cn(d)
this.d=null},
cY8(d){this.a.toString
return B.z2(2,new A.hpC(this,D.OM),!1,x.n)},
D(d){var w,v,u,t,s,r=this,q=null,p=A.a1S(d,D.yh),o=p==null?q:p.a
if(o==null)o=B.W(B.ab(y.a))
w=o.a
v=r.d
if(v==null||r.e!==w){r.e=w
v=r.d=r.cY8(w)}u=o.b9n()
p=Math.pow(2,o.e)
t=o.gaiP()
s=o.gaGP()
return new A.awc(new B.jf(C.e0,q,C.ew,C.v,J.nk(new A.hpD(r,r.a.c,v,w,256*p,t,s,o,u).$0()),q),q)}}
A.b7J.prototype={
dtf(d,e,f){return this.bNc(new A.hJR(this,d,d.a,f))},
bQ(d,e){var w,v,u,t,s,r,q=this,p=null,o={}
q.c5k(d,e)
w=$.bU().r
v=x.v
o.a=new B.fo(w,C.bZ,p,p,B.a([],v))
o.b=new B.fo(w,C.bZ,p,p,B.a([],v))
o.c=new B.fo(w,C.bZ,p,p,B.a([],v))
o.d=B.ck()
o.e=!1
o.f=o.r=o.w=null
u=new A.hJT(o,q,d)
for(w=q.b,v=w.length,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=s.a
if(r.a.length===0)continue
q.bNc(new A.hJS(o,q,s,r,u,e))}u.$0()},
jh(d){var w=!0
if(this.b===d.b)if(this.d.G(0,d.d))w=this.c!==d.c
return w}}
A.agA.prototype={
G(d,e){var w,v=this,u=null
if(e==null)return!1
if(v!==e)w=e instanceof A.agA&&v.b===e.b&&v.d.G(0,e.d)&&C.HE.G(0,C.HE)&&D.Hh.G(0,D.Hh)&&B.jE(u,u)&&B.jE(u,u)&&B.jE(v.a,e.a)
else w=!0
return w},
gbL_(){var w=this,v=w.at
return v==null?w.at=B.bC(w.b,w.d,0,C.HE,null,null,D.Hh,C.vj,C.Gl,!1,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d):v},
ga4(d){var w=this,v=w.ax
if(v==null){v=B.E(w.a,x.cK)
v.push(w.gbL_())
v=w.ax=B.cW(v)}return v},
gb3o(){return null}}
A.agB.prototype={
N(){var w=this.$ti
return new A.b7I($,null,B.I(x.S,w.j("h<F3<1>>")),null,w.j("b7I<1>"))}}
A.b7I.prototype={
D(d){var w,v,u,t=this,s=null
t.c6v(d)
w=A.a1S(d,D.yh)
v=w==null?s:w.a
if(v==null)v=B.W(B.ab(y.a))
t.a.toString
w=t.b2q$
w===$&&B.c()
w=t.bdT(v,10,w,D.OM)
u=B.E(w,w.$ti.j("F.E"))
t.a.toString
w=t.$ti
w=new A.b7J(u,10,v,s,s,B.a([],w.j("P<1>")),s,w.j("b7J<1>"))
w.f=new A.dqL(v,v.gaGP(),!0)
return new A.awc(B.ky(s,s,s,w,v.gab(0)),s)},
bdT(d,e,f,g){return new B.iL(this.cf0(d,e,f,g),this.$ti.j("iL<F3<1>>"))},
cf0(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k,j,i,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
return function $async$bdT(b6,b7,b8){if(b7===1){p.push(b8)
r=q}for(;;)switch(r){case 0:b4={}
b5=v.y
if(b5==null)b5=v.y=v.cmh()
o=u/Math.pow(2,v.e)
n=Math.max(-180,b5.d-o)
m=Math.min(180,b5.c+o)
l=Math.max(-90,b5.b-o)
k=A.khs(m,Math.min(90,b5.a+o),l,n)
j=B.v5(s.b5L(new A.u6(k.b,k.d)),s.b5L(new A.u6(k.a,k.c)))
b4.a=null
b4.a=s.a1O(D.eFP).a
b4.b=null
b4.b=s.a1O(D.aeD).a
n=t.length,m=w.$ti.j("F3<1>"),l=j.a,i=j.b,h=j.c,a0=j.d,a1=0
case 2:if(!(a1<t.length)){r=4
break}a2=t[a1]
a3=a2.a
a4=a3.as
if(a4==null)a4=a3.as=A.l9b(a3.a)
if(!new A.hJO(k,a4).$0()){r=3
break}a5=a2.c
if(a5===$){a6=A.kj3(a2.b)
a2.c!==$&&B.bI()
a2.c=a6
a5=a6}r=new A.hJQ(b4,a5).$0()?5:6
break
case 5:r=7
return b6.b=a2,1
case 7:r=3
break
case 6:r=!new A.hJN(k).$0()?8:9
break
case 8:r=10
return b6.b=a2,1
case 10:r=3
break
case 9:if(!new A.hJP(k,a4).$0()){r=3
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
a9=A.ldC(j,b1.a,b1.b,b3.a,b3.b)
r=a9?17:19
break
case 17:if(a8===-1)a8=b0
r=18
break
case 19:r=a8!==-1?20:21
break
case 20:r=22
return b6.b=new A.F3(a3,C.b.d0(a7,a8,b2),m),1
case 22:a8=-1
case 21:case 18:case 15:b0=b2
r=14
break
case 16:r=a9?23:24
break
case 23:r=25
return b6.b=a8===0?a2:new A.F3(a3,C.b.kR(a7,a8),m),1
case 25:case 24:case 3:t.length===n||(0,B.t)(t),++a1
r=2
break
case 4:return 0
case 1:return b6.c=p.at(-1),3}}}}}
A.F3.prototype={
gb3o(){return null}}
A.b7K.prototype={}
A.bfp.prototype={
c6(d){this.cn(d)
this.b2r$=null
this.b2s$.am(0)}}
A.bfq.prototype={}
A.bfr.prototype={}
A.bfu.prototype={}
A.bra.prototype={
bQ(d,e){this.b2t$=new B.b_(0,0,0+e.a,0+e.b)},
bzU(d,e){var w,v,u,t,s,r,q,p,o,n
if(d.length===0)return!1
w=C.b.gK(d).a
v=C.b.gK(d).b
for(u=d.length,t=this.b2t$,s=v,r=w,q=0;q<u;++q){p=d[q]
if((t==null?C.cO:t).u(0,p))return!0
o=p.a
if(r>o)r=o
n=p.b
if(s>n)s=n
if(w<o)w=o
if(v<n)v=n}u=t==null?C.cO:t
return u.q2(new B.b_(r-e,s-e,w+e,v+e))},
bNc(d){var w,v,u,t={}
t.a=0
w=this.d.b9n()
v=new A.cSF(t,w)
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
A.akH.prototype={
a8(){return"WorldWorkControl."+this.b}}
A.aPB.prototype={}
A.bu2.prototype={
a0Q(d){var w,v,u,t,s,r=this
C.b.am(r.duj$)
w=r.d
v=w.ajK(w.gaGP().aO(0,d))
for(w=r.b,u=w.length-1,t=!1;u>=0;--u){s=w[u]
if(t)s.gb3o()
if(t)continue
t=r.dtf(s,v,d)
if(t)s.gb3o()}if(!t)return!1
return!0}}
A.a2O.prototype={
D(d){var w,v,u,t,s,r,q=this,p=A.a1S(d,D.yh),o=p==null?null:p.a
if(o==null)o=B.W(B.ab(y.a))
w=q.b2r$
if(w==null){q.a.toString
p=q.$ti
v=J.qZ(1,p.j("a2O.0"))
for(p=p.j("F3<1>"),u=0;u<1;++u){t=q.a.e[u]
v[u]=new A.F3(t,D.OM.dF_(t.a,!1),p)}q.b2r$=v
w=v}if(q.a.c===0)q.b2q$=w
else{s=B.cf(d,C.lO,x.w).w.b
if(s!==q.bFj$){q.bFj$=s
q.b2s$.am(0)}p=q.b2s$
t=C.e.f8(o.e)
r=p.h(0,t)
if(r==null){r=q.buW(o,s,q.a.c,w)
r=B.E(r,r.$ti.j("F.E"))
r.$flags=1
r=r
p.i(0,t,r)
p=r}else p=r
q.b2q$=p}return new B.cs(new A.dDC(),null)},
buW(d,e,f,g){return new B.iL(this.d6j(d,e,f,g),this.$ti.j("iL<a2O.0>"))},
d6j(d,e,f,g){var w=this
return function(){var v=d,u=e,t=f,s=g
var r=0,q=1,p=[],o,n,m,l,k
return function $async$buW(h,i,j){if(i===1){p.push(j)
r=q}for(;;)switch(r){case 0:k=A.lB0(v.a,u,t,C.e.f8(v.e))
o=s.length,n=w.$ti.j("F3<1>"),m=0
case 2:if(!(m<o)){r=4
break}l=s[m]
r=5
return h.b=new A.F3(l.a,A.lJU(!0,l.b,k),n),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return h.c=p.at(-1),3}}}}}
A.bCV.prototype={}
A.dWt.prototype={
dfD(d){var w,v,u,t,s,r,q,p,o,n,m={},l=this.a
if(l.length<2)return
m.a=B.a([],x.g)
w=new A.dWu(m,d)
v=this.d
u=this.f
t=null
s=null
r=0
for(;;){q=l.length
if(!(r<q-1))break
A:{p=r+1
o=A.lid(l[r],l[p%q],v,u)
if(o==null)break A
q=o.a
if(t!==q.a||s!==q.b){w.$0()
m.a.push(q)}q=m.a
n=o.b
q.push(n)
t=n.a
s=n.b}r=p}w.$0()},
bXn(){return 1}}
A.hIm.prototype={
ccB(d,e,f,g,h,i){var w,v=this,u=v.cAF()
v.w!==$&&B.cB()
v.w=u
u=v.c
w=v.cB9(u)
v.z!==$&&B.cB()
v.z=w
v.y=u.length-1
v.x=0
v.dC_()
u=v.bXn()
v.r!==$&&B.cB()
v.r=u},
dC_(){var w,v=this,u=v.c,t=u.length
if(t===0)return
w=v.y
w===$&&B.c()
t=C.h.av(w+1,t)
v.y=t
v.x=u[t]},
cAF(){var w,v,u,t,s,r,q=this.a
if(q.length<2)return 0
for(w=0,v=1;v<q.length;++v){u=q[v-1]
t=q[v]
s=u.a-t.a
r=u.b-t.b
w+=Math.sqrt(s*s+r*r)}return w},
cB9(d){var w,v,u
for(w=d.length,v=0,u=0;u<w;++u)v+=d[u]
return v}}
A.ebN.prototype={
q(d){return"VisibleSegment("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.bHO.prototype={
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bHO
else w=!0
return w},
ga4(d){return B.bC(null,null,null,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dtz.prototype={
a8(){return"PatternFit."+this.b}}
A.awc.prototype={
D(d){var w,v,u,t=A.a1S(d,D.yh),s=t==null?null:t.a
if(s==null)s=B.W(B.ab(y.a))
t=s.gab(0)
w=s.gab(0)
v=s.gab(0)
u=s.gab(0)
return B.kAM(C.aa,B.aYX(C.aa,s.f*0.017453292519943295,this.c),u.b,w.a,v.b,t.a)}}
A.JX.prototype={
N(){return new A.bcO()}}
A.bcO.prototype={
ap(){this.az()
this.a.c.b0(0,this.gbqc())},
F(){this.a.c.aC(0,this.gbqc())
this.ai()},
cSl(){if(this.c!=null)this.k(new A.iBe())},
D(d){var w,v=this.a,u=v.r,t=v.e
v=v.f
w=this.gd9Z()
return B.n9(null,w,t,null,u.a*t-v.a,null,u.b*t-v.b,t)},
gd9Z(){var w=this,v=null,u=w.a.c,t=u.b
if(t==null){u=u.ax
u=u==null?v:u.gjI(u)
return B.kj0(C.aa,v,v,v,v,C.oI,C.aud,v,u,!1,!1,!1,w.a.c.gdN(0)===1?v:new B.tU(w.a.c.gdN(0),x.R),C.q8,1,v)}else return B.o7(t,new A.iBf(w),v)}}
A.e0s.prototype={
baR(d,e,f){var w
if(d===this.a)w=e!==this.b
else w=!0
return w}}
A.ef8.prototype={
b_z(d){return this.d.b9(0,d,new A.ef9(this,d))}}
A.e0t.prototype={}
A.akI.prototype={
bNd(d,e){var w,v=this,u=v.c,t=e.a
u=u!=null?v.Zq(t,u):t
t=v.d
w=e.b
t=t!=null?v.Zq(w,t):w
return new A.uo(e.c,u,t)},
dLu(d){var w,v=this,u=v.c!=null
if(u&&v.d!=null){if(v.b)return d.gLm()
u=d.gLm()
return new B.N(u,v.gdeJ(),u.$ti.j("N<F.E>"))}else if(u){u=v.a.b
w=d.dy4(u.a.b,u.b.b)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdeL())}else if(v.d!=null){u=v.a.b
w=d.dy3(u.a.a,u.b.a)
if(v.b)return w.gLm()
return w.gLm().aM(0,v.gdeN())}else throw B.K(B.hd("Wrapped bounds must wrap on at least one axis"))},
deK(d){var w,v=this,u=v.c
u.toString
u=v.Zq(d.a,u)
w=v.d
w.toString
return v.a.u(0,new A.uo(d.c,u,v.Zq(d.b,w)))},
deM(d){var w,v=this.c
v.toString
w=this.Zq(d.a,v)
v=this.a.b
return w>=v.a.a&&w<=v.b.a},
deO(d){var w,v=this.d
v.toString
w=this.Zq(d.b,v)
v=this.a.b
return w>=v.a.b&&w<=v.b.b},
Zq(d,e){var w=e.a,v=e.b+1-w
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
A.bIS.prototype={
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
return new A.uo(w,t,s)}}
A.e0u.prototype={
bN8(d,e){var w
A:{w=d.$1(this)
break A}return w},
a2T(d,e){return this.bN8(d,e,x.z)},
dLV(d){return this.bN8(d,null,x.z)}}
A.Qg.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.Qg},
ga4(d){return B.bC(C.ff,0,0,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.wb.prototype={
gdN(d){var w=this.w.a2T(new A.e0K(this),new A.e0L(this))
w.toString
return w},
sdIl(d){var w=this,v=w.w
w.w=d
v.a2T(new A.e0P(w,d),new A.e0Q(w,d))
if(!w.a)w.bo()},
Md(d){var w,v,u,t,s,r,q,p=this
if((p.y.a.a&30)!==0)return
p.as=new B.B(Date.now(),0,!1)
try{w=p.ay
t=p.ay=p.z.ba(C.aIY)
s=t.a
t=s==null?t:s
s=w
if(s==null)s=null
else{r=s.a
s=r==null?s:r}if(t!==s){t=w
if(t!=null){s=p.ch
s===$&&B.c()
J.l0I(t,s)}t=new B.xN(p.gcR6(),null,p.gcR5(),!0)
p.ch=t
p.ay.b0(0,t)}}catch(q){v=B.am(q)
u=B.ci(q)
p.bq2(v,u)}},
cR7(d,e){var w=this
w.Q=!1
w.ax=d
if(!w.a){w.bii(0)
w.f.$1(w.e)}},
bq2(d,e){var w=this
w.Q=!0
if(!w.a){w.bii(0)
w.r.$3(w,d,e)
w.f.$1(w.e)}},
bii(d){var w=this,v=w.at
w.at=new B.B(Date.now(),0,!1)
if(w.Q){w.c=!0
if(!w.a)w.bo()
return}w.w.a2T(new A.e0F(w,v!=null),new A.e0G(w))},
b1H(d){var w,v,u,t,s=this
s.a=!0
if(d)try{s.z.aDD().hh(new A.e0J())}catch(v){w=B.am(v)
B.a6M().$1(J.cc(w))}s.y.lK(0)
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
F(){return this.b1H(!1)},
ga4(d){return this.e.ga4(0)},
G(d,e){if(e==null)return!1
return e instanceof A.wb&&this.e.G(0,e.e)},
q(d){return"TileImage("+this.e.q(0)+", readyToDisplay: "+this.c+")"}}
A.e0v.prototype={
gdgJ(){return A.l8H(this.b.ghk(0),new A.e0z())},
bYN(d){var w,v,u,t,s,r=this.aR6(d,d).gdH4(),q=B.a([],x.eP)
for(w=B.Y(r),v=new B.pN(r,r.z6(),w.j("pN<1>")),u=this.b,w=w.c;v.l();){t=v.d
if(t==null)t=w.a(t)
s=u.h(0,this.c.kD(0,t))
if(s!=null)q.push(new A.ajj(s,t))}return q},
aR6(d,e){return new A.e0C(this.b,this.a,e,d,this.c)},
dgK(d,e){var w=this.b.ghk(0)
return B.h7(w,new A.e0A(),B.Y(w).j("F.E"),x.m).eo(0,new A.e0B(e,d))},
bD2(d,e,f){var w,v,u,t,s,r,q=B.a([],x.l)
for(w=e.dLu(d),w=w.gJ(w),v=this.a,u=this.b;w.l();){t=w.gt(w)
s=this.c.kD(0,t)
r=u.h(0,s)
if(r==null){r=f.$1(s)
u.i(0,s,r)}v.L(0,t)
if(r.as==null)q.push(r)}return q},
dL8(d){var w,v,u
for(w=this.b.ghk(0),v=B.Y(w),w=new B.Cc(J.X(w.a),w.b,v.j("Cc<1,2>")),v=v.y[1];w.l();){u=w.a;(u==null?v.a(u):u).sdIl(d)}},
aYw(d,e,f){var w,v,u,t,s=this,r=s.a
r.V(0,e)
w=s.c.kD(0,e)
for(v=B.Y(r),r=new B.pN(r,r.z6(),v.j("pN<1>")),v=v.c;r.l();){u=r.d
if(u==null)u=v.a(u)
if(s.c.kD(0,u).G(0,w))return}t=s.b.V(0,w)
if(t!=null)t.b1H(f.$1(t))},
bsS(d,e){this.aYw(0,d,new A.e0y(e))},
p7(d){var w,v,u=B.dY(this.a,!0,x.m)
for(w=u.length,v=0;v<w;++v)this.bsS(u[v],d)},
dGl(d,e){var w,v,u,t,s,r=B.dY(this.b.ghk(0),!0,x.K)
for(w=r.length,v=d.ch,u=0;u<w;++u){t=r[u]
v===$&&B.c()
s=t.e
s=v.b8A(e.b_z(s.c).bNd(0,s),d,t.y.a)
t.z=s
t.Md(0)}},
bEY(d,e,f){var w=this.aR6(f.rB(0,e),f)
this.cvn(w,d)
this.brM(w,d)},
cvn(d,e){var w,v,u
switch(e.a){case 2:for(w=d.bjl(d.d),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYw(0,w[u],new A.e0w())
break
case 3:for(w=d.bjl(d.c),v=w.length,u=0;u<w.length;w.length===v||(0,B.t)(w),++u)this.aYw(0,w[u],new A.e0x())
break
case 1:case 0:return}},
brM(d,e){var w,v
for(w=d.gc3B(),v=J.X(w.a),w=new B.aS(v,w.b,w.$ti.j("aS<1>"));w.l();)this.bsS(v.gt(v),e)}}
A.e0C.prototype={
bjl(d){var w,v,u,t,s,r,q,p,o=B.a([],x.gM)
for(w=this.b,v=B.Y(w),w=new B.pN(w,w.z6(),v.j("pN<1>")),u=this.a,t=this.e,s=t.a,v=v.c;w.l();){r=w.d
if(r==null)r=v.a(r)
if(d.aC7(0,r,s))continue
q=u.h(0,t.kD(0,r))
p=q==null?null:q.Q
if(p===!0)o.push(r)}return o},
gc3B(){var w,v,u,t,s,r,q=this,p=x.m,o=B.l0(p),n=B.l0(p)
for(p=q.b,w=B.Y(p),p=new B.pN(p,p.z6(),w.j("pN<1>")),v=q.d,u=q.e.a,w=w.c;p.l();){t=p.d
if(t==null)t=w.a(t)
if(!v.aC7(0,t,u)){o.L(0,t)
continue}s=t.a
r=t.b
t=t.c
if(!q.aWZ(n,s,r,t,t-5))q.aX_(n,s,r,t,t+2)}return new B.N(o,new A.e0D(n),B.Y(o).j("N<cq.E>"))},
gdH4(){var w,v,u,t,s,r,q,p,o,n,m=this,l=B.l0(x.m)
for(w=m.b,v=B.Y(w),w=new B.pN(w,w.z6(),v.j("pN<1>")),u=m.a,t=m.e,s=m.c,r=t.a,v=v.c;w.l();){q=w.d
if(q==null)q=v.a(q)
if(!s.aC7(0,q,r))continue
l.L(0,q)
p=u.h(0,t.kD(0,q))
if(p==null||!p.c){o=q.a
n=q.b
q=q.c
if(!m.aWZ(l,o,n,q,q-5))m.aX_(l,o,n,q,q+2)}}return l},
aWZ(d,e,f,g,h){var w=C.e.f8(e/2),v=C.e.f8(f/2),u=g-1,t=new A.uo(u,w,v),s=this.a.h(0,this.e.kD(0,t))
if(s!=null)if(s.c){d.L(0,t)
return!0}else if(s.at!=null)d.L(0,t)
if(u>h)return this.aWZ(d,w,v,u,h)
return!1},
aX_(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m
for(w=g+1,v=w<h,u=2*e,t=2*f,s=this.a,r=this.e,q=0;q<4;++q){p=D.hLM[q]
o=u+p.a
p=t+p.b
n=new A.uo(w,o,p)
m=s.h(0,r.kD(0,n))
if(m!=null)if(m.c||m.at!=null){d.L(0,n)
continue}if(v)this.aX_(d,o,p,w,h)}}}
A.aYK.prototype={
G(d,e){if(e==null)return!1
return e instanceof A.aYK&&e.a===this.a&&e.b.G(0,this.b)},
ga4(d){return B.bC(B.YS(this.a),this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.bFd.prototype={
a8(){return"RetinaMode."+this.b}}
A.cRN.prototype={
a8(){return"EvictErrorTileStrategy."+this.b}}
A.aYL.prototype={
N(){var w=null,v=x.m
return new A.bcN(new A.e0v(B.l0(v),B.me(w,w,w,v,x.K),D.ly0),w,w)}}
A.bcN.prototype={
deh(){return},
gGE(){var w=this.a
w.r===$&&B.c()
w=w.w
w===$&&B.c()
return w},
ap(){var w=this
w.az()
w.a.toString
w.Q=null
w.r=new A.bIU(w.gGE())
w.deh()},
e2(){var w,v,u,t,s,r,q=this,p=null
q.hg()
w=q.c
w.toString
w=A.a1S(w,D.yh)
v=w==null?p:w.a
if(v==null)v=B.W(B.ab(y.a))
w=q.c
w.toString
w=A.a1S(w,D.lJ5)
u=w==null?p:w.b
if(u==null)u=B.W(B.ab("`MapController.of()` should not be called outside a `FlutterMap` and its children"))
w=q.e
t=q.a.at
t===$&&B.c()
t=C.h.a0(t)
s=w.c
if(!s.a||s.b!==t)w.c=new A.bIS(!0,t)
if(q.x!==B.kA(u)){w=q.y
if(w!=null)w.b4(0)
q.x=B.kA(u)
w=u.w
t=B.Y(w).j("kv<1>")
q.y=q.a.id.Eb(new B.mI(new A.iBd(),new B.kv(w,t),t.j("mI<dW.T,Hj>"))).l3(q.gcSo())}if(q.d){w=q.f
w===$&&B.c()
t=q.gGE()
q.a.toString
r=w.baR(v.a,t,p)}else r=!0
if(r){w=q.gGE()
q.a.toString
q.f=A.kDO(v.a,p,w)}if(q.d){w=q.w
w===$&&B.c()
t=q.gGE()
w=w.a!==v.a||w.b!==t}else w=!0
if(w){q.w=new A.bIV(v.a,q.gGE(),B.I(x.S,x.i))
r=!0}if(r)q.boF(v)
q.d=!0},
c6(d){var w,v,u,t,s,r,q=this
q.cn(d)
q.r=new A.bIU(q.gGE())
w=q.f
w===$&&B.c()
v=q.gGE()
q.a.toString
u=w.baR(w.a,v,null)
if(u){w=q.f
v=q.gGE()
q.a.toString
q.f=A.kDO(w.a,null,v)}w=q.w
w===$&&B.c()
v=q.gGE()
if(w.b!==v){w=q.w
v=q.a.w
v===$&&B.c()
q.w=new A.bIV(w.a,v,B.I(x.S,x.i))}w=d.dx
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
u=C.dp.mw(u,!q.e.dgK(t,w))}if(!u){w=q.a
r=w.c
if(d.c!==r||!C.ajD.kv(C.m,C.m)){w=q.a
w.toString
q.e.dGl(w,q.f)}}if(u){q.a.toString
q.e.p7(D.Cr)
w=q.c
w.toString
w=A.a1S(w,D.yh)
w=w==null?null:w.a
w.toString
q.boF(w)}else{q.a.toString
if(!D.He.G(0,D.He))q.e.dL8(D.He)}q.a.toString},
F(){var w=this,v=w.y
if(v!=null)v.b4(0)
w.a.toString
w.e.p7(D.Cr)
v=w.z
if(v!=null)v.b4(0)
v=w.a.ch
v===$&&B.c()
v.F()
w.caZ()},
D(d){var w,v,u,t,s,r,q=this,p=null,o=A.a1S(d,D.yh),n=o==null?p:o.a
if(n==null)n=B.W(B.ab(y.a))
o=n.e
if(q.aV1(C.e.a0(o)))return C.a4
w=q.aoo(o)
v=q.f
v===$&&B.c()
u=v.b_z(w)
v=q.r
v===$&&B.c()
t=v.bAR(n,w)
v=q.e
v.bD2(t,u,new A.iBa(q,u))
s=q.w
s===$&&B.c()
if(s.c!==o)s.d.am(0)
s.c=o
o=v.bYN(t)
v=B.T(o).j("a1<1,JX>")
r=B.E(new B.a1(o,new A.iBb(q,n),v),v.j("ak.E"))
C.b.a3(r,new A.iBc(w))
return new A.awc(new B.jf(C.e0,p,C.ew,C.v,r,p),p)},
bhp(d,e,f){var w,v,u,t=this,s=new B.ca($.cr,x.V),r=t.a.ch
r===$&&B.c()
w=f.bNd(0,d)
v=t.a
v.toString
u=r.b8A(w,v,s)
t.a.toString
return A.lge(new B.dn(s,x.h),d,null,u,new A.iB4(t,e),t.gcSm(),D.He,t)},
cSp(d){var w,v,u=this,t=u.aoo(d.ga30(0)),s=u.r
s===$&&B.c()
w=d.a.b
v=s.b_U(w,w.d,t,d.ga30(0))
s=u.aV1(t)
if(!s)u.boI(v,!0)
u.a.toString
u.e.bEY(D.Cr,3,v)},
boF(d){var w,v=this,u=v.aoo(d.e),t=v.r
t===$&&B.c()
w=t.bAR(d,u)
if(!v.aV1(u))v.boI(w,!0)
v.a.toString
v.e.bEY(D.Cr,Math.max(1,2),w)},
boI(d,e){var w,v,u,t,s,r=this
r.a.toString
w=d.rB(0,1)
v=r.f
v===$&&B.c()
u=v.b_z(d.a)
t=r.e.bD2(w,u,new A.iB5(r,u,!0))
v=w.b
C.b.a3(t,new A.iB6(A.kiH(v.a.aO(0,v.b)).jg(0,2)))
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.t)(t),++s)t[s].Md(0)},
aoo(d){var w=C.e.a0(d),v=this.a,u=v.z
u===$&&B.c()
v=v.Q
v===$&&B.c()
return C.h.ah(w,u,v)},
cSn(d,e,f){B.a6M().$1(J.cc(e))
this.a.toString},
cYo(d){var w=this,v=w.e
if(!v.a.u(0,d)||!v.gdgJ())return
w.a.toString
D.He.a2T(new A.iB7(w),new A.iB8(w))},
brN(){var w,v,u,t=this,s=t.c
s.toString
s=A.a1S(s,D.yh)
w=s==null?null:s.a
if(w==null)w=B.W(B.ab(y.a))
s=t.r
s===$&&B.c()
v=w.e
u=s.b_U(w,w.d,t.aoo(v),v)
v=t.e
t.a.toString
v.brM(v.aR6(u.rB(0,Math.max(1,2)),u),D.Cr)
t.k(new A.iB9())},
aV1(d){var w=this.a,v=w.x
v===$&&B.c()
if(!(d<v)){w=w.y
w===$&&B.c()
w=d>w}else w=!0
return w}}
A.bfQ.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bIT.prototype={
F(){},
dEt(d,e,f){var w,v,u,t=f.at
t===$&&B.c()
w=C.h.a0(t+e.c)
t=x.N
t=B.I(t,t)
v=e.a
t.i(0,"x",C.e.q(v))
u=e.b
t.i(0,"y",C.e.q(u))
t.i(0,"z",C.h.q(w))
v=D.hcm[C.e.av(v+u,3)]
t.i(0,"s",v)
v=f.dx
v===$&&B.c()
t.i(0,"r",v===D.kae?"@2x":"")
f.r===$&&B.c()
v=f.w
v===$&&B.c()
v=C.h.q(v)
t.i(0,"d",v)
t.B(0,C.m)
return B.nh(d,$.kTg(),new A.e0R(t),null)},
bYM(d,e){return null}}
A.cw2.prototype={}
A.bPY.prototype={}
A.cL8.prototype={}
A.hDp.prototype={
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
A.VP.prototype={
I1(d,e){var w=null,v=B.yb(w,w,w,w,!1,x.fA),u=B.Y(v),t=this.cMJ(d,new B.F7(v,u.j("F7<1>")),e)
t.hL(new A.dpp(v),new A.dpq(v),x.H)
return B.aSf(new B.kB(v,u.j("kB<1>")),t,d.a,new A.dpr(this,d),1)},
xn(d,e,f,g){return this.cMK(d,e,f,g)},
cMJ(d,e,f){return this.xn(d,e,f,!1)},
cMK(c9,d0,d1,d2){var w=0,v=B.m(x.E),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$xn=B.i(function(d4,d5){if(d4===1){s.push(d5)
w=t}for(;;)switch(w){case 0:c1={}
c2=new A.dpl(c9)
c3=new A.dpk(d1)
if(d2){a6=r.b
a7=a6==null?"":a6}else a7=r.a
q=a7
c1.a=null
try{c1.a=B.ex(q,0,null)}catch(d3){if(x.Y.b(B.am(d3))){c2.$0()
d0.a.bB(0)
throw d3}else throw d3}p=new A.dpn(c1,r,d0)
o=null
a9=A.l2d()
n=a9
m=new A.dpj(c1,r,d2,n,q)
t=4
l=!1
if(o!=null){a6=B.SW()
a6=!new B.B(Date.now(),0,!0).cF(a6.a)}else a6=!1
w=a6?7:8
break
case 7:t=10
w=13
return B.e(c3.$1(B.SW()),$async$xn)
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
h=o==null?null:B.SW().b
g=null
if(h!=null){g=h
b0=g.bw()
a6=C.b_s[B.e4(b0)-1]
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
J.bn(i,"if-modified-since",b9.charCodeAt(0)==0?b9:b9)}f=o==null?null:B.SW().c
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
return B.e(c3.$1(B.SW()),$async$xn)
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
if(i===0){i=B.kAx(j.b,c1.a)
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
B.Uy(new B.aeV("HTTP request failed, statusCode: "+j.b+", "+c1.a.q(0)),a4)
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
w=i instanceof B.Rt?31:33
break
case 31:c2.$0()
w=34
return B.e(c3.$1($.kqf()),$async$xn)
case 34:u=d5
w=1
break
w=32
break
case 33:w=i instanceof B.U7?35:37
break
case 35:a5=i
c2.$0()
w=C.c.u(a5.a,"closed")||C.c.u(a5.a,"cancel")?38:39
break
case 38:w=40
return B.e(c3.$1($.kqf()),$async$xn)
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
if(this!==e)w=e instanceof A.VP&&this.b==null&&e.b==null&&this.a===e.a
else w=!0
return w},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)}}
A.dps.prototype={
b8A(d,e,f){var w=this,v=w.dEt(e.c,d,e),u=w.bYM(d,e)
return new A.VP(v,u,w.a,w.f,f,!1,!0,null)},
F(){var w=0,v=B.m(x.H),u=this
var $async$F=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:if(u.r)u.f.a.bB(0)
u.c7S()
return B.k(null,v)}})
return B.l($async$F,v)}}
A.e0S.prototype={}
A.bqD.prototype={
gLm(){return D.bQc}}
A.asH.prototype={
rB(d,e){var w,v,u,t
if(e===0)return this
w=this.b
v=w.a
u=x.D
t=w.b
return new A.asH(w.bF2(0,new B.mU(v.a-e,v.b-e,u)).bF2(0,new B.mU(t.a+e,t.b+e,u)),this.a)},
dy3(d,e){var w,v=this.b,u=v.a,t=u.a
if(t>e||v.b.a<d)return new A.bqD(this.a)
w=x.D
v=v.b
return new A.asH(A.d9J(new B.mU(Math.max(t,d),u.b,w),new B.mU(Math.min(v.a,e),v.b,w)),this.a)},
dy4(d,e){var w,v=this.b,u=v.a,t=u.b
if(t>e||v.b.b<d)return new A.bqD(this.a)
w=x.D
v=v.b
return new A.asH(A.d9J(new B.mU(u.a,Math.max(t,d),w),new B.mU(v.a,Math.min(v.b,e),w)),this.a)},
aC7(d,e,f){var w,v,u,t
if(!f){w=this.b
v=e.a
u=w.a
t=!1
if(v>=u.a){w=w.b
if(v<=w.a){v=e.b
w=v>=u.b&&v<=w.b}else w=t}else w=t
return w}w=new A.cLa(C.h.dt(1,this.a))
v=this.b
u=v.a
v=v.b
return w.$3(e.a,u.a,v.a)&&w.$3(e.b,u.b,v.b)},
u(d,e){return this.aC7(0,e,!1)},
gLm(){return new B.iL(this.dlk(),x.bz)},
dlk(){var w=this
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
A.bIU.prototype={
b_U(d,e,f,g){var w,v,u=e==null?d.d:e,t=d.aK6(g==null?d.e:g,f)
u=d.ys(u,f)
w=new B.ad(Math.floor(u.a),Math.floor(u.b))
v=d.gab(0).jg(0,t*2)
return A.kwU(B.v5(w.bb(0,v.Lb(0,C.ab)),w.aO(0,v.Lb(0,C.ab))),this.a,f)},
bAR(d,e){return this.b_U(d,null,e,null)}}
A.ajj.prototype={
G(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof A.ajj&&e.b.G(0,this.b)},
ga4(d){return this.b.ga4(0)}}
A.bIV.prototype={
c_1(d,e){return this.d.b9(0,e,new A.e0T(this,d,e))}}
A.Hj.prototype={
ga30(d){return this.a.b.e},
q(d){return"TileUpdateEvent(mapEvent: "+this.a.q(0)+", load: true, prune: true, loadCenterOverride: null, loadZoomOverride: null)"}}
A.VB.prototype={
cmh(){var w,v,u,t,s,r,q,p,o=this,n=o.gaiP(),m=o.e,l=o.MZ(new B.ad(n.a,n.d),m)
n=o.gaiP()
w=o.MZ(new B.ad(n.c,n.b),m)
v=o.aK5(m)
if(v===0){u=l.b
t=w.b
if(u>=t){s=t
t=u
u=s}r=l.a
q=w.a
if(r>=q){s=q
q=r
r=s}return A.khs(t,q,r,u)}p=o.MZ(o.gaiP().geb(),m)
n=o.gaiP()
return A.l9a(p.b,(n.c-n.a)*360/v,w.a,l.a)},
gab(d){var w=this,v=w.w
return v==null?w.w=A.l9F(w.f,w.r):v},
gaGP(){var w=this,v=w.z
return v==null?w.z=w.ys(w.d,w.e).bb(0,w.gab(0).pt(C.ab)):v},
dLY(d){var w=this
if(d.G(0,w.r))return w
return A.dhQ(w.d,w.a,w.c,w.b,d,w.f,null,w.e)},
dM_(d){var w=this
if(d===w.f)return w
return A.dhQ(w.d,w.a,w.c,w.b,w.r,d,null,w.e)},
dLZ(d){var w=this
if(D.OJ===w.a)return w
return A.dhQ(w.d,D.OJ,null,null,w.r,w.f,w.w,w.e)},
bNb(d,e){var w=this,v=w.ceR(d)
return A.dhQ(v,w.a,w.c,w.b,w.r,w.f,w.w,e)},
ceR(d){var w,v=d.b
if(v>=180)w=v-360
else w=v<=-180?v+360:v
return w===v?d:new A.u6(d.a,w)},
ys(d,e){var w=e==null?this.e:e
return this.a.Sk(d,w)},
aiX(d){return this.ys(d,null)},
MZ(d,e){var w=e==null?this.e:e
return this.a.bJ9(d,w)},
ajK(d){return this.MZ(d,null)},
aK5(d){var w=this,v=d==null,u=w.ys(D.aL7,v?w.e:d)
return 2*Math.abs(w.ys(D.aeD,v?w.e:d).a-u.a)},
b9n(){return this.aK5(null)},
aK6(d,e){return 256*Math.pow(2,d)/(256*Math.pow(2,e))},
gaiP(){var w,v,u=this,t=u.x
if(t==null){t=u.e
w=u.gab(0)
if(t!==t){v=u.aK6(t,t)
w=u.gab(0).jg(0,v*2)}t=u.ys(u.d,t)
t=u.x=B.azb(new B.ad(Math.floor(t.a),Math.floor(t.b)),w.b,w.a)}return t},
bLs(d,e,f){var w=f?-1:1,v=B.lT(),u=d.a,t=d.b
v.jL(u,t,0,1)
v.AB(this.f*0.017453292519943295*w)
v.jL(-u,-t,0,1)
return B.h8(v,e)},
bLr(d,e){return this.bLs(d,e,!0)},
bBk(d){return C.e.ah(d,-1/0,1/0)},
bJ8(d,e){var w=this,v=e==null,u=v?w.e:e,t=w.ys(w.d,u).aO(0,A.awQ(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295)),s=w.aK5(v?w.e:e),r=t.a
if(s!==0){while(r>s)r-=s
while(r<0)r+=s}v=v?w.e:e
return w.MZ(new B.ad(r,t.b),v)},
ail(d){return this.bJ8(d,null)},
bFE(d,e){var w=this,v=A.awQ(d.bb(0,w.r.pt(C.ab)),w.f*0.017453292519943295).bg(0,1-1/w.aK6(e,w.e))
return w.ajK(w.aiX(w.d).aO(0,v))},
ga4(d){var w=this
return B.bC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){var w,v=this
if(e==null)return!1
if(e!==v)w=e instanceof A.VB&&e.a===v.a&&e.d.G(0,v.d)&&e.e===v.e&&e.f===v.f&&e.r.G(0,v.r)
else w=!0
return w}}
A.cwT.prototype={}
A.ean.prototype={}
A.cwU.prototype={}
A.cV4.prototype={
duJ(d){var w,v,u,t,s=this,r={},q=s.b,p=new B.ad(q.a,q.b),o=new B.ad(q.c,q.d),n=s.czn(d,p.aO(0,o))
r.a=n
r.a=Math.min(s.c,n)
q=s.a
w=B.T(q).j("a1<1,ad>")
v=w.j("a1<ak.E,ad>")
q=B.E(new B.a1(new B.a1(q,new A.cV6(r,d),w),new A.cV7(d),v),v.j("ak.E"))
u=A.kj3(q)
t=o.bb(0,p).jg(0,2)
return d.bNb(d.MZ(A.awQ(u.geb().aO(0,t),d.f*0.017453292519943295),r.a),r.a)},
czn(d,e){var w,v,u,t,s,r,q,p,o=x.fW.a(d.r.bb(0,e)),n=Math.max(0,o.a),m=Math.max(0,o.b),l=B.a([],x.g)
for(w=this.a,v=w.length,u=d.e,t=d.a,s=0;s<w.length;w.length===v||(0,B.t)(w),++s){r=w[s]
l.push(t.Sk(r,u))}w=x._
l=B.E(new B.a1(l,new A.cV5(d),w),w.j("ak.E"))
q=A.kj3(l)
n=Math.log(Math.min(n/(q.c-q.a),m/(q.d-q.b))*(256*Math.pow(2,u))/256)
p=Math.max(0,0)
return C.e.ah(n/0.6931471805599453,p,Math.min(1/0,this.c))}}
A.aRr.prototype={
gfZ(d){var w=this.a.b
return w},
gdY(){var w=this.a.a
return w==null?B.W(B.hd("You need to have the FlutterMap widget rendered at least once before using the MapController.")):w},
b4B(d,e,f,g,h,i){var w,v,u,t,s,r,q=this
if(!h.G(0,C.ab)){w=q.gdY().ys(d,e)
v=q.gdY().MZ(q.gdY().bLr(w,w.bb(0,h)),e)}else v=d
u=q.gdY().bNb(v,q.gdY().bBk(e))
q.gfZ(0)
t=u.d.G(0,q.gdY().d)&&u.e===q.gdY().e
if(t)return!1
s=q.gdY()
t=q.a
q.cw(0,new A.a5s(u,t.b,t.c))
r=A.l9G(q.gdY(),f,g,s,i)
if(r!=null)q.pk(r)
q.gfZ(0)
return!0},
Mn(d,e,f,g){return this.b4B(d,e,f,null,C.ab,g)},
dBH(d,e,f,g,h){return this.b4B(d,e,f,null,g,h)},
bLt(d,e,f,g){var w,v,u=this
if(d===u.gdY().f)return!1
u.gfZ(0)
w=u.gdY().dM_(d)
u.gdY()
v=u.a
u.cw(0,new A.a5s(w,v.b,v.c))
u.pk(new A.bwZ(f,g,u.gdY()))
return!0},
b6y(d,e,f){return this.bLt(d,e,null,f)},
dBC(d,e,f,g,h,i){return new B.c45(this.b4B(d,e,!0,null,h,i),this.bLt(f,!0,null,i))},
c1F(d){var w,v=this
if(!d.G(0,D.bwN)&&!d.G(0,v.gdY().r)){w=v.a
v.cw(0,new A.a5s(v.gdY().dLY(d),w.b,w.c))
return!0}return!1},
sfZ(d,e){var w,v,u,t,s,r=this,q=r.a,p=q.a,o=p==null?null:p.dLZ(e)
if(o==null)o=A.kzZ(e)
p=e.dx
q=q.b.dx.G(0,p)
if(!q){q=r.x
q===$&&B.c()
w=p.a
v=(w&1)===0
u=!v
if(u!==((r.a.b.dx.a&1)!==0))q.f=q.bh8(u)
if((w&2)===0)q.JA(D.a09)
if((w&16)!==0)q.Jz(D.a09)
t=q.bl3(p)
if(q.z&&(w&128)===0&&(t&4)===0){q.z=!1
if(q.w===4)q.w=0
p=q.a.d
p.pk(new A.aRx(D.a09,p.gdY()))}s=q.Q&&(w&8)===0&&(t&2)===0
if(s){q.Q=!1
if(q.w===2)q.w=0}if(q.as&&(w&4)===0&&(t&1)===0){q.as=!1
if(q.w===1)q.w=0
s=!0}if(q.at&&v){q.at=!1
s=!0}if(s){p=q.a.d
p.pk(new A.aRw(D.a09,p.gdY()))}p=$.iJ.kW$
p===$&&B.c()
w=q.gb1h()
p.ajh(w)
p=$.iJ.kW$
p===$&&B.c()
p.aAT(w)
if(!D.r8.G(0,D.r8)){q.bik()
q.bns()}}r.cw(0,new A.a5s(o,e,r.a.c))},
pk(d){var w,v=d.a
if(v===D.ajE&&d instanceof A.aRv){w=this.x
w===$&&B.c()
if(w.y){w.Jz(v)
w.JA(v)}}this.gfZ(0)
this.w.L(0,d)},
cBB(){},
F(){this.w.bB(0)
var w=this.a.c
if(w!=null)w.F()
this.kb()}}
A.a5s.prototype={}
A.aef.prototype={
i1(d){return this.w!==d.w},
a2E(d,e){var w,v,u,t,s,r,q
for(w=e.gJ(e),v=this.w,u=v.c,t=d.w,s=t.c,r=v.b!==t.b,v=v.a,t=t.a;w.l();){q=w.gt(w)
if(q instanceof A.alT)switch(q.a){case 0:if(!v.G(0,t))return!0
break
case 1:if(r)return!0
break
case 2:if(!u.G(0,s))return!0
break}}return!1}}
A.cVp.prototype={}
A.alT.prototype={
a8(){return"_FlutterMapAspect."+this.b}}
A.cGB.prototype={
a8(){return"CursorRotationBehaviour."+this.b}}
A.cGz.prototype={}
A.bvt.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.bvt)if(this.a===e.a)w=D.r8.G(0,D.r8)
return w},
ga4(d){return B.bC(this.a,!1,!1,20,4,0.5,3,40,3,0.005,A.lCq(),C.bK,C.d5,5,D.r8,C.d,C.d,C.d,C.d,C.d)}}
A.bw3.prototype={
ga4(d){return B.bC(!0,!1,!1,!1,null,5,0.03,3,3,3,C.a8y,C.yV,C.nJ,C.ff,0.6,null,!0,C.d,C.d,C.d)},
G(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.bw3
else w=!0
return w}}
A.aw1.prototype={
G(d,e){var w
if(e==null)return!1
w=!1
if(e instanceof A.aw1)if(D.T4.G(0,D.T4))if(this.e==e.e)if(C.ka.G(0,C.ka))w=this.dx.G(0,e.dx)
return w},
ga4(d){return B.cW([D.OJ,D.T4,13,0,this.e,null,null,C.ka,null,null,null,null,null,null,null,null,null,D.bRU,null,!1,this.dx,C.ka])}}
A.aOO.prototype={
N(){return new A.bVQ(null,null,null)}}
A.bVQ.prototype={
ap(){this.ca2()
this.d4F()
$.bv.T$.push(new A.fCD(this))},
c6(d){var w=this,v=w.a
if(!d.d.G(0,v.d)){v=w.e
v===$&&B.c()
v.sfZ(0,w.a.d)}w.cn(d)},
F(){this.a.toString
var w=this.e
w===$&&B.c()
w.F()
this.ca3()},
D(d){var w,v=this,u=null
v.NS(d)
v.a.toString
w=B.a([B.Wd(0,B.PJ(u,C.ka,!0))],x.p)
C.b.B(w,v.a.c)
return new B.Co(B.lR(new A.fCC(v,B.If(new B.jf(C.e0,u,C.ew,C.v,w,u),C.v,u))),u)},
dcv(d){var w,v,u=this.e
u===$&&B.c()
w=u.gdY()
if(u.c1F(new B.b2(d.b,d.d))){v=this.e.gdY()
$.bv.T$.push(new A.fCA(this,w,v,d))}},
gFo(){this.a.toString
return!1},
d4F(){var w=null,v=this.a.d,u=A.kzZ(v),t=B.fh(w,w,w,1,w,this)
v=new A.aRr(new B.mW(w,w,x.f2),new A.a5s(u,v,t),$.a2())
t.fO()
t.hP$.L(0,v.gcBA())
this.e=v}}
A.beY.prototype={
ap(){this.az()
this.a.toString},
ne(){var w=this.oq$
if(w!=null){w.bo()
w.kb()
this.oq$=null}this.x9()}}
A.beZ.prototype={
dW(){this.fe()
this.f9()
this.lH()},
F(){var w=this,v=w.dD$
if(v!=null)v.aC(0,w.glt())
w.dD$=null
w.ai()}}
A.bvr.prototype={
bF2(d,e){var w=e.a,v=this.a,u=e.b,t=x.D,s=this.b
return new A.bvr(new B.mU(Math.min(w,v.a),Math.min(u,v.b),t),new B.mU(Math.max(w,s.a),Math.max(u,s.b),t))},
q(d){return"Bounds("+this.a.q(0)+", "+this.b.q(0)+")"}}
A.dqL.prototype={
b8U(d,e){var w,v,u,t,s,r,q,p,o,n={},m=this.a,l=256*Math.pow(2,m.e)
n.a=null
n.a=d
w=this.b
v=-w.a
u=-w.b
t=n.a.length
s=new A.dqM(n,this,null,m.a,l,v).$0()
r=B.bP(t,C.ab,!0,x.n)
for(m=n.a,q=0;q<t;++q){p=m[q]
o=D.tQ.MX(0,p.a+s,p.b,l)
r[q]=new B.ad(o.a+v+e,o.b+u)}return new B.p(r,s)}}
A.coI.prototype={
bC(){var w=this.c62(),v=this.r.bC()
w.B(0,B.R(["forceLocationManager",!1,"timeInterval",null,"maxUpdateAge",null,"foregroundNotificationConfig",v,"useMSLAltitude",!1],x.N,x.z))
return w}}
A.coH.prototype={
bC(){return B.R(["name","ic_launcher","defType","mipmap"],x.N,x.z)},
gaE(){return"ic_launcher"}}
A.cWg.prototype={
bC(){var w=D.bPJ.bC()
return B.R(["enableWakeLock",!0,"enableWifiLock",!1,"notificationTitle","A gravar treino","notificationIcon",w,"notificationText","O percurso fica guardado s\xf3 neste telem\xf3vel at\xe9 guardar o treino.","notificationChannelName","Background Location","setOngoing",!1,"color",null],x.N,x.z)}}
A.bwF.prototype={
bC(){return B.R(["accuracy",this.a.a,"distanceFilter",this.b],x.N,x.z)}}
A.bFe.prototype={
ld(d,e){return this.c06(0,e)},
c06(b2,b3){var w=0,v=B.m(x.da),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$ld=B.i(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:a9={}
b0=new A.aXW(b3.a0C(),B.a([],x.b5),B.aH(x.er),new A.btf(new B.dn(new B.ca($.cr,x.gk),x.gf),[],x.d),x.fM)
a9.a=!1
m=x.a.b(b3)
l=null
if(m){l=b3.gQk()
k=l
k=k!=null}else k=!1
if(k){j=m?l:b3.gQk()
if(j==null)j=x.x.a(j)
j.no(new A.dMW(a9))}q=0
k=x.V,i=x.H,h=b3.r,g=b3.a,f=b3.b,e=r.a,d=x.x,a0=x.ek,a1=x.W
case 3:p=null
t=6
if(a9.a){a2=B.ldV(f)
throw B.K(a2)}a2=J.l0P(b0)
l=null
if(m){l=b3.gQk()
a3=l
a3=a3!=null}else a3=!1
if(a3){j=m?l:b3.gQk()
a4=A.l0T(g,f,j==null?d.a(j):j)}else a4=A.lfr(g,f)
a3=b3.gaCa()
a4.anZ()
a4.c=a3
a4.anZ()
a4.e=!0
a4.r.B(0,h)
a3=b3.f
a4.anZ()
a4.f=a3
a4.anZ()
a4.d=!0
a3=a4.x
a5=B.Y(a3).j("F7<1>")
a6=new B.F7(a3,a5)
a7=new B.F7(a3,a5)
a2.a.adX(a6.gqj(a6),new B.F7(a3,a5).gBW(),a7.geQ(a7),!0)
w=9
return B.e(e.ld(0,a4),$async$ld)
case 9:p=b5
t=2
w=8
break
case 6:t=5
b1=s.pop()
a2=B.am(b1)
w=a2 instanceof B.Rt?10:12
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
A.a6l(a2,a3)
if(a1.b(A.a6l(a2,a3)))a2=A.a6l(a2,a3)
else{A.a6l(a2,a3)
A.a6l(a2,a3)
A.a6l(a2,a3)
a5=new B.ca($.cr,a0)
A.a6l(a2,a3)
a5.a=8
a5.c=A.a6l(a2,a3)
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
A.a6k(a2)
if(a1.b(A.a6k(a2)))a2=A.a6k(a2)
else{A.a6k(a2)
A.a6k(a2)
A.a6k(a2)
a3=new B.ca($.cr,a0)
A.a6k(a2)
a3.a=8
a3.c=A.a6k(a2)
a2=a3}w=22
return B.e(a2,$async$ld)
case 22:a2=!b5
w=20
break
case 21:a2=!0
case 20:if(a2){u=p
w=1
break}p.w.a.h2(new A.dMX(),null,null,null).b4(0).hh(new A.dMY())
case 18:w=23
return B.e(B.Ad(A.kHH(q),null,i),$async$ld)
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
A.bHF.prototype={
a0C(){this.aL8()
var w=this.x
return new B.Pv(new B.kB(w,B.Y(w).j("kB<1>")))}}
A.bjz.prototype={
gQk(){return this.CW}}
A.bNw.prototype={}
A.u6.prototype={
bC(){return B.R(["coordinates",B.a([this.b,this.a],x.u)],x.N,x.z)},
q(d){var w="0.0#####"
return"LatLng(latitude:"+B.z7(w,null).m(this.a)+", longitude:"+B.z7(w,null).m(this.b)+")"},
ga4(d){return B.bC(this.a,this.b,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d,C.d)},
G(d,e){if(e==null)return!1
return e instanceof A.u6&&this.a===e.a&&this.b===e.b}}
var z=a.updateTypes(["~()","O<~>()","Q(uo)","bG(khk)","bG(Qg)","~(aB0)","C(ajp)","Q(wb)","~(zS)","wb(uo)","~(X2)","akH(C)","~(H0)","~(xX)","~(ahY)","~(ahZ)","~(a3f)","~(at,el)","~(JR)","xS(kN,r_)","~([@])","~(@)","~(Er)","Q(r_)","akI()","~(GZ)","~(wU,Q)","~(at,el?)","~({evictImageFromCache:Q})","~(at?)","qL(Qg)","C(khk)","C(Qg)","~(Wa)","~(N3)","dq(r)","~(Hj)","~(wb,at,el?)","Hj(r0)","~(H_)","JX(ajj)","r(JX,JX)","~(uo)","r(wb,wb)","~(Hj,my<Hj>)","ad(u6)","aeg(A,bY)","aef(A,aw1,VB)","amx<0^>(eU<0^>,eU<0^>)<de>","aEW(eU<ad>,eU<ad>)","C(C,VB)","Q(ZZ)","Q(at,el)","uo(wb)"])
A.jry.prototype={
$1(d){return d*3.141592653589793/180},
$S:7}
A.jUJ.prototype={
$1(d){return d.a},
$S:z+6}
A.jUK.prototype={
$1(d){return d.a},
$S:z+6}
A.jUL.prototype={
$1(d){return d.b},
$S:z+6}
A.jUM.prototype={
$1(d){return d.b},
$S:z+6}
A.iUr.prototype={
$1(d){return J.H(J.o(d,"id"),this.a)},
$S:2}
A.iUs.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iUu.prototype={
$0(){return this.a.cy=!0},
$S:0}
A.iUv.prototype={
$0(){return this.a.cy=!1},
$S:0}
A.iUq.prototype={
$1(d){var w=null
return B.bc(B.a([B.an(!1,C.a1,w,w,!0,w,w,new A.iUo(d),w,w),B.aY(C.fN,w,new A.iUp(d),w)],x.p),w,w,w,D.lra)},
$S:6}
A.iUo.prototype={
$0(){B.a4(this.a,!1).U(!1)
return null},
$S:0}
A.iUp.prototype={
$0(){B.a4(this.a,!1).U(!0)
return null},
$S:0}
A.iUt.prototype={
$0(){var w=this.b,v=this.c
return this.a.y=B.L(B.u(w),B.z(w),B.S(w),v.a,v.b,0,0)},
$S:0}
A.iUB.prototype={
$1(d){var w=this.a
return w.k(new A.iUA(w,d))},
$S:5}
A.iUA.prototype={
$0(){var w=this.b
if(w==null)w="outro"
return this.a.w=w},
$S:0}
A.iUC.prototype={
$1(d){return this.a.k(new A.iUz())},
$S:3}
A.iUz.prototype={
$0(){},
$S:0}
A.iUD.prototype={
$1(d){var w=this.a
return w.k(new A.iUy(w,d))},
$S:5561}
A.iUy.prototype={
$0(){var w=this.b
return this.a.x=w.gK(w)},
$S:0}
A.iUE.prototype={
$0(){var w=this.a
return w.k(new A.iUx(w,this.b))},
$S:0}
A.iUx.prototype={
$0(){return C.b.cc(this.a.ay,this.b)},
$S:0}
A.iUF.prototype={
$0(){var w=this.a
return w.k(new A.iUw(w))},
$S:0}
A.iUw.prototype={
$0(){var w,v=$.a2(),u=new B.Z(C.N,v),t=new B.Z(C.N,v)
v=new B.Z(C.N,v)
w=this.a.ay
if(w.length!==0){u.san(0,C.b.gae(w).a.a.a)
t.san(0,C.b.gae(w).b.a.a)
v.san(0,C.b.gae(w).c.a.a)}w.push(new A.baZ(u,t,v))},
$S:0}
A.i1D.prototype={
$0(){var w=this.a
return w.k(new A.i1C(w))},
$S:0}
A.i1C.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
A.i1G.prototype={
$1(d){var w=this.b
return new B.ad(this.a+d.a*w,this.c+(1-d.b)*w)},
$S:5562}
A.iUH.prototype={
$0(){return this.a.CW="Ligue a localiza\xe7\xe3o do telem\xf3vel."},
$S:0}
A.iUI.prototype={
$0(){return this.a.CW="Sem permiss\xe3o de localiza\xe7\xe3o n\xe3o d\xe1 para gravar o percurso."},
$S:0}
A.iUO.prototype={
$0(){return this.a.CW=null},
$S:0}
A.iUP.prototype={
$1(d){var w=this.a
return w.k(new A.iUN(w,d))},
$S:621}
A.iUN.prototype={
$0(){return this.a.CW="Erro de GPS: "+B.d(this.b)},
$S:0}
A.iUQ.prototype={
$1(d){var w,v,u=new B.B(Date.now(),0,!1),t=this.a
if(!t.y&&t.as!=null){w=t.Q
v=t.as
v.toString
t.Q=new B.dq(w.a+u.by(v).a)}t.as=u
if(t.c!=null)t.k(new A.iUM())},
$S:137}
A.iUM.prototype={
$0(){},
$S:0}
A.iUR.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
A.iUJ.prototype={
$0(){return this.a.x=!1},
$S:0}
A.iUK.prototype={
$0(){return this.a.cx=!0},
$S:0}
A.iUL.prototype={
$0(){return this.a.cx=!1},
$S:0}
A.iUG.prototype={
$1(d){return C.c.P(C.h.q(d),2,"0")},
$S:18}
A.iUU.prototype={
$1(d){var w=this.a
return w.k(new A.iUT(w,d))},
$S:5}
A.iUT.prototype={
$0(){var w=this.b
if(w==null)w="caminhada"
return this.a.w=w},
$S:0}
A.iUV.prototype={
$0(){var w=this.a
return w.k(new A.iUS(w))},
$S:0}
A.iUS.prototype={
$0(){var w=this.a
w.y=!w.y
w.as=new B.B(Date.now(),0,!1)},
$S:0}
A.cX7.prototype={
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
A.cX8.prototype={
$2(d,e){var w=this.a.c
if((w.a.a&30)!==0)return null
w.pu(d,e)},
$S:69}
A.dY3.prototype={
$0(){return this.a.d7S(this.b)},
$S:0}
A.dY2.prototype={
$1(d){return d.ga12()},
$S(){return this.a.$ti.j("Q(CC<1>)")}}
A.dDD.prototype={
$1(d){var w,v,u=this,t=u.a.a1O(u.d[d]),s=t.a
if(d>0){w=u.c
v=u.f
if(s-w.c2()>v/2)s-=v
else if(s-w.c2()<-v/2)s+=v}u.c.b=s
return new B.ad(s,t.b)},
$S:901}
A.dii.prototype={
$0(){},
$S:0}
A.dhT.prototype={
$0(){return B.X3(this.a,-1,null)},
$S:557}
A.dhU.prototype={
$1(d){var w=this.a,v=w.d,u=v.gaiy()
d.T=u
d.aL=w.gcF_()
d.aP=v.gEW()
d.bj=v.gb57()
d.bn=u},
$S:558}
A.dhV.prototype={
$0(){return B.ae4(this.a,null,null)},
$S:585}
A.dhW.prototype={
$1(d){d.p2=this.a.d.gCx()},
$S:586}
A.dhX.prototype={
$0(){return B.ebq(this.a,null)},
$S:567}
A.dhY.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhS()},
$S:568}
A.dhS.prototype={
$1(d){},
$S:74}
A.dhZ.prototype={
$0(){return B.aPJ(this.a,null)},
$S:587}
A.di_.prototype={
$1(d){d.b=this.b
if(d.w==null)d.w=this.a.e
d.CW=new A.dhR()},
$S:588}
A.dhR.prototype={
$1(d){},
$S:74}
A.di0.prototype={
$0(){return B.kCN(this.a,null)},
$S:1397}
A.di1.prototype={
$1(d){var w=this.a
d.ax=w.gcG0()
d.ay=w.gcG2()
d.ch=w.gcFZ()
if(d.w==null)d.w=w.e
w.e.b=d},
$S:1398}
A.dih.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.d
s.gfZ(0)
s.gfZ(0)
s=s.gdY()
w=d.gAQ()
t.a.d.gfZ(0)
v=C.e.ah(s.e-w.b*0.005,0,1/0)
u=t.a.d.gdY().bFE(d.gj9(),v)
t.JA(D.a0a)
t.Jz(D.a0a)
t.a.d.Mn(u,v,!0,D.a0a)},
$S:589}
A.die.prototype={
$3$cancelLeap$leapingIndicator(d,e,f){var w=d.y
w=w==null||w.a>1e5
if(w){d.hq(0)
return}w=new A.dig(d,this.a,f)
d.fO()
d.hP$.L(0,w)
f.sR(0,!0)
e.bU(new A.dif(d,w,f),x.P)},
$S:5563}
A.dig.prototype={
$0(){var w=this.a,v=w.x
v===$&&B.c()
if(v>=0.6){w.hq(0)
w.aC(0,this)
this.c.sR(0,!1)}},
$S:0}
A.dif.prototype={
$1(d){this.a.aC(0,this.b)
this.c.sR(0,!1)},
$S:9}
A.dib.prototype={
$0(){var w,v=this.a.gP5(),u=this.b.a
A:{C.anc.G(0,u)
C.an5.G(0,u)
C.anb.G(0,u)
C.an6.G(0,u)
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
$S:823}
A.dic.prototype={
$0(){var w=this.a.gaTn().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:823}
A.did.prototype={
$0(){var w=this.a.gaTm().h(0,this.b.a)
return w==null?null:w.a[1]},
$S:823}
A.di7.prototype={
$1$3$manager$onTick$sum(d,e,f,g){var w=B.Y(d).j("bH<2>"),v=B.kjq(new B.bH(d,w),1,w.j("F.E")).I(0,A.kFW(new B.bH(d,w).gK(0).a[3],new B.bH(d,w).gK(0).a[0],g),new A.di9(f,g),g.j("eU<0>"))
w=new A.di8(e,v)
v.b0(0,w)
return new A.dia(v,w)},
$S:5565}
A.di9.prototype={
$2(d,e){var w=e.a
return this.a.$2(d,A.kFW(w[3],w[0],this.b))},
$S(){return this.b.j("eU<0>(eU<0>,+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>))")}}
A.di8.prototype={
$0(){var w=this.b
return this.a.$1(w.gR(w))},
$S:0}
A.dia.prototype={
$0(){return this.a.aC(0,this.b)},
$S:0}
A.di4.prototype={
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
p=q.Sk(u.d,s)
o=q.Sk(t,s)
v=(v.f!==0?v.bLs(o,p,!1):p).bb(0,r).aO(0,w)
n=k.r.pt(C.ab).bb(0,v)
v=k.a
u=k.e
o=v.Sk(k.d,u)
p=o.bb(0,n)
m.Mn(v.bJ9(k.f!==0?k.bLr(o,p):p,u),l.a.d.gdY().e,!0,D.a0b)},
$S:280}
A.di5.prototype={
$1(d){var w=this.a,v=w.ry.a?d*3:d
w=w.a.d
w.Mn(w.gdY().d,w.gdY().e+v,!0,D.a0b)},
$S:1532}
A.di6.prototype={
$1(d){var w=this.a,v=w.to.a?d*3:d
w=w.a.d
w.b6y(w.gdY().f+v,!0,D.a0b)},
$S:1532}
A.di3.prototype={
$1(d){var w,v,u,t=null,s=this.a,r=B.fh(t,C.ld,t,1,t,s),q=s.a.d
q.gfZ(0)
q.gfZ(0)
w=B.fh(t,C.a8y,C.yV,1,t,s)
w.fO()
q=w.jd$
q.b=!0
q.a.push(new A.di2(r))
q=this.c.j("dG<0>")
v=new B.dG(d,d,q)
u=new B.dG(this.b,d,q)
s.a.d.gfZ(0)
s=q.j("kU<dx.T>")
return new B.c5U([new B.dw(w,new B.kU(new B.nN(C.nJ),u,s),s.j("dw<dx.T>")),w,u,new B.dw(r,v,q.j("dw<dx.T>")),r,v])},
$S(){return this.c.j("+curveAnimation,curveController,curveTween,repeatAnimation,repeatController,repeatTween(eU<0>,qL,dG<0>,eU<0>,qL,dG<0>)(0)")}}
A.di2.prototype={
$1(d){if(d.gvz())this.a.e0(0)
if(d===C.dK)this.a.a25(0)},
$S:70}
A.ixZ.prototype={
$1(d){return d instanceof B.Nz},
$S:65}
A.hpC.prototype={
$1(d){var w=this.a.a.c[d].b
if(!(isFinite(w.a)&&isFinite(w.b)))throw B.K(B.im("All markers must have finite `point`s"))
return this.b.b5L(w)},
$S:901}
A.hpD.prototype={
$0(){return new B.iL(this.bPq(),x.Q)},
bPq(){var w=this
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
a2=new A.hpE(n,new B.ad(a1.a,a1.b),m,f,e-d,g-f,d,l,h,k)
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
$S:5567}
A.hpE.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.a+d
r=r.b
w=t.e
v=t.f
if(!t.c.q2(B.v5(new B.ad(q+t.d,r-w),new B.ad(q-v,r+t.r))))return s
u=new B.ad(q,r).bb(0,t.w)
r=t.x
t.a.a.toString
return B.n9(s,r.c,r.e,s,u.a-v,s,u.b-w,r.d)},
$S:5568}
A.hJR.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=n.f
m===$&&B.c()
w=m.b8U(o.b.b,d).a
v=o.c.b
if(!n.bzU(w,v))return D.a50
u=Math.max(v/2+0,n.c)
for(n=w.length-1,m=u*u,t=o.d,s=t.a,t=t.b,r=0;r<n;){q=w[r];++r
p=w[r]
if(A.kN5(s,t,q.a,q.b,p.a,p.b)<=m)return D.a4Z}return D.a5_},
$S:z+11}
A.hJT.prototype={
$0(){var w,v,u,t,s,r=this,q=null,p=r.a
if(p.w!=null&&p.r!=null){if(p.e){w=r.b.b2t$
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
A.hJS.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=m.f
l===$&&B.c()
w=l.b8U(n.c.b,d).a
v=B.eN()
l=n.d
v.slx(l.b)
if(!m.bzU(w,v.c2()))return D.a50
u=l.gbL_()
m=n.a
if(!m.e){t=m.f
t=t!=null&&t!==u}else t=!0
if(t)n.e.$0()
m.f=u
l=l.d
t=l.gbW(l)
m.e=t<1
s=v.c2()
r=D.Hh.G(0,D.Hh)
$.bU()
q=B.ck()
q.c=v.c2()
q.d=C.vj
q.e=C.Gl
q.b=C.db
q.a=C.jk
m.d=q
q.r=l.gR(l)
p=B.a([],x.ds)
if(m.w!=null&&m.r!=null){p.push(m.b)
p.push(m.c)}p.push(m.a)
if(r){m=n.f
l=B.a([],x.u)
o=new A.dWt(w,!1,l,m,D.bkm,s)
o.ccB(m,!1,w,D.bkm,l,s)
o.dfD(p)}return D.a5_},
$S:z+11}
A.hJO.prototype={
$0(){var w=this.a,v=this.b
if(w.a<v.b)return!1
if(w.b>v.a)return!1
return!0},
$S:26}
A.hJP.prototype={
$0(){var w=this.a,v=this.b
if(w.c<v.d)return!1
if(w.d>v.c)return!1
return!0},
$S:26}
A.hJN.prototype={
$0(){var w=this.a
if(w.c===180)return!1
if(w.d===-180)return!1
return!0},
$S:26}
A.hJQ.prototype={
$0(){var w=this.b,v=this.a
return w.c>v.b||w.a<v.a},
$S:26}
A.cSF.prototype={
$0(){if(++this.a.a>30)throw B.K(B.Bu("Infinite loop going beyond 30 for world width "+B.d(this.b)))},
$S:0}
A.dDC.prototype={
$1(d){return B.W(B.js("Widgets that mix ProjectionSimplificationManagement into their State must call super.build() but must ignore the return value of the superclass."))},
$S:5569}
A.dWu.prototype={
$0(){var w,v,u,t,s,r,q,p=this.a
if(p.a.length===0)return
for(w=this.b,v=w.length,u=x.n,t=0;t<w.length;w.length===v||(0,B.t)(w),++t){s=w[t]
r=B.E(p.a,u)
r=new B.bjL(r,!1)
s.r.push(r)
q=s.f
if(q!=null)r.jS(q)
r=s.e
if(r!=null)r.a.delete()
s.e=null}p.a=B.a([],x.g)},
$S:0}
A.iBe.prototype={
$0(){},
$S:0}
A.iBf.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c.ax
u=u==null?w:u.gjI(u)
return B.kj0(C.aa,w,w,w,w,C.oI,C.aud,w,u,!1,!1,!1,v.a.c.b,C.q8,1,w)},
$S:5570}
A.ef9.prototype={
$0(){var w,v,u=this.a,t=this.b,s=u.a,r=s.bYg(t)
r.toString
u=u.b
w=C.e.f8(s.Sk(new A.u6(0,-180),t).a/u)
v=C.e.f3(s.Sk(new A.u6(0,180),t).a/u)
return new A.akI(A.kwU(r,u,t),!0,new B.p(w,v-1),null)},
$S:z+24}
A.e0I.prototype={
$1(d){return null},
$S:z+3}
A.e0H.prototype={
$1(d){return B.fh(null,C.ff,null,1,null,this.a)},
$S:z+30}
A.e0L.prototype={
$1(d){return this.a.c?d.gdN(d):0},
$S:z+31}
A.e0K.prototype={
$1(d){var w=this.a.b.x
w===$&&B.c()
return w},
$S:z+32}
A.e0Q.prototype={
$1(d){this.b.dLV(new A.e0M(this.a))},
$S:z+3}
A.e0M.prototype={
$1(d){var w=this.a,v=w.c?1:0
w.b=B.fh(null,C.ff,null,1,v,w.d)},
$S:z+4}
A.e0P.prototype={
$1(d){var w=this.a
this.b.a2T(new A.e0N(w),new A.e0O(w))},
$S:z+4}
A.e0O.prototype={
$1(d){var w=this.a
w.b.F()
w.b=null},
$S:z+3}
A.e0N.prototype={
$1(d){this.a.b.e=C.ff},
$S:z+4}
A.e0G.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:z+3}
A.e0F.prototype={
$1(d){var w=this.a,v=w.b
v.sR(0,v.a)
w.b.A2(0,0).bU(new A.e0E(w),x.P)},
$S:z+4}
A.e0E.prototype={
$1(d){var w=this.a
w.c=!0
if(!w.a)w.bo()},
$S:9}
A.e0J.prototype={
$1(d){B.a6M().$1(J.cc(d))
return!1},
$S:827}
A.e0z.prototype={
$1(d){return d.at==null},
$S:z+7}
A.e0A.prototype={
$1(d){return d.e},
$S:z+53}
A.e0B.prototype={
$1(d){var w=d.c
return w>this.a||w<this.b},
$S:z+2}
A.e0y.prototype={
$1(d){return d.Q&&this.a!==D.Cr},
$S:z+7}
A.e0w.prototype={
$1(d){return!0},
$S:z+7}
A.e0x.prototype={
$1(d){return!0},
$S:z+7}
A.e0D.prototype={
$1(d){return!this.a.u(0,d)},
$S:z+2}
A.iBd.prototype={
$1(d){return new A.Hj(d)},
$S:z+38}
A.iBa.prototype={
$1(d){return this.a.bhp(d,!1,this.b)},
$S:z+9}
A.iBb.prototype={
$1(d){var w,v=d.a,u=d.b,t=this.a,s=t.w
s===$&&B.c()
w=this.b
s=s.c_1(w.e,u.c)
w=w.gaGP()
t.a.toString
return new A.JX(v,null,s,w,u,new A.aYK(v,u))},
$S:z+40}
A.iBc.prototype={
$2(d,e){var w=d.c.e.c,v=e.c.e.c,u=this.a,t=C.h.X(Math.abs(v-u),Math.abs(w-u))
if(t===0)return C.h.X(w,v)
return t},
$S:z+41}
A.iB4.prototype={
$1(d){if(this.b)this.a.cYo(d)},
$S:z+42}
A.iB5.prototype={
$1(d){return this.a.bhp(d,this.c,this.b)},
$S:z+9}
A.iB6.prototype={
$2(d,e){var w=this.a
return C.e.X(A.kiH(d.e).bb(0,w).gzM(),A.kiH(e.e).bb(0,w).gzM())},
$S:z+43}
A.iB8.prototype={
$1(d){this.a.brN()},
$S:z+3}
A.iB7.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.b4(0)
w.z=B.fX(new B.dq(15e4),w.gcYp())},
$S:z+4}
A.iB9.prototype={
$0(){},
$S:0}
A.e0R.prototype={
$1(d){var w,v=d.ow(1)
v.toString
w=this.a.h(0,v)
if(w!=null)return w
throw B.K(B.cM("Missing value for placeholder: {"+B.d(d.ow(1))+"}",null))},
$S:81}
A.jkC.prototype={
$1(d){var w,v,u,t,s,r=this
r.b.L(0,d)
u=r.a
t=u.b+J.aJ(d)
u.b=t
try{r.c.$2(t,u.a)}catch(s){w=B.am(s)
v=B.ci(s)
r.d.pu(w,v)
J.keJ(r.e.c2())
return}},
$S:734}
A.jkD.prototype={
$0(){var w=this.a
w.bB(0)
w=w.c
w.toString
this.b.iv(0,w)},
$S:0}
A.dpp.prototype={
$1(d){this.a.bB(0)
return null},
$S:1333}
A.dpq.prototype={
$1(d){this.a.bB(0)
return null},
$S:109}
A.dpr.prototype={
$0(){var w=null,v=this.a,u=x.N
return B.a([B.A4("URL",v.a,!0,C.kK,w,w,w,C.iu,!1,!0,!0,C.vM,w,u),B.A4("Fallback URL",v.b,!0,C.kK,w,w,w,C.iu,!1,!0,!0,C.vM,w,u),B.A4("Current provider",this.b,!0,C.kK,w,w,w,C.iu,!1,!0,!0,C.vM,w,x.fK)],x.bw)},
$S:161}
A.dpl.prototype={
$0(){return B.qE(new A.dpm(this.a))},
$S:0}
A.dpm.prototype={
$0(){var w=$.v0.EF$
w===$&&B.c()
return w.aDE(this.a)},
$S:0}
A.dpk.prototype={
$1(d){return B.auY(d).bU(this.a,x.E)},
$S:5571}
A.dpn.prototype={
bNQ(d){var w=0,v=B.m(x.cB),u,t=this,s,r,q,p,o
var $async$$1$additionalHeaders=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:r=t.b
q=B.keX("GET",t.a.a,r.e)
p=q.r
p.B(0,r.c)
if(d!=null)p.B(0,d)
w=3
return B.e(r.d.ld(0,q),$async$$1$additionalHeaders)
case 3:s=f
o=B
w=4
return B.e(A.lwD(s,new A.dpo(t.c)),$async$$1$additionalHeaders)
case 4:u=new o.c3m(f,s)
w=1
break
case 1:return B.k(u,v)}})
return B.l($async$$1$additionalHeaders,v)},
$1$additionalHeaders(d){return this.bNQ(d)},
$0(){return this.$1$additionalHeaders(null)},
$S:5572}
A.dpo.prototype={
$2(d,e){this.a.a.L(0,new A.IM(d,e))
return null},
$S:5573}
A.dpj.prototype={
$2$bytes$headers(d,e){return},
$S:5574}
A.cLa.prototype={
$3(d,e,f){var w,v
for(w=this.a,v=d;v<e;)v+=w
while(v>f)v-=w
return v>=e},
$S:5575}
A.e0T.prototype={
$0(){return this.a.b*(256*Math.pow(2,this.b)/(256*Math.pow(2,this.c)))},
$S:134}
A.e0U.prototype={
$2(d,e){var w=d.a
if(!(w instanceof A.aRA||w instanceof A.aRz||w instanceof A.aRu))e.a.ph(0,d)},
$S:z+44}
A.cV6.prototype={
$1(d){return this.b.ys(d,this.a.a)},
$S:z+45}
A.cV7.prototype={
$1(d){return A.awQ(d,-(this.a.f*0.017453292519943295))},
$S:312}
A.cV5.prototype={
$1(d){return A.awQ(d,-(this.a.f*0.017453292519943295))},
$S:312}
A.fCD.prototype={
$1(d){this.a.a.toString
return null},
$S:17}
A.fCC.prototype={
$2(d,e){var w,v=this.a
v.dcv(e)
w=v.e
w===$&&B.c()
return new A.aeg(new A.fCB(v,this.b),w,null)},
$S:z+46}
A.fCB.prototype={
$3(d,e,f){var w=this.a.e
w===$&&B.c()
return new A.aef(new A.cVp(f,w,e),this.b,null)},
$C:"$3",
$R:3,
$S:z+47}
A.fCA.prototype={
$1(d){var w,v,u,t,s=this.a
if(s.c!=null){w=s.e
w===$&&B.c()
w.pk(new A.bwY(D.i0C,this.c))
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
t=s.duJ(w.gdY())
w.dBH(t.d,t.e,!1,C.ab,D.ajE)}}},
$S:17}
A.dqM.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this,m=D.OM.b9m(),l=[0,m,-m],k=n.b.a.gab(0).a/2,j=n.a.a[0],i=B.eN(),h=B.eN()
for(w=n.f,v=j.a,u=j.b,t=n.e,s=h.a,r=0;r<3;++r){q=l[r]
p=D.tQ.MX(0,v+q,u,t).a
if(r===0){i.b=q
h.b=p
continue}o=h.b
if(o===h)B.W(B.C7(s))
if(Math.abs(o+w-k)>Math.abs(p+w-k)){i.b=q
h.b=p}}return i.c2()},
$S:134}
A.dMW.prototype={
$0(){return this.a.a=!0},
$S:26}
A.dMX.prototype={
$1(d){},
$S:734}
A.dMY.prototype={
$1(d){},
$S:40};(function aliases(){var w=A.b6g.prototype
w.c8u=w.F
w=A.bra.prototype
w.c5k=w.bQ
w=A.a2O.prototype
w.c6v=w.D
w=A.bfQ.prototype
w.caZ=w.F
w=A.bIT.prototype
w.c7S=w.F
w=A.beY.prototype
w.ca2=w.ap
w=A.beZ.prototype
w.ca3=w.F
w=A.bwF.prototype
w.c62=w.bC})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_0i,u=a._instance_1u,t=a._instance_2u,s=a.installStaticTearOff,r=a._static_2,q=a.installInstanceTearOff,p=a._static_1
var o
w(o=A.bei.prototype,"gdeB","Zp",1)
v(o,"gdeA","aeK",1)
w(o,"gcWW","abO",1)
v(o=A.bej.prototype,"gdeC","aeM",1)
u(o,"gcRB","cRC",22)
w(o,"gcx2","a7O",1)
w(o=A.aXW.prototype,"gd7Z","d8_",0)
w(o,"gd80","d81",0)
w(o,"gd82","d83",0)
u(o,"gd7T","d7U",29)
t(o,"gd7X","d7Y",17)
w(o,"gd7V","d7W",0)
s(A,"lE1",2,null,["$1$2","$2"],["kG4",function(d,e){return A.kG4(d,e,x.C)}],48,0)
r(A,"lE2","lk6",49)
u(A.am5.prototype,"gboQ","cNz",8)
w(o=A.aRB.prototype,"gbJo","dCN",0)
u(o,"gb1h","dpz",23)
u(o,"gcRr","cRs",25)
u(o,"gcRz","cRA",12)
u(o,"gcRp","cRq",33)
u(o,"gcRt","cRu",34)
u(o,"gcRv","cRw",39)
u(o,"gcRx","cRy",13)
u(o,"gcG0","cG1",14)
u(o,"gcG2","cG3",15)
u(o,"gcFZ","cG_",16)
u(o,"gcNx","cNy",5)
u(o,"gcGc","cGd",5)
u(o,"gcDM","cDN",5)
u(o,"gcCw","cCx",5)
u(o,"gcse","csf",8)
w(o,"gcCy","cCz",0)
u(o,"gcF_","cF0",18)
w(o,"gcCV","cCW",0)
w(o,"gd0p","axl",0)
u(o,"gcxE","cxF",8)
t(o,"gcRa","cRb",19)
q(o=A.bcu.prototype,"gd7z",0,0,function(){return[null]},["$1","$0"],["bvo","bvn"],20,0,0)
u(o,"gcXz","cXA",21)
u(o,"gcSc","cSd",10)
w(o=A.bCG.prototype,"gEW","dD7",0)
w(o,"gb57","b58",0)
w(o,"gCx","dCM",0)
u(o,"gaiy","SC",10)
w(A.bcO.prototype,"gbqc","cSl",0)
u(o=A.akI.prototype,"gdeJ","deK",2)
u(o,"gdeL","deM",2)
u(o,"gdeN","deO",2)
t(o=A.wb.prototype,"gcR6","cR7",26)
t(o,"gcR5","bq2",27)
q(o,"gix",0,0,function(){return{evictImageFromCache:!1}},["$1$evictImageFromCache","$0"],["b1H","F"],28,0,0)
u(o=A.bcN.prototype,"gcSo","cSp",36)
q(o,"gcSm",0,3,null,["$3"],["cSn"],37,0,0)
w(o,"gcYp","brN",0)
w(o=A.aRr.prototype,"gcBA","cBB",0)
w(o,"gix","F",0)
r(A,"lCq","kzb",50)
p(A,"mbQ","a6k",51)
r(A,"mbR","a6l",52)
p(A,"mbP","kHH",35)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(B.at,[A.ajp,A.baZ,A.btf,A.aNc,A.aCh,A.aXW,A.bXB,A.cFF,A.dDB,A.iGP,A.aQW,A.r0,A.am5,A.bCG,A.aB0,A.bx2,A.b7K,A.bfu,A.bra,A.aPB,A.bu2,A.a2O,A.hIm,A.ebN,A.bHO,A.e0s,A.e0t,A.bIS,A.e0u,A.e0v,A.e0C,A.bIT,A.bPY,A.cL8,A.e0S,A.bIU,A.ajj,A.bIV,A.Hj,A.VB,A.cwT,A.cwU,A.a5s,A.cVp,A.cGz,A.bvt,A.bw3,A.aw1,A.bvr,A.dqL,A.bwF,A.coH,A.cWg,A.u6])
u(B.mN,[A.jry,A.jUJ,A.jUK,A.jUL,A.jUM,A.iUr,A.iUq,A.iUB,A.iUC,A.iUD,A.i1G,A.iUP,A.iUQ,A.iUG,A.iUU,A.cX7,A.dY2,A.dDD,A.dhU,A.dhW,A.dhY,A.dhS,A.di_,A.dhR,A.di1,A.dih,A.die,A.dif,A.di7,A.di4,A.di5,A.di6,A.di3,A.di2,A.ixZ,A.hpC,A.hpE,A.hJR,A.hJS,A.dDC,A.e0I,A.e0H,A.e0L,A.e0K,A.e0Q,A.e0M,A.e0P,A.e0O,A.e0N,A.e0G,A.e0F,A.e0E,A.e0J,A.e0z,A.e0A,A.e0B,A.e0y,A.e0w,A.e0x,A.e0D,A.iBd,A.iBa,A.iBb,A.iB4,A.iB5,A.iB8,A.iB7,A.e0R,A.jkC,A.dpp,A.dpq,A.dpk,A.dpn,A.dpj,A.cLa,A.cV6,A.cV7,A.cV5,A.fCD,A.fCB,A.fCA,A.dMX,A.dMY])
u(B.tX,[A.a4H,A.a4I])
u(B.uG,[A.bei,A.bej])
u(B.p0,[A.iUs,A.iUu,A.iUv,A.iUo,A.iUp,A.iUt,A.iUA,A.iUz,A.iUy,A.iUE,A.iUx,A.iUF,A.iUw,A.i1D,A.i1C,A.iUH,A.iUI,A.iUO,A.iUN,A.iUM,A.iUR,A.iUJ,A.iUK,A.iUL,A.iUT,A.iUV,A.iUS,A.dY3,A.dii,A.dhT,A.dhV,A.dhX,A.dhZ,A.di0,A.dig,A.dib,A.dic,A.did,A.di8,A.dia,A.hpD,A.hJT,A.hJO,A.hJP,A.hJN,A.hJQ,A.cSF,A.dWu,A.iBe,A.ef9,A.iB9,A.jkD,A.dpr,A.dpl,A.dpm,A.e0T,A.dqM,A.dMW])
u(B.U,[A.azA,A.aeg,A.aUa,A.aRE,A.bCV,A.JX,A.aYL,A.aOO])
u(B.ac,[A.c7q,A.b6g,A.bcu,A.bZD,A.bfp,A.bcO,A.bfQ,A.beY])
u(B.a_E,[A.c7v,A.bfq])
u(B.qQ,[A.cX8,A.di9,A.iBf,A.iBc,A.iB6,A.dpo,A.e0U,A.fCC])
t(A.IM,A.bXB)
t(A.cFG,A.cFF)
t(A.cRe,A.cFG)
t(A.dWY,A.dDB)
t(A.aQX,B.dG)
u(B.alQ,[A.ua,A.akH,A.dtz,A.bFd,A.cRN,A.alT,A.cGB])
u(A.r0,[A.bx0,A.aRA,A.aRz,A.aRu,A.aw0,A.aRw,A.bwW,A.bwX,A.aRt,A.bwU,A.aRs,A.aRy,A.aRx])
u(A.bx0,[A.aRv,A.bwV,A.bwT,A.bx_,A.bwZ,A.bwY])
u(B.a94,[A.bfl,A.cfg,A.bf5])
t(A.amx,A.bfl)
t(A.aEW,A.cfg)
t(A.b55,A.bf5)
t(A.aRB,A.b6g)
u(B.au,[A.bGB,A.awc])
t(A.bfr,A.bfq)
t(A.b7J,A.bfr)
t(A.agA,A.b7K)
t(A.agB,A.bCV)
t(A.b7I,A.bfp)
t(A.F3,A.bfu)
t(A.dWt,A.hIm)
t(A.ef8,A.e0s)
t(A.akI,A.e0t)
t(A.uo,B.mU)
t(A.Qg,A.e0u)
t(A.wb,B.rt)
t(A.aYK,B.Ca)
t(A.bcN,A.bfQ)
t(A.cw2,A.bPY)
t(A.hDp,B.aqF)
t(A.VP,B.uT)
t(A.dps,A.bIT)
u(A.e0S,[A.bqD,A.asH])
t(A.ean,A.cwT)
t(A.cV4,A.cwU)
t(A.aRr,B.f0)
t(A.aef,B.wV)
t(A.beZ,A.beY)
t(A.bVQ,A.beZ)
t(A.coI,A.bwF)
t(A.bFe,B.aqp)
t(A.bHF,B.aKb)
t(A.bNw,A.bHF)
t(A.bjz,A.bNw)
w(A.bXB,B.dL)
v(A.b6g,B.m4)
w(A.bf5,A.am5)
w(A.bfl,A.am5)
w(A.cfg,A.am5)
w(A.b7K,A.aPB)
v(A.bfp,A.a2O)
w(A.bfq,A.bu2)
w(A.bfr,A.bra)
w(A.bfu,A.aPB)
v(A.bfQ,B.m4)
w(A.bPY,A.cL8)
v(A.beY,B.Lk)
v(A.beZ,B.m4)
w(A.bNw,B.Zr)})()
B.pq(b.typeUniverse,JSON.parse('{"azA":{"U":[],"q":[],"w":[]},"a4H":{"U":[],"q":[],"w":[]},"bei":{"ac":["a4H"]},"c7q":{"ac":["azA"]},"c7v":{"cH":[]},"a4I":{"U":[],"q":[],"w":[]},"bej":{"ac":["a4I"]},"aNc":{"dMF":["0&"]},"aCh":{"dMF":["1"]},"aQX":{"dG":["u6"],"dx":["u6"],"dx.T":"u6","dG.T":"u6"},"bx0":{"r0":[]},"aRA":{"r0":[]},"aRz":{"r0":[]},"aRu":{"r0":[]},"aRv":{"r0":[]},"aw0":{"r0":[]},"aRw":{"r0":[]},"bwV":{"r0":[]},"bwW":{"r0":[]},"bwX":{"r0":[]},"aRt":{"r0":[]},"bwT":{"r0":[]},"bx_":{"r0":[]},"bwU":{"r0":[]},"aRs":{"r0":[]},"bwZ":{"r0":[]},"aRy":{"r0":[]},"aRx":{"r0":[]},"bwY":{"r0":[]},"amx":{"eU":["1"],"cH":[]},"aEW":{"eU":["ad"],"cH":[]},"aeg":{"U":[],"q":[],"w":[]},"b55":{"eU":["1"],"cH":[]},"aRB":{"ac":["aeg"]},"aUa":{"U":[],"q":[],"w":[]},"bcu":{"ac":["aUa"]},"bGB":{"au":[],"q":[],"w":[]},"aRE":{"U":[],"q":[],"w":[]},"bZD":{"ac":["aRE"]},"agB":{"U":[],"q":[],"w":[]},"b7J":{"bu2":["1","F3<1>"],"cH":[]},"b7I":{"a2O":["F3<1>","agA<1>","agB<1>"],"ac":["agB<1>"],"a2O.0":"F3<1>"},"bCV":{"U":[],"q":[],"w":[]},"awc":{"au":[],"q":[],"w":[]},"JX":{"U":[],"q":[],"w":[]},"bcO":{"ac":["JX"]},"uo":{"mU":["r"],"mU.T":"r"},"wb":{"cH":[]},"aYK":{"Ca":[],"pf":[]},"aYL":{"U":[],"q":[],"w":[]},"bcN":{"ac":["aYL"]},"VP":{"uT":["VP"],"uT.T":"VP"},"aRr":{"f0":["a5s"],"cH":[]},"aef":{"wV":["alT"],"ey":[],"eh":[],"q":[],"w":[],"wV.T":"alT"},"aOO":{"U":[],"q":[],"w":[]},"bVQ":{"ac":["aOO"]},"bFe":{"a8U":[]},"bjz":{"Zr":[]}}'))
B.kl9(b.typeUniverse,JSON.parse('{"am5":1,"bf5":1,"bfl":1,"b7K":1,"bfp":1,"bfq":1,"bfr":1,"bfu":1,"aPB":1}'))
var y={b:'Cannot use "ref" after the widget was disposed.',a:"`MapCamera.of()` should not be called outside a `FlutterMap` and its descendants"}
var x=(function rtii(){var w=B.aB
return{a:w("Zr"),R:w("tU<C>"),F:w("aZ<Lr>"),e:w("cS<f?>"),E:w("tW"),r:w("aT<f>"),Y:w("cD"),d:w("btf<@>"),W:w("O<Q>"),x:w("O<~>"),G:w("iZ<E_>"),Z:w("iZ<Ed>"),c:w("iZ<JC>"),f:w("iZ<yc>"),b2:w("iZ<CM>"),aI:w("a0J<kG>"),B:w("uQ<~()>"),fA:w("IM"),bw:w("P<tk>"),I:w("P<aT<f>>"),O:w("P<bK>"),k:w("P<u6>"),gL:w("P<h<r>>"),t:w("P<J<f,@>>"),ch:w("P<bx2>"),g:w("P<ad>"),ds:w("P<axb>"),v:w("P<mR>"),h6:w("P<agA<at>>"),L:w("P<+x,y(C,C)>"),b5:w("P<dMF<h<r>>>"),s:w("P<f>"),gM:w("P<uo>"),l:w("P<wb>"),eP:w("P<ajj>"),o:w("P<ajp>"),p:w("P<q>"),cM:w("P<baZ>"),u:w("P<C>"),A:w("P<~(zS)>"),gG:w("aQX"),j:w("h<@>"),J:w("h<r>"),gY:w("aef"),eO:w("J<@,@>"),_:w("a1<ad,ad>"),w:w("Cd"),fK:w("VP"),P:w("bG"),U:w("VU"),X:w("e7<~(zS)>"),n:w("ad"),b:w("bL"),D:w("mU<r>"),ej:w("a2F"),d9:w("agB<at>"),cv:w("agA<at>"),cB:w("+bytes,response(h4,zl)"),fW:w("b2"),er:w("CC<h<r>>"),fM:w("aXW<h<r>>"),da:w("zl"),N:w("f"),ap:w("is<VP>"),aH:w("X2"),m:w("uo"),K:w("wb"),dJ:w("dG<ad>"),e7:w("dG<C>"),dd:w("zt"),d_:w("f0<Q>"),dT:w("akI"),f2:w("mW<r0>"),gf:w("dn<h<@>>"),h:w("dn<~>"),ex:w("a54"),gk:w("ca<h<@>>"),fg:w("ca<h4>"),ek:w("ca<Q>"),V:w("ca<~>"),q:w("ys"),f5:w("bcl<h4>"),Q:w("iL<Es>"),bz:w("iL<uo>"),bf:w("iL<~()>"),y:w("Q"),i:w("C"),z:w("@"),S:w("r"),cK:w("at?"),T:w("f?"),C:w("de"),H:w("~"),M:w("~()")}})();(function constants(){var w=a.makeConstList
D.aum=new B.Al(A.lE1(),B.aB("Al<de>"))
D.bPJ=new A.coH()
D.lQg=new A.cGB(1,"offset")
D.lPW=new A.cGz()
D.bQc=new B.uL(B.aB("uL<uo>"))
D.tQ=new A.iGP()
D.lR4=new B.b_(-20037508.342789244,-20037508.342789244,20037508.342789244,20037508.342789244)
D.OM=new A.dWY()
D.lR3=new B.p(-180,180)
D.OJ=new A.cRe()
D.He=new A.Qg()
D.bQm=new A.cWg()
D.r8=new A.bw3()
D.Hh=new A.bHO()
D.bRU=new A.ean()
D.cBO=new B.bo(28,28,28,28)
D.Cr=new A.cRN(0,"none")
D.e1k=new B.ah(58492,"MaterialIcons",null,!1)
D.e4d=new B.ah(984557,"MaterialIcons",null,!1)
D.ec0=new B.ax(null,null,null,"Pulsa\xe7\xe3o m\xe9dia",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efl=new B.ax(null,null,null,"kg",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.efm=new B.ax(null,null,null,"Reps",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.egO=new B.ax(null,null,null,"Dist\xe2ncia (km)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.eiL=new B.ax(null,null,null,"Dura\xe7\xe3o (min)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.elh=new A.bvt(9)
D.aL7=new A.u6(0,0)
D.aeD=new A.u6(0,180)
D.eFP=new A.u6(0,-180)
D.T4=new A.u6(50.5,30.51)
D.lt1=new B.n("Auto",null,null,null,null,null,null,null,null,null,null)
D.bO7=new B.cS(null,null,D.lt1,x.e)
D.kSt=new B.n("Leve",null,null,null,null,null,null,null,null,null,null)
D.bOq=new B.cS("leve",null,D.kSt,x.e)
D.lqe=new B.n("Moderada",null,null,null,null,null,null,null,null,null,null)
D.bO_=new B.cS("moderada",null,D.lqe,x.e)
D.l2o=new B.n("Vigorosa",null,null,null,null,null,null,null,null,null,null)
D.bOK=new B.cS("vigorosa",null,D.l2o,x.e)
D.had=w([D.bO7,D.bOq,D.bO_,D.bOK],B.aB("P<cS<f?>>"))
D.hcm=w(["a","b","c"],x.s)
D.hm1=w([],x.o)
D.b24=w([],x.L)
D.jeB=new B.p(0,1)
D.jfb=new B.p(1,0)
D.hLM=w([C.xO,D.jeB,D.jfb,C.bpB],B.aB("P<+(r,r)>"))
D.hYn=w(["caminhada","corrida","bicicleta","caminhada_trilho"],x.s)
D.ajE=new A.ua(0,"mapController")
D.ajF=new A.ua(1,"tap")
D.a06=new A.ua(10,"onMultiFinger")
D.i0A=new A.ua(11,"multiFingerEnd")
D.a07=new A.ua(12,"flingAnimationController")
D.a08=new A.ua(13,"doubleTapZoomAnimationController")
D.a09=new A.ua(14,"interactiveFlagsChanged")
D.i0B=new A.ua(16,"custom")
D.a0a=new A.ua(17,"scrollWheel")
D.i0C=new A.ua(18,"nonRotatedSizeChange")
D.ajG=new A.ua(19,"cursorKeyboardRotation")
D.ajH=new A.ua(2,"secondaryTap")
D.a0b=new A.ua(20,"keyboard")
D.ajI=new A.ua(3,"longPress")
D.bbL=new A.ua(4,"doubleTap")
D.bbM=new A.ua(5,"doubleTapHold")
D.bbN=new A.ua(6,"dragStart")
D.bbO=new A.ua(7,"onDrag")
D.i0D=new A.ua(8,"dragEnd")
D.ajJ=new A.ua(9,"multiFingerGestureStart")
D.bkm=new A.dtz(0,"none")
D.ja7=new B.mU(1,1,x.D)
D.kad=new A.bFd(0,"disabled")
D.kae=new A.bFd(1,"server")
D.lop=new B.n("\xa9 OpenStreetMap",null,null,null,null,null,null,null,null,null,null)
D.kpq=new A.bGB(null)
D.bwN=new B.b2(-1/0,-1/0)
D.lpR=new B.n("Indique a dura\xe7\xe3o em minutos.",null,null,null,null,null,null,null,null,null,null)
D.ksB=new B.d3(D.lpR,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.lxc=new B.n("Treino com menos de 1 minuto: n\xe3o foi guardado.",null,null,null,null,null,null,null,null,null,null)
D.kti=new B.d3(D.lxc,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.v,null)
D.kY6=new B.n("Adicionar s\xe9rie",null,null,null,null,null,null,null,null,null,null)
D.l2B=new B.n("flutter_map | \xa9 ",null,null,null,null,null,null,null,null,null,null)
D.lra=new B.n("Apagar treino?",null,null,null,null,null,null,null,null,null,null)
D.ly0=new A.bIS(!1,0)
D.a4Z=new A.akH(0,"hit")
D.a5_=new A.akH(1,"visible")
D.a50=new A.akH(2,"invisible")
D.yh=new A.alT(0,"camera")
D.lJ5=new A.alT(1,"controller")})();(function staticFields(){$.kvH=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"lTf","kTg",()=>B.al("{([^{}]*)}",!0,!1,!1,!1))
w($,"lTg","kqf",()=>B.kAu(B.a([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,6,0,0,0,31,21,196,137,0,0,0,10,73,68,65,84,120,156,99,0,1,0,0,5,0,1,13,10,45,180,0,0,0,0,73,69,78,68,174,66,96,130],B.aB("P<r>"))))
w($,"lTh","kTh",()=>{var u=B.aB("Hj")
return B.lld(new A.e0U(),null,u,u)})
w($,"lOr","kR3",()=>B.d4([C.nh,C.ng,C.o4],B.aB("b0")))
v($,"meh","kew",()=>$.kTy())})()};
(a=>{a["1NS/P1WsdTgPm6DspFkAY7dhAHY="]=a.current})($__dart_deferred_initializers__);