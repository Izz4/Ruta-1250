// Habilidad Lógico-Matemática · plantillas (ver gen/base.js). 9 dic 2026: unidades con pocas preguntas reales.
GENT.push(function(H){const {add,N,FS,fr,gcd,lcm,comb,TRI,MENOS}=H;
const G=x=>N(x)+"°";
const NOM=["Ana","Beto","Carla","Dino","Eva","Fabio","Gina","Hugo","Iris","Juan","Kati","Luis"];

// ---------- hlm.u01 · Orden de información: filas con pistas, solución única comprobada por fuerza bruta
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const FR={fila:{izq:(a,b)=>`${a} está a la izquierda de ${b} (no necesariamente junto).`,junto:(a,b)=>`${a} y ${b} están juntos.`,nojunto:(a,b)=>`${a} no está junto a ${b}.`,inmed:(a,b)=>`${b} está inmediatamente a la derecha de ${a}.`,ext:a=>`${a} está en un extremo.`,noext:a=>`${a} no está en ningún extremo.`,fijo:a=>`${a} está en el asiento del centro.`},
  piso:{izq:(a,b)=>`${a} vive más abajo que ${b} (no necesariamente en el piso de al lado).`,junto:(a,b)=>`${a} y ${b} viven en pisos contiguos.`,nojunto:(a,b)=>`${a} y ${b} no viven en pisos contiguos.`,inmed:(a,b)=>`${b} vive en el piso inmediatamente superior al de ${a}.`,ext:a=>`${a} vive en el primer o en el último piso.`,noext:a=>`${a} no vive ni en el primer ni en el último piso.`,fijo:a=>`${a} vive en el piso 3.`}};
function pistas(R,ns,sol,tipos,F){const n=ns.length, P=[], gen=()=>{const t=R.pick(tipos), [a,b]=R.ch(ns,2), pa=sol[a], pb=sol[b];
    if(t==="izq") return pa<pb?[F.izq(a,b),p=>p[a]<p[b]]:[F.izq(b,a),p=>p[b]<p[a]];
    if(t==="junto"&&Math.abs(pa-pb)===1) return [F.junto(a,b),p=>Math.abs(p[a]-p[b])===1];
    if(t==="nojunto"&&Math.abs(pa-pb)>1) return [F.nojunto(a,b),p=>Math.abs(p[a]-p[b])>1];
    if(t==="inmed"&&pb===pa+1) return [F.inmed(a,b),p=>p[b]===p[a]+1];
    if(t==="ext"&&(pa===0||pa===n-1)) return [F.ext(a),p=>p[a]===0||p[a]===n-1];
    if(t==="noext"&&pa>0&&pa<n-1) return [F.noext(a),p=>p[a]>0&&p[a]<n-1];
    if(t==="fijo"&&n%2&&pa===(n-1)/2) return [F.fijo(a),p=>p[a]===(n-1)/2];
    return null};
  const todas=perms([...Array(n).keys()]).map(pp=>{const p={}; ns.forEach((x,i)=>p[x]=pp[i]); return p});
  let vivos=todas;
  for(let k=0;k<80&&vivos.length>1;k++){const c=gen(); if(!c||P.some(x=>x[0]===c[0])) continue; const nv=vivos.filter(c[1]); if(nv.length<vivos.length){P.push(c); vivos=nv}}
  return vivos.length===1?P:null}
const fila=(R,n,tipos,F)=>{const ns=R.ch(NOM,n), pp=R.sh([...Array(n).keys()]), sol={}; ns.forEach((x,i)=>sol[x]=pp[i]);
  const P=pistas(R,ns,sol,tipos,F); if(!P||P.length<2) return null; const orden=[]; ns.forEach(x=>orden[sol[x]]=x); return {ns,sol,P,orden}};
add("hlm.u01",1,"Orden lineal",R=>{const x=fila(R,4,["izq","junto","ext","inmed","nojunto"],FR.fila); if(!x||x.P.length>4) return null;
  const k=R.i(0,3), lug=["primer","segundo","tercer","cuarto"][k];
  return {q:`Cuatro amigos, ${x.ns.join(", ")}, se sientan en una fila de 4 asientos. Se sabe que:\n${x.P.map(p=>"• "+p[0]).join("\n")}\n¿Quién ocupa el ${lug} asiento contando desde la izquierda?`,c:x.orden[k],w:x.orden.filter((_,i)=>i!==k).concat(["No se puede determinar"]),
    e:`Ubica primero el dato más fijo y descarta con cada pista. La única fila que cumple todo es (de izquierda a derecha): ${x.orden.join(", ")}.`}});
add("hlm.u01",2,"Orden lineal con 5",R=>{const x=fila(R,5,["izq","junto","ext","inmed","nojunto","noext","fijo"],FR.fila); if(!x||x.P.length>6) return null;
  const k=R.i(0,4);
  return {q:`Cinco personas, ${x.ns.join(", ")}, están sentadas en una fila de 5 butacas. Se sabe que:\n${x.P.map(p=>"• "+p[0].replace("en el asiento del centro","en la butaca del centro")).join("\n")}\n¿Quién está en la butaca ${k+1}, contando desde la izquierda?`,c:x.orden[k],w:x.orden.filter((_,i)=>i!==k),
    e:`Ordenando con las pistas (empieza por las de posición fija o extremos): ${x.orden.join(", ")}. En la butaca ${k+1} está ${x.orden[k]}.`}});
add("hlm.u01",3,"Ordenamiento por alturas",R=>{const n=R.pick([4,5]), ns=R.ch(NOM,n), pp=R.sh([...Array(n).keys()]), sol={}; ns.forEach((x,i)=>sol[x]=pp[i]);
  const P=[], todas=perms([...Array(n).keys()]).map(q=>{const p={}; ns.forEach((x,i)=>p[x]=q[i]); return p}); let vivos=todas;
  for(let k=0;k<80&&vivos.length>1;k++){const [a,b]=R.ch(ns,2); const t=R.i(0,2); let c=null;
    if(t<2) c=sol[a]>sol[b]?[`${a} tiene más estatura que ${b}.`,p=>p[a]>p[b]]:[`${a} tiene menos estatura que ${b}.`,p=>p[a]<p[b]];
    else if(sol[a]===n-1) c=[`Nadie tiene más estatura que ${a}.`,p=>p[a]===n-1]; else if(sol[a]===0) c=[`Nadie tiene menos estatura que ${a}.`,p=>p[a]===0];
    if(!c||P.some(x=>x[0]===c[0])) continue; const nv=vivos.filter(c[1]); if(nv.length<vivos.length){P.push(c); vivos=nv}}
  if(vivos.length!==1) return null; const orden=[]; ns.forEach(x=>{orden[sol[x]]=x}); const pide=R.coin();
  const k=pide?n-2:1, txt=pide?"la segunda persona de mayor estatura":"la segunda persona de menor estatura";
  return {q:`Se sabe que:\n${P.map(p=>"• "+p[0]).join("\n")}\n¿Quién es ${txt}?`,c:orden[k],w:orden.filter((_,i)=>i!==k).concat(["No se puede determinar"]),e:`Encadena las comparaciones en una sola línea, de menor a mayor estatura: ${orden.join(" < ")}. ${txt[0].toUpperCase()+txt.slice(1)}: ${orden[k]}.`}});
add("hlm.u01",4,"Edificio de pisos",R=>{const x=fila(R,5,["izq","inmed","ext","noext","nojunto","junto","fijo"],FR.piso); if(!x||x.P.length>6) return null;
  const k=R.i(0,4);
  return {q:`En un edificio de 5 pisos vive una persona por piso: ${x.ns.join(", ")}. Se sabe que:\n${x.P.map(p=>"• "+p[0]).join("\n")}\n¿Quién vive en el piso ${k+1}?`,c:x.orden[k],w:x.orden.filter((_,i)=>i!==k),
    e:`Dibuja el edificio (piso 1 abajo) y llena primero los datos fijos. Del piso 1 al 5: ${x.orden.join(", ")}.`}});

// ---------- hlm.u02 · Verdades y mentiras: un culpable, declaraciones, solución única
const DECL=[(a,x)=>[`${a}: «Fue ${x}».`,c=>c===x],(a,x)=>[`${a}: «No fui yo».`,c=>c!==a],(a,x)=>[`${a}: «No fue ${x}».`,c=>c!==x],(a,x,y)=>[`${a}: «Fue ${x} o ${y}».`,c=>c===x||c===y]];
add("hlm.u02",2,"Verdades y mentiras: un culpable",R=>{for(let t=0;t<80;t++){const ns=R.ch(NOM,4), modo=R.coin(); // modo: solo uno dice la verdad / solo uno miente
    const ds=ns.map(a=>{const [x,y]=R.ch(ns.filter(z=>z!==a),2); return R.pick(DECL)(a,x,y)});
    const sol=ns.filter(c=>{const v=ds.filter(d=>d[1](c)).length; return modo?v===1:v===3});
    if(sol.length!==1) continue; const c=sol[0];
    return {q:`Uno de cuatro amigos rompió un vidrio. Al preguntarles, dijeron:\n${ds.map(d=>"• "+d[0]).join("\n")}\nSi ${modo?"solo uno dice la verdad":"solo uno miente"}, ¿quién rompió el vidrio?`,c,w:ns.filter(x=>x!==c).concat(["No se puede saber"]),
      e:`Supón que fue cada uno y cuenta cuántas frases resultan verdaderas. Solo con ${c} hay exactamente ${modo?"una verdadera":"una falsa"}${ns.filter(x=>x!==c).length?"; con los demás no se cumple":""}.`}}
  return null});
add("hlm.u02",3,"Veraces y mentirosos",R=>{for(let t=0;t<80;t++){const ns=R.ch(NOM,3), tipo={}; // cada uno es veraz (siempre dice la verdad) o mentiroso
    const ds=ns.map(a=>{const x=R.pick(ns.filter(z=>z!==a)), k=R.i(0,2);
      return k===0?[`${a}: «${x} es mentiroso».`,v=>!v[x],a]:k===1?[`${a}: «${x} es veraz».`,v=>v[x],a]:[`${a}: «Entre nosotros hay exactamente un mentiroso».`,v=>ns.filter(z=>!v[z]).length===1,a]});
    const sols=[]; for(let m=0;m<8;m++){const v={}; ns.forEach((z,i)=>v[z]=!!(m>>i&1)); if(ds.every(([,f,a])=>f(v)===v[a])) sols.push(v)}
    const cnt=new Set(sols.map(v=>ns.filter(z=>!v[z]).length)); if(!sols.length||cnt.size!==1) continue; const k=[...cnt][0];
    return {q:`En un pueblo cada persona es veraz (siempre dice la verdad) o mentirosa (siempre miente). Tres de ellas dicen:\n${ds.map(d=>"• "+d[0]).join("\n")}\n¿Cuántos mentirosos hay entre los tres?`,n:k,w:[0,1,2,3].filter(x=>x!==k).concat(["No se puede saber"]),
      e:`Supón que el primero es veraz y sigue la cadena; luego supón que miente. ${sols.length===1?"Solo un caso no se contradice":"Los casos posibles dan la misma cantidad"}: hay ${k} ${k===1?"mentiroso":"mentirosos"}.`}}
  return null});
add("hlm.u02",2,"Parentesco",R=>{const L=[["la hija de mi hija","mi nieta",["mi sobrina","mi hija","mi bisnieta","mi prima"]],["el padre de mi padre","mi abuelo",["mi tío","mi bisabuelo","mi padre","mi suegro"]],["el hermano de mi padre","mi tío",["mi primo","mi abuelo","mi sobrino","mi hermano"]],["el hijo del hermano de mi madre","mi primo",["mi sobrino","mi tío","mi hermano","mi nieto"]],["la hija de mi hermano","mi sobrina",["mi prima","mi hija","mi nieta","mi tía"]],["la madre de mi madre","mi abuela",["mi tía","mi bisabuela","mi suegra","mi madre"]],["el hijo del hijo de mi abuelo, que no es mi hermano ni yo","mi primo",["mi tío","mi sobrino","mi padre","mi nieto"]],["el padre de la hija de mi hermano","mi hermano",["mi primo","mi tío","mi padre","mi sobrino"]],["la madre de mi sobrino, si ella es hija de mis padres","mi hermana",["mi cuñada","mi prima","mi tía","mi madre"]]];
  const [f,c,w]=R.pick(L);
  return {q:`¿Qué es para mí ${f}?`,c,w,e:`Lee de atrás hacia adelante y sube o baja una generación por cada palabra: ${f} → ${c}.`}},9);

// ---------- hlm.u04 · Planteo de ecuaciones
add("hlm.u04",1,"Traducir y resolver",R=>{const x=R.i(3,40), t=R.i(0,3);
  const [txt,v,exp]=[[`El doble de un número, aumentado en ${R.i(2,9)}`,null],[`El triple de un número, disminuido en ${R.i(2,9)}`,null],[`La mitad de un número, más ${R.i(2,9)}`,null],[`El doble de la suma de un número y ${R.i(2,6)}`,null]][t];
  const k=+txt.match(/\d+/)[0]; let val, ec, mal;
  if(t===0){val=2*x+k; ec=`2x + ${k} = ${val}`; mal=[(val+k)/2,(val-k)/2+1,val-k,2*(val-k)]}
  if(t===1){val=3*x-k; ec=`3x − ${k} = ${val}`; mal=[(val-k)/3,x+1,val+k,(val+k)]}
  if(t===2){if(x%2) return null; val=x/2+k; ec=`x/2 + ${k} = ${val}`; mal=[(val-k)/2,2*val+k,2*val,val-k]}
  if(t===3){val=2*(x+k); ec=`2(x + ${k}) = ${val}`; mal=[val/2,(val-k)/2,val/2+k,val-2*k+1]}
  return {q:`${txt} es igual a ${val}. ¿Cuál es el número?`,n:x,w:mal.filter(y=>Number.isInteger(y)&&y!==x),e:`Traduce: ${ec}. Despeja: x = ${x}. Comprueba en el enunciado.`}});
add("hlm.u04",2,"Planteo con edades",R=>{for(let t=0;t<40;t++){const k=R.i(2,4), n=R.i(3,12), B=R.i(4,20), A=k*(B-n)+n; if(B-n<1) continue; const S=A+B, pide=R.coin();
    return {q:`Hace ${n} años, la edad de Pedro era ${["","","el doble","el triple","el cuádruple"][k]} de la de Juan. Si hoy sus edades suman ${S} años, ¿qué edad tiene hoy ${pide?"Pedro":"Juan"}?`,n:pide?A:B,s:" años",w:pide?[B,A-n,A+n,S-B+n]:[A,B-n,B+n,S/2|0],
      e:`Hoy: Juan x, Pedro ${S} − x. Hace ${n} años: ${S} − x − ${n} = ${k}(x − ${n}) → ${S-n} + ${k*n} = ${k+1}x → x = ${B}. Juan ${B}, Pedro ${A}.`}} return null});
add("hlm.u04",2,"Planteo con dos artículos",R=>{const p=R.i(2,6), q=R.i(p+1,12), a=R.i(3,15), b=R.i(3,15), Nn=a+b, T=a*p+b*q, pide=R.coin();
  return {q:`Compré ${Nn} artículos entre cuadernos de S/ ${q} y lapiceros de S/ ${p}, y gasté S/ ${T}. ¿Cuántos ${pide?"cuadernos":"lapiceros"} compré?`,n:pide?b:a,w:pide?[a,Nn-a+1,Math.round(T/q),b+1]:[b,Nn-b+1,Math.round(T/p),a+1],
    e:`Si todos fueran lapiceros: ${Nn}·${p} = ${Nn*p}. Faltan ${T} − ${Nn*p} = ${T-Nn*p}, y cada cuaderno agrega ${q} − ${p} = ${q-p}: cuadernos = ${(T-Nn*p)/(q-p)}. Lapiceros: ${a}. (Es lo mismo que resolver el sistema x + y = ${Nn}, ${p}x + ${q}y = ${T}.)`}});
add("hlm.u04",3,"Ganar o perder según el precio",R=>{const n=R.i(5,40), a=R.i(8,30), c=R.i(a+2,a+20), b=R.i(c+1,c+15); const G=n*(b-c), Pp=n*(c-a);
  return {q:`Si vendo cada polo a S/ ${b}, gano S/ ${G} en total; pero si los vendo a S/ ${a} cada uno, pierdo S/ ${Pp}. ¿Cuántos polos tengo?`,n,w:[Math.round((G-Pp)/(b-a))||n+2,Math.round(G/(b-a)),n+1,Math.round((G+Pp)/b)].filter(v=>v>0),
    e:`Entre las dos formas de vender hay una diferencia de S/ ${G} + ${Pp} = ${G+Pp} (de ganar a perder), y por polo la diferencia es ${b} − ${a} = ${b-a}. Polos: ${G+Pp} ÷ ${b-a} = ${n}.`}});
add("hlm.u04",3,"Obsequios por cada compra",R=>{const k=R.pick([5,6,8,10,12]), r=R.pick([1,2,3]), T=R.i(5,25)*(k+r)+R.i(0,k); const g=Math.floor(T/(k+r)), resto=T-g*(k+r), regalo=g*r+Math.max(0,resto-k);
  return {q:`Una tienda regala ${r} ${r>1?"polos":"polo"} por cada ${k} que compra un cliente. ¿Cuál es la mayor cantidad de polos que puede recibir de regalo alguien que se lleva en total ${T} polos (comprados más regalados)?`,n:regalo,w:[Math.floor(T*r/k),Math.floor(T*r/(k+r))+1,g*r+r,regalo-r].filter(v=>v>=0),
    e:`Cada «paquete» de ${k} comprados + ${r} de regalo tiene ${k+r} polos. ${T} = ${g}·${k+r} + ${resto}: son ${g} paquetes (${g*r} de regalo) y sobran ${resto}${resto?" que se compran sin llegar a otro regalo":""}. Máximo: ${regalo}.`}});
add("hlm.u04",4,"Ecuación con enteros (diofántica)",R=>{for(let t=0;t<80;t++){const a=R.i(5,14), b=R.i(5,14); if(a<=b||gcd(a,b)!==1) continue; const lim=R.i(6,12), x=R.i(1,lim-1), y=R.i(10,40), C=a*x+b*y;
    const sols=[]; for(let xx=0;xx<lim;xx++){const r=C-a*xx; if(r>0&&r%b===0) sols.push([xx,r/b])} if(sols.length!==1) continue;
    const k=R.i(2,9), A=a*k, B=b*k, TT=C*k;
    return {q:`Rosa compró carteras de S/ ${A} y de S/ ${B}, y gastó en total S/ ${N(TT)}. Recuerda que de las de S/ ${A} compró menos de ${lim}. ¿Cuántas carteras compró en total?`,n:x+y,w:[x+y+1,x+y-1,y,Math.round(TT/((A+B)/2)),x+y+2],
      e:`${A}x + ${B}y = ${N(TT)}. Divide entre ${k}: ${a}x + ${b}y = ${C}. Busca x < ${lim} con ${C} − ${a}x múltiplo de ${b}: solo x = ${x} (y = ${y}). Total: ${x+y}.`}} return null});

// ---------- hlm.u04 (operadores) y hlm.u05 · arreglos numéricos
const OPS=[["2a + 3b",(a,b)=>2*a+3*b],["a² − b",(a,b)=>a*a-b],["3a − 2b",(a,b)=>3*a-2*b],["ab + a",(a,b)=>a*b+a],["a² + b²",(a,b)=>a*a+b*b],["(a + b)/2",(a,b)=>(a+b)/2],["a·b − b",(a,b)=>a*b-b]];
const SYM=["⊕","⊗","△","□","∗","◇"];
add("hlm.u04",1,"Operador matemático",R=>{const [d,f]=R.pick(OPS), s=R.pick(SYM), a=R.i(1,9), b=R.i(1,9), v=f(a,b); if(!Number.isInteger(v)) return null;
  return {q:`Se define a ${s} b = ${d}. Halla ${a} ${s} ${b}.`,n:v,w:[f(b,a),v+1,a+b,a*b].filter(x=>Number.isInteger(x)),e:`Reemplaza a = ${a} y b = ${b} en ${d}: ${N(v)}. Ojo: el orden importa (${b} ${s} ${a} = ${N(f(b,a))}).`}});
add("hlm.u04",2,"Operador compuesto",R=>{const [d,f]=R.pick(OPS.filter(o=>!o[0].includes("/"))), s=R.pick(SYM), a=R.i(1,5), b=R.i(1,5), c=R.i(1,5), i=f(a,b), v=f(i,c);
  return {q:`Se define a ${s} b = ${d}. Halla (${a} ${s} ${b}) ${s} ${c}.`,n:v,w:[f(a,f(b,c)),i,f(c,i),v+c].filter(x=>x!==v),e:`Primero el paréntesis: ${a} ${s} ${b} = ${N(i)}. Luego ${N(i)} ${s} ${c} = ${N(v)}.`}});
add("hlm.u04",3,"Operador con incógnita",R=>{const p=R.i(2,5), q=R.i(1,6), s=R.pick(SYM), x=R.i(1,15), b=R.i(1,9), v=p*x+q*b;
  return {q:`Se define a ${s} b = ${p}a + ${q}b. Si x ${s} ${b} = ${v}, halla x.`,n:x,w:[(v-b)/p|0,x+1,(v-q*b)/q|0||x+2,v-q*b].filter(y=>y!==x&&y>0),e:`${p}x + ${q}·${b} = ${v} → ${p}x = ${v-q*b} → x = ${x}.`}});
add("hlm.u05",3,"Cuadrado mágico",R=>{const a=R.i(1,20), t=R.coin(), c=a+4, K=3*c;
  return t?{q:`Con los números del ${a} al ${a+8} (cada uno una vez) se arma un cuadrado mágico de 3 × 3: todas las filas, columnas y diagonales suman lo mismo. ¿Cuánto suma cada fila?`,n:K,w:[K+3,9*c/2|0,a+8+a+4,K-3],e:`Suma de los 9 números: ${9*c}. Hay 3 filas que se reparten todo: ${9*c} ÷ 3 = ${K}. (En el centro va siempre el del medio: ${c}.)`}
    :{q:`Con los números del ${a} al ${a+8} (cada uno una vez) se arma un cuadrado mágico de 3 × 3. ¿Qué número va en la casilla central?`,n:c,w:[a+3,a+5,a,a+8],e:`La constante es (suma total)/3 = ${K}, y en un cuadrado mágico de 3 × 3 el centro vale la constante ÷ 3 = ${c}: el número del medio de la lista.`}});
const REG=[["a × b − c",(a,b,c)=>a*b-c],["a + b × c",(a,b,c)=>a+b*c],["(a + b) × c",(a,b,c)=>(a+b)*c],["a × b + c",(a,b,c)=>a*b+c],["a + b + c",(a,b,c)=>a+b+c],["a × c − b",(a,b,c)=>a*c-b]];
add("hlm.u05",4,"Distribución numérica",R=>{const op=R.pick(REG), filas=[0,1,2].map(()=>[R.i(2,9),R.i(2,9),R.i(2,9)]), res=filas.map(r=>op[1](...r));
  // la regla debe ser la única de la lista que cumple las dos filas de ejemplo
  if(REG.filter(o=>o!==op&&o[1](...filas[0])===res[0]&&o[1](...filas[1])===res[1]).length) return null;
  const otras=REG.filter(o=>o!==op).map(o=>o[1](...filas[2]));
  return {q:`En cada fila, el número de la derecha se obtiene con la misma regla a partir de los tres de la izquierda:\n${filas[0].join("   ")}   →   ${res[0]}\n${filas[1].join("   ")}   →   ${res[1]}\n${filas[2].join("   ")}   →   ?`,n:res[2],w:otras.filter(v=>v!==res[2]).concat([res[2]+1,res[2]-1]),
    e:`Prueba reglas sencillas con la primera fila y verifica con la segunda: la que sirve es ${op[0]} (${filas[0].join(", ")} → ${res[0]}; ${filas[1].join(", ")} → ${res[1]}). En la tercera: ${res[2]}.`}});

// ---------- hlm.u06 · Inducción y sucesiones
const TXS=x=>x.map(N).join("; ");
add("hlm.u06",1,"Sucesión: término siguiente",R=>{const t=R.i(0,2); let xs, sig, exp;
  if(t===0){const a=R.i(1,20), r=R.i(2,9)*R.pick([1,1,-1]); xs=[0,1,2,3,4].map(i=>a+i*r); sig=a+5*r; exp=`Suma ${N(r)} cada vez`}
  else if(t===1){const a=R.i(1,4), q=R.pick([2,3]); xs=[0,1,2,3,4].map(i=>a*q**i); sig=a*q**5; exp=`Multiplica por ${q} cada vez`}
  else {const a=R.i(1,10), d=R.i(1,4), e=R.i(1,3); xs=[a]; for(let i=0;i<4;i++) xs.push(xs[i]+d+e*i); sig=xs[4]+d+4*e; exp=`Las diferencias son ${[0,1,2,3].map(i=>d+e*i).join(", ")} (aumentan de ${e} en ${e}); la siguiente es ${d+4*e}`}
  return {q:`¿Qué número sigue? ${TXS(xs)}; …`,n:sig,w:[sig+1,sig-1,xs[4]+(xs[4]-xs[3]),sig+(xs[1]-xs[0])].filter(v=>v!==sig),e:`${exp}: ${N(sig)}.`}});
add("hlm.u06",2,"Figuras que crecen",R=>{const a=R.i(3,8), d=R.i(2,6), n=R.i(12,40), t=a+(n-1)*d, [obj,fig]=R.pick([["palitos","figura"],["fichas","grupo"],["cuadraditos","figura"]]);
  return {q:`En la ${fig} 1 hay ${a} ${obj}, en la ${fig} 2 hay ${a+d} y en la ${fig} 3 hay ${a+2*d}. Si sigue igual, ¿cuántos ${obj} habrá en la ${fig} ${n}?`,n:t,w:[a*n,t+d,n*d,t-d],e:`Aumenta ${d} cada vez: tₙ = ${a} + (n − 1)·${d}. Para n = ${n}: ${a} + ${n-1}·${d} = ${t}.`}});
add("hlm.u06",3,"Sucesión cuadrática",R=>{const a=R.i(1,3), b=R.i(-3,5), c=R.i(-5,8), f=n=>a*n*n+b*n+c, n=R.i(10,25), xs=[1,2,3,4].map(f);
  return {q:`Halla el término ${n} de la sucesión ${TXS(xs)}; …`,n:f(n),w:[f(n-1),f(n)+2*a,xs[0]+(n-1)*(xs[1]-xs[0]),a*n*n].filter(v=>v!==f(n)),
    e:`Primeras diferencias: ${[0,1,2].map(i=>N(xs[i+1]-xs[i])).join(", ")}; segundas: ${2*a} (constantes): es cuadrática, tₙ = an² + bn + c con 2a = ${2*a}. Resulta tₙ = ${a===1?"":a}n²${b?` ${b<0?"−":"+"} ${Math.abs(b)===1?"":Math.abs(b)}n`:""}${c?` ${c<0?"−":"+"} ${Math.abs(c)}`:""}; t${String(n).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d])} = ${N(f(n))}.`}});
add("hlm.u06",3,"Inducción con sumas",R=>{const t=R.i(0,2), n=R.i(8,30);
  if(t===0) return {q:`Observa: 1 = 1; 1 + 3 = 4; 1 + 3 + 5 = 9; … ¿Cuánto vale 1 + 3 + 5 + … + ${2*n-1}?`,n:n*n,w:[n*(n+1),(2*n-1)**2,n*n+n,(n-1)**2],e:`La suma de los k primeros impares es k². El último, ${2*n-1} = 2k − 1, da k = ${n}: suma ${n}² = ${n*n}.`};
  if(t===1) return {q:`Observa: 2 = 2 = 1·2; 2 + 4 = 6 = 2·3; 2 + 4 + 6 = 12 = 3·4; … ¿Cuánto vale 2 + 4 + 6 + … + ${2*n}?`,n:n*(n+1),w:[n*n,2*n*(n+1),(n+1)*(n+2),n*(n-1)],e:`Con k términos la suma es k(k + 1). Aquí k = ${n}: ${n}·${n+1} = ${n*(n+1)}.`};
  const m=R.i(4,9); return {q:`Observa: 11² = 121; 111² = 12 321; 1111² = 1 234 321. ¿Cuál es la suma de cifras de ${"1".repeat(m)}²?`,n:m*m,w:[m*(m+1)/2,2*m*m,m*m-1,m*(m-1)],e:`${"1".repeat(m)}² = 12…${m}…21: sube de 1 a ${m} y baja. Suma de cifras: m² = ${m*m} (con 11 da 4, con 111 da 9).`}});
add("hlm.u06",4,"Cuántos términos",R=>{const a=R.i(2,20), r=R.i(3,9), lo=R.i(100,150), hi=R.i(400,999); let n=0; for(let k=0;;k++){const v=a+k*r; if(v>hi) break; if(v>=lo) n++}
  return {q:`En la sucesión ${a}; ${a+r}; ${a+2*r}; ${a+3*r}; …, ¿cuántos términos están entre ${lo} y ${hi} (incluidos si los hay)?`,n,w:[n+1,n-1,Math.round((hi-lo)/r),n+2],
    e:`Los términos son ${a} + ${r}k. El primero ≥ ${lo}: k = ${Math.ceil((lo-a)/r)}; el último ≤ ${hi}: k = ${Math.floor((hi-a)/r)}. Cantidad: ${Math.floor((hi-a)/r)} − ${Math.ceil((lo-a)/r)} + 1 = ${n}.`}});

// ---------- hlm.u07 · Cronometría y calendarios
add("hlm.u07",2,"Ángulo entre las agujas",R=>{const H=R.i(1,11), M=R.pick([0,10,12,15,20,24,30,36,40,45,48,50]); let th=Math.abs(30*H-5.5*M); if(th>180) th=360-th;
  return {q:`¿Qué ángulo forman las agujas de un reloj a las ${H}:${String(M).padStart(2,"0")}?`,n:th,f:G,w:[Math.abs(30*H-6*M)%360>180?360-Math.abs(30*H-6*M)%360:Math.abs(30*H-6*M)%360,360-th,Math.abs(30*H-5*M),th+M/2].filter(v=>v!==th),
    e:`θ = |30H − 11M/2| = |30·${H} − 11·${M}/2| = |${30*H} − ${N(5.5*M)}| = ${N(Math.abs(30*H-5.5*M))}°${Math.abs(30*H-5.5*M)>180?` → como pasa de 180°, el menor es ${N(th)}°`:""}.`}});
add("hlm.u07",1,"Campanadas",R=>{const n=R.i(3,8), s=R.i(1,4), t=(n-1)*s*R.i(1,2), iv=t/(n-1), m=R.i(n+2,12), x=iv*(m-1);
  return {q:`Un reloj da ${n} campanadas en ${N(t)} segundos. ¿Cuántos segundos tardará en dar ${m} campanadas?`,n:x,w:[t*m/n,iv*m,x+iv,t*(m-1)/n].map(v=>Math.round(v*10)/10).filter(v=>v!==x),
    e:`${n} campanadas tienen ${n-1} intervalos: cada uno dura ${N(t)}/${n-1} = ${N(iv)} s. ${m} campanadas tienen ${m-1} intervalos: ${m-1}·${N(iv)} = ${N(x)} s.`}});
add("hlm.u07",3,"Reloj que se adelanta o atrasa",R=>{const a=R.pick([2,3,4,5]), h=R.pick([1,2,3]), hora0=R.i(7,10), dias=R.i(1,3), ad=dias*24/h*a; if(!Number.isInteger(ad)||ad>420) return null; const t=R.coin(), real=hora0*60;
  const HH=x=>{x=((x%1440)+1440)%1440; const hh=Math.floor(x/60), h12=hh%12||12; return `${h12}:${String(x%60).padStart(2,"0")} ${hh<12?"a. m.":"p. m."}`};
  const m2=t?real+ad:real-ad, dia=["","martes","miércoles","jueves"][dias];
  return {q:`Un reloj se ${t?"adelanta":"atrasa"} ${a} minutos cada ${h===1?"hora":h+" horas"}. Se pone a la hora exacta el lunes a las ${hora0}:00 a. m. ¿Qué hora marcará el ${dia} a las ${hora0}:00 a. m. (hora real)?`,c:HH(m2),w:[HH(t?real-ad:real+ad),HH(m2+60),HH(m2-60),HH(t?real+ad/2:real-ad/2)],
    e:`Del lunes al ${dia} a la misma hora pasan ${dias*24} h. ${t?"Adelanto":"Atraso"}: (${dias*24} ÷ ${h})·${a} = ${ad} min${ad>=60?` = ${Math.floor(ad/60)} h${ad%60?" "+ad%60+" min":""}`:""}. El reloj marca ${t?"más":"menos"} que la hora real: ${HH(m2)}`}});
const MES=[["enero",31],["febrero",28],["marzo",31],["abril",30],["mayo",31],["junio",30],["julio",31],["agosto",31],["setiembre",30],["octubre",31],["noviembre",30],["diciembre",31]], DIA=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"];
add("hlm.u07",3,"Calendarios",R=>{const m1=R.i(2,7), d1=R.i(1,MES[m1][1]), m2=R.i(m1+1,11), d2=R.i(1,MES[m2][1]), w=R.i(0,6);
  let dias=MES[m1][1]-d1; for(let m=m1+1;m<m2;m++) dias+=MES[m][1]; dias+=d2; const w2=(w+dias)%7;
  return {q:`Si el ${d1} de ${MES[m1][0]} de un año fue ${DIA[w]}, ¿qué día de la semana fue el ${d2} de ${MES[m2][0]} del mismo año?`,c:DIA[w2],w:[(w2+1)%7,(w2+6)%7,(w2+2)%7,(w2+5)%7,(w2+3)%7].map(i=>DIA[i]),
    e:`Del ${d1} de ${MES[m1][0]} al ${d2} de ${MES[m2][0]} pasan ${dias} días. ${dias} = 7·${Math.floor(dias/7)} + ${dias%7}: avanzas ${dias%7} ${dias%7===1?"día":"días"} desde el ${DIA[w]} → ${DIA[w2]}.`}});
add("hlm.u07",4,"¿Qué hora es?",R=>{const [p,q]=R.pick([[1,2],[1,3],[2,1],[3,1],[1,5],[5,1],[3,5],[5,3],[1,7],[7,1],[3,1],[1,3]]), trans=24*p/(p+q);
  const hm=x=>{const h=Math.floor(x+1e-9), m=Math.round((x-h)*60); return `${h}:${String(m).padStart(2,"0")} h`}, txt=hm(trans);
  const rel=p===1?`${q} veces lo que ya pasó`:q===1?`${FS(1,p)} de lo que ya pasó`:`${FS(q,p)} de lo que ya pasó`;
  return {q:`¿Qué hora es si lo que falta del día es ${rel}?`,c:txt,w:[hm(24*q/(p+q)),hm(trans+1),hm(Math.max(0,trans-1)),hm(24/(q+1)===trans?trans+2:24/(q+1)),hm(trans+2)].filter((x,i,a)=>x!==txt&&a.indexOf(x)===i),
    e:`Si ya pasaron t horas, faltan 24 − t: 24 − t = ${FS(q,p)}·t → 24 = ${FS(p+q,p)}·t → t = ${N(trans)} h = ${txt}.`}},6);
// ---------- hlm.u08 · Certezas
const COL=["rojas","azules","verdes","negras","blancas"], COL1=["roja","azul","verde","negra","blanca"];
add("hlm.u08",2,"Certeza: varias del mismo color",R=>{const k=R.i(2,4), nc=R.i(2,4), cs=[...Array(nc)].map(()=>R.i(2,10)); if(!cs.some(c=>c>=k)) return null;
  const peor=cs.reduce((s,c)=>s+Math.min(c,k-1),0), v=peor+1, cols=COL.slice(0,nc);
  return {q:`En una urna hay ${cs.map((c,i)=>c+" bolas "+cols[i]).join(", ").replace(/, ([^,]*)$/," y $1")}. ¿Cuántas bolas hay que sacar al azar, como mínimo, para tener la certeza de obtener ${k} del mismo color?`,n:v,w:[k*nc,v-1,(k-1)*nc,v+1,cs.reduce((a,b)=>a+b,0)-1].filter(x=>x!==v),
    e:`Peor caso: sacas ${k-1} de cada color (o todas, si hay menos): ${cs.map(c=>Math.min(c,k-1)).join(" + ")} = ${peor} sin lograrlo. La siguiente completa ${k} del mismo color: ${peor} + 1 = ${v}.`}});
add("hlm.u08",2,"Certeza: un color en particular",R=>{const nc=R.i(3,4), cs=[...Array(nc)].map(()=>R.i(2,12)), cols=COL.slice(0,nc), i=R.i(0,nc-1), v=cs.reduce((a,b)=>a+b,0)-cs[i]+1;
  return {q:`En una caja hay ${cs.map((c,j)=>c+" bolas "+cols[j]).join(", ").replace(/, ([^,]*)$/," y $1")}. ¿Cuántas hay que sacar, como mínimo, para estar seguro de tener al menos una ${COL1[i]}?`,n:v,w:[cs[i]+1,v-1,nc+1,Math.max(...cs)+1,v+1].filter(x=>x!==v),
    e:`Peor caso: salen primero todas las que no son ${cols[i]}: ${cs.reduce((a,b)=>a+b,0)-cs[i]}. La siguiente tiene que ser ${COL1[i]}: ${v}.`}});
add("hlm.u08",3,"Certeza: cumpleaños y meses",R=>{const k=R.i(2,5), t=R.coin(), v=t?12*(k-1)+1:7*(k-1)+1;
  return {q:`¿Cuántas personas debe haber, como mínimo, en una reunión para estar seguros de que al menos ${k} cumplen años ${t?"el mismo mes":"el mismo día de la semana"} (este año)?`,n:v,w:[t?12*k:7*k,v-1,t?12+k:7+k,t?12*(k-1):7*(k-1)+2].filter(x=>x!==v),
    e:`Peor caso: ${k-1} personas en cada uno de los ${t?12:7} ${t?"meses":"días"} = ${t?12*(k-1):7*(k-1)}, sin lograrlo. Una persona más completa ${k}: ${v}.`}});
add("hlm.u08",3,"Certeza: guantes y medias",R=>{const a=R.i(3,10), b=R.i(3,10), t=R.coin();
  if(t) return {q:`En un cajón hay ${a} pares de guantes negros y ${b} pares de guantes marrones, todos sueltos. ¿Cuántos guantes hay que sacar, como mínimo, para tener con certeza un par utilizable (una mano izquierda y una derecha del mismo color)?`,n:a+b+1,w:[3,a+b,2*Math.max(a,b)+1,a+b+2],
    e:`Peor caso: salen todos los de una misma mano (por ejemplo, todos los izquierdos): ${a} + ${b} = ${a+b}, sin ningún par. El siguiente es derecho y hace par con alguno de su color: ${a+b+1}.`};
  return {q:`En un cajón hay ${a} pares de medias negras y ${b} pares de medias blancas, sueltas (no hay izquierda ni derecha). ¿Cuántas medias hay que sacar, como mínimo, para tener con certeza un par del mismo color?`,n:3,w:[2,a+b+1,4,Math.max(a,b)+1],e:`Hay solo 2 colores. Peor caso: una negra y una blanca (2 medias). La tercera repite un color: 3.`}});
add("hlm.u08",4,"Certeza con naipes",R=>{const t=R.i(0,2);
  if(t===0){const k=R.i(2,5); return {q:`De una baraja de 52 cartas (4 palos de 13), ¿cuántas cartas hay que sacar, como mínimo, para tener con seguridad ${k} del mismo palo?`,n:4*(k-1)+1,w:[4*k,4*(k-1),13+k,k+4],e:`Peor caso: ${k-1} de cada palo = ${4*(k-1)}. La siguiente completa ${k} en algún palo: ${4*(k-1)+1}.`}}
  if(t===1) return {q:`De una baraja de 52 cartas (4 palos de 13), ¿cuántas cartas hay que sacar, como mínimo, para tener con seguridad un corazón?`,n:40,w:[14,39,13,27],e:`Peor caso: salen las 39 que no son corazones. La siguiente es corazón: 40.`};
  const k=R.i(2,4); return {q:`De una baraja de 52 cartas, ¿cuántas hay que sacar, como mínimo, para tener con seguridad ${k} cartas del mismo valor (por ejemplo, ${k} reyes)?`,n:13*(k-1)+1,w:[13*k,13*(k-1),4*k+1,13+k],e:`Hay 13 valores. Peor caso: ${k-1} de cada valor = ${13*(k-1)}. La siguiente completa ${k}: ${13*(k-1)+1}.`}});

// ---------- hlm.u09 · Trasvases, pesadas y traslados
function bfsJ(cap,ini,meta){const key=a=>a.join(","), vis=new Set([key(ini)]); let fr=[ini], d=0;
  while(fr.length&&d<30){if(fr.some(a=>a.includes(meta))) return d; const nx=[]; fr.forEach(a=>{for(let i=0;i<3;i++) for(let j=0;j<3;j++){if(i===j) continue; const m=Math.min(a[i],cap[j]-a[j]); if(!m) continue; const b=a.slice(); b[i]-=m; b[j]+=m; if(!vis.has(key(b))){vis.add(key(b)); nx.push(b)}}}); fr=nx; d++}
  return null}
add("hlm.u09",3,"Trasvases: mínimo de pasos",R=>{for(let t=0;t<60;t++){const A=2*R.i(4,8), B=R.i(Math.ceil(A/2)+1,A-1), Cc=A-B, meta=A/2; if(Cc<2||Cc===B||gcd(B,Cc)!==1) continue; const d=bfsJ([A,B,Cc],[A,0,0],meta); if(d===null||d<3||d>10) continue;
    return {q:`Se tiene una jarra de ${A} litros llena de agua y dos jarras vacías de ${B} y ${Cc} litros, sin marcas. Solo se puede vaciar una jarra en otra hasta que la primera quede vacía o la segunda llena. ¿Cuántos trasvases, como mínimo, se necesitan para tener ${meta} litros en una jarra?`,n:d,w:[d+1,d-1,d+2,meta].filter(v=>v>0&&v!==d),
      e:`Probando todas las posibilidades paso a paso (o con el juego de las jarras), la primera vez que aparece ${meta} L es en el trasvase ${d}. Truco: piensa qué jarra debe quedar con ${meta} L y trabaja hacia atrás.`}} return null});
add("hlm.u09",2,"Pesadas con balanza",R=>{const n=R.pick([3,4,5,8,9,10,12,20,26,27,28,30,80,81,82]); let k=0, c=1; while(c<n){c*=3; k++}
  return {q:`Entre ${n} monedas idénticas en apariencia hay una más pesada. Con una balanza de dos platillos (sin pesas), ¿cuántas pesadas, como mínimo, aseguran encontrarla?`,n:k,w:[Math.ceil(Math.log2(n)),k+1,k-1,Math.ceil(n/2)].filter(v=>v>0&&v!==k),
    e:`Cada pesada divide en 3 grupos (dos en los platillos y uno fuera) y deja solo un grupo: con k pesadas se distinguen hasta 3ᵏ monedas. 3${String(k-1).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d])} = ${3**(k-1)} < ${n} ≤ 3${String(k).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d])} = ${3**k}: ${k} pesadas.`}});
add("hlm.u09",3,"El caracol en el pozo",R=>{const a=R.i(3,8), b=R.i(1,a-1), h=R.i(a+5,40), d=Math.ceil((h-a)/(a-b))+1;
  return {q:`Un caracol está en el fondo de un pozo de ${h} m. De día sube ${a} m y de noche resbala ${b} m. ¿En cuántos días llega arriba?`,n:d,w:[Math.ceil(h/(a-b)),d-1,d+1,Math.floor(h/a)].filter(v=>v>0&&v!==d),
    e:`El último día sube ${a} m y ya no resbala. Antes debe llegar a ${h} − ${a} = ${h-a} m, avanzando ${a-b} m por día completo: ${Math.ceil((h-a)/(a-b))} días. Más el último: ${d}.`}});
add("hlm.u09",4,"Traslados en un bote",R=>{const n=R.i(3,9), t=R.coin();
  if(t) return {q:`${n} personas deben cruzar un río en un bote donde caben solo 2. Siempre alguien debe regresar el bote. ¿Cuántos viajes (de ida o de vuelta) se necesitan como mínimo?`,n:2*n-3,w:[2*n-1,n,2*n-2,n+1].filter(v=>v!==2*n-3),
    e:`Cada ida lleva 2 y cada vuelta trae 1: en cada ida y vuelta pasa 1 persona neta. Con ${n-2} idas y vueltas quedan 2 en la orilla, y la última ida las lleva: 2·${n-2} + 1 = ${2*n-3}.`};
  return {q:`Un granjero debe cruzar un lobo, una cabra y una col. En su bote solo cabe él con una de las tres cosas. No puede dejar solos al lobo con la cabra ni a la cabra con la col. ¿Cuántos cruces del río (ida o vuelta) necesita como mínimo?`,n:7,w:[5,6,8,9],e:`Lleva la cabra (1), vuelve (2), lleva el lobo (3), regresa con la cabra (4), lleva la col (5), vuelve (6) y lleva la cabra (7).`}},6);

// ---------- hlm.u10 · Máximos, mínimos y cortes
add("hlm.u10",1,"Cortes y estacas",R=>{const t=R.i(0,3), a=R.pick([2,3,4,5]), k=R.i(4,20), L=a*k;
  const C=[[`Una varilla de ${L} m se corta en trozos de ${a} m. ¿Cuántos cortes se hacen?`,k-1,[k,k+1,L-1],`${L} ÷ ${a} = ${k} trozos; en una varilla recta, los cortes son uno menos: ${k-1}.`],
    [`Un aro (cerrado) de ${L} cm se corta en trozos de ${a} cm. ¿Cuántos cortes se hacen?`,k,[k-1,k+1,2*k],`En una figura cerrada, cortes = trozos = ${L} ÷ ${a} = ${k}.`],
    [`En una calle recta de ${L} m se plantan árboles cada ${a} m, desde un extremo hasta el otro. ¿Cuántos árboles se plantan?`,k+1,[k,k-1,k+2],`${L} ÷ ${a} = ${k} espacios; en línea recta con ambos extremos, árboles = espacios + 1 = ${k+1}.`],
    [`Alrededor de un terreno de ${L} m de perímetro se colocan postes cada ${a} m. ¿Cuántos postes se colocan?`,k,[k+1,k-1,4*k],`En un contorno cerrado, postes = espacios = ${L} ÷ ${a} = ${k}.`]][t];
  return {q:C[0],n:C[1],w:C[2].filter(v=>v!==C[1]),e:C[3]}});
add("hlm.u10",2,"Pastillas y tiempo",R=>{const h=R.pick([4,6,8,12]), d=R.i(2,7), n=d*24/h+1;
  return {q:`Un médico indica tomar una pastilla cada ${h} horas durante ${d} días. Si la primera se toma al empezar, ¿cuántas pastillas se toman en total?`,n,w:[n-1,n+1,d*h,d*24/h*2].filter(v=>v!==n),e:`${d} días = ${d*24} h. Cada ${h} h: ${d*24} ÷ ${h} = ${n-1} intervalos, y se toma una pastilla al inicio de cada uno más la del final: ${n}.`}});
add("hlm.u10",3,"Máximo producto",R=>{const S=2*R.i(5,30), t=R.coin();
  return t?{q:`Dos números positivos suman ${S}. ¿Cuál es el mayor valor posible de su producto?`,n:(S/2)**2,w:[(S/2-1)*(S/2+1),S*S/2,S*2,(S/2)**2+1],e:`Con suma fija, el producto es máximo cuando los números son iguales: ${S/2} y ${S/2}. Producto: ${(S/2)**2}.`}
    :{q:`Con ${2*S} m de malla se quiere cercar un terreno rectangular. ¿Cuál es el área máxima que se puede cercar?`,n:(S/2)**2,s:" m²",w:[S*S/2,(S/2-1)*(S/2+1),S*S,2*S],e:`Perímetro ${2*S} → largo + ancho = ${S}. El área es máxima con un cuadrado de ${S/2} m: ${(S/2)**2} m².`}});
add("hlm.u10",4,"Cerco junto a un muro",R=>{const k=R.i(3,20), P=4*k, x=k, y=2*k;
  return {q:`Con ${P} m de malla se cerca un terreno rectangular pegado a un muro recto (el muro hace de uno de los lados y no necesita malla). ¿Cuál es el área máxima?`,n:x*y,s:" m²",w:[(P/4)**2,(P/3)**2|0,x*y/2,P*P/16].filter(v=>v!==x*y),
    e:`Lados perpendiculares al muro x y lado paralelo ${P} − 2x. Área x(${P} − 2x), máxima en x = ${P}/4 = ${x}: ${x}·${y} = ${x*y} m². (El lado paralelo al muro sale el doble del otro.)`}});
add("hlm.u10",3,"Mínimo recorrido de un caballo de ajedrez",R=>{for(let t=0;t<30;t++){const a=[R.i(0,7),R.i(0,7)], b=[R.i(0,7),R.i(0,7)]; if(a[0]===b[0]&&a[1]===b[1]) continue;
    const key=p=>p.join(","), vis=new Map([[key(a),0]]), q=[a]; while(q.length){const p=q.shift(), d=vis.get(key(p)); for(const [dx,dy] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const n=[p[0]+dx,p[1]+dy]; if(n[0]<0||n[1]<0||n[0]>7||n[1]>7||vis.has(key(n))) continue; vis.set(key(n),d+1); q.push(n)}}
    const d=vis.get(key(b)), col="abcdefgh"; if(d<2) continue;
    return {q:`En un tablero de ajedrez, un caballo (se mueve en «L»: dos casillas en una dirección y una en la otra) está en ${col[a[0]]}${a[1]+1}. ¿Cuántos movimientos, como mínimo, necesita para llegar a ${col[b[0]]}${b[1]+1}?`,n:d,w:[d+1,d-1,d+2,Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])].filter(v=>v>0&&v!==d),
      e:`Marca las casillas a las que llega en 1 movimiento, luego en 2, etc. (como ondas). ${col[b[0]]}${b[1]+1} aparece por primera vez en la onda ${d}.`}} return null});

