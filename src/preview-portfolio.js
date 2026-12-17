(()=>{
 const root=document.querySelector('.ab-works');
 if(!root)return;
 const dialog=root.querySelector('.ab-gallery');
 const stage=dialog.querySelector('.ab-gallery-image');
 const caption=dialog.querySelector('.ab-gallery-nav span');
 const [previous,next]=dialog.querySelectorAll('.ab-gallery-nav button');
 const quote=dialog.querySelector('[data-ab-project]');
 let photos=[],active=0;
 function show(index){
   active=(index+photos.length)%photos.length;
   const photo=photos[active].cloneNode();
   photo.loading='eager';
   if(photo.srcset)photo.sizes='(max-width:580px) 94vw, 540px';
   stage.replaceChildren(photo);
   caption.textContent=['До','После','Другой ракурс'][active]+' · '+(active+1)+' из '+photos.length;
 }
 root.querySelectorAll('.ab-photo').forEach(button=>button.addEventListener('click',()=>{
   const project=button.closest('.ab-work');
   const request=project.querySelector('[data-ab-project]');
   photos=Array.from(project.querySelectorAll('.ab-photo img'));
   const extra=project.querySelector('template')?.content.querySelector('img');
   if(extra)photos.push(extra);
   dialog.querySelector('#ab-gallery-name').textContent=request.dataset.abProject;
   quote.dataset.abProject=request.dataset.abProject;
   quote.dataset.abService=request.dataset.abService;
   quote.textContent=request.textContent;
   show(photos.indexOf(button.querySelector('img')));
   dialog.showModal();
 }));
 previous.addEventListener('click',()=>show(active-1));
 next.addEventListener('click',()=>show(active+1));
 dialog.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}
 });
 dialog.querySelector('.ab-dismiss').addEventListener('click',()=>dialog.close());
 quote.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>stage.replaceChildren());
})();
