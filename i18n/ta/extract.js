// Rebuilt extractor: finds English text leaves (by known path signatures) that have no Tamil entry yet.
// usage: node extract.js CHUNK PREFIX  -> writes i18n/ta/in/CHUNK.json and updates i18n/ta/paths.json
const {chromium}=require('playwright');const fs=require('fs');const D='/home/user/Neuro/i18n/ta/';
const [chunk,pre]=process.argv.slice(2);
const P=JSON.parse(fs.readFileSync(D+'paths.json'));const have=new Set(Object.values(P).map(p=>JSON.stringify(p)));
let TY={};const sig=p=>p.map((x,i)=>i===1?(p[0]==='ORDER'?TY[x]:'*'):x).join('/');let known;
const R0=fs.readFileSync('/home/user/Neuro/src-ta/ta-apply.js','utf8').match(/const R=\{([^}]*)\}/)[1].split(',');const R=R0;
(async()=>{const b=await chromium.launch({});
 const p=await b.newPage();await p.route(/fonts/,r=>r.abort());await p.goto('file:///home/user/Neuro/index.html');await p.waitForTimeout(800);
 const leaves=await p.evaluate(R=>{const out=[];const seen=new Set();const walk=(o,path,d)=>{if(d>9||o==null)return;if(typeof o==='string'){out.push([path,o]);return}
  if(typeof o!=='object'||seen.has(o)&&path.length>2)return;seen.add(o);if(Array.isArray(o))o.forEach((v,i)=>walk(v,path.concat(i),d+1));else for(const k of Object.keys(o)){if(k.startsWith('_'))continue;walk(o[k],path.concat(k),d+1)}};
  R.forEach(n=>{try{walk(eval(n),[n],0)}catch(e){}});return out},R);
 await b.close();
 TY={};leaves.forEach(([pa,t])=>{if(pa[0]==='ORDER'&&pa.length===3&&pa[2]==='type')TY[pa[1]]=t});known=new Set(Object.values(P).map(sig));['HUBS/*/n','HUBS/*/sub'].forEach(x=>known.add(x));if(process.env.DUMP)fs.writeFileSync('/tmp/claude-0/-home-user-Neuro/58e55141-fa9f-5f96-adf7-029973f1d666/scratchpad/leaves.json',JSON.stringify(leaves));const nw=leaves.filter(([pa,t])=>t.trim()&&/[A-Za-z]{2}/.test(t)&&known.has(sig(pa))&&!have.has(JSON.stringify(pa)));
 const o={};nw.forEach(([pa,t],i)=>{const id=pre+i+'x';P[id]=pa;o[id]=t});
 console.log('leaves',leaves.length,'new',nw.length,'chars',nw.reduce((a,x)=>a+x[1].length,0));
 const byG={};nw.forEach(([pa])=>byG[pa[0]]=(byG[pa[0]]||0)+1);console.log(JSON.stringify(byG));
 if(chunk){fs.writeFileSync(D+'in/'+chunk+'.json',JSON.stringify(o,null,1));fs.writeFileSync(D+'paths.json',JSON.stringify(P))}
})();
