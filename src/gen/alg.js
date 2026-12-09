// Álgebra · plantillas (ver gen/base.js)
GENT.push(function(H){const {add,N,FS,fr,gcd,lcm,comb,MENOS}=H;
const SUP=n=>String(n).replace(/-/g,"⁻").replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const P=x=>x<0?"("+N(x)+")":N(x);
// polinomio con coeficientes de mayor a menor grado: [2,-5,3] → "2x² − 5x + 3"
function POL(cs,v="x"){const g=cs.length-1, t=[];
  cs.forEach((c,i)=>{if(!c) return; const e=g-i, a=Math.abs(c), sg=c<0?MENOS:"+";
    const coef=e===0?String(a):a===1?"":String(a), lit=e===0?"":e===1?v:v+SUP(e);
    t.push([sg,coef+lit])});
  if(!t.length) return "0";
  return t.map(([s,x],i)=>i===0?(s==="+"?"":MENOS)+x:` ${s} ${x}`).join("")}
// a + bi
function CX(a,b){if(!b) return N(a); const bi=(Math.abs(b)===1?"":String(Math.abs(b)))+"i"; if(!a) return (b<0?MENOS:"")+bi; return N(a)+(b<0?" − ":" + ")+bi}
// intervalos: IV(a,ca,b,cb) con ±Infinity
const ext=(x,lado)=>x===-Infinity?"−∞":x===Infinity?"+∞":N(x);
function IV(a,ca,b,cb){return (ca&&isFinite(a)?"[":"⟨")+ext(a)+"; "+ext(b)+(cb&&isFinite(b)?"]":"⟩")}
const LIN=(a,b,v="x")=>POL([a,b],v);

// ---------- alg.u01 · Exponentes, radicales y productos notables
add("alg.u01",1,"Leyes de exponentes",R=>{const k=R.i(0,4), b=R.i(1,4), c=R.i(1,3), a=k-2*b+3*c; if(a<1||a>12) return null;
  return {q:`Calcula E = (3${SUP(a)} · 9${SUP(b)}) / 27${SUP(c)}`,n:3**k,w:[3**(a+b-c)>3**8?3**(k+2):3**(a+b-c),3**(k+1),3**Math.max(0,k-1),3*k,9**k],
    e:`Todo en base 3: 9${SUP(b)} = 3${SUP(2*b)} y 27${SUP(c)} = 3${SUP(3*c)}. E = 3${SUP(a)}⁺${SUP(2*b)}⁻${SUP(3*c)} = 3${SUP(k)} = ${3**k}.`}});
add("alg.u01",2,"Productos notables: a² + b²",R=>{const s=R.i(2,12)*R.pick([1,1,-1]), p=R.i(-10,20); if(!p) return null;
  return {q:`Si a + b = ${N(s)} y ab = ${N(p)}, halla a² + b².`,n:s*s-2*p,w:[s*s-p,s*s+2*p,s*s,s*s-4*p,s*s+p],e:`(a + b)² = a² + b² + 2ab → a² + b² = ${P(s)}² − 2·${P(p)} = ${s*s} ${p<0?"+":"−"} ${Math.abs(2*p)} = ${N(s*s-2*p)}.`}});
add("alg.u01",2,"Productos notables: x + 1/x",R=>{const k=R.i(3,12);
  return {q:`Si x + 1/x = ${k}, halla x² + 1/x².`,n:k*k-2,w:[k*k,k*k+2,2*k-2,k*k-1],e:`Eleva al cuadrado: x² + 2 + 1/x² = ${k*k} → x² + 1/x² = ${k*k} − 2 = ${k*k-2}.`}});
add("alg.u01",3,"Productos notables: cubos",R=>{if(R.coin()){const k=R.i(2,7); return {q:`Si x + 1/x = ${k}, halla x³ + 1/x³.`,n:k**3-3*k,w:[k**3,k**3-3,k**3+3*k,k**3-k],
      e:`(x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x) → ${k**3} = x³ + 1/x³ + 3·${k} → x³ + 1/x³ = ${k**3-3*k}.`}}
  const s=R.i(2,8), p=R.i(1,12);
  return {q:`Si a + b = ${s} y ab = ${p}, halla a³ + b³.`,n:s**3-3*p*s,w:[s**3-3*p,s**3+3*p*s,s**3-p*s,s**3],e:`a³ + b³ = (a + b)³ − 3ab(a + b) = ${s**3} − 3·${p}·${s} = ${N(s**3-3*p*s)}.`}});
add("alg.u01",4,"Ecuación exponencial",R=>{const a=R.pick([2,3]), m=R.i(1,3), x=R.i(1,5), Nn=a**x*(a**m+1);
  return {q:`Resuelve ${a}ˣ⁺${SUP(m)} + ${a}ˣ = ${Nn}.`,n:x,w:[x+1,x-1,x+m,x+2],e:`Factoriza ${a}ˣ: ${a}ˣ(${a}${SUP(m)} + 1) = ${a}ˣ·${a**m+1} = ${Nn} → ${a}ˣ = ${a**x} → x = ${x}.`}});

// ---------- alg.u02 · Ecuaciones de primer y segundo grado
add("alg.u02",1,"Ecuación lineal",R=>{const x=R.i(-8,12), a=R.i(2,7), b=R.i(-6,6), c=R.i(-10,10), d=R.i(1,9); if(a===d||!c||!b) return null; const e=a*(x-b)+c-d*x;
  return {q:`Resuelve ${a}(${LIN(1,-b)}) ${c<0?"−":"+"} ${Math.abs(c)} = ${LIN(d,e)}`,n:x,w:[-x,x+1,(e-c)/(a-d)===x?x-1:Math.round((e-c)/(a-d)),x+2,Math.round((e+a*b-c)/(a+d))],
    e:`${a}x ${-a*b<0?"−":"+"} ${Math.abs(a*b)} ${c<0?"−":"+"} ${Math.abs(c)} = ${LIN(d,e)} → ${a}x − ${LIN(d,0)} = ${N(e)} ${a*b-c<0?"−":"+"} ${Math.abs(a*b-c)} → ${LIN(a-d,0)} = ${N(e+a*b-c)} → x = ${N(x)}.`}});
add("alg.u02",2,"Planteo con edades",R=>{for(let t=0;t<40;t++){const k=R.i(3,5), m=R.i(2,k-1), n=R.i(2,12); const L=n*(m-1)/(k-m); if(!Number.isInteger(L)||L<2) continue; const A=k*L;
    const pide=R.coin();
    return {q:`Hoy la edad de Ana es ${["","","el doble","el triple","el cuádruple","el quíntuple"][k]} de la de Luis. Dentro de ${n} años, la edad de Ana será ${["","","el doble","el triple","el cuádruple"][m]} de la de Luis. ¿Qué edad tiene hoy ${pide?"Ana":"Luis"}?`,n:pide?A:L,s:" años",
      w:pide?[L,A+n,k*n,A-n,m*L]:[A,L+n,n,L*2],e:`Luis: x; Ana: ${k}x. Dentro de ${n} años: ${k}x + ${n} = ${m}(x + ${n}) → ${k-m===1?`x = ${L}`:`${k-m}x = ${n*(m-1)} → x = ${L}`}. Ana: ${A}.`}} return null});
add("alg.u02",2,"Ecuación cuadrática",R=>{const r1=R.i(-9,9), r2=R.i(-9,9), a=R.pick([1,1,2]); if(r1===r2||!r1||!r2) return null; const S=r1+r2, Pp=r1*r2, may=Math.max(r1,r2);
  return {q:`Halla la mayor raíz de ${POL([a,-a*S,a*Pp])} = 0.`,n:may,w:[-Math.min(r1,r2),-may,Math.min(r1,r2),S,Pp],
    e:`${a>1?`Divide entre ${a}: ${POL([1,-S,Pp])} = 0. `:""}Busca dos números que sumen ${N(S)} y multipliquen ${N(Pp)}: (x ${r1<0?"+":"−"} ${Math.abs(r1)})(x ${r2<0?"+":"−"} ${Math.abs(r2)}) = 0 → x = ${N(r1)} o x = ${N(r2)}. Mayor: ${N(may)}.`}});
add("alg.u02",3,"Propiedades de las raíces",R=>{const a=R.i(1,4), b=R.i(-12,12), c=R.i(-9,9); if(!b||!c) return null; const t=R.i(0,1);
  if(t) return {q:`Si x₁ y x₂ son las raíces de ${POL([a,b,c])} = 0, halla 1/x₁ + 1/x₂.`,c:FS(-b,c),w:[FS(b,c),FS(c,-b),FS(-b,a),FS(-c,b),FS(-b,c*a)],
    e:`x₁ + x₂ = −b/a = ${FS(-b,a)} y x₁x₂ = c/a = ${FS(c,a)}. 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = ${FS(-b,c)}.`};
  return {q:`Si x₁ y x₂ son las raíces de ${POL([a,b,c])} = 0, halla x₁² + x₂².`,c:FS(b*b-2*a*c,a*a),w:[FS(b*b-a*c,a*a),FS(b*b+2*a*c,a*a),FS(b*b,a*a),FS(b*b-2*c,a),FS(b*b-4*a*c,a*a)],
    e:`x₁ + x₂ = ${FS(-b,a)}, x₁x₂ = ${FS(c,a)}. x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ${FS(b*b,a*a)} − ${FS(2*c,a)} = ${FS(b*b-2*a*c,a*a)}.`}});
add("alg.u02",4,"Discriminante: raíz doble",R=>{const r=R.i(2,7), b=r*r, a=R.i(-2*r+1,2*r-1); if(!a) return null; const m=2*r-a;
  return {q:`Halla el valor positivo de m para que la ecuación x² + (m ${a<0?"−":"+"} ${Math.abs(a)})x + ${b} = 0 tenga raíces iguales.`,n:m,w:[2*r+a,-2*r-a>0?-2*r-a:m+2,r-a,2*r,b-a],
    e:`Raíces iguales: Δ = 0 → (m ${a<0?"−":"+"} ${Math.abs(a)})² − 4·${b} = 0 → m ${a<0?"−":"+"} ${Math.abs(a)} = ±${2*r} → m = ${m} o m = ${N(-2*r-a)}. El positivo: ${m}.`}});

// ---------- alg.u03 · Valor absoluto y complejos
add("alg.u03",1,"Ecuación con valor absoluto",R=>{const a=R.i(-8,10), b=R.i(2,12), t=R.coin();
  return {q:`Halla ${t?"la suma":"el producto"} de las soluciones de |x ${a<0?"+":"−"} ${Math.abs(a)}| = ${b}.`,n:t?2*a:a*a-b*b,w:t?[2*b,0,a+b,-2*a,a]:[a*a+b*b,-(a*a-b*b),a*b,b*b-2*a],
    e:`x ${a<0?"+":"−"} ${Math.abs(a)} = ${b} → x = ${N(a+b)}; x ${a<0?"+":"−"} ${Math.abs(a)} = −${b} → x = ${N(a-b)}. ${t?`Suma: ${N(2*a)}.`:`Producto: ${P(a+b)}·${P(a-b)} = ${N(a*a-b*b)}.`}`}});
add("alg.u03",2,"Valor absoluto: dos casos",R=>{const p=R.pick([2,3,4]), q=R.i(-12,12), r=R.i(2,15), x1=(q+r)/p, x2=(q-r)/p;
  return {q:`Halla la suma de las soluciones de |${p}x ${q<0?"+":"−"} ${Math.abs(q)}| = ${r}.`,c:FS(2*q,p),w:[FS(2*r,p),FS(q,p),FS(2*q,1),FS(-2*q,p),FS(q+r,p)],
    e:`${p}x ${q<0?"+":"−"} ${Math.abs(q)} = ${r} → x = ${FS(q+r,p)}; ${p}x ${q<0?"+":"−"} ${Math.abs(q)} = −${r} → x = ${FS(q-r,p)}. Suma: ${FS(2*q,p)}.`}});
add("alg.u03",2,"Producto de complejos",R=>{const a=R.i(-5,6), b=R.i(-5,6), c=R.i(-5,6), d=R.i(-5,6); if(!b||!d||!a||!c) return null; const x=a*c-b*d, y=a*d+b*c;
  return {q:`Efectúa (${CX(a,b)})(${CX(c,d)}).`,c:CX(x,y),w:[CX(a*c+b*d,y),CX(a*c,b*d),CX(x,-y),CX(a*c+b*d,a*d-b*c),CX(x,a*d)],
    e:`(${CX(a,b)})(${CX(c,d)}) = ${N(a*c)} ${a*d<0?"−":"+"} ${Math.abs(a*d)}i ${b*c<0?"−":"+"} ${Math.abs(b*c)}i ${b*d<0?"−":"+"} ${Math.abs(b*d)}i². Como i² = −1: ${CX(x,y)}.`}});
const IP=[[1,0],[0,1],[-1,0],[0,-1]];
add("alg.u03",3,"Potencias de i",R=>{const ns=[0,1,2].map(()=>R.i(10,120)); let a=0,b=0; ns.forEach(n=>{a+=IP[n%4][0]; b+=IP[n%4][1]});
  const mal=ns.map(n=>IP[(n+1)%4]).reduce((s,v)=>[s[0]+v[0],s[1]+v[1]],[0,0]);
  return {q:`Calcula i${SUP(ns[0])} + i${SUP(ns[1])} + i${SUP(ns[2])}.`,c:CX(a,b),w:[CX(mal[0],mal[1]),CX(-a,-b),CX(b,a),CX(a,-b),"3i","0","1"].filter(x=>x!==CX(a,b)),
    e:`Las potencias de i se repiten cada 4: iⁿ depende del resto de n ÷ 4 (0 → 1, 1 → i, 2 → −1, 3 → −i). Restos: ${ns.map(n=>n%4).join(", ")}. Suma: ${CX(a,b)}.`}});
add("alg.u03",4,"Potencia de 1 ± i",R=>{const n=2*R.i(2,6), s=R.pick([1,-1]), k=n/2; const base=[0,2*s]; // (1+si)² = 2si
  const pw=IP[(((s>0?1:3)*k)%4)], m=2**k, x=pw[0]*m, y=pw[1]*m;
  return {q:`Calcula (1 ${s>0?"+":"−"} i)${SUP(n)}.`,c:CX(x,y),w:[CX(-x,-y),CX(y,x),CX(m,0),CX(0,m*(y?-Math.sign(y):1)),CX(2**n,0)].filter(z=>z!==CX(x,y)),
    e:`(1 ${s>0?"+":"−"} i)² = 1 ${s>0?"+":"−"} 2i + i² = ${s>0?"":"−"}2i. Entonces (1 ${s>0?"+":"−"} i)${SUP(n)} = (${s>0?"":"−"}2i)${SUP(k)} = ${CX(x,y)}.`}});

// ---------- alg.u04 · Polinomios
add("alg.u04",1,"Valor numérico",R=>{const a=R.i(1,5)*R.pick([1,-1]), b=R.i(-9,9), c=R.i(-12,12), k=R.i(-4,5); if(!b||!c) return null; const v=a*k*k+b*k+c;
  return {q:`Si P(x) = ${POL([a,b,c])}, halla P(${N(k)}).`,n:v,w:[a*k*k-b*k+c,-a*k*k+b*k+c,a*2*k+b*k+c,v+c,a*k+b*k+c],e:`P(${N(k)}) = ${N(a)}·${P(k)}² ${b<0?"−":"+"} ${Math.abs(b)}·${P(k)} ${c<0?"−":"+"} ${Math.abs(c)} = ${N(a*k*k)} ${b*k<0?"−":"+"} ${Math.abs(b*k)} ${c<0?"−":"+"} ${Math.abs(c)} = ${N(v)}.`}});
add("alg.u04",2,"Grados de un monomio",R=>{const s=R.i(1,6), t=R.i(1,5), a=R.i(1,8), b=R.i(1,8), gx=a+s, gy=b+t, GA=gx+gy;
  return {q:`En el monomio M(x; y) = 7x^(a + ${s}) y^(b + ${t}), el grado relativo a x es ${gx} y el grado absoluto es ${GA}. Halla a + b.`,n:a+b,w:[gx+gy,a+b+s,a*b,GA-s-t+2,a+b-1],
    e:`GR(x) = a + ${s} = ${gx} → a = ${a}. GA = (a + ${s}) + (b + ${t}) = ${GA} → b + ${t} = ${gy} → b = ${b}. a + b = ${a+b}.`}});
add("alg.u04",3,"P(x + 1)",R=>{const b=R.i(-8,8), c=R.i(-10,10), k=R.i(-3,6), v=(k-1)**2+b*(k-1)+c;
  return {q:`Si P(x + 1) = ${POL([1,b,c])}, halla P(${N(k)}).`,n:v,w:[k*k+b*k+c,(k+1)**2+b*(k+1)+c,v+1,(k-1)**2+b*k+c],
    e:`Haz x + 1 = ${N(k)} → x = ${N(k-1)}. P(${N(k)}) = ${P(k-1)}² ${b<0?"−":"+"} ${Math.abs(b)}·${P(k-1)} ${c<0?"−":"+"} ${Math.abs(c)} = ${N(v)}.`}});
add("alg.u04",3,"Suma de coeficientes y término independiente",R=>{const a=R.i(2,4), b=R.i(1,3), n=R.i(2,5), c=R.i(1,3), d=R.i(1,4), m=R.i(2,4), e=R.i(-9,9), t=R.coin();
  const f=x=>(a*x-b)**n+(c*x+d)**m+e, v=t?f(1):f(0);
  return {q:`Dado P(x) = (${a}x − ${b})${SUP(n)} + (${c>1?c:""}x + ${d})${SUP(m)} ${e<0?"−":"+"} ${Math.abs(e)}, halla ${t?"la suma de sus coeficientes":"su término independiente"}.`,n:v,w:t?[f(0),v-e,(a-b)+(c+d)+e,f(-1)]:[f(1),v-e,(-b)*n+d*m+e,b**n+d**m+e],
    e:t?`Suma de coeficientes = P(1) = (${a-b})${SUP(n)} + (${c+d})${SUP(m)} ${e<0?"−":"+"} ${Math.abs(e)} = ${N(v)}.`:`Término independiente = P(0) = (−${b})${SUP(n)} + ${d}${SUP(m)} ${e<0?"−":"+"} ${Math.abs(e)} = ${N(v)}.`}});
add("alg.u04",4,"Composición de polinomios",R=>{const a=R.i(2,4), b=R.i(-5,6), k=R.i(-3,5); if(!b) return null; const c=a*a, d=a*b+b, v=a*k+b;
  return {q:`Si P(x) = ax + b, con a > 0, y P(P(x)) = ${POL([c,d])}, halla P(${N(k)}).`,n:v,w:[c*k+d,a*k-b,-a*k+b,v+a,b*k+a],
    e:`P(P(x)) = a(ax + b) + b = a²x + ab + b. Entonces a² = ${c} → a = ${a}; ab + b = ${N(d)} → ${a+1}b = ${N(d)} → b = ${N(b)}. P(${N(k)}) = ${a}·${P(k)} ${b<0?"−":"+"} ${Math.abs(b)} = ${N(v)}.`}});

// ---------- alg.u05 · División, cocientes notables y binomio
const ruffini=(cs,a)=>{const q=[cs[0]]; for(let i=1;i<cs.length;i++) q.push(cs[i]+q[i-1]*a); return {q:q.slice(0,-1),r:q[q.length-1]}};
add("alg.u05",1,"Teorema del resto",R=>{const cs=[R.i(1,3),R.i(-6,6),R.i(-8,8),R.i(-10,10)], a=R.i(-3,3); if(!a) return null; const r=ruffini(cs,a).r;
  return {q:`Halla el residuo de dividir ${POL(cs)} entre x ${a<0?"+":"−"} ${Math.abs(a)}.`,n:r,w:[ruffini(cs,-a).r,cs[3],r+cs[0],cs.reduce((s,v)=>s+v,0)],
    e:`Teorema del resto: x ${a<0?"+":"−"} ${Math.abs(a)} = 0 → x = ${N(a)}. Residuo = P(${N(a)}) = ${N(r)}.`}});
add("alg.u05",2,"Regla de Ruffini",R=>{const cs=[R.i(1,3),R.i(-6,6),R.i(-8,8),R.i(-6,6),R.i(-9,9)], a=R.i(-3,3); if(!a) return null; const d=ruffini(cs,a), s=d.q.reduce((x,y)=>x+y,0);
  return {q:`Divide ${POL(cs)} entre x ${a<0?"+":"−"} ${Math.abs(a)} y halla la suma de los coeficientes del cociente.`,n:s,w:[ruffini(cs,-a).q.reduce((x,y)=>x+y,0),s+d.r,d.r,cs.reduce((x,y)=>x+y,0)],
    e:`Ruffini con ${N(a)}: cociente ${POL(d.q)} y residuo ${N(d.r)}. Suma de coeficientes del cociente: ${d.q.map(N).join(" + ").replace(/\+ −/g,"− ")} = ${N(s)}.`}});
add("alg.u05",3,"Binomio de Newton",R=>{const n=R.i(4,8), c=R.pick([1,2,3,-1,-2]), m=R.i(1,n-1), co=comb(n,m)*c**(n-m);
  return {q:`Halla el coeficiente de x${SUP(m)} en el desarrollo de (x ${c<0?"−":"+"} ${Math.abs(c)})${SUP(n)}.`,n:co,w:[comb(n,m),comb(n,m)*c**m,comb(n,m-1)*c**(n-m+1),-co,comb(n,m)*Math.abs(c)**(n-m)+1],
    e:`Término general: C(${n}; k)·xⁿ⁻ᵏ·(${N(c)})ᵏ, con n = ${n}. Para x${SUP(m)}: k = ${n-m}. Coeficiente: C(${n}; ${n-m})·(${N(c)})${SUP(n-m)} = ${comb(n,m)}·${P(c**(n-m))} = ${N(co)}.`.replace("xⁿ⁻ᵏ","xⁿ⁻ᵏ")}});
add("alg.u05",3,"Divisibilidad de polinomios",R=>{const a=R.i(-3,3), m=R.i(-6,6), b=R.i(-8,8); if(!a) return null; const c=-(a**3+m*a*a+b*a);
  return {q:`Halla m para que P(x) = x³ + mx² ${b<0?"−":"+"} ${Math.abs(b)}x ${c<0?"−":"+"} ${Math.abs(c)} sea divisible entre x ${a<0?"+":"−"} ${Math.abs(a)}.`,n:m,w:[-m,m+1,m-1,Math.round(-(-(a**3)+b*(-a)+c)/(a*a))],
    e:`Divisible → residuo 0 → P(${N(a)}) = 0: ${N(a**3)} + ${a*a===1?"":a*a}m ${b*a<0?"−":"+"} ${Math.abs(b*a)} ${c<0?"−":"+"} ${Math.abs(c)} = 0 → ${a*a===1?"":a*a}m = ${N(m*a*a)} → m = ${N(m)}.`}});
add("alg.u05",4,"Cocientes notables",R=>{const n=R.i(5,12), p=R.i(1,4), q=R.i(1,4), k=R.i(2,n-1), t=R.coin();
  const ex=e=>e===0?"":e===1?"":SUP(e), term=`${n-k?"x"+ex(p*(n-k)):""}${k-1?"y"+ex(q*(k-1)):""}`;
  const mal=(a,b)=>`${a?"x"+ex(a):""}${b?"y"+ex(b):""}`||"1";
  if(t) return {q:`¿Cuántos términos tiene el cociente notable de (x${SUP(p*n)} − y${SUP(q*n)}) ÷ (x${p>1?SUP(p):""} − y${q>1?SUP(q):""})?`,n,w:[n+1,n-1,p*n,q*n+1,2*n].filter(v=>v!==n),
    e:`Número de términos = ${p*n}/${p} = ${q*n}/${q} = ${n}.`};
  return {q:`Halla el término ${k} del cociente notable de (x${SUP(p*n)} − y${SUP(q*n)}) ÷ (x${p>1?SUP(p):""} − y${q>1?SUP(q):""}).`,c:term||"1",w:[mal(p*(n-k+1),q*(k-1)),mal(p*(n-k),q*k),mal(p*(n-k-1),q*(k-1)),mal(p*(k-1),q*(n-k)),mal(n-k,k-1)],
    e:`Tiene ${n} términos. Término k = (x${p>1?SUP(p):""})ⁿ⁻ᵏ·(y${q>1?SUP(q):""})ᵏ⁻¹ con n = ${n}, k = ${k}: ${term}.`}});

// ---------- alg.u06 · Factorización
const FAC=(r,v="x")=>`(${v} ${r<0?"+":"−"} ${Math.abs(r)})`;
add("alg.u06",1,"Aspa simple",R=>{const r1=R.i(-9,9), r2=R.i(-9,9); if(!r1||!r2||r1===r2||r1===-r2) return null; const S=r1+r2, Pp=r1*r2;
  return {q:`Un factor primo de ${POL([1,-S,Pp])} es:`,c:FAC(r1),w:[FAC(-r1),FAC(-r2),S?FAC(S):FAC(r1+2),FAC(Pp),r1+1?FAC(r1+1):FAC(r1-1)].filter(x=>x!==FAC(r2)),
    e:`Busca dos números que multiplicados den ${N(Pp)} y sumados den ${N(-S)}: ${N(-r1)} y ${N(-r2)}. ${POL([1,-S,Pp])} = ${FAC(r1)}${FAC(r2)}.`}});
add("alg.u06",2,"Suma de factores primos",R=>{const r1=R.i(-9,9), r2=R.i(-9,9); if(!r1||!r2||r1===r2) return null; const S=r1+r2;
  return {q:`Factoriza ${POL([1,-S,r1*r2])} e indica la suma de sus factores primos.`,c:POL([2,-S]),w:[POL([2,S]),POL([2,-r1*r2]),POL([1,-S]),POL([2,-S+2]),POL([2,S-2])],
    e:`${POL([1,-S,r1*r2])} = ${FAC(r1)}${FAC(r2)}. Suma: ${FAC(r1)} + ${FAC(r2)} = ${POL([2,-S])}.`}});
add("alg.u06",3,"Aspa simple con coeficiente",R=>{const p=R.i(2,4), r=R.i(1,3), q=R.i(-7,7), s=R.i(-7,7); if(!q||!s||gcd(p,q)!==1||gcd(r,s)!==1||p*s===r*q) return null;
  const a=p*r, b=p*s+q*r, c=q*s; const F=(x,y)=>`(${x>1?x:""}x ${y<0?"−":"+"} ${Math.abs(y)})`;
  return {q:`Un factor primo de ${POL([a,b,c])} es:`,c:F(p,q),w:[F(p,-q),F(r,-s),F(p,s),F(q>0?q:-q,p),F(a,c)].filter(x=>x!==F(r,s)),
    e:`Aspa simple: ${a}x² = ${p}x·${r===1?"":r}x y ${N(c)} = ${P(q)}·${P(s)}; en cruz: ${p}x·${P(s)} + ${r===1?"":r}x·${P(q)} = ${N(b)}x ✓. ${POL([a,b,c])} = ${F(p,q)}${F(r,s)}.`}});
add("alg.u06",3,"Agrupación de términos",R=>{const b=R.i(2,9), s=R.coin();
  return {q:`Factoriza x² − y² ${s?"+":"−"} ${b}x ${s?"+":"−"} ${b}y. Un factor primo es:`,c:`(x − y ${s?"+":"−"} ${b})`,w:[`(x − y ${s?"−":"+"} ${b})`,`(x + y ${s?"+":"−"} ${b})`,`(x ${s?"+":"−"} ${b})`,`(x − y)`,`(x + ${b}y)`],
    e:`Agrupa: (x² − y²) ${s?"+":"−"} ${b}(x + y) = (x + y)(x − y) ${s?"+":"−"} ${b}(x + y) = (x + y)(x − y ${s?"+":"−"} ${b}).`}});
add("alg.u06",4,"Número de factores primos",R=>{const a=R.i(1,5), A=a===1?"1":a+"";
  const [txt,n,exp]=R.pick([[`x⁴ − ${a**4}`,3,`(x² + ${a*a})(x + ${a})(x − ${a})`],[`x³ − ${a**3}`,2,`(x − ${a})(x² + ${a}x + ${a*a})`],[`x³ + ${a**3}`,2,`(x + ${a})(x² − ${a}x + ${a*a})`],[`x⁶ − ${a**6}`,4,`(x + ${a})(x − ${a})(x² + ${a}x + ${a*a})(x² − ${a}x + ${a*a})`],[`x⁸ − ${a**8}`,4,`(x⁴ + ${a**4})(x² + ${a*a})(x + ${a})(x − ${a})`],[`x³ − ${a*a}x`,3,`x(x + ${a})(x − ${a})`],[`x⁴ − ${a*a}x²`,3,`x²(x + ${a})(x − ${a}): primos x, (x + ${a}), (x − ${a})`]]);
  return {q:`¿Cuántos factores primos (con coeficientes racionales) tiene ${txt.replace(/x² − 1x/,"x² − x").replace(/ 1x/," x")}?`,n,w:[n+1,n-1,n+2,1].filter(v=>v>0&&v!==n),e:`${txt} = ${exp}. Tiene ${n} factores primos.`.replace(/ 1x/g," x")}});

// ---------- alg.u07 · Ecuaciones de grado superior
const cub=R=>{const r=[R.i(-5,5),R.i(-5,5),R.i(-5,5)]; if(r.some(x=>!x)) return null; const S1=r[0]+r[1]+r[2], S2=r[0]*r[1]+r[0]*r[2]+r[1]*r[2], S3=r[0]*r[1]*r[2]; return {r,S1,S2,S3,pol:POL([1,-S1,S2,-S3])}};
add("alg.u07",2,"Cardano-Vieta",R=>{const c=cub(R); if(!c) return null; const t=R.i(0,2);
  const [nom,v,w,exp]=[["la suma de las raíces",c.S1,[-c.S1,c.S2,c.S3],`x₁ + x₂ + x₃ = −b/a = ${N(c.S1)}`],["x₁x₂ + x₁x₃ + x₂x₃",c.S2,[-c.S2,c.S1,-c.S3],`x₁x₂ + x₁x₃ + x₂x₃ = c/a = ${N(c.S2)}`],["el producto de las raíces",c.S3,[-c.S3,c.S2,c.S1],`x₁x₂x₃ = −d/a = ${N(c.S3)}`]][t];
  return {q:`Si x₁, x₂ y x₃ son las raíces de ${c.pol} = 0, halla ${nom}.`,n:v,w:[...w,v+1],e:`Para ax³ + bx² + cx + d = 0: ${exp}.`}});
add("alg.u07",3,"Suma de cuadrados de raíces",R=>{const c=cub(R); if(!c) return null; const v=c.S1**2-2*c.S2;
  return {q:`Si x₁, x₂ y x₃ son las raíces de ${c.pol} = 0, halla x₁² + x₂² + x₃².`,n:v,w:[c.S1**2,c.S1**2+2*c.S2,c.S1**2-c.S2,v+2],
    e:`x₁ + x₂ + x₃ = ${N(c.S1)} y x₁x₂ + x₁x₃ + x₂x₃ = ${N(c.S2)}. Suma de cuadrados = ${P(c.S1)}² − 2·${P(c.S2)} = ${N(v)}.`}});
add("alg.u07",2,"Ecuación bicuadrada",R=>{const a=R.i(1,6), b=R.i(a+1,9), t=R.coin();
  return {q:`Resuelve x⁴ − ${a*a+b*b}x² + ${a*a*b*b} = 0 y halla ${t?"la mayor raíz":"el producto de sus raíces"}.`,n:t?b:a*a*b*b,w:t?[b*b,a+b,a,a*b]:[a*b,-(a*a*b*b),a*a+b*b,(a*b)**4],
    e:`Haz x² = z: z² − ${a*a+b*b}z + ${a*a*b*b} = 0 → (z − ${a*a})(z − ${b*b}) = 0 → x² = ${a*a} o x² = ${b*b} → x = ±${a}, ±${b}. ${t?`Mayor: ${b}.`:`Producto: (${a})(−${a})(${b})(−${b}) = ${a*a*b*b}.`}`}});
add("alg.u07",3,"Raíz conocida",R=>{const c=cub(R); if(!c) return null; const k=R.i(0,2), x=c.r[k];
  return {q:`Una raíz de ${c.pol} = 0 es ${N(x)}. Halla la suma de las otras dos raíces.`,n:c.S1-x,w:[c.S1,-c.S1-x,c.S1+x,c.S3/x],e:`La suma de las tres es ${N(c.S1)}. Las otras dos suman ${N(c.S1)} − ${P(x)} = ${N(c.S1-x)}.`}});
add("alg.u07",4,"Suma de inversas de las raíces",R=>{const c=cub(R); if(!c) return null;
  return {q:`Si x₁, x₂ y x₃ son las raíces de ${c.pol} = 0, halla 1/x₁ + 1/x₂ + 1/x₃.`,c:FS(c.S2,c.S3),w:[FS(c.S3,c.S2),FS(-c.S2,c.S3),FS(c.S1,c.S3),FS(c.S2,c.S1),FS(c.S1,c.S2)],
    e:`1/x₁ + 1/x₂ + 1/x₃ = (x₂x₃ + x₁x₃ + x₁x₂)/(x₁x₂x₃) = ${N(c.S2)}/${P(c.S3)} = ${FS(c.S2,c.S3)}.`}});

// ---------- alg.u08 · Inecuaciones
add("alg.u08",1,"Inecuación lineal",R=>{const k=R.i(-6,8), a=R.i(-6,6), c=R.i(-6,6); if(a===c||!a) return null; const b=R.i(-10,10), d=(a-c)*k+b, sg=R.pick(["<",">","≤","≥"]);
  const flip=a-c<0, real=flip?{"<":">",">":"<","≤":"≥","≥":"≤"}[sg]:sg, cerr=real==="≤"||real==="≥";
  const iv=(rel,cl)=>rel==="<"||rel==="≤"?IV(-Infinity,0,k,cl):IV(k,cl,Infinity,0), opp={"<":">",">":"<","≤":"≥","≥":"≤"}[real];
  return {q:`Resuelve ${LIN(a,b)} ${sg} ${LIN(c,d)}.`,c:iv(real,cerr),w:[iv(opp,cerr),iv(real,!cerr),iv(opp,!cerr),(real==="<"||real==="≤")?IV(-Infinity,0,-k,cerr):IV(-k,cerr,Infinity,0)].filter(x=>x!==iv(real,cerr)),
    e:`${LIN(a-c,0)} ${sg} ${N(d-b)} → x ${real} ${N(k)}${flip?" (al dividir entre un negativo, el sentido cambia)":""}. Conjunto solución: ${iv(real,cerr)}.`}});
add("alg.u08",2,"Inecuación cuadrática",R=>{const r1=R.i(-7,5), r2=R.i(r1+1,9), t=R.pick(["<","≥","≤",">"]); const S=r1+r2, Pp=r1*r2;
  const dentro=t==="<"||t==="≤", cl=t==="≤"||t==="≥", c=dentro?IV(r1,cl,r2,cl):`${IV(-Infinity,0,r1,cl)} ∪ ${IV(r2,cl,Infinity,0)}`;
  const otra=dentro?`${IV(-Infinity,0,r1,cl)} ∪ ${IV(r2,cl,Infinity,0)}`:IV(r1,cl,r2,cl);
  return {q:`Resuelve ${POL([1,-S,Pp])} ${t} 0.`,c,w:[otra,dentro?IV(r1,!cl,r2,!cl):`${IV(-Infinity,0,r1,!cl)} ∪ ${IV(r2,!cl,Infinity,0)}`,dentro?IV(-r2,cl,-r1,cl):`${IV(-Infinity,0,-r2,cl)} ∪ ${IV(-r1,cl,Infinity,0)}`,dentro?IV(r1,cl,Infinity,0):IV(-Infinity,0,r2,cl)],
    e:`Puntos críticos: (x ${r1<0?"+":"−"} ${Math.abs(r1)})(x ${r2<0?"+":"−"} ${Math.abs(r2)}) ${t} 0 → ${N(r1)} y ${N(r2)}. La parábola abre hacia arriba: es negativa entre las raíces y positiva fuera. C.S. = ${c}.`}});
add("alg.u08",2,"Enteros que cumplen una inecuación",R=>{const r1=R.i(-6,4), r2=R.i(r1+2,10), n=r2-r1-1;
  return {q:`¿Cuántos números enteros satisfacen ${POL([1,-(r1+r2),r1*r2])} < 0?`,n,w:[n+1,n+2,n-1,r2-r1+1].filter(v=>v>=0&&v!==n),e:`(x ${r1<0?"+":"−"} ${Math.abs(r1)})(x ${r2<0?"+":"−"} ${Math.abs(r2)}) < 0 → ${N(r1)} < x < ${N(r2)}. Enteros: de ${N(r1+1)} a ${N(r2-1)}, son ${n}.`}});
add("alg.u08",3,"Inecuación fraccionaria",R=>{const a=R.i(-6,6), b=R.i(-6,6); if(a===b) return null; const t=R.pick(["≤","≥"]), lo=Math.min(a,b), hi=Math.max(a,b);
  const cA=t==="≤"; // ≤ 0: entre las raíces
  const br=(x)=>x===a; // a se incluye (numerador), b nunca
  const c=cA?IV(lo,br(lo),hi,br(hi)):`${IV(-Infinity,0,lo,br(lo))} ∪ ${IV(hi,br(hi),Infinity,0)}`;
  const F=r=>r===0?"x":`(x ${r<0?"+":"−"} ${Math.abs(r)})`;
  return {q:`Resuelve ${F(a)}/${F(b)} ${t} 0.`,c,
    w:[cA?IV(lo,1,hi,1):`${IV(-Infinity,0,lo,1)} ∪ ${IV(hi,1,Infinity,0)}`,cA?IV(lo,!br(lo),hi,!br(hi)):`${IV(-Infinity,0,lo,!br(lo))} ∪ ${IV(hi,!br(hi),Infinity,0)}`,cA?`${IV(-Infinity,0,lo,br(lo))} ∪ ${IV(hi,br(hi),Infinity,0)}`:IV(lo,br(lo),hi,br(hi)),cA?IV(lo,0,hi,0):IV(lo,1,hi,1)],
    e:`Puntos críticos: ${N(a)} (numerador, sí se incluye porque vale 0) y ${N(b)} (denominador, nunca se incluye). Signos alternados empezando con + a la derecha. C.S. = ${c}.`}});
add("alg.u08",4,"Inecuación de grado 3",R=>{const rs=R.ch([-7,-5,-4,-3,-2,-1,0,1,2,3,4,6,8],3).sort((x,y)=>x-y), t=R.pick(["≤","<",">","≥"]);
  const ok=x=>{const v=(x-rs[0])*(x-rs[1])*(x-rs[2]); return t==="≤"?v<=0:t==="<"?v<0:t===">"?v>0:v>=0};
  let n=0; for(let x=-10;x<=10;x++) if(ok(x)) n++;
  const F=r=>r===0?"x":`(x ${r<0?"+":"−"} ${Math.abs(r)})`;
  return {q:`¿Cuántos enteros del intervalo [−10; 10] satisfacen ${rs.map(F).join("")} ${t} 0?`,n,w:[21-n,n+1,n-1,n+3,n-3].filter(v=>v>=0&&v!==n),
    e:`Puntos críticos: ${rs.map(N).join(", ")}. Signos de derecha a izquierda: +, −, +, −. ${t==="≤"||t==="<"?"Negativo":"Positivo"}: ${t==="≤"||t==="<"?`x ${t==="≤"?"≤":"<"} ${N(rs[0])} o ${N(rs[1])} ${t==="≤"?"≤":"<"} x ${t==="≤"?"≤":"<"} ${N(rs[2])}`:`${N(rs[0])} ${t==="≥"?"≤":"<"} x ${t==="≥"?"≤":"<"} ${N(rs[1])} o x ${t==="≥"?"≥":">"} ${N(rs[2])}`}. Contando en [−10; 10]: ${n} enteros.`}});

// ---------- alg.u09 · Sistemas de ecuaciones
add("alg.u09",1,"Sistema 2 × 2",R=>{const x=R.i(-6,8), y=R.i(-6,8), a=R.i(1,6), b=R.i(-5,5), c=R.i(1,6), d=R.i(-5,5); if(!b||!d||a*d===b*c) return null; const e=a*x+b*y, f=c*x+d*y, t=R.coin();
  return {q:`Resuelve el sistema\n${LIN(a,0)} ${b<0?"−":"+"} ${Math.abs(b)===1?"":Math.abs(b)}y = ${N(e)}\n${LIN(c,0)} ${d<0?"−":"+"} ${Math.abs(d)===1?"":Math.abs(d)}y = ${N(f)}\ne indica ${t?"x + y":"x · y"}.`,n:t?x+y:x*y,w:t?[x-y,y-x,x+y+1,x*y,-(x+y)]:[x+y,-x*y,x*y+1,x*x],
    e:`Por reducción o sustitución: x = ${N(x)}, y = ${N(y)}. Comprueba en ambas ecuaciones. ${t?`x + y = ${N(x+y)}`:`x · y = ${N(x*y)}`}.`}});
add("alg.u09",2,"Planteo: patas y cabezas",R=>{const g=R.i(5,40), c=R.i(5,40), [A,B,pa]=R.pick([["gallinas","conejos",[2,4]],["patos","cerdos",[2,4]],["motos","autos",[2,4]]]), cab=g+c, pat=pa[0]*g+pa[1]*c, t=R.coin();
  const anim=A==="motos";
  return {q:anim?`En una cochera hay ${cab} vehículos entre motos y autos, y en total ${pat} ruedas. ¿Cuántos ${t?"autos":"motos"} hay?`.replace("Cuántos motos","Cuántas motos"):`En una granja hay ${A} y ${B}; en total hay ${cab} cabezas y ${pat} patas. ¿Cuántos${t?" "+B:" "+A} hay?`.replace("Cuántos gallinas","Cuántas gallinas"),n:t?c:g,w:t?[g,c+2,pat/4|0,cab-c+1]:[c,g+2,pat/2-cab,cab-g+1],
    e:`${A}: x; ${B}: y. x + y = ${cab}; 2x + 4y = ${pat}. Restando 2·(x + y): 2y = ${pat-2*cab} → y = ${c}; x = ${g}.`}});
add("alg.u09",3,"Sistema 3 × 3",R=>{const x=R.i(1,12), y=R.i(1,12), z=R.i(1,12), i=R.i(0,2);
  return {q:`Si x + y = ${x+y}, y + z = ${y+z} y x + z = ${x+z}, halla ${["x","y","z"][i]}.`,n:[x,y,z][i],w:[x+y+z,[y,z,x][i],[z,x,y][i],(x+y+z)/2|0],
    e:`Suma las tres: 2(x + y + z) = ${2*(x+y+z)} → x + y + z = ${x+y+z}. Entonces ${["x = "+(x+y+z)+" − (y + z) = "+x,"y = "+(x+y+z)+" − (x + z) = "+y,"z = "+(x+y+z)+" − (x + y) = "+z][i]}.`}});
add("alg.u09",2,"Determinantes",R=>{if(R.coin()){const m=[R.i(-5,6),R.i(-5,6),R.i(-5,6),R.i(-5,6)], d=m[0]*m[3]-m[1]*m[2];
    return {q:`Calcula el determinante de la matriz [${m[0]}  ${m[1]}; ${m[2]}  ${m[3]}] (filas separadas por «;»).`.replace(/-/g,MENOS),n:d,w:[m[0]*m[3]+m[1]*m[2],m[1]*m[2]-m[0]*m[3],m[0]*m[1]-m[2]*m[3],m[0]+m[3]],e:`|A| = (${m[0]})(${m[3]}) − (${m[1]})(${m[2]}) = ${N(m[0]*m[3])} − ${P(m[1]*m[2])} = ${N(d)}.`.replace(/-(\d)/g,MENOS+"$1")}}
  const m=[...Array(9)].map(()=>R.i(-3,4)), d=m[0]*(m[4]*m[8]-m[5]*m[7])-m[1]*(m[3]*m[8]-m[5]*m[6])+m[2]*(m[3]*m[7]-m[4]*m[6]);
  return {q:`Calcula el determinante de la matriz [${m.slice(0,3).join("  ")}; ${m.slice(3,6).join("  ")}; ${m.slice(6).join("  ")}] (filas separadas por «;»).`.replace(/-/g,MENOS),n:d,w:[-d,d+m[0],m[0]*m[4]*m[8],d+2],
    e:`Por Sarrus o cofactores de la primera fila: ${m[0]}·(${m[4]*m[8]-m[5]*m[7]}) − ${m[1]}·(${m[3]*m[8]-m[5]*m[6]}) + ${m[2]}·(${m[3]*m[7]-m[4]*m[6]}) = ${N(d)}.`.replace(/-(\d)/g,MENOS+"$1")}});
add("alg.u09",4,"Sistema sin solución",R=>{for(let t=0;t<40;t++){const r=R.i(2,6), a=R.pick([1,2,3,4,r]), c=r*r/a; if(!Number.isInteger(c)) continue; const b=R.i(1,9), d=R.i(1,9);
    // kx + ay = b ; cx + ky = d. Con k = r: proporcional si r/c = a/r; sin solución si a/r ≠ b/d
    if(a*d===r*b) continue; if(-a*d!==-r*b&&false) continue;
    return {q:`Halla el valor positivo de k para que el sistema\nkx + ${a===1?"":a}y = ${b}\n${c===1?"":c}x + ky = ${d}\nno tenga solución.`,n:r,w:[r*r,-r>0?-r:r+1,c,a+c,r-1],
      e:`No tiene solución si los coeficientes son proporcionales y los términos independientes no: k/${c} = ${a}/k → k² = ${a*c} → k = ±${r}. Con k = ${r}: ${r}/${c} = ${a}/${r}${(a*d!==r*b)?` pero ${a}/${r} ≠ ${b}/${d}`:""}, así que no hay solución.`}}
  return null});

// ---------- alg.u10 · Funciones
add("alg.u10",1,"Evaluar funciones",R=>{const a=R.i(-4,5), b=R.i(-8,8), k=R.i(-3,5); if(!a||!b) return null; const f=x=>a*x+b, v=f(f(k));
  return {q:`Si f(x) = ${LIN(a,b)}, halla f(f(${N(k)})).`,n:v,w:[f(k),f(k)*f(k),a*a*k,f(k)+b,a*f(k)],e:`f(${N(k)}) = ${N(a)}·${P(k)} ${b<0?"−":"+"} ${Math.abs(b)} = ${N(f(k))}. f(${N(f(k))}) = ${N(a)}·${P(f(k))} ${b<0?"−":"+"} ${Math.abs(b)} = ${N(v)}.`}});
add("alg.u10",2,"Dominio",R=>{const a=R.i(-6,4), b=R.i(a+1,10), t=R.i(0,2);
  if(t===0) return {q:`Halla el dominio de f(x) = √(x ${a<0?"+":"−"} ${Math.abs(a)}) + √(${b} − x).`.replace("√(x − 0)","√x").replace("√(0 − x)","√(−x)"),c:IV(a,1,b,1),w:[IV(a,0,b,0),IV(-Infinity,0,a,1)+" ∪ "+IV(b,1,Infinity,0),IV(-b,1,-a,1),IV(a,1,Infinity,0)],
    e:`Lo de adentro de cada raíz cuadrada debe ser ≥ 0: x ≥ ${N(a)} y x ≤ ${N(b)}. Dominio: ${IV(a,1,b,1)}.`};
  if(t===1) return {q:`Halla el dominio de f(x) = ${b}/√(x ${a<0?"+":"−"} ${Math.abs(a)}).`.replace("√(x − 0)","√x"),c:IV(a,0,Infinity,0),w:[IV(a,1,Infinity,0),IV(-Infinity,0,a,0),IV(-a,0,Infinity,0),"ℝ − {"+N(a)+"}"],
    e:`La raíz debe ser positiva (va en el denominador): x ${a<0?"+":"−"} ${Math.abs(a)} > 0 → x > ${N(a)}. Dominio: ${IV(a,0,Infinity,0)}.`};
  const r=R.i(1,7); return {q:`Halla el dominio de f(x) = (x + ${b+12})/(x² − ${r*r}).`,c:`ℝ − {−${r}; ${r}}`,w:[`ℝ − {${r}}`,`ℝ − {${r*r}}`,IV(-r,0,r,0),`ℝ − {−${r*r}; ${r*r}}`],
    e:`El denominador no puede ser 0: x² − ${r*r} = 0 → x = ±${r}. Dominio: ℝ − {−${r}; ${r}}.`}});
add("alg.u10",3,"Función cuadrática: mínimo y rango",R=>{const a=R.pick([1,1,2,3]), h=R.i(-5,5), k=R.i(-10,10), b=-2*a*h, c=a*h*h+k, t=R.coin();
  return {q:t?`Halla el valor mínimo de f(x) = ${POL([a,b,c])}.`:`Halla el rango de f(x) = ${POL([a,b,c])}.`,c:t?N(k):IV(k,1,Infinity,0),w:t?[N(c),N(h),N(-k),N(k-a),N(a*h+k)]:[IV(-Infinity,0,k,1),IV(c,1,Infinity,0),IV(h,1,Infinity,0),IV(k,0,Infinity,0)],
    e:`Completa cuadrados: f(x) = ${a>1?a:""}(x ${h<0?"+":"−"} ${Math.abs(h)})² ${k<0?"−":"+"} ${Math.abs(k)}. Vértice (${N(h)}; ${N(k)}); como a > 0, el mínimo es ${N(k)}${t?"":` y el rango es ${IV(k,1,Infinity,0)}`}.`}});
add("alg.u10",2,"Composición de funciones",R=>{const a=R.i(-3,4), b=R.i(-6,6), c=R.i(-5,5), k=R.i(-3,3); if(!a) return null; const g=k*k+c, v=a*g+b;
  return {q:`Si f(x) = ${LIN(a,b)} y g(x) = ${POL([1,0,c])}, halla (f ∘ g)(${N(k)}).`,n:v,w:[(a*k+b)**2+c,a*k+b+g,v+c,a*k*k+b],e:`(f ∘ g)(${N(k)}) = f(g(${N(k)})). g(${N(k)}) = ${N(g)}; f(${N(g)}) = ${N(a)}·${P(g)}${b?` ${b<0?"−":"+"} ${Math.abs(b)}`:""} = ${N(v)}.`}});
add("alg.u10",4,"Función inversa",R=>{const a=R.i(2,5), b=R.i(-8,10), x=R.i(-4,6), k=a*x+b-a; // f(t)=a t + (b−a); f⁻¹(k)=x
  return {q:`Si f(x + 1) = ${LIN(a,b)}, halla f⁻¹(${N(k)}).`,n:x,w:[x+1,x-1,a*k+b,Math.round((k-b)/a)===x?x+2:Math.round((k-b)/a)],
    e:`Haz x + 1 = t: f(t) = ${a}(t − 1)${b?` ${b<0?"−":"+"} ${Math.abs(b)}`:""} = ${LIN(a,b-a,"t")}. f⁻¹(${N(k)}) es el t con f(t) = ${N(k)}: ${a}t ${b-a<0?"−":"+"} ${Math.abs(b-a)} = ${N(k)} → t = ${N(x)}.`}});

// ---------- alg.u11 · Exponencial y logaritmos
add("alg.u11",1,"Logaritmos exactos",R=>{const ts=R.ch([2,3,4,5,10],3).map(b=>[b,R.i(1,b===10?4:b===2?6:3)]), sg=R.pick([1,-1]), v=ts[0][1]+ts[1][1]+sg*ts[2][1];
  const L=([b,k])=>`log${"₀₁₂₃₄₅₆₇₈₉".split("")[b]||"₁₀"} ${N(b**k)}`.replace("log₁ ","log₁₀ ");
  const sb=b=>String(b).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]);
  const T=([b,k])=>`log${sb(b)} ${N(b**k)}`;
  return {q:`Calcula ${T(ts[0])} + ${T(ts[1])} ${sg>0?"+":"−"} ${T(ts[2])}.`,n:v,w:[ts[0][1]+ts[1][1]-sg*ts[2][1],v+1,ts[0][1]*ts[1][1],v-1],
    e:`log_b(bᵏ) = k: ${ts.map(([b,k])=>`${T([b,k])} = ${k}`).join("; ")}. Total: ${ts[0][1]} + ${ts[1][1]} ${sg>0?"+":"−"} ${ts[2][1]} = ${v}.`}});
