// Copies the last real elevens of every side from the "live" branch into index.html: who played, how often, and where they batted.
// Run: git fetch origin live && node data/elevens.js
const fs=require('fs'),{execSync}=require('child_process'),R=require('path').resolve(__dirname,'..');
const j=JSON.parse(execSync('git show origin/live:xi.json',{cwd:R,maxBuffer:1e8})),out={};let n=0;
for(const[k,L]of Object.entries(j)){if(typeof L!='object')continue;const o={};for(const[t,M]of Object.entries(L)){const P={};M.forEach(([,,x,b],m)=>x.forEach((p,i)=>{const q=P[p]=P[p]||[0,0,0];q[0]+=i<b?i+1:Math.max(i+1,11);q[1]++;if(!m)q[2]=1}));
  const l=Object.entries(P).map(([p,q])=>[p,+(q[0]/q[1]).toFixed(1),q[1],q[2]]).sort((a,b)=>a[1]-b[1]);if(l.length>10){o[t]=l;n++}}if(Object.keys(o).length)out[k]=o}
if(n<20||!out.BBL)throw Error('the data looks wrong: '+n+' sides');
const f=R+'/index.html';let s=fs.readFileSync(f,'utf8');const line='const RX='+JSON.stringify(out)+';';
if(!/^const RX=.*;$/m.test(s))throw Error('no RX line in index.html');s=s.replace(/^const RX=.*;$/m,()=>line);fs.writeFileSync(f,s);console.log(n,'sides,',line.length>>10,'KB');
