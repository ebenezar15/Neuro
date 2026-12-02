// ===== COPING COMPASS (#copinglab): four ways pain moves, trust gate, responsibility pie, heart gauge, busy mask, coping style check =====
Object.assign(UI,{cpT:'Coping Compass',cpSub:'See where your pain goes: outward, inward, away or towards others, and find the healthy way through.',
 cpTabs:'Where pain goes;Trust gate;Responsibility pie;Heart check;Behind the busyness;My coping style',
 cpDirH:'Pain has to go somewhere. Tap each direction to see what it looks like, and the healthy way.',cpPain:'Pain',
 cpDirs:'Outward|Blame others, harden the heart, attack|"It\'s your fault." Cold, critical, unforgiving.|Own my part and soften my heart with God;Inward|Blame myself, self-attack, self-sabotage|"It\'s all my fault." Guilt that never lifts.|Fair responsibility and receiving grace;Away|Numb, keep busy, stay unbothered|"I\'m fine." Always doing, never feeling.|Five minutes to feel, and lament;Towards|Please, cling, trust too fast|"Don\'t leave me." No limits, easily hurt.|Kind limits, and trust built in steps',
 cpHealthy:'The healthy way through: feel it, name it, bring it to God and safe people.',
 cpGateH:'Slide from a wall to an open field. Healthy trust is a gate with a guard.',
 cpGates:'A wall|Trusts no one. Safe from hurt, but lonely and suspicious.;A gate with a guard|Open to safe people, closed to unsafe ones. Trust grows with evidence.;An open field|Trusts everyone. Warm, but often used and hurt.',
 cpPieH:'Think of something that went wrong. Slide to show how much you believe was your fault.',cpMine:'My part',cpTheirs:'Others and circumstances',
 cpPieZones:'0|Blaming others: you may be pushing shame outward. What could your part be?;20|Healthy responsibility: you own a fair part and release the rest.;70|Self-blame: you may be carrying what is not yours. What would a fair friend say?',
 cpHeartH:'Slide to show how your heart has responded to hurt.',
 cpHearts:'Stone|Hard, cold, unbothered. Protected from pain but closed to love. Ask God for a heart of flesh (Ezekiel 36:26).;Tender and strong|Feels deeply and keeps kind boundaries, like Jesus: meek and lowly, yet firm.;Open wound|Easily hurt, absorbs everyone\'s moods, can\'t say no. Needs healing and a gate.',
 cpBusyH:'Tap each busy block to clear it. See what was hiding underneath.',cpBusyDone:'When we stop, feelings surface. That is where healing begins. Bring them to God.',
 cpBusy:'Work late|grief;Scroll the phone|loneliness;Clean the house|anger;Serve at church|feeling unseen;Plan tomorrow|fear;Watch another episode|sadness',
 cpQH:'Tap the statements that sound like you most of the time.',
 cpStyles:'Guarded;Too open;Blames others;Blames self;Numb and busy;Clings',
 cpQ:'I assume people have hidden motives|0;I keep people at a distance|0;I share personal things very quickly|1;I ignore warning signs because I want to be close|1;When things go wrong, it\'s usually someone else\'s fault|2;I rarely say sorry|2;I apologise even when it isn\'t my fault|3;I am very hard on myself|3;I keep busy so I don\'t have to think|4;I say "I\'m fine" when I\'m not|4;I panic when I\'m alone|5;I need others to make decisions for me|5',
 cpQRes:'Your strongest pattern:',cpQNone:'Tap a few statements to see your pattern.',
 cpStyleHelp:'Build trust in steps;Put a guard on the gate;Draw a responsibility pie;Be a fair witness to yourself;Five minutes to feel;Rest in God as your secure base'});