// ---------- hlm.u12 · Conteo de figuras (descritas con palabras)
add("hlm.u12",1,"Conteo de segmentos",R=>{const n=R.i(4,12);
  return {q:`Sobre una recta se marcan ${n} puntos. ¿Cuántos segmentos distintos tienen como extremos dos de esos puntos?`,n:n*(n-1)/2,w:[n-1,n*(n-1),n*(n+1)/2,2*n].filter(v=>v!==n*(n-1)/2),e:`Cada segmento se elige con 2 de los ${n} puntos: C(${n}; 2) = ${n}·${n-1}/2 = ${n*(n-1)/2}. Atajo: 1 + 2 + … + ${n-1}.`}});
add("hlm.u12",2,"Conteo de triángulos en abanico",R=>{const n=R.i(3,9);
  return {q:`Desde el vértice superior de un triángulo se trazan ${n-2} segmentos hasta la base, de modo que la base queda dividida en ${n-1} partes. ¿Cuántos triángulos hay en total en la figura?`,n:n*(n-1)/2,w:[n-1,n,n*(n+1)/2,(n-1)*(n-2)/2].filter(v=>v!==n*(n-1)/2),
    e:`Cada triángulo se forma con el vértice y un segmento de la base. La base tiene ${n} puntos: C(${n}; 2) = ${n*(n-1)/2} segmentos → ${n*(n-1)/2} triángulos.`}});
