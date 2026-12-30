((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
kOt(d){var x,w,v,u,t,s,r=C.c.C(d),q=B.al("(\\d+(?:[.,]\\d{1,2})?)\\s*(?:\u20ac|euros?|eur)?",!1,!1,!1,!1).bf(r)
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
t=C.c.C(B.V(w,s,""))}return new B.c4z(x,v,t)},
aNy:function aNy(d){this.a=d},
b86:function b86(d,e,f){var _=this
_.w=d
_.x=e
_.y=!1
_.z=f
_.as=_.Q=null
_.d=$
_.c=_.a=null},
hQT:function hQT(){},
hQU:function hQU(d,e){this.a=d
this.b=e},
hQR:function hQR(){},
hQS:function hQS(d){this.a=d},
hQL:function hQL(d){this.a=d},
hQM:function hQM(d){this.a=d},
hQK:function hQK(d){this.a=d},
hQN:function hQN(d){this.a=d},
hQJ:function hQJ(d){this.a=d},
hQO:function hQO(d){this.a=d},
hQP:function hQP(d){this.a=d},
hQI:function hQI(d,e){this.a=d
this.b=e},
hQQ:function hQQ(d){this.a=d},
hQV:function hQV(d,e){this.a=d
this.b=e},
hQW:function hQW(d){this.a=d},
hQZ:function hQZ(d){this.a=d},
hQY:function hQY(d){this.a=d},
hR_:function hR_(d){this.a=d},
hR0:function hR0(d){this.a=d},
hQX:function hQX(d,e){this.a=d
this.b=e}},E,D
J=c[1]
B=c[0]
C=c[2]
F=c[39]
A=a.updateHolder(c[21],A)
E=c[63]
D=c[40]
A.aNy.prototype={
N(){return new A.b86(new B.Z(C.N,$.a2()),$.Z2(),B.a([],y.z))}}
A.b86.prototype={
ap(){this.az()
this.G3()},
F(){this.x.b4(0)
var x=this.w
x.p3$=$.a2()
x.p2$=0
this.ai()},
G3(){var x=0,w=B.m(y.q),v,u=this,t,s,r,q,p
var $async$G3=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:r=u.gv()
q=D.fe(r)
if(q==null){x=1
break}r=r.n(0,$.ag(),y.k).H("accounts").au(0,"id, name, type").O("wallet_id",q)
p=D
x=3
return B.e(B.b5(r.al(r.ak("deleted_at","is.null")),r.$ti.c).O("status","active").bD(0,"name"),$async$G3)
case 3:r=p.bO(e)
t=B.T(r).j("N<1>")
s=B.E(new B.N(r,new A.hQT(),t),t.j("F.E"))
if(u.c!=null)u.k(new A.hQU(u,s))
case 1:return B.k(v,w)}})
return B.l($async$G3,w)},
Wk(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o
var $async$Wk=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=s.y?3:4
break
case 3:x=5
return B.e(s.x.e0(0),$async$Wk)
case 5:if(s.c!=null)s.k(new A.hQL(s))
x=1
break
case 4:u=7
q=s.x
x=10
return B.e(q.A5(0,new A.hQM(s),new A.hQN(s)),$async$Wk)
case 10:r=e
if(!r){q=s.c
if(q!=null)q.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("Reconhecimento de voz indispon\xedvel neste dispositivo.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s.k(new A.hQO(s))
x=11
return B.e(q.Aa(new B.Nk(!1,!0,!1,C.uP,0,!1,!1,null,null,"pt_PT",null),new A.hQP(s)),$async$Wk)
case 11:u=2
x=9
break
case 7:u=6
o=t.pop()
if(s.c!=null){s.k(new A.hQQ(s))
s.c.af(y.v).f.aD(B.cV(null,null,null,null,null,C.v,null,B.b("N\xe3o consegui usar o microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Wk,w)},
Wm(){var x=0,w=B.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wm=B.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=s.w
f=A.kOt(g.a.a)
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
r=B.R(["p_wallet_id",d,"p_account_id",m,"p_type",l,"p_amount",k,"p_description",g,"p_payee",j,"p_source","voice","p_transaction_date",C.c.W(new B.B(Date.now(),0,!1).aa(),0,10)],i,y.x)
u=4
x=7
return B.e(e.n(0,$.ag(),y.k).bp("create_transaction",r,y.b),$async$Wm)
case 7:B.cho(e)
if(s.c!=null)s.k(new A.hQV(s,f))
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
return B.e(B.c3(),$async$Wm)
case 14:o=a3
g=o.hu("finlab_pending_tx")
g=B.E(g==null?C.p:g,i)
n=g
J.aM(n,C.ai.dG(r,null))
x=15
return B.e(o.bA("StringList","finlab_pending_tx",n),$async$Wm)
case 15:if(s.c!=null)s.k(new A.hQW(s))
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
return B.l($async$Wm,w)},
D(d){var x,w,v,u,t,s,r=this,q=null,p=r.w,o=A.kOt(p.a.a),n=r.y,m=n?C.ub:C.pY
m=B.a([B.aE(q,C.p,!1,q,!0,C.v,q,B.aF(),p,q,q,q,q,q,2,B.c9(q,C.aQ,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"gastei 12 euros no caf\xe9",q,q,q,q,q,!0,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,B.as(q,!1,q,q,q,q,q,q,q,q,B.aK(m,n?C.aJ:q,q,q),q,q,q,q,r.gcxa(),q,q,q,q,q,"Falar",q),q,q,q,q,q),C.D,!0,q,!0,q,!1,q,C.K,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new A.hQZ(r),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.z,q,C.E,q,q,q,q),C.aM],y.u)
if(C.c.C(p.a.a).length!==0){p=o.a
if(p==null)p="N\xe3o encontrei o valor."
else{n=o.b?"Entrada":"Despesa"
p=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(p))
x=o.c
x=x.length===0?"":" \xb7 "+x
x=n+" de "+p+x
p=x}m.push(B.b(p,q,q,q,q,q,B.v(d).ok.Q,q,q,q))}p=C.b.aH(r.z,new A.hR_(r))?r.Q:q
n=B.a([],y.D)
for(x=r.z,w=x.length,v=y.E,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=J.x(t)
n.push(new B.aT(B.d(s.h(t,"id")),B.b(B.d(s.h(t,"name")),q,q,q,q,q,q,q,q,q),C.U,q,v))}m.push(B.iO(E.ltQ,!1,!0,n,new A.hR0(r),q,p,y.w))
m.push(B.cw(!1,C.M,q,C.hU,q,q,C.bzm,q,q,q,r.gcxb(),q,q))
p=r.as
if(p!=null)m.push(new F.dM(p,!1,q,q))
return new D.bp("Lan\xe7ar por voz ou texto",'Diga ou escreva, por exemplo, "gastei 12 euros no caf\xe9" ou "recebi 300 da Paula". Confirme o valor e a conta antes de guardar.',B.G(m,C.t,q,C.i,C.l,0,C.n),q,q)}}
var z=a.updateTypes(["O<~>()"])
A.hQT.prototype={
$1(d){return B.d(J.o(d,"type"))!=="savings"},
$S:2}
A.hQU.prototype={
$0(){var x=this.a,w=x.z=this.b
x.Q=w.length===0?null:B.d(J.o(C.b.hY(w,new A.hQR(),new A.hQS(w)),"id"))},
$S:0}
A.hQR.prototype={
$1(d){return B.d(J.o(d,"type"))==="bank"},
$S:2}
A.hQS.prototype={
$0(){return C.b.gK(this.a)},
$S:453}
A.hQL.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hQM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hQK(x))},
$S:254}
A.hQK.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hQN.prototype={
$1(d){var x
if((d==="done"||d==="notListening")&&this.a.c!=null){x=this.a
x.k(new A.hQJ(x))}},
$S:3}
A.hQJ.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hQO.prototype={
$0(){return this.a.y=!0},
$S:0}
A.hQP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.k(new A.hQI(x,d))},
$S:253}
A.hQI.prototype={
$0(){var x=this.b.a
x=x.length!==0?C.b.gK(x).a:""
this.a.w.san(0,x)
return x},
$S:0}
A.hQQ.prototype={
$0(){return this.a.y=!1},
$S:0}
A.hQV.prototype={
$0(){var x=this.a,w=this.b,v=w.b?"Entrada":"Despesa",u=$.bx().a?"\u2022\u2022\u2022\u2022":$.dE().m(D.a7(w.a))
w=w.c
w=w.length===0?"":" ("+w+")"
x.as=v+" de "+u+w+" lan\xe7ada."
x.w.cw(0,C.bJ)},
$S:0}
A.hQW.prototype={
$0(){var x=this.a
x.as="Sem liga\xe7\xe3o: guardei o lan\xe7amento neste dispositivo e envio-o quando houver rede (Est\xfadio 5, In\xedcio)."
x.w.cw(0,C.bJ)},
$S:0}
A.hQZ.prototype={
$1(d){var x=this.a
return x.k(new A.hQY(x))},
$S:3}
A.hQY.prototype={
$0(){return this.a.as=null},
$S:0}
A.hR_.prototype={
$1(d){return B.d(J.o(d,"id"))===this.a.Q},
$S:2}
A.hR0.prototype={
$1(d){var x=this.a
return x.k(new A.hQX(x,d))},
$S:5}
A.hQX.prototype={
$0(){return this.a.Q=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.b86.prototype,"gcxa","Wk",0)
x(w,"gcxb","Wm",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aNy,B.tX)
x(A.b86,B.uG)
w(B.mN,[A.hQT,A.hQR,A.hQM,A.hQN,A.hQP,A.hQZ,A.hR_,A.hR0])
w(B.p0,[A.hQU,A.hQS,A.hQL,A.hQK,A.hQJ,A.hQO,A.hQI,A.hQQ,A.hQV,A.hQW,A.hQY,A.hQX])})()
B.pq(b.typeUniverse,JSON.parse('{"aNy":{"U":[],"q":[],"w":[]},"b86":{"ac":["aNy"]}}'))
var y=(function rtii(){var x=B.aB
return{E:x("aT<f>"),D:x("P<aT<f>>"),z:x("P<J<f,@>>"),u:x("P<q>"),w:x("f"),k:x("pk"),v:x("ys"),b:x("@"),x:x("at?"),q:x("~")}})();(function constants(){E.aBs=new A.aNy(null)
E.ltQ=new B.n("Conta",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["ye7ggK/4j/A3c0kMTTZtl4je958="]=a.current})($__dart_deferred_initializers__);