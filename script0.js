
(()=> {
const KEY='otaku-diary-mobile-v2',SETTINGS_KEY='anime-diary-settings-v1';let appSettings={theme:'hxh',covers:'normal',textSize:'normal',motion:false,scores:true,sort:'recent',category:'Anime',confirmDelete:true,sound:true};try{appSettings={...appSettings,...JSON.parse(localStorage.getItem(SETTINGS_KEY)||'{}')}}catch{}let items=[];try{items=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(items))items=[]}catch{}
let profile={name:'Anime Hunter',character:'Goku',hair:'spiky',face:'hero',body:'athletic',clothes:'gi',hairColor:'#202334',created:false};try{profile={...profile,...JSON.parse(localStorage.getItem('anime-diary-saiyan-profile-v1')||'{}')}}catch{}
const trophyLadder=[{id:'base',name:'Guerriero normale',form:'Normale',icon:'🌱',target:0,desc:'Il tuo viaggio Saiyan inizia'},{id:'kaioken',name:'Kaioken',form:'Kaioken',icon:'🔥',target:5,desc:'Completa 5 anime'},{id:'ssj',name:'Super Saiyan',form:'Super Saiyan',icon:'⚡',target:10,desc:'Completa 10 anime'},{id:'ssj2',name:'Super Saiyan 2',form:'Super Saiyan 2',icon:'💥',target:20,desc:'Completa 20 anime'},{id:'ssj3',name:'Super Saiyan 3',form:'Super Saiyan 3',icon:'🌟',target:30,desc:'Completa 30 anime'},{id:'god',name:'Super Saiyan God',form:'Super Saiyan God',icon:'🔴',target:40,desc:'Completa 40 anime'},{id:'blue',name:'Super Saiyan Blue',form:'Super Saiyan Blue',icon:'🔵',target:50,desc:'Completa 50 anime'},{id:'blue2',name:'Blue Evoluto',form:'Super Saiyan Blue Evoluto',icon:'💠',target:60,desc:'Completa 60 anime'},{id:'ultra',name:'Ultra Istinto',form:'Ultra Istinto',icon:'✨',target:75,desc:'Completa 75 anime'},{id:'max',name:'Guerriero leggendario',form:'Livello massimo · 100 anime',icon:'🐉',target:100,desc:'Completa 100 anime · massimo assoluto'}];
const profileEmojis={Goku:'🥋',Vegeta:'👑',Gohan:'⚡',Trunks:'🗡️',Piccolo:'🟢',Broly:'💚',Freezer:'💜',Originale:'✨'};
function trophyState(){const completed=items.filter(x=>x.category==='Anime'&&Number(x.total)>0&&Number(x.seen)>=Number(x.total)).length;return {completed,earned:trophyLadder.filter(t=>completed>=t.target)}}
function persistProfile(){try{localStorage.setItem('anime-diary-saiyan-profile-v1',JSON.stringify(profile))}catch{}}
function refreshSaiyanProfile(){const st=trophyState(),current=st.earned[st.earned.length-1]||trophyLadder[0],next=trophyLadder.find(t=>!st.earned.some(e=>e.id===t.id));const name=(profile.name||'Anime Hunter').trim()||'Anime Hunter';el('profileDisplayName').textContent=name+' · '+(profile.character||'Goku');el('profileTransformIcon').textContent=current.icon;el('profileRank').textContent='Grado raggiunto · '+current.form;el('profileRankChip').textContent=current.target===100?'FORMA MASSIMA · 100 ANIME':current.form.toUpperCase();applyAvatar(el('profileAvatar'),profile,current);el('profileName').value=profile.name||'';el('profileCharacter').value=profile.character||'Goku';const target=next?next.target:100,value=Math.min(100,st.completed);el('saiyanProgressLabel').textContent=next?'Prossima trasformazione · '+next.form:'Livello massimo raggiunto!';el('saiyanProgressCount').textContent=next?`${value} / ${target} anime completati`:'100 / 100 anime · massimo';el('saiyanProgressFill').style.width=Math.max(0,Math.min(100,value/target*100))+'%';el('trophyGrid').innerHTML=trophyLadder.map(t=>{const earned=st.earned.some(x=>x.id===t.id);return `<div class="trophy-card ${earned?'unlocked':''}"><span class="trophy-icon">${earned?t.icon:'🔒'}</span><b>${escape(t.name)}</b><small>${escape(t.desc)}${earned?' · SBLOCCATO':''}</small></div>`}).join('');}
function applyAvatar(node,p,current){
 if(!node)return;node.classList.remove(...Array.from(node.classList).filter(c=>/^(form-|hair-|face-|body-|clothes-)/.test(c)));
 node.classList.add('form-'+current.id,'hair-'+(p.hair||'spiky'),'face-'+(p.face||'hero'),'body-'+(p.body||'athletic'),'clothes-'+(p.clothes||'gi'));
 node.style.setProperty('--hair',p.hairColor||'#202334');
 const auraMap={base:'#9ba9bd',kaioken:'#ff3b32',ssj:'#ffe65a',ssj2:'#fff176',ssj3:'#ffb52e',god:'#ff5d79',blue:'#35bfff',blue2:'#167bff',ultra:'#ccecff',max:'#fff'};
 node.style.setProperty('--aura',auraMap[current.id]||'#9ba9bd');
 const hair=node.querySelector('.avatar-hair');
 if(hair){const shapes={spiky:'M47 48 Q39 4 75 13 Q94 -1 112 24 L116 52 L100 35 L91 21 L80 42 L67 25 L56 49Z',long:'M47 40 Q39 5 75 13 Q94 -1 112 24 L116 54 L111 111 L98 92 L96 37 L80 42 L67 25 L56 49 L55 105 L43 96Z',short:'M48 47 Q42 13 76 17 Q99 4 111 29 L111 48 L96 34 L85 28 L76 42 L64 31 L56 49Z',fringe:'M47 47 Q39 8 75 13 Q94 -1 112 24 L115 48 L98 51 L89 34 L80 57 L68 39 L58 55Z',wild:'M46 51 L34 27 L57 32 L53 6 L76 20 L89 0 L99 25 L121 13 L110 42 L117 61 L98 36 L88 24 L78 48 L66 26 L56 56Z',bald:'M47 48 Q45 15 80 14 Q113 15 113 48Z'};hair.setAttribute('d',shapes[p.hair]||shapes.spiky);
 // Le silhouette evolvono con il grado: non cambia soltanto il colore.
 const formHair={
  kaioken:'M46 51L34 20L58 34L55 2L78 23L91 0L101 28L126 14L112 44L119 62L98 39L87 25L78 50L65 29L55 58Z',
  ssj:'M45 51L31 17L57 31L53 0L78 22L94 1L101 28L128 12L113 47L119 64L98 38L88 23L78 49L65 28L55 57Z',
  ssj2:'M44 51L25 8L55 29L48 -7L78 20L97 -5L103 27L135 5L115 45L122 67L99 39L87 24L78 51L64 29L54 59Z',
  ssj3:'M42 54L18 2L49 25L40 -16L70 16L84 -20L98 15L119 -9L111 28L141 13L119 48L128 75L102 45L91 27L79 57L64 33L52 64Z',
  god:'M47 49L38 15L63 30L67 2L83 25L101 9L105 34L124 25L111 52L98 37L87 24L78 48L66 29L56 55Z',
  blue:'M45 50L30 11L57 30L53 -4L78 20L95 -2L102 28L130 12L114 46L120 64L99 38L88 24L78 50L65 29L55 58Z',
  blue2:'M43 52L22 6L53 29L47 -10L78 20L98 -8L104 27L137 4L116 45L124 69L100 40L88 25L78 52L64 30L53 61Z',
  ultra:'M47 50L35 17L59 31L56 1L78 22L94 2L101 29L126 14L113 46L119 63L98 38L87 24L78 49L66 29L56 56Z',
  max:'M42 52L20 4L52 28L46 -12L78 19L98 -9L104 28L137 4L116 46L125 71L100 40L88 25L78 52L64 30L53 62Z'
 };
 if(formHair[current.id])hair.setAttribute('d',formHair[current.id]);}
 const eyes=node.querySelector('.avatar-eyes'),mouth=node.querySelector('.avatar-mouth');
 if(eyes){const eyeShapes={hero:'M58 53l13 3m18 0 13-3',calm:'M58 55h13m18 0h13',stern:'M57 51l14 5m18 0 14-5',smile:'M58 54q7 5 13 0m18 0q7 5 13 0',scar:'M58 53l13 3m18 0 13-3'};eyes.setAttribute('d',eyeShapes[p.face]||eyeShapes.hero);}
 if(mouth){const mouths={hero:'M70 69q10 6 20 0',calm:'M72 70h16',stern:'M70 71h20',smile:'M68 66q12 15 24 0',scar:'M70 69q10 6 20 0'};mouth.setAttribute('d',mouths[p.face]||mouths.hero);}
 const badge=node.querySelector('.profile-transform-badge');if(badge)badge.textContent=current.icon;
}
function profileCurrentForm(){const s=trophyState(),current=s.earned[s.earned.length-1]||trophyLadder[0];return current}
function wireCreator(prefix){
 const ids=['Hair','Face','Body','Clothes','HairColor'];ids.forEach(k=>{const ctl=el(prefix+k);if(!ctl)return;ctl.value=profile[k.charAt(0).toLowerCase()+k.slice(1)]||ctl.value;ctl.addEventListener('change',()=>{profile[k.charAt(0).toLowerCase()+k.slice(1)]=ctl.value;applyAvatar(el(prefix==='creator'?'creatorAvatar':'profileAvatar'),profile,profileCurrentForm());if(prefix==='profile')persistProfile();});});
}
function syncCreatorFromProfile(prefix){el(prefix+'Name')&&(el(prefix+'Name').value=profile.name||'');}
function initializeCharacterCreation(){
 wireCreator('profile');wireCreator('creator');syncCreatorFromProfile('creator');
 const preview=()=>applyAvatar(el('creatorAvatar'),profile,profileCurrentForm());['creatorHair','creatorFace','creatorBody','creatorClothes','creatorHairColor'].forEach(id=>el(id)?.addEventListener('change',()=>{const key=id.replace('creator','').replace(/^./,c=>c.toLowerCase());profile[key]=el(id).value;preview()}));
 el('creatorName').addEventListener('input',()=>{profile.name=el('creatorName').value;});
 el('createWarrior').addEventListener('click',()=>{profile.name=(el('creatorName').value||'Anime Hunter').trim().slice(0,24);['hair','face','body','clothes','hairColor'].forEach(k=>{const src=el('creator'+k.charAt(0).toUpperCase()+k.slice(1));if(src)profile[k]=src.value});profile.created=true;persistProfile();el('characterOnboarding').hidden=true;refreshSaiyanProfile();});
 el('saveCharacter').addEventListener('click',()=>{profile.name=(el('profileName').value||'Anime Hunter').trim().slice(0,24);profile.created=true;persistProfile();refreshSaiyanProfile();const b=el('saveCharacter');b.textContent='✓ Personaggio salvato';setTimeout(()=>b.textContent='💾 Salva il personaggio',1400);});
 const oldCharacter=el('profileCharacter');oldCharacter.addEventListener('change',()=>{profile.character=oldCharacter.value;persistProfile();refreshSaiyanProfile();});
 const creatorModal=el('characterOnboarding');
 if(!profile.created){creatorModal.hidden=false;document.body.style.overflow='hidden';}
 else{creatorModal.hidden=true;document.body.style.overflow='';}
 const closeCreator=()=>{creatorModal.hidden=true;document.body.style.overflow='';};
 el('dismissCreator').addEventListener('click',closeCreator);
 el('openCreator').addEventListener('click',()=>{creatorModal.hidden=false;document.body.style.overflow='hidden';});
 el('createWarrior').addEventListener('click',()=>{closeCreator();});
 // The profile is saved before the modal is dismissed; navigation remains usable even if creation is postponed.
}
let category=appSettings.category||'Anime',editing=null,activeFilter='all';
const el=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){alert('Il browser non permette il salvataggio. Prova ad aprire il file in Safari.')}draw()}
// Season-aware grouping: keep each season as its own saved record, group only in the UI.
function seasonInfo(item){
 const raw=String(item.name||'').trim();
 let n=null,base=raw;
 const patterns=[/(?:\s*[-:–—]?\s*)(?:season|stagione|s)\s*(\d+)\s*$/i,/(?:\s*[-:–—]?\s*)(\d+)(?:st|nd|rd|th)?\s+season\s*$/i,/(?:\s*[-:–—]?\s*)第\s*(\d+)\s*期\s*$/i,/(?:\s*[-:–—]?\s*)(\d+)\s*期\s*$/i];
 for(const re of patterns){const m=base.match(re);if(m){n=Number(m[1]);base=base.slice(0,m.index).trim();break;}}
 base=base.replace(/[\s:–—-]+$/,'').trim();
 const norm=v=>String(v||'').normalize('NFKC').toLocaleLowerCase('en')
  .replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim();
 const full=norm(raw),clean=norm(base);
 // Known franchise families whose AniList titles vary by season, sequel or arc.
 const franchiseRules=[
  [/\bdragon ball\b|\bdragonball\b/,'dragon ball'],
  [/\bdemon slayer\b|\bkimetsu no yaiba\b/,'demon slayer kimetsu no yaiba'],
  [/\bhells paradise\b|\bjigokuraku\b/,'hells paradise jigokuraku'],
  [/\bnaruto\b/,'naruto'],
  [/\bone piece\b/,'one piece'],
  [/\battack on titan\b|\bshingeki no kyojin\b/,'attack on titan shingeki no kyojin'],
  [/\bmy hero academia\b|\bboku no hero academia\b/,'my hero academia'],
  [/\bsword art online\b/,'sword art online'],
  [/\bjujutsu kaisen\b/,'jujutsu kaisen'],
  [/\btokyo ghoul\b/,'tokyo ghoul'],
  [/\bbleach\b/,'bleach'],
  [/\bfullmetal alchemist\b/,'fullmetal alchemist'],
  [/\bthe seven deadly sins\b|\bnanatsu no taizai\b/,'seven deadly sins nanatsu no taizai'],
  [/\bjojo s bizarre adventure\b|\bjojo no kimyou na bouken\b/,'jojo bizarre adventure'],
  [/\bdetective conan\b|\bcase closed\b/,'detective conan'],
  [/\bberserk\b/,'berserk'],
  [/\bmade in abyss\b/,'made in abyss'],
  [/\bmob psycho 100\b/,'mob psycho 100'],
  [/\bthe irregular at magic high school\b|\bmahouka koukou no rettousei\b/,'mahouka irregular magic high school']
 ];
 let franchise=null;
 for(const [re,key] of franchiseRules){if(re.test(full)||re.test(clean)){franchise=key;break;}}
 // Generic season numbering and subtitles: match exact base when no franchise alias applies.
 const key=franchise||clean||full;
 return {base:franchise?franchise.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '):(base||raw),key,season:n};
}
function groupedRecords(source){
 const buckets=new Map();source.forEach(x=>{const info=seasonInfo(x),k=x.category+'|'+info.key;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push({...x,_season:info.season,_base:info.base,_groupKey:k});});
 return [...buckets.values()].map(g=>{
  const uniqueNames=new Set(g.map(x=>String(x.name).toLowerCase()));
  const isGroup=g.length>1&&(g.some(x=>x._season!==null)||uniqueNames.size>1);
  if(!isGroup)return {group:false,items:g,key:g[0]._groupKey,title:g[0].name};
  g.sort((a,b)=>(a._season??999)-(b._season??999)||a.name.localeCompare(b.name,'it'));
  return {group:true,items:g,key:g[0]._groupKey,title:g.find(x=>x._season===null)?.name||g[0]._base};
 });
}
function renderContinue(){const box=el('continuePanel');if(!box)return;const candidates=items.filter(x=>x.category===category&&(!x.total||Number(x.seen)<Number(x.total))&&Number(x.seen)>0).sort((a,b)=>items.indexOf(a)-items.indexOf(b)).slice(0,5);if(!candidates.length){box.classList.remove('has-items');box.innerHTML='';return;}box.classList.add('has-items');box.innerHTML=`<div class="continue-title"><b>▶ Continua la visione</b><small>${candidates.length} ${candidates.length===1?'titolo':'titoli'}</small></div><div class="continue-list">${candidates.map(x=>{const total=Number(x.total)||0,seen=Number(x.seen)||0,percent=total?Math.min(100,seen/total*100):0;return `<div class="continue-item"><img src="${escape(x.cover||'')}" alt="" loading="lazy"><div><span class="continue-name">${escape(x.name)}</span><span class="continue-meta">${seen}${total?' / '+total:''} episodi visti</span><div class="continue-mini-track"><i style="width:${percent}%"></i></div></div><button type="button" data-continue-plus="${escape(x.id)}" aria-label="Aggiungi episodio a ${escape(x.name)}">+1</button></div>`}).join('')}</div>`;}
function draw(){
 const allGroups=groupedRecords(items),totalEl=el('total'),episodesEl=el('episodes');
 if(totalEl)totalEl.textContent=allGroups.length;
 if(episodesEl)episodesEl.textContent=items.reduce((a,x)=>a+(Number(x.seen)||0),0);
 el('heading').textContent=({all:'I miei anime',progress:'In corso',completed:'Completati',favorites:'Preferiti'})[activeFilter]+' · '+category;
 const q=el('search').value.trim().toLowerCase();
 const groups=allGroups.filter(g=>g.items[0].category===category&&(!q||g.title.toLowerCase().includes(q)||g.items.some(x=>x.name.toLowerCase().includes(q)))&&
  (activeFilter==='all'||(activeFilter==='progress'&&g.items.some(x=>!x.total||x.seen<x.total))||(activeFilter==='completed'&&g.items.every(x=>x.total&&x.seen>=x.total))||(activeFilter==='favorites'&&g.items.some(x=>x.favorite))));
 groups.sort((a,b)=>{const A=a.items[0],B=b.items[0];if(appSettings.sort==='alpha')return a.title.localeCompare(b.title,'it');if(appSettings.sort==='progress'){const pa=(a.items.reduce((s,x)=>s+(+x.seen||0),0)/Math.max(1,a.items.reduce((s,x)=>s+(+x.total||0),0))),pb=(b.items.reduce((s,x)=>s+(+x.seen||0),0)/Math.max(1,b.items.reduce((s,x)=>s+(+x.total||0),0)));return pb-pa;}if(appSettings.sort==='incomplete'){const da=A.total&&A.seen>=A.total?1:0,db=B.total&&B.seen>=B.total?1:0;return da-db;}return items.indexOf(B)-items.indexOf(A);});
 el('count').textContent=groups.length+(groups.length===1?' serie':' serie');renderContinue();refreshSaiyanProfile();
 if(!groups.length){el('list').innerHTML=`<div class="empty"><b>${q?'Nessun titolo trovato':'La tua saga comincia qui!'}</b>${q?'Cerca con un altro nome.':'Aggiungi il primo titolo e inizia la tua scalata.'}</div>`;return}
 el('list').innerHTML=groups.map(g=>{
  const xs=g.items,total=xs.reduce((a,x)=>a+(Number(x.total)||0),0),seen=xs.reduce((a,x)=>a+(Number(x.seen)||0),0),p=total?Math.min(100,Math.round(seen/total*100)):0,completed=total>0&&seen>=total,cover=xs.find(x=>x.cover)?.cover||'',fav=xs.some(x=>x.favorite);
  if(!g.group){const x=xs[0],pc=x.total?Math.min(100,Math.round(x.seen/x.total*100)):0,done=!!(x.total&&x.seen>=x.total);return `<article class="card" data-id="${escape(x.id)}"><div class="poster ${x.category==='Serie Tv'?'tv':''}">${x.cover?`<img class="cover-thumb" src="${escape(x.cover)}" alt="Copertina di ${escape(x.name)}" loading="lazy">`:x.category==='Anime'?'✦':'♡'}</div><div class="card-main"><div class="card-head"><div class="name" title="${escape(x.name)}">${escape(x.name)}</div><div class="card-actions"><button class="heart ${x.favorite?'fav':''}" data-action="favorite" aria-label="Preferito">${x.favorite?'♥':'♡'}</button><button class="dots" data-action="edit" aria-label="Modifica titolo">•••</button></div></div><div class="meta">${x.total?x.total+' episodi totali':'Episodi totali non impostati'}</div><div class="meter"><div class="fill" style="width:${pc}%"></div></div><div class="bottom"><span class="ep">${x.total?`${x.seen} / ${x.total} episodi`:`${x.seen} episodi visti`}</span>${done?'<span class="done">COMPLETATO ✓</span>':`<div class="episode-controls"><button class="btn minus" data-action="minus" aria-label="Diminuisci episodi">−</button><button class="btn plus" data-action="plus" aria-label="Aggiungi episodio">＋</button></div>`}</div></div></article>`}
  const rows=xs.map((x,i)=>{const label=x.name,sTotal=Number(x.total)||0,sSeen=Number(x.seen)||0,sDone=sTotal>0&&sSeen>=sTotal;return `<div class="season-row" data-id="${escape(x.id)}"><div class="season-info"><div class="season-label">${label}</div><div class="season-count">${sTotal?`${sSeen} / ${sTotal} episodi`:`${sSeen} episodi visti`}</div></div><div class="season-actions"><button class="season-edit" data-action="edit" aria-label="Modifica ${escape(label)}">•••</button><button class="btn season-minus" data-action="minus" aria-label="Meno episodio ${escape(label)}">−</button><button class="btn season-plus" data-action="plus" aria-label="Più episodio ${escape(label)}">＋</button></div></div>`}).join('');
  return `<article class="card season-card" data-season-group="${escape(g.key)}"><div class="poster">${cover?`<img class="cover-thumb" src="${escape(cover)}" alt="Copertina di ${escape(g.title)}" loading="lazy">`:'✦'}</div><div class="card-main"><div class="card-head"><div class="name" title="${escape(g.title)}">${escape(g.title)}</div><div class="card-actions"><button class="heart ${fav?'fav':''}" data-action="group-favorite" aria-label="${fav?'Rimuovi serie dai':'Aggiungi serie ai'} preferiti">${fav?'♥':'♡'}</button></div></div><div class="meta season-total">${xs.length} stagioni <span>·</span> ${total?`${total} episodi complessivi`:'Episodi totali da completare'}</div><div class="meter"><div class="fill" style="width:${p}%"></div></div><div class="season-summary"><strong>${seen}${total?' / '+total:''}</strong><span>episodi visti in totale</span>${completed?'<em>COMPLETATO ✓</em>':''}</div><div class="season-list">${rows}</div></div></article>`;
 }).join('');
}
function close(){el('overlay').classList.remove('open');document.body.classList.remove('modal-open')}
function openForm(id=null){editing=id;const x=id?items.find(a=>a.id===id):null;el('formTitle').textContent=x?'Modifica titolo ✦':`Aggiungi ${category==='Anime'?'un anime':'una serie Tv'} ✧`;el('name').value=x?x.name:'';el('selectedCover').value=x?x.cover||'':'';el('onlineSearch').style.display=category==='Anime'?'block':'none';el('onlineResults').innerHTML='';el('onlineStatus').textContent=x&&x.cover?'Copertina già selezionata':'Scrivi almeno 2 lettere';el('totalEp').value=x&&x.total?x.total:'';el('totalEpField').style.display=category==='Anime'?'none':'block';el('seen').value=x?x.seen:0;el('delete').style.display=x?'block':'none';el('overlay').classList.add('open');document.body.classList.add('modal-open');}
document.querySelectorAll('.filter-tabs .tab').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter-tabs .tab').forEach(t=>t.classList.toggle('active',t===b));draw()}));
el('categorySelect').value=category;el('categorySelect').addEventListener('change',e=>{category=e.target.value;appSettings.category=category;persistSettings();draw()});if(el('mockSearch'))el('mockSearch').addEventListener('click',()=>el('search').focus());

// Discovery: gestore unico, con code separate per provider, cache persistente e circuit breaker.
const discoverGenres=['Azione','Avventura','Commedia','Drammatico','Fantasy','Horror','Romance','Fantascienza','Sport','Mistero','Psicologico','Slice of Life','Soprannaturale','Thriller','Musica','Mecha','Maghette','Parodia','Superpoteri','Militare','Storico','Scolastico','Demoni','Spazio','Poliziesco','Vampiri','Arti marziali','Cucina','Bambini','Ecchi'];
const genreApiNames={'Azione':'Action','Avventura':'Adventure','Commedia':'Comedy','Drammatico':'Drama','Fantasy':'Fantasy','Horror':'Horror','Romance':'Romance','Fantascienza':'Sci-Fi','Sport':'Sports','Mistero':'Mystery','Psicologico':'Psychological','Slice of Life':'Slice of Life','Soprannaturale':'Supernatural','Thriller':'Thriller','Musica':'Music','Mecha':'Mecha','Maghette':'Mahou Shoujo','Parodia':'Parody','Superpoteri':'Super Power','Militare':'Military','Storico':'Historical','Scolastico':'School','Demoni':'Demons','Spazio':'Space','Poliziesco':'Police','Vampiri':'Vampire','Arti marziali':'Martial Arts','Cucina':'Cooking','Bambini':'Kids','Ecchi':'Ecchi'};
let discoverLoaded=false,discoverPage=1,discoverGenre=null,discoverTag=null,discoverBusy=false;
const gqlEndpoint='https://graphql.anilist.co';
const ANILIST_CACHE_KEY='anime-diary-anilist-cache-v66',ANILIST_CACHE_TTL=6*60*60*1000,ANILIST_STALE_MAX=7*24*60*60*1000;
const ANILIST_MIN_GAP=3000,ANILIST_CIRCUIT_KEY='anime-diary-anilist-circuit-v60';
function migrateApiCache(oldKey,newKey){try{if(!localStorage.getItem(newKey)){const old=localStorage.getItem(oldKey);if(old)localStorage.setItem(newKey,old);}}catch{}}
migrateApiCache('anime-diary-anilist-cache-v59',ANILIST_CACHE_KEY);
let anilistQueue=Promise.resolve(),anilistLastStart=0,anilistBlockedUntil=0;
const apiFlights=new Map();
function waitMs(ms){return new Promise(resolve=>setTimeout(resolve,Math.max(0,ms)));}
function readAniListCache(key){try{const all=JSON.parse(localStorage.getItem(ANILIST_CACHE_KEY)||'{}'),v=all[key];return v&&v.data?v:null;}catch{return null;}}
function writeAniListCache(key,data){try{const all=JSON.parse(localStorage.getItem(ANILIST_CACHE_KEY)||'{}');all[key]={at:Date.now(),data};const entries=Object.entries(all).sort((a,b)=>(b[1]?.at||0)-(a[1]?.at||0)).slice(0,100);localStorage.setItem(ANILIST_CACHE_KEY,JSON.stringify(Object.fromEntries(entries)));}catch{}}
function readCircuit(key){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return Number(v.until)||0;}catch{return 0;}}
function writeCircuit(key,until,reason){try{localStorage.setItem(key,JSON.stringify({until,reason,at:Date.now()}));}catch{}}
function parseRetryAfter(value){if(!value)return 0;const n=Number(value);if(Number.isFinite(n)&&n>0)return n*1000;const date=Date.parse(value);return Number.isFinite(date)?Math.max(0,date-Date.now()):0;}
function queuedAniListFetch(body){
 const task=anilistQueue.then(async()=>{
  const persisted=readCircuit(ANILIST_CIRCUIT_KEY);anilistBlockedUntil=Math.max(anilistBlockedUntil,persisted);
  const wait=Math.max(anilistBlockedUntil-Date.now(),ANILIST_MIN_GAP-(Date.now()-anilistLastStart));
  if(wait>0)await waitMs(wait);
  if(anilistBlockedUntil>Date.now())throw new Error('AniList in pausa di protezione fino a '+new Date(anilistBlockedUntil).toLocaleTimeString('it-IT')+'. Uso le fonti alternative.');
  anilistLastStart=Date.now();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),16000);
  try{return await fetch(gqlEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body),signal:controller.signal,cache:'no-store'});}
  finally{clearTimeout(timer);}
 });
 anilistQueue=task.catch(()=>{});return task;
}
async function anilistQuery(query,variables={}){
 const cacheKey=JSON.stringify([query,variables]),cached=readAniListCache(cacheKey),now=Date.now();
 if(cached&&now-cached.at<ANILIST_CACHE_TTL)return cached.data;
 if(cached&&now<readCircuit(ANILIST_CIRCUIT_KEY))return cached.data;
 const flightKey='anilist:'+cacheKey;if(apiFlights.has(flightKey))return apiFlights.get(flightKey);
 const work=(async()=>{
  let lastError;
  try{
   const res=await queuedAniListFetch({query,variables});
   let data=null;try{data=await res.json();}catch{}
   const gqlError=data?.errors?.[0],status=Number(gqlError?.status||res.status);
   if(status===429||res.status===429){const retry=Math.max(60000,parseRetryAfter(res.headers.get('Retry-After')));anilistBlockedUntil=Date.now()+retry;writeCircuit(ANILIST_CIRCUIT_KEY,anilistBlockedUntil,'429');throw new Error('AniList ha raggiunto il limite: pausa automatica e uso delle fonti alternative.');}
   if(status===403||res.status===403){anilistBlockedUntil=Date.now()+15*60*1000;writeCircuit(ANILIST_CIRCUIT_KEY,anilistBlockedUntil,'403');throw new Error('AniList ha rifiutato temporaneamente l’accesso: pausa di protezione attivata.');}
   if(res.status>=500){anilistBlockedUntil=Date.now()+60*1000;writeCircuit(ANILIST_CIRCUIT_KEY,anilistBlockedUntil,'server');throw new Error('AniList sta avendo problemi al server: passo alle fonti alternative.');}
   if(!res.ok)throw new Error('AniList non disponibile (HTTP '+res.status+').');
   if(data?.errors?.length)throw new Error(data.errors.map(x=>x.message).filter(Boolean).join(' · ')||'AniList ha rifiutato la richiesta');
   if(!data?.data)throw new Error('Risposta AniList incompleta.');
   writeAniListCache(cacheKey,data.data);return data.data;
  }catch(err){
   lastError=err;
   if(err?.name==='AbortError'||err instanceof TypeError){anilistBlockedUntil=Math.max(anilistBlockedUntil,Date.now()+45*1000);writeCircuit(ANILIST_CIRCUIT_KEY,anilistBlockedUntil,'network');}
   if(cached?.data&&Date.now()-cached.at<ANILIST_STALE_MAX)return cached.data;
   if(err?.name==='AbortError')throw new Error('AniList non risponde: attivo temporaneamente le fonti alternative.');
   if(err instanceof TypeError)throw new Error('Connessione AniList non disponibile: attivo le fonti alternative.');
   throw lastError;
  }
 })();
 apiFlights.set(flightKey,work);try{return await work;}finally{apiFlights.delete(flightKey);}
}
// Fonti alternative indipendenti. Anche queste hanno code, deduplicazione e circuit breaker:
// il fallback non deve diventare una raffica di richieste verso un altro provider.
const KITSU_BASE='https://kitsu.io/api/edge',KITSU_CACHE_KEY='anime-diary-kitsu-cache-v66',KITSU_TTL=12*60*60*1000;
const SHIKI_BASE='https://shikimori.one/api',SHIKI_CACHE_KEY='anime-diary-shikimori-cache-v66';
migrateApiCache('anime-diary-kitsu-cache-v59',KITSU_CACHE_KEY);migrateApiCache('anime-diary-shikimori-cache-v59',SHIKI_CACHE_KEY);
const providerState={kitsu:{queue:Promise.resolve(),last:0,gap:1500,key:'anime-diary-kitsu-circuit-v60'},shiki:{queue:Promise.resolve(),last:0,gap:1800,key:'anime-diary-shiki-circuit-v60'}};
function cacheRead(key){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'?x:{};}catch{return {};}}
function cacheWrite(key,obj){try{localStorage.setItem(key,JSON.stringify(obj));}catch{}}
function queueProviderFetch(provider,url,headers={}){
 const st=providerState[provider],flightKey=provider+':'+url;if(apiFlights.has(flightKey))return apiFlights.get(flightKey);
 const task=st.queue.then(async()=>{
  const blocked=readCircuit(st.key);if(blocked>Date.now())throw new Error(provider+' in pausa temporanea per protezione.');
  const wait=st.gap-(Date.now()-st.last);if(wait>0)await waitMs(wait);
  if(readCircuit(st.key)>Date.now())throw new Error(provider+' in pausa temporanea per protezione.');
  st.last=Date.now();const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
  try{
   const res=await fetch(url,{headers:{Accept:'application/vnd.api+json, application/json',...headers},signal:ctrl.signal,cache:'no-store'});
   if(res.status===429){const pause=Math.max(60000,parseRetryAfter(res.headers.get('Retry-After')));writeCircuit(st.key,Date.now()+pause,'429');throw new Error(provider+' ha richiesto una pausa.');}
   if(res.status===403){writeCircuit(st.key,Date.now()+10*60*1000,'403');throw new Error(provider+' ha rifiutato temporaneamente l’accesso.');}
   if(res.status>=500){writeCircuit(st.key,Date.now()+60000,'server');throw new Error(provider+' temporaneamente non disponibile.');}
   if(!res.ok)throw new Error(provider+' HTTP '+res.status);
   return await res.json();
  }catch(e){if(e?.name==='AbortError'||e instanceof TypeError)writeCircuit(st.key,Date.now()+45000,'network');throw e;}
  finally{clearTimeout(timer);}
 });
 st.queue=task.catch(()=>{});apiFlights.set(flightKey,task);task.finally(()=>apiFlights.delete(flightKey)).catch(()=>{});return task;
}
async function cachedJson(url,key,ttl=KITSU_TTL,headers={}){
 const store=cacheRead(key),hit=store[url],provider=url.startsWith(KITSU_BASE)?'kitsu':'shiki';
 if(hit?.data&&Date.now()-hit.at<ttl)return hit.data;
 try{const data=await queueProviderFetch(provider,url,headers);store[url]={at:Date.now(),data};const entries=Object.entries(store).sort((a,b)=>(b[1]?.at||0)-(a[1]?.at||0)).slice(0,100);cacheWrite(key,Object.fromEntries(entries));return data;}
 catch(error){if(hit?.data&&Date.now()-hit.at<30*24*60*60*1000)return hit.data;throw error;}
}
function kitsuTitle(a){const t=a?.attributes?.titles||{};return t.en||t.en_jp||a?.attributes?.canonicalTitle||a?.attributes?.slug||'Anime';}
function kitsuToMedia(a){const x=a?.attributes||{},title=kitsuTitle(a),poster=x.posterImage||{},cover=poster.large||poster.medium||poster.small||'';return {id:'kitsu-'+a.id,_source:'Kitsu',title:{english:x.titles?.en||x.canonicalTitle||title,romaji:x.titles?.en_jp||title,native:x.titles?.ja_jp||''},description:x.synopsis||'',genres:[],episodes:x.episodeCount||0,duration:Number(x.episodeLength)||0,format:({TV:'TV',movie:'MOVIE',OVA:'OVA',ONA:'ONA',special:'SPECIAL'}[String(x.subtype||'').toUpperCase()]||'TV'),status:({finished:'FINISHED',current:'RELEASING',upcoming:'NOT_YET_RELEASED'}[x.status]||'UNKNOWN'),seasonYear:x.startDate?Number(String(x.startDate).slice(0,4)):null,startDate:{year:x.startDate?Number(String(x.startDate).slice(0,4)):null},averageScore:x.averageRating?Math.max(0,Math.min(100,Math.round(Number(x.averageRating)))):null,popularity:x.userCount||0,coverImage:{extraLarge:cover,large:cover,medium:poster.small||cover},externalLinks:[],relations:{edges:[]},studios:{nodes:[]},tags:[],_kitsuId:a.id,_kitsuAttrs:x};}
async function kitsuList(path){const d=await cachedJson(KITSU_BASE+path,KITSU_CACHE_KEY);return (d.data||[]).map(kitsuToMedia);}
async function kitsuSearch(term,limit=20){const q=new URLSearchParams({'filter[text]':term,'page[limit]':String(limit),'sort':'-userCount'});return kitsuList('/anime?'+q.toString());}
function shikimoriToMedia(a){return {id:'shiki-'+a.id,_source:'Shikimori',title:{english:a.name||a.russian,romaji:a.name||a.russian,native:''},description:a.description||'',genres:(a.genres||[]).map(g=>g.russian||g.name).filter(Boolean),episodes:a.episodes||0,duration:a.duration||0,format:String(a.kind||'tv').toUpperCase()==='MOVIE'?'MOVIE':'TV',status:a.status==='released'?'FINISHED':a.status==='ongoing'?'RELEASING':'UNKNOWN',seasonYear:a.aired_on?Number(a.aired_on.slice(0,4)):null,startDate:{year:a.aired_on?Number(a.aired_on.slice(0,4)):null},coverImage:{extraLarge:a.image?.original?('https://shikimori.one'+a.image.original):'',large:a.image?.original?('https://shikimori.one'+a.image.original):'',medium:a.image?.preview?('https://shikimori.one'+a.image.preview):''},averageScore:a.score?Math.round(Number(a.score)*10):null,popularity:a.ranked||0,externalLinks:[],relations:{edges:[]},studios:{nodes:[]},tags:[],_shikiId:a.id};}
async function shikimoriList(path){const d=await cachedJson(SHIKI_BASE+path,SHIKI_CACHE_KEY,12*60*60*1000);return (Array.isArray(d)?d:[]).map(shikimoriToMedia);}
async function alternateTrending(){try{const a=await kitsuList('/trending/anime?page[limit]=18');if(a.length)return a;}catch(e){}return await shikimoriList('/animes?limit=18&order=popularity');}
async function alternateSearch(term){try{const a=await kitsuSearch(term,20);if(a.length)return a;}catch(e){}return await shikimoriList('/animes?limit=20&search='+encodeURIComponent(term));}
async function alternateGenre(genre,page=1){const aliases={'Azione':'Action','Avventura':'Adventure','Commedia':'Comedy','Drammatico':'Drama','Fantasy':'Fantasy','Horror':'Horror','Romance':'Romance','Fantascienza':'Science Fiction','Sport':'Sports','Mistero':'Mystery','Psicologico':'Psychological','Slice of Life':'Slice of Life','Soprannaturale':'Supernatural','Thriller':'Thriller','Musica':'Music','Mecha':'Mecha','Maghette':'Mahou Shoujo','Parodia':'Parody','Superpoteri':'Super Power','Militare':'Military','Storico':'Historical','Scolastico':'School','Demoni':'Demons','Spazio':'Space','Poliziesco':'Police','Vampiri':'Vampire','Arti marziali':'Martial Arts','Cucina':'Cooking','Bambini':'Kids','Ecchi':'Ecchi'};const url=KITSU_BASE+'/genres?filter[name]='+encodeURIComponent(aliases[genre]||genre);const gd=await cachedJson(url,KITSU_CACHE_KEY);const genreId=gd.data?.[0]?.id;if(!genreId)return [];const q=new URLSearchParams({'filter[genres]':genreId,'sort':'-userCount','page[limit]':'20','page[offset]':String((page-1)*20)});const d=await cachedJson(KITSU_BASE+'/anime?'+q.toString(),KITSU_CACHE_KEY);return (d.data||[]).map(kitsuToMedia).map(m=>({...m,genres:[aliases[genre]||genre]}));}

// Campi leggeri per le liste: i dettagli e le relazioni vengono richiesti solo aprendo una scheda.
const discoveryFields=`id title{english romaji native} genres episodes format status seasonYear startDate{year month day} duration averageScore popularity coverImage{extraLarge large medium}`;
const detailFields=`id title{english romaji native} description(asHtml:false) genres tags{name rank isMediaSpoiler isGeneralSpoiler} episodes format status season seasonYear startDate{year month day} duration source averageScore meanScore popularity favourites trending coverImage{extraLarge large medium} bannerImage trailer{site id} rankings{rank type context year season format} externalLinks{site url type} studios(isMain:true){nodes{name}} nextAiringEpisode{episode airingAt timeUntilAiring} relations{edges{relationType node{id title{english romaji native} format episodes status coverImage{medium}}}} characters(sort:ROLE,page:1,perPage:8){edges{role node{id name{full} image{large}}}} staff(sort:RELEVANCE,page:1,perPage:6){edges{role node{id name{full} image{large}}}} recommendations(sort:RATING_DESC){nodes{mediaRecommendation{id title{english romaji native} coverImage{medium} averageScore}}}`;
function discoveryTitle(a){return a.title?.english||a.title?.romaji||a.title?.native||'Titolo non disponibile'}
function discoveryCover(a){return a.coverImage?.extraLarge||a.coverImage?.large||a.coverImage?.medium||''}
function safeDescription(d){return String(d||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/?i>/gi,'').replace(/<\/?b>/gi,'').replace(/<\/?em>/gi,'').replace(/<\/?strong>/gi,'').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').trim()}
async function translatePlotToItalian(text){
 const clean=safeDescription(text);
 if(!clean)return 'Trama in italiano non disponibile.';
 // MyMemory limita q a circa 500 byte. Dividiamo in blocchi UTF-8 più piccoli,
 // rispettando le parole e mantenendo l'ordine del testo.
 function splitUtf8(value,maxBytes=300){
  const words=value.split(/(\s+)/),out=[];let part='',bytes=0;
  for(const word of words){
   const size=new TextEncoder().encode(word).length;
   if(bytes+size>maxBytes&&part){out.push(part);part='';bytes=0;}
   if(size>maxBytes){
    let segment='';
    for(const ch of word){
     if(new TextEncoder().encode(segment+ch).length>maxBytes){out.push(segment);segment='';}
     segment+=ch;
    }
    if(segment){part+=segment;bytes+=new TextEncoder().encode(segment).length;}
   }else{part+=word;bytes+=size;}
  }
  if(part)out.push(part);
  return out;
 }
 const chunks=splitUtf8(clean);
 // Endpoint Google non ufficiale: veloce quando non è rate-limited.
 for(const endpoint of [
  'https://translate.googleapis.com/translate_a/t?client=dict-chrome-ex&sl=auto&tl=it&q=',
  'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=it&dt=t&q='
 ]){
  try{
   const output=[];
   for(const chunk of chunks){
    const response=await fetch(endpoint+encodeURIComponent(chunk),{cache:'no-store'});
    if(!response.ok)throw new Error('Google HTTP '+response.status);
    const data=await response.json();
    // /t returns [[translation, sourceLanguage]]; /single returns nested segments.
    const translated=endpoint.includes('/translate_a/t?')
      ? (Array.isArray(data[0])?data[0][0]:'')
      : (Array.isArray(data[0])?data[0].map(row=>row[0]||'').join(''):'');
    if(typeof translated!=='string'||!translated.trim())throw new Error('Google empty result');
    output.push(translated.trim());
   }
   const result=output.join(' ').trim();
   if(result&&result.length>Math.min(15,clean.length*.15)&&result.toLowerCase()!==clean.toLowerCase())return result;
  }catch(e){/* passa alla traduzione gratuita successiva */}
 }
 // MyMemory: chunks sotto il limite documentato e verifica del codice di risposta.
 try{
  const output=[];
  for(const chunk of chunks){
   const params=new URLSearchParams({q:chunk,langpair:'en|it'});
   const response=await fetch('https://api.mymemory.translated.net/get?'+params.toString(),{cache:'no-store'});
   if(!response.ok)throw new Error('MyMemory HTTP '+response.status);
   const data=await response.json();
   if(Number(data.responseStatus)!==200)throw new Error('MyMemory '+(data.responseDetails||data.responseStatus));
   const translated=String(data.responseData?.translatedText||'').trim();
   if(!translated)throw new Error('MyMemory empty result');
   output.push(translated);
  }
  const result=output.join(' ').trim();
  if(result&&result.toLowerCase()!==clean.toLowerCase())return result;
 }catch(e){/* prova il servizio successivo */}
 // Apertium public API (no key); use short, byte-safe chunks.
 try{
  const output=[];
  for(const chunk of chunks){
   const params=new URLSearchParams({q:chunk,langpair:'eng|ita'});
   const response=await fetch('https://apertium.org/apy/translate?'+params.toString(),{cache:'no-store'});
   if(!response.ok)throw new Error('Apertium HTTP '+response.status);
   const data=await response.json();
   const translated=String(data.responseData?.translatedText||data.translation||'').trim();
   if(!translated)throw new Error('Apertium empty result');
   output.push(translated);
  }
  const result=output.join(' ').trim();
  if(result)return result;
 }catch(e){/* segnala il problema finale senza mascherarlo da trama */}
 return 'I servizi di traduzione non rispondono. Riprova più tardi: la trama originale è disponibile nei dati AniList.';
}
function episodeMatchKey(value){
 return String(value||'').toLowerCase()
  .replace(/\[[^\]]*\]|\([^)]*\)/g,' ')
  .replace(/\b(season|saison|stagione|part|cour|tv)\s*(one|two|three|four|five|six|seven|eight|nine|ten|\d+|i{1,3}|iv|v)?\b/g,' ')
  .replace(/\b(19|20)\d{2}\b/g,' ')
  .replace(/[^a-z0-9]+/g,' ').trim();
}
function episodeMatch(item,candidates){
 const title=discoveryTitle(item),key=episodeMatchKey(title),year=franchiseYear(item);
 if(!key)return null;
 const titles=a=>[a?.title?.english,a?.title?.romaji,a?.title?.native,a?._kitsuAttrs?.canonicalTitle,a?._kitsuAttrs?.titles?.en,a?._kitsuAttrs?.titles?.en_jp,a?.name,a?.russian].filter(Boolean);
 let best=null,bestScore=0;
 for(const c of candidates||[]){
  if(!(Number(c?.episodes)>0)||c.format==='MOVIE')continue;
  const keys=titles(c).map(episodeMatchKey).filter(Boolean);
  let score=0;
  if(keys.includes(key))score=100;
  else if(keys.some(k=>k===key+' '+''))score=95;
  else if(keys.some(k=>k.startsWith(key+' ')||key.startsWith(k+' ')))score=75;
  if(!score)continue;
  const cy=franchiseYear(c);if(year&&cy&&Math.abs(year-cy)>7)continue;
  if(year&&cy)score-=Math.min(15,Math.abs(year-cy));
  if(score>bestScore){best=c;bestScore=score;}
 }
 return bestScore>=70?best:null;
}
async function lookupEpisodeCount(item){
 const title=discoveryTitle(item);if(!title||title==='Titolo non disponibile')return null;
 try{const matches=await kitsuSearch(title,20);const match=episodeMatch(item,matches);if(match)return {...match,_episodeSource:'Kitsu'};}catch(e){}
 try{const matches=await shikimoriList('/animes?limit=20&search='+encodeURIComponent(title));const match=episodeMatch(item,matches);if(match)return {...match,_episodeSource:'Shikimori'};}catch(e){}
 return null;
}
async function fillMissingEpisodeCounts(list,limit=30){
 const missing=(list||[]).filter(a=>!(Number(a.episodes)>0)).slice(0,Math.max(0,limit));
 for(const item of missing){
  try{const match=await lookupEpisodeCount(item);if(match&&Number(match.episodes)>0){item.episodes=Number(match.episodes);if(!Number(item.duration)&&Number(match.duration)>0)item.duration=Number(match.duration);item._episodeSource=match._episodeSource;}}
  catch(e){/* conserva il dato originale: non inventare episodi */}
 }
 return list;
}
function animeCard(a,meta={}){
 const title=meta.title||discoveryTitle(a),cover=discoveryCover(a);
 const status=meta.status||a.status,statusLabel=({FINISHED:'CONCLUSO',RELEASING:'IN CORSO',NOT_YET_RELEASED:'IN ARRIVO',CANCELLED:'INTERROTTO',HIATUS:'IN PAUSA'})[status]||'';
 const statusClass=status==='RELEASING'?'releasing':status==='NOT_YET_RELEASED'?'pending':'';
 const episodeCount=Number(meta.episodes??a.episodes)||0;const episodeMeta=meta.movie?`Film · ${meta.runtime||'durata n.d.'}`:`${episodeCount?episodeCount+' episodi':'Episodi non disponibili'}${meta.seasons>1?` · ${meta.seasons} stagioni`:''}`;const score=Number(a.averageScore);const scoreLabel=Number.isFinite(score)&&score>0?Math.max(0,Math.min(100,Math.round(score))):0;
 return `<button class="discover-anime" type="button" data-anime-detail="${a.id}">${cover?`<img src="${escape(cover)}" alt="Copertina ${escape(title)}" loading="lazy">`:'<div class="discover-loading">Copertina</div>'}${statusLabel?`<span class="discover-status ${statusClass}">${statusLabel}</span>`:''}${scoreLabel?`<span class="discover-score">★ ${scoreLabel}%</span>`:''}<span class="discover-card-title">${escape(title)}<small style="display:block;opacity:.72;font-size:10px;margin-top:3px">${escape(episodeMeta)}</small></span></button>`
}
function franchiseTitleKey(value){
 return String(value||'').toLowerCase().replace(/\([^)]*\)/g,' ')
  .replace(/\b(final season|final|season|seasonal|part|cour|chapter|arc)\s*(one|two|three|four|five|six|seven|eight|nine|ten|[0-9]+|i{1,3}|iv|v)?\b/g,' ')
  .replace(/\b(second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)\s+season\b/g,' ')
  .replace(/\b(part|cour)\s*(one|two|three|four|five|six|seven|eight|nine|ten|[0-9]+)\b/g,' ')
  .replace(/[^a-z0-9]+/g,' ').trim();
}
function franchiseYear(item){
 return Number(item?.startDate?.year||item?.seasonYear||0);
}
function isLikelyRemakePair(a,b){
 const keyA=franchiseTitleKey(discoveryTitle(a)),keyB=franchiseTitleKey(discoveryTitle(b));
 if(!keyA||keyA!==keyB)return false;
 const yearA=franchiseYear(a),yearB=franchiseYear(b);
 // Same base title produced again many years later is presumed to be a
 // remake/reboot, not another season. This deliberately favors separation.
 return yearA>0&&yearB>0&&Math.abs(yearA-yearB)>=8;
}
function franchiseRelationAllowed(type,a,b){
 // Alternative versions, adaptations, source links and side stories are not
 // season continuity. In particular this keeps Hunter x Hunter (1999) apart
 // from Hunter x Hunter (2011), and FMA 2003 apart from Brotherhood.
 if(['ALTERNATIVE','ADAPTATION','SOURCE','SIDE_STORY','SUMMARY','COMPILATION','CONTAINS','OTHER'].includes(type))return false;
 if(!['PREQUEL','SEQUEL','PARENT'].includes(type))return false;
 if(isLikelyRemakePair(a,b))return false;
 return true;
}
async function expandFranchiseGraph(seedItems){
 const records=new Map(),edges=[],pending=new Set(),queried=new Set();
 const add=n=>{if(!n?.id||n.format!=='TV')return;const id=Number(n.id);if(!records.has(id))records.set(id,n);};
 const connect=(a,b,type)=>{
  if(!a?.id||!b?.id||a.format!=='TV'||b.format!=='TV'||!franchiseRelationAllowed(type,a,b))return;
  add(a);add(b);const x=Number(a.id),y=Number(b.id);
  if(type==='PREQUEL')edges.push([y,x]);
  else if(type==='SEQUEL')edges.push([x,y]);
  else edges.push([x,y]);
  if(!queried.has(y))pending.add(y);
 };
 seedItems.forEach(n=>{add(n);queried.add(Number(n.id));});
 seedItems.forEach(n=>(n.relations?.edges||[]).forEach(e=>connect(n,e.node,e.relationType)));
 // Follow every discovered TV relation, not just the first season or the
 // entries present on the initial popularity pages. IDs are deduplicated.
 let requests=0;
 while(pending.size&&requests<60){
  const batch=[...pending].filter(id=>!queried.has(id)).slice(0,40);
  batch.forEach(id=>{pending.delete(id);queried.add(id);});
  if(!batch.length)break;
  requests++;
  const ids=batch.join(',');
  const q=`query{Page(page:1,perPage:50){media(id_in:[${ids}],type:ANIME){id title{english romaji native} format episodes status seasonYear startDate{year month day} duration coverImage{extraLarge large medium} relations{edges{relationType node{id title{english romaji native} format episodes status seasonYear startDate{year month day} duration coverImage{extraLarge large medium}}}}}}}`;
  const data=await anilistQuery(q),found=data.Page?.media||[];
  found.forEach(n=>{add(n);(n.relations?.edges||[]).forEach(e=>connect(n,e.node,e.relationType));});
 }
 // Union-find over every fetched node. Completeness is evaluated per franchise,
 // not globally: one very large franchise (e.g. One Piece) must not hide every
 // other anime merely because the shared request budget was reached. Only connected components containing
 // at least one catalog seed are shown; each AniList ID contributes once.
 const parent=new Map([...records.keys()].map(id=>[id,id]));
 const find=id=>{let p=parent.get(id);if(p===undefined)return null;if(p!==id){p=find(p);parent.set(id,p);}return p;};
 edges.forEach(([a,b])=>{if(!parent.has(a)||!parent.has(b))return;const x=find(a),y=find(b);if(x!==y)parent.set(y,x);});
 const seedRoots=new Set(seedItems.filter(n=>n.format==='TV'&&Number(n.episodes)>0).map(n=>find(Number(n.id))).filter(x=>x!==null));
 const incompleteRoots=new Set([...pending].filter(id=>!queried.has(id)).map(id=>find(Number(id))).filter(x=>x!==null));
 const components=new Map();
 for(const n of records.values()){
  const root=find(Number(n.id));if(root===null||!seedRoots.has(root)||!(Number(n.episodes)>0))continue;
  if(!components.has(root))components.set(root,new Map());components.get(root).set(Number(n.id),n);
 }
 const output=[];
 components.forEach(map=>{
  const unique=[...map.values()];if(!unique.length)return;
  const incoming=new Set(edges.filter(([a,b])=>map.has(a)&&map.has(b)).map(e=>e[1]));
  const roots=unique.filter(n=>!incoming.has(Number(n.id)));
  const chronological=(a,b)=>(a.startDate?.year||a.seasonYear||9999)-(b.startDate?.year||b.seasonYear||9999)||Number(a.id)-Number(b.id);
  const sorted=[...unique].sort(chronological);
  let rootItem=roots.sort(chronological)[0]||sorted[0];
  // Prefer the original franchise title where available, while keeping
  // separate numbered seasons / split cours under one logical season label.
  const key=franchiseTitleKey(discoveryTitle(rootItem));
  const sameTitle=unique.filter(n=>franchiseTitleKey(discoveryTitle(n))===key);
  if(sameTitle.length)rootItem=sameTitle.sort(chronological)[0];
  const logicalSeasons=new Set(unique.map(n=>franchiseTitleKey(discoveryTitle(n))).filter(Boolean));
  const total=unique.reduce((sum,n)=>sum+Number(n.episodes||0),0);
  const status=unique.some(n=>n.status==='RELEASING')?'RELEASING':unique.every(n=>n.status==='FINISHED')?'FINISHED':rootItem.status;
  const seed=unique.find(n=>seedItems.some(s=>Number(s.id)===Number(n.id)))||rootItem;
  output.push({item:{...rootItem,coverImage:rootItem.coverImage||seed.coverImage},meta:{title:discoveryTitle(rootItem),episodes:total,seasons:logicalSeasons.size,parts:unique.length,status,franchiseIds:unique.map(n=>Number(n.id)),graphComplete:!incompleteRoots.has(find(Number(rootItem.id)))}});
 });
 return output;
}
async function loadRecommendationFilter(kind){
 const grid=el('recommendAnimeGrid'),heading=el('recommendHeading'),count=el('recommendCount');if(!grid)return;
 const labels={short:'Anime brevi · 1–24 episodi',medium:'Anime medi · 25–99 episodi',long:'Anime lunghi · 100+ episodi'};
 const bounds={short:[1,24],medium:[25,99],long:[100,Infinity]};
 heading.textContent=labels[kind]||'Anime consigliati';count.textContent='';grid.innerHTML='<div class="discover-loading">Raggruppo le stagioni e conto gli episodi…</div>';
 try{
  const seeds=new Map();let page=1,hasNext=true,scanned=0;
  // Pagine popolari con relazioni TV leggere: non scarichiamo schede complete.
  while(hasNext&&seeds.size<250&&page<=5){
   const q=`query{Page(page:${page},perPage:50){pageInfo{hasNextPage} media(type:ANIME,format:TV,isAdult:false,sort:POPULARITY_DESC){id title{english romaji native} genres episodes format status seasonYear startDate{year month day} duration averageScore popularity coverImage{extraLarge large medium} relations{edges{relationType node{id title{english romaji native} format episodes status seasonYear startDate{year month day} duration coverImage{extraLarge large medium}}}}}}}`;
   const data=await anilistQuery(q),pg=data.Page||{};scanned+=(pg.media||[]).length;
   (pg.media||[]).forEach(a=>{if(a.id)seeds.set(Number(a.id),a);});hasNext=Boolean(pg.pageInfo?.hasNextPage);page++;
   count.textContent=`Preparo il catalogo · ${scanned} titoli analizzati`;
  }
  // Expand linked prequel/sequel/parent TV entries and deduplicate by AniList ID.
  const grouped=await expandFranchiseGraph([...seeds.values()]);
  const limits=bounds[kind],result=grouped.filter(g=>{const n=Number(g.meta?.episodes)||0;return g.meta?.graphComplete!==false&&n>=limits[0]&&(limits[1]===Infinity||n<=limits[1]);})
   .sort((a,b)=>(Number(b.meta.episodes)||0)-(Number(a.meta.episodes)||0)).slice(0,36);
  grid.innerHTML=result.length?result.map(g=>animeCard(g.item,{...g.meta,episodes:g.meta.episodes})).join(''):'<div class="discover-empty">Nessun anime trovato in questa categoria tra i titoli analizzati.</div>';
  count.textContent=`${result.length} serie · episodi TV sommati per relazioni AniList · ${scanned} titoli analizzati`; 
 }catch(e){
  console.warn('Catalogo per durata non completato:',e);
  grid.innerHTML='<div class="discover-error">Non riesco a verificare tutte le stagioni in questo momento. Per evitare conteggi sbagliati non mostro risultati parziali. Riprova tra poco.</div>';
  count.textContent='Conteggi completi non verificati';
 }
}
async function loadTrending(){
 const box=el('trendingAnime');box.innerHTML='<div class="discover-loading">Cerco le serie più in tendenza…</div>';
 try{const data=await anilistQuery(`query{Page(page:1,perPage:18){media(type:ANIME,sort:TRENDING_DESC,isAdult:false){${discoveryFields}}}}`);const arr=await fillMissingEpisodeCounts(data.Page.media||[],30);box.innerHTML=arr.length?arr.map(animeCard).join(''):'<div class="discover-empty">Nessun anime disponibile al momento.</div>';}
 catch(e){try{const arr=await fillMissingEpisodeCounts(await alternateTrending(),30);box.innerHTML=arr.length?'<div class="source-note">Fonte alternativa · Kitsu / Shikimori</div>'+arr.map(animeCard).join(''):'<div class="discover-error">Catalogo alternativo momentaneamente vuoto.</div>';}catch(alt){box.innerHTML=`<div class="discover-error">AniList e cataloghi alternativi non raggiungibili. Riprova più tardi.</div><button class="discover-more" type="button" id="retryTrending">Riprova</button>`;const r=el('retryTrending');if(r)r.onclick=loadTrending;}}
}
const CHARACTER_FAV_KEY='anime-diary-character-favorites-v1';
function readCharacterFavorites(){try{const v=JSON.parse(localStorage.getItem(CHARACTER_FAV_KEY)||'[]');return Array.isArray(v)?v:[];}catch{return[];}}
function writeCharacterFavorites(v){try{localStorage.setItem(CHARACTER_FAV_KEY,JSON.stringify(v));}catch{}}
function drawCharacterFavorites(){
 const list=readCharacterFavorites(),section=el('favoriteCharactersSection'),box=el('favoriteCharacters');
 if(!section||!box)return;section.style.display=list.length?'block':'none';
 box.innerHTML=list.map(c=>`<button class="detail-person favorite-character-card" type="button" data-anime-detail="${c.animeId||''}" data-character-open="${c.id}">${c.image?`<img src="${escape(c.image)}" alt="" loading="lazy">`:''}<b>${escape(c.name)}</b><small>${escape(c.anime||'Anime')}</small><span class="fav-remove" data-character-remove="${c.id}">Rimuovi ×</span></button>`).join('');
}
async function loadForYou(){
 const box=el('forYouAnime');if(!box)return;
 const completed=items.filter(x=>x.category==='Anime'&&Number(x.total)>0&&Number(x.seen)>=Number(x.total));
 if(!completed.length){box.innerHTML='<div class="discover-empty">Completa un anime nel diario: i consigli si adatteranno ai tuoi gusti.</div>';return;}
 box.innerHTML='<div class="discover-loading">Cerco anime simili ai tuoi completati…</div>';
 try{
  const source=completed[0],search=await anilistQuery(`query($q:String){Page(page:1,perPage:5){media(search:$q,type:ANIME,sort:SEARCH_MATCH){id title{english romaji native}coverImage{medium}}}}`,{q:source.name});
  const found=search.Page.media||[];if(!found.length)throw new Error('Titolo non trovato');
  const media=found[0],data=await anilistQuery(`query($id:Int){Media(id:$id,type:ANIME){recommendations(sort:RATING_DESC){nodes{mediaRecommendation{id title{english romaji native}coverImage{extraLarge large medium}averageScore}}}}}`,{id:media.id});
  const rec=(data.Media.recommendations?.nodes||[]).map(x=>x.mediaRecommendation).filter(x=>x?.id).slice(0,12);
  box.innerHTML=rec.length?rec.map(animeCard).join(''):`<div class="discover-empty">AniList non ha ancora suggerimenti per ${escape(source.name)}.</div>`;
 }catch(e){try{const arr=await fillMissingEpisodeCounts(await kitsuSearch(completed[0].name,12),8);box.innerHTML=arr.length?'<div class="source-note">Suggerimenti alternativi · Kitsu</div>'+arr.slice(0,8).map(animeCard).join(''):'<div class="discover-empty">Consigli non disponibili per questo titolo.</div>';}catch(alt){box.innerHTML='<div class="discover-error">Consigli temporaneamente non disponibili: nessuna fonte ha risposto.</div>';}}
}
async function loadCurrentSeason(){
 const box=el('seasonAnime');if(!box)return;
 const now=new Date(),month=now.getMonth()+1,season=month<=3?'WINTER':month<=6?'SPRING':month<=9?'SUMMER':'FALL',year=now.getFullYear();
 box.innerHTML='<div class="discover-loading">Carico gli anime della stagione…</div>';
 try{const data=await anilistQuery(`query($season:MediaSeason,$year:Int){Page(page:1,perPage:20){media(type:ANIME,season:$season,seasonYear:$year,sort:POPULARITY_DESC,isAdult:false){${discoveryFields}}}}`,{season,year});const list=data.Page.media||[];box.innerHTML=list.length?list.map(animeCard).join(''):'<div class="discover-empty">Nessun anime catalogato per questa stagione.</div>';}
 catch(e){try{const seasonKey=month<=3?'winter':month<=6?'spring':month<=9?'summer':'fall';const q=new URLSearchParams({'filter[season]':seasonKey+'_'+year,'page[limit]':'20','sort':'-userCount'});const arr=await kitsuList('/anime?'+q.toString());box.innerHTML=arr.length?'<div class="source-note">Stagione · fonte alternativa Kitsu</div>'+arr.map(animeCard).join(''):'<div class="discover-empty">Nessun anime trovato per questa stagione.</div>';}catch(alt){box.innerHTML='<div class="discover-error">AniList e Kitsu non sono raggiungibili al momento.</div>';}}
}
async function loadTagAnime(tag,append=false){
 if(discoverBusy)return;discoverBusy=true;discoverTag=tag;discoverGenre='';if(!append)discoverPage=1;
 const result=el('genreResults'),grid=el('genreAnimeGrid'),more=el('genreMore');result.classList.add('active');el('genreHeading').textContent='Tema · '+tag;el('genreCount').textContent='Anime associati al tag';if(!append)grid.innerHTML='<div class="discover-loading">Cerco anime per tema…</div>';
 more.style.display='block';more.disabled=true;more.textContent='Caricamento…';
 try{const data=await anilistQuery(`query($page:Int,$tag:String){Page(page:$page,perPage:24){pageInfo{hasNextPage}media(type:ANIME,tag_in:[$tag],sort:POPULARITY_DESC,isAdult:false){${discoveryFields}}}}`,{page:discoverPage,tag});const page=data.Page,list=page.media||[];if(!append)grid.innerHTML='';grid.insertAdjacentHTML('beforeend',list.map(animeCard).join(''));el('genreCount').textContent=list.length?'Risultati per tema':'Nessun anime trovato';discoverPage++;more.style.display=page.pageInfo.hasNextPage?'block':'none';more.textContent='Carica altri anime ↓';}
 catch(e){if(!append)grid.innerHTML='<div class="discover-error">Ricerca per tag non disponibile. Riprova.</div>';more.textContent='Riprova';more.style.display='block';}
 finally{discoverBusy=false;more.disabled=false;}
}
function renderGenres(){el('genreGrid').innerHTML=discoverGenres.map((g,i)=>`<button class="genre-chip" type="button" data-genre="${escape(g)}">${escape(g)}<span>${['⚔','🧭','☀','🎭','✨','🌑','♡','🚀','🏆','🔍','🧠','🍃','👻','🕯','🎵','🤖','🌙','🎪','💥','🎖','⏳','🏫','👹','🪐','🕵','🧛','🥋','🍜','🌟','🔥'][i%30]}</span></button>`).join('');}
async function loadGenre(genre,append=false){
 if(discoverBusy)return;discoverBusy=true;discoverGenre=genre;if(!append)discoverPage=1;
 const result=el('genreResults'),grid=el('genreAnimeGrid'),more=el('genreMore');result.classList.add('active');el('genreHeading').textContent=genre;el('genreCount').textContent='Anime del genere';
 if(!append)grid.innerHTML='<div class="discover-loading">Carico le copertine…</div>';
 more.style.display='block';more.disabled=true;more.textContent='Caricamento…';
 try{const apiGenre=genreApiNames[genre]||genre;const data=await anilistQuery(`query($page:Int,$genre:String){Page(page:$page,perPage:24){pageInfo{hasNextPage}media(type:ANIME,genre_in:[$genre],sort:POPULARITY_DESC,isAdult:false){${discoveryFields}}}}`,{page:discoverPage,genre:apiGenre});const page=data.Page,arr=page.media||[];if(!append)grid.innerHTML='';grid.insertAdjacentHTML('beforeend',arr.map(animeCard).join(''));el('genreCount').textContent=arr.length?'Catalogo · risultati popolari':'Nessun risultato';discoverPage++;more.style.display=page.pageInfo.hasNextPage?'block':'none';more.textContent='Carica altri anime ↓';}
 catch(e){try{let arr=await alternateGenre(genre,discoverPage);if(!arr.length){const shikiGenreMap={'Azione':'action','Avventura':'adventure','Commedia':'comedy','Drammatico':'drama','Fantasy':'fantasy','Horror':'horror','Romance':'romance','Fantascienza':'sci-fi','Sport':'sports','Mistero':'mystery','Psicologico':'psychological','Soprannaturale':'supernatural','Thriller':'thriller','Musica':'music','Mecha':'mecha','Storico':'historical','Scolastico':'school'};const key=shikiGenreMap[genre];if(key){const q=await shikimoriList('/animes?limit=30&order=popularity&genre='+encodeURIComponent(key));arr=q;}}if(!append)grid.innerHTML='';grid.insertAdjacentHTML('beforeend',arr.map(animeCard).join(''));el('genreCount').textContent=arr.length?'Catalogo alternativo · Kitsu / Shikimori':'Nessun risultato in questa pagina';discoverPage++;more.style.display=arr.length?'block':'none';more.textContent='Carica altri anime ↓';}catch(alt){if(!append)grid.innerHTML='<div class="discover-error">AniList e fonti alternative non disponibili. Riprova più tardi.</div>';more.textContent='Riprova';more.style.display='block';}}
 finally{discoverBusy=false;more.disabled=false;}
}
function streamingPlatformLinks(media){
 const title=detailTitle(media),links=media.externalLinks||[];
 const providers=[
  {id:'crunchyroll',name:'Crunchyroll',mark:'CR',match:/crunchy\s*roll/i,search:q=>`https://www.crunchyroll.com/search?q=${encodeURIComponent(q)}`},
  {id:'netflix',name:'Netflix',mark:'N',match:/netflix/i,search:q=>`https://www.netflix.com/search?q=${encodeURIComponent(q)}`},
  {id:'prime',name:'Prime Video',mark:'▶',match:/(amazon\s*)?prime\s*video|amazon\s*prime/i,search:q=>`https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodeURIComponent(q)}`}
 ];
 return providers.map(p=>{
  const exact=links.find(l=>l?.url&&l?.site&&p.match.test(l.site));
  return {...p,url:exact?exact.url:p.search(title),direct:!!exact};
 });
}
function renderStreamingPlatforms(media){
 const providers=streamingPlatformLinks(media);
 return `<section class="detail-section"><h3>▶ Dove guardarlo</h3><p class="detail-section-note">Apri il titolo sulla piattaforma oppure cerca nel suo catalogo. La presenza nel catalogo italiano va verificata sulla piattaforma.</p><div class="watch-platforms">${providers.map(p=>`<a class="watch-platform ${p.direct?'direct':''}" href="${escape(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${p.direct?'Apri link disponibile su':'Cerca'} ${escape(detailTitle(media))} su ${p.name}"><span class="watch-logo">${p.mark}</span><b>${p.name}</b><small>${p.direct?'↗ Link diretto':'⌕ Cerca titolo'}</small></a>`).join('')}</div></section>`;
}
function detailTitle(m){return m.title?.english||m.title?.romaji||m.title?.native||'Titolo';}
function detailCover(m){return m.coverImage?.medium||'';}
function relationLabel(v){return String(v||'').replaceAll('_',' ').toLowerCase().replace(/^\w/,c=>c.toUpperCase());}
function renderMediaMini(m,kind='related'){
 const cover=detailCover(m),title=detailTitle(m);
 return `<button type="button" class="detail-mini-card" data-anime-detail="${m.id}" aria-label="Apri ${escape(title)}">${cover?`<img src="${escape(cover)}" alt="" loading="lazy">`:''}<span>${escape(title)}</span>${m.averageScore?`<small>★ ${m.averageScore}%</small>`:''}</button>`;
}
const animeDetailBackdrop=el('animeDetailBackdrop');
el('animeDetailX').addEventListener('click',()=>{animeDetailBackdrop.style.display='none';});
animeDetailBackdrop.addEventListener('click',e=>{if(e.target===animeDetailBackdrop)animeDetailBackdrop.style.display='none';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&animeDetailBackdrop.style.display!=='none')animeDetailBackdrop.style.display='none';});
async function showAnimeDetail(id){
 const back=el('animeDetailBackdrop'),modal=el('animeDetail');back.style.display='flex';modal.innerHTML='<div class="discover-loading">Carico la scheda dell’anime…</div>';
 try{
  let a;const sourceId=String(id);
  if(sourceId.startsWith('kitsu-')){const d=await cachedJson(KITSU_BASE+'/anime/'+sourceId.slice(6)+'?include=genres',KITSU_CACHE_KEY);a=kitsuToMedia(d.data);a.genres=(d.included||[]).filter(x=>x.type==='genres').map(x=>x.attributes?.name).filter(Boolean);}
  else if(sourceId.startsWith('shiki-')){const d=await cachedJson(SHIKI_BASE+'/animes/'+encodeURIComponent(sourceId.slice(6)),SHIKI_CACHE_KEY,12*60*60*1000);a=shikimoriToMedia(d);}
  else{const data=await anilistQuery(`query($id:Int){Media(id:$id,type:ANIME){${detailFields}}}`,{id:Number(id)});a=data.Media;if(!a)throw new Error('Scheda anime non trovata.');}
  const title=discoveryTitle(a),cover=discoveryCover(a);
  const studio=a.studios?.nodes?.map(x=>x.name).filter(Boolean).join(', ')||'Non disponibile';
  const statusMap={FINISHED:'Completato',RELEASING:'In pubblicazione',NOT_YET_RELEASED:'In arrivo',CANCELLED:'Interrotto',HIATUS:'In pausa'};
  const formatMap={TV:'Serie TV',TV_SHORT:'TV breve',MOVIE:'Film',OVA:'OVA',ONA:'ONA',SPECIAL:'Special',MUSIC:'Video musicale'};
  const next=a.nextAiringEpisode;
  const episodeCount=Number(a.episodes)||0,episodeMinutes=Number(a.duration)||0;
  const watchMinutes=episodeCount*episodeMinutes,watchHours=watchMinutes?Math.floor(watchMinutes/60):0,watchRemainder=watchMinutes%60;
  const formatWatchTime=minutes=>{if(!minutes)return 'Non calcolabile';const h=Math.floor(minutes/60),m=minutes%60;return [h?`${h} h`: '',m?`${m} min`:''].filter(Boolean).join(' ');};
  // La fascia è calcolata sul tempo effettivo di visione, non su soglie rigide di episodi.
  const durationClass=watchMinutes?(watchMinutes<=180?'Molto breve':watchMinutes<=480?'Breve':watchMinutes<=1200?'Media':watchMinutes<=2400?'Lunga':'Molto lunga'):'Non classificabile';
  const durationAdvice=watchMinutes?`${durationClass} · circa ${formatWatchTime(watchMinutes)}${watchMinutes<=180?' · si guarda in una serata':watchMinutes<=480?' · ideale per 1–2 serate':watchMinutes<=1200?' · da distribuire in alcuni giorni':watchMinutes<=2400?' · richiede diverse sessioni':' · richiede un impegno importante'}`:'Consiglio non disponibile: episodi o durata non indicati';
  const relatedTv=(a.relations?.edges||[]).filter(e=>e.node?.id&&e.node?.format==='TV'&&['PREQUEL','SEQUEL','PARENT','SOURCE'].includes(e.relationType));
  const relatedUnique=[...new Map(relatedTv.map(e=>[e.node.id,e.node])).values()];
  const relatedEpisodeTotal=relatedUnique.reduce((sum,node)=>sum+(Number(node.episodes)||0),0);
  const relatedKnown=relatedUnique.filter(node=>Number(node.episodes)>0).length;
  const relatedSummary=relatedUnique.length?`${relatedUnique.length} altre parti TV collegate${relatedKnown===relatedUnique.length&&relatedEpisodeTotal?` · ${relatedEpisodeTotal} episodi aggiuntivi noti`:''}`:'Nessun’altra parte TV collegata rilevata';
  const airing=next?`<div class="detail-live"><b>📡 Prossima uscita</b><span>Episodio ${next.episode} · ${new Date(next.airingAt*1000).toLocaleString('it-IT',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</span></div>`:'';
  const trailer=a.trailer?.site?.toLowerCase()==='youtube'&&/^[a-zA-Z0-9_-]{6,}$/.test(a.trailer.id||'')?`<section class="anime-trailer"><h3>▶ Trailer</h3><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(a.trailer.id)}" title="Trailer ${escape(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></section>`:'';
  const tags=(a.tags||[]).filter(t=>t.rank>=40&&!t.isMediaSpoiler&&!t.isGeneralSpoiler).slice(0,14);
  const relations=(a.relations?.edges||[]).filter(e=>e.node?.id&&e.node.id!==a.id).slice(0,18);
  const chars=a.characters?.edges||[],staff=a.staff?.edges||[];
  const recs=(a.recommendations?.nodes||[]).map(x=>x.mediaRecommendation).filter(x=>x?.id).slice(0,8);
  const banner=a.bannerImage?`<div class="detail-banner" style="background-image:linear-gradient(0deg,#101827 0%,#10182722 100%),url('${escape(a.bannerImage)}')"></div>`:'';
  modal.innerHTML=`${banner}<div class="anime-detail-hero">${cover?`<img src="${escape(cover)}" alt="Copertina">`:''}<div><h2 class="anime-detail-title">${escape(title)}</h2><div class="anime-detail-meta">${a.format?escape(formatMap[a.format]||a.format.replaceAll('_',' '))+' · ':''}${a.episodes?escape(a.episodes)+' episodi · ':''}${a.seasonYear||a.startDate?.year||''}${a.averageScore?' · ★ '+a.averageScore+'%':''}<br>Popolarità ${Number(a.popularity||0).toLocaleString('it-IT')} · Preferiti ${Number(a.favourites||0).toLocaleString('it-IT')}</div></div></div>
  <div class="detail-extra"><div><b>Studio</b><span>${escape(studio)}</span></div><div><b>Stato di pubblicazione</b><span>${escape(statusMap[a.status]||'Non indicato')}</span></div><div><b>Durata episodio</b><span>${a.duration?escape(a.duration)+' min/ep':'Non indicata'}</span></div><div><b>Impegno complessivo</b><span>${episodeCount&&episodeMinutes?`${episodeCount} episodi × ${episodeMinutes} min · circa ${escape(formatWatchTime(watchMinutes))}`:'Non calcolabile: episodi o durata non disponibili'}</span></div><div><b>Consiglio durata</b><span>${escape(durationAdvice)}</span></div><div><b>Altre parti TV collegate</b><span>${escape(relatedSummary)}</span></div><div><b>Origine</b><span>${escape(a.source?a.source.replaceAll('_',' ').toLowerCase():'Non indicata')}</span></div><div><b>Media voti</b><span>${a.meanScore?a.meanScore+'%':'Non disponibile'}</span></div><div><b>Classifiche AniList</b><span>${(a.rankings||[]).slice(0,2).map(r=>'#'+r.rank+' '+escape(r.context||r.type)).join(' · ')||'Non classificato'}</span></div><div><b>Anno e stagione</b><span>${escape([a.seasonYear,a.startDate?.month?['','Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'][a.startDate.month]:null].filter(Boolean).join(' · ')||'Non indicati')}</span></div></div>${airing}
  <div class="anime-detail-genres">${(a.genres||[]).map(g=>`<span>${escape(g)}</span>`).join('')}</div>
  ${tags.length?`<section class="detail-section"><h3>Temi e tag</h3><div class="detail-tags">${tags.map(t=>`<button type="button" data-tag="${escape(t.name)}">${escape(t.name)}</button>`).join('')}</div></section>`:''}
  ${trailer}${renderStreamingPlatforms(a)}
  <section class="detail-section"><h3>La trama</h3><div class="anime-detail-description" id="detailItalianPlot">Sto cercando la traduzione italiana…</div></section>
  ${relations.length?`<section class="detail-section"><h3>🌌 Saga e titoli collegati</h3><p class="detail-section-note">Prequel, sequel, spin-off e altri collegamenti ufficiali presenti su AniList.</p><div class="detail-mini-grid">${relations.map(e=>`<div class="detail-related-wrap"><small>${escape(relationLabel(e.relationType))}</small>${renderMediaMini(e.node)}</div>`).join('')}</div></section>`:''}
  ${chars.length?`<section class="detail-section"><h3>👥 Personaggi</h3><div class="detail-people">${chars.map(e=>`<div class="detail-person">${e.node.image?.large?`<img src="${escape(e.node.image.large)}" alt="" loading="lazy">`:''}<b>${escape(e.node.name?.full||'Personaggio')}</b><small>${escape(relationLabel(e.role))}</small><button type="button" class="character-fav-toggle" data-character-fav="${e.node.id}" data-character-name="${escape(e.node.name?.full||'Personaggio')}" data-character-image="${escape(e.node.image?.large||'')}" data-character-anime="${escape(title)}" data-character-anime-id="${a.id}">${readCharacterFavorites().some(c=>String(c.id)===String(e.node.id))?'♥ Salvato':'♡ Preferito'}</button></div>`).join('')}</div></section>`:''}
  ${staff.length?`<section class="detail-section"><h3>🎬 Staff</h3><div class="detail-people">${staff.map(e=>`<div class="detail-person">${e.node.image?.large?`<img src="${escape(e.node.image.large)}" alt="" loading="lazy">`:''}<b>${escape(e.node.name?.full||'Staff')}</b><small>${escape(e.role||'Produzione')}</small></div>`).join('')}</div></section>`:''}
  ${recs.length?`<section class="detail-section"><h3>✨ Se ti è piaciuto, guarda anche</h3><div class="detail-mini-grid">${recs.map(renderMediaMini).join('')}</div></section>`:''}
  <button class="anime-detail-close" type="button" id="closeAnimeDetail">Chiudi scheda</button>`;
  const plotBox=el('detailItalianPlot');translatePlotToItalian(a.description).then(it=>{if(plotBox&&back.style.display==='flex')plotBox.textContent=it;});
  el('closeAnimeDetail').onclick=()=>back.style.display='none';
 }catch(e){modal.innerHTML=`<div class="discover-error">Non riesco a caricare tutti i dettagli da AniList. ${escape(e.message||'Riprova tra poco.')}</div><button class="anime-detail-close" id="closeAnimeDetail">Chiudi</button>`;el('closeAnimeDetail').onclick=()=>back.style.display='none';}
}
el('animeDetailBackdrop').addEventListener('click',e=>{
 const b=e.target.closest('[data-character-fav]');if(!b)return;
 const id=String(b.dataset.characterFav),list=readCharacterFavorites(),exists=list.some(c=>String(c.id)===id);
 if(exists)writeCharacterFavorites(list.filter(c=>String(c.id)!==id));
 else writeCharacterFavorites([{id,name:b.dataset.characterName,image:b.dataset.characterImage,anime:b.dataset.characterAnime,animeId:b.dataset.characterAnimeId},...list].slice(0,100));
 b.textContent=exists?'♡ Preferito':'♥ Salvato';drawCharacterFavorites();
});
el('favoriteCharacters').addEventListener('click',e=>{
 const remove=e.target.closest('[data-character-remove]');if(remove){writeCharacterFavorites(readCharacterFavorites().filter(c=>String(c.id)!==String(remove.dataset.characterRemove)));drawCharacterFavorites();return;}
 const card=e.target.closest('[data-character-open]');if(card&&card.dataset.animeDetail)showAnimeDetail(card.dataset.animeDetail);
});
el('genreGrid').addEventListener('click',e=>{const b=e.target.closest('[data-genre]');if(!b)return;document.querySelectorAll('.genre-chip').forEach(x=>x.classList.toggle('active',x===b));loadGenre(b.dataset.genre);});
el('genreMore').addEventListener('click',()=>{if(discoverTag)loadTagAnime(discoverTag,true);else if(discoverGenre)loadGenre(discoverGenre,true);});
document.getElementById('discoverView').addEventListener('click',e=>{const rec=e.target.closest('[data-recommend-filter]');if(rec){loadRecommendationFilter(rec.dataset.recommendFilter);return;}const tag=e.target.closest('[data-tag]');if(tag){el('animeDetailBackdrop').style.display='none';loadTagAnime(tag.dataset.tag);return;}const card=e.target.closest('[data-anime-detail]');if(card)showAnimeDetail(card.dataset.animeDetail);});
el('discoverBack').addEventListener('click',()=>{el('discoverView').classList.remove('active');el('discoverView').scrollTop=0;document.querySelector('[data-nav="home"]').classList.add('active');document.querySelector('[data-nav="discover"]').classList.remove('active');});
renderGenres();


