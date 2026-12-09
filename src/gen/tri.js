// Trigonometría · plantillas (ver gen/base.js)
GENT.push(function(H){const {add,N,FS,fr,gcd,RAD,PI,TRI,MENOS}=H;
const G=x=>N(x)+"°";
const P=x=>x<0?"("+N(x)+")":N(x);
const tri=(R,max=30)=>{const t=R.pick(TRI.filter(t=>t[2]<=max)); return t};
// valor exacto n√s/d (s = 1: racional). Ángulos de referencia notables.
const REF={sen:{0:[0,1,1],30:[1,2,1],37:[3,5,1],45:[1,2,2],53:[4,5,1],60:[1,2,3],90:[1,1,1]},
           cos:{0:[1,1,1],30:[1,2,3],37:[4,5,1],45:[1,2,2],53:[3,5,1],60:[1,2,1],90:[0,1,1]},
           tan:{0:[0,1,1],30:[1,3,3],37:[3,4,1],45:[1,1,1],53:[4,3,1],60:[1,1,3],90:null}};
// valores de funciones recíprocas
const inv=v=>{if(!v||!v[0]) return null; const [n,d,s]=v; return s===1?[d,n,1]:[d,n*s,s]}; // 1/(n√s/d) = d√s/(n·s)
function val(fn,deg){deg=((deg%360)+360)%360; const q=Math.floor(deg/90), r=deg%90, ref=q%2===0?r:90-r;
  const base={sen:"sen",cos:"cos",tan:"tan",csc:"sen",sec:"cos",cot:"tan"}[fn];
  let ang=deg<=90?deg:deg<=180?180-deg:deg<=270?deg-180:360-deg;
  let v=REF[base][ang]; if(v===undefined) return undefined; if(v===null) return null;
  if(fn!==base) v=inv(v); if(!v) return null;
  const sgn={sen:[1,1,-1,-1],cos:[1,-1,-1,1],tan:[1,-1,1,-1]}[base][deg<=90?0:deg<=180?1:deg<=270?2:3];
  const [n,d]=fr(v[0],v[1]); return [sgn*n,d,v[2]]}
function VS(v){if(v===null) return "no existe"; const [n,d,s]=v; if(!n) return "0"; const sg=n<0?MENOS:"", m=Math.abs(n);
  const num=s===1?String(m):(m===1?"":m)+"√"+s; return sg+num+(d===1?"":"/"+d)}
const fx=v=>v[2]===1?v:null; // solo racionales
const sb=t=>t.replace(/²/g,"²");

// ---------- tri.u01 · Sistemas de medida angular
add("tri.u01",1,"Grados a radianes",R=>{const x=R.pick([15,18,20,30,36,40,45,54,60,72,75,80,90,105,108,120,135,150,160,210,225,240,270,300,315,330]), [n,d]=fr(x,180);
  return {q:`Expresa ${x}° en radianes.`,c:PI(n,d)+" rad",w:[PI(d,n),PI(x,200),PI(n,d*2),PI(2*n,d),PI(x,90)].map(t=>t+" rad"),e:`Multiplica por π/180°: ${x}°·π/180° = ${PI(n,d)} rad.`}});
add("tri.u01",1,"Radianes a grados",R=>{const d=R.pick([2,3,4,5,6,8,9,10,12,15,18,20,36]), n=R.i(1,2*d-1); if(gcd(n,d)!==1) return null; const g=180*n/d; if(!Number.isInteger(g*2)) return null;
  return {q:`Expresa ${PI(n,d)} rad en grados sexagesimales.`,n:g,f:G,w:[200*n/d,90*n/d,360*n/d,180*d/n,g+10].map(v=>Math.round(v*10)/10),e:`Multiplica por 180°/π: ${PI(n,d)}·180°/π = ${N(g)}°.`}});
add("tri.u01",2,"Sexagesimal y centesimal",R=>{const k=R.i(1,20), S=9*k, C=10*k, t=R.coin();
  return t?{q:`Expresa ${S}° en grados centesimales.`,c:C+"ᵍ",w:[S+"ᵍ",Math.round(S*9/10)+"ᵍ",(C+10)+"ᵍ",(2*S)+"ᵍ",(C-1)+"ᵍ"],e:`S/9 = C/10 → C = ${S}·10/9 = ${C}ᵍ.`}
    :{q:`Expresa ${C}ᵍ en grados sexagesimales.`,n:S,f:G,w:[C,Math.round(C*10/9*10)/10,S+9,2*C,S-1],e:`S/9 = C/10 → S = ${C}·9/10 = ${S}°.`}});
add("tri.u01",3,"Fórmula de conversión",R=>{const k=R.i(1,20), t=R.i(0,2);
  const [txt,vk,exp]=[[`S + C = ${19*k}`,19,`9k + 10k = 19k = ${19*k}`],[`C − S = ${k}`,1,`10k − 9k = k = ${k}`],[`2S − C = ${8*k}`,8,`18k − 10k = 8k = ${8*k}`]][t];
  const [n,d]=fr(k,20);
  return {q:`Si S y C son los números de grados sexagesimales y centesimales de un ángulo, y ${txt}, halla el ángulo en radianes.`,c:PI(n,d)+" rad",w:[PI(9*k,180*2),PI(k,10),PI(k,9),PI(9*k,10),PI(k,200)].filter(x=>x!==PI(n,d)).map(x=>x+" rad"),
    e:`S = 9k, C = 10k, R = πk/20. ${exp} → k = ${k}. R = ${k}·π/20 = ${PI(n,d)} rad (S = ${9*k}°).`}});
add("tri.u01",4,"Conversión con las tres medidas",R=>{const k=R.i(1,18), [n,d]=fr(k,20);
  return {q:`Si S, C y R son los números de grados sexagesimales, grados centesimales y radianes de un ángulo, y S + C + 20R/π = ${20*k}, halla R.`,c:PI(n,d),w:[PI(k,10),PI(k,19),PI(20*k,19),PI(k,9),PI(k,1)].filter(x=>x!==PI(n,d)),
    e:`S = 9k, C = 10k, R = πk/20 → 20R/π = k. Suma: 9k + 10k + k = 20k = ${20*k} → k = ${k}. R = ${PI(n,d)}.`}});

// ---------- tri.u02 · Longitud de arco y sector circular
add("tri.u02",1,"Longitud de arco",R=>{const r=R.i(2,24), g=R.pick([30,45,60,90,120,135,150,180,40,72]), [n,d]=fr(g*r,180);
  return {q:`En una circunferencia de radio ${r} cm, halla la longitud del arco que subtiende un ángulo central de ${g}°.`,c:PI(n,d)+" cm",w:[PI(g*r,360),PI(g*r*r,360),N(g*r)+"",PI(n*2,d),PI(n,d*2)].filter(x=>x!==PI(n,d)).map(x=>x.endsWith("cm")?x:x+" cm"),
    e:`θ = ${g}° = ${PI(...fr(g,180))} rad. L = θ·r = ${PI(...fr(g,180))}·${r} = ${PI(n,d)} cm.`}});
add("tri.u02",2,"Área del sector",R=>{const r=R.i(2,12), [a,b]=R.pick([[1,6],[1,4],[1,3],[1,2],[2,3],[3,4],[5,6]]), [n,d]=fr(a*r*r,2*b);
  return {q:`Halla el área de un sector circular de radio ${r} cm y ángulo central ${PI(a,b)} rad.`,c:PI(n,d)+" cm²",w:[PI(a*r*r,b),PI(a*r,b),PI(a*r,2*b),PI(a*r*r,4*b),PI(r*r)].filter(x=>x!==PI(n,d)).map(x=>x+" cm²"),
    e:`S = θr²/2 = (${PI(a,b)})·${r*r}/2 = ${PI(n,d)} cm².`}});
add("tri.u02",3,"Radio del sector",R=>{const r=R.i(2,15), t=R.coin();
  if(t){const [a,b]=R.pick([[1,6],[1,4],[1,3],[1,2],[2,3]]), [n,d]=fr(a*r,b); return {q:`Un sector circular tiene ángulo central ${PI(a,b)} rad y su arco mide ${PI(n,d)} cm. Halla el radio.`,n:r,s:" cm",w:[2*r,r+1,r*a,Math.round(r*b/a)/2||r+2].filter(v=>v!==r),e:`L = θ·r → ${PI(n,d)} = ${PI(a,b)}·r → r = ${r} cm.`}}
  const L=R.i(2,20), S=L*r/2; if(!Number.isInteger(S)) return null;
  return {q:`Un sector circular tiene un arco de ${L} cm y un área de ${S} cm². Halla su radio.`,n:r,s:" cm",w:[S/L===Math.round(S/L)?S/L:r+2,2*S,r*2,r+1].filter(v=>v!==r),e:`S = L·r/2 → ${S} = ${L}·r/2 → r = ${2*S}/${L} = ${r} cm.`}});
add("tri.u02",3,"Número de vueltas",R=>{const r=R.i(2,30), n=R.i(3,40), d=2*r*n;
  return {q:`Una rueda de ${r} cm de radio avanza ${PI(d)} cm sin resbalar. ¿Cuántas vueltas da?`,n,w:[2*n,n/2===Math.round(n/2)?n/2:n+1,d/r,n+2].filter(v=>v!==n),e:`Cada vuelta avanza la circunferencia: 2π·${r} = ${PI(2*r)} cm. Vueltas = ${PI(d)}/${PI(2*r)} = ${n}.`}});
add("tri.u02",4,"Variación del área del sector",R=>{const a=R.pick([2,3,4]), [p,q]=R.pick([[1,2],[1,3],[2,1],[3,1],[1,4],[3,2]]), [n,d]=fr(a*a*p,q);
  const txt=`${q===1?"se multiplica por "+p:p===1?"se reduce a la "+(q===2?"mitad":q===3?"tercera parte":"cuarta parte"):"se multiplica por "+p+"/"+q}`;
  return {q:`En un sector circular, el radio se multiplica por ${a} y el ángulo central ${txt}. ¿Por cuánto queda multiplicada su área?`,c:FS(n,d),w:[FS(a*p,q),FS(a*a,1),FS(a*p*2,q),FS(a*a*p*2,q),FS(a+p,q)].filter(x=>x!==FS(n,d)),
    e:`S = θr²/2. El nuevo: (${FS(p,q)}θ)(${a}r)²/2 = ${FS(p,q)}·${a*a}·θr²/2 → se multiplica por ${FS(n,d)}.`}});

// ---------- tri.u03 · Razones trigonométricas de ángulos agudos
const FN=["sen","cos","tan","cot","sec","csc"];
add("tri.u03",1,"Razones en el triángulo rectángulo",R=>{const [a,b,c]=tri(R,41), sw=R.coin(), co=sw?a:b, ca=sw?b:a, f=R.pick(FN);
  const V={sen:[co,c],cos:[ca,c],tan:[co,ca],cot:[ca,co],sec:[c,ca],csc:[c,co]}, v=FS(...V[f]);
  return {q:`En un triángulo rectángulo, los catetos miden ${co} y ${ca}. Si θ es el ángulo agudo opuesto al cateto de ${co}, halla ${f} θ.`,c:v,w:FN.filter(g=>g!==f).map(g=>FS(...V[g])).filter(x=>x!==v),
    e:`Hipotenusa: √(${co}² + ${ca}²) = ${c}. ${f} θ = ${{sen:"opuesto/hipotenusa",cos:"adyacente/hipotenusa",tan:"opuesto/adyacente",cot:"adyacente/opuesto",sec:"hipotenusa/adyacente",csc:"hipotenusa/opuesto"}[f]} = ${v}.`}});
const NOT=[["sen 30°",[1,2]],["cos 60°",[1,2]],["tan 45°",[1,1]],["sen 37°",[3,5]],["cos 37°",[4,5]],["tan 37°",[3,4]],["sen 53°",[4,5]],["cos 53°",[3,5]],["tan 53°",[4,3]],["sec 60°",[2,1]],["csc 30°",[2,1]],["sec 37°",[5,4]],["csc 37°",[5,3]],["cot 45°",[1,1]],["tan² 60°",[3,1]],["sen² 45°",[1,2]],["cos² 30°",[3,4]],["sec² 45°",[2,1]],["cot 37°",[4,3]],["cot 53°",[3,4]],["csc² 45°",[2,1]],["cot² 30°",[3,1]]];
add("tri.u03",2,"Ángulos notables",R=>{const ts=R.ch(NOT,3), cs=[R.i(1,5),R.i(1,4),R.i(1,3)], sg=R.pick([1,-1]); let n=0,d=1;
  ts.forEach(([,[a,b]],i)=>{const s=i===2?sg:1; [n,d]=fr(n*b+s*cs[i]*a*d,d*b)});
  const T=(c,t)=>(c===1?"":c+" ")+t;
  const mal=[];{let m=0,dd=1; ts.forEach(([,[a,b]],i)=>{[m,dd]=fr(m*a+cs[i]*b*dd,dd*a)}); mal.push(FS(m,dd))}
  {let m=0,dd=1; ts.forEach(([,[a,b]],i)=>{[m,dd]=fr(m*b+cs[i]*a*dd,dd*b)}); mal.push(FS(m,dd))}
  return {q:`Calcula E = ${T(cs[0],ts[0][0])} + ${T(cs[1],ts[1][0])} ${sg>0?"+":"−"} ${T(cs[2],ts[2][0])}.`,c:FS(n,d),w:[...mal,FS(n+1,d),FS(n,d+1),FS(-n,d)],
    e:`${ts.map(([t,[a,b]])=>`${t} = ${FS(a,b)}`).join("; ")}. E = ${cs[0]}·${FS(...ts[0][1])} + ${cs[1]}·${FS(...ts[1][1])} ${sg>0?"+":"−"} ${cs[2]}·${FS(...ts[2][1])} = ${FS(n,d)}.`}});
add("tri.u03",2,"Razones de ángulos complementarios",R=>{for(let t=0;t<40;t++){const a=R.i(2,5), c=R.i(1,4), x=R.i(5,25), b=R.i(-10,20), d=90-(a+c)*x-b; const A1=a*x+b, A2=c*x+d; if(A1<=0||A2<=0||A1>=90||A2>=90) continue;
    const [f1,f2]=R.pick([["sen","cos"],["tan","cot"],["sec","csc"]]);
    return {q:`Si ${f1}(${a}x ${b<0?"−":"+"} ${Math.abs(b)}°) = ${f2}(${c===1?"":c}x ${d<0?"−":"+"} ${Math.abs(d)}°), con ángulos agudos, halla x.`,n:x,f:G,w:[x+5,Math.round((90+b-d)/(a-c||1)),x*2,x-2],
      e:`Razones de ángulos complementarios (${f1} y ${f2}): los ángulos suman 90°. ${a+c}x ${b+d<0?"−":"+"} ${Math.abs(b+d)}° = 90° → x = ${x}°.`}} return null});
add("tri.u03",3,"Razones a partir de una dada",R=>{const [a,b,c]=tri(R,41), sw=R.coin(), co=sw?a:b, ca=sw?b:a, t=R.i(0,2);
  const [txt,n,d,exp]=[["sec θ + tan θ",c+co,ca,`${c}/${ca} + ${co}/${ca}`],["csc θ − cot θ",c-ca,co,`${c}/${co} − ${ca}/${co}`],["sen θ · cos θ",co*ca,c*c,`(${co}/${c})(${ca}/${c})`]][t];
  return {q:`Si θ es agudo y sen θ = ${FS(co,c)}, halla ${txt}.`,c:FS(n,d),w:[FS(d,n),FS(c-co,ca),FS(c+ca,co),FS(co+ca,c),FS(n,c)].filter(x=>x!==FS(n,d)),
    e:`Cateto opuesto ${co}, hipotenusa ${c} → adyacente √(${c}² − ${co}²) = ${ca}. ${txt} = ${exp} = ${FS(n,d)}.`}});
add("tri.u03",4,"Razones recíprocas",R=>{for(let t=0;t<40;t++){const k=R.pick([2,3]), ang=R.pick([30,37,45,53,60]), x=ang/k; if(!Number.isInteger(x)) continue; const p=R.i(3,6), q=R.i(1,p-1), a=R.i(1,20), b=(p-q)*x-a; if(b<=0) continue;
    const [f1,f2]=R.pick([["tan","cot"],["sen","csc"],["cos","sec"]]), g=R.pick(["sen","cos","tan"]), v=VS(val(g,ang));
    const otros=[30,37,45,53,60].filter(z=>z!==ang).map(z=>VS(val(g,z)));
    return {q:`Si ${f1}(${p}x − ${a}°)·${f2}(${q===1?"":q}x + ${b}°) = 1, halla ${g} ${k}x.`,c:v,w:[...otros,VS(val(g==="sen"?"cos":"sen",ang))].filter(z=>z!==v),
      e:`Razones recíprocas: si ${f1} α·${f2} β = 1, entonces α = β. ${p}x − ${a} = ${q===1?"":q}x + ${b} → ${p-q===1?"":p-q}x = ${a+b} → x = ${x}°. ${g} ${k}x = ${g} ${ang}° = ${v}.`}} return null});

// ---------- tri.u04 · Ángulos verticales
const TN={37:[3,4],53:[4,3],45:[1,1]};
add("tri.u04",1,"Ángulo de elevación",R=>{const ang=R.pick([37,53,45]), [p,q]=TN[ang], k=R.i(2,15), d=q*k, h=p*k;
  return {q:`Desde un punto en el suelo, a ${d} m de la base de una torre, se ve su parte más alta con un ángulo de elevación de ${ang}°. Halla la altura de la torre.`,n:h,s:" m",w:[d*q/p===Math.round(d*q/p)?d*q/p:h+k,5*k,d,h+k].filter(v=>v!==h),
    e:`tan ${ang}° = h/${d} → h = ${d}·${FS(p,q)} = ${h} m.`}});
add("tri.u04",2,"Ángulo de depresión",R=>{const ang=R.pick([37,53,45]), [p,q]=TN[ang], k=R.i(2,15), h=p*k, x=q*k;
  return {q:`Desde lo alto de un edificio de ${h} m se observa un auto con un ángulo de depresión de ${ang}°. ¿A qué distancia de la base del edificio está el auto?`,n:x,s:" m",w:[h*p/q===Math.round(h*p/q)?h*p/q:x+k,5*k,h,x+2*k].filter(v=>v!==x),
    e:`El ángulo de depresión es igual al de elevación desde el auto: tan ${ang}° = ${h}/x → x = ${h} ÷ ${FS(p,q)} = ${x} m.`}});
add("tri.u04",2,"Elevación con altura del observador",R=>{const ang=R.pick([37,53,45]), [p,q]=TN[ang], k=R.i(2,10), d=q*k, e=R.pick([1.5,1.6,1.7,2]), h=p*k+e;
  return {q:`Una persona cuyos ojos están a ${N(e)} m del suelo ve la parte alta de un poste con un ángulo de elevación de ${ang}°. Si está a ${d} m del poste, halla la altura del poste.`,n:h,s:" m",w:[p*k,h+e,d+e,p*k-e],
    e:`Sobre la línea de los ojos: tan ${ang}° = x/${d} → x = ${p*k} m. Altura total: ${p*k} + ${N(e)} = ${N(h)} m.`}});
add("tri.u04",3,"Dos ángulos de elevación",R=>{const t=R.i(0,2), k=R.i(1,8);
  if(t===0){const d=k*4, h=3*d; return {q:`Desde un punto se ve la cima de un cerro con un ángulo de elevación de 37°. Acercándose ${d} m, el ángulo es de 45°. Halla la altura del cerro.`,n:h,s:" m",w:[d,4*d,h/2===Math.round(h/2)?h/2:h+d,2*d].filter(v=>v!==h),
    e:`Sea x la distancia final: h = x (45°) y h/(x + ${d}) = 3/4 (37°). Entonces 4h = 3h + ${3*d} → h = ${h} m.`}}
  if(t===1){const d=k*7, h=12*d/7; return {q:`Desde un punto se ve la cima de una torre con un ángulo de elevación de 37°. Acercándose ${d} m, el ángulo es de 53°. Halla la altura de la torre.`,n:h,s:" m",w:[d,3*d/7*4,h+d/7,2*d].filter(v=>v!==h&&Number.isInteger(v)),
    e:`Distancia final x: h/x = 4/3 → x = 3h/4. h/(x + ${d}) = 3/4 → 4h = 3(3h/4 + ${d}) → 7h/4 = ${3*d} → h = ${h} m.`}}
  const d=k*1, h=4*d*R.i(1,3), dd=h/4; return {q:`Desde un punto se ve la cima de un poste con un ángulo de elevación de 45°. Acercándose ${dd} m, el ángulo es de 53°. Halla la altura del poste.`,n:h,s:" m",w:[3*dd,dd,h+dd,2*h].filter(v=>v!==h),
    e:`Distancia final x: h/x = 4/3 → x = 3h/4. 45°: h = x + ${dd} = 3h/4 + ${dd} → h/4 = ${dd} → h = ${h} m.`}});
add("tri.u04",4,"Elevaciones de 30° y 60°",R=>{const k=R.i(2,20), d=2*k;
  return {q:`Desde un punto se ve la parte alta de una torre con un ángulo de elevación de 30°; acercándose ${d} m, el ángulo es de 60°. Halla la altura de la torre.`,c:RAD(k,3)+" m",w:[RAD(d,3),N(d),RAD(k,2),N(k),RAD(k,3)+"/2"].map(x=>(x.endsWith("m")?x:x+" m").replace(/^1√/,"√")),
    e:`Con 60°: x = h/√3; con 30°: x + ${d} = h√3. Restando: ${d} = h√3 − h/√3 = 2h/√3 → h = ${d}√3/2 = ${RAD(k,3)} m.`.replace("= 1√","= √")}});

// ---------- tri.u05 · Ángulo en posición normal y reducción
add("tri.u05",1,"Signos por cuadrante",R=>{const q=R.i(1,4), sg={1:[1,1,1],2:[1,-1,-1],3:[-1,-1,1],4:[-1,1,-1]}[q], [f1,f2]=R.ch([0,1,2],2), nom=["sen θ","cos θ","tan θ"];
  const enQ=Object.keys({1:0,2:0,3:0,4:0}).filter(k=>{const s={1:[1,1,1],2:[1,-1,-1],3:[-1,-1,1],4:[-1,1,-1]}[k]; return s[f1]===sg[f1]&&s[f2]===sg[f2]});
  if(enQ.length!==1) return null; const QN=["","I","II","III","IV"];
  return {q:`Si ${nom[f1]} ${sg[f1]>0?">":"<"} 0 y ${nom[f2]} ${sg[f2]>0?">":"<"} 0, ¿en qué cuadrante está θ?`,c:"En el "+QN[q]+" cuadrante",w:[1,2,3,4].filter(x=>x!==q).map(x=>"En el "+QN[x]+" cuadrante").concat(["En ninguno"]),
    e:`Signos: I todas +; II solo sen (y csc) +; III solo tan (y cot) +; IV solo cos (y sec) +. Con esas condiciones: ${QN[q]} cuadrante.`}});
add("tri.u05",2,"Punto en el lado final",R=>{const [a,b,c]=tri(R,30), sx=R.pick([1,-1]), sy=R.pick([1,-1]), sw=R.coin(), x=sx*(sw?a:b), y=sy*(sw?b:a), f=R.pick(FN);
  const V={sen:[y,c],cos:[x,c],tan:[y,x],cot:[x,y],sec:[c,x],csc:[c,y]}, v=FS(...V[f]);
  return {q:`El punto P(${N(x)}; ${N(y)}) pertenece al lado final de un ángulo θ en posición normal. Halla ${f} θ.`,c:v,w:[FS(-V[f][0],V[f][1]),...FN.filter(g=>g!==f).map(g=>FS(...V[g]))].filter(z=>z!==v),
    e:`r = √(x² + y²) = √(${x*x} + ${y*y}) = ${c}. ${f} θ = ${{sen:"y/r",cos:"x/r",tan:"y/x",cot:"x/y",sec:"r/x",csc:"r/y"}[f]} = ${v}.`}});
const REDA=[30,37,45,53,60];
add("tri.u05",2,"Reducción al primer cuadrante",R=>{const r=R.pick(REDA), base=R.pick([90,180,270,360]), s=R.pick([1,-1]), ang=base+s*r; if(ang<=90||ang>=360) return null; const f=R.pick(["sen","cos","tan"]), v=val(f,ang); if(!v) return null;
  const vr=val(f,r), co=val({sen:"cos",cos:"sen",tan:"cot"}[f],r);
  return {q:`Calcula ${f} ${ang}°.`,c:VS(v),w:[VS(vr),VS([-v[0],v[1],v[2]]),VS(co),VS([-co[0],co[1],co[2]])].filter(z=>z!==VS(v)).concat([VS(val(f,90-r)),"0"]).filter((z,i,arr)=>z!==VS(v)&&arr.indexOf(z)===i),
    e:`${ang}° = ${base}° ${s>0?"+":"−"} ${r}°. ${base===180||base===360?`Con 180° o 360° se conserva la función`:`Con 90° o 270° la función cambia a su co-razón`}, y el signo es el de ${f} en el ${["","I","II","III","IV"][Math.ceil(ang/90)]} cuadrante. Resultado: ${VS(v)}.`}});
add("tri.u05",3,"Ángulos mayores de una vuelta",R=>{const r=R.pick([30,37,45,53,60,120,135,143,150,210,217,225,240,300,315,323,330]), k=R.i(2,8), ang=360*k+r, f=R.pick(["sen","cos","tan"]), v=val(f,r); if(!v) return null;
  return {q:`Calcula ${f} ${N(ang)}°.`,c:VS(v),w:[VS([-v[0],v[1],v[2]]),VS(val({sen:"cos",cos:"sen",tan:"cot"}[f],r)||[1,1,1]),VS(val(f,r%90||45)),"0","1"].filter((z,i,a)=>z!==VS(v)&&a.indexOf(z)===i),
    e:`Quita las vueltas completas: ${N(ang)}° = ${k}·360° + ${r}°, así que ${f} ${N(ang)}° = ${f} ${r}° = ${VS(v)}.`}});
add("tri.u05",4,"Expresión con reducción",R=>{const pool=[["sen",150],["sen",210],["cos",120],["cos",240],["sen",143],["cos",127],["tan",135],["tan",217],["cos",323],["sen",233],["tan",143],["sen",330],["cos",300],["tan",225],["sec",120],["csc",210],["sec",143]];
  const [a,b,c]=R.ch(pool,3), va=fx(val(...a)), vb=fx(val(...b)), vc=fx(val(...c)); if(!va||!vb||!vc||!vc[0]) return null;
  let [n,d]=fr(va[0]*vb[1]+vb[0]*va[1],va[1]*vb[1]); [n,d]=fr(n*vc[1],d*vc[0]);
  const T=x=>`${x[0]} ${x[1]}°`;
  return {q:`Calcula E = (${T(a)} + ${T(b)}) / ${T(c)}.`,c:FS(n,d),w:[FS(-n,d),FS(d,n),FS(n+d,d),FS(n,2*d)].filter(z=>z!==FS(n,d)),
    e:`${T(a)} = ${VS(va)}; ${T(b)} = ${VS(vb)}; ${T(c)} = ${VS(vc)}. E = (${VS(va)} + ${vb[0]<0?"("+VS(vb)+")":VS(vb)}) ÷ ${vc[0]<0?"("+VS(vc)+")":VS(vc)} = ${FS(n,d)}.`}});

// ---------- tri.u06 · Identidades fundamentales
const SIMP=[["(1 − cos²x)/sen x","sen x"],["sen x · sec x","tan x"],["tan x · cos x","sen x"],["(sec²x − 1)/tan x","tan x"],["sen²x + cos²x + tan²x","sec²x"],["csc x · tan x","sec x"],["(1 − sen²x)·sec x","cos x"],["cot x · sen x","cos x"],["1 + cot²x","csc²x"],["sec x − sen x · tan x","cos x"],["(sen x + cos x)² − 2 sen x cos x","1"],["csc x − cot x · cos x","sen x"],["tan x + cot x","sec x · csc x"],["(1 − cos²x)·csc²x","1"],["sec²x · cos²x + tan²x","sec²x"]];
const OPC=["sen x","cos x","tan x","sec x","csc x","cot x","1","sec²x","csc²x","sec x · csc x"];
add("tri.u06",1,"Simplificar con identidades",R=>{const [ex,ans]=R.pick(SIMP);
  return {q:`Simplifica E = ${ex}.`,c:ans,w:R.sh(OPC.filter(o=>o!==ans)),e:`Usa sen²x + cos²x = 1, 1 + tan²x = sec²x, 1 + cot²x = csc²x y las de cociente (tan x = sen x/cos x). Queda E = ${ans}.`}},15);
add("tri.u06",2,"Suma de seno y coseno",R=>{const [a,b,c]=tri(R,25), n=a+b; const [pn,pd]=fr(a*b,c*c);
  return {q:`Si sen x + cos x = ${FS(n,c)}, halla sen x · cos x.`,c:FS(pn,pd),w:[FS(n*n-c*c,c*c),FS(n*n,2*c*c),FS(n*n+c*c,2*c*c),FS(2*a*b,c*c),FS(a,c)].filter(z=>z!==FS(pn,pd)),
    e:`Eleva al cuadrado: sen²x + cos²x + 2 sen x cos x = ${FS(n*n,c*c)} → 1 + 2 sen x cos x = ${FS(n*n,c*c)} → sen x cos x = ${FS(n*n-c*c,2*c*c)}.`}});
add("tri.u06",3,"tan x + cot x",R=>{const k=R.i(3,9), t=R.coin();
  return t?{q:`Si tan x + cot x = ${k}, halla tan²x + cot²x.`,n:k*k-2,w:[k*k,k*k+2,2*k,k*k-1],e:`(tan x + cot x)² = tan²x + 2 + cot²x (porque tan x · cot x = 1). ${k*k} − 2 = ${k*k-2}.`}
    :{q:`Si tan x + cot x = ${k}, halla sen x · cos x.`,c:FS(1,k),w:[N(k),FS(2,k),FS(k,2),FS(1,k*k)],e:`tan x + cot x = sen x/cos x + cos x/sen x = 1/(sen x cos x) = ${k} → sen x cos x = ${FS(1,k)}.`}});
add("tri.u06",4,"sec x + tan x",R=>{const k=R.i(2,7), t=R.coin();
  return t?{q:`Si sec x + tan x = ${k}, halla sec x − tan x.`,c:FS(1,k),w:[N(k),FS(k,2),N(-k),FS(1,k*k),FS(k-1,k)],e:`(sec x + tan x)(sec x − tan x) = sec²x − tan²x = 1 → sec x − tan x = ${FS(1,k)}.`}
    :{q:`Si sec x + tan x = ${k}, halla sen x.`,c:FS(k*k-1,k*k+1),w:[FS(2*k,k*k+1),FS(k*k+1,k*k-1),FS(k*k-1,2*k),FS(k-1,k+1)],
      e:`sec x − tan x = 1/${k}. Sumando: 2 sec x = ${FS(k*k+1,k)}; restando: 2 tan x = ${FS(k*k-1,k)}. sen x = tan x/sec x = ${FS(k*k-1,k*k+1)}.`}});

// ---------- tri.u07 · Ángulos compuestos, doble y mitad
add("tri.u07",2,"Seno y coseno de una suma",R=>{const [a1,b1,c1]=tri(R,25), [a2,b2,c2]=tri(R,25), t=R.i(0,3);
  // sen α = a1/c1 (cos b1/c1), cos β = b2/c2 (sen a2/c2)
  const V=[["sen(α + β)",a1*b2+b1*a2],["sen(α − β)",a1*b2-b1*a2],["cos(α + β)",b1*b2-a1*a2],["cos(α − β)",b1*b2+a1*a2]], [nom,num]=V[t], den=c1*c2;
  return {q:`Si α y β son agudos, sen α = ${FS(a1,c1)} y cos β = ${FS(b2,c2)}, halla ${nom}.`,c:FS(num,den),w:V.filter((_,i)=>i!==t).map(([,x])=>FS(x,den)).concat([FS(a1*b2,den)]).filter(z=>z!==FS(num,den)),
    e:`cos α = ${FS(b1,c1)} y sen β = ${FS(a2,c2)}. ${nom} = ${["sen α cos β + cos α sen β","sen α cos β − cos α sen β","cos α cos β − sen α sen β","cos α cos β + sen α sen β"][t]} = ${FS(num,den)}.`}});
add("tri.u07",2,"Ángulo doble",R=>{const [a,b,c]=tri(R,41), sw=R.coin(), s=sw?a:b, co=sw?b:a, t=R.i(0,2);
  const V=[["sen 2x",2*s*co,c*c],["cos 2x",co*co-s*s,c*c],["tan 2x",2*s*co,co*co-s*s]], [nom,n,d]=V[t];
  return {q:`Si x es agudo y sen x = ${FS(s,c)}, halla ${nom}.`,c:FS(n,d),w:[...V.filter((_,i)=>i!==t).map(([,p,q])=>FS(p,q)),FS(2*s,c),FS(s*co,c*c),FS(-n,d)].filter(z=>z!==FS(n,d)),
    e:`cos x = ${FS(co,c)}. ${["sen 2x = 2 sen x cos x","cos 2x = cos²x − sen²x","tan 2x = 2 tan x/(1 − tan²x)"][t]} = ${FS(n,d)}.`}});
add("tri.u07",3,"Ángulo mitad",R=>{const [a,b,c]=tri(R,41), sw=R.coin(), s=sw?a:b, co=sw?b:a, t=R.coin();
  return t?{q:`Si x es agudo y cos x = ${FS(co,c)}, halla tan(x/2).`,c:FS(c-co,s),w:[FS(c+co,s),FS(s,c+co+1),FS(s,c),FS(c-co,c),FS(s,c-co)].filter(z=>z!==FS(c-co,s)),e:`tan(x/2) = (1 − cos x)/sen x = (1 − ${FS(co,c)})/(${FS(s,c)}) = ${FS(c-co,s)}. (sen x = ${FS(s,c)}.)`}
    :{q:`Si x es agudo y cos x = ${FS(co,c)}, halla sen²(x/2).`,c:FS(c-co,2*c),w:[FS(c+co,2*c),FS(c-co,c),FS(s,2*c),FS(co,2*c)],e:`sen²(x/2) = (1 − cos x)/2 = (1 − ${FS(co,c)})/2 = ${FS(c-co,2*c)}.`}});
const ESP=[["sen 75°","(√6 + √2)/4","sen(45° + 30°)"],["cos 75°","(√6 − √2)/4","cos(45° + 30°)"],["sen 15°","(√6 − √2)/4","sen(45° − 30°)"],["cos 15°","(√6 + √2)/4","cos(45° − 30°)"],["tan 15°","2 − √3","tan(45° − 30°)"],["tan 75°","2 + √3","tan(45° + 30°)"],["sen 16°","7/25","sen(53° − 37°)"],["cos 16°","24/25","cos(53° − 37°)"],["sen 74°","24/25","sen 2(37°)"],["cos 74°","7/25","cos 2(37°)"],["tan 16°","7/24","sen 16°/cos 16°"],["sen 8°","√2/10","sen(45° − 37°)"],["cos 8°","7√2/10","cos(45° − 37°)"],["sen 82°","7√2/10","sen(45° + 37°)"],["cos 82°","√2/10","cos(45° + 37°)"],["sen 106°","24/25","sen(53° + 53°)"]];
add("tri.u07",3,"Valores de ángulos compuestos",R=>{const [nom,v,como]=R.pick(ESP), malas=[...new Set(ESP.map(x=>x[1]).filter(x=>x!==v))];
  return {q:`Calcula ${nom}.`,c:v,w:R.sh(malas),e:`${nom} = ${como}; aplicando la fórmula de ${como.includes("2(")?"ángulo doble":"suma o diferencia"} con los notables: ${v}.`}},16);
add("tri.u07",4,"Ángulo triple",R=>{const q=R.pick([2,3,4,5]), p=R.i(1,q-1); if(gcd(p,q)!==1) return null; const t=R.coin();
  if(t){const [n,d]=fr(3*p*q*q-4*p**3,q**3); return {q:`Si sen x = ${FS(p,q)}, halla sen 3x.`,c:FS(n,d),w:[FS(3*p,q),FS(4*p**3-3*p*q*q,q**3),FS(3*p*q*q-p**3,q**3),FS(p**3,q**3)].filter(z=>z!==FS(n,d)),
    e:`sen 3x = 3 sen x − 4 sen³x = 3·${FS(p,q)} − 4·${FS(p**3,q**3)} = ${FS(n,d)}.`}}
  const [n,d]=fr(4*p**3-3*p*q*q,q**3);
  return {q:`Si cos x = ${FS(p,q)}, halla cos 3x.`,c:FS(n,d),w:[FS(3*p,q),FS(3*p*q*q-4*p**3,q**3),FS(4*p**3,q**3),FS(4*p**3-p*q*q,q**3)].filter(z=>z!==FS(n,d)),
    e:`cos 3x = 4 cos³x − 3 cos x = 4·${FS(p**3,q**3)} − 3·${FS(p,q)} = ${FS(n,d)}.`}});

// ---------- tri.u08 · Transformaciones trigonométricas
const fk=(k,v="x")=>k===1?v:N(k)+v;
add("tri.u08",2,"Suma a producto",R=>{const a=R.i(3,9), b=R.i(1,a-1); if((a+b)%2) return null; const s=(a+b)/2, d=(a-b)/2, t=R.i(0,2);
  const [q,ans,exp]=[[`(sen ${fk(a)} + sen ${fk(b)})/(cos ${fk(a)} + cos ${fk(b)})`,`tan ${fk(s)}`,`2 sen ${fk(s)} cos ${fk(d)} / (2 cos ${fk(s)} cos ${fk(d)})`],[`(sen ${fk(a)} − sen ${fk(b)})/(cos ${fk(a)} + cos ${fk(b)})`,`tan ${fk(d)}`,`2 cos ${fk(s)} sen ${fk(d)} / (2 cos ${fk(s)} cos ${fk(d)})`],[`(cos ${fk(b)} − cos ${fk(a)})/(sen ${fk(a)} + sen ${fk(b)})`,`tan ${fk(d)}`,`2 sen ${fk(s)} sen ${fk(d)} / (2 sen ${fk(s)} cos ${fk(d)})`]][t];
  return {q:`Simplifica E = ${q}.`,c:ans,w:[`tan ${fk(s)}`,`tan ${fk(d)}`,`cot ${fk(s)}`,`cot ${fk(d)}`,`tan ${fk(a+b)}`,`tan ${fk(a-b)}`].filter((z,i,arr)=>z!==ans&&arr.indexOf(z)===i),e:`Transforma a producto: E = ${exp} = ${ans}.`}});
const TRN=[["sen 75° + sen 15°","√6/2","2 sen 45° cos 30°"],["cos 75° + cos 15°","√6/2","2 cos 45° cos 30°"],["sen 75° − sen 15°","√2/2","2 cos 45° sen 30°"],["cos 15° − cos 75°","√2/2","2 sen 45° sen 30°"],["sen 105° + sen 15°","√6/2","2 sen 60° cos 45°"],["cos 105° + cos 15°","√2/2","2 cos 60° cos 45°"],["sen 80° + sen 40°","√3 cos 20°","2 sen 60° cos 20°"],["cos 80° + cos 40°","cos 20°","2 cos 60° cos 20°"],["2 sen 75° cos 15°","1 + √3/2","sen 90° + sen 60°"],["2 cos 75° cos 15°","1/2","cos 90° + cos 60°"],["2 sen 75° sen 15°","1/2","cos 60° − cos 90°"]];
add("tri.u08",3,"Transformaciones con valores",R=>{const [ex,v,como]=R.pick(TRN), m=[...new Set(TRN.map(x=>x[1]).concat(["√3/2","1","√6/4"]).filter(x=>x!==v))];
  return {q:`Calcula ${ex}.`,c:v,w:R.sh(m),e:`${ex} = ${como} = ${v}.`}},11);
add("tri.u08",4,"Producto a suma",R=>{const a=R.i(3,9), b=R.i(1,a-1), t=R.i(0,2);
  const [q,ans,w]=[[`2 sen ${fk(a)} cos ${fk(b)}`,`sen ${fk(a+b)} + sen ${fk(a-b)}`,[`cos ${fk(a+b)} + cos ${fk(a-b)}`,`sen ${fk(a+b)} − sen ${fk(a-b)}`,`sen ${fk(a*b)}`,`cos ${fk(a-b)} − cos ${fk(a+b)}`]],
    [`2 cos ${fk(a)} cos ${fk(b)}`,`cos ${fk(a+b)} + cos ${fk(a-b)}`,[`sen ${fk(a+b)} + sen ${fk(a-b)}`,`cos ${fk(a-b)} − cos ${fk(a+b)}`,`cos ${fk(a*b)}`,`cos ${fk(a+b)} − cos ${fk(a-b)}`]],
    [`2 sen ${fk(a)} sen ${fk(b)}`,`cos ${fk(a-b)} − cos ${fk(a+b)}`,[`cos ${fk(a+b)} − cos ${fk(a-b)}`,`cos ${fk(a+b)} + cos ${fk(a-b)}`,`sen ${fk(a+b)} + sen ${fk(a-b)}`,`sen ${fk(a*b)}`]]][t];
  return {q:`Transforma a suma o diferencia: ${q}.`,c:ans,w,e:`${["2 sen A cos B = sen(A + B) + sen(A − B)","2 cos A cos B = cos(A + B) + cos(A − B)","2 sen A sen B = cos(A − B) − cos(A + B)"][t]}, con A = ${fk(a)} y B = ${fk(b)}: ${ans}.`}});

// ---------- tri.u09 · Ecuaciones trigonométricas
const VALS={sen:[[30,"1/2"],[45,"√2/2"],[60,"√3/2"],[37,"3/5"],[53,"4/5"]],cos:[[60,"1/2"],[45,"√2/2"],[30,"√3/2"],[53,"3/5"],[37,"4/5"]],tan:[[45,"1"],[60,"√3"],[30,"√3/3"],[37,"3/4"],[53,"4/3"]]};
add("tri.u09",1,"Ecuación elemental",R=>{const f=R.pick(["sen","cos","tan"]), [x,v]=R.pick(VALS[f]);
  return {q:`Resuelve ${f} x = ${v}, si x es agudo.`,n:x,f:G,w:[90-x,30,45,60,37,53].filter(y=>y!==x),e:`${f} ${x}° = ${v}, así que x = ${x}°.`}});
add("tri.u09",2,"Menor solución positiva",R=>{const k=R.i(2,6), f=R.pick(["sen","cos","tan"]), [x,v]=R.pick(VALS[f].slice(0,3));
  return {q:`Halla la menor solución positiva de ${f} ${k}x = ${v}.`,n:x/k,f:G,w:[x,x*k,(180-x)/k,x/k+10].map(y=>Math.round(y*10)/10),e:`${k}x = ${x}° (el menor ángulo positivo con ${f} = ${v}) → x = ${N(x/k)}°.`}});
add("tri.u09",3,"Solución general",R=>{const f=R.pick(["sen","cos","tan"]), [x]=R.pick(VALS[f].slice(0,3)), [n,d]=fr(x,180), a=PI(n,d);
  const S={sen:`nπ + (−1)ⁿ${a}`,cos:`2nπ ± ${a}`,tan:`nπ + ${a}`}, vv=VALS[f].find(z=>z[0]===x)[1];
  return {q:`¿Cuál es la solución general de ${f} x = ${vv}? (n ∈ ℤ)`,c:`x = ${S[f]}`,w:[...Object.entries(S).filter(([g])=>g!==f).map(([,s])=>`x = ${s}`),`x = 2nπ + ${a}`,`x = nπ ± ${a}`,`x = nπ + (−1)ⁿ${PI(...fr(90-x,180))}`].filter(z=>z!==`x = ${S[f]}`),
    e:`Valor principal: ${a}. ${{sen:"Para el seno: x = nπ + (−1)ⁿ·VP.",cos:"Para el coseno: x = 2nπ ± VP.",tan:"Para la tangente: x = nπ + VP."}[f]}`}});
add("tri.u09",3,"Suma de soluciones en una vuelta",R=>{const f=R.pick(["sen","cos","tan"]), [x,v]=R.pick(VALS[f]), neg=R.coin(); const val=(neg?MENOS:"")+v;
  let sols; if(f==="sen") sols=neg?[180+x,360-x]:[x,180-x]; else if(f==="cos") sols=neg?[180-x,180+x]:[x,360-x]; else sols=neg?[180-x,360-x]:[x,180+x];
  const s=sols[0]+sols[1];
  return {q:`Halla la suma de las soluciones de ${f} x = ${val} en [0°; 360°⟩.`,n:s,f:G,w:[180,360,540,2*x+180,540-2*x,x+180].filter(y=>y!==s),e:`Soluciones: ${sols.join("° y ")}°. Suma: ${s}°.`}});
add("tri.u09",4,"Ecuación cuadrática trigonométrica",R=>{const f=R.pick(["sen","cos"]), RS=[[-1,1],[-1,2],[0,1],[1,2],[1,1],[2,1],[3,2],[-3,2]], [r1,r2]=R.ch(RS,2);
  // (q1 t − p1)(q2 t − p2) = 0
  const A=r1[1]*r2[1], B=-(r1[1]*r2[0]+r2[1]*r1[0]), C=r1[0]*r2[0];
  const sols=[]; for(let g=0;g<360;g+=30) {const vv=f==="sen"?Math.sin(g*Math.PI/180):Math.cos(g*Math.PI/180); if([r1,r2].some(([p,q])=>Math.abs(vv-p/q)<1e-9)) sols.push(g)}
  for(const g of [90,270]) {const vv=f==="sen"?Math.sin(g*Math.PI/180):Math.cos(g*Math.PI/180); if([r1,r2].some(([p,q])=>Math.abs(vv-p/q)<1e-9)&&!sols.includes(g)) sols.push(g)}
  if(!sols.length) return null; const s=sols.reduce((a,b)=>a+b,0), t=R.coin();
  const POLT=`${A===1?"":A+" "}${f}²x ${B<0?"−":"+"} ${Math.abs(B)===1?"":Math.abs(B)+" "}${f} x ${C<0?"−":"+"} ${Math.abs(C)} = 0`.replace(/ \+ 0 = 0/," = 0").replace(/ [+−] 0?sen x| [+−] 0?cos x/,m=>B===0?"":m);
  return {q:`¿${t?"Cuántas soluciones":"Cuánto suman las soluciones"} tiene ${POLT} en [0°; 360°⟩?`.replace("¿Cuánto suman las soluciones tiene","¿Cuánto suman las soluciones de"),n:t?sols.length:s,f:t?N:G,w:t?[sols.length+1,sols.length-1,4,2,1,3].filter(y=>y>=0&&y!==sols.length):[s+180,s-180,360,180,540].filter(y=>y>0&&y!==s),
    e:`Factoriza: (${r1[1]===1?"":r1[1]+" "}${f} x ${r1[0]<0?"+":"−"} ${Math.abs(r1[0])})(${r2[1]===1?"":r2[1]+" "}${f} x ${r2[0]<0?"+":"−"} ${Math.abs(r2[0])}) = 0 → ${f} x = ${FS(r1[0],r1[1])} o ${f} x = ${FS(r2[0],r2[1])} (el seno y el coseno solo valen entre −1 y 1). Soluciones: ${sols.sort((a,b)=>a-b).join("°, ")}°${t?` → ${sols.length}`:` → suma ${s}°`}.`.replace(/ − 0\)/g,")").replace(/ \+ 0\)/g,")")}});