const sb=b=>String(b).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]);
add("alg.u11",2,"Propiedades de logaritmos",R=>{const b=R.pick([2,3,5,6]), k=R.i(2,5), M=b**k, divs=[]; for(let d=2;d<M;d++) if(M%d===0&&d!==b) divs.push(d); if(!divs.length) return null; const x=R.pick(divs), y=M/x;
  return {q:`Calcula log${sb(b)} ${x} + log${sb(b)} ${y}.`,n:k,w:[k+1,k-1,x+y,Math.round(Math.log(x+y)/Math.log(b))===k?k+2:Math.round(Math.log(x+y)/Math.log(b))],e:`log${sb(b)} ${x} + log${sb(b)} ${y} = log${sb(b)} (${x}·${y}) = log${sb(b)} ${M} = ${k}, porque ${b}${String(k).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d])} = ${M}.`}});
add("alg.u11",2,"Cambio de variable exponencial",R=>{const b=R.pick([2,3]), a=R.i(2,7), t=R.i(0,1); if(a===b) return null;
  if(t) return {q:`Si ${b}ˣ = ${a}, halla ${b*b}ˣ⁺¹.`,n:b*b*a*a,w:[b*b*a,a*a,b*a*a,(a+1)**2],e:`${b*b}ˣ⁺¹ = ${b*b}·${b*b}ˣ = ${b*b}·(${b}ˣ)² = ${b*b}·${a}² = ${b*b*a*a}.`};
  return {q:`Si ${b}ˣ = ${a}, halla ${b**3}ˣ.`,n:a**3,w:[3*a,a*a,a**3/b|0||a+3,b**3*a],e:`${b**3}ˣ = (${b}³)ˣ = (${b}ˣ)³ = ${a}³ = ${a**3}.`}});
