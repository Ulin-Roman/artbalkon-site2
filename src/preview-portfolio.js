(()=>{
 const root=document.querySelector('#before-after');
 if(!root)return;
 const albums=new WeakMap();
 const make=(tag,cls,text)=>{
   const el=document.createElement(tag);
   el.className=cls;
   if(text)el.textContent=text;
   return el;
 };
 const control=(cls,label)=>{
   const el=make('button',cls);
   el.type='button';
   el.setAttribute('aria-label',label);
   return el;
 };
 function swipe(area,move){
   let start=null;
   area.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
   area.addEventListener('touchcancel',()=>{start=null});
   area.addEventListener('touchend',e=>{
     if(!start)return;
     const dx=e.changedTouches[0].clientX-start.clientX;
     const dy=e.changedTouches[0].clientY-start.clientY;
     start=null;
     if(Math.abs(dx)>Math.max(40,1.5*Math.abs(dy)))move(dx<0?1:-1);
   },{passive:true});
 }
 function mountAlbum(card,id){
   const service=card.querySelector('.before-after-compare');
   const pair=card.querySelector('.ab-pair');
   const main=service||pair||card.querySelector('.ab-photo');
   const request=card.querySelector('[data-ab-project]');
   const images=[...main.querySelectorAll('img')];
   const extra=card.querySelector('template');
   if(extra)images.push(...extra.content.querySelectorAll('img'));
   if(images.length<2)return;
   const frames=service?[...main.querySelectorAll('.before-after-preview>span')]:[];
   const name=service?service.dataset.title:request.dataset.abProject;
   const stage=make('div','ab-album-stage');
   const row=make('div','ab-thumbs');
   const badge=make('span','ab-count-photo');
   const label=make('span','ab-album-label');
   const left=control('ab-album-prev','Предыдущее фото');
   const right=control('ab-album-forward','Следующее фото');
   main.before(stage,row);
   stage.append(main,left,right,label,badge);
   badge.setAttribute('aria-live','polite');
   badge.setAttribute('aria-atomic','true');
   row.setAttribute('role','group');
   row.setAttribute('aria-label','Фото проекта «'+name+'»');
   if(service){
     const title=make('h3','ab-project-name',name);
     main.querySelector('.before-after-title').remove();
     row.after(title);
     frames.reverse();
     images.reverse();
     card.querySelector('.before-after-lead').classList.add('ab-btn');
   }else if(!pair){
     main.querySelector('span').remove();
   }
   const labels=images.map((img,i)=>service?['После','До'][i]:pair?['До','После','Другой ракурс'][i]:img.dataset.stage);
   let current=0;
   const thumbs=images.map((img,i)=>{
     const thumb=control('ab-thumb','Фото '+(i+1)+' из '+images.length+'. '+img.alt);
     const small=img.cloneNode();
     small.alt='';
     small.loading='lazy';
     if(small.srcset)small.sizes='(max-width:767px) 22vw, 155px';
     thumb.append(small);
     thumb.addEventListener('click',()=>select(i));
     row.append(thumb);
     return thumb;
   });
   if(service){
     const compare=make('button','ab-project-info ab-compare-link','Сравнить');
     compare.type='button';
     compare.setAttribute('aria-label',service.getAttribute('aria-label'));
     compare.addEventListener('click',()=>service.click());
     row.append(compare);
   }
   function select(index){
     current=(index+images.length)%images.length;
     // Keep a single row of four previews, including on the last page of a long album.
     const start=Math.min(Math.floor(current/4)*4,Math.max(0,thumbs.length-4));
     thumbs.forEach((thumb,i)=>{
       thumb.hidden=i<start||i>=start+4;
       thumb.setAttribute('aria-pressed',String(i===current));
     });
     if(service){
       if(images[current].srcset)images[current].sizes='(max-width:767px) 92vw, (max-width:1513px) 46vw, 652px';
       frames.forEach((f,i)=>f.setAttribute('aria-hidden',String(i!==current)));
     }else{
       const button=pair?pair.querySelector('.ab-photo'):main;
       const photo=images[current].cloneNode();
       if(photo.srcset)photo.sizes='(max-width:767px) 92vw, (max-width:1513px) 46vw, 652px';
       button.querySelector('img').replaceWith(photo);
       button.setAttribute('aria-label','Увеличить фото '+(current+1)+' из '+images.length+'. '+name);
     }
     badge.textContent=(current+1)+' / '+images.length;
     label.textContent=labels[current]||'';
   }
   if(pair){
     pair.querySelector('.ab-photo span').remove();
     pair.querySelector('.ab-photo:last-child').remove();
   }
   const move=delta=>select(current+delta);
   left.addEventListener('click',()=>move(-1));
   right.addEventListener('click',()=>move(1));
   swipe(main,move);
   card.addEventListener('keydown',e=>{
     if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
     if(!e.target.closest('.ab-thumb')&&!stage.contains(e.target))return;
     e.preventDefault();
     move(e.key==='ArrowLeft'?-1:1);
     if(row.contains(e.target))thumbs[current].focus({preventScroll:true});
   });
   if(request){
     const meta=make('div','ab-album-meta');
     const object=make('span','ab-kind',request.dataset.abObject||'Балкон');
     const work=make('span','ab-scope',request.dataset.abService);
     const more=make('button','ab-project-info','Подробнее');
     const text=card.querySelector('p');
     text.id='ab-description-'+id;
     text.hidden=true;
     more.type='button';
     more.setAttribute('aria-controls',text.id);
     more.setAttribute('aria-expanded','false');
     more.addEventListener('click',()=>{
       text.hidden=!text.hidden;
       more.setAttribute('aria-expanded',String(!text.hidden));
       more.textContent=text.hidden?'Подробнее':'Свернуть';
     });
     meta.append(object,work,more);
     row.after(meta);
     albums.set(card,{images,select,get current(){return current}});
   }
   card.classList.add('ab-album');
   select(0);
 }
 root.querySelectorAll('.ab-tg-work,.ab-work,.before-after-card').forEach(mountAlbum);
 if(!root.classList.contains('ab-works'))return;

 const tabList=root.querySelector('.ab-work-tabs');
 const tabs=[...tabList.querySelectorAll('[role="tab"]')];
 const projects=[...root.querySelectorAll('.ab-tg-work')];
 const more=root.querySelector('.ab-more');
 const batch=4;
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
 let photos=[],active=0,comparison=false,album=null;
 function show(index){
   active=(index+photos.length)%photos.length;
   album?.select(active);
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
   album=albums.get(project);
   photos=album?album.images:[...project.querySelectorAll('.ab-photo img')];
   dialog.querySelector('#ab-gallery-name').textContent=request.dataset.abProject;
   quote.dataset.abProject=request.dataset.abProject;
   quote.dataset.abService=request.dataset.abService;
   quote.dataset.abObject=request.dataset.abObject||'Балкон';
   quote.textContent=request.textContent;
   nav.hidden=photos.length<2;
   show(album?album.current:0);
   dialog.showModal();
   dialog.scrollTop=0;
 }));
 previous.addEventListener('click',()=>show(active-1));
 next.addEventListener('click',()=>show(active+1));
 dialog.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||nav.hidden)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}
 });
 swipe(stage,delta=>{if(!nav.hidden)show(active+delta)});
 dialog.querySelector('.ab-dismiss').addEventListener('click',()=>dialog.close());
 quote.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{
   if(dialog.open)return;
   album=null;
   stage.replaceChildren();
 });
})();
