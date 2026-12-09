// Geometría · plantillas (ver gen/base.js)
GENT.push(function(H){const {add,N,FS,fr,gcd,RAD,PI,TRI,MENOS}=H;
const G=x=>N(x)+"°";
const P=x=>x<0?"("+N(x)+")":N(x);
const tri=(R,max=40)=>{const t=R.pick(TRI.filter(t=>t[2]<=max)), k=R.i(1,Math.max(1,Math.floor(max/t[2]))); return t.map(v=>v*k)};
// k·√3 con k racional: "9√3", "25√3/4"
const R3=(n,d)=>{[n,d]=fr(n,d); return (n===1?"":n)+"√3"+(d===1?"":"/"+d)};
// a + bπ  (a o b pueden ser 0 o negativos)
const APi=(a,b)=>{const pb=b===0?"":PI(Math.abs(b)); if(!a) return b<0?MENOS+pb:pb; if(!b) return N(a); return N(a)+(b<0?" − ":" + ")+pb};

// ---------- geo.u01 · Segmentos y ángulos
add("geo.u01",1,"Complemento y suplemento",R=>{const x=R.i(5,85), t=R.i(0,3);
  const [txt,v,exp]=[["el complemento de",90-x,`C(x) = 90° − x = 90° − ${x}° = ${90-x}°`],["el suplemento de",180-x,`S(x) = 180° − x = 180° − ${x}° = ${180-x}°`],["el suplemento del complemento de",90+x,`C(${x}°) = ${90-x}°; S(${90-x}°) = 180° − ${90-x}° = ${90+x}°`],["el complemento del complemento de",x,`Complementar dos veces regresa al mismo ángulo: ${x}°`]][t];
  return {q:`Halla ${txt} ${x}°.`,n:v,f:G,w:[90-x,180-x,90+x,x,180+x,270-x].filter(y=>y!==v&&y>0),e:exp+"."}});
add("geo.u01",2,"Puntos colineales",R=>{const a=R.i(2,12), b=R.i(2,12), c=R.i(2,12); if((a+b+c)%2) return null; const m=(a+b+c)/2, t=R.coin(), v=t?Math.abs(m-a):Math.abs(m-a-b);
  return {q:`Sobre una recta se ubican los puntos consecutivos A, B, C y D, con AB = ${a}, BC = ${b} y CD = ${c}. Si M es el punto medio de AD, halla ${t?"MB":"MC"}.`,n:v,w:[m,t?a:c,Math.abs(v-b)||v+1,v+2,b/2|0||v+3],
    e:`Ubica A en 0: B = ${a}, C = ${a+b}, D = ${a+b+c}. M = ${a+b+c}/2 = ${m}. ${t?`MB = |${m} − ${a}|`:`MC = |${m} − ${a+b}|`} = ${v}.`}});
add("geo.u01",2,"Ángulos en razón",R=>{const s=R.coin(), tot=s?180:90, a=R.i(1,7), b=R.i(a+1,9); if(gcd(a,b)!==1||tot%(a+b)) return null; const k=tot/(a+b);
  return {q:`Dos ángulos ${s?"suplementarios":"complementarios"} están en la razón ${a} : ${b}. Halla el mayor.`,n:b*k,f:G,w:[a*k,tot-a*k===b*k?b*k+k:tot-a*k,k*(b-a),tot/2,b*k+k].filter(y=>y!==b*k),
    e:`${a}k + ${b}k = ${tot}° → k = ${N(k)}°. El mayor: ${b}·${N(k)}° = ${N(b*k)}°.`}});
const EX=(c,v)=>`${c===1?"":c}x${v?` ${v<0?"−":"+"} ${Math.abs(v)}`:""}`;
add("geo.u01",3,"Ángulos entre paralelas",R=>{const t=R.coin(), p=R.i(2,5), q=R.i(1,p-1), x=R.i(10,30), a=R.i(-10,30);
  if(t){const b=180-p*x-a-q*x; if(p*x+a<=0||q*x+b<=0) return null;
    return {q:`Dos rectas paralelas son cortadas por una secante. Dos ángulos conjugados internos miden (${EX(p,a)})° y (${EX(q,b)})°. Halla x.`,n:x,f:G,w:[x+5,Math.round((180-a+b)/(p+q)),Math.round((-a+b)/(p-q)),x-2],
      e:`Los conjugados internos suman 180°: ${p+q}x ${a+b<0?"−":"+"} ${Math.abs(a+b)} = 180 → x = ${x}°.`}}
  const b=(p-q)*x+a; if(p*x+a<=0||p*x+a>=180) return null;
  return {q:`Dos rectas paralelas son cortadas por una secante. Dos ángulos alternos internos miden (${EX(p,a)})° y (${EX(q,b)})°. Halla x.`,n:x,f:G,w:[Math.round((180-a-b)/(p+q)),x+5,x-3,2*x],
    e:`Los alternos internos son iguales: ${p}x ${a<0?"−":"+"} ${Math.abs(a)} = ${q===1?"":q}x + ${b} → ${p-q===1?"":p-q}x = ${b-a} → x = ${x}°.`}});
add("geo.u01",4,"Ángulos consecutivos y bisectriz",R=>{const d=2*R.i(5,30), th=2*R.i(40,85); if(d>=th) return null;
  return {q:`Los ángulos AOB y BOC son consecutivos, con AOB mayor que BOC. Si AOC = ${th}° y AOB − BOC = ${d}°, y OX es la bisectriz de AOC, halla la medida de XOB.`,n:d/2,f:G,w:[d,th/2,(th+d)/2,(th-d)/2,d/4],
    e:`AOB = (${th} + ${d})/2 = ${(th+d)/2}° y AOX = ${th}/2 = ${th/2}°. XOB = AOB − AOX = ${(th+d)/2}° − ${th/2}° = ${d/2}° (siempre la mitad de la diferencia).`}});

// ---------- geo.u02 · Triángulos
add("geo.u02",1,"Suma de ángulos interiores",R=>{const c=R.ch([1,2,3,4],3), x=R.i(10,30), a=R.i(-10,20), b=R.i(-10,20), k=180-(c[0]+c[1]+c[2])*x-a-b; const ang=[c[0]*x+a,c[1]*x+b,c[2]*x+k];
  if(ang.some(v=>v<=0||v>=180)) return null; const may=Math.max(...ang);
  const E=(c,v)=>`${c===1?"":c}x ${v<0?"−":"+"} ${Math.abs(v)}`;
  return {q:`Los ángulos interiores de un triángulo miden (${E(c[0],a)})°, (${E(c[1],b)})° y (${E(c[2],k)})°. Halla el mayor ángulo.`,n:may,f:G,w:[x,...ang.filter(v=>v!==may),may+x,180-may],
    e:`Suman 180°: ${c[0]+c[1]+c[2]}x${a+b+k?` ${a+b+k<0?"−":"+"} ${Math.abs(a+b+k)}`:""} = 180 → x = ${x}. Ángulos: ${ang.join("°, ")}°. Mayor: ${may}°.`}});
add("geo.u02",2,"Ángulo exterior",R=>{const x=R.i(10,35), a=R.i(0,20), b=R.i(0,20), p=R.i(3,4), e=2*x+a+b-p*x; const ex=p*x+e;
  if(ex<=0||ex>=180||2*x+a+b>=180) return null;
  return {q:`En un triángulo, un ángulo exterior mide (${p}x ${e<0?"−":"+"} ${Math.abs(e)})° y los dos ángulos interiores no adyacentes a él miden (x + ${a})° y (x + ${b})°. Halla x.`,n:x,f:G,w:[x+5,ex,Math.round((180-a-b-e)/(p+2)),x-3],
    e:`El exterior es igual a la suma de los interiores no adyacentes: ${p}x ${e<0?"−":"+"} ${Math.abs(e)} = 2x + ${a+b} → ${p-2===1?`x = ${x}°`:`${p-2}x = ${a+b-e} → x = ${x}°`}.`}});
add("geo.u02",2,"Desigualdad triangular",R=>{const a=R.i(3,20), b=R.i(3,20); if(a===b) return null; const lo=Math.abs(a-b), hi=a+b, n=hi-lo-1;
  return {q:`Dos lados de un triángulo miden ${a} cm y ${b} cm. ¿Cuántos valores enteros puede tomar el tercer lado?`,n,w:[n+2,n+1,n-1,hi-1],
    e:`${lo} < x < ${hi} (diferencia < tercer lado < suma). Enteros de ${lo+1} a ${hi-1}: ${n}.`}});
add("geo.u02",3,"Ángulo entre bisectrices",R=>{const A=2*R.i(15,60), t=R.i(0,2);
  const [txt,v,exp]=[["las bisectrices interiores de B y C",90+A/2,`x = 90° + A/2 = 90° + ${A/2}°`],["las bisectrices exteriores de B y C",90-A/2,`x = 90° − A/2 = 90° − ${A/2}°`],["la bisectriz interior de B y la bisectriz exterior de C",A/2,`x = A/2 = ${A}°/2`]][t];
  return {q:`En un triángulo ABC, el ángulo A mide ${A}°. Halla el ángulo que forman ${txt}.`,n:v,f:G,w:[90+A/2,90-A/2,A/2,A,180-A].filter(y=>y!==v),e:`${exp} = ${v}°.`}});
add("geo.u02",2,"Triángulos notables",R=>{if(R.coin()){const k=R.i(1,9), t=R.coin();
    return {q:`En un triángulo rectángulo con ángulos agudos de 37° y 53°, la hipotenusa mide ${5*k} cm. Halla el cateto opuesto al ángulo de ${t?37:53}°.`,n:t?3*k:4*k,s:" cm",w:[t?4*k:3*k,5*k/2,2*k,6*k],
      e:`En el triángulo de 37° y 53°, los lados son 3k, 4k y 5k (el 3k frente a 37°). 5k = ${5*k} → k = ${k}. Cateto pedido: ${t?3:4}·${k} = ${t?3*k:4*k} cm.`}}
  const k=R.i(2,12), t=R.coin();
  return {q:`En un triángulo rectángulo con ángulos agudos de 30° y 60°, la hipotenusa mide ${2*k} cm. Halla el cateto opuesto al ángulo de ${t?30:60}°.`,c:(t?N(k):RAD(k,3))+" cm",w:[(t?RAD(k,3):N(k))+" cm",RAD(k,2)+" cm",RAD(2*k,3)+" cm",N(k*2)+" cm",N(k+1)+" cm"],
    e:`En el triángulo de 30° y 60°, los lados son k, k√3 y 2k (k frente a 30°). 2k = ${2*k} → k = ${k}. Cateto pedido: ${t?N(k):RAD(k,3)} cm.`}});
add("geo.u02",4,"Triángulo obtusángulo",R=>{const a=R.i(4,15), b=R.i(4,15); let n=0; const L=[]; for(let c=Math.max(a,b)+1;c<a+b;c++) if(c*c>a*a+b*b){n++; L.push(c)}
  if(!n) return null;
  return {q:`Dos lados de un triángulo obtusángulo miden ${a} y ${b}, y el ángulo obtuso está frente al tercer lado. ¿Cuántos valores enteros puede tomar el tercer lado?`,n,w:[a+b-Math.max(a,b)-1,n+1,n-1,a+b-Math.abs(a-b)-1].filter(v=>v>=0&&v!==n),
    e:`El lado opuesto al ángulo obtuso es el mayor y cumple c² > ${a}² + ${b}² = ${a*a+b*b}, además c < ${a+b}. Valores: ${L.join(", ")} → ${n}.`}});

// ---------- geo.u03 · Congruencia de triángulos
add("geo.u03",1,"Base media",R=>{const x=R.i(2,12), p=R.i(1,3), a=R.i(1,9), q=2*p+R.i(1,3); const MN=p*x+a, AC=2*MN, b=q*x-AC; if(b<=0) return null; const t=R.coin();
  return {q:`En un triángulo ABC, M y N son los puntos medios de AB y BC. Si MN = ${p===1?"":p}x + ${a} y AC = ${q}x − ${b}, halla ${t?"x":"AC"}.`,n:t?x:AC,w:t?[x+1,x-1,2*x,Math.round((a+b)/(q-p))]:[MN,AC+2,AC/2+x,3*MN],
    e:`Base media: MN = AC/2 → 2(${p===1?"":p}x + ${a}) = ${q}x − ${b} → ${q-2*p===1?"":q-2*p}x = ${2*a+b} → x = ${x}. AC = ${AC}.`}});
add("geo.u03",2,"Mediana relativa a la hipotenusa",R=>{const x=R.i(2,15), b=R.i(1,10), a=2*b-x; if(a<=0) return null; const BM=x+b;
  return {q:`En un triángulo rectángulo ABC, recto en B, BM es la mediana relativa a la hipotenusa. Si AC = 3x + ${a} y BM = x + ${b}, halla BM.`,n:BM,w:[2*BM,x,BM+b,3*x+a+1],
    e:`La mediana relativa a la hipotenusa mide la mitad de la hipotenusa: 2(x + ${b}) = 3x + ${a} → x = ${x}. BM = ${BM}.`}});
add("geo.u03",2,"Mediatriz y bisectriz",R=>{const t=R.coin(), x=R.i(2,15), p=R.i(2,4), q=p+R.i(1,3), a=R.i(1,12); const b=q*x-p*x-a; if(b<=0) return null; const v=p*x+a;
  return t?{q:`P es un punto de la mediatriz del segmento AB. Si PA = ${p}x + ${a} y PB = ${q}x − ${b}, halla PA.`,n:v,w:[x,2*v,v+a,q*x+b],e:`Todo punto de la mediatriz equidista de los extremos: ${p}x + ${a} = ${q}x − ${b} → x = ${x}. PA = ${v}.`}
   :{q:`P es un punto de la bisectriz del ángulo AOB. Su distancia al lado OA es ${p}x + ${a} y su distancia al lado OB es ${q}x − ${b}. Halla esa distancia.`,n:v,w:[x,2*v,v+a,q*x+b],e:`Todo punto de la bisectriz equidista de los lados del ángulo: ${p}x + ${a} = ${q}x − ${b} → x = ${x}. Distancia: ${v}.`}});
add("geo.u03",3,"Mediana en el triángulo rectángulo",R=>{const A=R.i(20,70), C=90-A, t=R.coin();
  return {q:`En un triángulo ABC recto en B, se traza la mediana BM relativa a la hipotenusa. Si el ángulo A mide ${A}°, halla el ángulo ${t?"MBC":"ABM"}.`,n:t?C:A,f:G,w:[t?A:C,90-2*Math.min(A,C)||45,2*(t?C:A)>=180?(t?C:A)+10:2*(t?C:A),45],
    e:`BM = AM = MC (la mediana mide la mitad de la hipotenusa), así que los triángulos ABM y MBC son isósceles. ${t?`MBC = C = 90° − ${A}° = ${C}°`:`ABM = A = ${A}°`}.`}});
add("geo.u03",3,"Triángulo de 30° y 60°",R=>{const x=R.i(2,12), a=R.i(1,10), h=2*(x+a), p=R.i(3,5), b=p*x-h; if(b<=0) return null;
  return {q:`En un triángulo rectángulo, un ángulo agudo mide 30°. El cateto opuesto a ese ángulo mide x + ${a} y la hipotenusa mide ${p}x − ${b}. Halla la hipotenusa.`,n:h,w:[x+a,x,h+2,Math.round(h*Math.sqrt(3)/2)],
    e:`Frente a 30° el cateto mide la mitad de la hipotenusa: 2(x + ${a}) = ${p}x − ${b} → ${p-2===1?"":p-2}x = ${2*a+b} → x = ${x}. Hipotenusa: ${h}.`}});
add("geo.u03",4,"Trapecio: mediana y puntos medios de las diagonales",R=>{const b=R.i(3,20), B=b+2*R.i(2,10), m=(B+b)/2, s=(B-b)/2, t=R.coin();
  return {q:`En un trapecio, la mediana mide ${m} cm y el segmento que une los puntos medios de las diagonales mide ${s} cm. Halla la base ${t?"mayor":"menor"}.`,n:t?B:b,s:" cm",w:[t?b:B,m+s/2,2*m,m-s/2,s*2].filter(v=>v>0),
    e:`Mediana = (B + b)/2 = ${m} y segmento entre puntos medios de las diagonales = (B − b)/2 = ${s}. Sumando y restando: B = ${m} + ${s} = ${B}, b = ${m} − ${s} = ${b}.`}});

// ---------- geo.u04 · Cuadriláteros y polígonos
add("geo.u04",1,"Suma de ángulos interiores",R=>{const n=R.i(5,20), v=180*(n-2);
  return {q:`Halla la suma de los ángulos interiores de un polígono de ${n} lados.`,n:v,f:G,w:[180*n,180*(n-1),360*(n-2),180*(n-3),360],e:`Si = 180°(n − 2) = 180°·${n-2} = ${N(v)}°.`}});
add("geo.u04",2,"Polígono regular",R=>{const n=R.pick([5,6,8,9,10,12,15,18,20,24,30,36]), t=R.coin(), ex=360/n, int=180-ex;
  return t?{q:`Cada ángulo exterior de un polígono regular mide ${N(ex)}°. ¿Cuántos lados tiene?`,n,w:[n+2,180/ex|0,n-1,2*n].filter(v=>v!==n&&v>2),e:`Los ángulos exteriores suman 360°: n = 360°/${N(ex)}° = ${n}.`}
    :{q:`Cada ángulo interior de un polígono regular mide ${N(int)}°. ¿Cuántos lados tiene?`,n,w:[n+2,n-2,Math.round(360/int)||n+1,2*n].filter(v=>v!==n&&v>2),e:`El exterior mide 180° − ${N(int)}° = ${N(ex)}°; n = 360°/${N(ex)}° = ${n}.`}});
add("geo.u04",3,"Número de diagonales",R=>{const n=R.i(5,25), D=n*(n-3)/2, t=R.coin();
  return t?{q:`¿Cuántas diagonales tiene un polígono de ${n} lados?`,n:D,w:[n*(n-1)/2,n*(n-3),D-n,D+n],e:`D = n(n − 3)/2 = ${n}·${n-3}/2 = ${D}.`}
    :{q:`Un polígono tiene ${D} diagonales. ¿Cuántos lados tiene?`,n,w:[n+1,n-1,n+3,Math.round(Math.sqrt(2*D))],e:`n(n − 3)/2 = ${D} → n(n − 3) = ${2*D} = ${n}·${n-3} → n = ${n}.`}});
add("geo.u04",2,"Paralelogramo",R=>{const x=R.i(10,30), p=R.i(2,4), q=R.i(1,p), a=R.i(-10,20), b=180-(p+q)*x-a; const A1=p*x+a, A2=q*x+b; if(A1<=0||A2<=0||A1===A2) return null; const may=Math.max(A1,A2);
  return {q:`En un paralelogramo ABCD, los ángulos consecutivos A y B miden (${p}x ${a<0?"−":"+"} ${Math.abs(a)})° y (${q===1?"":q}x ${b<0?"−":"+"} ${Math.abs(b)})°. Halla el mayor de ellos.`,n:may,f:G,w:[Math.min(A1,A2),x,90,180-x].filter(v=>v!==may),
    e:`En un paralelogramo, los ángulos consecutivos suman 180°: ${p+q}x ${a+b<0?"−":"+"} ${Math.abs(a+b)} = 180 → x = ${x}. Ángulos: ${A1}° y ${A2}°.`}});
add("geo.u04",4,"Diagonales y lados",R=>{const n=R.i(6,22), k=n*(n-3)/2-n; if(k<=0) return null;
  return {q:`En un polígono, el número de diagonales excede en ${k} al número de lados. ¿Cuántos lados tiene?`,n,w:[n+1,n-1,n+2,k%n||n+3].filter(v=>v!==n),e:`n(n − 3)/2 − n = ${k} → n² − 5n − ${2*k} = 0 → (n − ${n})(n + ${n-5}) = 0 → n = ${n}.`}});

// ---------- geo.u05 · Circunferencia
add("geo.u05",1,"Ángulos en la circunferencia",R=>{const arc=2*R.i(20,85), t=R.i(0,2);
  const [txt,v,exp]=[["un ángulo inscrito",arc/2,"El ángulo inscrito mide la mitad del arco que abarca"],["un ángulo central",arc,"El ángulo central mide igual que su arco"],["un ángulo semiinscrito (formado por una tangente y una cuerda)",arc/2,"El ángulo semiinscrito mide la mitad del arco que abarca"]][t];
  return {q:`Halla la medida de ${txt} que abarca un arco de ${arc}°.`,n:v,f:G,w:[arc,arc/2,2*arc>=360?arc+20:2*arc,180-arc/2,arc/4].filter(x=>x!==v),e:`${exp}: ${v}°.`}});
add("geo.u05",2,"Ángulo interior y exterior",R=>{const a=2*R.i(40,100), b=2*R.i(10,a/2-5), t=R.coin(); if(a+b>=360) return null;
  return t?{q:`Dos cuerdas se cortan dentro de una circunferencia y determinan arcos opuestos de ${a}° y ${b}°. Halla el ángulo que forman.`,n:(a+b)/2,f:G,w:[(a-b)/2,a+b,a-b,a/2],e:`Ángulo interior = (arco + arco opuesto)/2 = (${a}° + ${b}°)/2 = ${(a+b)/2}°.`}
    :{q:`Desde un punto exterior se trazan dos secantes a una circunferencia; los arcos comprendidos miden ${a}° y ${b}°. Halla el ángulo que forman las secantes.`,n:(a-b)/2,f:G,w:[(a+b)/2,a-b,a+b,b/2],e:`Ángulo exterior = (arco mayor − arco menor)/2 = (${a}° − ${b}°)/2 = ${(a-b)/2}°.`}});
add("geo.u05",2,"Longitud de la tangente",R=>{const [r,t,d]=R.coin()?tri(R,40):(([a,b,c])=>[b,a,c])(tri(R,40));
  return {q:`Desde un punto P exterior a una circunferencia de radio ${r} cm se traza una tangente. Si la distancia de P al centro es ${d} cm, halla la longitud de la tangente.`,n:t,s:" cm",w:[d-r,d+r,Math.round(Math.sqrt(d*d+r*r)),t+1],
    e:`El radio es perpendicular a la tangente en el punto de tangencia: t² = ${d}² − ${r}² = ${d*d-r*r} → t = ${t} cm.`}});
add("geo.u05",3,"Poncelet y Pitot",R=>{if(R.coin()){const [a,b,c]=tri(R,60), r=(a+b-c)/2;
    return {q:`Los catetos de un triángulo rectángulo miden ${a} cm y ${b} cm. Halla el radio de la circunferencia inscrita.`,n:r,s:" cm",w:[c/2,(a+b+c)/2,a+b-c,r+1],e:`Hipotenusa: √(${a}² + ${b}²) = ${c}. Poncelet: a + b = c + 2r → ${a+b} = ${c} + 2r → r = ${N(r)} cm.`}}
  const AB=R.i(4,20), CD=R.i(4,20), BC=R.i(3,AB+CD-3), AD=AB+CD-BC;
  return {q:`Un cuadrilátero ABCD está circunscrito a una circunferencia. Si AB = ${AB}, BC = ${BC} y CD = ${CD}, halla AD.`,n:AD,w:[AB+BC-CD,BC+CD-AB,(AB+BC+CD)/3|0,AD+2].filter(v=>v>0),e:`Teorema de Pitot: AB + CD = BC + AD → ${AB} + ${CD} = ${BC} + AD → AD = ${AD}.`}});
add("geo.u05",3,"Cuadrilátero inscrito",R=>{const x=R.i(10,30), p=R.i(2,4), q=R.i(1,3), a=R.i(-10,20), b=180-(p+q)*x-a; const A=p*x+a, C=q*x+b; if(A<=0||C<=0||A===C) return null; const t=R.coin();
  return {q:`Un cuadrilátero ABCD está inscrito en una circunferencia. Si A = (${p}x ${a<0?"−":"+"} ${Math.abs(a)})° y C = (${q===1?"":q}x ${b<0?"−":"+"} ${Math.abs(b)})°, halla ${t?"A":"C"}.`,n:t?A:C,f:G,w:[t?C:A,x,180-x,90],
    e:`En un cuadrilátero inscrito, los ángulos opuestos suman 180°: ${p+q}x ${a+b<0?"−":"+"} ${Math.abs(a+b)} = 180 → x = ${x}. A = ${A}°, C = ${C}°.`}});
add("geo.u05",4,"Tangente común exterior",R=>{const [u,t,d]=tri(R,40), r=R.i(1,8), Rr=r+u;
  return {q:`Dos circunferencias de radios ${Rr} cm y ${r} cm tienen sus centros a ${d} cm de distancia. Halla la longitud de su tangente común exterior.`,n:t,s:" cm",w:[Math.round(Math.sqrt(Math.max(1,d*d-(Rr+r)**2)))||t+3,d-u,Math.round(Math.sqrt(d*d+u*u)),t+1],
    e:`Tangente común exterior: L² = d² − (R − r)² = ${d}² − ${u}² = ${d*d-u*u} → L = ${t} cm.`}});

// ---------- geo.u06 · Semejanza y relaciones métricas
add("geo.u06",1,"Teorema de Pitágoras",R=>{const [a,b,c]=tri(R,60), t=R.coin();
  return t?{q:`Los catetos de un triángulo rectángulo miden ${a} y ${b}. Halla la hipotenusa.`,n:c,w:[a+b,Math.round(Math.sqrt(b*b-a*a)),c+1,(a+b)/2|0],e:`c² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c} → c = ${c}.`}
    :{q:`La hipotenusa de un triángulo rectángulo mide ${c} y un cateto mide ${a}. Halla el otro cateto.`,n:b,w:[c-a,Math.round(Math.sqrt(c*c+a*a)),b+1,b-1],e:`b² = ${c}² − ${a}² = ${c*c} − ${a*a} = ${b*b} → b = ${b}.`}});
add("geo.u06",2,"Teorema de Thales",R=>{const a=R.i(2,9), k=R.pick([2,3,4,5]), b=R.i(2,12), c=a*k, x=b*k;
  return {q:`Tres rectas paralelas cortan a dos secantes. En la primera secante determinan segmentos de ${a} y ${b}; en la segunda, los segmentos correspondientes miden ${c} y x. Halla x.`,n:x,w:[a*c/b===Math.round(a*c/b)?a*c/b:x+2,b+c-a,x+k,b*a],
    e:`Thales: ${a}/${b} = ${c}/x → x = ${b}·${c}/${a} = ${x}.`}});
add("geo.u06",3,"Semejanza: razón de áreas",R=>{const a=R.i(2,6), b=R.i(a+1,10), S0=R.i(1,6)*a*a, S1=S0*b*b/(a*a);
  return {q:`Dos triángulos semejantes tienen lados homólogos de ${a} cm y ${b} cm. Si el área del menor es ${S0} cm², halla el área del mayor.`,n:S1,s:" cm²",w:[S0*b/a===Math.round(S0*b/a)?S0*b/a:S1/2,S1+S0,S0*b,S0*(b-a+1)],
    e:`La razón de áreas es el cuadrado de la razón de semejanza: S/${S0} = (${b}/${a})² → S = ${S0}·${b*b}/${a*a} = ${S1} cm².`}});
add("geo.u06",3,"Relaciones métricas en el triángulo rectángulo",R=>{const t=R.coin();
  if(t){const p=R.i(1,5), q=R.i(p+1,8), k=R.pick([1,2,3,4]), m=k*p*p, n=k*q*q, h=k*p*q;
    return {q:`En un triángulo rectángulo, la altura relativa a la hipotenusa la divide en segmentos de ${m} y ${n}. Halla la altura.`,n:h,w:[(m+n)/2,m*n,Math.abs(n-m),h+k],e:`h² = m·n = ${m}·${n} = ${m*n} → h = ${h}.`}}
  const [a,b,c]=tri(R,60), m=a*a/c; if(!Number.isInteger(m*10)) return null;
  return {q:`En un triángulo rectángulo, la hipotenusa mide ${c} y un cateto mide ${a}. Halla la proyección de ese cateto sobre la hipotenusa.`,n:m,w:[b*b/c,a/2,c-a,a*b/c],e:`Cateto² = proyección · hipotenusa: ${a}² = m·${c} → m = ${a*a}/${c} = ${N(m)}.`}});
add("geo.u06",3,"Teorema de la bisectriz",R=>{for(let t=0;t<40;t++){const c=R.i(4,15), a=R.i(4,15); if(a===c) continue; const bs=[]; for(let b=Math.abs(a-c)+1;b<a+c;b++) if((b*c)%(a+c)===0) bs.push(b);
    if(!bs.length) continue; const b=R.pick(bs), AD=b*c/(a+c), DC=b*a/(a+c);
    return {q:`En un triángulo ABC, AB = ${c}, BC = ${a} y AC = ${b}. La bisectriz interior del ángulo B corta a AC en D. Halla AD.`,n:AD,w:[DC,b/2,AD+1,Math.round(b*a/c)],e:`Teorema de la bisectriz: AD/DC = AB/BC = ${c}/${a}. AD = ${b}·${c}/(${c} + ${a}) = ${AD}.`}} return null});
add("geo.u06",4,"Fórmula de Herón",R=>{const t=R.pick([[13,14,15,84],[5,5,6,12],[5,5,8,12],[10,13,13,60],[9,10,17,36],[7,15,20,42],[13,20,21,126],[11,13,20,66]]), k=R.i(1,3), [a,b,c,S]=[t[0]*k,t[1]*k,t[2]*k,t[3]*k*k], p=(a+b+c)/2;
  return {q:`Halla el área de un triángulo cuyos lados miden ${a}, ${b} y ${c}.`,n:S,s:" u²",w:[a*b/2,S*2,Math.round(S*1.5),p*2,S+k*6],
    e:`Herón: p = (${a} + ${b} + ${c})/2 = ${p}. S = √[p(p − a)(p − b)(p − c)] = √(${p}·${p-a}·${p-b}·${p-c}) = √${N(S*S)} = ${N(S)}.`}});

// ---------- geo.u07 · Áreas de regiones planas
add("geo.u07",1,"Áreas básicas",R=>{const t=R.i(0,3);
  if(t===0){const b=R.i(3,20), h=R.i(2,15); if((b*h)%2) return null; return {q:`Halla el área de un triángulo de base ${b} cm y altura ${h} cm.`,n:b*h/2,s:" cm²",w:[b*h,b+h,b*h/4===Math.round(b*h/4)?b*h/4:b*h-1,(b+h)*2],e:`A = b·h/2 = ${b}·${h}/2 = ${b*h/2} cm².`}}
  if(t===1){const D=R.i(4,20), d=R.i(2,D-1); if((D*d)%2) return null; return {q:`Las diagonales de un rombo miden ${D} cm y ${d} cm. Halla su área.`,n:D*d/2,s:" cm²",w:[D*d,D+d,(D+d)*2,D*d/4===Math.round(D*d/4)?D*d/4:D*d-2],e:`A = D·d/2 = ${D}·${d}/2 = ${D*d/2} cm².`}}
  if(t===2){const B=R.i(6,20), b=R.i(2,B-1), h=R.i(2,12); if(((B+b)*h)%2) return null; return {q:`Un trapecio tiene bases de ${B} cm y ${b} cm, y altura ${h} cm. Halla su área.`,n:(B+b)*h/2,s:" cm²",w:[(B+b)*h,B*b*h/2===Math.round(B*b*h/2)?B*b*h/2:(B+b)*h-1,(B-b)*h/2===Math.round((B-b)*h/2)?(B-b)*h/2:B*h,B*h],e:`A = (B + b)·h/2 = (${B} + ${b})·${h}/2 = ${(B+b)*h/2} cm².`}}
  const r=R.i(2,12); return {q:`Halla el área de un círculo cuyo diámetro mide ${2*r} cm.`,c:PI(r*r)+" cm²",w:[PI(4*r*r)+" cm²",PI(2*r)+" cm²",PI(r)+" cm²",PI(2*r*r)+" cm²"],e:`Radio = ${2*r}/2 = ${r}. A = πr² = π·${r}² = ${PI(r*r)} cm².`}});
add("geo.u07",2,"Triángulo equilátero",R=>{const l=R.i(2,14), t=R.coin(); if(t){const h=l*2; return {q:`Halla el área de un triángulo equilátero cuya altura mide ${RAD(h/2,3)} cm.`.replace("1√3","√3"),c:R3(l*l,1)+" cm²",w:[R3(l*l,2)+" cm²",R3(l*l*2,1)+" cm²",N(l*l)+" cm²",R3(l*l,4)+" cm²",R3(l,1)+" cm²"],
      e:`En el equilátero, h = l√3/2 → ${RAD(l,3)} = l√3/2 → l = ${2*l}. A = l²√3/4 = ${4*l*l}√3/4 = ${R3(l*l,1)} cm².`.replace("1√3","√3")}}
  return {q:`Halla el área de un triángulo equilátero de lado ${l} cm.`,c:R3(l*l,4)+" cm²",w:[R3(l*l,2)+" cm²",R3(l*l,1)+" cm²",FS(l*l,2)+" cm²",R3(l,4)+" cm²",R3(l*l,3)+" cm²"],e:`A = l²√3/4 = ${l*l}√3/4 = ${R3(l*l,4)} cm².`}});
add("geo.u07",3,"Región sombreada",R=>{const t=R.i(0,2), k=R.i(1,6);
  if(t===0){const l=2*k; return {q:`En un cuadrado de lado ${l} cm se inscribe una circunferencia. Halla el área de la región del cuadrado que queda fuera del círculo.`,c:APi(l*l,-k*k)+" cm²",w:[APi(l*l,-l*l)+" cm²",APi(l*l,-2*k*k)+" cm²",APi(l*l,-l)+" cm²",APi(2*l*l,-k*k)+" cm²",PI(k*k)+" cm²"],
      e:`Cuadrado: ${l}² = ${l*l}. Círculo de radio ${k}: ${PI(k*k)}. Sombreada: ${APi(l*l,-k*k)} cm².`}}
  if(t===1){const r=k+1; return {q:`En un círculo de radio ${r} cm se inscribe un cuadrado. Halla el área de la región del círculo que queda fuera del cuadrado.`,c:APi(-2*r*r,r*r).replace(/^−(\d+) \+ (.*)$/,"$2 − $1")+" cm²",w:[`${PI(r*r)} − ${4*r*r}`,`${PI(r*r)} − ${r*r}`,`${PI(2*r*r)} − ${2*r*r}`,`${PI(r*r)} + ${2*r*r}`,`${PI(r*r)} − ${2*r}`].map(x=>x+" cm²"),
      e:`Círculo: ${PI(r*r)}. El cuadrado inscrito tiene diagonal ${2*r}, su área es d²/2 = ${4*r*r}/2 = ${2*r*r}. Sombreada: ${PI(r*r)} − ${2*r*r} cm².`}}
  const r=R.pick([2,3,4,6]), ang=R.pick([60,90,120,45,30]); const [n,d]=fr(ang*r*r,360);
  return {q:`Halla el área de un sector circular de radio ${r} cm y ángulo central ${ang}°.`,c:PI(n,d)+" cm²",w:[PI(ang*r,360)+" cm²",PI(r*r)+" cm²",PI(ang*r*r,180)+" cm²",PI(ang*2*r,360)+" cm²",PI(n+1,d)+" cm²"],
    e:`A = (θ/360°)·πr² = (${ang}/360)·π·${r*r} = ${PI(n,d)} cm².`}});
add("geo.u07",3,"Área con dos lados y el ángulo",R=>{const a=R.i(3,14), b=R.i(3,14), ang=R.pick([30,150,60,45,90,120]);
  const val=ang===30||ang===150?FS(a*b,4):ang===90?FS(a*b,2):ang===45?(([n,d])=>(n===1?"":n)+"√2"+(d===1?"":"/"+d))(fr(a*b,4)):R3(a*b,4);
  const sen={30:"1/2",150:"1/2",60:"√3/2",120:"√3/2",45:"√2/2",90:"1"}[ang];
  return {q:`Dos lados de un triángulo miden ${a} cm y ${b} cm, y el ángulo entre ellos mide ${ang}°. Halla el área.`,c:val+" cm²",w:[FS(a*b,2),N(a*b),R3(a*b,4),FS(a*b,4),R3(a*b,2),(([n,d])=>(n===1?"":n)+"√2"+(d===1?"":"/"+d))(fr(a*b,4))].filter(x=>x!==val).map(x=>x+" cm²"),
    e:`A = (1/2)·a·b·sen θ = (1/2)·${a}·${b}·sen ${ang}° = (1/2)·${a*b}·${sen} = ${val} cm².`}});
add("geo.u07",4,"Razón de áreas en el triángulo",R=>{const t=R.i(0,3), S=R.i(2,20)*12;
  const [txt,v,exp]=[[`G es el baricentro. Halla el área del triángulo AGB`,S/3,`El baricentro divide al triángulo en tres de igual área: ${S}/3`],[`M, N y P son los puntos medios de AB, BC y AC. Halla el área del triángulo MNP`,S/4,`Las bases medias forman 4 triángulos congruentes: ${S}/4`],[`M es el punto medio de BC. Halla el área del triángulo ABM`,S/2,`La mediana divide al triángulo en dos de igual área: ${S}/2`],[`D está en AC con AD = 2·DC. Halla el área del triángulo ABD`,2*S/3,`Misma altura desde B: las áreas son proporcionales a las bases, 2 : 1 → ${S}·2/3`]][t];
  return {q:`El área de un triángulo ABC es ${S} m². ${txt}.`,n:v,s:" m²",w:[S/2,S/3,S/4,2*S/3,S/6].filter(x=>x!==v),e:`${exp} = ${v} m².`}});

// ---------- geo.u08 · Poliedros, prisma y pirámide
add("geo.u08",1,"Teorema de Euler",R=>{const [C,V,A]=R.pick([[6,8,12],[8,6,12],[12,20,30],[20,12,30],[4,4,6],[5,6,9],[7,10,15],[6,6,10],[8,12,18],[7,7,12],[5,5,8]]), t=R.i(0,2);
  const nom=["caras","vértices","aristas"], dato=[C,V,A], v=dato[t], otros=[0,1,2].filter(i=>i!==t);
  return {q:`Un poliedro convexo tiene ${dato[otros[0]]} ${nom[otros[0]]} y ${dato[otros[1]]} ${nom[otros[1]]}. ¿Cuántas ${nom[t]} tiene?`,n:v,w:[v+2,v-2,v+4,dato[otros[0]]+dato[otros[1]]],e:`Euler: C + V = A + 2 → ${t===0?`C + ${V} = ${A} + 2`:t===1?`${C} + V = ${A} + 2`:`${C} + ${V} = A + 2`} → ${nom[t]} = ${v}.`}});
add("geo.u08",2,"Cubo",R=>{const a=R.i(2,10), t=R.i(0,2);
  if(t===0) return {q:`La diagonal de un cubo mide ${RAD(a,3)} cm. Halla su volumen.`.replace("1√3","√3"),n:a**3,s:" cm³",w:[a*a*6,3*a**3,a*a,(a+1)**3],e:`Diagonal = a√3 → a = ${a}. V = a³ = ${a**3} cm³.`};
  if(t===1) return {q:`El área total de un cubo es ${6*a*a} cm². Halla su volumen.`,n:a**3,s:" cm³",w:[6*a*a,a*a,a**3*6/4|0,(a+1)**3],e:`6a² = ${6*a*a} → a² = ${a*a} → a = ${a}. V = ${a**3} cm³.`};
  return {q:`El volumen de un cubo es ${a**3} cm³. Halla la longitud de su diagonal.`,c:RAD(a,3)+" cm",w:[RAD(a,2)+" cm",N(3*a)+" cm",RAD(a*a,3)+" cm",N(a)+" cm",RAD(2*a,3)+" cm"].map(x=>x.replace(/^1√/,"√")),e:`a = ∛${a**3} = ${a}. Diagonal = a√3 = ${RAD(a,3)} cm.`.replace(/= 1√/,"= √")}});
add("geo.u08",3,"Paralelepípedo",R=>{const [p,q,r,d]=R.pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[3,4,12,13],[2,10,11,15]]), k=R.i(1,3), [a,b,c,D]=[p*k,q*k,r*k,d*k], t=R.i(0,2);
  if(t===0) return {q:`Un paralelepípedo rectangular tiene aristas de ${a}, ${b} y ${c} cm. Halla su diagonal.`,n:D,s:" cm",w:[a+b+c,Math.round(Math.sqrt(a*a+b*b)),D+1,Math.round(Math.sqrt(b*b+c*c))],e:`D = √(a² + b² + c²) = √(${a*a} + ${b*b} + ${c*c}) = √${D*D} = ${D} cm.`};
  if(t===1) return {q:`Un paralelepípedo rectangular tiene aristas de ${a}, ${b} y ${c} cm. Halla su área total.`,n:2*(a*b+b*c+a*c),s:" cm²",w:[a*b+b*c+a*c,a*b*c,4*(a+b+c),2*(a*b+b*c)],e:`At = 2(ab + bc + ac) = 2(${a*b} + ${b*c} + ${a*c}) = ${2*(a*b+b*c+a*c)} cm².`};
  return {q:`Un paralelepípedo rectangular tiene aristas de ${a}, ${b} y ${c} cm. Halla su volumen.`,n:a*b*c,s:" cm³",w:[2*(a*b+b*c+a*c),a*b+b*c+a*c,a*b*c/2|0,(a+b+c)*2],e:`V = a·b·c = ${a}·${b}·${c} = ${a*b*c} cm³.`}});