add("alg.u11",3,"Ecuación logarítmica",R=>{const b=R.pick([2,3,2,10]), k=R.i(2,b===10?2:b===3?4:6), M=b**k, pares=[]; for(let x=2;x*x<=M*4&&x<=M;x++){const y=M/x; if(Number.isInteger(y)&&y<x) pares.push([x,x-y])}
  if(!pares.length) return null; const [x,m]=R.pick(pares);
  return {q:`Resuelve log${sb(b)} x + log${sb(b)} (x − ${m}) = ${k}.`,n:x,w:[x-m,m-x<0?-(M/x):x+1,M/x+m===x?x+m:M/x+m,x+1],
    e:`log${sb(b)} [x(x − ${m})] = ${k} → x(x − ${m}) = ${M}. Con x = ${x}: ${x}·${x-m} = ${M} ✓ (la otra raíz es negativa y no sirve, porque el argumento del logaritmo debe ser positivo).`}});
add("alg.u11",4,"Ecuación exponencial cuadrática",R=>{const b=R.pick([2,3]), e1=R.i(0,4), e2=R.i(0,4); if(e1===e2) return null; const r1=b**e1, r2=b**e2;
  return {q:`Halla la suma de las soluciones de ${b*b}ˣ − ${r1+r2}·${b}ˣ + ${r1*r2} = 0.`,n:e1+e2,w:[r1+r2,e1*e2,r1*r2,e1+e2+1],
    e:`Haz ${b}ˣ = z: z² − ${r1+r2}z + ${r1*r2} = 0 → z = ${r1} o z = ${r2} → ${b}ˣ = ${r1} (x = ${e1}) o ${b}ˣ = ${r2} (x = ${e2}). Suma: ${e1+e2}.`}});