add("hlm.u12",3,"Conteo de cuadriláteros en una cuadrícula",R=>{const m=R.i(2,6), n=R.i(2,6), t=R.coin();
  if(t){const v=comb(m+1,2)*comb(n+1,2); return {q:`¿Cuántos rectángulos (incluidos los cuadrados) hay en una cuadrícula de ${m} × ${n} cuadraditos?`,n:v,w:[m*n,v-m*n,(m+1)*(n+1),comb(m+n,2)].filter(x=>x!==v),e:`Un rectángulo se elige con 2 de las ${m+1} líneas verticales y 2 de las ${n+1} horizontales: C(${m+1}; 2)·C(${n+1}; 2) = ${comb(m+1,2)}·${comb(n+1,2)} = ${v}.`}}
  const k=Math.max(m,n); let v=0; for(let i=1;i<=k;i++) v+=i*i;
  return {q:`¿Cuántos cuadrados de todos los tamaños hay en un tablero de ${k} × ${k} cuadraditos?`,n:v,w:[k*k,k*k+1,v-1,comb(k+1,2)**2].filter(x=>x!==v),e:`De 1 × 1 hay ${k}², de 2 × 2 hay ${k-1}², …, de ${k} × ${k} hay 1. Suma: ${[...Array(k)].map((_,i)=>(k-i)+"²").join(" + ")} = ${v}.`}});