// ---------- tri.u10 · Resolución de triángulos oblicuángulos
const SR={30:[1,2],37:[3,5],53:[4,5],90:[1,1],150:[1,2],60:null};
add("tri.u10",2,"Ley de senos",R=>{for(let t=0;t<40;t++){const [A,B]=R.ch([30,37,53,90,150],2); if(A+B>=180) continue; const [p1,q1]=SR[A], [p2,q2]=SR[B], k=R.i(1,12), a=p1*q2*k*R.i(1,3); const b=a*p2*q1/(q2*p1);
    if(!Number.isInteger(b)||b===a) continue;
    return {q:`En un triángulo ABC, A = ${A}°, B = ${B}° y el lado a (opuesto a A) mide ${a}. Halla el lado b.`,n:b,w:[a*p1*q2/(q1*p2)===Math.round(a*p1*q2/(q1*p2))?a*p1*q2/(q1*p2):b+k,b+a,Math.round(a*B/A),b*2].filter(v=>v!==b&&v>0),
      e:`a/sen A = b/sen B → ${a}/(${FS(p1,q1)}) = b/(${FS(p2,q2)}) → b = ${a}·(${FS(p2,q2)}) ÷ (${FS(p1,q1)}) = ${b}.`}} return null});
const LC=[[3,8,7,60],[5,8,7,60],[7,15,13,60],[8,15,13,60],[5,21,19,60],[3,5,7,120],[7,8,13,120],[5,16,19,120]];
add("tri.u10",3,"Ley de cosenos",R=>{const [a,b,c,C]=R.pick(LC), k=R.i(1,4), [A,B,Cc]=[a*k,b*k,c*k];
  return {q:`En un triángulo, dos lados miden ${A} y ${B}, y el ángulo entre ellos mide ${C}°. Halla el tercer lado.`,n:Cc,w:[Math.round(Math.sqrt(A*A+B*B)),Math.round(Math.sqrt(A*A+B*B+(C===60?1:-1)*A*B)),A+B-k,Cc+k].filter(v=>v!==Cc),
    e:`c² = a² + b² − 2ab cos ${C}° = ${A*A} + ${B*B} ${C===60?"−":"+"} ${A*B} = ${Cc*Cc} → c = ${Cc}.`}});
