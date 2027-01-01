// Shows guide-LANG.json. Address: #en-listen (Android) or #en-pc-listen (Windows and Mac); #en is the start page;
// #en-show, #en-show_own, #en-show_own_listen is the interactive presentation (tours.cjs).
{
const PACKED=false; // true only in the preview, where the pictures come in bundles
const LANGS=['en','sv','ur','ar'],$=s=>document.querySelector(s),main=$('#main');
const keep={get:k=>{try{return localStorage[k]}catch{}},set:(k,v)=>{try{localStorage[k]=v}catch{}}};
const guides={},packs={};let lang,kind,G,way=0,turn=0,run=null;
const ic=(n,c='')=>`<svg class="ic ${c}" aria-hidden="true"><use href="#s-${n}"/></svg>`;
const digits=n=>lang==='ar'?String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):lang==='ur'?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):n;
const num=n=>`<span class="st">${digits(n)}</span>`;
const href=(id='')=>`#${lang}${kind==='pc'&&id?'-pc':''}${id?'-'+id:''}`;
const T=id=>G[kind][id],plain=h=>h.replace(/<[^>]+>/g,'');
const pack=async n=>(packs[n]??=fetch(n+'.json').then(r=>r.ok?r.json():{}).catch(()=>({})));
// the pictures of version 0.9 are fetched first when somebody opens them
const fill=async d=>{for(const i of d.querySelectorAll('img[data-p]:not([src])')){const p=i.dataset.p;if(!PACKED){i.src=`img/${p}.webp`;continue}const [l,k]=p.split('-'),s=(await pack(`pack-${l}-${k}`))[p];if(s)i.src=s}};
const shot=(p,alt)=>{const [n,h]=p.split(':');return `<button type="button" class="shot ${kind}" aria-label="${G.ui.big}: ${alt}"><img data-p="${lang}-${kind}-${n}" alt="${alt}"${kind==='pc'?` style="aspect-ratio:1280/${8*(h||100)}"`:n==='widget'?'':' width="780" height="1600" style="height:auto"'}></button>`};
const dev=()=>`<div class="dev" role="group" aria-label="${G.ui.which}">${['android','pc'].map(k=>`<button type="button" data-kind="${k}" aria-pressed="${k===kind}">${G.ui[k]}</button>`).join('')}</div>`;
const groups=()=>G.groups[kind].map(([n,ids,s])=>[n,ids.filter(T),s]);
const links=ids=>ids.map(i=>`<li><a href="${href(i)}">${T(i)[0]}</a></li>`).join('');
// the app's pictures; in the preview each task's pictures come in one bundle
const late=async()=>{for(const i of document.querySelectorAll('img[data-a]:not([src])')){const [n,h]=i.dataset.a.split('/'),s=(await pack(n))[h];if(s)i.src=s}};
const app=(id,i,alt='')=>(PACKED&&queueMicrotask(late),`<img ${PACKED?`data-a="show-${lang}-${id}/${G.tours[id].steps[i][0]}"`:`src="app/${G.tours[id].steps[i][0]}.webp"`} alt="${alt}" width="780" height="1600" draggable="false">`);
// the pictures of a topic for the new menus: BUNDLE/HASH
const page=(p,alt)=>(PACKED&&queueMicrotask(late),`<button type="button" class="shot new${kind==='pc'?' wd':''}" aria-label="${G.ui.big}: ${alt}"><img ${PACKED?`data-a="${p}"`:`src="app/${p.split('/')[1]}.webp"`} alt="${alt}" ${kind==='pc'?'width="1440" height="900"':'width="780" height="1600"'}></button>`);
const show=(w,t)=>`#${lang}-show${w?'_'+w:''}${t?'_'+t:''}`;
const ways=()=>{const u=G.show,m=G.modes;return `<h2>${u.modes}</h2><div class="wgrid"><ul>${m.map(([s,n,t,id],i)=>`<li><button type="button" data-way="${i}" aria-expanded="${i===way}">${ic(s)}${n}</button>${i===way?`<p>${t} <a href="${show('own',id)}">${u.see}</a></p>`:''}</li>`).join('')}</ul><div class="pho">${app(m[way][3],m[way][4],m[way][1])}</div></div>`};
const whos=()=>`<div class="whos">${G.who.map(([id,s,n])=>`<a href="${show(id)}"><img src="art/${id}.webp" alt="" width="480" height="480"><span>${ic(s)}${n}</span></a>`).join('')}</div>`;
const soon=()=>`<p class="note">${ic('light')}<span>${G.show.soon}</span></p>`;
const DEV=['android','windows','mac'];
const pics9=()=>G.feat.pic.map(([n,t,p,id])=>`<li><div class="cut"><img ${PACKED?`data-a="${p}"`:`src="app/${p.split('/')[1]}.webp"`} alt="" width="780" height="1600"></div><h3><a href="${href(id)}">${n}</a></h3><p>${t}</p></li>`).join('');
const home=()=>{const u=G.ui,s=G.show,f=G.feat;if(PACKED)queueMicrotask(late);
 main.innerHTML=`<section class="band hero"><div class="scene"></div><div class="say"><h1>${f.ui.h1}</h1><p>${f.ui.lead}</p><div class="btns"><a class="btn" href="#${lang}-get_${kind==='pc'?'windows':'android'}">${ic('download')}${G.get.title}</a><a class="btn alt" href="${show()}">${ic('play','flip')}${s.title}</a></div><p class="sm">${f.ui.small}</p></div></section>
<section class="band" id="what"><h2>${f.ui.what}</h2><ul class="feat">${pics9()}</ul></section>
<section class="band onpc"><div><h2>${f.pc[0]}</h2><p class="lead">${f.pc[1]}</p></div><img ${PACKED?`data-a="${f.pc[2]}"`:`src="app/${f.pc[2].split('/')[1]}.webp"`} alt="" width="1440" height="900"></section>
<section class="band"><h2>${f.ui.also}</h2><ul class="more9">${f.more.map(([y,n,t,id])=>`<li>${ic(y)}<div><h3><a href="${href(id)}">${n}</a></h3><p>${t}</p></div></li>`).join('')}</ul></section>
<section class="band gets"><div><h2>${G.get.band}</h2><p>${G.get.bandP}</p><p><a href="#${lang}-versions">${f.ui.all}</a></p></div><nav aria-label="${G.get.nav}">${DEV.map(d=>`<a href="#${lang}-get_${d}">${ic('download')}${G.get[d]}</a>`).join('')}</nav></section>
<section class="band" id="learn"><h2>${u.h1}</h2><p class="lead">${u.lead}</p><div class="find">${ic('find')}<label class="vh" for="q">${u.find}</label><input id="q" type="search" autocomplete="off" placeholder="${u.find}"><ul class="hits" id="hits"></ul></div>${whos()}</section>
<section class="band ways" id="ways">${ways()}</section>
<section class="band" id="all">${all()}</section>`;
 $('#q').addEventListener('input',find)};