add("hlm.u12",4,"Cubo pintado y cortado",R=>{const n=R.i(3,8), t=R.i(0,3);
  const [txt,v,exp]=[["exactamente 3 caras pintadas",8,"Solo las 8 esquinas"],["exactamente 2 caras pintadas",12*(n-2),`Las aristas sin esquinas: 12·(${n} − 2)`],["exactamente 1 cara pintada",6*(n-2)**2,`El centro de cada cara: 6·(${n} − 2)²`],["ninguna cara pintada",(n-2)**3,`El cubo interior: (${n} − 2)³`]][t];
  return {q:`Un cubo de madera se pinta por fuera y luego se corta en ${n**3} cubitos iguales (${n} por arista). ¿Cuántos cubitos tienen ${txt}?`,n:v,w:[8,12*(n-2),6*(n-2)**2,(n-2)**3,n**3-(n-2)**3].filter(x=>x!==v),e:`${exp} = ${v}.`}});

// ---------- hlm.u14 · Engranajes, poleas y rumbos
add("hlm.u14",1,"Engranajes",R=>{const a=R.pick([12,15,16,18,20,24,30,36,40]), b=R.pick([8,9,10,12,15,16,18,20,24,30]); if(a===b) return null; const n=R.i(2,15)*b/gcd(a,b), v=n*a/b;
  return {q:`Un engranaje A de ${a} dientes engrana con otro B de ${b} dientes. Si A da ${n} vueltas, ¿cuántas vueltas da B?`,n:v,w:[n*b/a,n,v+1,n*(a+b)/b|0].filter(x=>Number.isInteger(x)&&x!==v),e:`Los dientes que pasan son los mismos en los dos: ${a}·${n} = ${b}·x → x = ${a*n}/${b} = ${v}. (Dientes × vueltas = constante.)`}});