add("tri.u10",3,"Coseno de un ángulo con tres lados",R=>{const a=R.i(3,12), b=R.i(3,12), c=R.i(Math.abs(a-b)+1,a+b-1); const [n,d]=fr(a*a+b*b-c*c,2*a*b);
  return {q:`Los lados de un triángulo miden a = ${a}, b = ${b} y c = ${c}. Halla cos C (C es el ángulo opuesto a c).`,c:FS(n,d),w:[FS(-n,d),FS(c*c-a*a-b*b+1,2*a*b),FS(a*a+b*b-c*c,a*b),FS(b*b+c*c-a*a,2*b*c)].filter(z=>z!==FS(n,d)),
    e:`cos C = (a² + b² − c²)/(2ab) = (${a*a} + ${b*b} − ${c*c})/(2·${a}·${b}) = ${FS(a*a+b*b-c*c,1)}/${2*a*b} = ${FS(n,d)}.`}});
add("tri.u10",2,"Área con seno",R=>{const C=R.pick([30,37,53,150,90]), [p,q]=SR[C], a=R.i(2,14), b=R.i(2,14); const [n,d]=fr(a*b*p,2*q);
  return {q:`Dos lados de un triángulo miden ${a} y ${b}, y forman un ángulo de ${C}°. Halla el área del triángulo.`,c:FS(n,d)+" u²",w:[FS(a*b*p,q),FS(a*b,2),FS(a*b*(q===5?5-p:p),2*q),FS(a*b,1)].filter(z=>z!==FS(n,d)).map(z=>z+" u²"),
    e:`S = (1/2)·a·b·sen C = (1/2)·${a}·${b}·${FS(p,q)} = ${FS(n,d)}.`}});
