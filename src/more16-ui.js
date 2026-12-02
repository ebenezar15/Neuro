// ===== MIRROR LAB (#mirrorlab): brain growth, serve and return, mimetic triangle, message-to-belief, embrace check =====
Object.assign(UI,{mlT:'Mirror Lab',mlSub:'See how children are wired by what they see and feel, and how God designed us to be embraced.',
 mlTabs:'Brain from birth;Serve and return;Wanting what others want;Messages become beliefs;Designed to be embraced',
 mlBrainH:'Slide through the ages. Connections grow fast, then the brain keeps what is used and prunes the rest.',mlAge:'Age',mlConn:'Connections',
 mlAges:'0|Newborn: senses and faces. Being held, fed and soothed teaches the body "I am safe".;1|Babies copy faces and sounds. Serve-and-return play wires language and calm.;3|Connections peak. Big feelings and small brakes mean children need co-regulation, not punishment.;6|The thinking brain grows. Children copy how adults handle anger, fear and faith.;11|Pruning begins in earnest: "use it or lose it". Habits and friendships shape the brain.;15|Teen brains are remodelled. Peers and screens become powerful models.;20|The planning brain is still finishing. Mentors and community matter.;25|The adult brain stays changeable: new models and practices keep rewiring it.',
 mlSRH:'A baby "serves" a look or sound. Watch what happens with a responsive face, and with a still face.',mlResp:'Responsive face',mlStill:'Still face',mlRepair:'Repair',mlStress:'Baby\'s stress',
 mlSRSay:'Responsive: the baby serves, the adult returns, the baby relaxes and learns "my signals work".;Still face: the baby smiles, reaches, then cries, and finally turns away and goes quiet.;Repair: the adult comes back warmly, stress settles and trust is restored.',
 mlTriH:'We learn what to want by watching others want it. Pick a situation.',mlMe:'Me',mlModel:'Model',mlObj:'Desire',
 mlTri:'Two siblings|Sister|The toy she just picked up;Social media|Influencer|Their body, clothes and holidays;At work|Colleague|The promotion and praise;At church|Another leader|The bigger ministry',
 mlRival:'Rivalry grows: the more the model wants it, the more I want it, and we become rivals.',mlChrist:'Take Christ as my model',mlChristSay:'With Christ as my model, I want what He wants: to love, give and trust the Father. Rivalry turns into generosity.',
 mlMsgH:'Tap a message a child might hear. Watch how a child\'s mind turns it into a belief, then speak God\'s truth.',mlTruth:'Speak God\'s truth',mlMind:'A child\'s mind',
 mlMsgs:'"Why can\'t you be like your brother?"|I am not good enough|"I knit you together" (Psalm 139:13);Parent always on the phone|I am not important|"I have graven thee upon the palms of my hands" (Isaiah 49:16);Only praised for marks|I am only loved when I succeed|"This is my beloved Son" (Matthew 3:17);Shouted at for crying|My feelings are a burden|"Jesus wept" (John 11:35);Never hugged or held|I am not lovable|"I have loved thee with an everlasting love" (Jeremiah 31:3);Blamed for family problems|I am the problem|"There is no condemnation" (Romans 8:1)',
 mlEmbH:'Rate each from 1 to 5: what you received as a child, and what your child (or someone you care for) receives now.',mlEmb:'Seen|Noticed and known for who I am;Safe|Protected from harm and fear;Soothed|Comforted when upset;Valued|Worth more than what I do;Delighted in|Enjoyed, with a face that lights up',
 mlThen:'Me as a child',mlNow:'My child now',mlEmbLow:'Grow this first:'});
