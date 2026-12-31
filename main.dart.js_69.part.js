((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={jVj:function jVj(){},bD0:function bD0(d){this.a=d},dCs:function dCs(d){this.a=d},dCv:function dCv(){},dCu:function dCu(){},dCt:function dCt(d){this.a=d},dCr:function dCr(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
E=c[40]
B=a.updateHolder(c[19],B)
D=c[43]
B.bD0.prototype={
aj(d,e){var x=null,w=A.ar(x,!1,x,x,x,x,x,x,x,x,C.cr,x,x,x,x,new B.dCs(e),x,x,x,x,x,"Atualizar concentra\xe7\xe3o",x)
return new E.bp("Concentra\xe7\xe3o por ativo","Avisa quando um ativo representa mais de 25 % das posi\xe7\xf5es com lotes registados. Exige pre\xe7os v\xe1lidos na moeda da carteira, com at\xe9 7 dias de antiguidade. N\xe3o inclui ativos sem lotes, dinheiro ou im\xf3veis e n\xe3o executa transa\xe7\xf5es.",A.bm(e.p($.kvk(),y.b),new B.dCt(d),new B.dCu(),new B.dCv(),!1,!0,!1,y.P,y.l),w,x)}}
var z=a.updateTypes([])
B.jVj.prototype={
$1(d){return this.bVH(d)},
bVH(d){var x=0,w=A.m(y.P),v,u,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:d.p($.Fx(),y.k)
if(d.p($.Tw(),y.y)){v=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem posi\xe7\xf5es reais.","items",[]],y.N,y.z)
x=1
break}u=d.p($.aQ(),y.D)
t=d.p($.fD(),y.g)
if(u==null||t==null){v=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[]],y.N,y.z)
x=1
break}s=d.p($.ag(),y.A)
r=y.N
q=y.z
x=3
return A.e(s.bp("finlab_portfolio_concentration",A.R(["p_wallet_id",u.a],r,q),q),$async$$1)
case 3:p=f
o=s.gaw().e.a
o=o==null?null:o.r
o=o==null?null:o.a
if(o!==t.a)throw A.K(A.ab("A conta mudou."))
v=A.bf(y.f.a(p),r,q)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:98}
B.dCs.prototype={
$0(){var x=this.a,w=$.kvk()
if(x.e==null)A.W(A.ab('Cannot use "ref" after the widget was disposed.'))
x.gag().a7(w)
return null},
$S:0}
B.dCv.prototype={
$0(){return C.c6},
$S:71}
B.dCu.prototype={
$2(d,e){return D.lkj},
$S:43}
B.dCt.prototype={
$1(d){var x,w,v,u,t,s,r,q="complete",p=null,o="percentage",n=J.x(d),m=E.bO(n.h(d,"items")),l=A.za("0.0000","pt_PT"),k=y.p,j=A.a([],k)
if(!J.H(n.h(d,q),!0)){x=n.h(d,"reason")
j.push(A.b(A.d(x==null?"Concentra\xe7\xe3o por confirmar.":x),p,p,p,p,p,p,p,p,p))}else C.b.B(j,A.a([A.b(J.H(n.h(d,"has_alert"),!0)?"Aten\xe7\xe3o: h\xe1 ativos acima de 25 %.":"Nenhum ativo excede 25 % nas posi\xe7\xf5es e cota\xe7\xf5es analisadas.",p,p,p,p,p,p,p,p,p),A.b("Limite de antiguidade: "+A.d(n.h(d,"max_age_days"))+" dias. An\xe1lise em "+A.d(n.h(d,"as_of"))+".",p,p,p,p,p,p,p,p,p)],k))
for(x=m.length,w=0;w<m.length;m.length===x||(0,A.t)(m),++w){v=m[w]
u=J.x(v)
t=A.a([A.b(A.d(u.h(v,"symbol"))+" \xb7 "+A.d(u.h(v,"name")),p,p,p,p,p,p,p,p,p)],k)
if(J.H(n.h(d,q),!0)&&typeof u.h(v,o)=="number"){s=l.m(u.h(v,o))
r=J.H(u.h(v,"alert"),!0)?" \xb7 acima do limite":""
t.push(A.b(s+" %"+r,p,p,p,p,p,p,p,p,p))}s=u.h(v,"price_date")
s=A.d(s==null?"data por confirmar":s)
u=u.h(v,"currency")
t.push(A.b("Cota\xe7\xe3o de "+s+" \xb7 "+A.d(u==null?"moeda por confirmar":u),p,p,p,p,p,p,p,p,p))
j.push(new A.D(C.mT,A.G(t,C.t,p,C.i,C.l,0,C.n),p))}j.push(D.l9r)
j.push(A.an(!1,D.ld5,p,p,!0,p,p,new B.dCr(this.a),p,p))
return A.G(j,C.t,p,C.i,C.l,0,C.n)},
$S:106}
B.dCr.prototype={
$0(){return A.ao(this.a).a0("/investments/recommendations",null,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.mN,[B.jVj,B.dCt])
w(B.bD0,A.BJ)
x(A.p1,[B.dCs,B.dCv,B.dCr])
w(B.dCu,A.qR)})()
A.pr(b.typeUniverse,JSON.parse('{"bD0":{"U":[],"q":[],"w":[]}}'))
var y=(function rtii(){var x=A.aB
return{b:x("aZ<J<f,@>>"),k:x("B"),p:x("P<q>"),P:x("J<f,@>"),f:x("J<@,@>"),N:x("f"),A:x("pl"),l:x("q"),y:x("Q"),z:x("@"),X:x("at?"),g:x("yl?"),D:x("hZ?")}})();(function constants(){D.boW=new B.bD0(null)
D.l9r=new A.n("Percentagens estimadas sobre os lotes registados; o patrim\xf3nio completo pode ser diferente. N\xe3o \xe9 uma recomenda\xe7\xe3o de compra ou venda.",null,null,null,null,null,null,null,null,null,null)
D.ld5=new A.n("Conferir posi\xe7\xf5es e cota\xe7\xf5es",null,null,null,null,null,null,null,null,null,null)
D.lkj=new A.n("N\xe3o foi poss\xedvel confirmar a concentra\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"mcX","kvk",()=>C.a2.$1$1(new B.jVj(),y.P))})()};
(a=>{a["xIVXxIzqhtPMBD4dVMunYnPyN5w="]=a.current})($__dart_deferred_initializers__);