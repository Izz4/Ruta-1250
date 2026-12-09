// Aritmética · plantillas (ver gen/base.js)
GENT.push(function(H){const {add,N,FS,fr,gcd,lcm,fact,comb,perm,MENOS}=H;
const SUB=n=>"₍"+String(n).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d])+"₎";
const SUP=n=>String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const enBase=(n,b)=>{let s=""; do{s=(n%b)+s; n=Math.floor(n/b)}while(n); return s};
const deBase=(s,b)=>[...s].reduce((a,d)=>a*b+ +d,0);
const VF=b=>b?"V":"F";
const P=x=>x<0?"("+N(x)+")":N(x);

// ---------- ari.u01 · Lógica proposicional
const OPS=[["∧",(a,b)=>a&&b],["∨",(a,b)=>a||b],["→",(a,b)=>!a||b],["↔",(a,b)=>a===b]];
const atom=(R,x,neg)=>{x=x||R.pick(["p","q","r"]); neg=neg===undefined?R.coin(.3):neg; return {t:(neg?"~":"")+x,ev:v=>neg?!v[x]:v[x]}};
const bin=(R,A,B,op)=>{const [o,f]=op||R.pick(OPS); return {t:"("+A.t+" "+o+" "+B.t+")",ev:v=>f(A.ev(v),B.ev(v))}};
const sinPar=t=>t.startsWith("(")&&t.endsWith(")")?t.slice(1,-1):t;
const form=(R,prof)=>{if(prof<=1){const [x,y]=R.ch(["p","q","r"],2); return bin(R,atom(R,x),atom(R,y))} return R.coin()?bin(R,form(R,prof-1),atom(R)):bin(R,atom(R),form(R,prof-1))};
const vals=v=>`p es ${v.p?"verdadera":"falsa"}, q es ${v.q?"verdadera":"falsa"} y r es ${v.r?"verdadera":"falsa"}`;
const otras3=(c)=>["VVV","VVF","VFV","VFF","FVV","FVF","FFV","FFF"].filter(x=>x!==c);
add("ari.u01",1,"Lógica: valor de verdad",R=>{const v={p:R.coin(),q:R.coin(),r:R.coin()}, fs=[0,1,2].map(()=>form(R,R.coin(.6)?1:2));
  const c=fs.map(f=>VF(f.ev(v))).join("");
  return {q:`Si ${vals(v)}, halla el valor de verdad de:\nI. ${sinPar(fs[0].t)}\nII. ${sinPar(fs[1].t)}\nIII. ${sinPar(fs[2].t)}`,c,w:R.sh(otras3(c)),
    e:`Reemplaza p = ${VF(v.p)}, q = ${VF(v.q)}, r = ${VF(v.r)} y resuelve de adentro hacia afuera. Recuerda: «→» solo es F en V → F; «↔» es V cuando ambos lados son iguales. Resultado: I ${c[0]}, II ${c[1]}, III ${c[2]}.`}});
// (Lp ∧ Lq) → Lr falsa  ó  Lp → (Lq ∨ Lr) falsa
const deducir=R=>{const n=[R.coin(.4),R.coin(.4),R.coin(.4)], a=["p","q","r"].map((x,i)=>atom(R,x,n[i])), forma=R.coin();
  const t=forma?`(${a[0].t} ∧ ${a[1].t}) → ${a[2].t}`:`${a[0].t} → (${a[1].t} ∨ ${a[2].t})`;
  // literal verdadero/falso según la forma
  const lit=forma?[true,true,false]:[true,false,false], v={}; ["p","q","r"].forEach((x,i)=>v[x]=n[i]?!lit[i]:lit[i]);
  const exp=forma?`Una condicional es falsa solo si el antecedente es V y el consecuente es F: ${a[0].t} ∧ ${a[1].t} = V (ambos V) y ${a[2].t} = F.`:`Una condicional es falsa solo si el antecedente es V y el consecuente es F: ${a[0].t} = V y ${a[1].t} ∨ ${a[2].t} = F (ambos F).`;
  return {t,v,exp}};
add("ari.u01",2,"Lógica: deducir valores",R=>{const d=deducir(R), c=VF(d.v.p)+VF(d.v.q)+VF(d.v.r);
  return {q:`Si la proposición ${d.t} es falsa, ¿cuáles son los valores de verdad de p, q y r, en ese orden?`,c,w:R.sh(otras3(c)),e:`${d.exp} Entonces p = ${c[0]}, q = ${c[1]}, r = ${c[2]}.`}});
add("ari.u01",3,"Lógica: tabla de verdad",R=>{const f=form(R,2); let k=0; const filas=[];
  for(const p of [true,false]) for(const q of [true,false]) for(const r of [true,false]){const x=f.ev({p,q,r}); if(x) k++; filas.push(VF(x))}
  const tipo=k===8?" (es una tautología)":k===0?" (es una contradicción)":" (es una contingencia)";
  return {q:`¿Cuántos valores verdaderos (V) tiene la matriz principal de la tabla de verdad de ${sinPar(f.t)}?`,n:k,w:[8-k,k+1,k-1,k+2,k-2].filter(x=>x>=0&&x<=8),
    e:`Arma la tabla con 8 filas (p, q, r en el orden VVV, VVF, …, FFF). La columna final queda ${filas.join(" ")}: ${k} valores V${tipo}.`}});
add("ari.u01",4,"Lógica: deducir y evaluar",R=>{const d=deducir(R), fs=[0,1].map(()=>form(R,R.coin()?1:2)), c=fs.map(f=>VF(f.ev(d.v))).join("");
  const w=["VV","VF","FV","FF"].filter(x=>x!==c);
  return {q:`Si la proposición ${d.t} es falsa, halla el valor de verdad de:\nI. ${sinPar(fs[0].t)}\nII. ${sinPar(fs[1].t)}`,c,w:[...w,"No se puede determinar"],
    e:`${d.exp} Así p = ${VF(d.v.p)}, q = ${VF(d.v.q)}, r = ${VF(d.v.r)}. Reemplazando: I es ${c[0]} y II es ${c[1]}.`}});

// ---------- ari.u02 · Conjuntos
add("ari.u02",1,"Conjuntos: unión",R=>{const c=R.i(2,9), a=c+R.i(3,15), b=c+R.i(3,15);
  return {q:`Los conjuntos A y B tienen ${a} y ${b} elementos, y A ∩ B tiene ${c}. ¿Cuántos elementos tiene A ∪ B?`,n:a+b-c,w:[a+b,a+b-2*c,a+b+c,a-c],
    e:`n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${a} + ${b} − ${c} = ${a+b-c}. Los ${c} comunes se contaron dos veces.`}});
add("ari.u02",2,"Conjuntos: subconjuntos",R=>{const n=R.i(3,7), tipo=R.i(0,2), tot=2**n;
  const [nom,val,exp]=[["subconjuntos",tot,`2ⁿ = 2${SUP(n)} = ${tot}`],["subconjuntos propios",tot-1,`2ⁿ − 1 = ${tot} − 1 = ${tot-1} (se quita el mismo A)`],["subconjuntos propios no vacíos",tot-2,`2ⁿ − 2 = ${tot} − 2 = ${tot-2} (se quitan A y ∅)`]][tipo];
  const el=["a","b","c","d","e","f","g"].slice(0,n);
  return {q:`Si A = {${el.join("; ")}}, ¿cuántos ${nom} tiene A?`,n:val,w:[tot,tot-1,tot-2,n*n,2*n,tot+1].filter(x=>x!==val),e:`A tiene n = ${n} elementos. ${exp}.`}});
add("ari.u02",2,"Conjuntos: encuesta",R=>{const z=R.i(3,12), x=z+R.i(5,25), y=z+R.i(5,25), ning=R.i(2,15), T=x+y-z+ning;
  const [A,B]=R.pick([["leen el diario A","leen el diario B"],["practican fútbol","practican vóley"],["usan Yape","usan Plin"]]);
  return {q:`De ${T} personas encuestadas, ${x} ${A}, ${y} ${B} y ${z} hacen ambas cosas. ¿Cuántas no hacen ninguna de las dos?`,n:ning,w:[T-x-y,T-x-y+2*z,z+ning,T-(x+y+z)].filter(v=>v>=0),
    e:`Al menos una: ${x} + ${y} − ${z} = ${x+y-z}. Ninguna: ${T} − ${x+y-z} = ${ning}.`}});