add("geo.u08",2,"Prisma triangular",R=>{const [a,b]=tri(R,30), h=R.i(3,15), V=a*b*h/2;
  return {q:`La base de un prisma recto es un triángulo rectángulo de catetos ${a} cm y ${b} cm. Si la altura del prisma es ${h} cm, halla su volumen.`,n:V,s:" cm³",w:[a*b*h,V/3===Math.round(V/3)?V/3:V+h,a*b/2+h,(a+b)*h],e:`Área de la base: ${a}·${b}/2 = ${a*b/2}. V = Ab·h = ${a*b/2}·${h} = ${V} cm³.`}});
add("geo.u08",4,"Pirámide cuadrangular regular",R=>{const [m,h,ap]=R.pick([[3,4,5],[4,3,5],[5,12,13],[6,8,10],[8,6,10],[12,5,13],[8,15,17]]), k=R.i(1,2), [mm,hh,aa]=[m*k,h*k,ap*k], l=2*mm, t=R.coin();
  if(t) return {q:`Una pirámide cuadrangular regular tiene arista básica ${l} cm y altura ${hh} cm. Halla su área lateral.`,n:2*l*aa,s:" cm²",w:[2*l*hh,l*aa,4*l*aa,2*l*aa+l*l],e:`Apotema de la pirámide: √(${hh}² + ${mm}²) = ${aa}. AL = (perímetro de la base · apotema)/2 = ${4*l}·${aa}/2 = ${2*l*aa} cm².`};
  return {q:`Una pirámide cuadrangular regular tiene arista básica ${l} cm y su apotema (altura de cada cara) mide ${aa} cm. Halla su volumen.`,n:l*l*hh/3,s:" cm³",w:[l*l*hh,l*l*aa/3===Math.round(l*l*aa/3)?l*l*aa/3:l*l*hh/2,l*l*hh/2,(l*l*hh/3)+l],
    e:`Altura: √(${aa}² − ${mm}²) = ${hh}. V = (Ab·h)/3 = ${l*l}·${hh}/3 = ${N(l*l*hh/3)} cm³.`}});

