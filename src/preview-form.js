import './preview-portfolio.js';

const form=document.querySelector('#ab-quick');
if(form){
 const options=form.querySelector('#ab-options');
 const contact=form.querySelector('#ab-contact');
 const description=form.querySelector('[data-ab-case]');
 const summary=form.querySelector('[data-ab-summary]');
 const size=form.querySelector('[data-ab-size]');
 const lengthLabel=form.querySelector('[data-ab-length]');
 const get=name=>form.elements.namedItem(name).value;
 let project='';
 function summarize(){
  const object=get('object')==='Не уверен'?'Балкон или лоджия':get('object');
  const service=get('service');
  const length=get('length');
  lengthLabel.textContent='Примерная длина'+(object==='Балкон'?' балкона':object==='Лоджия'?' лоджии':'');
  summary.textContent=service==='Всё под ключ'?object+' под ключ':object+' · '+service.toLowerCase();
  size.textContent=length==='Не знаю'?'Длину уточним на замере':'Длина — '+length.toLowerCase();
  description.hidden=!project;
  description.textContent=project?'По образцу «'+project+'»':'';
  form.elements.calculation.value=[summary.textContent,size.textContent,description.textContent,get('channel')].filter(Boolean).join(' · ');
 }
 function step(second,fromGallery=false){
  summarize();
  contact.hidden=!second;
  options.hidden=second;
  const heading=(second?contact:options).querySelector('h2');
  form.setAttribute('aria-labelledby',heading.id);
  heading.focus({preventScroll:true});
  if(fromGallery||form.getBoundingClientRect().top<72||matchMedia('(max-width:900px)').matches){
    form.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
 }
 form.addEventListener('change',e=>{
   if(['service','object'].includes(e.target.name))project='';
   summarize();
 });
 form.querySelector('.ab-next').addEventListener('click',()=>step(true));
 form.querySelector('.ab-back').addEventListener('click',()=>step(false));
 form.addEventListener('submit',e=>{
   if(!options.hidden){ e.preventDefault();e.stopImmediatePropagation();step(true);return; }
   summarize();
 },true);
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-ab-project]');
  if(button){
    project=button.dataset.abProject;
    form.elements.namedItem('object').value='Балкон';
    form.elements.namedItem('service').value=button.dataset.abService;
    step(true,true);
  }else if(e.target.closest('a[href="#ab-quick"]')&&options.hidden){
    step(false);
  }
 });
 const expandTarget=()=>{
  if(['#complex-options','#cold-warm-balcony'].includes(location.hash)){
    const section=document.querySelector(location.hash);
    const details=section?.closest('details');
    if(!details)return;
    details.open=true;
    section.scrollIntoView({block:'start'});
  }
 };
 const up=document.querySelector('#scroll-top');
 if(up&&typeof IntersectionObserver!=='undefined'){
   const visible=new Set();
   const observer=new IntersectionObserver(entries=>{
     for(const {isIntersecting,target} of entries){
       if(isIntersecting)visible.add(target);
       else visible.delete(target);
     }
     up.classList.toggle('ab-near-action',visible.size>0);
   });
   for(const action of document.querySelectorAll('.ab-request,.ab-work .ab-btn,.ab-tasks'))observer.observe(action);
 }
 addEventListener('hashchange',expandTarget);
 addEventListener('pageshow',()=>{summarize();expandTarget()});
 summarize();
}