add("ari.u02",3,"Conjuntos: solo uno",R=>{const sa=R.i(4,20), sb=R.i(4,20), ab=R.i(2,12), U=sa+sb+ab, A=sa+ab, B=sb+ab, pide=R.coin();
  return {q:`En un aula, ${U} alumnos aprobaron al menos uno de dos cursos: ${A} aprobaron Matemática y ${B} aprobaron Física. ¿Cuántos aprobaron ${pide?"solo Matemática":"un solo curso"}?`,
    n:pide?sa:sa+sb,w:pide?[A,U-A,ab,A-sb]:[U-ab,A+B-ab,2*ab,U-2*ab+1],
    e:`Ambos: ${A} + ${B} − ${U} = ${ab}. Solo Matemática: ${A} − ${ab} = ${sa}; solo Física: ${B} − ${ab} = ${sb}.${pide?"":` Un solo curso: ${sa} + ${sb} = ${sa+sb}.`}`}});
add("ari.u02",4,"Conjuntos: tres conjuntos",R=>{const r={a:R.i(3,15),b:R.i(3,15),c:R.i(3,15),ab:R.i(1,8),ac:R.i(1,8),bc:R.i(1,8),abc:R.i(1,6)};
  const F=r.a+r.ab+r.ac+r.abc, V=r.b+r.ab+r.bc+r.abc, B=r.c+r.ac+r.bc+r.abc, FV=r.ab+r.abc, FB=r.ac+r.abc, VB=r.bc+r.abc, tot=F+V+B-FV-FB-VB+r.abc, pide=R.coin();
  const uno=r.a+r.b+r.c, dos=r.ab+r.ac+r.bc;
  return {q:`En un club, ${tot} socios practican al menos un deporte: ${F} fútbol, ${V} vóley y ${B} básquet; ${FV} fútbol y vóley, ${FB} fútbol y básquet, ${VB} vóley y básquet, y ${r.abc} los tres. ¿Cuántos practican ${pide?"un solo deporte":"exactamente dos deportes"}?`,
    n:pide?uno:dos,w:pide?[tot-dos,uno+r.abc,tot-FV-FB-VB,uno-r.abc]:[FV+FB+VB,dos+r.abc,FV+FB+VB-r.abc,dos-r.abc],
    e:`Llena el diagrama desde el centro: los tres = ${r.abc}; solo dos: F y V ${r.ab}, F y B ${r.ac}, V y B ${r.bc} (total ${dos}); solo uno: ${r.a} + ${r.b} + ${r.c} = ${uno}.`}});

// ---------- ari.u03 · Numeración y cuatro operaciones
add("ari.u03",1,"Numeración: a base 10",R=>{const b=R.i(3,9), s=String(R.i(1,b-1))+R.i(0,b-1)+R.i(0,b-1), n=deBase(s,b);
  return {q:`Expresa ${s}${SUB(b)} en base 10.`,n,w:[+s,deBase([...s].reverse().join(""),b),n+b,n-1,[...s].reduce((a,d)=>a+ +d,0)*b],
    e:`Descomposición polinómica: ${s}${SUB(b)} = ${s[0]}·${b}² + ${s[1]}·${b} + ${s[2]} = ${s[0]*b*b} + ${s[1]*b} + ${s[2]} = ${n}.`}});
add("ari.u03",2,"Numeración: de base 10 a base n",R=>{const b=R.i(3,9), n=R.i(b*b,b*b*b-1), s=enBase(n,b);
  const pasos=[]; let m=n; while(m>=b){pasos.push(`${m} ÷ ${b} = ${Math.floor(m/b)}, resto ${m%b}`); m=Math.floor(m/b)}
  const rev=[...s].reverse().join(""), mal=s.slice(0,-1)+((+s.slice(-1)+1)%b);
  return {q:`Expresa ${n} en base ${b}.`,c:s+SUB(b),w:[rev+SUB(b),mal+SUB(b),enBase(n,b+1)+SUB(b),enBase(n+1,b)+SUB(b),enBase(n,b-1)+SUB(b)].filter(x=>!x.startsWith(s+SUB(b))),
    e:`Divisiones sucesivas entre ${b}: ${pasos.join("; ")}. Se lee el último cociente y los restos de abajo hacia arriba: ${s}${SUB(b)}.`}});
add("ari.u03",2,"Numeración: hallar la base",R=>{const n=R.i(5,9), a=R.i(1,n-1), b=R.i(0,n-1), X=a*n+b;
  if(a===b) return null;
  return {q:`Si ${a}${b}₍ₙ₎ = ${X}, halla n.`,n,w:[n+1,n-1,n+2,X-b,10],
    e:`${a}${b}₍ₙ₎ = ${a}n + ${b} = ${X} → ${a}n = ${X-b} → n = ${n}. Verifica que las cifras sean menores que la base.`}});
add("ari.u03",3,"Complemento aritmético",R=>{const k=R.i(3,5), n=R.i(10**(k-1)+1,10**k-1); if(n%10===0) return null; const ca=10**k-n;
  return {q:`Halla el complemento aritmético de ${N(n)}.`,n:ca,w:[10**k-1-n,ca+10,ca-1,10**(k+1)-n],
    e:`CA(N) = 10ᵏ − N, con k = cantidad de cifras (${k}): 10${SUP(k)} − ${N(n)} = ${N(ca)}. Atajo: a cada cifra réstala de 9 y a la última de 10.`}});
add("ari.u03",4,"Numeración: ecuación entre bases",R=>{for(let t=0;t<40;t++){const m=R.i(5,9), n=R.i(5,9); if(m===n) continue; const d=R.i(0,m-1), e=R.i(1,n-1);
    const sol=[]; for(let x=1;x<Math.min(m,n);x++) if(x*m+d===e*n+x) sol.push(x);
    if(sol.length!==1) continue; const x=sol[0];
    return {q:`Halla x si x${d}${SUB(m)} = ${e}x${SUB(n)}.`,n:x,w:[x+1,x-1,x+2,d,e],
      e:`x${d}${SUB(m)} = ${m}x + ${d} y ${e}x${SUB(n)} = ${e}·${n} + x = ${e*n} + x. Igualando: ${m}x + ${d} = ${e*n} + x → ${m-1}x = ${e*n-d} → x = ${x}.`}}
  return null});

// ---------- ari.u04 · Divisibilidad
add("ari.u04",1,"División entera",R=>{const d=R.i(7,40), q=R.i(8,60), D=d*q+d-1;
  return {q:`En una división entera, el divisor es ${d}, el cociente es ${q} y el residuo es el máximo posible. Halla el dividendo.`,n:D,w:[d*q,d*q+d,d*q+d-2,(d-1)*q+d],
    e:`El residuo máximo es divisor − 1 = ${d-1}. D = d·q + r = ${d}·${q} + ${d-1} = ${D}.`}});
const cifras=(R,k)=>{const c=[R.i(1,9)]; for(let i=1;i<k;i++) c.push(R.i(0,9)); return c};
add("ari.u04",2,"Divisibilidad por 9",R=>{const c=cifras(R,4), pos=R.i(1,3), sol=[];
  for(let a=0;a<=9;a++){const x=c.slice(); x[pos]=a; if(x.reduce((s,v)=>s+v,0)%9===0) sol.push(a)}
  if(sol.length!==1) return null; const a=sol[0], txt=c.map((v,i)=>i===pos?"a":v).join(""), suma=c.reduce((s,v,i)=>i===pos?s:s+v,0);
  return {q:`Halla el valor de la cifra a para que el número ${txt} sea divisible entre 9.`,n:a,w:[(a+3)%10,(a+1)%10,(a+6)%10,(9-a)%10,(a+2)%10],
    e:`Un número es múltiplo de 9 si la suma de sus cifras lo es: ${suma} + a debe ser múltiplo de 9 → a = ${a}.`}});
