((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
kPQ(d){var x,w,v,u,t,s,r=C.c.C(d),q=B.al("(\\d+(?:[.,]\\d{1,2})?)\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1).bf(r)
if(q==null)x=null
else{w=q.b[1]
w.toString
x=B.ae(B.V(w,",","."))}w=B.al("\\b(recebi|ganhei|entrou|entrada|sal\xe1rio|salario|reembolso)\\b",!1,!1,!1,!1)
v=w.b.test(r)
u=B.al("\\b(?:no|na|nos|nas|em|num|numa|\xe0|ao|da|do|de|para)\\s+([^\\d\u20ac]+?)\\s*$",!1,!1,!1,!1).bf(r)
w=u==null?null:u.b[1]
t=C.c.C(w==null?"":w)
if(t.length===0){w=B.al("\\d+(?:[.,]\\d{1,2})?\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1)
w=B.V(r,w,"")
s=B.al("\\b(gastei|paguei|comprei|recebi|ganhei)\\b",!1,!1,!1,!1)
t=C.c.C(B.V(w,s,""))}return new B.c4V(x,v,t)},
aNT:function aNT(d){this.a=d},
b8t:function b8t(d,e,f){var _=this
_.w=d
_.x=e
_.y=!1
_.z=f
_.as=_.Q=null
_.d=$
_.c=_.a=null},
hRD:function hRD(){},
hRE:function hRE(d,e){this.a=d
this.b=e},
hRB:function hRB(){},
hRC:function hRC(d){this.a=d},
hRv:function hRv(d){this.a=d},
hRw:function hRw(d){this.a=d},
hRu:function hRu(d){this.a=d},
hRx:function hRx(d){this.a=d},
hRt:function hRt(d){this.a=d},
hRy:function hRy(d){this.a=d},
hRz:function hRz(d){this.a=d},
hRs:function hRs(d,e){this.a=d
this.b=e},
hRA:function hRA(d){this.a=d},
hRF:function hRF(d,e){this.a=d
this.b=e},
hRG:function hRG(d){this.a=d},
hRJ:function hRJ(d){this.a=d},
hRI:function hRI(d){this.a=d},
hRK:function hRK(d){this.a=d},
hRL:function hRL(d){this.a=d},
hRH:function hRH(d,e){this.a=d
this.b=e}},E,D
J=c[1]
B=c[0]
C=c[2]
F=c[39]
A=a.updateHolder(c[21],A)
E=c[63]
D=c[40]
A.aNT.prototype={
N(){return new A.b8t(new B.Z(C.N,$.a2()),$.Z9(),B.a([],y.z))}}
A.b8t.prototype={
ap(){this.az()
this.G7()},
F(){this.x.b5(0)
var x=this.w
x.p3$=$.a2()
x.p2$=0
this.ai()},
G7(){var x=0,w=B.m(y.q),v,u=this,t,s,r,q,p
var $async$G7=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:r=u.gv()
q=D.fe(r)
if(q==null){x=1
break}r=r.n(0,$.ag(),y.k).H("accounts").ar(0,"id, name, type").O("wallet_id",q)
p=D
x=3
return B.e(B.b5(r.al(r.ak("deleted_at","is.null")),r.$ti.c).O("status","active").bD(0,"name"),$async$G7)
case 3:r=p.bO(e)
t=B.T(r).j("M<1>")
s=B.E(new B.M(r,new A.hRD(),t),t.j("F.E"))
if(u.c!=null)u.k(new A.hRE(u,s))
case 1:return B.k(v,w)}})
return B.l($async$G7,w)},
Wo(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o
var $async$Wo=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=s.y?3:4
break
case 3:x=5
return B.e(s.x.e0(0),$async$Wo)
case 5:if(s.c!=null)s.k(new A.hRv(s))
x=1
break
case 4:u=7
q=s.x
x=10
return B.e(q.A6(0,new A.hRw(s),new A.hRx(s)),$async$Wo)
case 10:r=e
if(!r){q=s.c
if(q!=null)q.af(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("Reconhecimento de voz indispon\xedvel neste dispositivo.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s.k(new A.hRy(s))
x=11
return B.e(q.Ab(new B.Nq(!1,!0,!1,C.uQ,0,!1,!1,null,null,"pt_PT",null),new A.hRz(s)),$async$Wo)
case 11:u=2
x=9
break
case 7:u=6
o=t.pop()
if(s.c!=null){s.k(new A.hRA(s))
s.c.af(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui usar o microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wo,w)},
Wq(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wq=B.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=s.w
f=A.kPQ(g.a.a)
e=s.gv()
d=D.fe(e)
if(f.a!=null){m=f.a
m.toString
m=m<=0||d==null||s.Q==null}else m=!0
if(m){s.c.af(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b('Escreva ou diga um valor, por exemplo "gastei 12 euros no caf\xe9".',null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=s.Q
l=f.b?"income":"expense"
k=f.a
g=C.c.C(g.a.a)
j=f.c.length===0?null:f.c
i=y.w
r=B.R(["p_wallet_id",d,"p_account_id",m,"p_type",l,"p_amount",k,"p_description",g,"p_payee",j,"p_source","voice","p_transaction_date",C.c.W(new B.B(Date.now(),0,!1).aa(),0,10)],i,y.x)
u=4
x=7
return B.e(e.n(0,$.ag(),y.k).bp("create_transaction",r,y.b),$async$Wq)
case 7:B.chL(e)
if(s.c!=null)s.k(new A.hRF(s,f))
u=2
x=6
break
case 4:u=3
a0=t.pop()
q=B.am(a0)
p=B.d(q).toLowerCase()
x=J.i8(p,"socket")||J.i8(p,"network")||J.i8(p,"failed host")||J.i8(p,"xmlhttprequest")||J.i8(p,"failed to fetch")||J.i8(p,"timeout")?8:9
break
case 8:u=11
x=14
return B.e(B.c3(),$async$Wq)
case 14:o=a3
g=o.hv("finlab_pending_tx")
g=B.E(g==null?C.p:g,i)
n=g
J.aN(n,C.ai.dG(r,null))
x=15
return B.e(o.bA("StringList","finlab_pending_tx",n),$async$Wq)
case 15:if(s.c!=null)s.k(new A.hRG(s))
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
s.c.af(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui lan\xe7ar: "+n,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wq,w)},
D(d){var x,w,v,u,t,s,r=this,q=null,p=r.w,o=A.kPQ(p.a.a),n=r.y,m=n?C.ud:C.pZ
m=B.a([B.aE(q,C.p,!1,q,!0,C.v,q,B.aF(),p,q,q,q,q,q,2,B.c9(q,C.aQ,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"gastei 12 euros no caf\xe9",q,q,q,q,q,!0,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,B.ar(q,!1,q,q,q,q,q,q,q,q,B.aJ(m,n?C.aK:q,q,q),q,q,q,q,r.gcxE(),q,q,q,q,q,"Falar",q),q,q,q,q,q),C.D,!0,q,!0,q,!1,q,C.K,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new A.hRJ(r),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.B,q,C.E,q,q,q,q),C.aN],y.u)
if(C.c.C(p.a.a).length!==0){p=o.a
if(p==null)p="N\xe3o encontrei o valor."
else{n=o.b?"Entrada":"Despesa"
p=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(p))
x=o.c
x=x.length===0?"":" \xb7 "+x
x=n+" de "+p+x
p=x}m.push(B.b(p,q,q,q,q,q,B.u(d).ok.Q,q,q,q))}p=C.b.aH(r.z,new A.hRK(r))?r.Q:q
n=B.a([],y.D)
for(x=r.z,w=x.length,v=y.E,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=J.x(t)
n.push(new B.aT(B.d(s.h(t,"id")),B.b(B.d(s.h(t,"name")),q,q,q,q,q,q,q,q,q),C.U,q,v))}m.push(B.iB(E.luH,!1,!0,n,new A.hRL(r),q,p,y.w))
m.push(B.cv(!1,C.M,q,C.hU,q,q,C.bzq,q,q,q,r.gcxF(),q,q))
p=r.as
if(p!=null)m.push(new F.dM(p,!1,q,q))
return new D.bp("Lan\xe7ar por voz ou texto",'Diga ou escreva, por exemplo, "gastei 12 euros no caf\xe9" ou "recebi 300 da Paula". Confirme o valor e a conta antes de guardar.',B.G(m,C.t,q,C.i,C.l,0,C.n),q,q)}}
var z=a.updateTypes(["O<~>()"])
A.hRD.prototype={
$1(d){return B.d(J.o(d,"type"))!=="savings"},
$S:2}
A.hRE.prototype={
$0(){var x=this.a,w=x.z=this.b
x.Q=w.length===0?null:B.d(J.o(C.b.hY(w,new A.hRB(),new A.hRC(w)),"id"))},
$S:0}
A.hRB.prototype={
$1(d){return B.d(J.o(d,"type"))==="bank"},
$S:2}
A.hRC.prototype={
$0(){return C.b.gK(this.a)},
$S:465}
A.hRv.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRw.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hRu(x))},
$S:253}
A.hRu.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRx.prototype={
$1(d){var x
if((d==="done"||d==="notListening")&&this.a.c!=null){x=this.a
x.k(new A.hRt(x))}},
$S:3}
A.hRt.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRy.prototype={
$0(){return this.a.y=!0},
$S:0}
A.hRz.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hRs(x,d))},
$S:252}
A.hRs.prototype={
$0(){var x=this.b.a
x=x.length!==0?C.b.gK(x).a:""
this.a.w.san(0,x)
return x},
$S:0}
A.hRA.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRF.prototype={
$0(){var x=this.a,w=this.b,v=w.b?"Entrada":"Despesa",u=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(w.a))
w=w.c
w=w.length===0?"":" ("+w+")"
x.as=v+" de "+u+w+" lan\xe7ada."
x.w.cv(0,C.bJ)},
$S:0}
A.hRG.prototype={
$0(){var x=this.a
x.as="Sem liga\xe7\xe3o: guardei o lan\xe7amento neste dispositivo e envio-o quando houver rede (Est\xfadio 5, In\xedcio)."
x.w.cv(0,C.bJ)},
$S:0}
A.hRJ.prototype={
$1(d){var x=this.a
return x.k(new A.hRI(x))},
$S:3}
A.hRI.prototype={
$0(){return this.a.as=null},
$S:0}
A.hRK.prototype={
$1(d){return B.d(J.o(d,"id"))===this.a.Q},
$S:2}
A.hRL.prototype={
$1(d){var x=this.a
return x.k(new A.hRH(x,d))},
$S:5}
A.hRH.prototype={
$0(){return this.a.Q=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.b8t.prototype,"gcxE","Wo",0)
x(w,"gcxF","Wq",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aNT,B.tY)
x(A.b8t,B.uI)
w(B.mN,[A.hRD,A.hRB,A.hRw,A.hRx,A.hRz,A.hRJ,A.hRK,A.hRL])
w(B.p1,[A.hRE,A.hRC,A.hRv,A.hRu,A.hRt,A.hRy,A.hRs,A.hRA,A.hRF,A.hRG,A.hRI,A.hRH])})()
B.pr(b.typeUniverse,JSON.parse('{"aNT":{"U":[],"q":[],"w":[]},"b8t":{"ac":["aNT"]}}'))
var y=(function rtii(){var x=B.aB
return{E:x("aT<f>"),D:x("P<aT<f>>"),z:x("P<J<f,@>>"),u:x("P<q>"),w:x("f"),k:x("pl"),v:x("yv"),b:x("@"),x:x("at?"),q:x("~")}})();(function constants(){E.aBw=new A.aNT(null)
E.luH=new B.n("Conta",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["WvK+2tznyHL3WFs/H411dFh3xVM="]=a.current})($__dart_deferred_initializers__);