// Real Test cricket for 'Live start': results, dates, the championship table and matches being played now, copied from
// the `live` branch into index.html, for people whose page cannot load them itself (inside Claude, for one).
// Run: git fetch origin live && node data/tests.js
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R0=path.join(__dirname,'..'),P=path.join(R0,'index.html'),src=fs.readFileSync(P,'utf8');
const file=n=>{try{return execFileSync('git',['-C',R0,'show','origin/live:'+n+'.json'],{maxBuffer:3e7,stdio:['ignore','pipe','ignore']}).toString()}catch(e){return null}};
const ctx=new Proxy({},{get:(o,k)=>k=='measureText'?()=>({width:50}):()=>({addColorStop(){}}),set:()=>true}),els={},store={};
global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx,addEventListener(){}}),addEventListener(){}};global.scrollTo=()=>{};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};global.performance={now:()=>0};global.requestAnimationFrame=()=>0;console.warn=()=>{};
global.fetch=async u=>{const m=/\/live\/([\w-]+)\.json/.exec(u),t=m&&file(m[1]);if(!t)throw Error('not here');return{ok:true,json:async()=>JSON.parse(t),text:async()=>t}};
global.DONE=o=>{
  const at=JSON.parse(file('s_T')).at,d=new Date(at+8*36e5),h=d.getUTCHours(),mon='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d.getUTCMonth()];
  o.live.asOf=`${d.getUTCDate()} ${mon} ${d.getUTCFullYear()}, about ${h%12||12}:${String(d.getUTCMinutes()).padStart(2,'0')} ${h<12?'am':'pm'} Perth time`;
  let s=src;const put=(k,v)=>{const re=new RegExp('^const '+k+'=.*;$','m');if(!re.test(s))throw Error(k+' not found');s=s.replace(re,()=>'const '+k+'='+JSON.stringify(v)+';')};
  if(!o.cal.some(x=>x[3]!=null)||o.tab[1].length!=9||o.tab[1].some(t=>t.length!=5||t.some(n=>!Number.isFinite(n))))throw Error('the real Test data looks wrong, so nothing was changed');
  put('TCAL',o.cal);put('TTAB',o.tab);put('TLIVE',o.live);fs.writeFileSync(P,s);
  console.log(o.cal.filter(x=>x[3]!=null).length+' real results,',o.live.m.length,'being played, as of',o.live.asOf);process.exit(0)};
eval(src.split('<script>')[1].split('</script>')[0]+`
;(async()=>{const c=COMPS.findIndex((x,i)=>seaKey(i)=='T'&&x.nat);setComp(c);TLIVE.m=[];await loadSea(c,true);if(!REAL.T?.l?.length)throw Error('no real Tests found');DONE({cal:TCAL,tab:TTAB,live:{asOf:'',m:TLIVE.m}})})().catch(e=>{console.error(e.message);process.exit(1)})`);