add("ari.u04",3,"Divisibilidad por 11",R=>{const c=cifras(R,5), pos=R.i(1,4), sol=[];
  const alt=x=>x.slice().reverse().reduce((s,v,i)=>s+(i%2?-v:v),0);
  for(let a=0;a<=9;a++){const x=c.slice(); x[pos]=a; if(((alt(x)%11)+11)%11===0) sol.push(a)}
  if(sol.length!==1) return null; const a=sol[0], txt=c.map((v,i)=>i===pos?"a":v).join("");
  return {q:`Halla el valor de la cifra a para que ${txt} sea divisible entre 11.`,n:a,w:[(a+2)%10,(a+5)%10,(11-a)%10,(a+1)%10,(a+7)%10],
    e:`Criterio del 11: de derecha a izquierda, las cifras se suman y restan alternadamente (+ − + − +) y el resultado debe ser múltiplo de 11. Con a = ${a} se cumple.`}});
add("ari.u04",2,"Múltiplos en un rango",R=>{const k=R.i(6,29), n=Math.floor(999/k)-Math.floor(99/k);
  return {q:`¿Cuántos números de tres cifras son múltiplos de ${k}?`,n,w:[Math.floor(900/k)+1,n+1,n-1,Math.floor(999/k)],
    e:`Múltiplos de ${k} hasta 999: ⌊999/${k}⌋ = ${Math.floor(999/k)}; hasta 99: ⌊99/${k}⌋ = ${Math.floor(99/k)}. De tres cifras: ${Math.floor(999/k)} − ${Math.floor(99/k)} = ${n}.`}});
add("ari.u04",4,"Múltiplos de a o de b",R=>{const a=R.pick([2,3,4,5,6]), b=R.pick([3,4,5,7,9]); if(a===b) return null; const M=R.i(10,40)*10, m=lcm(a,b);
  const na=Math.floor(M/a), nb=Math.floor(M/b), nab=Math.floor(M/m), o=R.coin(), n=o?na+nb-nab:na-nab;
  return {q:o?`¿Cuántos números del 1 al ${M} son múltiplos de ${a} o de ${b}?`:`¿Cuántos números del 1 al ${M} son múltiplos de ${a} pero no de ${b}?`,
    n,w:o?[na+nb,na+nb-2*nab,na+nb-nab+1,nab]:[na,na-nb,na+nab,nb-nab],
    e:`Múltiplos de ${a}: ${na}; de ${b}: ${nb}; de ambos (de MCM = ${m}): ${nab}. ${o?`De ${a} o de ${b}: ${na} + ${nb} − ${nab} = ${n}.`:`De ${a} pero no de ${b}: ${na} − ${nab} = ${n}.`}`}});

// ---------- ari.u05 · Números primos y divisores
const canon=(R)=>{const p=R.pick([5,7]), e=[R.i(1,4),R.i(1,3),R.i(1,2)]; return {p,e,n:2**e[0]*3**e[1]*p**e[2],t:`2${SUP(e[0])}·3${SUP(e[1])}·${p}${e[2]>1?SUP(e[2]):""}`.replace(/¹/g,"")}};
add("ari.u05",1,"Descomposición canónica",R=>{const x=canon(R); if(x.n>9000) return null; const [a,b,c]=x.e, p=x.p;
  const T=(e1,e2,q,e3)=>`2${SUP(e1)}·3${SUP(e2)}·${q}${SUP(e3)}`.replace(/¹/g,"");
  return {q:`¿Cuál es la descomposición canónica de ${N(x.n)}?`,c:x.t,w:[T(b,a,p,c),T(a+1,b,p,c),T(a,b,p===5?7:5,c),T(a,b+1,p,c),T(a-1,b+1,p,c)].filter(t=>!/⁰/.test(t)),
    e:`Divide entre los primos en orden: ${N(x.n)} = ${x.t}. Comprueba: ${2**a} · ${3**b} · ${p**c} = ${N(x.n)}.`}});
add("ari.u05",2,"Cantidad de divisores",R=>{const x=canon(R), [a,b,c]=x.e, n=(a+1)*(b+1)*(c+1);
  return {q:`¿Cuántos divisores tiene N = ${x.t}?`,n,w:[a*b*c,a+b+c+1,n-1,(a+1)*(b+1),n+2],
    e:`CD(N) = (exponentes + 1) multiplicados: (${a}+1)(${b}+1)(${c}+1) = ${a+1}·${b+1}·${c+1} = ${n}.`}});
add("ari.u05",3,"Divisores pares",R=>{const x=canon(R), [a,b,c]=x.e, tot=(a+1)*(b+1)*(c+1), imp=(b+1)*(c+1), n=tot-imp;
  return {q:`¿Cuántos divisores pares tiene N = ${x.t}?`,n,w:[imp,tot,tot/2===Math.floor(tot/2)&&tot/2!==n?tot/2:n+1,(a-1)*(b+1)*(c+1)||n+2,tot-1],
    e:`Divisores pares: tienen al menos un 2, así que el exponente del 2 va de 1 a ${a} (${a} ${a===1?"opción":"opciones"}): ${a}·(${b}+1)(${c}+1) = ${n}. También: totales ${tot} − impares ${imp}.`}});
add("ari.u05",3,"Suma de divisores",R=>{const a=R.i(1,3), b=R.i(1,2), n=2**a*3**b, s=(2**(a+1)-1)*((3**(b+1)-1)/2);
  return {q:`Halla la suma de todos los divisores de ${n}.`,n:s,w:[s-n,s+1,(a+1)*(b+1),s-1,(2**(a+1))*(3**(b+1)-1)/2],
    e:`${n} = 2${SUP(a)}·3${SUP(b)}`.replace(/¹/g,"")+`. SD = (2${SUP(a+1)} − 1)/(2 − 1) · (3${SUP(b+1)} − 1)/(3 − 1) = ${2**(a+1)-1} · ${(3**(b+1)-1)/2} = ${s}.`}});
add("ari.u05",4,"Divisores de una potencia",R=>{const [B,txt,f,fx]=R.pick([[12,"2²·3",n=>(2*n+1)*(n+1),"(2n+1)(n+1)"],[18,"2·3²",n=>(n+1)*(2*n+1),"(n+1)(2n+1)"],[20,"2²·5",n=>(2*n+1)*(n+1),"(2n+1)(n+1)"],[45,"3²·5",n=>(2*n+1)*(n+1),"(2n+1)(n+1)"],[36,"2²·3²",n=>(2*n+1)**2,"(2n+1)²"],[6,"2·3",n=>(n+1)**2,"(n+1)²"]]);
  const n=R.i(2,7), D=f(n);
  return {q:`Halla n si ${B}ⁿ tiene ${D} divisores.`,n,w:[n+1,n-1,n+2,Math.round(D/B)||n+3],
    e:`${B} = ${txt}, así que ${B}ⁿ tiene ${fx} divisores. Con n = ${n}: ${D}. ✓`}});

// ---------- ari.u06 · MCD y MCM
add("ari.u06",1,"MCD",R=>{const g=R.i(4,18); let x=R.i(2,9), y=R.i(2,9); if(x===y||gcd(x,y)!==1) return null; const a=g*x, b=g*y;
  return {q:`Halla el MCD de ${a} y ${b}.`,n:g,w:[g*x*y,g*2,Math.floor(g/2)||g+1,g*Math.min(x,y),gcd(a,b)===g?g+1:0],
    e:`${a} = ${g}·${x} y ${b} = ${g}·${y}, con ${x} y ${y} primos entre sí. MCD = ${g}.`}});
add("ari.u06",2,"MCM: coincidencias",R=>{const ts=R.ch([6,8,9,10,12,15,18,20,24,30],3); const m=ts.reduce(lcm), h0=R.i(5,8);
  if(m>360) return null; const hh=h0+Math.floor(m/60), mm=m%60, hora=`${hh}:${String(mm).padStart(2,"0")}`;
  const otra=x=>`${h0+Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`;
  return {q:`Tres buses salen de un paradero cada ${ts[0]}, ${ts[1]} y ${ts[2]} minutos. Si salen juntos a las ${h0}:00, ¿a qué hora vuelven a salir juntos por primera vez?`,c:`${hora} h`,
    w:[otra(ts[0]+ts[1]+ts[2])+" h",otra(Math.min(m*2,600))+" h",otra(lcm(ts[0],ts[1]))+" h",otra(m+ts[0])+" h",otra(m/ (gcd(m,2)===2?2:1))+" h"],
    e:`Coinciden cada MCM(${ts.join("; ")}) = ${m} minutos${m>=60?` = ${Math.floor(m/60)} h${m%60?" "+m%60+" min":""}`:""}. ${h0}:00 + ${m} min = ${hora}.`}});
