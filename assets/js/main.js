/* Show WhatsApp only once the visitor has scrolled at least 160px. */
(()=>{
 const whatsapp=document.getElementById('whatsappFloat');
 if(!whatsapp)return;
 const updateWhatsApp=()=>whatsapp.classList.toggle('is-visible',window.scrollY>=160);
 window.addEventListener('scroll',updateWhatsApp,{passive:true});
 window.addEventListener('pageshow',updateWhatsApp);
 updateWhatsApp();
})();

const $=(s)=>document.querySelector(s),$$=(s)=>[...document.querySelectorAll(s)];
const cdn='https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1920,f_auto,q_auto/10928976/';
const social=['872536_74866.png','623311_53395.png','403150_854339.jpeg','374631_890764.jpeg','190030_410594.jpeg','888942_402823.jpeg'];
const logos=['413814_214931.jpeg','875336_688287.png','369464_616052.jpeg','891174_167111.jpeg','398683_497771.png','704570_812495.jpeg','678037_798115.jpeg'];
const dialog=$('#projectDialog'),modalBody=$('#modalBody'),modalTitle=$('#modalTitle');let previousFocus;
function openProject(title,body){previousFocus=document.activeElement;modalTitle.textContent=title;modalBody.innerHTML=body;dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0;$('#closeModal').focus();}
/* Artwork galleries: no outbound gallery links, full-image modal with navigation. */
const galleryLightbox=$('#artLightbox'),galleryMain=$('#artLightboxMain'),galleryTitle=$('#artLightboxTitle'),galleryCount=$('#artLightboxCount'),galleryStatus=$('#artLightboxStatus'),galleryMessage=$('#artLightboxMessage'),galleryRetry=$('#artLightboxRetry'),galleryClose=$('#artLightboxClose');
let galleryItems=[],galleryIndex=0,galleryLabel='',galleryFocus=null,galleryOldOverflow='',galleryToken=0,swipeStart=null;
function renderGalleryImage(){
 const file=galleryItems[galleryIndex];
 if(!file)return;
 const token=++galleryToken;
 galleryTitle.textContent=galleryLabel;
 galleryCount.textContent=(galleryIndex+1)+' / '+galleryItems.length;
 const old=galleryMain.querySelector('.artbox-image');if(old)old.remove();
 galleryStatus.hidden=false;galleryMessage.textContent='Loading image…';galleryRetry.hidden=true;
 const image=document.createElement('img');image.className='artbox-image is-loading';image.alt=galleryLabel+' — artwork '+(galleryIndex+1);image.decoding='async';
 image.addEventListener('load',()=>{if(token!==galleryToken)return;galleryStatus.hidden=true;image.classList.remove('is-loading');});
 image.addEventListener('error',()=>{if(token!==galleryToken)return;image.remove();galleryStatus.hidden=false;galleryMessage.textContent='Image could not be loaded. Please check your connection.';galleryRetry.hidden=false;});
 galleryMain.prepend(image);image.src=cdn+file;
}
function moveGallery(delta){
 if(!galleryLightbox.open||!galleryItems.length)return;
 galleryIndex=(galleryIndex+delta+galleryItems.length)%galleryItems.length;renderGalleryImage();
}
function showGallery(items,index,label,trigger){
 galleryItems=items;galleryIndex=index;galleryLabel=label;galleryFocus=trigger||document.activeElement;galleryOldOverflow=document.body.style.overflow;
 galleryLightbox.showModal();document.body.style.overflow='hidden';renderGalleryImage();galleryClose.focus();
}
galleryClose.addEventListener('click',()=>galleryLightbox.close());
$('#artLightboxPrev').addEventListener('click',()=>moveGallery(-1));
$('#artLightboxNext').addEventListener('click',()=>moveGallery(1));
galleryRetry.addEventListener('click',renderGalleryImage);
galleryLightbox.addEventListener('click',event=>{if(event.target===galleryLightbox)galleryLightbox.close();});
galleryLightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();moveGallery(-1);}else if(event.key==='ArrowRight'){event.preventDefault();moveGallery(1);}});
galleryLightbox.addEventListener('close',()=>{galleryToken++;const old=galleryMain.querySelector('.artbox-image');if(old)old.remove();document.body.style.overflow=galleryOldOverflow;if(galleryFocus&&typeof galleryFocus.focus==='function')galleryFocus.focus();galleryFocus=null;});
galleryMain.addEventListener('touchstart',event=>{const touch=event.changedTouches[0];swipeStart=touch?{x:touch.clientX,y:touch.clientY}:null;},{passive:true});
galleryMain.addEventListener('touchend',event=>{const touch=event.changedTouches[0];if(swipeStart&&touch){const dx=touch.clientX-swipeStart.x,dy=touch.clientY-swipeStart.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4)moveGallery(dx<0?1:-1);}swipeStart=null;},{passive:true});
galleryMain.addEventListener('touchcancel',()=>{swipeStart=null;},{passive:true});
function addGallery(id,items,label,kind){
 const target=$(id);
 items.forEach((file,i)=>{
  const b=document.createElement('button');b.className='gallery-card '+kind+(kind==='social'&&i<2?' wide':'');b.type='button';b.setAttribute('aria-label','View '+label.toLowerCase()+' image '+(i+1));b.setAttribute('aria-haspopup','dialog');
  const img=document.createElement('img');img.alt=label+' artwork '+(i+1);img.loading='lazy';img.decoding='async';
  const fallback=document.createElement('span');fallback.className='asset-fallback';fallback.textContent='Image unavailable — tap to retry';
  const zoom=document.createElement('span');zoom.className='gallery-zoom';zoom.setAttribute('aria-hidden','true');zoom.append(document.createElement('i'));
  img.addEventListener('error',()=>b.classList.add('failed'));
  img.addEventListener('load',()=>b.classList.remove('failed'));
  b.append(img,fallback,zoom);img.src=cdn+file;b.addEventListener('click',()=>showGallery(items,i,label,b));target.appendChild(b);
 });
}
addGallery('#socialGallery',social,'Social & website banners','social');
addGallery('#logoGallery',logos,'Logo design','logo');