// Anime Diary Settings: persisted separately from the collection.
function persistSettings(){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(appSettings));}catch{}}
function applySettings(){
 document.body.classList.toggle('theme-blue',appSettings.theme==='blue');document.body.classList.toggle('theme-violet',appSettings.theme==='violet');document.body.classList.toggle('theme-light',appSettings.theme==='light');
 document.body.classList.remove('cover-compact','cover-normal','cover-large');document.body.classList.add('cover-'+(appSettings.covers||'normal'));
 document.body.classList.toggle('reduce-motion',!!appSettings.motion);document.body.classList.toggle('hide-discover-scores',!appSettings.scores);document.body.classList.remove('text-small','text-normal','text-large');document.body.classList.add('text-'+(['small','normal','large'].includes(appSettings.textSize)?appSettings.textSize:'normal'));
 const pairs={settingTheme:'theme',settingCovers:'covers',settingTextSize:'textSize',settingMotion:'motion',settingScores:'scores',settingSort:'sort',settingCategory:'category',settingConfirm:'confirmDelete',settingSound:'sound'};
 Object.entries(pairs).forEach(([id,key])=>{const c=el(id);if(c){if(c.type==='checkbox')c.checked=!!appSettings[key];else c.value=appSettings[key]||c.value;}});
}
function refreshSettingsStats(){const groups=groupedRecords(items);el('settingCount').textContent=groups.length;el('settingEpisodes').textContent=items.reduce((s,x)=>s+(Number(x.seen)||0),0);el('settingFinished').textContent=groups.filter(g=>g.items.reduce((s,x)=>s+(Number(x.seen)||0),0)>=g.items.reduce((s,x)=>s+(Number(x.total)||0),0)&&g.items.some(x=>Number(x.total)>0)).length;el('settingFavorites').textContent=groups.filter(g=>g.items.some(x=>x.favorite)).length;}
try{applySettings();}catch(e){console.error('Impostazioni:',e)}
try{refreshSettingsStats();}catch(e){console.error('Statistiche:',e)}
try{refreshSaiyanProfile();}catch(e){console.error('Profilo Saiyan:',e)}
try{initializeCharacterCreation();}catch(e){console.error('Creazione personaggio:',e)}
el('profileName').addEventListener('change',()=>{profile.name=el('profileName').value.trim().slice(0,24)||'Anime Hunter';persistProfile();refreshSaiyanProfile();});
el('continuePanel').addEventListener('click',e=>{const b=e.target.closest('[data-continue-plus]');if(!b)return;const x=items.find(a=>a.id===b.dataset.continuePlus);if(!x)return;x.seen=Math.max(0,Number(x.seen)||0)+1;if(x.total)x.seen=Math.min(x.seen,Number(x.total));save();refreshSettingsStats();});