add("ari.u06",3,"MCD: reparto en partes iguales",R=>{const g=R.i(4,15), ks=R.ch([2,3,5,7,4,9],3); if(ks.reduce(gcd)!==1) return null; const L=ks.map(k=>k*g), n=ks.reduce((a,b)=>a+b,0);
  return {q:`Se tienen tres varillas de ${L[0]}, ${L[1]} y ${L[2]} cm. Se quieren cortar en trozos iguales, del mayor tamaño posible, sin desperdiciar. ¿Cuántos trozos se obtienen?`,n,w:[g,n+1,n-1,n+2,ks.reduce((a,b)=>a*b,1)],
    e:`El trozo mayor es MCD(${L.join("; ")}) = ${g} cm. Trozos: ${L[0]}/${g} + ${L[1]}/${g} + ${L[2]}/${g} = ${ks.join(" + ")} = ${n}.`}});
add("ari.u06",2,"MCD × MCM = producto",R=>{const g=R.i(2,12); let x=R.i(2,9), y=R.i(2,9); if(x===y||gcd(x,y)!==1) return null; const A=g*x, B=g*y, m=g*x*y;
  return {q:`El MCD de dos números es ${g} y su MCM es ${m}. Si uno de ellos es ${A}, ¿cuál es el otro?`,n:B,w:[m/g,m-A,A+g,g*y*2,m/A],
    e:`Propiedad: A·B = MCD·MCM → ${A}·B = ${g}·${m} = ${g*m} → B = ${B}.`}});
add("ari.u06",4,"MCD: pares con suma dada",R=>{const g=R.i(2,9), k=R.i(6,20), S=g*k; let n=0; for(let x=1;x<k-x;x++) if(gcd(x,k-x)===1) n++;
  return {q:`¿Cuántos pares de números naturales distintos suman ${S} y tienen MCD igual a ${g}?`,n,w:[n+1,n-1,Math.floor(k/2),k-1,n*2],
    e:`Los números son ${g}p y ${g}q con p y q primos entre sí y p + q = ${S}/${g} = ${k}. Pares (p < q) con MCD(p; q) = 1: ${n}.`}});

// ---------- ari.u07 · Racionales y fracciones
add("ari.u07",1,"Operaciones con fracciones",R=>{const b=R.pick([2,3,4,5,6,8]), d=R.pick([3,4,5,6,7,9]); if(b===d) return null; const a=R.i(1,b+3), c=R.i(1,d+2), s=R.coin()?1:-1;
  if(gcd(a,b)!==1||gcd(c,d)!==1) return null; const [n,m]=fr(a*d+s*c*b,b*d);
  return {q:`Calcula ${a}/${b} ${s>0?"+":MENOS} ${c}/${d}.`,c:FS(n,m),w:[FS(a+s*c,b+d),FS(a*d-s*c*b,b*d),FS(a*c,b*d),FS(a+s*c,b*d),FS(n+1,m)],
    e:`Común denominador ${b*d}: ${a*d}/${b*d} ${s>0?"+":MENOS} ${c*b}/${b*d} = ${FS(a*d+s*c*b,1)}/${b*d} = ${FS(n,m)}.`}});
add("ari.u07",2,"Fracción del resto",R=>{const p=R.pick([[1,3],[1,4],[2,5],[1,5],[3,7]]), q=R.pick([[1,2],[2,3],[3,4],[1,3],[2,5]]); const den=p[1]*q[1];
  const T=den*R.i(3,25), x=T*(p[1]-p[0])*(q[1]-q[0])/den; if(!Number.isInteger(x)||x<=0) return null;
  return {q:`Gasté ${p[0]}/${p[1]} de mi dinero y luego ${q[0]}/${q[1]} de lo que me quedaba. Si aún tengo S/ ${N(x)}, ¿cuánto tenía al inicio?`,n:T,s:"",f:v=>"S/ "+N(v),
    w:[1-p[0]/p[1]-q[0]/q[1]>0?Math.round(x/(1-p[0]/p[1]-q[0]/q[1])):T*2,Math.round(x*p[1]/(p[1]-p[0])),Math.round(x*q[1]/(q[1]-q[0])),T+x,2*T],
    e:`Queda ${p[1]-p[0]}/${p[1]} y luego ${q[1]-q[0]}/${q[1]} de eso: ${FS((p[1]-p[0])*(q[1]-q[0]),p[1]*q[1])} del total = S/ ${N(x)} → total = S/ ${N(T)}.`}});
add("ari.u07",3,"Fracción generatriz",R=>{const mixto=R.coin(); let num,den,txt;
  if(!mixto){const ab=R.i(10,98); if(ab%11===0) return null; const s=String(ab); txt=`0,${s}${s}${s}…`; num=ab; den=99}
  else{const a=R.i(1,9), b=R.i(0,9); if(a===b) return null; txt=`0,${a}${b}${b}${b}…`; num=10*a+b-a; den=90}
  const [n,d]=fr(num,den);
  return {q:`Halla la fracción generatriz de ${txt}`,c:FS(n,d),w:[FS(num+1,den),mixto?FS(10*(+txt[2])+(+txt[3]),99):FS(num,100),mixto?FS(10*(+txt[2])+(+txt[3]),90):FS(num,90),FS(n,d+1),FS(n+1,d)],
    e:mixto?`Periódica mixta: (número sin coma − parte no periódica) / (tantos 9 como cifras periódicas y tantos 0 como no periódicas): (${txt.slice(2,4)} − ${txt[2]})/90 = ${num}/90 = ${FS(n,d)}.`:`Periódica pura: el periodo sobre tantos 9 como cifras tenga: ${num}/99 = ${FS(n,d)}.`}});
add("ari.u07",4,"Caños y desagüe",R=>{for(let t=0;t<60;t++){const a=R.i(2,12), b=R.i(2,12), c=R.i(4,24); const r=1/a+1/b-1/c; if(r<=0||a===b||c===a||c===b) continue; const T=1/r;
    if(Math.abs(T-Math.round(T))>1e-9||T>30) continue; return {q:`Un caño llena un tanque en ${a} h y otro en ${b} h; un desagüe lo vacía en ${c} h. Si se abren los tres a la vez con el tanque vacío, ¿en cuántas horas se llena?`,n:Math.round(T),s:" h",
      w:[Math.round(1/(1/a+1/b)*10)/10,Math.round(T)+1,(a+b+c)/3|0,Math.round(1/(1/a+1/b+1/c)*10)/10,Math.round(T)-1],
      e:`En 1 hora: 1/${a} + 1/${b} − 1/${c} = ${FS(Math.round(lcm(lcm(a,b),c)*r),lcm(lcm(a,b),c))} del tanque. Tiempo = 1 ÷ (${FS(Math.round(lcm(lcm(a,b),c)*r),lcm(lcm(a,b),c))}) = ${Math.round(T)} h.`}}
  return null});

// ---------- ari.u08 · Razones y proporciones
add("ari.u08",1,"Razón y suma",R=>{let a=R.i(2,9), b=R.i(2,9); if(a===b||gcd(a,b)!==1) return null; const k=R.i(3,15), S=(a+b)*k, may=Math.max(a,b)*k;
  return {q:`Dos números están en la razón ${a}/${b} y su suma es ${S}. Halla el mayor.`,n:may,w:[Math.min(a,b)*k,S-k,k*(a+b-1),may+k],
    e:`Los números son ${a}k y ${b}k: ${a+b}k = ${S} → k = ${k}. El mayor: ${Math.max(a,b)}·${k} = ${may}.`}});
