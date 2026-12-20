import './preview-portfolio.js';
import {phoneIsValid} from '../public/phone-mask.mjs';

function bindServiceMenu(menu,desktop){
 if(!menu)return;
 const trigger=menu.querySelector('summary');
 let hoverOpened=false,leaveTimer;
 function close(){
   clearTimeout(leaveTimer);
   hoverOpened=false;
   menu.open=false;
 }
 if(desktop){
   menu.addEventListener('pointerenter',e=>{
     clearTimeout(leaveTimer);
     if(e.pointerType==='mouse'&&!menu.open){
       hoverOpened=true;
       menu.open=true;
     }
   });
   menu.addEventListener('pointerleave',e=>{
     if(e.pointerType==='mouse'&&!menu.querySelector(':focus-visible')){
       leaveTimer=setTimeout(close,180);
     }
   });
   // The first click following a mouse hover should keep the links open.
   trigger.addEventListener('click',e=>{
     if(hoverOpened&&menu.open&&e.detail>0)e.preventDefault();
     hoverOpened=false;
   });
   menu.addEventListener('focusin',()=>clearTimeout(leaveTimer));
   menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))close()});
 }
 document.addEventListener('click',e=>{
   if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))close();
 });
 document.addEventListener('keydown',e=>{
   if(menu.open&&e.key==='Escape'){
     e.preventDefault();
     e.stopPropagation();
     close();
     trigger.focus({preventScroll:true});
   }
 },true);
 addEventListener('pageshow',close);
}
bindServiceMenu(document.querySelector('.desktop-nav .ab-catalog'),true);
bindServiceMenu(document.querySelector('.mobile-menu-links .ab-catalog'),false);

const options=document.querySelector('#ab-quick');
const contact=document.querySelector('#ab-contact');
if(options&&contact){
 const form=contact.querySelector('form');
 const description=form.querySelector('[data-ab-case]');
 const summary=form.querySelector('[data-ab-summary]');
 const size=form.querySelector('[data-ab-size]');
 const lengthLabel=options.querySelector('[data-ab-length]');
 const nameInput=form.elements.namedItem('name');
 const number=form.elements.namedItem('phone');
 const consent=form.elements.namedItem('consent');
 const submit=form.querySelector('[type="submit"]');
 const get=name=>form.elements.namedItem(name).value;
 let project='';
 function summarize(){
  if(!submit.isConnected)return;
  const object=get('object')==='Не уверен'?'Балкон или лоджия':get('object');
  const service=get('service');
  const topic=options.dataset.abTopic;
  let dimension;
  if(lengthLabel){
   const length=get('length');
   lengthLabel.textContent='Примерная длина'+(object==='Балкон'?' балкона':object==='Лоджия'?' лоджии':'');
   dimension=length==='Не знаю'?'Длину уточним на замере':'Длина — '+length.toLowerCase();
  }else{
   const count=get('count');
   dimension=count==='Не знаю'?'Число проёмов уточним':'Проёмов — '+count;
  }
  summary.textContent=topic||(service==='Всё под ключ'?object+' под ключ':object+' · '+service.toLowerCase());
  size.textContent=topic?[object,service,dimension].join(' · '):dimension;
  description.hidden=!project;
  description.textContent=project?'По образцу «'+project+'»':'';
  form.elements.calculation.value=[summary.textContent,size.textContent,description.textContent,get('channel')].filter(Boolean).join(' · ');
 }
 function updateSubmit(){
  if(!submit.isConnected||submit.hasAttribute('aria-busy'))return;
  submit.disabled=!nameInput.value.trim()||!phoneIsValid(number.value)||!consent.checked;
 }
 options.addEventListener('change',e=>{
   if(['service','object'].includes(e.target.name))project='';
   summarize();
 });
 form.addEventListener('input',updateSubmit);
 form.addEventListener('change',updateSubmit);
 form.addEventListener('submit',summarize,true);
 const channels=form.querySelector('.ab-channel');
 channels.addEventListener('change',summarize);
 const [call,messenger]=channels.querySelectorAll('input');
 const contactHeading=contact.querySelector('h2');
 const defaultHeading=contactHeading.textContent;
 function openContact(route){
   if(contact.open)return;
   if(!submit.isConnected){contact.showModal();return}
   const phone=route==='phone',chat=route==='messenger';
   channels.hidden=phone;
   channels.querySelector('legend').textContent=chat?'Куда отправить расчёт?':'Способ связи';
   call.closest('label').hidden=chat;
   call.disabled=chat;
   if(phone)call.checked=true;
   if(chat&&call.checked)messenger.checked=true;
   contactHeading.textContent=phone?'Рассчитаем цену по вашим параметрам по телефону':chat?'Рассчитаем цену по вашим параметрам и отправим в мессенджер':defaultHeading;
   summarize();
   updateSubmit();
   nameInput.autofocus=matchMedia('(pointer: fine)').matches;
   contact.showModal();
   contact.scrollTop=0;
 }
 for(const button of options.querySelectorAll('.ab-next')){
   button.addEventListener('click',()=>openContact(button.dataset.abRoute));
 }
 contact.querySelector('.ab-close').addEventListener('click',()=>contact.close());
 contact.addEventListener('click',e=>{if(e.target===contact)contact.close()});
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-ab-project]');
  if(button){
    project=button.dataset.abProject;
    form.elements.namedItem('object').value=button.dataset.abObject||'Балкон';
    form.elements.namedItem('service').value=button.dataset.abService;
    openContact('project');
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
   for(const action of document.querySelectorAll('.ab-request,.ab-work-grid .ab-btn,.ab-tasks'))observer.observe(action);
 }
 addEventListener('hashchange',expandTarget);
 addEventListener('pageshow',()=>{summarize();expandTarget()});
 summarize();
}