add("hlm.u14",2,"Sentido de giro",R=>{const k=R.i(3,9), s=R.coin(), ej=R.coin();
  const sentido=(i)=>((i%2===1)===s)?"horario":"antihorario";
  return {q:`Hay ${k} engranajes en fila, cada uno engranado con el siguiente${ej?"":", salvo que el 2.º y el 3.º están unidos por una faja (no cruzada)"}. Si el primero gira en sentido ${s?"horario":"antihorario"}, ¿en qué sentido gira el último?`,
    c:ej?sentido(k):((k%2===0)===s?"horario":"antihorario"),w:[ej?sentido(k+1):((k%2===1)===s?"horario":"antihorario"),"No gira","Depende de los dientes","Gira a veces en un sentido y a veces en otro"],
    e:ej?`Dos engranajes en contacto giran en sentidos contrarios: el sentido se alterna. El 1.º es ${s?"horario":"antihorario"}, el ${k}.º (${k%2?"impar":"par"}) gira en sentido ${sentido(k)}.`:`Los engranajes en contacto alternan el sentido; una faja no cruzada conserva el sentido (como si no hubiera cambio). Hay ${k-2} cambios de sentido: el último gira en sentido ${(k%2===0)===s?"horario":"antihorario"}.`}});
add("hlm.u14",3,"Rumbos y distancia",R=>{const [a,b,c]=R.pick(TRI.slice(0,4)), k=R.i(1,3), sx=R.pick([1,-1]), sy=R.pick([1,-1]), n=a*k, e=b*k, d=c*k, n1=R.i(1,n-1), e1=R.i(1,e-1);
  const NS=v=>v>0?"al norte":"al sur", EO=v=>v>0?"al este":"al oeste";
  return {q:`Una persona camina ${n1} km ${NS(sy)}, luego ${e1} km ${EO(sx)}, después ${n-n1} km ${NS(sy)} y finalmente ${e-e1} km ${EO(sx)}. ¿A qué distancia (en línea recta) queda del punto de partida?`,n:d,s:" km",w:[n+e,d+1,Math.abs(n-e)||d+2,Math.round(Math.sqrt(n*n+e1*e1))].filter(x=>x!==d),
    e:`Total ${NS(sy)}: ${n1} + ${n-n1} = ${n} km; total ${EO(sx)}: ${e1} + ${e-e1} = ${e} km. Distancia: √(${n}² + ${e}²) = ${d} km.`}});
add("hlm.u14",2,"Poleas con faja",R=>{const r1=R.pick([10,12,15,20,24,30]), r2=R.pick([5,6,8,10,12,15]); if(r1===r2) return null; const n=R.i(2,12)*r2/gcd(r1,r2), v=n*r1/r2;
  return {q:`Dos poleas de ${r1} cm y ${r2} cm de radio están unidas por una faja. Si la de ${r1} cm da ${n} vueltas, ¿cuántas da la de ${r2} cm?`,n:v,w:[n*r2/r1,n,v+n,v*2].filter(x=>Number.isInteger(x)&&x!==v),
    e:`La faja recorre la misma longitud en las dos: 2π·${r1}·${n} = 2π·${r2}·x → x = ${r1}·${n}/${r2} = ${v}. (Radio × vueltas = constante.)`}});
});
