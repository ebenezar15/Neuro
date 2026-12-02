// usage: node tests/mirrorlab.js [ta/|hubs/] [width] [outdir]
const {chromium}=require('playwright');const L=process.argv[2]||'';const W=+(process.argv[3]||390);const O=process.argv[4]||'/tmp';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\.g/,r=>r.abort());
 const tag=L.replace('/','')+W;await p.goto('file:///home/user/Neuro/'+L+'index.html#mirrorlab');await p.waitForTimeout(700);
 for(let i=0;i<5;i++){await p.click(`[data-mlt="${i}"]`);await p.waitForTimeout(400);
  if(i===0)await p.$eval('#mlage',e=>{e.value=3;e.dispatchEvent(new Event('input'))});
  if(i===1){await p.click('[data-mls="1"]');await p.waitForTimeout(3500)}
  if(i===2){await p.click('[data-mtr="1"]')}
  if(i===3){await p.click('[data-mm="0"]');await p.waitForTimeout(1200)}
  if(i===4){await p.click('.sp-dot[data-e="4"][data-s="b"][data-k="1"]')}
  await p.waitForTimeout(500);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errs.push('overflow '+i);
  await (await p.$('#mlstage')).screenshot({path:`${O}/ml${i}-${tag}.png`})}
 await p.click('[data-mlt="3"]');await p.click('[data-mm="1"]');await p.waitForTimeout(900);await p.click('#mltr');await p.waitForTimeout(800);await (await p.$('#mlstage')).screenshot({path:`${O}/ml3b-${tag}.png`});
 await p.goto('file:///home/user/Neuro/'+L+'index.html#play');await p.waitForTimeout(400);console.log('play link',await p.$$eval('a[href="#mirrorlab"]',x=>x.length));
 console.log(errs.join('\n')||'no errors');await b.close()})();