// ---------- geo.u09 · Cilindro, cono y esfera
add("geo.u09",1,"Cilindro",R=>{const r=R.i(1,9), h=R.i(2,15), t=R.coin();
  return t?{q:`Halla el volumen de un cilindro de radio ${r} cm y altura ${h} cm.`,c:PI(r*r*h)+" cm³",w:[PI(2*r*h),PI(r*h),PI(r*r*h*2),PI(r*r*h,3),PI(2*r*r*h+1)].map(x=>x+" cm³"),e:`V = πr²h = π·${r*r}·${h} = ${PI(r*r*h)} cm³.`}
    :{q:`Halla el área lateral de un cilindro de radio ${r} cm y altura ${h} cm.`,c:PI(2*r*h)+" cm²",w:[PI(r*h),PI(r*r*h),PI(2*r*h+2*r*r),PI(4*r*h),PI(2*r*h+1)].map(x=>x+" cm²"),e:`AL = 2πrh = 2π·${r}·${h} = ${PI(2*r*h)} cm².`}});
add("geo.u09",2,"Esfera",R=>{const r=R.i(1,9), t=R.coin();
  if(t) return {q:`Halla el área de una esfera de radio ${r} cm.`,c:PI(4*r*r)+" cm²",w:[PI(r*r),PI(2*r*r),PI(4*r*r*r,3),PI(8*r*r)].map(x=>x+" cm²"),e:`A = 4πr² = 4π·${r*r} = ${PI(4*r*r)} cm².`};
  const [n,d]=fr(4*r**3,3);
  return {q:`Halla el volumen de una esfera de radio ${r} cm.`,c:PI(n,d)+" cm³",w:[PI(4*r*r),PI(r**3),PI(4*r**3),PI(2*r**3,3)].filter(x=>x!==PI(n,d)).map(x=>x+" cm³"),e:`V = (4/3)πr³ = (4/3)π·${r**3} = ${PI(n,d)} cm³.`}});
