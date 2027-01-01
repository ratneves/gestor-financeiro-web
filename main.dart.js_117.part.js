((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,E,C={
kNM(d){var x="0",w=$.a4()
return new C.hbQ(d,new A.Z(B.N,w),new A.Z(new A.ai("14",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai("21",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai("40",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),A.a([],y.L))},
lh_(){return new C.a1R(null)},
hbQ:function hbQ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=!0
_.at=p},
i41:function i41(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
a1R:function a1R(d){this.a=d},
b6p:function b6p(d,e,f,g,h){var _=this
_.w=d
_.x=e
_.y=f
_.z=1
_.Q=0
_.as=1
_.at=!1
_.ax=g
_.ay=h
_.d=$
_.c=_.a=null},
heA:function heA(){},
hez:function hez(d){this.a=d},
her:function her(){},
heq:function heq(){},
hev:function hev(d){this.a=d},
hew:function hew(d,e){this.a=d
this.b=e},
heu:function heu(d,e){this.a=d
this.b=e},
hex:function hex(d,e,f){this.a=d
this.b=e
this.c=f},
het:function het(d,e){this.a=d
this.b=e},
hey:function hey(d,e,f){this.a=d
this.b=e
this.c=f},
hes:function hes(d,e){this.a=d
this.b=e},
heE:function heE(){},
heF:function heF(){},
heC:function heC(d){this.a=d},
heD:function heD(d){this.a=d},
heB:function heB(d,e){this.a=d
this.b=e}},F,D
J=c[1]
A=c[0]
B=c[2]
G=c[39]
E=c[38]
C=a.updateHolder(c[15],C)
F=c[86]
D=c[40]
C.hbQ.prototype={
gdi9(){var x,w,v,u=this,t=A.a([u.b,u.c,u.d,u.e,u.f,u.r,u.w,u.x,u.y,u.z,u.Q],y.B)
for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v)t.push(x[v].b)
return t},
F(){var x,w,v,u
for(x=this.gdi9(),w=x.length,v=0;v<w;++v){u=x[v]
u.p3$=$.a4()
u.p2$=0}},
gaE(d){return this.a}}
C.i41.prototype={
gIO(){var x=this
return x.a+x.f-x.r-x.w},
gAB(){var x=this.y+this.x
return x<=0?0:this.gIO()/x}}
C.a1R.prototype={
O(){var x=C.kNM("Emprego atual"),w=C.kNM("Nova proposta"),v=A.a([],y.t),u=$.a4(),t=Date.now()
return new C.b6p(x,w,v,new A.Z(new A.ai("0",B.G,B.F),u),new A.Z(new A.ai(""+A.z(new A.B(t,0,!1)),B.G,B.F),u))}}
C.b6p.prototype={
ap(){this.az()
this.Kb()},
F(){var x,w,v=this
v.w.F()
v.x.F()
x=v.ax
w=$.a4()
x.p3$=w
x.p2$=0
x=v.ay
x.p3$=w
x.p2$=0
v.aj()},
cZX(){return this.k(new C.heA())},
Kb(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$Kb=A.i(function(a7,a8){if(a7===1){u.push(a8)
x=v}for(;;)switch(x){case 0:a1=t.gv()
a2=y.F
a3=a1.n(0,$.ag(),a2)
v=3
j=a3.H("employments").aX(0)
j=A.b5(j.al(j.ak("deleted_at","is.null")),j.$ti.c)
a5=D
x=6
return A.d(A.b5(j.al(j.ak("ended_on","is.null")),j.$ti.c).bE(0,"started_on",!1).cN(1),$async$Kb)
case 6:s=a5.bO(a8)
x=J.aK(s)!==0?7:8
break
case 7:r=J.ha(s)
j=t.w
j.b.san(0,""+B.e.a_(D.a7(J.o(r,"gross_monthly"))))
j.d.san(0,A.e(D.a7(J.o(r,"meal_allowance_daily"))))
j.as=B.c.u(A.e(J.o(r,"meal_type")),"cart")||J.o(r,"meal_type")==null
i=B.c.u(A.e(J.o(r,"holiday_subsidy")),"duod")&&B.c.u(A.e(J.o(r,"christmas_subsidy")),"duod")?"12":"14"
j.c.san(0,i)
i=D.a7(J.o(r,"hours_week"))>0?B.e.a_(D.a7(J.o(r,"hours_week"))):40
j.z.san(0,""+i)
i=a3.H("employment_benefits").aX(0).N("employment_id",J.o(r,"id"))
a5=D
x=9
return A.d(A.b5(i.al(i.ak("deleted_at","is.null")),i.$ti.c),$async$Kb)
case 9:q=a5.bO(a8)
for(i=q,h=i.length,j=j.at,g=0;g<i.length;i.length===h||(0,A.t)(i),++g){p=i[g]
f=A.e(J.o(p,"name"))
e=J.o(p,"yearly_value")
if(!(typeof e=="number")){e=A.ae(A.e(e==null?"":e))
if(e==null)e=0}e=B.e.a_(e)
j.push(new A.p(f,new A.Z(new A.ai(""+e,B.G,B.F),$.a4())))}case 8:j=a3.H("employment_offers").aX(0)
a5=D
x=10
return A.d(A.b5(j.al(j.ak("deleted_at","is.null")),j.$ti.c).bE(0,"received_on",!1),$async$Kb)
case 10:t.y=a5.bO(a8)
a2=a1.n(0,$.ag(),a2).gaw().e.a
o=a2==null?null:a2.r
x=o!=null?11:12
break
case 11:n=D.fe(a1)
x=n!=null?13:14
break
case 13:a1=y.N
a2=y.C
j=y.f
a5=A
a6=j
x=15
return A.d(a3.bp("finlab_tax",A.R(["p_wallet_id",n],a1,a2),a2),$async$Kb)
case 15:m=a5.bf(a6.a(a8),a1,a2)
a5=A
a6=j
x=16
return A.d(a3.bp("finlab_credit",A.R(["p_wallet_id",n],a1,a2),a2),$async$Kb)
case 16:l=a5.bf(a6.a(a8),a1,a2)
t.Q=D.a7(J.o(l,"monthly_debt"))
k=D.a7(J.o(m,"payslips"))
if(k>0&&D.a7(J.o(m,"gross_ytd"))>0){a1=D.a7(J.o(m,"gross_ytd"))
a2=D.a7(J.o(m,"irs_ytd"))/k*12
d=t.bpE(a1/k*12,D.a7(J.o(m,"ss_ytd"))/k*12)
if(d>100&&a2>100)t.z=B.e.ah(a2/d,0.6,1.5)}case 14:case 12:v=1
x=5
break
case 3:v=2
a4=u.pop()
x=5
break
case 2:x=1
break
case 5:if(t.c!=null)t.k(new C.hez(t))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Kb,w)},
bpE(d,e){return Math.max(0,A.Tg(Math.max(0,d-A.aIm(d,e,4104)),B.mt)-250)},
czQ(d){var x,w="months_paid",v="meal_type",u="benefits_yearly",t=this.x,s=J.x(d)
t.b.san(0,""+B.e.a_(D.a7(s.h(d,"gross_monthly"))))
x=D.a7(s.h(d,w))>0?B.e.a_(D.a7(s.h(d,w))):14
t.c.san(0,""+x)
t.d.san(0,A.e(D.a7(s.h(d,"meal_daily"))))
t.as=B.c.u(A.e(s.h(d,v)),"cart")||s.h(d,v)==null
t.r.san(0,""+B.e.a_(D.a7(s.h(d,"remote_days"))))
t.x.san(0,""+B.e.a_(D.a7(s.h(d,"commute_minutes"))))
if(D.a7(s.h(d,u))>0){t=t.at
B.b.am(t)
s=B.e.a_(D.a7(s.h(d,u)))
t.push(new A.p("Benef\xedcios da proposta",new A.Z(new A.ai(""+s,B.G,B.F),$.a4())))}this.k(new C.her())},
boE(d){var x,w,v,u,t,s=E.bU(d.b),r=d.c,q=E.bU(r)===0?14:E.bU(r),p=s*q+E.bU(d.f)*this.as,o=p*0.11,n=this.bpE(p,o)*this.z,m=d.as?10.2:6.15
r=d.d
x=d.e
w=E.bU(r)*E.bU(x)*11-Math.max(0,E.bU(r)-m)*E.bU(x)*11*(A.kVK(Math.max(0,p-A.aIm(p,o,4104)))+0.11)
x=d.r
v=Math.max(0,5-E.bU(x))*46
r=E.bU(d.w)
u=E.bU(d.y)
x=E.bU(x)
t=E.bU(d.x)
return new C.i41(p-o-n+w,p,n,o,w,B.b.I(d.at,0,new C.heq(),y.i),v*(r*2*0.36+u),x*46*2,v*t*2/60,E.bU(d.z)*46)},
boC(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=e?"Escolha uma proposta guardada ou preencha \xe0 m\xe3o.":"Preenchido com o seu emprego atual. Pode ajustar.",k=y.p,j=A.a([],k)
if(e&&n.y.length!==0){x=A.a([],y.z)
for(w=n.y,v=w.length,u=y.A,t=0;t<w.length;w.length===v||(0,A.t)(w),++t){s=w[t]
r=J.x(s)
q=A.e(r.h(s,"company"))
r=r.h(s,"role")
x.push(new A.aT(s,A.b(q+" \xb7 "+A.e(r==null?"":r),m,m,m,m,m,m,m,m,m),B.U,m,u))}j.push(A.ix(F.kLz,!1,!0,x,new C.hev(n),m,m,y.P))}x=n.gbsn()
j.push(A.bc(B.T,A.a([new E.cM("Bruto mensal",d.b,"\u20ac",x,m,m),new E.cM("Meses pagos",d.c,m,x,110,m),new E.cM("Refei\xe7\xe3o/dia",d.d,"\u20ac",x,130,m),new E.cM("Dias de refei\xe7\xe3o/m\xeas",d.e,m,x,150,m),new E.cM("B\xf3nus anual (bruto)",d.f,"\u20ac",x,170,m),new E.cM("Teletrabalho dias/sem.",d.r,m,x,160,m),new E.cM("Dist\xe2ncia (ida)",d.w,"km",x,130,m),new E.cM("Tempo (ida)",d.x,"min",x,130,m),new E.cM("Estacionamento/passe por dia",d.y,"\u20ac",x,190,m),new E.cM("Horas por semana",d.z,m,x,140,m),new E.cM("Custo de mudar (\xfanico)",d.Q,"\u20ac",x,170,m)],k),B.X,B.O,8,8))
j.push(A.dR(B.H,!0,m,new C.hew(n,d),m,F.l1o,F.lhj,d.as))
j.push(F.lcQ)
for(w=d.at,v=w.length,t=0;t<w.length;w.length===v||(0,A.t)(w),++t){p=w[t]
j.push(A.a5(A.a([new A.cw(1,B.ao,A.b(p.a,m,m,m,m,m,m,m,m,m),m),new E.cM("\u20ac/ano",p.b,m,x,110,m),new A.di(m,m,m,m,m,B.h_,m,m,m,m,m,m,new C.hex(n,d,p),m,m,!1,"Remover",m,m,m,m,m,B.aU,m)],k),B.o,B.i,B.l,0,m))}k=A.a([],k)
for(t=0;t<6;++t){o=F.hsv[t]
k.push(A.eH(m,A.b(o,m,m,m,m,m,m,m,m,m),new C.hey(n,d,o),m))}j.push(A.bc(B.T,k,B.X,B.O,0,6))
return new D.br(d.a,l,A.G(j,B.t,m,B.i,B.l,0,B.n),m,m)},
cMC(d){return this.boC(d,!1)},
D(c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9="\u2022\u2022\u2022\u2022"
if(!b7.at)return A.aC(A.aG(b8,b8,b8,b8,b8,b8,b8,b8,b8,F.bBD),b8,B.aC,b8,b8)
x=b7.w
w=b7.boE(x)
v=b7.x
u=b7.boE(v)
t=E.bU(v.b)>0
s=u.a
r=s/12
q=w.a
p=q/12
o=r-p
n=s-q
m=u.gIO()/12-w.gIO()/12
l=u.gIO()-w.gIO()
k=E.bU(v.Q)
j=m>0?k/m:b8
i=p<=0?0:100*b7.Q/p
h=r<=0?0:100*b7.Q/r
g=new C.heE()
f=new C.heF()
if(!t)e="Preencha a nova proposta para ver a compara\xe7\xe3o."
else{d=o>=0?"Ganha":"Perde"
a0=$.bx()
a1=a0.a?b9:$.aD().m(D.a7(Math.abs(o)))
a2=a0.a?b9:$.aD().m(D.a7(Math.abs(n)))
a3=A.e(f.$1(m))
a4=A.e(f.$1(l))
a5=u.gAB()>w.gAB()?"O valor por hora real sobe":"O valor por hora real desce"
a6=w.gAB()
a6=a0.a?b9:$.dE().m(D.a7(a6))
a7=u.gAB()
a0=a0.a?b9:$.dE().m(D.a7(a7))
e=d+" "+a1+" l\xedquidos por m\xeas na conta ("+a2+" por ano). Contando benef\xedcios, desloca\xe7\xe3o e teletrabalho, a diferen\xe7a real \xe9 "+a3+" por m\xeas ("+a4+" por ano). "+a5+" de "+a6+" para "+a0+"."}d=A.aG(b8,b8,b8,b8,b8,b8,b8,b8,b8,F.bBD)
x=b7.cMC(x)
v=b7.boC(v,!0)
a0=b7.gbsn()
a1=y.p
a0=A.G(A.a([A.bc(B.T,A.a([new E.cM("Dias de f\xe9rias por gozar",b7.ax,b8,a0,170,b8),new E.cM("Meses trabalhados este ano",b7.ay,b8,a0,190,b8)],a1),B.X,B.O,8,8),B.q,new A.cs(new C.heC(b7),b8)],a1),B.t,b8,B.i,B.l,0,B.n)
a2=y.i
a2=A.hr(!1,b8,new C.heD(b7),F.h7g,A.d3([b7.as],a2),!0,a2)
a3=g.$4$delta("","Atual","Proposta","Diferen\xe7a")
a4=$.bx()
a5=a4.a?b9:$.aD().m(D.a7(w.b))
a5=g.$3("Bruto anual",a5,a4.a?b9:$.aD().m(D.a7(u.b)))
a6=a4.a?b9:$.aD().m(D.a7(w.d))
a6=g.$3("Seguran\xe7a Social",a6,a4.a?b9:$.aD().m(D.a7(u.d)))
a7=a4.a?b9:$.aD().m(D.a7(w.c))
a7=g.$3("IRS (estimado)",a7,a4.a?b9:$.aD().m(D.a7(u.c)))
a8=a4.a?b9:$.aD().m(D.a7(w.e))
a8=g.$3("Refei\xe7\xe3o (l\xedquida)",a8,a4.a?b9:$.aD().m(D.a7(u.e)))
p=a4.a?b9:$.aD().m(D.a7(p))
r=a4.a?b9:$.aD().m(D.a7(r))
a9=t?f.$1(o):b8
a9=g.$5$delta$good("L\xedquido mensal",p,r,a9,o>=0)
r=a4.a?b9:$.aD().m(D.a7(q))
s=a4.a?b9:$.aD().m(D.a7(s))
q=t?f.$1(n):b8
q=g.$5$delta$good("L\xedquido anual",r,s,q,n>=0)
s=w.f
r=a4.a?b9:$.aD().m(D.a7(s))
p=u.f
b0=a4.a?b9:$.aD().m(D.a7(p))
b1=t?f.$1(p-s):b8
s=g.$5$delta$good("Benef\xedcios (il\xedquidos)",r,b0,b1,p>=s)
p=w.r
r=a4.a?b9:$.aD().m(D.a7(p))
b0=u.r
b1=a4.a?b9:$.aD().m(D.a7(b0))
b2=t?f.$1(p-b0):b8
p=g.$5$delta$good("Desloca\xe7\xe3o","-"+r,"-"+b1,b2,b0<=p)
r=a4.a?b9:$.aD().m(D.a7(w.w))
b0=a4.a?b9:$.aD().m(D.a7(u.w))
b0=g.$3("Teletrabalho (casa)","-"+r,"-"+b0)
r=w.gIO()
r=a4.a?b9:$.aD().m(D.a7(r/12))
b1=u.gIO()
b1=a4.a?b9:$.aD().m(D.a7(b1/12))
b2=t?f.$1(m):b8
b2=g.$5$delta$good("Valor real mensal",r,b1,b2,m>=0)
b1=w.gIO()
r=a4.a?b9:$.aD().m(D.a7(b1))
b1=u.gIO()
b1=a4.a?b9:$.aD().m(D.a7(b1))
f=t?f.$1(l):b8
f=g.$5$delta$good("Valor real anual",r,b1,f,l>=0)
b1=w.x
r=B.e.a_(b1)
b3=u.x
b4=B.e.a_(b3)
b5=t?""+B.e.a_(b3-b1)+" h":b8
b1=g.$5$delta$good("Tempo de viagem",""+r+" h/ano",""+b4+" h/ano",b5,b3<=b1)
b3=w.gAB()
r=a4.a?b9:$.dE().m(D.a7(b3))
b3=u.gAB()
b3=a4.a?b9:$.dE().m(D.a7(b3))
if(t){b4=u.gAB()-w.gAB()>=0?"+":""
b5=u.gAB()
b6=w.gAB()
b4+=a4.a?b9:$.dE().m(D.a7(b5-b6))}else b4=b8
b4=A.a([a3,B.rv,a5,a6,a7,a8,B.rv,a9,q,B.rv,s,p,b0,B.rv,b2,f,B.rv,b1,g.$5$delta$good("Valor por hora real",r,b3,b4,u.gAB()>=w.gAB())],a1)
if(b7.Q>0){s=$.kZ()
r=s.m(D.a7(i))
q=s.m(D.a7(h))
if(t){p=h-i
f=p>=0?"+":""
p=f+s.m(p)+" pp"
s=p}else s=b8
b4.push(g.$5$delta$good("Peso das presta\xe7\xf5es",r+" %",q+" %",s,h<=i))}s=A.G(b4,B.o,b8,B.i,B.l,0,B.n)
r=A.a([A.b(e,b8,b8,b8,b8,b8,b8,b8,b8,b8)],a1)
if(t&&k>0){q=j==null
if(q)p="Com este custo de mudar ("+(a4.a?b9:$.aD().m(D.a7(k)))+") a mudan\xe7a nunca se paga."
else{p=a4.a?b9:$.aD().m(D.a7(k))
p="Os "+p+" de custo \xfanico pagam-se em "+B.e.f5(j)+" meses."}r.push(new G.dM(p,q,b8,b8))}if(t&&b7.Q>0&&h>35)r.push(new G.dM("Com esta proposta as presta\xe7\xf5es pesam "+($.kZ().m(D.a7(h))+" %")+" do l\xedquido, acima dos 35 % saud\xe1veis.",!0,b8,b8))
return A.aC(d,b8,A.aM(A.a([F.ddr,x,v,new D.br("O que recebe e o que perde ao sair",'Ao terminar o contrato, o empregador paga as f\xe9rias por gozar e os subs\xeddios proporcionais ao tempo trabalhado este ano. Se j\xe1 os recebe em duod\xe9cimos, n\xe3o h\xe1 nada a mais. Some o que perde (antiguidade, benef\xedcios) ao "Custo de mudar" da proposta.',a0,b8,b8),new D.br("Cen\xe1rio do b\xf3nus","Aplica-se ao b\xf3nus anual dos dois empregos.",a2,b8,b8),new D.br("Compara\xe7\xe3o","L\xedquido \xe9 o que entra na conta. Valor real soma os benef\xedcios e tira desloca\xe7\xe3o e teletrabalho.",s,b8,b8),new D.br("Conclus\xe3o",b8,A.G(r,B.t,b8,B.i,B.l,0,B.n),b8,b8)],a1),b8,b8,B.B,b8,B.A,!1),b8,b8)}}
var z=a.updateTypes(["~()"])
C.heA.prototype={
$0(){},
$S:0}
C.hez.prototype={
$0(){return this.a.at=!0},
$S:0}
C.her.prototype={
$0(){},
$S:0}
C.heq.prototype={
$2(d,e){return d+E.bU(e.b)},
$S:5646}
C.hev.prototype={
$1(d){if(d!=null)this.a.czQ(d)},
$S:5647}
C.hew.prototype={
$1(d){return this.a.k(new C.heu(this.b,d))},
$S:4}
C.heu.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.hex.prototype={
$0(){return this.a.k(new C.het(this.b,this.c))},
$S:0}
C.het.prototype={
$0(){return B.b.V(this.a.at,this.b)},
$S:0}
C.hey.prototype={
$0(){return this.a.k(new C.hes(this.b,this.c))},
$S:0}
C.hes.prototype={
$0(){return this.a.at.push(new A.p(this.b,new A.Z(new A.ai("0",B.G,B.F),$.a4())))},
$S:0}
C.heE.prototype={
$5$delta$good(d,e,f,g,h){var x=null,w=A.af(A.b(d,x,x,x,x,x,x,x,x,x),4),v=A.af(A.b(e,x,x,x,x,x,x,B.eq,x,x),3),u=A.af(A.b(f,x,x,x,x,x,x,B.eq,x,x),3),t=g==null,s=t?"":g
if(t)t=x
else t=h?B.ag:B.aL
return new A.D(B.bS,A.a5(A.a([w,v,u,A.af(A.b(s,x,x,x,x,x,A.bp(x,x,t,x,x,x,x,x,x,x,x,x,x,x,B.bH,x,x,!0,x,x,x,x,x,x,x,x),B.eq,x,x),3)],y.p),B.o,B.i,B.l,0,x),x)},
$3(d,e,f){return this.$5$delta$good(d,e,f,null,!0)},
$4$delta(d,e,f,g){return this.$5$delta$good(d,e,f,g,!0)},
$S:5648}
C.heF.prototype={
$1(d){var x=d>=0?"+":""
return x+($.bx().a?"\u2022\u2022\u2022\u2022":$.aD().m(D.a7(d)))},
$S:135}
C.heC.prototype={
$1(d){var x,w=null,v="\u2022\u2022\u2022\u2022",u=this.a,t=u.w,s=E.bU(t.b),r=E.bU(t.c)===12,q=s/22*E.bU(u.ax),p=r?0:s*E.bU(u.ay)/12*2
u=$.bx()
t=A.b("F\xe9rias por gozar: "+(u.a?v:$.aD().m(D.a7(q)))+" (bruto)",w,w,w,w,w,w,w,w,w)
if(r)x="j\xe1 recebe em duod\xe9cimos"
else x=u.a?v:$.aD().m(D.a7(p))
x=A.b("Subs\xeddios proporcionais (f\xe9rias e Natal): "+x+" (bruto)",w,w,w,w,w,w,w,w,w)
return A.G(A.a([t,x,A.b("Total a receber ao sair: "+(u.a?v:$.aD().m(D.a7(q+p)))+" (bruto), antes de impostos",w,w,w,w,w,w,w,w,w),F.kQm],y.p),B.t,w,B.i,B.l,0,B.n)},
$S:105}
C.heD.prototype={
$1(d){var x=this.a
return x.k(new C.heB(x,d))},
$S:5649}
C.heB.prototype={
$0(){var x=this.b
return this.a.as=x.gK(x)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.b6p.prototype,"gbsn","cZX",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.at,[C.hbQ,C.i41])
w(C.a1R,A.u2)
w(C.b6p,A.uO)
x(A.p8,[C.heA,C.hez,C.her,C.heu,C.hex,C.het,C.hey,C.hes,C.heB])
w(C.heq,A.qY)
x(A.mQ,[C.hev,C.hew,C.heE,C.heF,C.heC,C.heD])})()
A.px(b.typeUniverse,JSON.parse('{"a1R":{"T":[],"q":[],"w":[]},"b6p":{"ac":["a1R"]}}'))
var y=(function rtii(){var x=A.aB
return{Z:x("cP<C>"),A:x("aT<J<f,@>>"),z:x("P<aT<J<f,@>>>"),t:x("P<J<f,@>>"),L:x("P<+(f,Z)>"),B:x("P<Z>"),p:x("P<q>"),P:x("J<f,@>"),f:x("J<@,@>"),N:x("f"),F:x("pr"),i:x("C"),C:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
F.ddr=new G.dM("Estimativa com os escal\xf5es de IRS de 2026 e 11 % de Seguran\xe7a Social, corrigida pela reten\xe7\xe3o real do seu emprego atual. Valores para orienta\xe7\xe3o; confirme com o recibo da nova empresa.",!1,B.ja,null)
F.kIq=new A.n("Pessimista",null,null,null,null,null,null,null,null,null,null)
F.bPg=new A.cP(0,null,F.kIq,y.Z)
F.kLM=new A.n("Base",null,null,null,null,null,null,null,null,null,null)
F.bPC=new A.cP(1,null,F.kLM,y.Z)
F.l85=new A.n("Otimista",null,null,null,null,null,null,null,null,null,null)
F.bPY=new A.cP(1.5,null,F.l85,y.Z)
F.h7g=x([F.bPg,F.bPC,F.bPY],A.aB("P<cP<C>>"))
F.hsv=x(["Seguro de sa\xfade","Carro da empresa","Telem\xf3vel","Fundo de pens\xf5es/PPR","Forma\xe7\xe3o","Outro"],A.aB("P<f>"))
F.kLz=new A.n("Usar uma proposta guardada",null,null,null,null,null,null,null,null,null,null)
F.kQm=new A.n("Per\xedodo experimental: no novo emprego pode terminar o contrato sem indemniza\xe7\xe3o. Leve isso em conta ao decidir.",null,B.al,null,null,null,null,null,null,null,null)
F.l1o=new A.n("Cart\xe3o isenta at\xe9 10,20 \u20ac/dia; em dinheiro, 6,15 \u20ac/dia",null,null,null,null,null,null,null,null,null,null)
F.lcQ=new A.n("Benef\xedcios que n\xe3o entram na conta (por ano)",null,null,null,null,null,null,null,null,null,null)
F.bBD=new A.n("Comparar emprego",null,null,null,null,null,null,null,null,null,null)
F.lhj=new A.n("Subs\xeddio de refei\xe7\xe3o em cart\xe3o",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["mHrkSOQSapT/xbJqsNxqOAK03KU="]=a.current})($__dart_deferred_initializers__);