add("ari.u08",2,"Razón aritmética y geométrica",R=>{let a=R.i(2,8), b=R.i(a+1,12); if(gcd(a,b)!==1) return null; const k=R.i(2,10), r=(b-a)*k;
  return {q:`La razón aritmética de dos números es ${r} y su razón geométrica es ${a}/${b}. Halla la suma de los números.`,n:(a+b)*k,w:[r*(a+b),(a+b)*k+r,b*k,(a+b)*(k+1)],
    e:`Los números son ${a}k y ${b}k. Diferencia: ${b-a}k = ${r} → k = ${k}. Suma: ${a+b}k = ${(a+b)*k}.`}});
add("ari.u08",2,"Cuarta, tercera y media proporcional",R=>{const t=R.i(0,2);
  if(t===0){const a=R.i(2,9), k=R.i(2,8), b=R.i(2,12), c=a*k; const x=b*c/a;
    return {q:`Halla la cuarta proporcional de ${a}, ${b} y ${c}.`,n:x,w:[a*c/b,a*b/c,b+c-a,x+a],e:`${a}/${b} = ${c}/x → x = ${b}·${c}/${a} = ${x}.`}}
  if(t===1){const a=R.i(2,6), k=R.i(2,5), b=a*k, x=b*k;
    return {q:`Halla la tercera proporcional de ${a} y ${b}.`,n:x,w:[b*b,b+b-a,Math.sqrt(a*b)|0||x+1,a*b],e:`${a}/${b} = ${b}/x → x = ${b}²/${a} = ${x}.`}}
  const m=R.i(2,12), p=R.i(1,6), q=R.i(p+1,9), a=m*p*p/gcd(p,q)**0, b=m*q*q; const x=m*p*q;
  return {q:`Halla la media proporcional de ${a} y ${b}.`,n:x,w:[(a+b)/2,a*b,x+m,Math.abs(b-a)],e:`${a}/x = x/${b} → x² = ${a}·${b} = ${a*b} → x = ${x}.`}});
add("ari.u08",3,"Serie de razones iguales",R=>{const ks=R.ch([2,3,4,5,6,7,8,9],3), k=R.i(2,9), S=ks.reduce((a,b)=>a+b,0)*k, i=R.i(0,2);
  const nm=["a","b","c"];
  return {q:`Si a/${ks[0]} = b/${ks[1]} = c/${ks[2]} y a + b + c = ${S}, halla ${nm[i]}.`,n:ks[i]*k,w:[k,Math.round(S/3),ks[(i+1)%3]*k,ks[i]*(k+1)],
    e:`Cada razón vale k: a = ${ks[0]}k, b = ${ks[1]}k, c = ${ks[2]}k. Suma: ${ks[0]+ks[1]+ks[2]}k = ${S} → k = ${k}. ${nm[i]} = ${ks[i]}·${k} = ${ks[i]*k}.`}});
add("ari.u08",4,"Serie con condición",R=>{const ks=R.ch([2,3,4,5,6,7],3), k=R.i(2,8), co=[R.i(1,4),R.i(1,4),R.i(1,3)]; const V=(co[0]*ks[0]+co[1]*ks[1]-co[2]*ks[2]);
  if(V<=0) return null; const val=V*k, sum=(ks[0]+ks[1]+ks[2])*k;
  return {q:`Si a/${ks[0]} = b/${ks[1]} = c/${ks[2]} y ${co[0]>1?co[0]:""}a + ${co[1]>1?co[1]:""}b − ${co[2]>1?co[2]:""}c = ${val}, halla a + b + c.`,n:sum,w:[val,sum+k,k*(ks[0]+ks[1]),sum-k,val+k],
    e:`a = ${ks[0]}k, b = ${ks[1]}k, c = ${ks[2]}k. Reemplaza: (${co[0]*ks[0]} + ${co[1]*ks[1]} − ${co[2]*ks[2]})k = ${V}k = ${val} → k = ${k}. a + b + c = ${ks[0]+ks[1]+ks[2]}k = ${sum}.`}});

// ---------- ari.u09 · Magnitudes, regla de tres y reparto
add("ari.u09",1,"Regla de tres directa",R=>{const [obj,u]=R.pick([["cuadernos","cuestan S/"],["kg de arroz","cuestan S/"],["metros de tela","cuestan S/"]]); const a=R.i(2,9), p=R.i(2,9), b=R.i(a+1,a+12), x=p*b; const P=a*p;
  return {q:`Si ${a} ${obj} ${u} ${P}, ¿cuánto cuestan ${b} ${obj}?`,n:x,f:v=>"S/ "+N(v),w:[Math.round(P*a/b),P+b-a,x+p,Math.round(P*b/(a+1))],e:`Directamente proporcional: ${P}/${a} = x/${b} → x = ${P}·${b}/${a} = ${x}.`}});
add("ari.u09",2,"Regla de tres inversa",R=>{const n=R.i(4,20), d=R.i(6,30), m=[2,3,4,5,6,8,10,12,15,16,20,24,30].filter(v=>v!==n&&(n*d)%v===0); if(!m.length) return null; const mm=R.pick(m), x=n*d/mm;
  return {q:`${n} obreros hacen una obra en ${d} días. ¿En cuántos días harían la misma obra ${mm} obreros (con igual rendimiento)?`,n:x,s:" días",w:[d*mm/n,d+n-mm,x+1,Math.round(d*(mm/n))+2],
    e:`Inversamente proporcional (más obreros, menos días): ${n}·${d} = ${mm}·x → x = ${n*d}/${mm} = ${x}.`}});
add("ari.u09",2,"Reparto directamente proporcional",R=>{const ks=R.ch([2,3,4,5,6,7],3), k=R.i(20,200), S=ks.reduce((a,b)=>a+b,0)*k, may=Math.max(...ks)*k;
  return {q:`Se reparten S/ ${N(S)} en partes directamente proporcionales a ${ks.join(", ")}. ¿Cuánto recibe el que más recibe?`,n:may,f:v=>"S/ "+N(v),w:[Math.min(...ks)*k,Math.round(S/3),may+k,(Math.max(...ks)+1)*k],
    e:`Partes: ${ks.join("k, ")}k. Suma: ${ks.reduce((a,b)=>a+b,0)}k = ${N(S)} → k = ${k}. Mayor: ${Math.max(...ks)}·${k} = ${N(may)}.`}});
add("ari.u09",3,"Regla de tres compuesta",R=>{for(let t=0;t<80;t++){const o1=R.i(4,15), d1=R.i(5,20), h1=R.pick([6,8,10]), m1=R.pick([20,30,40,50,60]), o2=R.i(4,15), h2=R.pick([6,8,10,12]), m2=R.pick([30,40,60,80,90]);
    const d2=d1*o1*h1*m2/(o2*h2*m1); if(!Number.isInteger(d2)||d2===d1||d2<2) continue;
    return {q:`${o1} obreros, trabajando ${h1} h diarias, hacen ${m1} m de zanja en ${d1} días. ¿Cuántos días necesitarán ${o2} obreros, trabajando ${h2} h diarias, para hacer ${m2} m de la misma zanja?`,n:d2,s:" días",
      w:[Math.round(d1*o2*h2*m2/(o1*h1*m1)),d2+2,Math.round(d1*m2/m1),d2-1,Math.round(d1*o1*m2/(o2*m1))],
      e:`(obreros · horas · días)/obra es constante: ${o1}·${h1}·${d1}/${m1} = ${o2}·${h2}·x/${m2} → x = ${o1}·${h1}·${d1}·${m2}/(${o2}·${h2}·${m1}) = ${d2}.`}}
  return null});
add("ari.u09",4,"Reparto inversamente proporcional",R=>{const ks=R.ch([2,3,4,5,6,8,10,12],3), L=ks.reduce(lcm), ps=ks.map(k=>L/k), sp=ps.reduce((a,b)=>a+b,0), k=R.i(5,40), S=sp*k, men=Math.min(...ps)*k;
  if(S>20000) return null;
  return {q:`Se reparten ${N(S)} caramelos en partes inversamente proporcionales a ${ks.join(", ")}. ¿Cuántos recibe la parte menor?`,n:men,w:[Math.max(...ps)*k,Math.round(S*Math.min(...ks)/ks.reduce((a,b)=>a+b,0)),men+k,S/3|0],
    e:`Inversamente a ${ks.join(", ")} = directamente a ${ks.map(k=>"1/"+k).join(", ")}; por ${L}: ${ps.join(", ")}. Suma ${sp}: k = ${N(S)}/${sp} = ${k}. La menor (al número mayor, ${Math.max(...ks)}): ${Math.min(...ps)}·${k} = ${men}.`}});