add("geo.u09",3,"Cono",R=>{const [a,b,g]=tri(R,30), t=R.coin(), r=t?a:b, h=t?b:a;
  return R.coin()?{q:`Un cono recto tiene radio ${r} cm y generatriz ${g} cm. Halla su volumen.`,c:PI(r*r*h,3)+" cm³",w:[PI(r*r*h),PI(r*r*g,3),PI(r*g),PI(r*r*h,2)].map(x=>x+" cm³"),e:`Altura: √(${g}² − ${r}²) = ${h}. V = πr²h/3 = π·${r*r}·${h}/3 = ${PI(r*r*h,3)} cm³.`}
    :{q:`Un cono recto tiene radio ${r} cm y altura ${h} cm. Halla su área lateral.`,c:PI(r*g)+" cm²",w:[PI(r*h),PI(r*g+r*r),PI(2*r*g),PI(r*r*h,3)].map(x=>x+" cm²"),e:`Generatriz: √(${r}² + ${h}²) = ${g}. AL = πrg = π·${r}·${g} = ${PI(r*g)} cm².`}});
add("geo.u09",3,"Fundir una esfera",R=>{for(let t=0;t<40;t++){const Rr=R.i(2,9), r=R.i(1,9), h=4*Rr**3/(3*r*r); if(!Number.isInteger(h)||h>200) continue;
    return {q:`Una esfera de metal de radio ${Rr} cm se funde para formar un cilindro de radio ${r} cm. ¿Cuál es la altura del cilindro?`,n:h,s:" cm",w:[Rr**3/(r*r)===Math.round(Rr**3/(r*r))?Rr**3/(r*r):h+3,4*Rr*Rr/(3*r)===Math.round(4*Rr*Rr/(3*r))?4*Rr*Rr/(3*r):h*2,h/2===Math.round(h/2)?h/2:h-1,h+1],
      e:`Volúmenes iguales: (4/3)π·${Rr}³ = π·${r}²·h → h = 4·${Rr**3}/(3·${r*r}) = ${h} cm.`}} return null});
