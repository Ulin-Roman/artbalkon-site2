(()=>{
 const root=document.querySelector('.ab-works');
 if(!root)return;

 const tabList=root.querySelector('.ab-work-tabs');
 const tabs=[...tabList.querySelectorAll('[role="tab"]')];
 const projects=[...root.querySelectorAll('.ab-tg-work')];
 const more=root.querySelector('.ab-more');
 const batch=3;
 let visible=0;

 function selectTab(selected){
   for(const tab of tabs){
     const isCurrent=tab===selected;
     tab.setAttribute('aria-selected',String(isCurrent));
     tab.tabIndex=isCurrent?0:-1;
     document.getElementById(tab.getAttribute('aria-controls')).hidden=!isCurrent;
   }
 }
 function showMore(){
   visible=Math.min(projects.length,visible+batch);
   projects.forEach((card,index)=>{card.hidden=index>=visible;});
   more.hidden=visible===projects.length;
   more.querySelector('span').textContent='Осталось '+(projects.length-visible);
 }
 if(projects.length){
   showMore();
   selectTab(tabs[0]);
   tabList.hidden=false;
   tabs.forEach((tab,i)=>{
     tab.addEventListener('click',()=>selectTab(tab));
     tab.addEventListener('keydown',event=>{
       if(event.altKey||event.metaKey||event.ctrlKey)return;
       const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
       if(next===undefined)return;
       event.preventDefault();
       selectTab(tabs[next]);
       tabs[next].focus({preventScroll:true});
     });
   });
   more.addEventListener('click',event=>{
     const firstNew=projects[visible];
     showMore();
     if(!event.detail||more.hidden)firstNew?.querySelector('.ab-photo').focus({preventScroll:true});
   });
 }

 const dialog=root.querySelector('.ab-gallery');
 const stage=dialog.querySelector('.ab-gallery-image');
 const nav=dialog.querySelector('.ab-gallery-nav');
 const caption=nav.querySelector('span');
 const [previous,next]=nav.querySelectorAll('button');
 const quote=dialog.querySelector('[data-ab-project]');
 let photos=[],active=0,comparison=false,touchStart=null;
 function show(index){
   active=(index+photos.length)%photos.length;
   const photo=photos[active].cloneNode();
   photo.loading='eager';
   if(photo.srcset)photo.sizes='(max-width:580px) 94vw, 540px';
   stage.replaceChildren(photo);
   const label=comparison?(['До','После'][active]||'Другой ракурс'):photo.dataset.stage;
   const prefix=label?label+' · ':'Фото ';
   caption.textContent=prefix+(active+1)+' из '+photos.length;
 }
 root.querySelectorAll('.ab-photo').forEach(button=>button.addEventListener('click',()=>{
   const project=button.closest('article');
   const request=project.querySelector('[data-ab-project]');
   comparison=project.classList.contains('ab-work');
   photos=[...project.querySelectorAll('.ab-photo img')];
   for(const extra of project.querySelectorAll('template'))photos.push(...extra.content.querySelectorAll('img'));
   dialog.querySelector('#ab-gallery-name').textContent=request.dataset.abProject;
   quote.dataset.abProject=request.dataset.abProject;
   quote.dataset.abService=request.dataset.abService;
   quote.dataset.abObject=request.dataset.abObject||'Балкон';
   quote.textContent=request.textContent;
   nav.hidden=photos.length<2;
   show(photos.indexOf(button.querySelector('img')));
   dialog.showModal();
   dialog.scrollTop=0;
 }));
 previous.addEventListener('click',()=>show(active-1));
 next.addEventListener('click',()=>show(active+1));
 dialog.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||nav.hidden)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}
 });
 stage.addEventListener('touchstart',e=>{
   touchStart=e.touches.length===1?e.touches[0]:null;
 },{passive:true});
 stage.addEventListener('touchcancel',()=>{touchStart=null;});
 stage.addEventListener('touchend',e=>{
   if(!touchStart||nav.hidden)return;
   const dx=e.changedTouches[0].clientX-touchStart.clientX;
   const dy=e.changedTouches[0].clientY-touchStart.clientY;
   touchStart=null;
   if(Math.abs(dx)>Math.max(40,1.5*Math.abs(dy)))show(active+(dx<0?1:-1));
 },{passive:true});
 dialog.querySelector('.ab-dismiss').addEventListener('click',()=>dialog.close());
 quote.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{
   if(dialog.open)return;
   touchStart=null;
   stage.replaceChildren();
 });
})();
