((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={jTs:function jTs(){},bCw:function bCw(d){this.a=d},dBQ:function dBQ(d){this.a=d},dBT:function dBT(){},dBS:function dBS(){},dBR:function dBR(d){this.a=d},dBP:function dBP(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
E=c[40]
B=a.updateHolder(c[19],B)
D=c[43]
B.bCw.prototype={
aj(d,e){var x=null,w=A.as(x,!1,x,x,x,x,x,x,x,x,C.cu,x,x,x,x,new B.dBQ(e),x,x,x,x,x,"Atualizar concentra\xe7\xe3o",x)
return new E.bp("Concentra\xe7\xe3o por ativo","Avisa quando um ativo representa mais de 25 % das posi\xe7\xf5es com lotes registados. Exige pre\xe7os v\xe1lidos na moeda da carteira, com at\xe9 7 dias de antiguidade. N\xe3o inclui ativos sem lotes, dinheiro ou im\xf3veis e n\xe3o executa transa\xe7\xf5es.",A.bm(e.p($.ktj(),y.b),new B.dBR(d),new B.dBS(),new B.dBT(),!1,!0,!1,y.P,y.l),w,x)}}
var z=a.updateTypes([])
B.jTs.prototype={
$1(d){return this.bV9(d)},
bV9(d){var x=0,w=A.m(y.P),v,u,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:d.p($.Fr(),y.k)
if(d.p($.Tm(),y.y)){v=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem posi\xe7\xf5es reais.","items",[]],y.N,y.z)
x=1
break}u=d.p($.aQ(),y.D)
t=d.p($.fJ(),y.g)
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
$S:100}
B.dBQ.prototype={
$0(){var x=this.a,w=$.ktj()
if(x.e==null)A.W(A.ab('Cannot use "ref" after the widget was disposed.'))
x.gag().a7(w)
return null},
$S:0}
B.dBT.prototype={
$0(){return C.c4},
$S:72}
B.dBS.prototype={
$2(d,e){return D.lj8},
$S:43}
B.dBR.prototype={
$1(d){var x,w,v,u,t,s,r,q="complete",p=null,o="percentage",n=J.x(d),m=E.bO(n.h(d,"items")),l=A.z7("0.0000","pt_PT"),k=y.p,j=A.a([],k)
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
j.push(new A.D(C.mR,A.G(t,C.t,p,C.i,C.l,0,C.n),p))}j.push(D.l8i)
j.push(A.an(!1,D.lbV,p,p,!0,p,p,new B.dBP(this.a),p,p))
return A.G(j,C.t,p,C.i,C.l,0,C.n)},
$S:101}
B.dBP.prototype={
$0(){return A.ao(this.a).a_("/investments/recommendations",null,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.mN,[B.jTs,B.dBR])
w(B.bCw,A.BH)
x(A.p0,[B.dBQ,B.dBT,B.dBP])
w(B.dBS,A.qQ)})()
A.pq(b.typeUniverse,JSON.parse('{"bCw":{"U":[],"q":[],"w":[]}}'))
var y=(function rtii(){var x=A.aB
return{b:x("aZ<J<f,@>>"),k:x("A"),p:x("P<q>"),P:x("J<f,@>"),f:x("J<@,@>"),N:x("f"),A:x("pk"),l:x("q"),y:x("Q"),z:x("@"),X:x("at?"),g:x("yi?"),D:x("hX?")}})();(function constants(){D.boP=new B.bCw(null)
D.l8i=new A.n("Percentagens estimadas sobre os lotes registados; o patrim\xf3nio completo pode ser diferente. N\xe3o \xe9 uma recomenda\xe7\xe3o de compra ou venda.",null,null,null,null,null,null,null,null,null,null)
D.lbV=new A.n("Conferir posi\xe7\xf5es e cota\xe7\xf5es",null,null,null,null,null,null,null,null,null,null)
D.lj8=new A.n("N\xe3o foi poss\xedvel confirmar a concentra\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"mau","ktj",()=>C.a2.$1$1(new B.jTs(),y.P))})()};
(a=>{a["WVKySlcECVoRJUWiYcde0fmAHA4="]=a.current})($__dart_deferred_initializers__);