$$('[data-project]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.project==='manki')openProject('Manki Global — Export Catalogue','<p>A responsive product catalogue with product details, image gallery and enquiry options. My work includes website development, content presentation and responsive design.</p><a class="btn primary" href="https://www.mankiglobal.com/" target="_blank" rel="noopener">Visit live website ↗</a><img src="assets/img/manki.webp" alt="Full Manki Global product page screenshot">');else openProject('Real estate New Year concepts','<p>AI-assisted concept artwork for real estate New Year creatives. These are creative explorations, not claims of completed client campaigns.</p><div class="pair"><img src="assets/img/valencia.webp" alt="Architectural 2027 design"><img src="assets/img/viva.webp" alt="Viva Beverly 2027 design"></div>');}));
$('#closeModal').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{document.body.style.overflow='';if(previousFocus)previousFocus.focus();});
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('[data-category]').forEach(x=>x.hidden=b.dataset.filter!=='all'&&x.dataset.category!==b.dataset.filter);}));
const menu=$('.menu'),nav=$('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});$$('nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
$('#copyEmail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('pronak211@gmail.com');$('#notice').textContent='Email copied.';}catch(e){const t=document.createElement('textarea');t.value='pronak211@gmail.com';document.body.append(t);t.select();let ok=document.execCommand('copy');t.remove();$('#notice').textContent=ok?'Email copied.':'Please select the email address above to copy it.';}});
if('IntersectionObserver'in window){const current=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}),{rootMargin:'-25% 0px -60% 0px'});$$('main section[id]').forEach(s=>current.observe(s));if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');obs.unobserve(e.target);}}),{threshold:.06});$$('.reveal').forEach(x=>{x.classList.add('waiting');obs.observe(x);});}}
/* Portrait-first hero: rotating skills, optional motion and graceful reduced-motion. */
(()=>{
 const hero=document.querySelector('#home'),portrait=document.querySelector('#heroPortraitStage'),role=document.querySelector('#heroRole');
 const button=document.querySelector('#heroMotion'),icon=document.querySelector('#heroMotionIcon'),label=document.querySelector('#heroMotionLabel');
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),motion=preference;
 const roles=['Web & Graphic Designer','Front-End Developer','Email Marketing Specialist'];
 let index=0,paused=preference.matches,visible=true,timer,task;
 function clear(){clearInterval(timer);clearTimeout(task);role.classList.remove('role-changing');}
 function update(){
  clear();const stopped=paused||!visible||document.hidden||preference.matches;
  hero.classList.toggle('is-paused',stopped);button.disabled=preference.matches;
  button.setAttribute('aria-pressed',String(paused||preference.matches));
  label.textContent=preference.matches?'Motion off':paused?'Play animation':'Pause animation';
  icon.textContent=paused||preference.matches?'▶':'Ⅱ';
  if(stopped){portrait.style.setProperty('--tilt-x','0px');portrait.style.setProperty('--tilt-y','0px');return;}
  timer=setInterval(()=>{role.classList.add('role-changing');task=setTimeout(()=>{index=(index+1)%roles.length;role.textContent=roles[index];role.classList.remove('role-changing');},220);},3500);
 }
 button.addEventListener('click',()=>{if(preference.matches)return;paused=!paused;update();});
 if(matchMedia('(pointer:fine)').matches){
  portrait.addEventListener('pointermove',event=>{if(paused||preference.matches||!visible)return;const r=portrait.getBoundingClientRect();portrait.style.setProperty('--tilt-x',((event.clientX-r.left)/r.width-.5)*12+'px');portrait.style.setProperty('--tilt-y',((event.clientY-r.top)/r.height-.5)*12+'px');});
  portrait.addEventListener('pointerleave',()=>{portrait.style.setProperty('--tilt-x','0px');portrait.style.setProperty('--tilt-y','0px');});
 }
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();},{threshold:.08}).observe(hero);
 document.addEventListener('visibilitychange',update);preference.addEventListener?.('change',()=>{paused=preference.matches;update();});update();
