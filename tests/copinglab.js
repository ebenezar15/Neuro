// usage: node tests/copinglab.js [ta/|hubs/] [width] [outdir]
const {chromium}=require('playwright');const L=process.argv[2]||'';const W=+(process.argv[3]||390);const O=process.argv[4]||'/tmp';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\.g/,r=>r.abort());
 const tag=L.replace('/','')+W,set=async(sel,v)=>p.$eval(sel,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v);
 await p.goto('file:///home/user/Neuro/'+L+'index.html#copinglab');await p.waitForTimeout(700);
 for(let i=0;i<6;i++){await p.click(`[data-cpt="${i}"]`);await p.waitForTimeout(400);
  if(i===0)await p.$eval('.cp-d[data-cd="1"]',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));if(i===1)await set('#cpgr',10);if(i===2)await set('#cppr',85);if(i===3)await set('#cphr',90);
  if(i===4){for(const k of [0,1,2])await p.click(`[data-bk="${k}"]`)}if(i===5){await p.click('[data-cq="6"]');await p.click('[data-cq="7"]')}
  await p.waitForTimeout(700);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errs.push('overflow '+i);
  await (await p.$('#cpstage')).screenshot({path:`${O}/cp${i}-${tag}.png`})}
 await p.goto('file:///home/user/Neuro/'+L+'index.html#play');await p.waitForTimeout(400);console.log('play link',await p.$$eval('a[href="#copinglab"]',x=>x.length));
 console.log(errs.join('\n')||'no errors');await b.close()})();