add("geo.u09",4,"Tronco de cono",R=>{const Rr=R.i(3,9), r=R.i(1,Rr-1), h=R.pick([3,6,9]), V=h*(Rr*Rr+r*r+Rr*r)/3;
  return {q:`Un tronco de cono tiene radios de ${Rr} cm y ${r} cm, y altura ${h} cm. Halla su volumen.`,c:PI(V)+" cm³",w:[PI(h*(Rr*Rr+r*r)/3===Math.round(h*(Rr*Rr+r*r)/3)?h*(Rr*Rr+r*r)/3:V+1),PI(h*(Rr*Rr+r*r+Rr*r)),PI(h*(Rr+r)**2/4===Math.round(h*(Rr+r)**2/4)?h*(Rr+r)**2/4:V*2),PI(h*Rr*Rr/3)].map(x=>x+" cm³"),
    e:`V = (πh/3)(R² + r² + Rr) = (π·${h}/3)(${Rr*Rr} + ${r*r} + ${Rr*r}) = ${PI(h/3)}·${Rr*Rr+r*r+Rr*r} = ${PI(V)} cm³.`}});

// ---------- geo.u10 · Geometría analítica: recta
const PT=(x,y)=>`(${N(x)}; ${N(y)})`;
add("geo.u10",1,"Distancia entre dos puntos",R=>{const [a,b,c]=tri(R,40), x1=R.i(-8,8), y1=R.i(-8,8), sx=R.pick([1,-1]), sy=R.pick([1,-1]), sw=R.coin(), dx=sw?a:b, dy=sw?b:a;
  return {q:`Halla la distancia entre los puntos A${PT(x1,y1)} y B${PT(x1+sx*dx,y1+sy*dy)}.`,n:c,w:[a+b,c+1,Math.round(Math.sqrt(Math.abs(dx*dx-dy*dy)))||c-1,c*c],e:`d = √[(Δx)² + (Δy)²] = √(${dx}² + ${dy}²) = √${c*c} = ${c}.`}});
