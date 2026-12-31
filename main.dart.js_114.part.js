((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
l3g(){return new B.a_k(null)},
a_k:function a_k(d){this.a=d},
bR5:function bR5(d,e){var _=this
_.w=d
_.x=e
_.d=$
_.c=_.a=null},
eUA:function eUA(d,e,f){this.a=d
this.b=e
this.c=f},
eUD:function eUD(d,e,f){this.a=d
this.b=e
this.c=f},
eUB:function eUB(d){this.a=d},
eUC:function eUC(){}},E,D,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
E=c[67]
D=c[40]
F=c[37]
B.a_k.prototype={
N(){var x=y.k
return new B.bR5(A.a([],x),A.a([],x))}}
B.bR5.prototype={
ap(){this.az()
this.rV()},
rV(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q,p
var $async$rV=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.gv()
p=D.fe(q)
if(p==null){x=1
break}t=q.n(0,$.ag(),y.j)
q=t.H("finlab_allowances").ar(0,"*, finlab_allowance_entries(*)").O("wallet_id",p)
x=3
return A.e(A.b5(q.al(q.ak("deleted_at","is.null")),q.$ti.c),$async$rV)
case 3:s=e
q=t.H("goals").ar(0,"name, target_amount, current_amount, deadline").O("wallet_id",p)
x=4
return A.e(A.b5(q.al(q.ak("deleted_at","is.null")),q.$ti.c).O("completed",!1).dDD(0,"deadline",!1),$async$rV)
case 4:r=e
if(u.c!=null)u.k(new B.eUA(u,s,r))
case 1:return A.k(v,w)}})
return A.l($async$rV,w)},
D(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="current_amount",j="target_amount",i=new A.A(Date.now(),0,!1),h=A.aG(l,l,l,l,l,l,l,l,l,E.l9j),g=y.e,f=A.a([],g)
for(x=m.w,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v)f.push(new A.cs(new B.eUD(x[v],i,d),l))
if(m.w.length===0)f.push(E.j1T)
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
if(t==null)t=0}t=o.m(t)}g.push(new F.fV(s,r,q,p+" de "+t,C.ag,l))}if(m.x.length===0)g.push(E.lki)
f.push(new D.bp("Metas","O que estamos a juntar",A.G(g,C.o,l,C.i,C.l,0,C.n),l,l))
return A.aD(h,l,F.hK(f),l,l)}}
var z=a.updateTypes(["bp(B)"])
B.eUA.prototype={
$0(){var x=this.a
x.w=D.bO(this.b)
x.x=D.bO(this.c)},
$S:0}
B.eUD.prototype={
$1(d){var x,w,v,u=null,t="\u2022\u2022\u2022\u2022",s=this.a,r=J.x(s),q=D.bO(r.h(s,"finlab_allowance_entries")),p=new A.N(q,new B.eUB(this.b),A.T(q).j("N<1>")).I(0,0,new B.eUC(),y.b),o=D.a7(r.h(s,"monthly_amount")),n=o-p
s=A.d(r.h(s,"person"))
r=$.bx()
q=r.a?t:$.dE().m(D.a7(n))
x=A.v(this.c).ok.c
if(x==null)x=u
else x=x.b5(n<0?C.aJ:C.ag)
x=A.b(q,u,u,u,u,u,x,u,u,u)
q=Math.max(o,1)
w=r.a?t:$.dE().m(D.a7(p))
r=r.a?t:$.aC().m(D.a7(o))
v=n<0?C.aJ:u
return new D.bp(s,"A tua mesada deste m\xeas",A.G(A.a([x,E.kFq,C.q,new F.fV("Gasto",p,q,w+" de "+r,v,u)],y.e),C.t,u,C.i,C.l,0,C.n),u,u)},
$S:z+0}
B.eUB.prototype={
$1(d){var x=A.ba(A.d(J.o(d,"entry_date"))),w=this.a
return A.u(x)===A.u(w)&&A.z(x)===A.z(w)},
$S:2}
B.eUC.prototype={
$2(d,e){return d+D.a7(J.o(e,"amount"))},
$S:12};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a_k,A.tX)
x(B.bR5,A.uH)
x(B.eUA,A.p0)
w(A.mN,[B.eUD,B.eUB])
x(B.eUC,A.qQ)})()
A.pq(b.typeUniverse,JSON.parse('{"a_k":{"U":[],"q":[],"w":[]},"bR5":{"ac":["a_k"]}}'))
var y={k:A.aB("P<J<f,@>>"),e:A.aB("P<q>"),j:A.aB("pk"),b:A.aB("C"),f:A.aB("~")};(function constants(){E.kVY=new A.n("Ainda n\xe3o h\xe1 mesadas. Pe\xe7a aos pais para criarem uma.",null,null,null,null,null,null,null,null,null,null)
E.j1T=new A.D(C.B,E.kVY,null)
E.kFq=new A.n("ainda podes gastar",null,null,null,null,null,null,null,null,null,null)
E.l9j=new A.n("Modo filho",null,null,null,null,null,null,null,null,null,null)
E.lki=new A.n("Sem metas.",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["VweSnsDbcG4nMG7RzQsAJN/1mWE="]=a.current})($__dart_deferred_initializers__);