// ---------- ari.u10 · Porcentajes
add("ari.u10",1,"Tanto por ciento",R=>{const a=R.pick([10,20,25,30,40,50,60,75]), b=R.pick([10,20,25,40,50,80]), n=R.pick([200,400,500,800,1000,1200,2000,4000]), x=a*b*n/1e4;
  if(!Number.isInteger(x)) return null;
  return {q:`¿Cuánto es el ${a} % del ${b} % de ${N(n)}?`,n:x,w:[(a+b)*n/100,a*n/100,b*n/100,x*10],e:`${a}/100 · ${b}/100 · ${N(n)} = ${N(x)}.`}});
add("ari.u10",2,"Descuentos sucesivos",R=>{const a=R.pick([10,20,25,30,40,50]), b=R.pick([10,20,25,40,50]), up=R.coin(.35);
  const u=up?a+b+a*b/100:a+b-a*b/100;
  return {q:up?`Dos aumentos sucesivos del ${a} % y del ${b} % equivalen a un aumento único de:`:`Dos descuentos sucesivos del ${a} % y del ${b} % equivalen a un descuento único de:`,n:u,s:" %",
    w:[a+b,up?a+b-a*b/100:a+b+a*b/100,a*b/100,Math.abs(a-b)||a+b+5],e:up?`Aumento único = a + b + ab/100 = ${a} + ${b} + ${a*b/100} = ${N(u)} %.`:`Descuento único = a + b − ab/100 = ${a} + ${b} − ${a*b/100} = ${N(u)} %. (Queda ${100-a} % · ${100-b} % = ${N(100-u)} %.)`}});
add("ari.u10",3,"Aumento y luego descuento",R=>{const a=R.pick([10,20,25,30,40,50]), b=R.pick([10,20,25,40]), P=R.pick([100,200,400,500,800,1000]), x=P*(100+a)*(100-b)/1e4;
  if(!Number.isInteger(x*100)) return null;
  return {q:`Un artículo cuesta S/ ${P}. Se aumenta su precio en ${a} % y luego se le hace un descuento del ${b} %. ¿Cuál es el precio final?`,n:x,f:v=>"S/ "+N(v),w:[P*(100+a-b)/100,P,P*(100-b)/100,P*(100+a)/100,x+10],
    e:`Precio final = ${P} · ${(100+a)/100} · ${(100-b)/100}`.replace(/\./g,",")+` = S/ ${N(x)}. Ojo: no es ${a} − ${b} = ${N(a-b)} %.`}});
add("ari.u10",2,"Interés simple",R=>{const C=R.pick([1000,1200,2000,2400,3000,4000,5000,6000]), r=R.pick([2,3,4,5,6,8,10,12]), meses=R.pick([6,8,9,12,18,24,30]), I=C*r*meses/1200;
  if(!Number.isInteger(I)) return null;
  return {q:`¿Qué interés produce un capital de S/ ${N(C)} al ${r} % anual de interés simple durante ${meses} meses?`,n:I,f:v=>"S/ "+N(v),w:[C*r*meses/100,C*r/100,C+I,C*r*(meses/12+1)/100],
    e:`I = C·r·t = ${N(C)} · ${r}/100 · ${meses}/12 = S/ ${N(I)} (el tiempo en años: ${N(meses/12)}).`}});
add("ari.u10",4,"Costo, ganancia y descuento",R=>{const a=R.pick([20,25,40,50,60,80]), b=R.pick([10,20,25]), m=(100+a)*(100-b)/1e4-1; if(m<=0) return null;
  const C=R.pick([200,400,500,800,1000,1200]), G=C*m; if(!Number.isInteger(G)) return null;
  return {q:`Un comerciante fija el precio de lista aumentando el costo en ${a} % y, al vender, hace un descuento del ${b} % sobre ese precio. Si gana S/ ${N(G)}, ¿cuánto le costó el artículo?`,n:C,f:v=>"S/ "+N(v),
    w:[Math.round(G*100/(a-b)),Math.round(G*100/a),C+G,Math.round(C*1.2)],
    e:`Venta = C · ${(100+a)/100} · ${(100-b)/100}`.replace(/\./g,",")+` = ${N(1+m)}C. Ganancia: ${N(m)}C = ${N(G)} → C = S/ ${N(C)}.`}});

// ---------- ari.u11 · Mezclas y aleaciones
add("ari.u11",1,"Precio medio",R=>{for(let t=0;t<40;t++){const a=R.i(2,12)*5, b=R.i(2,12)*5, p1=R.i(8,20), p2=R.i(21,40), pm=(a*p1+b*p2)/(a+b); if(!Number.isInteger(pm*10)) continue;
    return {q:`Se mezclan ${a} kg de café de S/ ${p1} el kg con ${b} kg de café de S/ ${p2} el kg. ¿Cuál es el precio de un kilo de la mezcla?`,n:pm,f:v=>"S/ "+N(v),w:[(p1+p2)/2,pm+1,pm-1,Math.round((a*p2+b*p1)/(a+b)*10)/10],
      e:`Pm = (${a}·${p1} + ${b}·${p2})/(${a} + ${b}) = ${a*p1+b*p2}/${a+b} = S/ ${N(pm)}.`}} return null});
add("ari.u11",2,"Mezcla: cantidad",R=>{for(let t=0;t<60;t++){const p1=R.i(5,15), p2=R.i(p1+4,p1+20), pm=R.i(p1+1,p2-1), b=R.i(2,12)*5, a=b*(p2-pm)/(pm-p1); if(!Number.isInteger(a)) continue;
    return {q:`¿Cuántos kilos de arroz de S/ ${p1} deben mezclarse con ${b} kg de arroz de S/ ${p2} para obtener una mezcla de S/ ${pm} el kilo?`,n:a,s:" kg",w:[b*(pm-p1)/(p2-pm),a+5,Math.abs(b-a)||a+10,b],
      e:`Ganancia aparente = pérdida aparente: a·(${pm} − ${p1}) = ${b}·(${p2} − ${pm}) → ${pm-p1}a = ${b*(p2-pm)} → a = ${a} kg.`}} return null});
add("ari.u11",3,"Ley de aleación",R=>{for(let t=0;t<40;t++){const a=R.i(1,8)*50, b=R.i(1,8)*50, l1=R.pick([.9,.85,.8,.95]), l2=R.pick([.6,.7,.75,.5]), L=(a*l1+b*l2)/(a+b);
    if(Math.abs(L*1000-Math.round(L*1000))>1e-6) continue; const f=v=>v.toFixed(3).replace(".",",");
    return {q:`Se funden ${a} g de oro de ley ${f(l1)} con ${b} g de ley ${f(l2)}. ¿Cuál es la ley de la aleación?`,n:L,f,w:[(l1+l2)/2,L+.025,L-.025,(a*l2+b*l1)/(a+b)],
      e:`Oro puro: ${a}·${f(l1)} + ${b}·${f(l2)} = ${N(a*l1+b*l2)} g en ${a+b} g. Ley = ${N(a*l1+b*l2)}/${a+b} = ${f(L)}.`}} return null});
add("ari.u11",4,"Alcohol y agua",R=>{for(let t=0;t<40;t++){const V=R.i(2,12)*10, g1=R.pick([90,80,75,60,96]), g2=R.pick([40,45,50,60,30]); if(g2>=g1) continue; const x=V*g1/g2-V; if(!Number.isInteger(x)) continue;
    return {q:`Se tienen ${V} litros de alcohol de ${g1}°. ¿Cuántos litros de agua hay que agregar para obtener alcohol de ${g2}°?`,n:x,s:" L",w:[V*(g1-g2)/100,V*g1/g2,x+V/2,V*g2/g1],
      e:`El alcohol puro no cambia: ${V}·${g1}/100 = ${N(V*g1/100)} L. Debe ser el ${g2} % del total: total = ${N(V*g1/100)}/${g2/100}`.replace(/(\d)\.(\d)/g,"$1,$2")+` = ${N(V+x)} L → agua = ${N(V+x)} − ${V} = ${x} L.`}} return null});

