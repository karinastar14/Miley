// Outside Claude there is no shared database yet, so the wall keeps its wishes
// and hearts in this browser only. Same small API the forum already uses.
const LocalDB=(()=>{const K='miley-wall';
 const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
 const save=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
 const subs={};
 const emit=c=>{const d=load()[c]||{};(subs[c]||[]).forEach(cb=>cb({docs:Object.entries(d).map(([id,v])=>({id,data:()=>v}))}))};
 const ref=(c,id)=>({id,set:async v=>{const d=load();(d[c]=d[c]||{})[id]=v;save(d);emit(c)}});
 return{
  collection:c=>({doc:id=>ref(c,id||Math.random().toString(36).slice(2,10)),onSnapshot:cb=>{(subs[c]=subs[c]||[]).push(cb);emit(c)}}),
  doc:p=>{const[c,id]=p.split('/');return ref(c,id)}}})();