add("alg.u11",3,"Regla de la cadena de logaritmos",R=>{const a=R.pick([2,3,5]), k=R.i(2,4), [b,c]=R.ch([7,11,13,6,15,20],2), d=a**k;
  return {q:`Calcula log${sb(a)} ${b} · log${sb(b)} ${c} · log${sb(c)} ${d}.`,n:k,w:[k+1,d,b*c/d|0||k+2,1],e:`Cambio de base: log${sb(a)} ${b} · log${sb(b)} ${c} · log${sb(c)} ${d} = log${sb(a)} ${d} = ${k}, porque ${a}${String(k).replace(/\d/g,x=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[x])} = ${d}.`}});

// ---------- alg.u12 · Programación lineal
// región: restricciones [a,b,c,tipo] con ax + by (≤|≥) c, más x ≥ 0, y ≥ 0
function vertices(rs){const L=[...rs,[1,0,0,"≥"],[0,1,0,"≥"]], vs=[];
  for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){const [a1,b1,c1]=L[i], [a2,b2,c2]=L[j], d=a1*b2-a2*b1; if(!d) continue;
    const x=(c1*b2-c2*b1)/d, y=(a1*c2-a2*c1)/d; if(L.every(([a,b,c,t])=>t==="≤"?a*x+b*y<=c+1e-9:a*x+b*y>=c-1e-9)) vs.push([x,y])}
  return vs.filter((v,i)=>vs.findIndex(w=>Math.abs(w[0]-v[0])<1e-9&&Math.abs(w[1]-v[1])<1e-9)===i)}
