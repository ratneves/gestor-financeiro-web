((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
la2(){return new B.a_v(null)},
a_v:function a_v(d){this.a=d},
bRH:function bRH(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
eWU:function eWU(d,e,f){this.a=d
this.b=e
this.c=f},
eWX:function eWX(d,e,f){this.a=d
this.b=e
this.c=f},
eWV:function eWV(d){this.a=d},
eWW:function eWW(){}},E,D,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
E=c[67]
D=c[40]
F=c[37]
B.a_v.prototype={
O(){var x=y.k
return new B.bRH(A.a([],x),A.a([],x))}}
B.bRH.prototype={
ap(){this.az()
this.rW()},
rW(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q,p
var $async$rW=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.gv()
p=D.fe(q)
if(p==null){x=1
break}t=q.n(0,$.ag(),y.j)
q=t.H("finlab_allowances").aq(0,"*, finlab_allowance_entries(*)").N("wallet_id",p)
x=3
return A.d(A.b5(q.al(q.ak("deleted_at","is.null")),q.$ti.c),$async$rW)
case 3:s=e
q=t.H("goals").aq(0,"name, target_amount, current_amount, deadline").N("wallet_id",p)
x=4
return A.d(A.b5(q.al(q.ak("deleted_at","is.null")),q.$ti.c).N("completed",!1).dEX(0,"deadline",!1),$async$rW)
case 4:r=e
if(u.c!=null)u.k(new B.eWU(u,s,r))
case 1:return A.k(v,w)}})
return A.l($async$rW,w)},
D(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="current_amount",j="target_amount",i=new A.B(Date.now(),0,!1),h=A.aG(l,l,l,l,l,l,l,l,l,E.lba),g=y.e,f=A.a([],g)
for(x=m.w,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v)f.push(new A.cs(new B.eWX(x[v],i,d),l))
if(m.w.length===0)f.push(E.j3i)
g=A.a([],g)
for(x=m.x,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v){u=x[v]
t=J.x(u)
s=A.e(t.h(u,"name"))
r=t.h(u,k)
if(!(typeof r=="number")){r=A.ae(A.e(r==null?"":r))
if(r==null)r=0}q=t.h(u,j)
if(!(typeof q=="number")){q=A.ae(A.e(q==null?"":q))
if(q==null)q=0}q=Math.max(q,1)
p=t.h(u,k)
o=$.bx()
if(o.a)p="\u2022\u2022\u2022\u2022"
else{n=$.aD()
if(!(typeof p=="number")){p=A.ae(A.e(p==null?"":p))
if(p==null)p=0}p=n.m(p)}t=t.h(u,j)
if(o.a)t="\u2022\u2022\u2022\u2022"
else{o=$.aD()
if(!(typeof t=="number")){t=A.ae(A.e(t==null?"":t))
if(t==null)t=0}t=o.m(t)}g.push(new F.h_(s,r,q,p+" de "+t,C.ag,l))}if(m.x.length===0)g.push(E.lma)
f.push(new D.bq("Metas","O que estamos a juntar",A.G(g,C.o,l,C.i,C.l,0,C.n),l,l))
return A.aC(h,l,F.hL(f),l,l)}}
var z=a.updateTypes(["bq(A)"])
B.eWU.prototype={
$0(){var x=this.a
x.w=D.bO(this.b)
x.x=D.bO(this.c)},
$S:0}
B.eWX.prototype={
$1(d){var x,w,v,u=null,t="\u2022\u2022\u2022\u2022",s=this.a,r=J.x(s),q=D.bO(r.h(s,"finlab_allowance_entries")),p=new A.N(q,new B.eWV(this.b),A.U(q).j("N<1>")).I(0,0,new B.eWW(),y.b),o=D.a7(r.h(s,"monthly_amount")),n=o-p
s=A.e(r.h(s,"person"))
r=$.bx()
q=r.a?t:$.dE().m(D.a7(n))
x=A.u(this.c).ok.c
if(x==null)x=u
else x=x.b4(n<0?C.aL:C.ag)
x=A.b(q,u,u,u,u,u,x,u,u,u)
q=Math.max(o,1)
w=r.a?t:$.dE().m(D.a7(p))
r=r.a?t:$.aD().m(D.a7(o))
v=n<0?C.aL:u
return new D.bq(s,"A tua mesada deste m\xeas",A.G(A.a([x,E.kH4,C.q,new F.h_("Gasto",p,q,w+" de "+r,v,u)],y.e),C.t,u,C.i,C.l,0,C.n),u,u)},
$S:z+0}
B.eWV.prototype={
$1(d){var x=A.bb(A.e(J.o(d,"entry_date"))),w=this.a
return A.v(x)===A.v(w)&&A.z(x)===A.z(w)},
$S:2}
B.eWW.prototype={
$2(d,e){return d+D.a7(J.o(e,"amount"))},
$S:12};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a_v,A.u2)
x(B.bRH,A.uN)
x(B.eWU,A.p8)
w(A.mP,[B.eWX,B.eWV])
x(B.eWW,A.qW)})()
A.px(b.typeUniverse,JSON.parse('{"a_v":{"T":[],"q":[],"w":[]},"bRH":{"ac":["a_v"]}}'))
var y={k:A.aB("P<J<f,@>>"),e:A.aB("P<q>"),j:A.aB("pr"),b:A.aB("C"),f:A.aB("~")};(function constants(){E.kXH=new A.n("Ainda n\xe3o h\xe1 mesadas. Pe\xe7a aos pais para criarem uma.",null,null,null,null,null,null,null,null,null,null)
E.j3i=new A.D(C.B,E.kXH,null)
E.kH4=new A.n("ainda podes gastar",null,null,null,null,null,null,null,null,null,null)
E.lba=new A.n("Modo filho",null,null,null,null,null,null,null,null,null,null)
E.lma=new A.n("Sem metas.",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["D47Pc3fqNd8sKWSURuEySvqd2vU="]=a.current})($__dart_deferred_initializers__);