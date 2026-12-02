// usage: node test.js [ta/|hubs/] [fromIndex]
const {chromium}=require('playwright');const L=process.argv[2]||'';const FROM=+(process.argv[3]||772);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts/,r=>r.abort());
 await p.goto('file:///home/user/Neuro/'+L+'index.html');await p.waitForTimeout(800);
 const r=await p.evaluate(()=>({n:ORDER.length,cases:CASES.length,
  badLinks:ORDER.flatMap(m=>(m.links||[]).filter(t=>!find(t)).map(t=>m.t+' -> '+t)).slice(0,10),
  badTools:ORDER.flatMap(m=>(m.tools||[]).filter(c=>m.type!=='A'&&!PR[c]).map(c=>m.t+' -> '+c)).slice(0,10),
  badPlan:Object.entries(PLAN).flatMap(([t,c])=>String(c||'').split(' ').filter(x=>x&&!PR[x]).map(x=>t+' -> '+x)).slice(0,10),
  noDesign:ORDER.filter(m=>m.type==='P'&&!PDESIGN[m.code]).map(m=>m.t),noMMP:ORDER.filter(m=>m.type==='P'&&!MM_P[m.code]).map(m=>m.t),
  noDwhy:ORDER.filter(m=>m.type==='D'&&!DWHY[m.sid]).map(m=>m.t),noDeep:ORDER.filter(m=>(m.type==='P'&&!DEEP[m.code])||(m.type==='D'&&!DEEP['d_'+m.sid])).map(m=>m.t).slice(0,10),
  noSimple:ORDER.filter(m=>!(m.simple||SIMPLE[m.t])).map(m=>m.t).slice(0,10),
  navBad:NAV_P.flatMap(x=>[...String(x.l).split(';').filter(t=>!find(t)).map(t=>x.id+' map '+t),...String(x.p).split(';').filter(c=>!PR[c]).map(c=>x.id+' code '+c)]),
  learnBad:typeof learnItem=='function'?LEARN.flatMap(s=>s.items).filter(x=>!learnItem(x)):[],
  ids:ORDER.map(m=>m.id)}));
 const ids=r.ids.slice(FROM);delete r.ids;console.log(JSON.stringify(r));const ov=[];
 for(const id of ids){await p.evaluate(h=>location.hash=h,id);await p.waitForTimeout(150);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))ov.push(id)}
 for(const h of ['today','play','review','safeplace','familylab','navigator','iceberg','struggles','library','toolkit']){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(300);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))ov.push(h)}
 for(const id of NAVIDS=await p.evaluate(()=>NAV_P.map(x=>x.id))){await p.evaluate(h=>location.hash='nav-'+h,id);await p.waitForTimeout(80)}
 console.log('visited',ids.length,'new pages; overflow',JSON.stringify(ov));console.log(errs.slice(0,5).join('\n')||'no errors');await b.close()})();