const all=()=>`<div class="ah"><h2>${G.ui.all}</h2>${dev()}</div><div class="grps">${groups().map(([n,ids,s],i,a)=>`<div class="grp${i===a.length-1?' t':''}">${ic(s)}<h3>${n}</h3><ul>${links(ids)}</ul></div>`).join('')}</div>`;
// letters without marks, so that words are found however they are written
const flat=s=>plain(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640’‘'ʿʾ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى|ي/g,'ی').replace(/ك/g,'ک').replace(/ة/g,'ه');
const find=e=>{const q=flat(e.target.value).trim().split(/\s+/).filter(Boolean),o=$('#hits');if(!q.length){o.innerHTML='';return}
 const r=[],hit=(a,b,h,t,s)=>{a=flat(a);b=flat(b);if(q.every(w=>(a+' '+b).includes(w)))r.push([q.every(w=>a.includes(w))?0:q.some(w=>a.includes(w))?1:2,`<li><a href="${h}">${t}<small>${plain(s)}</small></a></li>`])};
 for(const [id,t] of Object.entries(G.tours))hit(t.name,t.steps.map(s=>s[2]).join(' '),show(G.who.find(w=>w[3].includes(id))[0],id),t.name,G.show.title);
 for(const [,ids] of groups())for(const i of ids){const t=T(i);hit(t[0],[t[1],...(t[2]||G.col.map(c=>c[1])),t[3]].join(' '),href(i),t[0],t[1])}
 for(const d of DEV)hit(G.get.title+' '+G.get[d],'',`#${lang}-get_${d}`,G.get.title,G.get[d]);hit(G.ver.title,[...G.feat.inside.flatMap(x=>[x[1],...x[2]]),...G.vers[0].known].join(' '),`#${lang}-versions`,G.ver.title,G.ver.lead);hit(G.get.invited,G.teach.in,`#${lang}-invited`,G.get.invited,G.teach.in);
 r.sort((x,y)=>x[0]-y[0]);o.innerHTML=r.slice(0,9).map(x=>x[1]).join('')||`<li><p>${G.ui.none}</p></li>`};
const topic=id=>{const u=G.ui,t=T(id),g=groups(),all=g.flatMap(x=>x[1]),n=all.indexOf(id),wide=innerWidth>900,tour=G.links[id],pics=t[4].filter(p=>p!=='install'),pn=(i,l)=>all[i]?`<a href="${href(all[i])}"><small>${l}</small>${T(all[i])[0]}</a>`:'';
 const body=t[2]?`<ol>${t[2].map((s,i)=>`<li>${num(i+1)}<div>${s}</div></li>`).join('')}</ol>`:`<table class="col">${G.col.map(([c,x,w])=>`<tr><td><span class="w ${c}" lang="ar" dir="rtl">${w}</span></td><td>${x}</td></tr>`).join('')}</table>`;
 main.innerHTML=`<div class="band tp"><nav class="side" aria-label="${u.topics}">${dev()}<details class="tops" ${wide?'open':''}><summary>${u.topics}</summary>${g.map(([n,ids,s])=>`<details ${ids.includes(id)?'open':''}><summary>${ic(s)}${n}</summary><ul>${links(ids).replace(`href="${href(id)}"`,`href="${href(id)}" aria-current="page"`)}</ul></details>`).join('')}</details></nav>
<article>${ic(G.sym[id])}<h1 tabindex="-1">${t[0]}</h1><p class="in">${t[1]}</p>${tour?`<div class="btns"><a class="btn" href="${show(...tour)}">${ic('play','flip')}${G.show.title}</a></div>`:''}${t[5]?'':`<p class="note">${ic('clock')}<span>${G.show.old}</span></p>`}${t[5]&&pics.length?`<div class="duo${t[5]===2?' low':''}"><div>${body}</div><div class="pcs">${pics.map(p=>page(p,t[0])).join('')}</div></div>`:body}${t[3]?`<div class="tip"><b>${u.tip}</b><p>${t[3]}</p></div>`:''}${pics.length&&!t[5]?`<details class="oldp"><summary>${G.show.pics}</summary><div class="pcs">${pics.map(p=>shot(p,t[0])).join('')}</div></details>`:''}<div class="pn">${pn(n-1,u.prev)}${pn(n+1,u.next)}</div></article></div>`;
 $('.oldp')?.addEventListener('toggle',e=>fill(e.target))};
const getPage=k=>{const O9=k==='windows'&&G.store?.older?G.store:null,S=!O9&&k==='windows'&&G.store,x=G.get,f=G.files[k],t=G.dl[k][1],q=G.qr[k],need=k==='android'?x.needA:k==='mac'?x.needM:'Windows 10, 11',file=m=>`${f.url?`<a class="btn${m?'':' alt'}" href="${f.url}">${ic('download')}${x.btn}</a>`:`<span class="btn off" role="note">${x.soon}</span>`}<p>${need} · <bdi>${f.file}</bdi> · <bdi>${f.mb} MB</bdi></p>`,list=a=>`<ol class="big">${a.map((s,i)=>`<li>${num(i+1)}<div>${s}</div></li>`).join('')}</ol>`;
 main.innerHTML=`<section class="band get"><div><h1 tabindex="-1">${x.title}</h1><nav class="dev" aria-label="${G.ui.which}">${DEV.map(d=>`<a href="#${lang}-get_${d}"${d===k?' aria-current="page"':''}>${x[d]}</a>`).join('')}</nav>${S?`<a class="badge" href="${S.url}"><img src="img/ms-${lang}.svg" alt="${S.btn}" height="56"></a><p>${S.need}</p>${S.soon?`<p>${S.soon}</p>`:''}<p>${S.only}</p>`:`${file(1)}<p>${O9?O9.only:x.only}</p>`}<p><a href="#${lang}-versions">${G.ver.title}</a></p></div>${q?`<div class="qr"><svg viewBox="0 0 ${q[0]} ${q[0]}" role="img" aria-label="QR"><path fill="#fff" d="M0 0h${q[0]}v${q[0]}H0z"/><path fill="#0e4a33" shape-rendering="crispEdges" d="${q[1]}"/></svg><p>${k==='android'?x.qrA:x.qrP}</p></div>`:''}</section>
${S?`<section class="band ways"><h2>${x.how}</h2>${list(S.steps)}<div class="tip"><b>${G.ui.tip}</b><p>${S.tip}</p></div></section>`:''}<section class="band${S?'':' ways'}"><h2>${S?S.file:x.how}</h2>${S?`<p class="wide" style="margin:14px 0 20px">${S.warn}</p>`+file():''}${list(S?t[2].slice(1):[x.first,...t[2].slice(1)])}<div class="tip"><b>${G.ui.tip}</b><p>${t[3]}</p></div></section>${O9?`<section class="band"><h2>${O9.olderT}</h2><p class="wide" style="margin:14px 0 20px">${O9.older}</p><a class="badge" href="${O9.url}"><img src="img/ms-${lang}.svg" alt="${O9.btn}" height="56"></a><p class="wide" style="margin:20px 0 0">${O9.olderTip}</p></section>`:''}`};
// the trial versions (versions.cjs): the newest open with its buttons, the older ones to read
const verPage=()=>{const x=G.ver,[a]=G.vers,f=G.feat,
 part=(k,s)=>a[k]?.length?`<div><h3>${ic(s)}${x[k]}</h3><ul>${a[k].map(t=>`<li>${t}</li>`).join('')}</ul></div>`:'',news=part('new','light')+part('fixed','tick'),
 open=DEV.some(d=>a.files[d]?.url);
 main.innerHTML=`<section class="band get one"><div><h1 tabindex="-1">${x.title}</h1><p>${x.lead}</p><p class="meta">${x.name} · ${a.date} · ${a.forT.replace(/[.۔]$/,'')}</p>${open?`<div class="btns">${DEV.map(d=>d==='windows'&&G.store&&!G.store.older?`<a class="btn" href="#${lang}-get_windows">${ic('download')}${G.get[d]}</a>`:a.files[d]?.url?`<a class="btn" href="${a.files[d].url}">${ic('download')}${G.get[d]} · <bdi>${a.files[d].mb} MB</bdi></a>`:`<span class="btn off" role="note">${G.get[d]}: ${x.notyet}</span>`).join('')}</div>`:`<div class="btns"><span class="btn off" role="note">${G.get.soon}</span></div>`}<p class="hows">${DEV.map(d=>`<a href="#${lang}-get_${d}">${G.get.how}: ${G.get[d]}</a>`).join(' · ')}</p></div></section>
${news?`<section class="band"><div class="rel">${news}</div><p class="wide upd">${x.update}</p></section>`:''}
<section class="band ways"><div class="rel in">${f.inside.map(([y,n,l])=>`<div><h2>${ic(y)}${n}</h2><ul>${l.map(t=>`<li>${t}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="band"><h2>${x.known}</h2><ul class="kn">${a.known.map(t=>`<li>${t}</li>`).join('')}</ul><p class="wide">${x.report}</p><a class="btn" href="mailto:${G.mail}" dir="ltr">${G.mail}</a></section>`};
const teachPage=()=>{const x=G.teach;main.innerHTML=`<section class="band get one"><div><h1 tabindex="-1">${G.get.invited}</h1><p>${x.in}</p></div></section>
<section class="band inv ways"><div><ol class="big">${x.steps.map((s,i)=>`<li>${num(i+1)}<div>${s}</div></li>`).join('')}</ol></div></section>
<section class="band"><h2>${x.askT}</h2><p class="wide">${x.askP}</p>${G.mail?`<a class="btn" href="mailto:${G.mail}" dir="ltr">${G.mail}</a>`:`<span class="btn off" role="note">${G.ui.mailSoon}</span>`}</section>`};
// ---- the interactive presentation
const whoPage=()=>{main.innerHTML=`<section class="band"><h1 tabindex="-1">${G.show.title}</h1><h2 style="margin-top:28px">${G.show.who}</h2><p class="lead">${G.show.whoP}</p>${whos()}<div style="margin-top:28px">${soon()}</div></section>`};
const taskPage=w=>{const [id,,n,ts]=w;main.innerHTML=`<section class="band"><div class="whoh"><img src="art/${id}.webp" alt="" width="480" height="480"><div><p style="margin:0">${n}</p><h1 tabindex="-1">${G.show.what}</h1></div></div><ul class="tasks">${ts.map(t=>`<li><a href="${show(id,t)}">${ic(G.tours[t].sym)}${G.tours[t].name}</a></li>`).join('')}</ul><div class="btns" style="margin:28px 0"><a class="btn alt" href="${show()}">${ic('back-arrow','flip')}${G.show.who}</a></div>${soon()}</section>`};
const tourPage=(w,id)=>{const t=G.tours[id],s=G.show,ts=w[3],nx=ts[(ts.indexOf(id)+1)%ts.length];
 main.innerHTML=`<section class="band tour"><div class="say"><h1 tabindex="-1">${ic(t.sym)}${t.name}</h1><div class="bars" aria-hidden="true">${t.steps.map(()=>'<i></i>').join('')}</div><p class="cnt"></p><p class="words" aria-live="polite"></p><div class="btns"><button type="button" class="btn alt" data-t="back">${ic('back-arrow','flip')}${s.back}</button><button type="button" class="btn" data-t="next">${s.next}${ic('play','flip')}</button><a class="btn" hidden data-t="then" href="${show(w[0],nx)}">${s.then} ${G.tours[nx].name}</a></div><div class="btns s"><button type="button" class="btn alt" data-t="auto"></button>${document.fullscreenEnabled?`<button type="button" class="btn alt" data-t="full">${s.full}</button>`:''}<a class="btn alt" href="${show(w[0])}">${s.all}</a></div>${soon()}</div><div class="pho" dir="ltr"></div></section>`;
 let i=0,timer=0;const auto={on:keep.get('auto')==='1'},box=$('.pho'),q=n=>$(`.tour [data-t=${n}]`),last=()=>i===t.steps.length-1;
 const plan=()=>{clearTimeout(timer);q('auto').innerHTML=(auto.on?ic('pause')+s.stop:ic('play','flip')+s.auto);q('auto').setAttribute('aria-pressed',auto.on);if(!auto.on||last())return;
  timer=setTimeout(()=>{$('.hot')?.classList.add('go');timer=setTimeout(()=>step(1),650)},Math.max(3600,2000+plain(t.steps[i][2]).split(/\s+/).length*360))};
 const draw=()=>{const [,r,x]=t.steps[i];box.innerHTML=app(id,i,plain(x))+(r?`<button type="button" class="hot" aria-label="${s.press}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></button>`:'');
  $('.words').innerHTML=x;$('.cnt').textContent=s.step.replace('#',digits(i+1)).replace('¤',digits(t.steps.length));document.querySelectorAll('.bars i').forEach((b,n)=>b.className=n<=i?'d':'');
  q('back').disabled=!i;q('back').style.opacity=i?1:.45;q('next').hidden=last();q('next').style.display=last()?'none':'';q('then').style.display=last()?'':'none';q('then').hidden=!last();
  if(!PACKED&&t.steps[i+1])new Image().src=`app/${t.steps[i+1][0]}.webp`;plan()};
 const step=d=>{const n=i+d;if(n<0||n>=t.steps.length)return;const f=document.activeElement?.closest?.('.hot,[data-t=next]');i=n;draw();if(f)(f.matches('.hot')&&$('.hot')||(last()?q('then'):q('next'))).focus({preventScroll:true})};
 // a press beside the marked button only shows the mark again; where nothing is marked, a press goes on
 box.addEventListener('click',e=>{const h=$('.hot');if(e.target===h||!h)step(1);else{h.classList.add('go');setTimeout(()=>h.classList.remove('go'),350)}});
 $('.tour').addEventListener('click',e=>{const k=e.target.closest('[data-t]')?.dataset.t;if(k==='next')step(1);if(k==='back')step(-1);if(k==='auto'){auto.on=!auto.on;keep.set('auto',auto.on?'1':'0');if(auto.on&&last())i=0;draw()}if(k==='full')document.fullscreenElement?document.exitFullscreen():$('.tour').requestFullscreen().catch(()=>{})});
 run={key:e=>{if(e.target.matches('select,input'))return;const f=G.dir==='rtl'?-1:1;if(e.key==='ArrowRight')step(f);if(e.key==='ArrowLeft')step(-f)},end:()=>clearTimeout(timer)};draw()};
const showPage=(a,b)=>{const w=G.who.find(x=>x[0]===a);if(w&&G.tours[b]){tourPage(w,b);return G.tours[b].name}if(w){taskPage(w);return w[2]}whoPage();return G.show.title};
addEventListener('keydown',e=>run?.key(e));
const go=async()=>{const me=++turn,m=/^#(en|sv|ur|ar)(-pc)?(?:-(\w+))?$/.exec(location.hash),b=(navigator.languages||[]).map(x=>x.slice(0,2)).find(x=>LANGS.includes(x));
 const l=m?.[1]||keep.get('lang')||b||'en';
 try{guides[l]??=await fetch(`guide-${l}.json?v=and120`).then(r=>{if(!r.ok)throw 0;return r.json()})}catch{main.innerHTML='<p class="msg">The guide could not be loaded. Check your internet and open the page again.</p>';return}
 if(me!==turn)return;run?.end();run=null;lang=l;G=guides[l];keep.set('lang',l);
 const id=m?.[3],get=/^get_(\w+)$/.exec(id)?.[1],sh=/^show(?:_([a-z]+))?(?:_([a-z]+))?$/.exec(id);
 kind??=keep.get('kind')==='pc'||(!keep.get('kind')&&/Windows|Macintosh/.test(navigator.userAgent))?'pc':'android';if(id&&!get&&!sh&&id!=='invited'&&id!=='versions')kind=m[2]?'pc':'android';
 document.documentElement.lang=l;document.documentElement.dir=G.dir;$('#lang').value=l;$('#langL').textContent=G.ui.language;$('#brand').href='#'+l;$('#shut').textContent=G.ui.close;$('#nav').innerHTML=`<a href="${show()}">${G.show.title}</a><a href="#${l}-get_${kind==='pc'?'windows':'android'}">${G.get.nav}</a><a href="#${l}-versions">${G.ver.title}</a>`;
 let t;if(sh)t=showPage(sh[1],sh[2]);else if(DEV.includes(get)){getPage(get);t=G.get.title+' · '+G.get[get]}else if(id==='versions'){verPage();t=G.ver.title}else if(id==='invited'){teachPage();t=G.get.invited}else if(id&&T(id)){topic(id);t=T(id)[0]}else home();document.title=(t?t+' · ':'')+G.ui.site;
 $('#foot').innerHTML=`<p>${G.ui.ask} ${G.mail?`<a href="mailto:${G.mail}" dir="ltr">${G.mail}</a>`:G.ui.mailSoon}</p><p><a href="${show()}">${G.show.title}</a> · <a href="#${l}-get_${kind==='pc'?'windows':'android'}">${G.get.title}</a> · <a href="#${l}-versions">${G.ver.title}</a> · <a href="#${l}-invited">${G.get.invited}</a>${PACKED?'':` · <a href="privacy.html">${G.ui.privacy}</a>${G.ui.terms?` · <a href="terms.html">${G.ui.terms}</a>`:""}`}</p><small>${G.ui.ver}<br>${G.ui.src.replace(/(tanzil\.net|mp3quran\.net|quran\.com)/g,'<a href="https://$1" rel="noopener" dir="ltr">$1</a>')}</small><p style="margin:12px 0 0"><bdi dir="ltr">© 2026 AmSh</bdi></p>`;
 scrollTo(0,0);if(id)$('h1').focus({preventScroll:true})};
$('#lang').innerHTML=LANGS.map((l,i)=>`<option value="${l}" lang="${l}">${['English','Svenska','اردو','العربية'][i]}</option>`).join('');
$('#lang').addEventListener('change',e=>{const id=/^#\w\w((?:-pc)?-\w+)$/.exec(location.hash);location.hash='#'+e.target.value+(id?id[1]:'')});
document.addEventListener('click',e=>{const k=e.target.closest('[data-kind]'),w=e.target.closest('[data-way]'),s=e.target.closest('.shot');
 if(k){const was=/^#\w\w(?:-pc)?-(\w+)$/.exec(location.hash)?.[1],y=scrollY;kind=k.dataset.kind;keep.set('kind',kind);const alt={install:'install_win',install_win:'install',install_mac:'install',bar:'open',open:'bar'},id=was&&(T(was)?was:alt[was]);if(id)location.hash=href(id);else if(was)location.hash='#'+lang;else{$('#all').innerHTML=all();scrollTo(0,y);$(`[data-kind=${kind}]`).focus()}}
 else if(w){way=+w.dataset.way;$('#ways').innerHTML=ways();$(`[data-way="${way}"]`).focus()}
 else if(s){$('#bigpic').src=s.firstElementChild.src;$('#bigpic').alt=s.firstElementChild.alt;$('#big').showModal()}
 else if(e.target.closest('#big'))$('#big').close()});
addEventListener('hashchange',go);go();
}