add("geo.u10",1,"Punto medio",R=>{const x1=R.i(-10,10), y1=R.i(-10,10), x2=x1+2*R.i(-6,6), y2=y1+2*R.i(-6,6); if(x1===x2&&y1===y2) return null; const M=PT((x1+x2)/2,(y1+y2)/2);
  return {q:`Halla el punto medio del segmento de extremos A${PT(x1,y1)} y B${PT(x2,y2)}.`,c:M,w:[PT((x2-x1)/2,(y2-y1)/2),PT(x1+x2,y1+y2),PT((x1+y1)/2,(x2+y2)/2),PT((y1+y2)/2,(x1+x2)/2),PT((x1+x2)/2+1,(y1+y2)/2)],
    e:`M = ((x₁ + x₂)/2; (y₁ + y₂)/2) = ((${N(x1)} + ${P(x2)})/2; (${N(y1)} + ${P(y2)})/2) = ${M}.`}});
add("geo.u10",2,"Pendiente",R=>{const x1=R.i(-8,8), y1=R.i(-8,8), x2=R.i(-8,8), y2=R.i(-8,8); if(x1===x2||y1===y2) return null;
  return {q:`Halla la pendiente de la recta que pasa por A${PT(x1,y1)} y B${PT(x2,y2)}.`,c:FS(y2-y1,x2-x1),w:[FS(x2-x1,y2-y1),FS(y1-y2,x2-x1),FS(y2+y1,x2+x1||1),FS(-(x2-x1),y2-y1)],e:`m = (y₂ − y₁)/(x₂ − x₁) = (${N(y2)} − ${P(y1)})/(${N(x2)} − ${P(x1)}) = ${FS(y2-y1,x2-x1)}.`}});