const R2=([a,b,c,t])=>`${a?LIN(a,0):""}${a&&b?(b<0?" − ":" + "):b<0?MENOS:""}${b?(Math.abs(b)===1?"":Math.abs(b))+"y":""} ${t} ${c}`;
const PT=([x,y])=>`(${N(x)}; ${N(y)})`;
const FO=(p,q)=>`${p===1?"":p}x + ${q===1?"":q}y`;
add("alg.u12",1,"Región factible",R=>{const A=R.i(6,14), B=R.i(2,A-2), rs=[[1,1,A,"≤"],[1,0,B,"≤"]], dentro=[R.i(0,B),0]; dentro[1]=R.i(0,A-dentro[0]);
  const ok=([x,y])=>x>=0&&y>=0&&x+y<=A&&x<=B, fuera=[[B+1,R.i(0,A-B-1)],[R.i(0,B),A+1-R.i(0,0)],[R.i(1,B),-1],[-1,R.i(0,A)],[B,A-B+1]].filter(p=>!ok(p));
  return {q:`¿Qué punto pertenece a la región definida por x ≥ 0, y ≥ 0, x + y ≤ ${A} y x ≤ ${B}?`,c:PT(dentro),w:fuera.map(PT),
    e:`Reemplaza cada punto en las cuatro condiciones. ${PT(dentro)}: ${N(dentro[0])} + ${N(dentro[1])} = ${dentro[0]+dentro[1]} ≤ ${A} y ${N(dentro[0])} ≤ ${B} ✓. Los demás fallan alguna.`}});
