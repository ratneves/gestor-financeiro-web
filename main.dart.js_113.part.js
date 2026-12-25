((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
kLh(d){var x,w,v,u,t,s,r=C.c.C(d),q=B.al("(\\d+(?:[.,]\\d{1,2})?)\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1).bg(r)
if(q==null)x=null
else{w=q.b[1]
w.toString
x=B.ae(B.V(w,",","."))}w=B.al("\\b(recebi|ganhei|entrou|entrada|sal\xe1rio|salario|reembolso)\\b",!1,!1,!1,!1)
v=w.b.test(r)
u=B.al("\\b(?:no|na|nos|nas|em|num|numa|\xe0|ao|da|do|de|para)\\s+([^\\d\u20ac]+?)\\s*$",!1,!1,!1,!1).bg(r)
w=u==null?null:u.b[1]
t=C.c.C(w==null?"":w)
if(t.length===0){w=B.al("\\d+(?:[.,]\\d{1,2})?\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1)
w=B.V(r,w,"")
s=B.al("\\b(gastei|paguei|comprei|recebi|ganhei)\\b",!1,!1,!1,!1)
t=C.c.C(B.V(w,s,""))}return new B.c3N(x,v,t)},
aNb:function aNb(d){this.a=d},
b7D:function b7D(d,e,f){var _=this
_.w=d
_.x=e
_.y=!1
_.z=f
_.as=_.Q=null
_.d=$
_.c=_.a=null},
hP_:function hP_(){},
hP0:function hP0(d,e){this.a=d
this.b=e},
hOY:function hOY(){},
hOZ:function hOZ(d){this.a=d},
hOS:function hOS(d){this.a=d},
hOT:function hOT(d){this.a=d},
hOR:function hOR(d){this.a=d},
hOU:function hOU(d){this.a=d},
hOQ:function hOQ(d){this.a=d},
hOV:function hOV(d){this.a=d},
hOW:function hOW(d){this.a=d},
hOP:function hOP(d,e){this.a=d
this.b=e},
hOX:function hOX(d){this.a=d},
hP1:function hP1(d,e){this.a=d
this.b=e},
hP2:function hP2(d){this.a=d},
hP5:function hP5(d){this.a=d},
hP4:function hP4(d){this.a=d},
hP6:function hP6(d){this.a=d},
hP7:function hP7(d){this.a=d},
hP3:function hP3(d,e){this.a=d
this.b=e}},E,D
J=c[1]
B=c[0]
C=c[2]
F=c[39]
A=a.updateHolder(c[21],A)
E=c[63]
D=c[40]
A.aNb.prototype={
N(){return new A.b7D(new B.Z(C.M,$.a2()),$.YR(),B.a([],y.z))}}
A.b7D.prototype={
ap(){this.az()
this.G1()},
F(){this.x.b4(0)
var x=this.w
x.p3$=$.a2()
x.p2$=0
this.ai()},
G1(){var x=0,w=B.m(y.q),v,u=this,t,s,r,q,p
var $async$G1=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:r=u.gv()
q=D.fe(r)
if(q==null){x=1
break}r=r.n(0,$.ah(),y.k).H("accounts").au(0,"id, name, type").O("wallet_id",q)
p=D
x=3
return B.e(B.b5(r.ak(r.al("deleted_at","is.null")),r.$ti.c).O("status","active").bD(0,"name"),$async$G1)
case 3:r=p.bN(e)
t=B.T(r).j("N<1>")
s=B.E(new B.N(r,new A.hP_(),t),t.j("F.E"))
if(u.c!=null)u.k(new A.hP0(u,s))
case 1:return B.k(v,w)}})
return B.l($async$G1,w)},
We(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o
var $async$We=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=s.y?3:4
break
case 3:x=5
return B.e(s.x.dZ(0),$async$We)
case 5:if(s.c!=null)s.k(new A.hOS(s))
x=1
break
case 4:u=7
q=s.x
x=10
return B.e(q.A4(0,new A.hOT(s),new A.hOU(s)),$async$We)
case 10:r=e
if(!r){q=s.c
if(q!=null)q.af(y.v).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("Reconhecimento de voz indispon\xedvel neste dispositivo.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s.k(new A.hOV(s))
x=11
return B.e(q.A9(new B.Ne(!1,!0,!1,C.uJ,0,!1,!1,null,null,"pt_PT",null),new A.hOW(s)),$async$We)
case 11:u=2
x=9
break
case 7:u=6
o=t.pop()
if(s.c!=null){s.k(new A.hOX(s))
s.c.af(y.v).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui usar o microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$We,w)},
Wg(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wg=B.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=s.w
f=A.kLh(g.a.a)
e=s.gv()
d=D.fe(e)
if(f.a!=null){m=f.a
m.toString
m=m<=0||d==null||s.Q==null}else m=!0
if(m){s.c.af(y.v).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b('Escreva ou diga um valor, por exemplo "gastei 12 euros no caf\xe9".',null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=s.Q
l=f.b?"income":"expense"
k=f.a
g=C.c.C(g.a.a)
j=f.c.length===0?null:f.c
i=y.w
r=B.R(["p_wallet_id",d,"p_account_id",m,"p_type",l,"p_amount",k,"p_description",g,"p_payee",j,"p_source","voice","p_transaction_date",C.c.W(new B.A(Date.now(),0,!1).aa(),0,10)],i,y.x)
u=4
x=7
return B.e(e.n(0,$.ah(),y.k).bp("create_transaction",r,y.b),$async$Wg)
case 7:B.cgx(e)
if(s.c!=null)s.k(new A.hP1(s,f))
u=2
x=6
break
case 4:u=3
a0=t.pop()
q=B.an(a0)
p=B.d(q).toLowerCase()
x=J.i7(p,"socket")||J.i7(p,"network")||J.i7(p,"failed host")||J.i7(p,"xmlhttprequest")||J.i7(p,"failed to fetch")||J.i7(p,"timeout")?8:9
break
case 8:u=11
x=14
return B.e(B.c2(),$async$Wg)
case 14:o=a3
g=o.hu("finlab_pending_tx")
g=B.E(g==null?C.p:g,i)
n=g
J.aM(n,C.ak.dH(r,null))
x=15
return B.e(o.bA("StringList","finlab_pending_tx",n),$async$Wg)
case 15:if(s.c!=null)s.k(new A.hP2(s))
x=1
break
u=3
x=13
break
case 11:u=10
a1=t.pop()
x=13
break
case 10:x=3
break
case 13:case 9:if(s.c!=null){n=B.d(q)
s.c.af(y.v).f.aD(B.cW(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui lan\xe7ar: "+n,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wg,w)},
D(d){var x,w,v,u,t,s,r=this,q=null,p=r.w,o=A.kLh(p.a.a),n=r.y,m=n?C.u8:C.pW
m=B.a([B.aE(q,C.p,!1,q,!0,C.v,q,B.aF(),p,q,q,q,q,q,2,B.c8(q,C.aP,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"gastei 12 euros no caf\xe9",q,q,q,q,q,!0,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,B.ar(q,!1,q,q,q,q,q,q,q,q,B.aK(m,n?C.aI:q,q,q),q,q,q,q,r.gcwl(),q,q,q,q,q,"Falar",q),q,q,q,q,q),C.D,!0,q,!0,q,!1,q,C.K,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new A.hP5(r),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.z,q,C.E,q,q,q,q),C.aL],y.u)
if(C.c.C(p.a.a).length!==0){p=o.a
if(p==null)p="N\xe3o encontrei o valor."
else{n=o.b?"Entrada":"Despesa"
p=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a6(p))
x=o.c
x=x.length===0?"":" \xb7 "+x
x=n+" de "+p+x
p=x}m.push(B.b(p,q,q,q,q,q,B.v(d).ok.Q,q,q,q))}p=C.b.aH(r.z,new A.hP6(r))?r.Q:q
n=B.a([],y.D)
for(x=r.z,w=x.length,v=y.E,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=J.x(t)
n.push(new B.aT(B.d(s.h(t,"id")),B.b(B.d(s.h(t,"name")),q,q,q,q,q,q,q,q,q),C.U,q,v))}m.push(B.iM(E.lsH,!1,!0,n,new A.hP7(r),q,p,y.w))
m.push(B.cw(!1,C.N,q,C.hR,q,q,C.bz2,q,q,q,r.gcwm(),q,q))
p=r.as
if(p!=null)m.push(new F.dK(p,!1,q,q))
return new D.bo("Lan\xe7ar por voz ou texto",'Diga ou escreva, por exemplo, "gastei 12 euros no caf\xe9" ou "recebi 300 da Paula". Confirme o valor e a conta antes de guardar.',B.H(m,C.t,q,C.i,C.l,0,C.n),q,q)}}
var z=a.updateTypes(["O<~>()"])
A.hP_.prototype={
$1(d){return B.d(J.o(d,"type"))!=="savings"},
$S:2}
A.hP0.prototype={
$0(){var x=this.a,w=x.z=this.b
x.Q=w.length===0?null:B.d(J.o(C.b.hX(w,new A.hOY(),new A.hOZ(w)),"id"))},
$S:0}
A.hOY.prototype={
$1(d){return B.d(J.o(d,"type"))==="bank"},
$S:2}
A.hOZ.prototype={
$0(){return C.b.gK(this.a)},
$S:448}
A.hOS.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hOT.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hOR(x))},
$S:267}
A.hOR.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hOU.prototype={
$1(d){var x
if((d==="done"||d==="notListening")&&this.a.c!=null){x=this.a
x.k(new A.hOQ(x))}},
$S:3}
A.hOQ.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hOV.prototype={
$0(){return this.a.y=!0},
$S:0}
A.hOW.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hOP(x,d))},
$S:263}
A.hOP.prototype={
$0(){var x=this.b.a
x=x.length!==0?C.b.gK(x).a:""
this.a.w.san(0,x)
return x},
$S:0}
A.hOX.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hP1.prototype={
$0(){var x=this.a,w=this.b,v=w.b?"Entrada":"Despesa",u=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a6(w.a))
w=w.c
w=w.length===0?"":" ("+w+")"
x.as=v+" de "+u+w+" lan\xe7ada."
x.w.cz(0,C.bK)},
$S:0}
A.hP2.prototype={
$0(){var x=this.a
x.as="Sem liga\xe7\xe3o: guardei o lan\xe7amento neste dispositivo e envio-o quando houver rede (Est\xfadio 5, In\xedcio)."
x.w.cz(0,C.bK)},
$S:0}
A.hP5.prototype={
$1(d){var x=this.a
return x.k(new A.hP4(x))},
$S:3}
A.hP4.prototype={
$0(){return this.a.as=null},
$S:0}
A.hP6.prototype={
$1(d){return B.d(J.o(d,"id"))===this.a.Q},
$S:2}
A.hP7.prototype={
$1(d){var x=this.a
return x.k(new A.hP3(x,d))},
$S:5}
A.hP3.prototype={
$0(){return this.a.Q=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.b7D.prototype,"gcwl","We",0)
x(w,"gcwm","Wg",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aNb,B.tP)
x(A.b7D,B.uA)
w(B.mM,[A.hP_,A.hOY,A.hOT,A.hOU,A.hOW,A.hP5,A.hP6,A.hP7])
w(B.oY,[A.hP0,A.hOZ,A.hOS,A.hOR,A.hOQ,A.hOV,A.hOP,A.hOX,A.hP1,A.hP2,A.hP4,A.hP3])})()
B.pm(b.typeUniverse,JSON.parse('{"aNb":{"U":[],"q":[],"w":[]},"b7D":{"ac":["aNb"]}}'))
var y=(function rtii(){var x=B.aB
return{E:x("aT<f>"),D:x("P<aT<f>>"),z:x("P<K<f,@>>"),u:x("P<q>"),w:x("f"),k:x("ph"),v:x("yn"),b:x("@"),x:x("au?"),q:x("~")}})();(function constants(){E.aBe=new A.aNb(null)
E.lsH=new B.n("Conta",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["o80r5m0YrEirGZfbwiepyy408Co="]=a.current})($__dart_deferred_initializers__);