add("tri.u10",4,"Radio de la circunferencia circunscrita",R=>{const A=R.pick([30,37,53,150]), [p,q]=SR[A], k=R.i(1,10), a=2*p*k; const Rr=a*q/(2*p);
  return {q:`En un triángulo, el lado a mide ${a} y el ángulo opuesto A mide ${A}°. Halla el radio de la circunferencia circunscrita.`,n:Rr,w:[2*Rr,a,Rr/2===Math.round(Rr/2)?Rr/2:Rr+1,a*p/q===Math.round(a*p/q)?a*p/q:Rr+2].filter(v=>v!==Rr),
    e:`Ley de senos extendida: a/sen A = 2R → ${a}/(${FS(p,q)}) = 2R → R = ${N(Rr)}.`}});

// ---------- tri.u11 · Circunferencia trigonométrica y funciones
const IVc=(a,b)=>`[${N(a)}; ${N(b)}]`;
add("tri.u11",1,"Rango de a + b·sen x",R=>{const a=R.i(-5,8), b=R.i(2,7)*R.pick([1,-1]), f=R.pick(["sen","cos"]), lo=a-Math.abs(b), hi=a+Math.abs(b);
  return {q:`Halla el rango de f(x) = ${N(a)} ${b<0?"−":"+"} ${Math.abs(b)} ${f} x.`.replace(/^Halla el rango de f\(x\) = 0 \+ /,"Halla el rango de f(x) = ").replace("= 0 − ","= −"),c:IVc(lo,hi),w:[IVc(-Math.abs(b),Math.abs(b)),IVc(a-1,a+1),`⟨${N(lo)}; ${N(hi)}⟩`,IVc(a,hi),IVc(lo-1,hi+1)].filter(z=>z!==IVc(lo,hi)),
    e:`−1 ≤ ${f} x ≤ 1 → ${N(-Math.abs(b))} ≤ ${N(b)} ${f} x ≤ ${Math.abs(b)} → ${N(lo)} ≤ f(x) ≤ ${N(hi)}. Rango: ${IVc(lo,hi)}.`}});