const cpL=k=>String(UI[k]).split(';'),cpR=k=>cpL(k).map(x=>x.split('|'));
let CP_TAB=0;
function viewCopingLab(){const tabs=cpL('cpTabs');
 app().innerHTML=`<div class="wrap fade"><div class="page-h"><p class="eyebrow">${esc(UI.playT)}</p><h1>${esc(UI.cpT)}</h1><p>${esc(UI.cpSub)}</p></div>
 <div class="chips sp-tabs" role="tablist">${tabs.map((t,i)=>`<button class="pill${i===CP_TAB?' on':''}" role="tab" aria-selected="${i===CP_TAB}" data-cpt="${i}"><span class="mono">${i+1}</span> ${esc(t)}</button>`).join('')}</div>
 <div class="panel sp-stage" id="cpstage"></div>
 <div class="chips" style="margin-top:12px">${linkTitles('Guarded or Wide Open: Why Some Trust Too Little and Others Too Much;Blame Outward or Blame Inward: Accusing Others vs. Attacking Yourself;Hard Heart or Bleeding Heart: Closed Off vs. Easily Wounded;Numbing the Pain: Busyness, Suppression and Staying Distracted;Who Am I Without My Armour? Identity Beneath the Coping')}</div></div>`;
 $$('[data-cpt]').forEach(b=>b.onclick=()=>{CP_TAB=+b.dataset.cpt;viewCopingLab()});
 [cpDir,cpGate,cpPie,cpHeart,cpBusy,cpQuiz][CP_TAB]($('#cpstage'));addSimple(UI.cpSub)}
const CP_H=[0,262,220,36];

function cpDir(el){const D=cpR('cpDirs'),pos=[[160,30],[160,250],[40,140],[280,140]];
 el.innerHTML=`<p class="note">${esc(UI.cpDirH)}</p><div class="sp-split"><svg viewBox="0 0 320 280" class="cp-comp" aria-hidden="true"><defs><marker id="cpa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" class="cp-ah"/></marker></defs>
 ${D.map((d,i)=>{const [x,y]=pos[i];return `<g class="cp-d" data-cd="${i}" tabindex="0" role="button" style="--h:${CP_H[i]};--i:${i}"><line x1="160" y1="140" x2="${(160+(x-160)*.62).toFixed(0)}" y2="${(140+(y-140)*.62).toFixed(0)}" marker-end="url(#cpa)"/><circle cx="${x}" cy="${y}" r="27"/><text x="${x}" y="${y+4}" text-anchor="middle">${esc(d[0])}</text></g>`}).join('')}
 <circle cx="160" cy="140" r="30" class="cp-core"/><text x="160" y="145" text-anchor="middle" class="cp-ct">${esc(UI.cpPain)}</text></svg><div class="fl-card" id="cpdinfo"></div></div><p class="sp-help">✚ ${esc(UI.cpHealthy)}</p>`;
 const show=i=>{$$('.cp-d',el).forEach((g,j)=>g.classList.toggle('on',j===i));const d=D[i];$('#cpdinfo').innerHTML=`<h3 style="--h:${CP_H[i]}">${esc(d[0])}</h3><p class="mono">${esc(d[1])}</p><p>${esc(d[2])}</p><p class="sp-help">✚ ${esc(d[3])}</p>`};
 $$('.cp-d',el).forEach(g=>{g.onclick=()=>show(+g.dataset.cd);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(+g.dataset.cd)}}});show(0)}

function cpGate(el){const G=cpR('cpGates');let v=store.get('cp-gate',50);
 el.innerHTML=`<p class="note">${esc(UI.cpGateH)}</p><svg viewBox="0 0 320 170" class="cp-gate" id="cpg" aria-hidden="true"><rect x="0" y="140" width="320" height="30" class="cp-ground"/>
 ${[...Array(8).keys()].map(i=>`<rect class="cp-brick" data-b="${i}" x="${20+i*36}" y="60" width="34" height="80" rx="2"/>`).join('')}
 <g id="cpgate"><rect x="128" y="70" width="64" height="70" rx="4" class="cp-door"/><line x1="160" y1="70" x2="160" y2="140" class="cp-dl"/></g><g id="cpguard"><circle cx="215" cy="98" r="9" class="cp-gd"/><rect x="208" y="107" width="14" height="30" rx="5" class="cp-gd"/></g>
 <g id="cppeople">${[40,80,250,290].map((x,i)=>`<g class="cp-p" style="--i:${i}"><circle cx="${x}" cy="112" r="8"/><rect x="${x-6}" y="120" width="12" height="20" rx="4"/></g>`).join('')}</g></svg>
 <input type="range" min="0" max="100" value="${v}" id="cpgr" class="fl-range" aria-label="${esc(UI.cpTabs)}"><div class="fl-ticks">${G.map(g=>`<span>${esc(g[0])}</span>`).join('')}</div><div class="fl-card" id="cpginfo"></div>`;
 const draw=()=>{const i=v<34?0:v<67?1:2,g=G[i];$('#cpginfo').innerHTML=`<h3>${esc(g[0])}</h3><p>${esc(g[1])}</p>`;
  $$('.cp-brick',el).forEach((b,k)=>{const h=v<34?80:v<67?(k===3||k===4?0:70):Math.max(0,80-(v-50)*2.4);b.setAttribute('height',h);b.setAttribute('y',140-h);b.style.opacity=h?1:0});
  $('#cpgate').style.opacity=i===1?1:0;$('#cpguard').style.opacity=i===1?1:0;$('#cppeople').dataset.z=i};
 $('#cpgr').oninput=e=>{v=+e.target.value;store.set('cp-gate',v);draw()};draw()}

