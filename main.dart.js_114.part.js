((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
kZJ(){return new B.a_6(null)},
a_6:function a_6(d){this.a=d},
bQc:function bQc(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
eSL:function eSL(d,e,f){this.a=d
this.b=e
this.c=f},
eSO:function eSO(d,e,f){this.a=d
this.b=e
this.c=f},
eSM:function eSM(d){this.a=d},
eSN:function eSN(){}},E,D,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
E=c[67]
D=c[40]
F=c[37]
B.a_6.prototype={
N(){var x=y.k
return new B.bQc(A.a([],x),A.a([],x))}}
B.bQc.prototype={
ap(){this.aw()
this.rV()},
rV(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q,p
var $async$rV=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.gv()
p=D.fe(q)
if(p==null){x=1
break}t=q.n(0,$.ah(),y.j)
q=t.H("finlab_allowances").au(0,"*, finlab_allowance_entries(*)").O("wallet_id",p)
x=3
return A.e(A.b5(q.ak(q.al("deleted_at","is.null")),q.$ti.c),$async$rV)
case 3:s=e
q=t.H("goals").au(0,"name, target_amount, current_amount, deadline").O("wallet_id",p)
x=4
return A.e(A.b5(q.ak(q.al("deleted_at","is.null")),q.$ti.c).O("completed",!1).dBZ(0,"deadline",!1),$async$rV)
case 4:r=e
if(u.c!=null)u.k(new B.eSL(u,s,r))
case 1:return A.k(v,w)}})
return A.l($async$rV,w)},
D(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="current_amount",j="target_amount",i=new A.A(Date.now(),0,!1),h=A.aG(l,l,l,l,l,l,l,l,l,E.l7z),g=y.e,f=A.a([],g)
for(x=m.w,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v)f.push(new A.cq(new B.eSO(x[v],i,d),l))
if(m.w.length===0)f.push(E.j0H)
g=A.a([],g)
for(x=m.x,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v){u=x[v]
t=J.x(u)
s=A.d(t.h(u,"name"))
r=t.h(u,k)
if(!(typeof r=="number")){r=A.ae(A.d(r==null?"":r))
if(r==null)r=0}q=t.h(u,j)
if(!(typeof q=="number")){q=A.ae(A.d(q==null?"":q))
if(q==null)q=0}q=Math.max(q,1)
p=t.h(u,k)
o=$.bx()
if(o.a)p="\u2022\u2022\u2022\u2022"
else{n=$.aC()
if(!(typeof p=="number")){p=A.ae(A.d(p==null?"":p))
if(p==null)p=0}p=n.m(p)}t=t.h(u,j)
if(o.a)t="\u2022\u2022\u2022\u2022"
else{o=$.aC()
if(!(typeof t=="number")){t=A.ae(A.d(t==null?"":t))
if(t==null)t=0}t=o.m(t)}g.push(new F.fV(s,r,q,p+" de "+t,C.ai,l))}if(m.x.length===0)g.push(E.liu)
f.push(new D.bo("Metas","O que estamos a juntar",A.H(g,C.o,l,C.i,C.l,0,C.n),l,l))
return A.aD(h,l,F.hK(f),l,l)}}
var z=a.updateTypes(["bo(B)"])
B.eSL.prototype={
$0(){var x=this.a
x.w=D.bN(this.b)
x.x=D.bN(this.c)},
$S:0}
B.eSO.prototype={
$1(d){var x,w,v,u=null,t="\u2022\u2022\u2022\u2022",s=this.a,r=J.x(s),q=D.bN(r.h(s,"finlab_allowance_entries")),p=new A.N(q,new B.eSM(this.b),A.T(q).j("N<1>")).I(0,0,new B.eSN(),y.b),o=D.a6(r.h(s,"monthly_amount")),n=o-p
s=A.d(r.h(s,"person"))
r=$.bx()
q=r.a?t:$.dE().m(D.a6(n))
x=A.v(this.c).ok.c
if(x==null)x=u
else x=x.b7(n<0?C.aH:C.ai)
x=A.b(q,u,u,u,u,u,x,u,u,u)
q=Math.max(o,1)
w=r.a?t:$.dE().m(D.a6(p))
r=r.a?t:$.aC().m(D.a6(o))
v=n<0?C.aH:u
return new D.bo(s,"A tua mesada deste m\xeas",A.H(A.a([x,E.kDS,C.q,new F.fV("Gasto",p,q,w+" de "+r,v,u)],y.e),C.t,u,C.i,C.l,0,C.n),u,u)},
$S:z+0}
B.eSM.prototype={
$1(d){var x=A.ba(A.d(J.o(d,"entry_date"))),w=this.a
return A.u(x)===A.u(w)&&A.z(x)===A.z(w)},
$S:2}
B.eSN.prototype={
$2(d,e){return d+D.a6(J.o(e,"amount"))},
$S:11};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a_6,A.tO)
x(B.bQc,A.uz)
x(B.eSL,A.oX)
w(A.mM,[B.eSO,B.eSM])
x(B.eSN,A.qL)})()
A.pl(b.typeUniverse,JSON.parse('{"a_6":{"U":[],"q":[],"w":[]},"bQc":{"ac":["a_6"]}}'))
var y={k:A.aB("P<K<f,@>>"),e:A.aB("P<q>"),j:A.aB("pg"),b:A.aB("C"),f:A.aB("~")};(function constants(){E.kUk=new A.n("Ainda n\xe3o h\xe1 mesadas. Pe\xe7a aos pais para criarem uma.",null,null,null,null,null,null,null,null,null,null)
E.j0H=new A.D(C.C,E.kUk,null)
E.kDS=new A.n("ainda podes gastar",null,null,null,null,null,null,null,null,null,null)
E.l7z=new A.n("Modo filho",null,null,null,null,null,null,null,null,null,null)
E.liu=new A.n("Sem metas.",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/7QJePx0Jx1s0GAHk63RTyOeAO8="]=a.current})($__dart_deferred_initializers__);