add("tri.u11",2,"Periodo",R=>{const f=R.pick(["sen","cos","tan","sen","cos"]), b=R.i(2,8), a=R.i(1,5), c=R.i(0,4); const T=f==="tan"?PI(1,b):PI(2,b);
  return {q:`Halla el periodo de f(x) = ${a===1?"":a+" "}${f}(${b}x${c?" + "+c:""}).`,c:T,w:[f==="tan"?PI(2,b):PI(1,b),PI(2*b),PI(2,a),PI(b,2),PI(2,b+c||b+1)].filter(z=>z!==T),e:`Para ${f==="tan"?"tangente: T = π/|b|":"seno y coseno: T = 2π/|b|"} con b = ${b}: T = ${T}. (La amplitud y el desfase no cambian el periodo.)`}});
add("tri.u11",3,"Máximo de a·sen x + b·cos x",R=>{const [a,b,c]=tri(R,41), k=R.i(-6,8), t=R.i(0,2), sw=R.coin(), A=sw?a:b, B=sw?b:a;
  const [nom,v]=[["el valor máximo",c+k],["el valor mínimo",k-c],["la suma del máximo y el mínimo",2*k]][t];
  return {q:`Halla ${nom} de E = ${A} sen x + ${B} cos x ${k<0?"−":"+"} ${Math.abs(k)}.`.replace(" + 0.","."),n:v,w:[A+B+k,k+c,k-c,2*k,A+B-k,c].filter(y=>y!==v),e:`a sen x + b cos x varía entre −√(a² + b²) y √(a² + b²) = ±√(${A*A} + ${B*B}) = ±${c}. Máximo ${N(c+k)}, mínimo ${N(k-c)}.`}});
