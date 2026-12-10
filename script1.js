
(()=> {
 const wrap=document.getElementById('pullLuffy'),label=document.getElementById('pullLabel');
 const soundButton=document.getElementById('soundToggle');
 if(!wrap)return;
 let startY=0,startX=0,pull=0,tracking=false,refreshing=false,soundEnabled=(localStorage.getItem('anime-diary-refresh-sound')!=='0'),previewBusy=false;
 const originalAudio=document.getElementById('luffyOriginalAudio');
 function playOriginal(done,preview=false){
   if(!soundEnabled&&!preview){done&&done();return;}
   if(!originalAudio){done&&done();return;}
   try{
     originalAudio.pause();originalAudio.currentTime=0;
     let completed=false;
     const finish=()=>{if(completed)return;completed=true;originalAudio.removeEventListener('ended',finish);originalAudio.removeEventListener('error',finish);done&&done();};
     originalAudio.addEventListener('ended',finish,{once:true});
     originalAudio.addEventListener('error',finish,{once:true});
     const p=originalAudio.play();if(p&&typeof p.catch==='function')p.catch(()=>{originalAudio.pause();finish();});
     setTimeout(finish,3200);
   }catch(err){done&&done();}
 }
 if(soundButton){
   soundButton.addEventListener('click',()=>{
     soundEnabled=true;soundButton.classList.remove('muted');soundButton.textContent='🔊';
     soundButton.setAttribute('aria-label','Audio originale di Luffy: tocca per ascoltare');
     previewBusy=true;playOriginal(()=>{previewBusy=false;},true);
   });
   soundButton.addEventListener('contextmenu',e=>e.preventDefault());
 }
 const maxPull=122,trigger=76;
 function show(value){
   pull=Math.max(0,Math.min(maxPull,value));
   const reveal=Math.min(100,Math.max(0,(pull/trigger)*100));
   wrap.style.setProperty('--stretch',Math.max(0,pull-18)+'px');
   wrap.style.setProperty('--arm-progress',Math.min(1,Math.max(0,pull/trigger)).toFixed(3));
   wrap.style.setProperty('--reveal',reveal+'%');
   wrap.classList.toggle('active',pull>3);
   wrap.classList.toggle('ready',pull>=trigger);
   label.textContent='RILASCIA PER AGGIORNARE';
 }
 document.addEventListener('touchstart',e=>{
   const discoverScroll=document.getElementById('discoverView');
   const atTop=Math.min(window.scrollY||0,document.documentElement.scrollTop||0,document.body.scrollTop||0)<=4;
   const panelAtTop=!discoverScroll||!discoverScroll.classList.contains('active')||discoverScroll.scrollTop<=4;
   if(atTop && panelAtTop && e.touches.length===1 && !refreshing && !previewBusy){
     const t=e.touches[0];
     // Start only near the top of the page, at any horizontal position.
     // This avoids a tiny hidden hotspot and leaves ordinary scrolling untouched.
     if(t.clientY<=210){
       startY=t.clientY;startX=t.clientX;tracking=true;pull=0;
       wrap.classList.remove('ready','active');
       wrap.style.setProperty('--reveal','0%');
     }else tracking=false;
   }else tracking=false;
 },{passive:true,capture:true});
 document.addEventListener('touchmove',e=>{
   if(!tracking||e.touches.length!==1)return;
   const t=e.touches[0],delta=t.clientY-startY,dx=t.clientX-startX;
   // Upward and horizontal gestures never activate the overlay.
   if(delta>9 && Math.abs(dx)<Math.max(48,delta*.55)){
     show(Math.min(maxPull,(delta-3)*1.20));
     if(delta>8)e.preventDefault();
   }else{
     show(0);
     if(delta< -8 || Math.abs(dx)>70)tracking=false;
   }
 },{passive:false,capture:true});
 document.addEventListener('touchend',()=>{
   if(!tracking)return;tracking=false;
   const shouldRefresh=pull>=trigger&&!refreshing;
   // Finger has left the screen: hide the artwork immediately, even while the Japanese voice plays.
   wrap.classList.remove('active','ready');
   wrap.style.setProperty('--stretch','0px');
   wrap.style.setProperty('--arm-progress','0');
   wrap.style.setProperty('--reveal','0%');
   if(shouldRefresh){
     refreshing=true;
     playOriginal(()=>setTimeout(()=>location.reload(),120));
   }else{
     pull=0;
   }
 },{passive:true,capture:true});
 document.addEventListener('touchcancel',()=>{
   tracking=false;pull=0;if(originalAudio){originalAudio.pause();originalAudio.currentTime=0;}wrap.classList.remove('active','ready');wrap.style.setProperty('--stretch','0px');wrap.style.setProperty('--arm-progress','0');wrap.style.setProperty('--reveal','0%');
 },{passive:true});
})();
window.addEventListener('pageshow',()=>{const overlay=document.getElementById('pullLuffy');if(overlay){overlay.classList.remove('active','ready');overlay.style.setProperty('--arm-progress','0');overlay.style.setProperty('--stretch','0px');overlay.style.setProperty('--reveal','0%');}});