add("geo.u10",3,"Ecuación de la recta",R=>{const m=R.i(-5,5), x0=R.i(-6,6), y0=R.i(-8,8); if(!m) return null; const b=y0-m*x0, t=R.coin();
  if(t) return {q:`Una recta de pendiente ${N(m)} pasa por el punto ${PT(x0,y0)}. ¿En qué punto corta al eje Y?`,c:PT(0,b),w:[PT(0,y0+m*x0),PT(0,-b),PT(b,0),PT(0,m),PT(0,b+m)],e:`y ${y0<0?"+":"−"} ${Math.abs(y0)} = ${N(m)}(x ${x0<0?"+":"−"} ${Math.abs(x0)}) → y = ${m===1?"":m===-1?MENOS:N(m)}x${b?` ${b<0?"−":"+"} ${Math.abs(b)}`:""}. Con x = 0: y = ${N(b)} → ${PT(0,b)}.`};
  const mp=FS(-1,m);
  return {q:`Halla la pendiente de una recta perpendicular a la recta y = ${N(m)}x ${b<0?"−":"+"} ${Math.abs(b)}.`.replace("y = 1x","y = x").replace("y = −1x","y = −x"),c:mp,w:[FS(1,m),N(-m),N(m),FS(-m,1)===mp?FS(m+1,1):N(-m),FS(b,m||1)].filter(x=>x!==mp),e:`Rectas perpendiculares: m₁·m₂ = −1. Aquí m₁ = ${N(m)}, así que m₂ = −1/m₁ = ${mp}.`}});