// ---------- ari.u12 · Sucesiones y progresiones
add("ari.u12",1,"Progresión aritmética: término n",R=>{const a=R.i(-5,15), r=R.i(2,9)*R.pick([1,1,1,-1]), n=R.i(12,40), t=a+(n-1)*r;
  return {q:`Halla el término ${n} de la progresión ${[0,1,2,3].map(i=>N(a+i*r)).join("; ")}; …`,n:t,w:[a+n*r,t+r,n*r,a+(n-2)*r],e:`tₙ = t₁ + (n − 1)r = ${N(a)} + ${n-1}·${N(r)} = ${N(t)}.`}});
add("ari.u12",2,"Progresión aritmética: suma",R=>{const a=R.i(1,12), r=R.i(2,7), n=R.i(10,30), l=a+(n-1)*r, S=(a+l)*n/2;
  return {q:`Halla la suma de los ${n} primeros términos de ${[0,1,2].map(i=>a+i*r).join(" + ")} + …`,n:S,w:[(a+l)*(n-1)/2,l*n,S+l,(a+l+r)*n/2],
    e:`Último término: ${a} + ${n-1}·${r} = ${l}. S = (t₁ + tₙ)·n/2 = (${a} + ${l})·${n}/2 = ${N(S)}.`}});
add("ari.u12",2,"Progresión geométrica",R=>{const a=R.i(1,5), q=R.pick([2,3,-2]), n=R.i(5,8), t=a*q**(n-1), suma=R.coin(); const S=a*(q**n-1)/(q-1);
  return {q:suma?`Halla la suma de los ${n} primeros términos de ${[0,1,2].map(i=>N(a*q**i)).join("; ")}; …`:`Halla el término ${n} de la progresión ${[0,1,2,3].map(i=>N(a*q**i)).join("; ")}; …`,
    n:suma?S:t,w:suma?[S-t,S+t,a*(q**(n+1)-1)/(q-1),t*n/2]:[a*q**n,a*q**(n-2),t*q*q,a*(n-1)*q],
    e:suma?`S = t₁(qⁿ − 1)/(q − 1) = ${a}(${N(q)}${SUP(n)} − 1)/(${N(q)} − 1) = ${N(S)}.`:`tₙ = t₁·qⁿ⁻¹ = ${a}·(${N(q)})${SUP(n-1)} = ${N(t)}.`}});
add("ari.u12",3,"Progresión: cuántos términos",R=>{const a=R.i(3,30), r=R.i(3,9), n=R.i(15,60), l=a+(n-1)*r;
  return {q:`¿Cuántos términos tiene la progresión ${a}; ${a+r}; ${a+2*r}; … ; ${l}?`,n,w:[n-1,n+1,Math.round((l-a)/r)+2,Math.round(l/r)],e:`n = (último − primero)/razón + 1 = (${l} − ${a})/${r} + 1 = ${(l-a)/r} + 1 = ${n}.`}});
add("ari.u12",4,"Progresión: dos términos dados",R=>{const a=R.i(-10,20), r=R.i(2,8)*R.pick([1,-1]), i=R.i(3,7), j=R.i(i+4,15), k=R.i(j+3,30), ti=a+(i-1)*r, tj=a+(j-1)*r, tk=a+(k-1)*r;
  return {q:`En una progresión aritmética, el término ${i} es ${N(ti)} y el término ${j} es ${N(tj)}. Halla el término ${k}.`,n:tk,w:[tk+r,tk-r,tj+(k-j)*(tj-ti)/(j-i+1)|0,ti+(k-i)*r*2],
    e:`De t${i} a t${j} hay ${j-i} razones: ${j-i}r = ${N(tj)} − ${P(ti)} = ${N(tj-ti)} → r = ${N(r)}. t${k} = t${j} + ${k-j}r = ${N(tj)} + ${P((k-j)*r)} = ${N(tk)}.`}});

// ---------- ari.u13 · Estadística y promedios
add("ari.u13",1,"Media, mediana y moda",R=>{const n=R.pick([7,9]), xs=[]; for(let i=0;i<n;i++) xs.push(R.i(2,20)); const mo=R.pick(xs); xs.push(mo); xs.push(mo); const s=xs.slice().sort((a,b)=>a-b);
  const cnt={}; s.forEach(x=>cnt[x]=(cnt[x]||0)+1); const mx=Math.max(...Object.values(cnt)), modas=Object.keys(cnt).filter(k=>cnt[k]===mx); if(modas.length>1) return null;
  const m=s.length, med=m%2?s[(m-1)/2]:(s[m/2-1]+s[m/2])/2, media=s.reduce((a,b)=>a+b,0)/m, t=R.i(0,1);
  if(t===1&&!Number.isInteger(media*10)) return null;
  const pide=["la mediana","la media"][t], val=[med,media][t];
  return {q:`Halla ${pide} de los datos: ${xs.join("; ")}.`,n:val,w:[+modas[0],t?med:media,xs[Math.floor(xs.length/2)],val+1,s[m-1]-s[0]].map(v=>Math.round(v*10)/10),
    e:`Ordenados: ${s.join("; ")} (${m} datos). Mediana = ${N(med)}; media = ${s.reduce((a,b)=>a+b,0)}/${m} = ${N(Math.round(media*100)/100)}; moda = ${modas[0]}.`}});
add("ari.u13",2,"Promedio: retirar un dato",R=>{const n=R.i(8,25), p=R.i(12,40), q=R.i(p-5,p+5); if(q===p) return null; const x=n*p-(n-1)*q; if(x<=0) return null;
  return {q:`El promedio de ${n} números es ${p}. Si se retira uno de ellos, el promedio de los restantes es ${q}. ¿Qué número se retiró?`,n:x,w:[p-q,n*p-n*q,x+q,Math.abs(x-n)||x+1],
    e:`Suma inicial: ${n}·${p} = ${n*p}. Suma de los ${n-1} que quedan: ${n-1}·${q} = ${(n-1)*q}. Retirado: ${n*p} − ${(n-1)*q} = ${x}.`}});
add("ari.u13",3,"Promedio ponderado",R=>{const ps=R.ch([1,2,3,4],3), ns=[0,1,2].map(()=>R.i(8,20)), sp=ps.reduce((a,b)=>a+b,0), m=ns.reduce((a,v,i)=>a+v*ps[i],0)/sp;
  if(!Number.isInteger(m*10)) return null;
  return {q:`Un alumno tiene ${ns[0]} en prácticas (peso ${ps[0]}), ${ns[1]} en el parcial (peso ${ps[1]}) y ${ns[2]} en el final (peso ${ps[2]}). ¿Cuál es su promedio ponderado?`,n:m,w:[(ns[0]+ns[1]+ns[2])/3,m+1,m-.5,ns.reduce((a,v,i)=>a+v*ps[i],0)/3].map(v=>Math.round(v*10)/10),
    e:`(${ns.map((v,i)=>v+"·"+ps[i]).join(" + ")})/(${ps.join(" + ")}) = ${ns.reduce((a,v,i)=>a+v*ps[i],0)}/${sp} = ${N(m)}.`}});
add("ari.u13",3,"Media en tabla de frecuencias",R=>{const xs=R.ch([10,11,12,13,14,15,16,17,18],4).sort((a,b)=>a-b), fs=xs.map(()=>R.i(2,9)), n=fs.reduce((a,b)=>a+b,0), s=xs.reduce((a,x,i)=>a+x*fs[i],0), m=s/n;
  if(!Number.isInteger(m*10)) return null;
  return {q:`Las notas de un aula fueron: ${xs.map((x,i)=>`${x} (${fs[i]} alumnos)`).join(", ")}. Halla la nota promedio.`,n:m,w:[xs.reduce((a,b)=>a+b,0)/4,m+1,s/4/10,m-1].map(v=>Math.round(v*10)/10),
    e:`x̄ = Σ(xᵢ·fᵢ)/n = (${xs.map((x,i)=>x+"·"+fs[i]).join(" + ")})/${n} = ${s}/${n} = ${N(m)}.`}});