add("tri.u11",3,"Rango con seno al cuadrado",R=>{const a=R.i(2,6), b=R.i(-5,5), f=R.pick(["sen","cos"]);
  return {q:`Halla el rango de f(x) = ${a}${f}²x ${b<0?"−":"+"} ${Math.abs(b)}.`.replace(" + 0.","."),c:IVc(b,a+b),w:[IVc(b-a,a+b),IVc(-a,a),`⟨${N(b)}; ${N(a+b)}⟩`,IVc(b,a),IVc(b-1,a+b)].filter(z=>z!==IVc(b,a+b)),
    e:`0 ≤ ${f}²x ≤ 1 → 0 ≤ ${a}${f}²x ≤ ${a} → ${N(b)} ≤ f(x) ≤ ${N(a+b)}.`}});
add("tri.u11",4,"Rango en un intervalo",R=>{const T=[0,30,60,90,120,150,180,210,240,270,300,330,360], i=R.i(0,10), j=R.i(i+1,Math.min(12,i+6)), A=T[i], B=T[j], a=R.i(2,4), b=R.i(-3,3);
  let lo=Infinity, hi=-Infinity; for(let g=A;g<=B;g++){const s=Math.sin(g*Math.PI/180); lo=Math.min(lo,s); hi=Math.max(hi,s)}
  const ex=x=>{const v=val("sen",Math.round(x*1)%360); return v};
  // valores exactos: extremos en A, B, 90 o 270
  const cand=[A,B,...[90,270].filter(g=>g>=A&&g<=B)].map(g=>val("sen",g)), num=v=>v[0]*Math.sqrt(v[2])/v[1];
  const vmin=cand.reduce((m,v)=>num(v)<num(m)?v:m), vmax=cand.reduce((m,v)=>num(v)>num(m)?v:m);
  if(vmin[2]!==1||vmax[2]!==1) return null; const L=FS(a*vmin[0]+b*vmin[1],vmin[1]), U=FS(a*vmax[0]+b*vmax[1],vmax[1]);
  const c=`[${L}; ${U}]`;
  return {q:`Si θ ∈ [${A}°; ${B}°], halla el rango de E = ${a} sen θ ${b<0?"−":"+"} ${Math.abs(b)}.`.replace(" + 0.","."),c,w:[`[${N(b-a)}; ${N(b+a)}]`,`⟨${L}; ${U}⟩`,`[${FS(vmin[0],vmin[1])}; ${FS(vmax[0],vmax[1])}]`,`[${FS(a*vmin[0]+b*vmin[1],vmin[1])}; ${N(b+a)}]`,`[${N(b)}; ${U}]`].filter(z=>z!==c),
    e:`En [${A}°; ${B}°], sen θ va de ${VS(vmin)} a ${VS(vmax)} (mira la circunferencia trigonométrica${[90,270].some(g=>g>=A&&g<=B)?"; el intervalo incluye "+[90,270].filter(g=>g>=A&&g<=B).join("° y ")+"°":""}). Multiplica por ${a} y suma ${N(b)}: ${c}.`}});