const mlL=k=>String(UI[k]).split(';'),mlR=k=>mlL(k).map(x=>x.split('|'));
let ML_TAB=0;
function viewMirrorLab(){const tabs=mlL('mlTabs');
 app().innerHTML=`<div class="wrap fade"><div class="page-h"><p class="eyebrow">${esc(UI.playT)}</p><h1>${esc(UI.mlT)}</h1><p>${esc(UI.mlSub)}</p></div>
 <div class="chips sp-tabs" role="tablist">${tabs.map((t,i)=>`<button class="pill${i===ML_TAB?' on':''}" role="tab" aria-selected="${i===ML_TAB}" data-mlt="${i}"><span class="mono">${i+1}</span> ${esc(t)}</button>`).join('')}</div>
 <div class="panel sp-stage" id="mlstage"></div>
 <div class="chips" style="margin-top:12px">${linkTitles('Mimesis: We Become What We Behold;Wired From Birth: How Relationships Build a Baby\'s Brain;Mimetic Desire: Wanting What Others Want;"I Am Not" Beliefs: How Children Absorb Identity;Designed to Be Embraced: Seen, Safe, Soothed, Valued and Delighted In')}</div></div>`;
 $$('[data-mlt]').forEach(b=>b.onclick=()=>{ML_TAB=+b.dataset.mlt;viewMirrorLab()});
 [mlBrain,mlServe,mlTriangle,mlMessages,mlEmbrace][ML_TAB]($('#mlstage'));addSimple(UI.mlSub)}