add("alg.u12",2,"Máximo en una región",R=>{const A=R.i(6,15), B=R.i(2,A-2), p=R.i(1,9), q=R.i(1,9); if(p===q) return null; const vs=vertices([[1,1,A,"≤"],[1,0,B,"≤"]]), vals=vs.map(([x,y])=>p*x+q*y), mx=Math.max(...vals);
  return {q:`Halla el valor máximo de f(x; y) = ${FO(p,q)} sujeto a x ≥ 0, y ≥ 0, x + y ≤ ${A}, x ≤ ${B}.`,n:mx,w:[...new Set(vals.filter(v=>v!==mx)),p*A+q*A,mx+p].slice(0,4),
    e:`Vértices: ${vs.map(PT).join(", ")}. f en cada uno: ${vs.map((v,i)=>N(vals[i])).join(", ")}. Máximo: ${N(mx)}.`}});
add("alg.u12",3,"Máximo con dos restricciones",R=>{for(let t=0;t<60;t++){const x0=R.i(1,6), y0=R.i(1,6), a1=R.i(1,4), b1=R.i(1,4), a2=R.i(1,4), b2=R.i(1,4); if(a1*b2===a2*b1) continue;
    const r=[[a1,b1,a1*x0+b1*y0,"≤"],[a2,b2,a2*x0+b2*y0,"≤"]], vs=vertices(r); if(vs.some(v=>!Number.isInteger(v[0]*2)||!Number.isInteger(v[1]*2))) continue;
    const p=R.i(1,8), q=R.i(1,8), vals=vs.map(([x,y])=>p*x+q*y), mx=Math.max(...vals); if(vals.filter(v=>Math.abs(v-mx)<1e-9).length>1) continue;
    return {q:`Maximiza f(x; y) = ${FO(p,q)} sujeto a:\n${R2(r[0])}\n${R2(r[1])}\nx ≥ 0, y ≥ 0`,n:mx,w:[...vals.filter(v=>v!==mx),p*x0+q*y0===mx?mx+q:p*x0+q*y0,mx-1],
      e:`Vértices de la región: ${vs.map(PT).join(", ")}. f vale ${vs.map((v,i)=>N(vals[i])).join(", ")}. El máximo es ${N(mx)}.`}}
  return null});