// ---------- tri.u12 · Funciones trigonométricas inversas
const ARC=[["arcsen(1/2)",[1,6]],["arcsen(√2/2)",[1,4]],["arcsen(√3/2)",[1,3]],["arccos(1/2)",[1,3]],["arccos(0)",[1,2]],["arctan(1)",[1,4]],["arctan(√3)",[1,3]],["arctan(√3/3)",[1,6]],["arcsen(−1/2)",[-1,6]],["arccos(−1/2)",[2,3]],["arctan(−1)",[-1,4]],["arccos(−√2/2)",[3,4]],["arcsen(1)",[1,2]],["arccos(√3/2)",[1,6]]];
add("tri.u12",1,"Valores de funciones inversas",R=>{const [a,b]=R.ch(ARC,2), sg=R.pick([1,-1]); const [n,d]=fr(a[1][0]*b[1][1]+sg*b[1][0]*a[1][1],a[1][1]*b[1][1]);
  const [m1,d1]=fr(a[1][0]*b[1][1]-sg*b[1][0]*a[1][1],a[1][1]*b[1][1]);
  return {q:`Calcula ${a[0]} ${sg>0?"+":"−"} ${b[0]}.`,c:PI(n,d),w:[PI(m1,d1),PI(n,2*d),PI(n+1,d),PI(1,2),PI(2,3),PI(n,d+1)].filter(z=>z!==PI(n,d)),e:`${a[0]} = ${PI(...a[1])}; ${b[0]} = ${PI(...b[1])}. Resultado: ${PI(n,d)}.`}});