// 1) synapse density across life: rises to a peak in early childhood, then pruned
function mlBrain(el){const A=mlR('mlAges');let a=store.get('ml-age',1);const dens=x=>x<=3?.15+.85*(1-Math.pow(1-x/3,2)):Math.max(.55,1-.45*Math.min(1,(x-3)/17));
 const W=300,H=120,px=x=>20+x/25*(W-30),py=d=>H-10-d*(H-25),curve=[...Array(51).keys()].map(i=>{const x=i/2;return `${px(x).toFixed(1)},${py(dens(x)).toFixed(1)}`}).join(' ');
 let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;const N=[...Array(46)].map(()=>[20+rnd()*260,15+rnd()*150]);const E=[];N.forEach((p,i)=>N.forEach((q,j)=>{if(j>i){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<85)E.push([i,j,d])}}));E.sort((x,y)=>x[2]-y[2]);
 el.innerHTML=`<p class="note">${esc(UI.mlBrainH)}</p><div class="sp-split"><svg viewBox="0 0 300 180" class="ml-net" aria-hidden="true">${E.map(([i,j],k)=>`<line x1="${N[i][0].toFixed(0)}" y1="${N[i][1].toFixed(0)}" x2="${N[j][0].toFixed(0)}" y2="${N[j][1].toFixed(0)}" data-k="${k}"/>`).join('')}${N.map(([x,y],i)=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i%6?3:4.5}"/>`).join('')}</svg>
 <div><svg viewBox="0 0 ${W} ${H}" class="ml-curve" aria-hidden="true"><polyline points="${curve}" class="ml-cl"/><line id="mlmark" y1="8" y2="${H-10}" class="ml-mk"/><circle id="mldot" r="5" class="ml-dot"/><text x="20" y="${H}" class="ml-ax">0</text><text x="${W-14}" y="${H}" class="ml-ax">25</text><text x="22" y="12" class="ml-ax">${esc(UI.mlConn)}</text></svg>
 <input type="range" min="0" max="25" value="${a}" id="mlage" class="fl-range" aria-label="${esc(UI.mlAge)}"><div class="fl-card" id="mlinfo"></div></div></div>`;
 const lines=$$('.ml-net line',el),draw=()=>{const d=dens(a),show=Math.round(lines.length*d);lines.forEach((l,k)=>l.classList.toggle('on',k<show));$('#mlmark').setAttribute('x1',px(a));$('#mlmark').setAttribute('x2',px(a));$('#mldot').setAttribute('cx',px(a));$('#mldot').setAttribute('cy',py(d));
  const row=A.filter(r=>+r[0]<=a).pop()||A[0];$('#mlinfo').innerHTML=`<h3>${esc(UI.mlAge)} ${a}</h3><p>${esc(row[1])}</p>`};
 $('#mlage').oninput=e=>{a=+e.target.value;store.set('ml-age',a);draw()};draw()}

// 2) serve and return: responsive, still face, repair
function mlServe(el){const say=mlL('mlSRSay');let mode=0,T=null;
 el.innerHTML=`<p class="note">${esc(UI.mlSRH)}</p><svg viewBox="0 0 320 170" class="ml-sr" id="mlsr" aria-hidden="true">
 <g class="ml-adult"><circle cx="70" cy="70" r="38" class="ml-face"/><circle cx="57" cy="62" r="4" class="ml-eye"/><circle cx="83" cy="62" r="4" class="ml-eye"/><path id="mlam" d="M55 84Q70 96 85 84" class="ml-mouth"/></g>
 <g class="ml-baby"><circle cx="250" cy="82" r="28" class="ml-face b"/><circle cx="241" cy="77" r="3" class="ml-eye"/><circle cx="259" cy="77" r="3" class="ml-eye"/><path id="mlbm" d="M241 91Q250 98 259 91" class="ml-mouth"/><path id="mltear" d="M262 84q3 6 0 9q-3-3 0-9" class="ml-tear"/></g>
 <circle id="mlball" cx="215" cy="70" r="7" class="ml-ball"/><text x="70" y="128" text-anchor="middle" class="ml-lbl">Parent</text><text x="250" y="128" text-anchor="middle" class="ml-lbl">Baby</text>
 <rect x="20" y="146" width="280" height="10" rx="5" class="ml-bar-bg"/><rect id="mlstress" x="20" y="146" width="40" height="10" rx="5" class="ml-bar"/><text x="20" y="142" class="ml-ax">${esc(UI.mlStress)}</text></svg>
 <div class="chips" style="justify-content:center">${[UI.mlResp,UI.mlStill,UI.mlRepair].map((t,i)=>`<button class="pill${i===0?' on':''}" data-mls="${i}">${esc(t)}</button>`).join('')}</div><p class="fl-card" id="mlsay"></p>`;
 const svg=$('#mlsr'),ball=$('#mlball'),am=$('#mlam'),bm=$('#mlbm'),tear=$('#mltear'),bar=$('#mlstress');let x=215,dir=-1,stress=.1,t=0;
 const set=m=>{mode=m;$$('[data-mls]',el).forEach((b,j)=>b.classList.toggle('on',j===m));$('#mlsay').textContent=say[m]||'';svg.dataset.m=m;am.setAttribute('d',m===1?'M55 88H85':'M55 84Q70 96 85 84')};
 const tick=()=>{if(!document.body.contains(svg)){clearInterval(T);return}t++;
  if(mode===1){x+=dir*3;if(x<215&&dir<0&&x<170){dir=1}if(x>215)dir=-1;stress=Math.min(1,stress+.01)}else{x+=dir*3.2;if(x<110)dir=1;if(x>215)dir=-1;stress=Math.max(.08,stress-(mode===2?.02:.006))}
  ball.setAttribute('cx',x.toFixed(0));bar.setAttribute('width',(280*stress).toFixed(0));bar.style.fill=stress>.6?'hsl(0 70% 55%)':stress>.35?'hsl(36 75% 50%)':'hsl(150 45% 42%)';
  bm.setAttribute('d',stress>.6?'M241 95Q250 88 259 95':stress>.35?'M242 92H258':'M241 91Q250 98 259 91');tear.style.opacity=stress>.6?1:0;svg.classList.toggle('away',mode===1&&stress>.9)};
 $$('[data-mls]',el).forEach(b=>b.onclick=()=>set(+b.dataset.mls));set(0);T=setInterval(tick,50)}

// 3) the mimetic triangle
function mlTriangle(el){const S=mlR('mlTri');let i=0,christ=false;
 const draw=()=>{const s=S[i];el.innerHTML=`<p class="note">${esc(UI.mlTriH)}</p><div class="chips">${S.map((x,j)=>`<button class="pill${j===i?' on':''}" data-mtr="${j}">${esc(x[0])}</button>`).join('')}</div>
  <svg viewBox="0 0 320 230" class="ml-tri${christ?' christ':''}" aria-hidden="true"><defs><marker id="mlar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="ml-ah"/></marker></defs>
  <line x1="70" y1="180" x2="250" y2="180" class="ml-rv"/><line x1="78" y1="168" x2="152" y2="62" class="ml-ds" marker-end="url(#mlar)"/><line x1="242" y1="168" x2="168" y2="62" class="ml-ds m" marker-end="url(#mlar)"/>
  <g class="ml-n"><circle cx="160" cy="45" r="30" class="o"/><text x="160" y="49" text-anchor="middle">${esc(UI.mlObj)}</text></g><g class="ml-n"><circle cx="65" cy="185" r="30" class="me"/><text x="65" y="189" text-anchor="middle">${esc(UI.mlMe)}</text></g><g class="ml-n"><circle cx="255" cy="185" r="30" class="md"/><text x="255" y="189" text-anchor="middle">${christ?'Christ':esc(UI.mlModel)}</text></g>
  <text x="160" y="96" text-anchor="middle" class="ml-ol">${esc(christ?'':s[2])}</text><text x="160" y="222" text-anchor="middle" class="ml-ol">${esc(christ?'':s[1])}</text></svg>
  <p class="fl-card">${esc(christ?UI.mlChristSay:UI.mlRival)}</p><div class="chips" style="justify-content:center"><button class="pill${christ?'':' on'}" id="mlchr">✝ ${esc(UI.mlChrist)}</button></div>`;
  $$('[data-mtr]',el).forEach(b=>b.onclick=()=>{i=+b.dataset.mtr;christ=false;draw()});$('#mlchr').onclick=()=>{christ=!christ;draw()}};draw()}

// 4) message -> belief -> truth
function mlMessages(el){const M=mlR('mlMsgs');let i=-1,stage=0;
 const draw=()=>{const m=M[i];el.innerHTML=`<p class="note">${esc(UI.mlMsgH)}</p><div class="ml-msgs">${M.map((x,j)=>`<button class="ml-msg${j===i?' on':''}" data-mm="${j}">${esc(x[0])}</button>`).join('')}</div>
  <div class="ml-flow${m?' go s'+stage:''}"><div class="ml-in">${m?esc(m[0]):'…'}</div><div class="ml-mind"><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M30 70C10 66 8 40 24 34C22 16 46 8 58 18C66 6 92 10 94 28C112 30 114 58 98 64C96 78 70 80 62 72C52 82 34 80 30 70Z" class="ml-head"/><circle cx="60" cy="44" r="9" class="ml-spark"/></svg><span class="mono">${esc(UI.mlMind)}</span></div>
  <div class="ml-out"><b class="ml-lie">${m?'“'+esc(m[1])+'”':''}</b><b class="ml-true">${m?esc(m[2]):''}</b></div></div>
  ${m?`<div class="chips" style="justify-content:center"><button class="pill on" id="mltr">✝ ${esc(UI.mlTruth)}</button></div>`:''}`;
  $$('[data-mm]',el).forEach(b=>b.onclick=()=>{i=+b.dataset.mm;stage=1;draw()});const t=$('#mltr');if(t)t.onclick=()=>{stage=2;$('.ml-flow',el).className='ml-flow go s2'}};draw()}

// 5) embrace radar: then vs now
function mlEmbrace(el){const N=mlR('mlEmb');let v=store.get('ml-emb',{a:N.map(()=>3),b:N.map(()=>3)});if(v.a.length!==N.length)v={a:N.map(()=>3),b:N.map(()=>3)};
 const pt=(i,f)=>{const a=(i/N.length)*2*Math.PI-Math.PI/2;return [150+100*f*Math.cos(a),130+100*f*Math.sin(a)]};const poly=arr=>arr.map((x,i)=>pt(i,x/5).map(z=>z.toFixed(1)).join(',')).join(' ');
 const draw=()=>{$('#mlrad').innerHTML=`${[1,2,3,4,5].map(k=>`<polygon points="${N.map((_,i)=>pt(i,k/5).join(',')).join(' ')}" class="sp-grid"/>`).join('')}${N.map((n,i)=>{const [x,y]=pt(i,1),[lx,ly]=pt(i,1.2);return `<line x1="150" y1="130" x2="${x}" y2="${y}" class="sp-grid"/><text x="${lx}" y="${ly+4}" text-anchor="middle" class="sp-rl">${esc(n[0])}</text>`}).join('')}<polygon points="${poly(v.a)}" class="ml-pa"/><polygon points="${poly(v.b)}" class="ml-pb"/>`;
  const lo=N.filter((_,i)=>v.b[i]===Math.min(...v.b)).map(n=>n[0]);$('#mllow').textContent=UI.mlEmbLow+' '+lo.join(', ')};
 el.innerHTML=`<p class="note">${esc(UI.mlEmbH)}</p><div class="sp-split"><div><svg viewBox="0 0 300 260" class="sp-radar" id="mlrad" role="img" aria-label="${esc(N.map(n=>n[0]).join(', '))}"></svg><p class="ml-key"><span class="ka"></span>${esc(UI.mlThen)} <span class="kb"></span>${esc(UI.mlNow)}</p></div>
 <div class="sp-rate">${N.map((n,i)=>`<div class="ml-er"><b>${esc(n[0])}</b><span class="note">${esc(n[1])}</span>${['a','b'].map(s=>`<div class="ml-row"><span class="mono">${esc(s==='a'?UI.mlThen:UI.mlNow)}</span><div class="sp-dots">${[1,2,3,4,5].map(k=>`<button class="sp-dot ${s}${v[s][i]===k?' on':''}" data-e="${i}" data-s="${s}" data-k="${k}" aria-label="${esc(n[0])} ${k}"><i style="--k:${k-1}"></i></button>`).join('')}</div></div>`).join('')}</div>`).join('')}<p class="sp-low" id="mllow"></p></div></div>`;
 $$('.sp-dot',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.e,s=b.dataset.s;v[s][i]=+b.dataset.k;store.set('ml-emb',v);$$(`.sp-dot[data-e="${i}"][data-s="${s}"]`,el).forEach(d=>d.classList.toggle('on',+d.dataset.k===v[s][i]));draw()});draw()}

Object.assign(PLAY_IC,{mirrorlab:'<circle cx="12" cy="10" r="6"/><path d="M12 16v5M9 21h6"/><path d="M10 8a2 2 0 0 1 3-1"/>'});
const _viewPlayML=viewPlay;viewPlay=function(){_viewPlayML();const g=$('#app .casegrid');if(g)g.insertAdjacentHTML('beforeend',`<a class="casecard playcard" href="#mirrorlab" style="--h:262"><span class="ac-ic">${picon('mirrorlab')}</span><b>${esc(UI.mlT)}</b><span class="note">${esc(UI.mlSub)}</span></a>`)};
PLAY_ROUTES.play=viewPlay;PLAY_ROUTES.mirrorlab=viewMirrorLab;
const _renderRouteML=renderRoute;renderRoute=function(){if(location.hash.slice(1)==='mirrorlab'){stopPractice();setNav('toolkit');viewMirrorLab();document.title=UI.mlT+' · Rewiring';return}_renderRouteML()};
const _sheetML=sheet;sheet=function(m){_sheetML(m);const ids=new Set(['Mimesis: We Become What We Behold','Mimetic Desire: Wanting What Others Want','Wired From Birth: How Relationships Build a Baby\'s Brain','"I Am Not" Beliefs: How Children Absorb Identity','Designed to Be Embraced: Seen, Safe, Soothed, Valued and Delighted In','The Still Face: When Connection Goes Missing','What Children Hear vs. What They Conclude','Mimesis That Heals vs. Mimesis That Harms','Embraced vs. Neglected vs. Smothered'].map(find).filter(Boolean));if(ids.has(m)||['iamnotsay','soundlikeparent','wantwhatothers','childcopies','neverembraced'].includes(m.sid)){const t=$('#app .sheet-h .tools');if(t&&!t.querySelector('.mllink'))t.insertAdjacentHTML('beforeend',`<a class="pill on mllink" href="#mirrorlab">▶ ${esc(UI.mlT)}</a>`)}};