// Scroll progress and staggered, one-time content reveal.
const progress=document.querySelector('#scrollProgress');let scrolling=false;
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';scrolling=false;}
window.addEventListener('scroll',()=>{if(!scrolling){scrolling=true;requestAnimationFrame(updateProgress);}},{passive:true});window.addEventListener('resize',updateProgress,{passive:true});updateProgress();
if(!motion.matches&&'IntersectionObserver'in window){
 const els=[...document.querySelectorAll('.feature,.directory,.gallery-section,.email-panel,.about-story,.about-identity,.about-capability,.job,.edu-card,.contact-grid')];document.documentElement.classList.add('js');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target);}}),{threshold:.07});
 els.forEach((el,i)=>{el.classList.add('motion-reveal','waiting');el.style.transitionDelay=(i%3)*55+'ms';observer.observe(el);});
 const statObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('[data-count]').forEach(el=>{const end=Number(el.dataset.count);let start=performance.now();const step=now=>{let p=Math.min(1,(now-start)/900);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);});statObs.unobserve(e.target);}}),{threshold:.2});statObs.observe(document.querySelector('.stats'));
}
})();

/* Accessible Skills & tools category switcher. */
(()=>{
 const section=document.querySelector('#skills');
 if(!section)return;
 const list=section.querySelector('.toolbox-tabs');
 const tabs=[...list.querySelectorAll('[role="tab"]')];
 const panels=tabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function activate(index,focus=false){
  if(index<0||index>=tabs.length)return;
  list.dataset.selected=index===0?'tech':'design';
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;panels[i].classList.remove('toolbox-enter');});
  if(!reduced.matches){void panels[index].offsetWidth;panels[index].classList.add('toolbox-enter');}
  if(focus)tabs[index].focus();
 }
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activate(index));
  tab.addEventListener('keydown',event=>{
   let next=index;
   if(event.key==='ArrowRight')next=(index+1)%tabs.length;
   else if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=tabs.length-1;
   else return;
   event.preventDefault();activate(next,true);
  });
 });
 activate(0);
 if(!reduced.matches&&'IntersectionObserver' in window){
  section.classList.add('toolbox-pending');
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    section.classList.remove('toolbox-pending');
    section.classList.add('toolbox-visible');
    observer.disconnect();
   }
  },{threshold:.1});
  observer.observe(section);
 }
})();