const settingsMap={settingTheme:'theme',settingCovers:'covers',settingTextSize:'textSize',settingMotion:'motion',settingScores:'scores',settingSort:'sort',settingCategory:'category',settingConfirm:'confirmDelete',settingSound:'sound'};
Object.entries(settingsMap).forEach(([id,key])=>{const c=el(id);if(!c)return;c.addEventListener('change',()=>{appSettings[key]=c.type==='checkbox'?c.checked:c.value;persistSettings();applySettings();if(key==='sort')draw();if(key==='category'){category=appSettings.category;el('categorySelect').value=category;draw();}if(key==='sound')try{localStorage.setItem('anime-diary-refresh-sound',appSettings.sound?'1':'0')}catch{};});});
function exportCollection(){const payload={app:'Anime Diary',version:38,exportedAt:new Date().toISOString(),items};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='anime-diary-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);}
el('exportBackup').addEventListener('click',exportCollection);el('importBackup').addEventListener('click',()=>el('backupFile').click());
el('backupFile').addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text()),incoming=Array.isArray(data)?data:data.items;if(!Array.isArray(incoming)||incoming.some(x=>!x||typeof x.name!=='string'))throw new Error('Il file non sembra un backup Anime Diary valido.');if(!confirm('Ripristinare questo backup? La collezione attuale verrà sostituita con quella del file.'))return;items=incoming.map(x=>({...x,id:String(x.id||Date.now()+Math.random()),name:String(x.name).trim(),category:x.category==='Serie Tv'?'Serie Tv':'Anime',total:Math.max(0,Number(x.total)||0),seen:Math.max(0,Number(x.seen)||0),cover:typeof x.cover==='string'?x.cover:'',favorite:!!x.favorite}));save();refreshSettingsStats();alert('Backup ripristinato. La collezione è stata aggiornata.');}catch(err){alert(err.message||'Non riesco a leggere il backup.');}finally{e.target.value='';}});
el('resetSettings').addEventListener('click',()=>{if(!confirm('Ripristinare le preferenze iniziali? La collezione non verrà cancellata.'))return;appSettings={theme:'hxh',covers:'normal',textSize:'normal',motion:false,scores:true,sort:'recent',category:'Anime',confirmDelete:true,sound:true};persistSettings();applySettings();category='Anime';el('categorySelect').value='Anime';try{localStorage.setItem('anime-diary-refresh-sound','1')}catch{}draw();});
el('settingsBack').addEventListener('click',()=>{el('settingsView').classList.remove('active');document.querySelector('[data-nav="home"]').click();});
document.querySelectorAll('.bottom-nav button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.nav!=='discover')el('discoverView').classList.remove('active');if(b.dataset.nav!=='settings')el('settingsView').classList.remove('active');document.querySelectorAll('.bottom-nav button').forEach(t=>t.classList.toggle('active',t===b));if(b.dataset.nav==='home'){el('discoverView').classList.remove('active');activeFilter='all';document.querySelectorAll('.filter-tabs .tab').forEach(t=>t.classList.toggle('active',t.dataset.filter==='all'));draw();window.scrollTo({top:0,behavior:'smooth'});}else if(b.dataset.nav==='stats'){alert('Titoli: '+items.length+'\nEpisodi visti: '+items.reduce((s,x)=>s+(Number(x.seen)||0),0)+'\nCompletati: '+items.filter(x=>x.total&&x.seen>=x.total).length);}else if(b.dataset.nav==='discover'){el('discoverView').classList.add('active');if(!discoverLoaded){discoverLoaded=true;loadTrending();loadForYou();loadCurrentSeason();drawCharacterFavorites();}}else if(b.dataset.nav==='settings'){el('settingsView').classList.add('active');refreshSettingsStats();}}));
el('search').addEventListener('input',draw);el('add').addEventListener('click',()=>openForm());el('cancel').addEventListener('click',close);el('overlay').addEventListener('click',e=>{if(e.target===el('overlay'))close()});
el('list').addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;if(b.dataset.action==='group-favorite'){const card=b.closest('[data-season-group]'),key=card&&card.dataset.seasonGroup,g=groupedRecords(items).find(z=>z.key===key);if(!g)return;const turnOff=g.items.some(x=>x.favorite);g.items.forEach(x=>x.favorite=!turnOff);save();return;}const card=b.closest('[data-id]'),id=card&&card.dataset.id,x=items.find(a=>a.id===id);if(!x)return;switch(b.dataset.action){case'favorite':x.favorite=!x.favorite;save();break;case'plus':x.seen++;if(x.total)x.seen=Math.min(x.seen,x.total);save();break;case'minus':x.seen=Math.max(0,x.seen-1);save();break;case'edit':openForm(id);break;}});
el('form').addEventListener('submit',e=>{e.preventDefault();const name=el('name').value.trim();if(!name)return;let total=Math.max(0,Number(el('totalEp').value)||0),seen=Math.max(0,Number(el('seen').value)||0);if(category==='Anime'&&!editing&&!el('selectedCover').value)total=0;if(total)seen=Math.min(total,seen);if(editing){const x=items.find(a=>a.id===editing);if(x)Object.assign(x,{name,total,seen,cover:el('selectedCover').value||x.cover||''})}else items.unshift({id:Date.now().toString()+Math.random().toString(36).slice(2),name,category,total,seen,cover:el('selectedCover').value||''});save();close();});
el('delete').addEventListener('click',()=>{if(editing&&(!appSettings.confirmDelete||confirm('Vuoi rimuovere questo titolo dalla collezione?'))){items=items.filter(x=>x.id!==editing);save();close()}});
// Online anime title + cover lookup via the public AniList GraphQL API.
let lookupTimer=null, lookupController=null, lookupSeq=0;
const animeQuery=`query ($search: String) { Page(page: 1, perPage: 20) { media(search: $search, type: ANIME, sort: SEARCH_MATCH) { id title { userPreferred english romaji native } synonyms episodes format seasonYear status coverImage { extraLarge large medium } siteUrl } } }`;
function titleFor(a){return a.title.english||a.title.romaji||a.title.userPreferred||a.title.native||'Anime';}
el('name').addEventListener('input',()=>{
 if(category!=='Anime'||!el('overlay').classList.contains('open'))return;
 const term=el('name').value.trim();clearTimeout(lookupTimer);if(lookupController)lookupController.abort();
 el('selectedCover').value='';el('onlineResults').innerHTML='';
 if(term.length<2){el('onlineStatus').textContent='Scrivi almeno 2 lettere';return;}
 el('onlineStatus').textContent='Cerco online…';
 lookupTimer=setTimeout(async()=>{
  const seq=++lookupSeq;lookupController=new AbortController();
  try{
   let results=[];try{const searchData=await anilistQuery(animeQuery,{search:term});results=searchData?.Page?.media||[];}catch(primaryError){results=await alternateSearch(term);}if(seq!==lookupSeq)return;
   const normalizeSearch=v=>String(v||'').normalize('NFKC').toLocaleLowerCase('it').replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim();
   const queryNorm=normalizeSearch(term);
   results.sort((a,b)=>{
    const score=x=>{const names=[x.title?.english,x.title?.romaji,x.title?.userPreferred,x.title?.native,...(x.synonyms||[])].map(normalizeSearch);
     if(names.includes(queryNorm))return 0;
     if(names.some(n=>n.startsWith(queryNorm)))return 1;
     if(names.some(n=>queryNorm.startsWith(n)))return 2;
     return 3;};
    return score(a)-score(b);
   });
   el('onlineResults').innerHTML=results.map(a=>`<button type="button" class="online-result" data-anime-id="${a.id}" data-title="${escape(titleFor(a))}" data-episodes="${a.episodes||0}" data-cover="${escape(a.coverImage?.extraLarge||a.coverImage?.large||a.coverImage?.medium||'')}" data-url="${escape(a.siteUrl||'')}"><img src="${escape(a.coverImage?.medium||a.coverImage?.large||'')}" alt=""><span><strong>${escape(titleFor(a))}</strong><span>${escape(a.title.romaji||a.title.native||'')} ${a.format?'· '+escape(a.format.replaceAll('_',' ')):''} ${a.seasonYear?'· '+a.seasonYear:''} ${a.episodes?'· '+a.episodes+' episodi':''}</span></span><b>Usa</b></button>`).join('');
   el('onlineStatus').textContent=results.length?`${results.length} risultati · ricerca ampliata, scegli il titolo corretto`:'Nessun risultato';
  }catch(err){if(err.name==='AbortError')return;el('onlineStatus').textContent='Ricerca non disponibile · puoi inserire il titolo manualmente';}
 },450);
});
el('onlineResults').addEventListener('click',e=>{
 const b=e.target.closest('button[data-anime-id]');if(!b)return;
 el('name').value=b.dataset.title||'';el('selectedCover').value=b.dataset.cover||'';
 if(Number(b.dataset.episodes)>0){el('totalEp').value=b.dataset.episodes;el('onlineStatus').textContent=`Copertina selezionata ✓ · ${b.dataset.episodes} episodi trovati`;}else{el('totalEp').value='';el('onlineStatus').textContent='Copertina selezionata ✓ · episodi totali non annunciati nel catalogo';}
 el('onlineResults').innerHTML='';el('onlineStatus').textContent='Copertina selezionata ✓';
});
draw();
})();
