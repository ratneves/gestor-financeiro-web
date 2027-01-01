((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={k_t:function k_t(){},bDo:function bDo(d){this.a=d},dDn:function dDn(d){this.a=d},dDq:function dDq(){},dDp:function dDp(){},dDo:function dDo(d){this.a=d},dDm:function dDm(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
E=c[40]
B=a.updateHolder(c[19],B)
D=c[43]
B.bDo.prototype={
ai(d,e){var x=null,w=A.ar(x,!1,x,x,x,x,x,x,x,x,C.cr,x,x,x,x,new B.dDn(e),x,x,x,x,x,"Atualizar concentra\xe7\xe3o",x)
return new E.bq("Concentra\xe7\xe3o por ativo","Avisa quando um ativo representa mais de 25 % das posi\xe7\xf5es com lotes registados. Exige pre\xe7os v\xe1lidos na moeda da carteira, com at\xe9 7 dias de antiguidade. N\xe3o inclui ativos sem lotes, dinheiro ou im\xf3veis e n\xe3o executa transa\xe7\xf5es.",A.bl(e.p($.kB7(),y.b),new B.dDo(d),new B.dDp(),new B.dDq(),!1,!0,!1,y.P,y.l),w,x)}}
var z=a.updateTypes([])
B.k_t.prototype={
$1(d){return this.bW5(d)},
bW5(d){var x=0,w=A.m(y.P),v,u,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:d.p($.FG(),y.k)
if(d.p($.TF(),y.y)){v=A.R(["complete",!1,"reason","Demonstra\xe7\xe3o \u2014 sem posi\xe7\xf5es reais.","items",[]],y.N,y.z)
x=1
break}u=d.p($.aO(),y.D)
t=d.p($.fE(),y.g)
if(u==null||t==null){v=A.R(["complete",!1,"reason","Selecione uma carteira.","items",[]],y.N,y.z)
x=1
break}s=d.p($.ag(),y.A)
r=y.N
q=y.z
x=3
return A.d(s.bp("finlab_portfolio_concentration",A.R(["p_wallet_id",u.a],r,q),q),$async$$1)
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
$S:101}
B.dDn.prototype={
$0(){var x=this.a,w=$.kB7()
if(x.e==null)A.W(A.ab('Cannot use "ref" after the widget was disposed.'))
x.gaf().a7(w)
return null},
$S:0}
B.dDq.prototype={
$0(){return C.c6},
$S:72}
B.dDp.prototype={
$2(d,e){return D.llO},
$S:43}
B.dDo.prototype={
$1(d){var x,w,v,u,t,s,r,q="complete",p=null,o="percentage",n=J.x(d),m=E.bO(n.h(d,"items")),l=A.zd("0.0000","pt_PT"),k=y.p,j=A.a([],k)
if(!J.H(n.h(d,q),!0)){x=n.h(d,"reason")
j.push(A.b(A.e(x==null?"Concentra\xe7\xe3o por confirmar.":x),p,p,p,p,p,p,p,p,p))}else C.b.B(j,A.a([A.b(J.H(n.h(d,"has_alert"),!0)?"Aten\xe7\xe3o: h\xe1 ativos acima de 25 %.":"Nenhum ativo excede 25 % nas posi\xe7\xf5es e cota\xe7\xf5es analisadas.",p,p,p,p,p,p,p,p,p),A.b("Limite de antiguidade: "+A.e(n.h(d,"max_age_days"))+" dias. An\xe1lise em "+A.e(n.h(d,"as_of"))+".",p,p,p,p,p,p,p,p,p)],k))
for(x=m.length,w=0;w<m.length;m.length===x||(0,A.t)(m),++w){v=m[w]
u=J.x(v)
t=A.a([A.b(A.e(u.h(v,"symbol"))+" \xb7 "+A.e(u.h(v,"name")),p,p,p,p,p,p,p,p,p)],k)
if(J.H(n.h(d,q),!0)&&typeof u.h(v,o)=="number"){s=l.m(u.h(v,o))
r=J.H(u.h(v,"alert"),!0)?" \xb7 acima do limite":""
t.push(A.b(s+" %"+r,p,p,p,p,p,p,p,p,p))}s=u.h(v,"price_date")
s=A.e(s==null?"data por confirmar":s)
u=u.h(v,"currency")
t.push(A.b("Cota\xe7\xe3o de "+s+" \xb7 "+A.e(u==null?"moeda por confirmar":u),p,p,p,p,p,p,p,p,p))
j.push(new A.D(C.mU,A.G(t,C.t,p,C.i,C.l,0,C.n),p))}j.push(D.laW)
j.push(A.am(!1,D.leB,p,p,!0,p,p,new B.dDm(this.a),p,p))
return A.G(j,C.t,p,C.i,C.l,0,C.n)},
$S:102}
B.dDm.prototype={
$0(){return A.ao(this.a).a0("/investments/recommendations",null,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.mP,[B.k_t,B.dDo])
w(B.bDo,A.BP)
x(A.p8,[B.dDn,B.dDq,B.dDm])
w(B.dDp,A.qW)})()
A.px(b.typeUniverse,JSON.parse('{"bDo":{"T":[],"q":[],"w":[]}}'))
var y=(function rtii(){var x=A.aB
return{b:x("aZ<J<f,@>>"),k:x("B"),p:x("P<q>"),P:x("J<f,@>"),f:x("J<@,@>"),N:x("f"),A:x("pr"),l:x("q"),y:x("Q"),z:x("@"),X:x("at?"),g:x("yp?"),D:x("i2?")}})();(function constants(){D.bpn=new B.bDo(null)
D.laW=new A.n("Percentagens estimadas sobre os lotes registados; o patrim\xf3nio completo pode ser diferente. N\xe3o \xe9 uma recomenda\xe7\xe3o de compra ou venda.",null,null,null,null,null,null,null,null,null,null)
D.leB=new A.n("Conferir posi\xe7\xf5es e cota\xe7\xf5es",null,null,null,null,null,null,null,null,null,null)
D.llO=new A.n("N\xe3o foi poss\xedvel confirmar a concentra\xe7\xe3o. Atualize para tentar novamente.",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"mjk","kB7",()=>C.a2.$1$1(new B.k_t(),y.P))})()};
(a=>{a["EP0BjE+h7bFlBJynwASbLefKddE="]=a.current})($__dart_deferred_initializers__);