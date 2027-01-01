((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
kVI(d){var x,w,v,u,t,s,r=C.c.C(d),q=B.al("(\\d+(?:[.,]\\d{1,2})?)\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1).bf(r)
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
t=C.c.C(B.V(w,s,""))}return new B.c5r(x,v,t)},
aOb:function aOb(d){this.a=d},
b8O:function b8O(d,e,f){var _=this
_.w=d
_.x=e
_.y=!1
_.z=f
_.as=_.Q=null
_.d=$
_.c=_.a=null},
hUn:function hUn(){},
hUo:function hUo(d,e){this.a=d
this.b=e},
hUl:function hUl(){},
hUm:function hUm(d){this.a=d},
hUf:function hUf(d){this.a=d},
hUg:function hUg(d){this.a=d},
hUe:function hUe(d){this.a=d},
hUh:function hUh(d){this.a=d},
hUd:function hUd(d){this.a=d},
hUi:function hUi(d){this.a=d},
hUj:function hUj(d){this.a=d},
hUc:function hUc(d,e){this.a=d
this.b=e},
hUk:function hUk(d){this.a=d},
hUp:function hUp(d,e){this.a=d
this.b=e},
hUq:function hUq(d){this.a=d},
hUt:function hUt(d){this.a=d},
hUs:function hUs(d){this.a=d},
hUu:function hUu(d){this.a=d},
hUv:function hUv(d){this.a=d},
hUr:function hUr(d,e){this.a=d
this.b=e}},E,D
J=c[1]
B=c[0]
C=c[2]
F=c[39]
A=a.updateHolder(c[21],A)
E=c[63]
D=c[40]
A.aOb.prototype={
O(){return new A.b8O(new B.Z(C.N,$.a3()),$.Zi(),B.a([],y.z))}}
A.b8O.prototype={
ap(){this.az()
this.Ga()},
F(){this.x.b6(0)
var x=this.w
x.p3$=$.a3()
x.p2$=0
this.aj()},
Ga(){var x=0,w=B.m(y.q),v,u=this,t,s,r,q,p
var $async$Ga=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:r=u.gv()
q=D.fe(r)
if(q==null){x=1
break}r=r.n(0,$.ag(),y.k).H("accounts").aq(0,"id, name, type").N("wallet_id",q)
p=D
x=3
return B.d(B.b5(r.al(r.ak("deleted_at","is.null")),r.$ti.c).N("status","active").bD(0,"name"),$async$Ga)
case 3:r=p.bO(e)
t=B.U(r).j("N<1>")
s=B.E(new B.N(r,new A.hUn(),t),t.j("F.E"))
if(u.c!=null)u.k(new A.hUo(u,s))
case 1:return B.k(v,w)}})
return B.l($async$Ga,w)},
Wp(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o
var $async$Wp=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=s.y?3:4
break
case 3:x=5
return B.d(s.x.e0(0),$async$Wp)
case 5:if(s.c!=null)s.k(new A.hUf(s))
x=1
break
case 4:u=7
q=s.x
x=10
return B.d(q.A9(0,new A.hUg(s),new A.hUh(s)),$async$Wp)
case 10:r=e
if(!r){q=s.c
if(q!=null)q.ag(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("Reconhecimento de voz indispon\xedvel neste dispositivo.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s.k(new A.hUi(s))
x=11
return B.d(q.Ae(new B.Ny(!1,!0,!1,C.uU,0,!1,!1,null,null,"pt_PT",null),new A.hUj(s)),$async$Wp)
case 11:u=2
x=9
break
case 7:u=6
o=t.pop()
if(s.c!=null){s.k(new A.hUk(s))
s.c.ag(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui usar o microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wp,w)},
Wr(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wr=B.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=s.w
f=A.kVI(g.a.a)
e=s.gv()
d=D.fe(e)
if(f.a!=null){m=f.a
m.toString
m=m<=0||d==null||s.Q==null}else m=!0
if(m){s.c.ag(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b('Escreva ou diga um valor, por exemplo "gastei 12 euros no caf\xe9".',null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=s.Q
l=f.b?"income":"expense"
k=f.a
g=C.c.C(g.a.a)
j=f.c.length===0?null:f.c
i=y.w
r=B.R(["p_wallet_id",d,"p_account_id",m,"p_type",l,"p_amount",k,"p_description",g,"p_payee",j,"p_source","voice","p_transaction_date",C.c.X(new B.B(Date.now(),0,!1).aa(),0,10)],i,y.x)
u=4
x=7
return B.d(e.n(0,$.ag(),y.k).bp("create_transaction",r,y.b),$async$Wr)
case 7:B.cis(e)
if(s.c!=null)s.k(new A.hUp(s,f))
u=2
x=6
break
case 4:u=3
a0=t.pop()
q=B.an(a0)
p=B.e(q).toLowerCase()
x=J.ic(p,"socket")||J.ic(p,"network")||J.ic(p,"failed host")||J.ic(p,"xmlhttprequest")||J.ic(p,"failed to fetch")||J.ic(p,"timeout")?8:9
break
case 8:u=11
x=14
return B.d(B.c3(),$async$Wr)
case 14:o=a3
g=o.hw("finlab_pending_tx")
g=B.E(g==null?C.p:g,i)
n=g
J.aN(n,C.ai.dG(r,null))
x=15
return B.d(o.bA("StringList","finlab_pending_tx",n),$async$Wr)
case 15:if(s.c!=null)s.k(new A.hUq(s))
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
case 13:case 9:if(s.c!=null){n=B.e(q)
s.c.ag(y.v).f.aD(B.cU(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui lan\xe7ar: "+n,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wr,w)},
D(d){var x,w,v,u,t,s,r=this,q=null,p=r.w,o=A.kVI(p.a.a),n=r.y,m=n?C.ui:C.q2
m=B.a([B.aE(q,C.p,!1,q,!0,C.v,q,B.aF(),p,q,q,q,q,q,2,B.ca(q,C.aQ,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"gastei 12 euros no caf\xe9",q,q,q,q,q,!0,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,B.ar(q,!1,q,q,q,q,q,q,q,q,B.aJ(m,n?C.aL:q,q,q),q,q,q,q,r.gcyh(),q,q,q,q,q,"Falar",q),q,q,q,q,q),C.C,!0,q,!0,q,!1,q,C.K,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new A.hUt(r),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.z,q,C.E,q,q,q,q),C.aN],y.u)
if(C.c.C(p.a.a).length!==0){p=o.a
if(p==null)p="N\xe3o encontrei o valor."
else{n=o.b?"Entrada":"Despesa"
p=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(p))
x=o.c
x=x.length===0?"":" \xb7 "+x
x=n+" de "+p+x
p=x}m.push(B.b(p,q,q,q,q,q,B.u(d).ok.Q,q,q,q))}p=C.b.aH(r.z,new A.hUu(r))?r.Q:q
n=B.a([],y.D)
for(x=r.z,w=x.length,v=y.E,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=J.x(t)
n.push(new B.aT(B.e(s.h(t,"id")),B.b(B.e(s.h(t,"name")),q,q,q,q,q,q,q,q,q),C.U,q,v))}m.push(B.iC(E.lwd,!1,!0,n,new A.hUv(r),q,p,y.w))
m.push(B.ct(!1,C.M,q,C.hV,q,q,C.bzT,q,q,q,r.gcyi(),q,q))
p=r.as
if(p!=null)m.push(new F.dM(p,!1,q,q))
return new D.bq("Lan\xe7ar por voz ou texto",'Diga ou escreva, por exemplo, "gastei 12 euros no caf\xe9" ou "recebi 300 da Paula". Confirme o valor e a conta antes de guardar.',B.G(m,C.t,q,C.i,C.l,0,C.n),q,q)}}
var z=a.updateTypes(["M<~>()"])
A.hUn.prototype={
$1(d){return B.e(J.o(d,"type"))!=="savings"},
$S:2}
A.hUo.prototype={
$0(){var x=this.a,w=x.z=this.b
x.Q=w.length===0?null:B.e(J.o(C.b.hY(w,new A.hUl(),new A.hUm(w)),"id"))},
$S:0}
A.hUl.prototype={
$1(d){return B.e(J.o(d,"type"))==="bank"},
$S:2}
A.hUm.prototype={
$0(){return C.b.gK(this.a)},
$S:420}
A.hUf.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hUg.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hUe(x))},
$S:263}
A.hUe.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hUh.prototype={
$1(d){var x
if((d==="done"||d==="notListening")&&this.a.c!=null){x=this.a
x.k(new A.hUd(x))}},
$S:3}
A.hUd.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hUi.prototype={
$0(){return this.a.y=!0},
$S:0}
A.hUj.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hUc(x,d))},
$S:262}
A.hUc.prototype={
$0(){var x=this.b.a
x=x.length!==0?C.b.gK(x).a:""
this.a.w.san(0,x)
return x},
$S:0}
A.hUk.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hUp.prototype={
$0(){var x=this.a,w=this.b,v=w.b?"Entrada":"Despesa",u=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(w.a))
w=w.c
w=w.length===0?"":" ("+w+")"
x.as=v+" de "+u+w+" lan\xe7ada."
x.w.cv(0,C.bJ)},
$S:0}
A.hUq.prototype={
$0(){var x=this.a
x.as="Sem liga\xe7\xe3o: guardei o lan\xe7amento neste dispositivo e envio-o quando houver rede (Est\xfadio 5, In\xedcio)."
x.w.cv(0,C.bJ)},
$S:0}
A.hUt.prototype={
$1(d){var x=this.a
return x.k(new A.hUs(x))},
$S:3}
A.hUs.prototype={
$0(){return this.a.as=null},
$S:0}
A.hUu.prototype={
$1(d){return B.e(J.o(d,"id"))===this.a.Q},
$S:2}
A.hUv.prototype={
$1(d){var x=this.a
return x.k(new A.hUr(x,d))},
$S:5}
A.hUr.prototype={
$0(){return this.a.Q=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.b8O.prototype,"gcyh","Wp",0)
x(w,"gcyi","Wr",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aOb,B.u2)
x(A.b8O,B.uN)
w(B.mP,[A.hUn,A.hUl,A.hUg,A.hUh,A.hUj,A.hUt,A.hUu,A.hUv])
w(B.p8,[A.hUo,A.hUm,A.hUf,A.hUe,A.hUd,A.hUi,A.hUc,A.hUk,A.hUp,A.hUq,A.hUs,A.hUr])})()
B.px(b.typeUniverse,JSON.parse('{"aOb":{"T":[],"q":[],"w":[]},"b8O":{"ac":["aOb"]}}'))
var y=(function rtii(){var x=B.aB
return{E:x("aT<f>"),D:x("P<aT<f>>"),z:x("P<J<f,@>>"),u:x("P<q>"),w:x("f"),k:x("pr"),v:x("yz"),b:x("@"),x:x("at?"),q:x("~")}})();(function constants(){E.aBO=new A.aOb(null)
E.lwd=new B.n("Conta",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["meZvZLqS5s5OtXAPmqtI23C0sC0="]=a.current})($__dart_deferred_initializers__);