((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,E,C={
kGO(d){var x="0",w=$.a2()
return new C.h98(d,new A.Z(B.N,w),new A.Z(new A.ai("14",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai("21",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),new A.Z(new A.ai("40",B.G,B.F),w),new A.Z(new A.ai(x,B.G,B.F),w),A.a([],y.L))},
l9O(){return new C.a1F(null)},
h98:function h98(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
i0I:function i0I(d,e,f,g,h,i,j,k,l,m){var _=this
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
a1F:function a1F(d){this.a=d},
b5T:function b5T(d,e,f,g,h){var _=this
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
hbT:function hbT(){},
hbS:function hbS(d){this.a=d},
hbK:function hbK(){},
hbJ:function hbJ(){},
hbO:function hbO(d){this.a=d},
hbP:function hbP(d,e){this.a=d
this.b=e},
hbN:function hbN(d,e){this.a=d
this.b=e},
hbQ:function hbQ(d,e,f){this.a=d
this.b=e
this.c=f},
hbM:function hbM(d,e){this.a=d
this.b=e},
hbR:function hbR(d,e,f){this.a=d
this.b=e
this.c=f},
hbL:function hbL(d,e){this.a=d
this.b=e},
hbX:function hbX(){},
hbY:function hbY(){},
hbV:function hbV(d){this.a=d},
hbW:function hbW(d){this.a=d},
hbU:function hbU(d,e){this.a=d
this.b=e}},F,D
J=c[1]
A=c[0]
B=c[2]
G=c[39]
E=c[38]
C=a.updateHolder(c[15],C)
F=c[86]
D=c[40]
C.h98.prototype={
gdh_(){var x,w,v,u=this,t=A.a([u.b,u.c,u.d,u.e,u.f,u.r,u.w,u.x,u.y,u.z,u.Q],y.B)
for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,A.t)(x),++v)t.push(x[v].b)
return t},
F(){var x,w,v,u
for(x=this.gdh_(),w=x.length,v=0;v<w;++v){u=x[v]
u.p3$=$.a2()
u.p2$=0}},
gaE(d){return this.a}}
C.i0I.prototype={
gIJ(){var x=this
return x.a+x.f-x.r-x.w},
gAw(){var x=this.y+this.x
return x<=0?0:this.gIJ()/x}}
C.a1F.prototype={
N(){var x=C.kGO("Emprego atual"),w=C.kGO("Nova proposta"),v=A.a([],y.t),u=$.a2(),t=Date.now()
return new C.b5T(x,w,v,new A.Z(new A.ai("0",B.G,B.F),u),new A.Z(new A.ai(""+A.z(new A.A(t,0,!1)),B.G,B.F),u))}}
C.b5T.prototype={
ap(){this.az()
this.K7()},
F(){var x,w,v=this
v.w.F()
v.x.F()
x=v.ax
w=$.a2()
x.p3$=w
x.p2$=0
x=v.ay
x.p3$=w
x.p2$=0
v.ai()},
cYS(){return this.k(new C.hbT())},
K7(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$K7=A.i(function(a7,a8){if(a7===1){u.push(a8)
x=v}for(;;)switch(x){case 0:a1=t.gv()
a2=y.F
a3=a1.n(0,$.ag(),a2)
v=3
j=a3.H("employments").aZ(0)
j=A.b5(j.al(j.ak("deleted_at","is.null")),j.$ti.c)
a5=D
x=6
return A.e(A.b5(j.al(j.ak("ended_on","is.null")),j.$ti.c).bI(0,"started_on",!1).cN(1),$async$K7)
case 6:s=a5.bO(a8)
x=J.aJ(s)!==0?7:8
break
case 7:r=J.h5(s)
j=t.w
j.b.san(0,""+B.e.a_(D.a7(J.o(r,"gross_monthly"))))
j.d.san(0,A.d(D.a7(J.o(r,"meal_allowance_daily"))))
j.as=B.c.u(A.d(J.o(r,"meal_type")),"cart")||J.o(r,"meal_type")==null
i=B.c.u(A.d(J.o(r,"holiday_subsidy")),"duod")&&B.c.u(A.d(J.o(r,"christmas_subsidy")),"duod")?"12":"14"
j.c.san(0,i)
i=D.a7(J.o(r,"hours_week"))>0?B.e.a_(D.a7(J.o(r,"hours_week"))):40
j.z.san(0,""+i)
i=a3.H("employment_benefits").aZ(0).O("employment_id",J.o(r,"id"))
a5=D
x=9
return A.e(A.b5(i.al(i.ak("deleted_at","is.null")),i.$ti.c),$async$K7)
case 9:q=a5.bO(a8)
for(i=q,h=i.length,j=j.at,g=0;g<i.length;i.length===h||(0,A.t)(i),++g){p=i[g]
f=A.d(J.o(p,"name"))
e=J.o(p,"yearly_value")
if(!(typeof e=="number")){e=A.ae(A.d(e==null?"":e))
if(e==null)e=0}e=B.e.a_(e)
j.push(new A.p(f,new A.Z(new A.ai(""+e,B.G,B.F),$.a2())))}case 8:j=a3.H("employment_offers").aZ(0)
a5=D
x=10
return A.e(A.b5(j.al(j.ak("deleted_at","is.null")),j.$ti.c).bI(0,"received_on",!1),$async$K7)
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
return A.e(a3.bp("finlab_tax",A.R(["p_wallet_id",n],a1,a2),a2),$async$K7)
case 15:m=a5.bf(a6.a(a8),a1,a2)
a5=A
a6=j
x=16
return A.e(a3.bp("finlab_credit",A.R(["p_wallet_id",n],a1,a2),a2),$async$K7)
case 16:l=a5.bf(a6.a(a8),a1,a2)
t.Q=D.a7(J.o(l,"monthly_debt"))
k=D.a7(J.o(m,"payslips"))
if(k>0&&D.a7(J.o(m,"gross_ytd"))>0){a1=D.a7(J.o(m,"gross_ytd"))
a2=D.a7(J.o(m,"irs_ytd"))/k*12
d=t.bpf(a1/k*12,D.a7(J.o(m,"ss_ytd"))/k*12)
if(d>100&&a2>100)t.z=B.e.ah(a2/d,0.6,1.5)}case 14:case 12:v=1
x=5
break
case 3:v=2
a4=u.pop()
x=5
break
case 2:x=1
break
case 5:if(t.c!=null)t.k(new C.hbS(t))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$K7,w)},
bpf(d,e){return Math.max(0,A.T2(Math.max(0,d-A.aHQ(d,e,4104)),B.mj)-250)},
cyQ(d){var x,w="months_paid",v="meal_type",u="benefits_yearly",t=this.x,s=J.x(d)
t.b.san(0,""+B.e.a_(D.a7(s.h(d,"gross_monthly"))))
x=D.a7(s.h(d,w))>0?B.e.a_(D.a7(s.h(d,w))):14
t.c.san(0,""+x)
t.d.san(0,A.d(D.a7(s.h(d,"meal_daily"))))
t.as=B.c.u(A.d(s.h(d,v)),"cart")||s.h(d,v)==null
t.r.san(0,""+B.e.a_(D.a7(s.h(d,"remote_days"))))
t.x.san(0,""+B.e.a_(D.a7(s.h(d,"commute_minutes"))))
if(D.a7(s.h(d,u))>0){t=t.at
B.b.am(t)
s=B.e.a_(D.a7(s.h(d,u)))
t.push(new A.p("Benef\xedcios da proposta",new A.Z(new A.ai(""+s,B.G,B.F),$.a2())))}this.k(new C.hbK())},
bof(d){var x,w,v,u,t,s=E.bT(d.b),r=d.c,q=E.bT(r)===0?14:E.bT(r),p=s*q+E.bT(d.f)*this.as,o=p*0.11,n=this.bpf(p,o)*this.z,m=d.as?10.2:6.15
r=d.d
x=d.e
w=E.bT(r)*E.bT(x)*11-Math.max(0,E.bT(r)-m)*E.bT(x)*11*(A.kOK(Math.max(0,p-A.aHQ(p,o,4104)))+0.11)
x=d.r
v=Math.max(0,5-E.bT(x))*46
r=E.bT(d.w)
u=E.bT(d.y)
x=E.bT(x)
t=E.bT(d.x)
return new C.i0I(p-o-n+w,p,n,o,w,B.b.I(d.at,0,new C.hbJ(),y.i),v*(r*2*0.36+u),x*46*2,v*t*2/60,E.bT(d.z)*46)},
bod(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=e?"Escolha uma proposta guardada ou preencha \xe0 m\xe3o.":"Preenchido com o seu emprego atual. Pode ajustar.",k=y.p,j=A.a([],k)
if(e&&n.y.length!==0){x=A.a([],y.z)
for(w=n.y,v=w.length,u=y.A,t=0;t<w.length;w.length===v||(0,A.t)(w),++t){s=w[t]
r=J.x(s)
q=A.d(r.h(s,"company"))
r=r.h(s,"role")
x.push(new A.aT(s,A.b(q+" \xb7 "+A.d(r==null?"":r),m,m,m,m,m,m,m,m,m),B.U,m,u))}j.push(A.iF(F.kJN,!1,!0,x,new C.hbO(n),m,m,y.P))}x=n.gbrZ()
j.push(A.bd(B.T,A.a([new E.cL("Bruto mensal",d.b,"\u20ac",x,m,m),new E.cL("Meses pagos",d.c,m,x,110,m),new E.cL("Refei\xe7\xe3o/dia",d.d,"\u20ac",x,130,m),new E.cL("Dias de refei\xe7\xe3o/m\xeas",d.e,m,x,150,m),new E.cL("B\xf3nus anual (bruto)",d.f,"\u20ac",x,170,m),new E.cL("Teletrabalho dias/sem.",d.r,m,x,160,m),new E.cL("Dist\xe2ncia (ida)",d.w,"km",x,130,m),new E.cL("Tempo (ida)",d.x,"min",x,130,m),new E.cL("Estacionamento/passe por dia",d.y,"\u20ac",x,190,m),new E.cL("Horas por semana",d.z,m,x,140,m),new E.cL("Custo de mudar (\xfanico)",d.Q,"\u20ac",x,170,m)],k),B.X,B.O,8,8))
j.push(A.dR(B.H,!0,m,new C.hbP(n,d),m,F.l_x,F.lfs,d.as))
j.push(F.laW)
for(w=d.at,v=w.length,t=0;t<w.length;w.length===v||(0,A.t)(w),++t){p=w[t]
j.push(A.a6(A.a([new A.cJ(1,B.au,A.b(p.a,m,m,m,m,m,m,m,m,m),m),new E.cL("\u20ac/ano",p.b,m,x,110,m),new A.di(m,m,m,m,m,B.fT,m,m,m,m,m,m,new C.hbQ(n,d,p),m,m,!1,"Remover",m,m,m,m,m,B.aT,m)],k),B.o,B.i,B.l,0,m))}k=A.a([],k)
for(t=0;t<6;++t){o=F.hr3[t]
k.push(A.eG(m,A.b(o,m,m,m,m,m,m,m,m,m),new C.hbR(n,d,o),m))}j.push(A.bd(B.T,k,B.X,B.O,0,6))
return new D.bp(d.a,l,A.G(j,B.t,m,B.i,B.l,0,B.n),m,m)},
cLz(d){return this.bod(d,!1)},
D(c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9="\u2022\u2022\u2022\u2022"
if(!b7.at)return A.aD(A.aG(b8,b8,b8,b8,b8,b8,b8,b8,b8,F.bB6),b8,B.aC,b8,b8)
x=b7.w
w=b7.bof(x)
v=b7.x
u=b7.bof(v)
t=E.bT(v.b)>0
s=u.a
r=s/12
q=w.a
p=q/12
o=r-p
n=s-q
m=u.gIJ()/12-w.gIJ()/12
l=u.gIJ()-w.gIJ()
k=E.bT(v.Q)
j=m>0?k/m:b8
i=p<=0?0:100*b7.Q/p
h=r<=0?0:100*b7.Q/r
g=new C.hbX()
f=new C.hbY()
if(!t)e="Preencha a nova proposta para ver a compara\xe7\xe3o."
else{d=o>=0?"Ganha":"Perde"
a0=$.bx()
a1=a0.a?b9:$.aC().m(D.a7(Math.abs(o)))
a2=a0.a?b9:$.aC().m(D.a7(Math.abs(n)))
a3=A.d(f.$1(m))
a4=A.d(f.$1(l))
a5=u.gAw()>w.gAw()?"O valor por hora real sobe":"O valor por hora real desce"
a6=w.gAw()
a6=a0.a?b9:$.dE().m(D.a7(a6))
a7=u.gAw()
a0=a0.a?b9:$.dE().m(D.a7(a7))
e=d+" "+a1+" l\xedquidos por m\xeas na conta ("+a2+" por ano). Contando benef\xedcios, desloca\xe7\xe3o e teletrabalho, a diferen\xe7a real \xe9 "+a3+" por m\xeas ("+a4+" por ano). "+a5+" de "+a6+" para "+a0+"."}d=A.aG(b8,b8,b8,b8,b8,b8,b8,b8,b8,F.bB6)
x=b7.cLz(x)
v=b7.bod(v,!0)
a0=b7.gbrZ()
a1=y.p
a0=A.G(A.a([A.bd(B.T,A.a([new E.cL("Dias de f\xe9rias por gozar",b7.ax,b8,a0,170,b8),new E.cL("Meses trabalhados este ano",b7.ay,b8,a0,190,b8)],a1),B.X,B.O,8,8),B.q,new A.cs(new C.hbV(b7),b8)],a1),B.t,b8,B.i,B.l,0,B.n)
a2=y.i
a2=A.hA(!1,b8,new C.hbW(b7),F.h5Z,A.d3([b7.as],a2),!0,a2)
a3=g.$4$delta("","Atual","Proposta","Diferen\xe7a")
a4=$.bx()
a5=a4.a?b9:$.aC().m(D.a7(w.b))
a5=g.$3("Bruto anual",a5,a4.a?b9:$.aC().m(D.a7(u.b)))
a6=a4.a?b9:$.aC().m(D.a7(w.d))
a6=g.$3("Seguran\xe7a Social",a6,a4.a?b9:$.aC().m(D.a7(u.d)))
a7=a4.a?b9:$.aC().m(D.a7(w.c))
a7=g.$3("IRS (estimado)",a7,a4.a?b9:$.aC().m(D.a7(u.c)))
a8=a4.a?b9:$.aC().m(D.a7(w.e))
a8=g.$3("Refei\xe7\xe3o (l\xedquida)",a8,a4.a?b9:$.aC().m(D.a7(u.e)))
p=a4.a?b9:$.aC().m(D.a7(p))
r=a4.a?b9:$.aC().m(D.a7(r))
a9=t?f.$1(o):b8
a9=g.$5$delta$good("L\xedquido mensal",p,r,a9,o>=0)
r=a4.a?b9:$.aC().m(D.a7(q))
s=a4.a?b9:$.aC().m(D.a7(s))
q=t?f.$1(n):b8
q=g.$5$delta$good("L\xedquido anual",r,s,q,n>=0)
s=w.f
r=a4.a?b9:$.aC().m(D.a7(s))
p=u.f
b0=a4.a?b9:$.aC().m(D.a7(p))
b1=t?f.$1(p-s):b8
s=g.$5$delta$good("Benef\xedcios (il\xedquidos)",r,b0,b1,p>=s)
p=w.r
r=a4.a?b9:$.aC().m(D.a7(p))
b0=u.r
b1=a4.a?b9:$.aC().m(D.a7(b0))
b2=t?f.$1(p-b0):b8
p=g.$5$delta$good("Desloca\xe7\xe3o","-"+r,"-"+b1,b2,b0<=p)
r=a4.a?b9:$.aC().m(D.a7(w.w))
b0=a4.a?b9:$.aC().m(D.a7(u.w))
b0=g.$3("Teletrabalho (casa)","-"+r,"-"+b0)
r=w.gIJ()
r=a4.a?b9:$.aC().m(D.a7(r/12))
b1=u.gIJ()
b1=a4.a?b9:$.aC().m(D.a7(b1/12))
b2=t?f.$1(m):b8
b2=g.$5$delta$good("Valor real mensal",r,b1,b2,m>=0)
b1=w.gIJ()
r=a4.a?b9:$.aC().m(D.a7(b1))
b1=u.gIJ()
b1=a4.a?b9:$.aC().m(D.a7(b1))
f=t?f.$1(l):b8
f=g.$5$delta$good("Valor real anual",r,b1,f,l>=0)
b1=w.x
r=B.e.a_(b1)
b3=u.x
b4=B.e.a_(b3)
b5=t?""+B.e.a_(b3-b1)+" h":b8
b1=g.$5$delta$good("Tempo de viagem",""+r+" h/ano",""+b4+" h/ano",b5,b3<=b1)
b3=w.gAw()
r=a4.a?b9:$.dE().m(D.a7(b3))
b3=u.gAw()
b3=a4.a?b9:$.dE().m(D.a7(b3))
if(t){b4=u.gAw()-w.gAw()>=0?"+":""
b5=u.gAw()
b6=w.gAw()
b4+=a4.a?b9:$.dE().m(D.a7(b5-b6))}else b4=b8
b4=A.a([a3,B.rm,a5,a6,a7,a8,B.rm,a9,q,B.rm,s,p,b0,B.rm,b2,f,B.rm,b1,g.$5$delta$good("Valor por hora real",r,b3,b4,u.gAw()>=w.gAw())],a1)
if(b7.Q>0){s=$.kW()
r=s.m(D.a7(i))
q=s.m(D.a7(h))
if(t){p=h-i
f=p>=0?"+":""
p=f+s.m(p)+" pp"
s=p}else s=b8
b4.push(g.$5$delta$good("Peso das presta\xe7\xf5es",r+" %",q+" %",s,h<=i))}s=A.G(b4,B.o,b8,B.i,B.l,0,B.n)
r=A.a([A.b(e,b8,b8,b8,b8,b8,b8,b8,b8,b8)],a1)
if(t&&k>0){q=j==null
if(q)p="Com este custo de mudar ("+(a4.a?b9:$.aC().m(D.a7(k)))+") a mudan\xe7a nunca se paga."
else{p=a4.a?b9:$.aC().m(D.a7(k))
p="Os "+p+" de custo \xfanico pagam-se em "+B.e.f3(j)+" meses."}r.push(new G.dM(p,q,b8,b8))}if(t&&b7.Q>0&&h>35)r.push(new G.dM("Com esta proposta as presta\xe7\xf5es pesam "+($.kW().m(D.a7(h))+" %")+" do l\xedquido, acima dos 35 % saud\xe1veis.",!0,b8,b8))
return A.aD(d,b8,A.aL(A.a([F.dcr,x,v,new D.bp("O que recebe e o que perde ao sair",'Ao terminar o contrato, o empregador paga as f\xe9rias por gozar e os subs\xeddios proporcionais ao tempo trabalhado este ano. Se j\xe1 os recebe em duod\xe9cimos, n\xe3o h\xe1 nada a mais. Some o que perde (antiguidade, benef\xedcios) ao "Custo de mudar" da proposta.',a0,b8,b8),new D.bp("Cen\xe1rio do b\xf3nus","Aplica-se ao b\xf3nus anual dos dois empregos.",a2,b8,b8),new D.bp("Compara\xe7\xe3o","L\xedquido \xe9 o que entra na conta. Valor real soma os benef\xedcios e tira desloca\xe7\xe3o e teletrabalho.",s,b8,b8),new D.bp("Conclus\xe3o",b8,A.G(r,B.t,b8,B.i,B.l,0,B.n),b8,b8)],a1),b8,b8,B.B,b8,B.A,!1),b8,b8)}}
var z=a.updateTypes(["~()"])
C.hbT.prototype={
$0(){},
$S:0}
C.hbS.prototype={
$0(){return this.a.at=!0},
$S:0}
C.hbK.prototype={
$0(){},
$S:0}
C.hbJ.prototype={
$2(d,e){return d+E.bT(e.b)},
$S:5571}
C.hbO.prototype={
$1(d){if(d!=null)this.a.cyQ(d)},
$S:5572}
C.hbP.prototype={
$1(d){return this.a.k(new C.hbN(this.b,d))},
$S:4}
C.hbN.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.hbQ.prototype={
$0(){return this.a.k(new C.hbM(this.b,this.c))},
$S:0}
C.hbM.prototype={
$0(){return B.b.V(this.a.at,this.b)},
$S:0}
C.hbR.prototype={
$0(){return this.a.k(new C.hbL(this.b,this.c))},
$S:0}
C.hbL.prototype={
$0(){return this.a.at.push(new A.p(this.b,new A.Z(new A.ai("0",B.G,B.F),$.a2())))},
$S:0}
C.hbX.prototype={
$5$delta$good(d,e,f,g,h){var x=null,w=A.af(A.b(d,x,x,x,x,x,x,x,x,x),4),v=A.af(A.b(e,x,x,x,x,x,x,B.hc,x,x),3),u=A.af(A.b(f,x,x,x,x,x,x,B.hc,x,x),3),t=g==null,s=t?"":g
if(t)t=x
else t=h?B.ag:B.aJ
return new A.D(B.bT,A.a6(A.a([w,v,u,A.af(A.b(s,x,x,x,x,x,A.bs(x,x,t,x,x,x,x,x,x,x,x,x,x,x,B.bG,x,x,!0,x,x,x,x,x,x,x,x),B.hc,x,x),3)],y.p),B.o,B.i,B.l,0,x),x)},
$3(d,e,f){return this.$5$delta$good(d,e,f,null,!0)},
$4$delta(d,e,f,g){return this.$5$delta$good(d,e,f,g,!0)},
$S:5573}
C.hbY.prototype={
$1(d){var x=d>=0?"+":""
return x+($.bx().a?"\u2022\u2022\u2022\u2022":$.aC().m(D.a7(d)))},
$S:125}
C.hbV.prototype={
$1(d){var x,w=null,v="\u2022\u2022\u2022\u2022",u=this.a,t=u.w,s=E.bT(t.b),r=E.bT(t.c)===12,q=s/22*E.bT(u.ax),p=r?0:s*E.bT(u.ay)/12*2
u=$.bx()
t=A.b("F\xe9rias por gozar: "+(u.a?v:$.aC().m(D.a7(q)))+" (bruto)",w,w,w,w,w,w,w,w,w)
if(r)x="j\xe1 recebe em duod\xe9cimos"
else x=u.a?v:$.aC().m(D.a7(p))
x=A.b("Subs\xeddios proporcionais (f\xe9rias e Natal): "+x+" (bruto)",w,w,w,w,w,w,w,w,w)
return A.G(A.a([t,x,A.b("Total a receber ao sair: "+(u.a?v:$.aC().m(D.a7(q+p)))+" (bruto), antes de impostos",w,w,w,w,w,w,w,w,w),F.kOw],y.p),B.t,w,B.i,B.l,0,B.n)},
$S:101}
C.hbW.prototype={
$1(d){var x=this.a
return x.k(new C.hbU(x,d))},
$S:5574}
C.hbU.prototype={
$0(){var x=this.b
return this.a.as=x.gK(x)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.b5T.prototype,"gbrZ","cYS",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.at,[C.h98,C.i0I])
w(C.a1F,A.tX)
w(C.b5T,A.uH)
x(A.p0,[C.hbT,C.hbS,C.hbK,C.hbN,C.hbQ,C.hbM,C.hbR,C.hbL,C.hbU])
w(C.hbJ,A.qQ)
x(A.mN,[C.hbO,C.hbP,C.hbX,C.hbY,C.hbV,C.hbW])})()
A.pq(b.typeUniverse,JSON.parse('{"a1F":{"U":[],"q":[],"w":[]},"b5T":{"ac":["a1F"]}}'))
var y=(function rtii(){var x=A.aB
return{Z:x("cR<C>"),A:x("aT<J<f,@>>"),z:x("P<aT<J<f,@>>>"),t:x("P<J<f,@>>"),L:x("P<+(f,Z)>"),B:x("P<Z>"),p:x("P<q>"),P:x("J<f,@>"),f:x("J<@,@>"),N:x("f"),F:x("pk"),i:x("C"),C:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
F.dcr=new G.dM("Estimativa com os escal\xf5es de IRS de 2026 e 11 % de Seguran\xe7a Social, corrigida pela reten\xe7\xe3o real do seu emprego atual. Valores para orienta\xe7\xe3o; confirme com o recibo da nova empresa.",!1,B.j6,null)
F.kGD=new A.n("Pessimista",null,null,null,null,null,null,null,null,null,null)
F.bOy=new A.cR(0,null,F.kGD,y.Z)
F.kJZ=new A.n("Base",null,null,null,null,null,null,null,null,null,null)
F.bOT=new A.cR(1,null,F.kJZ,y.Z)
F.l6a=new A.n("Otimista",null,null,null,null,null,null,null,null,null,null)
F.bPd=new A.cR(1.5,null,F.l6a,y.Z)
F.h5Z=x([F.bOy,F.bOT,F.bPd],A.aB("P<cR<C>>"))
F.hr3=x(["Seguro de sa\xfade","Carro da empresa","Telem\xf3vel","Fundo de pens\xf5es/PPR","Forma\xe7\xe3o","Outro"],A.aB("P<f>"))
F.kJN=new A.n("Usar uma proposta guardada",null,null,null,null,null,null,null,null,null,null)
F.kOw=new A.n("Per\xedodo experimental: no novo emprego pode terminar o contrato sem indemniza\xe7\xe3o. Leve isso em conta ao decidir.",null,B.al,null,null,null,null,null,null,null,null)
F.l_x=new A.n("Cart\xe3o isenta at\xe9 10,20 \u20ac/dia; em dinheiro, 6,15 \u20ac/dia",null,null,null,null,null,null,null,null,null,null)
F.laW=new A.n("Benef\xedcios que n\xe3o entram na conta (por ano)",null,null,null,null,null,null,null,null,null,null)
F.bB6=new A.n("Comparar emprego",null,null,null,null,null,null,null,null,null,null)
F.lfs=new A.n("Subs\xeddio de refei\xe7\xe3o em cart\xe3o",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["RRFWUnHP0poow1BKLBggVV+SVw8="]=a.current})($__dart_deferred_initializers__);