add("tri.u12",2,"Razón de una función inversa",R=>{const [a,b,c]=tri(R,41), sw=R.coin(), p=sw?a:b, q=sw?b:a, t=R.i(0,3);
  const [ex,v,exp]=[[`sen(arccos ${FS(q,c)})`,FS(p,c),`θ = arccos ${FS(q,c)}: adyacente ${q}, hipotenusa ${c}, opuesto ${p}`],[`tan(arcsen ${FS(p,c)})`,FS(p,q),`θ = arcsen ${FS(p,c)}: opuesto ${p}, hipotenusa ${c}, adyacente ${q}`],[`cos(arctan ${FS(p,q)})`,FS(q,c),`θ = arctan ${FS(p,q)}: opuesto ${p}, adyacente ${q}, hipotenusa ${c}`],[`sec(arcsen ${FS(p,c)})`,FS(c,q),`θ = arcsen ${FS(p,c)}: opuesto ${p}, hipotenusa ${c}, adyacente ${q}`]][t];
  return {q:`Calcula ${ex}.`,c:v,w:[FS(p,c),FS(q,c),FS(p,q),FS(q,p),FS(c,p),FS(c,q)].filter(z=>z!==v),e:`${exp}. ${ex} = ${v}.`}});
add("tri.u12",3,"Tangente de una suma de arcotangentes",R=>{const ps=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[1,7],[2,1],[3,1],[4,3]], [a,b]=R.ch(ps,2); const num=[a[0]*b[1]+b[0]*a[1],a[1]*b[1]], den=[a[1]*b[1]-a[0]*b[0],a[1]*b[1]];
  if(!den[0]) return null; const [n,d]=fr(num[0],den[0]);
  return {q:`Calcula tan(arctan ${FS(...a)} + arctan ${FS(...b)}).`,c:FS(n,d),w:[FS(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),FS(num[0],a[1]*b[1]+a[0]*b[0]),FS(-n,d),FS(d,n),FS(a[0]*b[0],a[1]*b[1])].filter(z=>z!==FS(n,d)),
    e:`tan(α + β) = (tan α + tan β)/(1 − tan α tan β) = (${FS(...a)} + ${FS(...b)})/(1 − ${FS(a[0]*b[0],a[1]*b[1])}) = (${FS(...fr(num[0],num[1]))}) ÷ (${FS(...fr(den[0],den[1]))}) = ${FS(n,d)}.`}});
add("tri.u12",4,"Suma de arcotangentes",R=>{const [a,b,v]=R.pick([[[1,2],[1,3],[1,4]],[[1,4],[3,5],[1,4]],[[1,5],[2,3],[1,4]],[[1,7],[3,4],[1,4]],[[2,1],[3,1],[3,4]],[[3,2],[5,1],[3,4]],[[4,3],[7,1],[3,4]],[[1,2],[1,3],[1,4]]]);
  return {q:`Calcula arctan ${FS(...a)} + arctan ${FS(...b)}.`,c:PI(...v),w:[PI(1,4),PI(3,4),PI(1,3),PI(1,2),PI(2,3),PI(1,6)].filter(z=>z!==PI(...v)),
    e:`tan(α + β) = (${FS(...a)} + ${FS(...b)})/(1 − ${FS(a[0]*b[0],a[1]*b[1])}) = ${v[0]===1?"1":"−1"}. Como ambos arcos son positivos, la suma está entre 0 y π${v[0]===1?" y es menor que π/2":" y pasa de π/2"}: ${PI(...v)}.`}});
add("tri.u12",3,"Dominio de arcoseno",R=>{const a=R.i(2,5), b=R.i(-4,6), f=R.pick(["arcsen","arccos"]);
  return {q:`Halla el dominio de f(x) = ${f}(${a}x ${b<0?"+":"−"} ${Math.abs(b)}).`.replace(" − 0)",")"),c:`[${FS(b-1,a)}; ${FS(b+1,a)}]`,w:[`[−1; 1]`,`[${FS(-1-b,a)}; ${FS(1-b,a)}]`,`⟨${FS(b-1,a)}; ${FS(b+1,a)}⟩`,`[${N(b-1)}; ${N(b+1)}]`,`[${FS(b-1,a)}; ${FS(b+1,a)}⟩`],
    e:`El argumento de ${f} debe estar en [−1; 1]: −1 ≤ ${a}x ${b<0?"+":"−"} ${Math.abs(b)} ≤ 1 → ${N(b-1)} ≤ ${a}x ≤ ${N(b+1)} → ${FS(b-1,a)} ≤ x ≤ ${FS(b+1,a)}.`}});
});
