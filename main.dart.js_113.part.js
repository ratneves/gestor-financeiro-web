((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
kP4(d){var x,w,v,u,t,s,r=C.c.C(d),q=B.al("(\\d+(?:[.,]\\d{1,2})?)\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1).bf(r)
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
t=C.c.C(B.V(w,s,""))}return new B.c4H(x,v,t)},
aNE:function aNE(d){this.a=d},
b8f:function b8f(d,e,f){var _=this
_.w=d
_.x=e
_.y=!1
_.z=f
_.as=_.Q=null
_.d=$
_.c=_.a=null},
hRg:function hRg(){},
hRh:function hRh(d,e){this.a=d
this.b=e},
hRe:function hRe(){},
hRf:function hRf(d){this.a=d},
hR8:function hR8(d){this.a=d},
hR9:function hR9(d){this.a=d},
hR7:function hR7(d){this.a=d},
hRa:function hRa(d){this.a=d},
hR6:function hR6(d){this.a=d},
hRb:function hRb(d){this.a=d},
hRc:function hRc(d){this.a=d},
hR5:function hR5(d,e){this.a=d
this.b=e},
hRd:function hRd(d){this.a=d},
hRi:function hRi(d,e){this.a=d
this.b=e},
hRj:function hRj(d){this.a=d},
hRm:function hRm(d){this.a=d},
hRl:function hRl(d){this.a=d},
hRn:function hRn(d){this.a=d},
hRo:function hRo(d){this.a=d},
hRk:function hRk(d,e){this.a=d
this.b=e}},E,D
J=c[1]
B=c[0]
C=c[2]
F=c[39]
A=a.updateHolder(c[21],A)
E=c[63]
D=c[40]
A.aNE.prototype={
N(){return new A.b8f(new B.Z(C.N,$.a2()),$.Z5(),B.a([],y.z))}}
A.b8f.prototype={
ap(){this.az()
this.G4()},
F(){this.x.b4(0)
var x=this.w
x.p3$=$.a2()
x.p2$=0
this.ai()},
G4(){var x=0,w=B.m(y.q),v,u=this,t,s,r,q,p
var $async$G4=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:r=u.gv()
q=D.fe(r)
if(q==null){x=1
break}r=r.n(0,$.ag(),y.k).H("accounts").ar(0,"id, name, type").O("wallet_id",q)
p=D
x=3
return B.e(B.b5(r.al(r.ak("deleted_at","is.null")),r.$ti.c).O("status","active").bD(0,"name"),$async$G4)
case 3:r=p.bO(e)
t=B.T(r).j("N<1>")
s=B.E(new B.N(r,new A.hRg(),t),t.j("F.E"))
if(u.c!=null)u.k(new A.hRh(u,s))
case 1:return B.k(v,w)}})
return B.l($async$G4,w)},
Wl(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o
var $async$Wl=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=s.y?3:4
break
case 3:x=5
return B.e(s.x.e0(0),$async$Wl)
case 5:if(s.c!=null)s.k(new A.hR8(s))
x=1
break
case 4:u=7
q=s.x
x=10
return B.e(q.A5(0,new A.hR9(s),new A.hRa(s)),$async$Wl)
case 10:r=e
if(!r){q=s.c
if(q!=null)q.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("Reconhecimento de voz indispon\xedvel neste dispositivo.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s.k(new A.hRb(s))
x=11
return B.e(q.Aa(new B.Nm(!1,!0,!1,C.uQ,0,!1,!1,null,null,"pt_PT",null),new A.hRc(s)),$async$Wl)
case 11:u=2
x=9
break
case 7:u=6
o=t.pop()
if(s.c!=null){s.k(new A.hRd(s))
s.c.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui usar o microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wl,w)},
Wn(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wn=B.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=s.w
f=A.kP4(g.a.a)
e=s.gv()
d=D.fe(e)
if(f.a!=null){m=f.a
m.toString
m=m<=0||d==null||s.Q==null}else m=!0
if(m){s.c.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b('Escreva ou diga um valor, por exemplo "gastei 12 euros no caf\xe9".',null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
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
return B.e(e.n(0,$.ag(),y.k).bp("create_transaction",r,y.b),$async$Wn)
case 7:B.chw(e)
if(s.c!=null)s.k(new A.hRi(s,f))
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
return B.e(B.c3(),$async$Wn)
case 14:o=a3
g=o.hu("finlab_pending_tx")
g=B.E(g==null?C.p:g,i)
n=g
J.aM(n,C.ai.dG(r,null))
x=15
return B.e(o.bA("StringList","finlab_pending_tx",n),$async$Wn)
case 15:if(s.c!=null)s.k(new A.hRj(s))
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
s.c.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui lan\xe7ar: "+n,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wn,w)},
D(d){var x,w,v,u,t,s,r=this,q=null,p=r.w,o=A.kP4(p.a.a),n=r.y,m=n?C.ud:C.pY
m=B.a([B.aE(q,C.p,!1,q,!0,C.v,q,B.aF(),p,q,q,q,q,q,2,B.c9(q,C.aQ,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"gastei 12 euros no caf\xe9",q,q,q,q,q,!0,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,B.at(q,!1,q,q,q,q,q,q,q,q,B.aK(m,n?C.aJ:q,q,q),q,q,q,q,r.gcxl(),q,q,q,q,q,"Falar",q),q,q,q,q,q),C.D,!0,q,!0,q,!1,q,C.K,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new A.hRm(r),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.z,q,C.E,q,q,q,q),C.aM],y.u)
if(C.c.C(p.a.a).length!==0){p=o.a
if(p==null)p="N\xe3o encontrei o valor."
else{n=o.b?"Entrada":"Despesa"
p=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(p))
x=o.c
x=x.length===0?"":" \xb7 "+x
x=n+" de "+p+x
p=x}m.push(B.b(p,q,q,q,q,q,B.u(d).ok.Q,q,q,q))}p=C.b.aH(r.z,new A.hRn(r))?r.Q:q
n=B.a([],y.D)
for(x=r.z,w=x.length,v=y.E,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=J.x(t)
n.push(new B.aT(B.d(s.h(t,"id")),B.b(B.d(s.h(t,"name")),q,q,q,q,q,q,q,q,q),C.U,q,v))}m.push(B.iF(E.lui,!1,!0,n,new A.hRo(r),q,p,y.w))
m.push(B.cu(!1,C.M,q,C.hU,q,q,C.bzn,q,q,q,r.gcxm(),q,q))
p=r.as
if(p!=null)m.push(new F.dM(p,!1,q,q))
return new D.bp("Lan\xe7ar por voz ou texto",'Diga ou escreva, por exemplo, "gastei 12 euros no caf\xe9" ou "recebi 300 da Paula". Confirme o valor e a conta antes de guardar.',B.G(m,C.t,q,C.i,C.l,0,C.n),q,q)}}
var z=a.updateTypes(["O<~>()"])
A.hRg.prototype={
$1(d){return B.d(J.o(d,"type"))!=="savings"},
$S:2}
A.hRh.prototype={
$0(){var x=this.a,w=x.z=this.b
x.Q=w.length===0?null:B.d(J.o(C.b.hY(w,new A.hRe(),new A.hRf(w)),"id"))},
$S:0}
A.hRe.prototype={
$1(d){return B.d(J.o(d,"type"))==="bank"},
$S:2}
A.hRf.prototype={
$0(){return C.b.gK(this.a)},
$S:453}
A.hR8.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hR9.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hR7(x))},
$S:262}
A.hR7.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRa.prototype={
$1(d){var x
if((d==="done"||d==="notListening")&&this.a.c!=null){x=this.a
x.k(new A.hR6(x))}},
$S:3}
A.hR6.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRb.prototype={
$0(){return this.a.y=!0},
$S:0}
A.hRc.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hR5(x,d))},
$S:267}
A.hR5.prototype={
$0(){var x=this.b.a
x=x.length!==0?C.b.gK(x).a:""
this.a.w.san(0,x)
return x},
$S:0}
A.hRd.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hRi.prototype={
$0(){var x=this.a,w=this.b,v=w.b?"Entrada":"Despesa",u=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(w.a))
w=w.c
w=w.length===0?"":" ("+w+")"
x.as=v+" de "+u+w+" lan\xe7ada."
x.w.cv(0,C.bJ)},
$S:0}
A.hRj.prototype={
$0(){var x=this.a
x.as="Sem liga\xe7\xe3o: guardei o lan\xe7amento neste dispositivo e envio-o quando houver rede (Est\xfadio 5, In\xedcio)."
x.w.cv(0,C.bJ)},
$S:0}
A.hRm.prototype={
$1(d){var x=this.a
return x.k(new A.hRl(x))},
$S:3}
A.hRl.prototype={
$0(){return this.a.as=null},
$S:0}
A.hRn.prototype={
$1(d){return B.d(J.o(d,"id"))===this.a.Q},
$S:2}
A.hRo.prototype={
$1(d){var x=this.a
return x.k(new A.hRk(x,d))},
$S:5}
A.hRk.prototype={
$0(){return this.a.Q=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.b8f.prototype,"gcxl","Wl",0)
x(w,"gcxm","Wn",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aNE,B.tX)
x(A.b8f,B.uH)
w(B.mN,[A.hRg,A.hRe,A.hR9,A.hRa,A.hRc,A.hRm,A.hRn,A.hRo])
w(B.p0,[A.hRh,A.hRf,A.hR8,A.hR7,A.hR6,A.hRb,A.hR5,A.hRd,A.hRi,A.hRj,A.hRl,A.hRk])})()
B.pq(b.typeUniverse,JSON.parse('{"aNE":{"U":[],"q":[],"w":[]},"b8f":{"ac":["aNE"]}}'))
var y=(function rtii(){var x=B.aB
return{E:x("aT<f>"),D:x("P<aT<f>>"),z:x("P<J<f,@>>"),u:x("P<q>"),w:x("f"),k:x("pk"),v:x("yt"),b:x("@"),x:x("as?"),q:x("~")}})();(function constants(){E.aBt=new A.aNE(null)
E.lui=new B.n("Conta",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["EZpM9xaw6YEHsbedqLlxyhg9Zng="]=a.current})($__dart_deferred_initializers__);