function cpPie(el){const Z=cpR('cpPieZones');let v=store.get('cp-pie',30);
 el.innerHTML=`<p class="note">${esc(UI.cpPieH)}</p><div class="sp-split"><svg viewBox="-60 -60 120 120" class="cp-pie" aria-hidden="true"><circle r="50" class="cp-pt"/><path id="cpslice" class="cp-pm"/><circle r="22" class="cp-ph"/><text id="cppct" y="5" text-anchor="middle" class="cp-pp">0%</text></svg>
 <div><input type="range" min="0" max="100" value="${v}" id="cppr" class="fl-range" aria-label="${esc(UI.cpMine)}"><p class="ml-key"><span class="kb"></span>${esc(UI.cpMine)} <span class="kt"></span>${esc(UI.cpTheirs)}</p><div class="fl-card" id="cppinfo"></div></div></div>`;
 const draw=()=>{const a=v/100*2*Math.PI,x=50*Math.sin(a),y=-50*Math.cos(a);$('#cpslice').setAttribute('d',v>=100?'M0 -50A50 50 0 1 1 -0.01 -50Z':v<=0?'':`M0 0L0 -50A50 50 0 ${v>50?1:0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`);$('#cppct').textContent=v+'%';
  const z=Z.filter(r=>v>=+r[0]).pop();$('#cppinfo').innerHTML=`<p>${esc(z[1])}</p>`;$('#cpslice').dataset.z=Z.indexOf(z)};
 $('#cppr').oninput=e=>{v=+e.target.value;store.set('cp-pie',v);draw()};draw()}

function cpHeart(el){const H=cpR('cpHearts');let v=store.get('cp-heart',50);
 el.innerHTML=`<p class="note">${esc(UI.cpHeartH)}</p><div class="sp-split"><svg viewBox="0 0 200 180" class="cp-heart" id="cph" aria-hidden="true"><path d="M100 165S15 110 15 55A42 42 0 0 1 100 35a42 42 0 0 1 85 20c0 55-85 110-85 110z" class="cp-hs"/><g class="cp-cracks"><path d="M100 40l-12 30 16 18-10 28"/><path d="M60 60l18 14"/><path d="M140 70l-16 10"/></g><g class="cp-drops"><path d="M98 150q4 10 0 14q-4-4 0-14"/><path d="M80 138q3 8 0 11q-3-3 0-11"/></g><g class="cp-shine"><path d="M55 55a30 30 0 0 1 25-18"/></g></svg>
 <div><input type="range" min="0" max="100" value="${v}" id="cphr" class="fl-range" aria-label="${esc(UI.cpTabs)}"><div class="fl-ticks">${H.map(h=>`<span>${esc(h[0])}</span>`).join('')}</div><div class="fl-card" id="cphinfo"></div></div></div>`;
 const draw=()=>{const i=v<34?0:v<67?1:2;$('#cph').dataset.z=i;$('#cphinfo').innerHTML=`<h3>${esc(H[i][0])}</h3><p>${esc(H[i][1])}</p>`};
 $('#cphr').oninput=e=>{v=+e.target.value;store.set('cp-heart',v);draw()};draw()}

