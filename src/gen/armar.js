// Ruta 1250 · arma las preguntas generadas (ver gen/base.js). Deja GENM = [{id,c,u,d,t,q,o,a,e}].
const GENM=(function(){
  const VAR_META=24;                        // ≈ preguntas por unidad (3 coronas de práctica + Leyenda)
  const gcd=(a,b)=>{a=Math.abs(a); b=Math.abs(b); while(b){[a,b]=[b,a%b]} return a||1};
  const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
  const h32=s=>{let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619)} return h>>>0};
  function mkR(seed){let s=seed||1;
    const r=()=>{s^=s<<13; s>>>=0; s^=s>>>17; s^=s<<5; s>>>=0; return s/4294967296};
    for(let i=0;i<5;i++) r();
    const R={r,
      i:(a,b)=>a+Math.floor(r()*(b-a+1)),
      pick:a=>a[Math.floor(r()*a.length)],
      coin:(p=.5)=>r()<p,
      sh:a=>{a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]} return a},
      sg:()=>r()<.5?-1:1};
    R.ch=(a,k)=>R.sh(a).slice(0,k);
    return R}
  const MENOS="−";
  // número con coma decimal y signo menos tipográfico
  function N(x){if(typeof x!=="number"||!isFinite(x)) return String(x); let v=Math.round(x*1e6)/1e6; const neg=v<0; v=Math.abs(v);
    let s=Number.isInteger(v)?String(v):String(Math.round(v*1000)/1000).replace(".",",");
    if(Number.isInteger(v)&&v>=10000) s=s.replace(/\B(?=(\d{3})+(?!\d))/g," ");
    return (neg?MENOS:"")+s}
  const fr=(n,d)=>{if(d<0){n=-n; d=-d} const g=gcd(n,d); return [n/g,d/g]};
  const FS=(n,d=1)=>{[n,d]=fr(n,d); return d===1?N(n):(n<0?MENOS:"")+Math.abs(n)+"/"+d};
  // a√b simplificado (b sin cuadrados)
  function RAD(a,b){if(b===1) return N(a); let k=1; for(let i=2;i*i<=b;i++) while(b%(i*i)===0){b/=i*i; k*=i} a*=k; if(b===1) return N(a);
    return (a===1?"":a===-1?MENOS:N(a))+"√"+b}
  // k·π con k racional: "3π", "π/4", "5π/6"
  function PI(n,d=1){[n,d]=fr(n,d); if(n===0) return "0"; const s=n<0?MENOS:"", m=Math.abs(n);
    return s+(m===1?"":m)+"π"+(d===1?"":"/"+d)}
  const fact=n=>n<=1?1:n*fact(n-1);
  const comb=(n,k)=>k<0||k>n?0:Math.round(fact(n)/(fact(k)*fact(n-k)));
  const perm=(n,k)=>Math.round(fact(n)/fact(n-k));
  const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]];
  const T={};
  const add=(u,d,t,f,v)=>(T[u]=T[u]||[]).push({d,t,f,v});
  const H={add,N,FS,fr,gcd,lcm,RAD,PI,fact,comb,perm,TRI,MENOS};
  GENT.forEach(fn=>fn(H));

  // completa hasta 4 incorrectas sin repetir; si faltan, prueba valores cercanos
  function armar(R,x){const f=x.f||N, s=x.s||"";
    const corr=x.c!==undefined?String(x.c):f(x.n);
    const ws=[], vis=new Set([corr]);
    const meter=w=>{if(w===undefined||w===null) return; const t=typeof w==="number"?(isFinite(w)?f(w):null):String(w); if(t===null||vis.has(t)) return; vis.add(t); ws.push(t)};
    (x.w||[]).forEach(meter);
    if(ws.length<4&&x.n!==undefined&&typeof x.n==="number"){const n=x.n, paso=x.paso||(Number.isInteger(n)?1:Math.max(.1,Math.abs(n)/10));
      [1,-1,2,-2,3,-3,4,5,-4,6].forEach(k=>{if(ws.length<4){const v=n+k*paso; if(!(x.pos&&v<=0)) meter(v)}})}
    if(ws.length<4) return null;
    const malas=ws.slice(0,4), a=R.i(0,4), o=malas.slice(); o.splice(a,0,corr);
    return {o:o.map(t=>t+s),a}}

  const out=[], LET="abcdefghij";
  Object.keys(T).forEach(u=>{const ts=T[u], nv=Math.max(4,Math.ceil(VAR_META/ts.length));
    ts.forEach((tp,j)=>{const vis=new Set(); let k=0;
      for(let s=1;s<=80&&k<(tp.v||nv);s++){const R=mkR(h32(u+"|"+j+"|"+s)); let x=null;
        try{x=tp.f(R)}catch(e){x=null}
        if(!x||vis.has(x.q)) continue; const o=armar(R,x); if(!o) continue;
        vis.add(x.q); k++;
        out.push({id:"G"+u+"-"+LET[j]+k,c:u.split(".")[0],u,d:tp.d,t:tp.t,q:x.q,o:o.o,a:o.a,e:x.e})}})});
  return out})();