add("alg.u12",4,"Mínimo de costo",R=>{for(let t=0;t<60;t++){const x0=R.i(1,6), y0=R.i(1,6), a1=R.i(1,4), b1=R.i(1,4), a2=R.i(1,4), b2=R.i(1,4); if(a1*b2===a2*b1) continue;
    const r=[[a1,b1,a1*x0+b1*y0,"≥"],[a2,b2,a2*x0+b2*y0,"≥"]], vs=vertices(r); if(vs.some(v=>!Number.isInteger(v[0]*2)||!Number.isInteger(v[1]*2))) continue;
    const p=R.i(2,9), q=R.i(2,9), vals=vs.map(([x,y])=>p*x+q*y), mn=Math.min(...vals); if(vals.filter(v=>Math.abs(v-mn)<1e-9).length>1) continue;
    return {q:`Un granjero mezcla x sacos del alimento A (S/ ${p} cada uno) e y sacos del alimento B (S/ ${q} cada uno). Debe cumplir:\n${R2(r[0])}  (proteínas)\n${R2(r[1])}  (vitaminas)\nx ≥ 0, y ≥ 0\n¿Cuál es el costo mínimo?`,n:mn,f:v=>"S/ "+N(v),w:[...vals.filter(v=>v!==mn),mn+p,mn+q],
      e:`La región no está acotada por arriba; sus vértices son ${vs.map(PT).join(", ")}. Costo en cada uno: ${vs.map((v,i)=>"S/ "+N(vals[i])).join(", ")}. Mínimo: S/ ${N(mn)}.`}}
  return null});
});