function cpBusy(el){const B=cpR('cpBusy');let gone=new Set();
 el.innerHTML=`<p class="note">${esc(UI.cpBusyH)}</p><div class="cp-busy">${B.map((b,i)=>`<div class="cp-cell" style="--i:${i}"><span class="cp-feel">${esc(b[1])}</span><button class="cp-block" data-bk="${i}">${esc(b[0])}</button></div>`).join('')}</div><p class="fl-card" id="cpbdone" hidden>${esc(UI.cpBusyDone)}</p>`;
 $$('.cp-block',el).forEach(b=>b.onclick=()=>{gone.add(b.dataset.bk);b.classList.add('gone');if(gone.size===B.length)$('#cpbdone').hidden=false})}

function cpQuiz(el){const Q=cpR('cpQ'),S=cpL('cpStyles'),Hp=cpL('cpStyleHelp');let on=new Set(store.get('cp-quiz',[]));
 el.innerHTML=`<p class="note">${esc(UI.cpQH)}</p><div class="fl-bars" id="cpbars"></div><p class="fl-res" id="cpres"></p><div class="fl-qs">${Q.map((q,i)=>`<button class="fl-qb${on.has(i)?' on':''}" data-cq="${i}" aria-pressed="${on.has(i)}">${esc(q[0])}</button>`).join('')}</div>`;
 const hu=[220,36,0,262,176,300];const draw=()=>{const c=S.map(()=>0);on.forEach(i=>c[+Q[i][1]]++);const mx=Math.max(1,...c);$('#cpbars').innerHTML=S.map((s,i)=>`<div class="fl-bar" style="--h:${hu[i]};--f:${c[i]/mx}"><span>${esc(s)}</span><i><b></b></i><em>${c[i]}</em></div>`).join('');
  const best=c.indexOf(Math.max(...c));$('#cpres').innerHTML=on.size?`${esc(UI.cpQRes)} <b>${esc(S[best])}</b> · ✚ ${esc(Hp[best]||'')}`:esc(UI.cpQNone)};
 $$('.fl-qb',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.cq;on.has(i)?on.delete(i):on.add(i);b.classList.toggle('on');b.setAttribute('aria-pressed',on.has(i));store.set('cp-quiz',[...on]);draw()});draw()}

Object.assign(PLAY_IC,{copinglab:'<circle cx="12" cy="12" r="9"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M14.5 9.5l-1.5 4-4 1.5 1.5-4z"/>'});
const _viewPlayCP=viewPlay;viewPlay=function(){_viewPlayCP();const g=$('#app .casegrid');if(g)g.insertAdjacentHTML('beforeend',`<a class="casecard playcard" href="#copinglab" style="--h:0"><span class="ac-ic">${picon('copinglab')}</span><b>${esc(UI.cpT)}</b><span class="note">${esc(UI.cpSub)}</span></a>`)};
PLAY_ROUTES.play=viewPlay;PLAY_ROUTES.copinglab=viewCopingLab;
const _renderRouteCP=renderRoute;renderRoute=function(){if(location.hash.slice(1)==='copinglab'){stopPractice();setNav('toolkit');viewCopingLab();document.title=UI.cpT+' · Rewiring';return}_renderRouteCP()};
const _sheetCP=sheet;sheet=function(m){_sheetCP(m);const ids=new Set(['Guarded or Wide Open: Why Some Trust Too Little and Others Too Much','Blame Outward or Blame Inward: Accusing Others vs. Attacking Yourself','Hard Heart or Bleeding Heart: Closed Off vs. Easily Wounded','Numbing the Pain: Busyness, Suppression and Staying Distracted','Unbothered or Dependent: Shutting Down vs. Clinging','Who Am I Without My Armour? Identity Beneath the Coping','Guarded vs. Discerning vs. Wide Open','Blaming Others vs. Taking Responsibility vs. Blaming Yourself','Hard-Hearted vs. Tender-Hearted vs. Easily Wounded','Numbing vs. Feeling vs. Drowning'].map(find).filter(Boolean));if(ids.has(m)||['trustnoone','trusttooquick','blameothers','blamemyself','keepbusy','unbothered','cantcopealone'].includes(m.sid)){const t=$('#app .sheet-h .tools');if(t&&!t.querySelector('.cplink'))t.insertAdjacentHTML('beforeend',`<a class="pill on cplink" href="#copinglab">▶ ${esc(UI.cpT)}</a>`)}};