add("geo.u10",4,"Distancia de un punto a una recta",R=>{const [a,b,c]=R.pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10]]), sa=R.pick([1,-1]), A=a*sa, B=b, x0=R.i(-5,5), y0=R.i(-5,5), d=R.i(1,6), C0=-(A*x0+B*y0)+d*c*R.pick([1,-1]);
  const ln=`${N(A)}x + ${B}y ${C0<0?"−":"+"} ${Math.abs(C0)} = 0`.replace("+ 0 = 0","= 0").replace(/^1x/,"x").replace(/^−1x/,"−x");
  return {q:`Halla la distancia del punto ${PT(x0,y0)} a la recta ${ln}.`,n:d,w:[d*c,d+1,Math.abs(A*x0+B*y0+C0)/(a+b)===d?d+2:Math.round(Math.abs(A*x0+B*y0+C0)/(a+b)),Math.abs(C0)/c===d?d*2:Math.round(Math.abs(C0)/c)].filter(v=>v>0),
    e:`d = |Ax₀ + By₀ + C|/√(A² + B²) = |${N(A)}·${P(x0)} + ${B}·${P(y0)} ${C0<0?"−":"+"} ${Math.abs(C0)}|/√(${a*a} + ${b*b}) = ${Math.abs(A*x0+B*y0+C0)}/${c} = ${d}.`}});

// ---------- geo.u11 · Parábola y elipse
add("geo.u11",2,"Parábola con vértice en el origen",R=>{const p=R.i(1,6)*R.pick([1,-1]), v=R.coin(), t=R.i(0,2);
  const ec=v?`y² = ${N(4*p)}x`:`x² = ${N(4*p)}y`, F=v?PT(p,0):PT(0,p), Dz=v?`x = ${N(-p)}`:`y = ${N(-p)}`;
  if(t===0) return {q:`Halla el foco de la parábola ${ec}.`,c:F,w:[v?PT(0,p):PT(p,0),v?PT(-p,0):PT(0,-p),v?PT(4*p,0):PT(0,4*p),v?PT(2*p,0):PT(0,2*p)],e:`${v?"y² = 4px":"x² = 4py"} → 4p = ${N(4*p)} → p = ${N(p)}. Foco: ${F}.`};
  if(t===1) return {q:`Halla la ecuación de la directriz de la parábola ${ec}.`,c:Dz,w:[v?`x = ${N(p)}`:`y = ${N(p)}`,v?`y = ${N(-p)}`:`x = ${N(-p)}`,v?`x = ${N(-4*p)}`:`y = ${N(-4*p)}`,v?`x = ${N(-2*p)}`:`y = ${N(-2*p)}`],e:`4p = ${N(4*p)} → p = ${N(p)}. La directriz está a p del vértice, del lado opuesto al foco: ${Dz}.`};
  return {q:`Halla la longitud del lado recto de la parábola ${ec}.`,n:Math.abs(4*p),w:[Math.abs(p),Math.abs(2*p),Math.abs(8*p),Math.abs(4*p)+1],e:`Lado recto = |4p| = ${Math.abs(4*p)}.`}});
add("geo.u11",3,"Parábola con vértice (h; k)",R=>{const h=R.i(-5,5), k=R.i(-5,5), p=R.i(1,4)*R.pick([1,-1]), F=PT(h+p,k);
  const X=v=>v===0?"x":`(x ${v<0?"+":"−"} ${Math.abs(v)})`, Y=v=>v===0?"y":`(y ${v<0?"+":"−"} ${Math.abs(v)})`;
  return {q:`Halla el foco de la parábola ${Y(k)}² = ${N(4*p)}${X(h)}.`,c:F,w:[PT(h,k+p),PT(-h+p,-k),PT(h+4*p,k),PT(h-p,k),PT(p,0)].filter(x=>x!==F),e:`Vértice (${N(h)}; ${N(k)}), 4p = ${N(4*p)} → p = ${N(p)}; abre en dirección del eje X. Foco = (h + p; k) = ${F}.`}});
add("geo.u11",3,"Elipse: focos y excentricidad",R=>{const [b0,c0,a0]=R.pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,6,10],[6,8,10],[15,8,17],[8,15,17]]), t=R.i(0,2);
  const ec=`x²/${a0*a0} + y²/${b0*b0} = 1`;
  if(t===0) return {q:`Halla los focos de la elipse ${ec}.`,c:`(±${c0}; 0)`,w:[`(0; ±${c0})`,`(±${a0}; 0)`,`(±${b0}; 0)`,`(±${a0+b0}; 0)`],e:`a² = ${a0*a0}, b² = ${b0*b0}. c² = a² − b² = ${c0*c0} → c = ${c0}. Focos en el eje mayor (X): (±${c0}; 0).`};
  if(t===1) return {q:`Halla la excentricidad de la elipse ${ec}.`,c:FS(c0,a0),w:[FS(b0,a0),FS(a0,c0),FS(c0,b0),FS(b0,c0)],e:`c = √(${a0*a0} − ${b0*b0}) = ${c0}. e = c/a = ${FS(c0,a0)}.`};
  return {q:`Halla la distancia entre los focos de la elipse ${ec}.`,n:2*c0,w:[c0,2*a0,2*b0,a0+b0],e:`c = √(${a0*a0} − ${b0*b0}) = ${c0}. Distancia focal = 2c = ${2*c0}.`}});
add("geo.u11",4,"Elipse: lado recto y suma de distancias",R=>{const a=R.i(3,10), b=R.i(2,a-1), t=R.coin(), ec=`x²/${a*a} + y²/${b*b} = 1`;
  return t?{q:`Halla la longitud del lado recto de la elipse ${ec}.`,c:FS(2*b*b,a),w:[FS(2*a*a,b),FS(b*b,a),FS(2*b,a),N(2*b)],e:`Lado recto = 2b²/a = 2·${b*b}/${a} = ${FS(2*b*b,a)}.`}
    :{q:`Para cualquier punto P de la elipse ${ec}, ¿cuánto suman las distancias de P a los dos focos?`,n:2*a,w:[2*b,a+b,a,Math.round(2*Math.sqrt(a*a-b*b)*10)/10],e:`Por definición de elipse, PF₁ + PF₂ = 2a = 2·${a} = ${2*a}.`}});
});