add("ari.u13",4,"Media aritmética, geométrica y armónica",R=>{const p=R.i(2,6), q=R.i(p+1,9), k=R.pick([1,2,3]), a=k*p*p, b=k*q*q, MA=(a+b)/2, MH=2*a*b/(a+b), MG=k*p*q;
  return {q:`La media aritmética de dos números es ${N(MA)} y su media armónica es ${FS(2*a*b,a+b)}. Halla su media geométrica.`,n:MG,w:[(MA+MH)/2,MA*MH,MG+1,Math.round(Math.sqrt(MA)*10)/10],
    e:`Para dos números: MG² = MA·MH. MA·MH = ${N(MA)}·(2ab/(a+b)) = ab = ${a*b} → MG = √${a*b} = ${MG}. (Los números son ${a} y ${b}.)`}});

// ---------- ari.u14 · Análisis combinatorio
add("ari.u14",1,"Factorial",R=>{const n=R.i(5,15), t=R.i(0,1);
  if(t) return {q:`Simplifica (${n+1})! / (${n-1})!`,n:n*(n+1),w:[n+1,(n+1)*(n-1),2,n*n],e:`(${n+1})! = ${n+1}·${n}·(${n-1})!, entonces el cociente es ${n+1}·${n} = ${n*(n+1)}.`};
  return {q:`Calcula (${n}! + ${n+1}!) / ${n}!`,n:n+2,w:[n+1,2*n+1,n*(n+1),2],e:`${n+1}! = ${n+1}·${n}!. Factoriza ${n}!: ${n}!(1 + ${n+1})/${n}! = ${n+2}.`}});
add("ari.u14",2,"Combinaciones",R=>{const n=R.i(6,12), k=R.i(2,4), x=comb(n,k);
  return {q:`¿De cuántas maneras se puede elegir un comité de ${k} personas de un grupo de ${n}?`,n:x,w:[perm(n,k),n*k,comb(n,k-1),x*2],
    e:`No importa el orden: C(${n}; ${k}) = ${n}!/(${k}!·${n-k}!) = ${x}. (Si importara el orden serían ${perm(n,k)}.)`}});
add("ari.u14",3,"Permutaciones con repetición",R=>{const w=R.pick(["PAPAYA","BANANA","CASACA","MAMA","COCO","ANANA","PERERA","TETERA","CARRERA","SALSAS","ACACIA","TOMATE"]);
  const cnt={}; [...w].forEach(c=>cnt[c]=(cnt[c]||0)+1); const rep=Object.entries(cnt).filter(([,v])=>v>1), den=Object.values(cnt).reduce((a,v)=>a*fact(v),1), x=fact(w.length)/den;
  return {q:`¿Cuántas palabras distintas (con o sin sentido) se pueden formar con todas las letras de ${w}?`,n:x,w:[fact(w.length),x*2,fact(w.length)/rep.reduce((a,[,v])=>a*v,1),fact(w.length-1)],
    e:`${w.length} letras con repeticiones (${rep.map(([c,v])=>c+" ×"+v).join(", ")}): ${w.length}!/(${Object.values(cnt).filter(v=>v>1).map(v=>v+"!").join("·")}) = ${fact(w.length)}/${den} = ${x}.`}});
add("ari.u14",3,"Combinaciones con condición",R=>{const H1=R.i(4,8), M1=R.i(3,7), a=R.i(2,3), b=R.i(1,3), x=comb(H1,a)*comb(M1,b);
  return {q:`De ${H1} varones y ${M1} mujeres se quiere formar un equipo de ${a} varones y ${b} ${b>1?"mujeres":"mujer"}. ¿De cuántas maneras se puede hacer?`,n:x,w:[comb(H1,a)+comb(M1,b),comb(H1+M1,a+b),perm(H1,a)*perm(M1,b),x*2],
    e:`Se eligen por separado y se multiplica: C(${H1}; ${a})·C(${M1}; ${b}) = ${comb(H1,a)}·${comb(M1,b)} = ${x}.`}});
add("ari.u14",4,"Permutaciones con condición",R=>{const n=R.i(5,8), t=R.i(0,1);
  if(t) {const x=fact(n-1)*2; return {q:`¿De cuántas maneras se pueden ubicar ${n} amigos en una fila si dos de ellos deben estar siempre juntos?`,n:x,w:[fact(n-1),fact(n),fact(n)-x,fact(n-2)*2],
    e:`Los dos juntos cuentan como un bloque: ${n-1} elementos → ${n-1}! = ${N(fact(n-1))}, y el bloque se ordena de 2! formas: ${N(fact(n-1))}·2 = ${N(x)}.`}}
  const x=fact(n-1); return {q:`¿De cuántas maneras se pueden sentar ${n} personas alrededor de una mesa circular?`,n:x,w:[fact(n),fact(n-2),fact(n)/2,n*(n-1)],
    e:`Permutación circular: (n − 1)! = ${n-1}! = ${x}. Se fija una persona y se ordenan las demás.`}});

// ---------- ari.u15 · Probabilidades
add("ari.u15",1,"Probabilidad clásica",R=>{const r=R.i(2,9), a=R.i(2,9), v=R.i(2,9), T=r+a+v, [col,k]=R.pick([["roja",r],["azul",a],["verde",v]]);
  return {q:`Una urna tiene ${r} bolas rojas, ${a} azules y ${v} verdes. Se extrae una al azar. ¿Cuál es la probabilidad de que sea ${col}?`,c:FS(k,T),w:[FS(k,T-k),FS(1,3),FS(T-k,T),FS(k,T+1),FS(k+1,T)],
    e:`P = casos favorables / casos posibles = ${k}/${T}${gcd(k,T)>1?" = "+FS(k,T):""}.`}});
add("ari.u15",2,"Dos dados",R=>{const s=R.i(3,11), t=R.i(0,1); let k=0; for(let i=1;i<=6;i++) for(let j=1;j<=6;j++) if(t?i+j>=s:i+j===s) k++;
  return {q:`Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea ${t?"mayor o igual a "+s:s}?`,c:FS(k,36),w:[FS(k,12),FS(1,11),FS(k+1,36),FS(36-k,36),FS(k,21)],
    e:`Hay 36 resultados igualmente probables. Casos favorables: ${k}. P = ${k}/36${gcd(k,36)>1?" = "+FS(k,36):""}.`}});
add("ari.u15",3,"Extracción sin reposición",R=>{const r=R.i(3,8), b=R.i(3,8), T=r+b;
  return {q:`Una caja tiene ${r} bolas rojas y ${b} blancas. Se extraen dos bolas, una tras otra, sin reposición. ¿Cuál es la probabilidad de que ambas sean rojas?`,c:FS(r*(r-1),T*(T-1)),w:[FS(r*r,T*T),FS(r,T),FS(r*(r-1),T*T),FS(2*r,T*(T-1)),FS(r-1,T-1)],
    e:`P = ${r}/${T} · ${r-1}/${T-1} = ${r*(r-1)}/${T*(T-1)} = ${FS(r*(r-1),T*(T-1))}. La segunda tiene una bola menos de cada tipo.`}});
add("ari.u15",4,"Al menos uno",R=>{const t=R.i(0,1);
  if(t){const n=R.i(3,6); return {q:`Se lanza una moneda ${n} veces. ¿Cuál es la probabilidad de obtener al menos una cara?`,c:FS(2**n-1,2**n),w:[FS(1,2**n),FS(n,2**n),FS(1,2),FS(2**n-2,2**n)],e:`P(al menos una) = 1 − P(ninguna) = 1 − (1/2)${SUP(n)} = ${FS(2**n-1,2**n)}.`}}
  const r=R.i(2,6), b=R.i(3,8), T=r+b, x=[1*comb(T,2)-comb(b,2),comb(T,2)];
  return {q:`De una caja con ${r} bolas rojas y ${b} negras se extraen dos al azar a la vez. ¿Cuál es la probabilidad de que al menos una sea roja?`,c:FS(x[0],x[1]),w:[FS(comb(b,2),comb(T,2)),FS(r*b,comb(T,2)),FS(r,T),FS(comb(r,2),comb(T,2)),FS(2*r,T)],
    e:`P = 1 − P(ninguna roja) = 1 − C(${b}; 2)/C(${T}; 2) = 1 − ${comb(b,2)}/${comb(T,2)} = ${FS(x[0],x[1])}.`}});
});
