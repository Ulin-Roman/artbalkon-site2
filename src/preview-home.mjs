import {readFileSync} from 'node:fs';
import {newFinishingNavigation,newGlazingNavigation} from './landing-pages.mjs';
import {jpegDimensions} from '../scripts/jpeg-dimensions.mjs';
import {telegramProjects} from './preview-projects.mjs';

const portfolio=readFileSync(new URL('./preview-portfolio.html',import.meta.url),'utf8');

function renderPortfolio(esc,projectDisplayTitle){
 const cards=telegramProjects.map(project=>{
   const title=esc(projectDisplayTitle(project));
   const photos=project.photos.map(({file,alt,stage})=>{
     const src='/assets/owner-projects/'+file;
     const {width,height}=jpegDimensions(readFileSync(new URL('../public'+src,import.meta.url)));
     const note=stage?' data-stage="'+esc(stage)+'"':'';
     return `<img src="${esc(src)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt)}"${note}>`;
   });
   const action=project.object==='Лоджия'?'Рассчитать похожую лоджию':'Рассчитать похожий балкон';
   return `<article class="ab-tg-work">
     <button class="ab-photo" type="button" aria-haspopup="dialog" aria-label="Смотреть фото проекта «${title}»">
       ${photos[0]}<span>${photos.length} фото</span>
     </button>
     <template>${photos.slice(1).join('')}</template>
     <h3>${title}</h3>
     <p>${esc(project.description)}</p>
     <button type="button" class="ab-btn" aria-haspopup="dialog" data-ab-project="${title}" data-ab-service="${esc(project.service)}" data-ab-object="${esc(project.object)}">${action}</button>
   </article>`;
 });
 return portfolio.replace('<!--TELEGRAM_PROJECTS-->',()=>cards.join('\n'));
}

const glazingTypes=[
 ['Тёплое остекление','teploe-osteklenie'],
 ['Холодное остекление','holodnoe-osteklenie'],
 ['Панорамное остекление','panoramnoe-osteklenie'],
 ['Французское остекление','frantsuzskoe-osteklenie'],
 ...newGlazingNavigation
];
const serviceHref=(slug,path)=>`${path==='/'+slug+'/'?'aria-current="page" ':''}href="/${slug}/"`;
const serviceLinks=(items,path)=>items.map(([label,slug])=>`<a ${serviceHref(slug,path)}>${label}</a>`).join('');
const sectionLink=(label,id)=>`<a class="nav-section-link" href="#${id}">${label}</a>`;
export function previewNav(path='/'){
 const serviceMenu=`<details class="ab-catalog">
 <summary>Услуги<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
 <div class="ab-catalog-drop"><div class="ab-catalog-grid">
  <div>
   <a class="ab-category" ${serviceHref('osteklenie-balkonov',path)}>Остекление <span aria-hidden="true">→</span></a>
   ${serviceLinks(glazingTypes,path)}
  </div>
  <div>
   <a class="ab-category" ${serviceHref('otdelka-balkonov',path)}>Отделка <span aria-hidden="true">→</span></a>
   ${serviceLinks(newFinishingNavigation,path)}
  </div>
  <div>
   <strong class="ab-category">Другие услуги</strong>
   ${serviceLinks([
     ['Остекление и отделка под ключ','osteklenie-i-otdelka-balkonov'],
     ['Утепление балконов','uteplenie-balkonov'],
     ['Объединение с комнатой','obedinenie-balkona-s-komnatoj'],
     ['Остекление коттеджей','osteklenie-kottedzhej']
   ],path)}
   <a class="nav-section-link" href="${path==='/'?'':'/'}#services">Все услуги на главной ↓</a>
  </div>
 </div></div>
</details>`;
 return [
  sectionLink('Расчёт','ab-quick'),sectionLink('Наши работы','before-after'),serviceMenu,
  sectionLink('Отзывы','reviews'),sectionLink('Контакты','contacts')
 ].join('');
}

const calculatorIcon=`<svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true">
 <defs><linearGradient id="ab-calc-teal" x2=".75" y2="1"><stop stop-color="#0aaba9"/><stop offset="1" stop-color="#00666b"/></linearGradient></defs>
 <rect x=".5" y=".5" width="27" height="31" rx="7" fill="url(#ab-calc-teal)"/><rect x="4" y="4" width="20" height="7" rx="2.5" fill="#f3fffe"/>
 <path d="M18 7.5h3" stroke="#00797e" stroke-width="2" stroke-linecap="round"/>
 <path d="M6 17h5m-2.5-2.5v5m8-2.5h5.5M6.5 23l4 4m0-4-4 4m10-3.5H22m-5.5 3H22" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>`;
const choices=(name,title,options,selected=0)=>`
 <fieldset class="ab-select ab-${name}"><legend>${title}</legend>
 <div class="ab-options">${options.map((opt,i)=>`<label>
   <input type="radio" form="ab-contact-form" name="${name}" value="${opt}"${i===selected?' checked':''}>
   <span>${opt==='Меньше 3 м'?'<span class="ab-wide">Меньше 3 м</span><span class="ab-small">&lt; 3 м</span>':opt}</span>
 </label>`).join('')}</div></fieldset>`;

const channelIcons={
 Telegram:'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.8068 2.43638C13.8068 2.43638 15.1018 1.93138 14.9934 3.15771C14.9578 3.66271 14.6341 5.43038 14.3821 7.34205L13.5188 13.0054C13.5188 13.0054 13.4468 13.835 12.7991 13.9794C12.1518 14.1234 11.1804 13.4744 11.0004 13.33C10.8564 13.2217 8.30243 11.5984 7.4031 10.805C7.1511 10.5884 6.8631 10.1557 7.4391 9.65071L11.2164 6.04338C11.6481 5.61005 12.0798 4.60005 10.2811 5.82671L5.24443 9.25338C5.24443 9.25338 4.66876 9.61438 3.58976 9.28971L1.2511 8.56805C1.2511 8.56805 0.387765 8.02705 1.86276 7.48605C5.46043 5.79071 9.88543 4.05938 13.8064 2.43605" fill="#42A0FF"/></svg>',
 MAX:'<img src="/assets/optimized/max-app-icon-128.webp" width="17" height="17" alt="" aria-hidden="true">',
 WhatsApp:'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.00261 1.33337C11.6846 1.33337 14.6693 4.31804 14.6693 8.00004C14.6693 11.682 11.6846 14.6667 8.00261 14.6667C6.82445 14.6687 5.667 14.3569 4.64928 13.7634L1.33861 14.6667L2.23995 11.3547C1.64592 10.3367 1.33388 9.17872 1.33595 8.00004C1.33595 4.31804 4.32062 1.33337 8.00261 1.33337ZM5.73061 4.86671L5.59728 4.87204C5.51108 4.87798 5.42685 4.90062 5.34928 4.93871C5.277 4.97971 5.21099 5.03091 5.15328 5.09071C5.07328 5.16604 5.02795 5.23137 4.97928 5.29471C4.7327 5.61531 4.59993 6.00892 4.60195 6.41337C4.60328 6.74004 4.68861 7.05804 4.82195 7.35537C5.09461 7.95671 5.54328 8.59337 6.13528 9.18337C6.27795 9.32537 6.41795 9.46804 6.56861 9.60071C7.30424 10.2483 8.1808 10.7154 9.12861 10.9647L9.50728 11.0227C9.63062 11.0294 9.75395 11.02 9.87795 11.014C10.0721 11.0038 10.2616 10.9512 10.4333 10.86C10.5205 10.8149 10.6057 10.766 10.6886 10.7134C10.6886 10.7134 10.7168 10.6943 10.7719 10.6534C10.8619 10.5867 10.9173 10.5394 10.9919 10.4614C11.0479 10.4036 11.0946 10.3365 11.1319 10.26C11.1839 10.1514 11.2359 9.94404 11.2573 9.77137C11.2733 9.63937 11.2686 9.56737 11.2666 9.52271C11.2639 9.45137 11.2046 9.37737 11.1399 9.34604L10.7519 9.17204C10.7519 9.17204 10.1719 8.91937 9.81728 8.75804C9.78016 8.74188 9.74039 8.73262 9.69995 8.73071C9.65433 8.72594 9.60822 8.73103 9.56474 8.74563C9.52126 8.76024 9.48143 8.78403 9.44795 8.81537C9.44461 8.81404 9.39995 8.85204 8.91795 9.43604C8.89028 9.47322 8.85218 9.50131 8.80848 9.51674C8.76479 9.53218 8.71749 9.53426 8.67261 9.52271C8.62917 9.51113 8.58661 9.49642 8.54528 9.47871C8.46261 9.44404 8.43395 9.43071 8.37728 9.40671C7.99453 9.23998 7.64024 9.01436 7.32728 8.73804C7.24328 8.66471 7.16528 8.58471 7.08528 8.50737C6.82302 8.25618 6.59445 7.97203 6.40528 7.66204L6.36595 7.59871C6.33812 7.55591 6.31531 7.51005 6.29795 7.46204C6.27261 7.36404 6.33861 7.28537 6.33861 7.28537C6.33861 7.28537 6.50061 7.10804 6.57595 7.01204C6.64928 6.91871 6.71128 6.82804 6.75128 6.76337C6.82995 6.63671 6.85461 6.50671 6.81328 6.40604C6.62662 5.95004 6.43373 5.49649 6.23461 5.04537C6.19528 4.95604 6.07861 4.89204 5.97261 4.87937C5.93661 4.87493 5.90061 4.87137 5.86461 4.86871C5.7751 4.86357 5.68534 4.86446 5.59595 4.87137L5.73061 4.86671Z" fill="#0BC436"/></svg>',
 СМС:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.0007 19L3.0707 18.63C3.00425 18.7972 2.98414 18.9792 3.01249 19.1569C3.04084 19.3346 3.1166 19.5013 3.23178 19.6395C3.34696 19.7777 3.4973 19.8823 3.66695 19.9422C3.83659 20.0022 4.01926 20.0152 4.1957 19.98L4.0007 19ZM8.70671 18.064L9.18071 17.183L8.8637 17.013L8.5117 17.083L8.70671 18.064ZM5.6247 14.917L6.5547 15.287L6.7177 14.873L6.5217 14.474L5.6247 14.917ZM19.0007 12C19.0007 15.246 16.1477 18 12.4707 18V20C17.1117 20 21.0007 16.486 21.0007 12H19.0007ZM5.9417 12C5.9417 8.754 8.7957 6 12.4717 6V4C7.8307 4 3.9407 7.514 3.9407 12H5.9417ZM12.4717 6C16.1477 6 19.0007 8.754 19.0007 12H21.0007C21.0007 7.514 17.1127 4 12.4717 4V6ZM12.4707 18C11.2657 18 10.1437 17.7 9.18071 17.183L8.23271 18.944C9.53603 19.6427 10.9919 20.0056 12.4707 20V18ZM4.1957 19.98L8.9017 19.044L8.5117 17.083L3.8057 18.019L4.1957 19.981V19.98ZM6.5217 14.474C6.14101 13.7048 5.94322 12.8583 5.9417 12H3.9407C3.9407 13.2 4.2227 14.338 4.7267 15.36L6.5217 14.474ZM4.6957 14.547L3.0707 18.631L4.9287 19.369L6.5527 15.286L4.6947 14.547H4.6957Z" fill="currentColor"/><path d="M9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13Z" fill="currentColor"/><path d="M12.5 13C13.0523 13 13.5 12.5523 13.5 12C13.5 11.4477 13.0523 11 12.5 11C11.9477 11 11.5 11.4477 11.5 12C11.5 12.5523 11.9477 13 12.5 13Z" fill="currentColor"/><path d="M16 13C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11C15.4477 11 15 11.4477 15 12C15 12.5523 15.4477 13 16 13Z" fill="currentColor"/></svg>'
};
function contactChannels(uiIcon){
 return [
  ['Звонок','Позвоните мне',uiIcon('phone')],
  ['Telegram','Напишите в Telegram',channelIcons.Telegram],
  ['MAX','Напишите в MAX',channelIcons.MAX],
  ['WhatsApp','Напишите в WhatsApp',channelIcons.WhatsApp],
  ['СМС','Отправьте СМС',channelIcons.СМС]
 ];
}
const estimateFields=`<input type="hidden" name="calculation">
    <input class="ab-entry" type="text" name="name" aria-label="Ваше имя" autocomplete="given-name" placeholder="Ваше имя" maxlength="70" required>
    <input class="ab-entry" type="tel" name="phone" aria-label="Номер телефона" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" maxlength="18" required>`;
function contactDialog(consent,uiIcon){
 const channels=contactChannels(uiIcon);
 return `<dialog class="ab-contact" id="ab-contact" aria-labelledby="ab-contact-heading">
  <div class="ab-contact-body">
   <button type="button" class="ab-close" aria-label="Закрыть окно расчёта"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true"><path d="M4 4l18 18M22 4 4 22" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg></button>
   <h2 id="ab-contact-heading">Как получить расчёт?</h2>
   <form id="ab-contact-form" data-lead-form="callback" novalidate>
    <div class="ab-review">
     <strong data-ab-summary></strong><span data-ab-size></span><span data-ab-case hidden></span>
    </div>
    ${estimateFields}
    <fieldset class="ab-channel">
     <legend>Куда отправить расчёт?</legend>
     <div class="ab-options">${channels.map(([label,value,icon],i)=>`<label>
      <input type="radio" name="channel" value="${value}"${i===0?' checked':''}>
      <span>${icon}<span>${label}</span></span>
     </label>`).join('')}</div>
    </fieldset>
    <button type="submit" class="ab-btn" disabled>Получить расчёт стоимости</button>
    ${consent('ab-consent')}
    <p class="form-error" role="status"></p>
   </form>
  </div>
 </dialog>`;
}

function workQuestion(slug){
 if(!slug)return ['Какие работы нужны?',['Всё под ключ','Остекление','Утепление','Отделка']];
 if(slug.startsWith('otdelka-'))return ['Что включить в расчёт?',['Только отделку','С утеплением','С остеклением','Всё под ключ']];
 if(slug==='uteplenie-balkonov')return ['Что утеплить?',['Всё целиком','Пол','Стены','Потолок']];
 if(slug==='obedinenie-balkona-s-komnatoj')return ['С чем хотите объединить?',['С кухней','С гостиной','Со спальней','Другое']];
 if(['osteklenie-balkonov','osteklenie-kottedzhej','osteklenie-i-otdelka-balkonov'].includes(slug))
  return ['Какое остекление нужно?',['Тёплое','Холодное','Панорамное','Нужен совет']];
 return ['Какие работы нужны?',['Только остекление','С демонтажем','С отделкой','Всё под ключ']];
}

function estimateQuestions(service){
 const cottage=service?.slug==='osteklenie-kottedzhej';
 return [
  ['object','Что у вас?',cottage?['Дом','Терраса','Веранда']:['Балкон','Лоджия','Не уверен']],
  ['service',...workQuestion(service?.slug)],
  cottage?['count','Сколько проёмов?',['1–3','4–6','7 и более','Не знаю'],3]
   :['length','Примерная длина балкона',['Меньше 3 м','3–4 м','Больше 4 м','Не знаю'],3]
 ];
}

function quickForm({consent,uiIcon,gift,service,esc}){
 const cottage=service?.slug==='osteklenie-kottedzhej';
 return `<div class="ab-request">
 <div class="ab-gift gift-banner">${gift}</div>
 <div class="ab-sheet" id="ab-quick" ${service?'data-ab-topic="'+esc(service.title)+'"':'data-inline-estimate'} role="group" aria-labelledby="ab-quick-heading">
   <div id="ab-options">
     <h2 tabindex="-1" id="ab-quick-heading">${calculatorIcon} <span>Бесплатный расчёт<span class="ab-wide"> стоимости</span></span></h2>
     ${estimateQuestions(service).map(([name,label,values,selected])=>
       choices(name,name==='length'?'<span data-ab-length>'+label+'</span>':label,values,selected)).join('')}
     <div class="ab-actions" role="group" aria-label="Как получить расчёт">
       <button class="ab-btn ab-next" type="button" data-ab-route="phone" aria-haspopup="dialog" aria-controls="ab-contact">${uiIcon('phone')} По телефону</button>
       <button class="ab-btn ab-next" type="button" data-ab-route="messenger" aria-haspopup="dialog" aria-controls="ab-contact">${uiIcon('chat')} В мессенджер</button>
     </div>
   </div>
 </div>
 ${contactDialog(consent,uiIcon)}
 ${cottage?'<a class="ab-detail" href="#before-after">Посмотреть наши работы <span aria-hidden="true">↓</span></a>'
  :'<a class="ab-detail" href="#finishing-calculator">Рассчитать самостоятельно<span class="ab-wide"> по размерам</span> <span aria-hidden="true">↓</span></a>'}
 </div>`;
}
const checks=['Замер и смета бесплатно','Фиксируем стоимость в договоре','Гарантия до 5 лет по договору','Вывозим мусор после работ'];
export function previewHero({consent,ratings,uiIcon,gift,esc,projectDisplayTitle,service,price='',heading='Балконы и лоджии<br> под ключ в Москве<br> <span>и Московской области</span>'}){
 return `<section class="ab-hero ab-wrap" aria-labelledby="ab-h1"${service?'':' id="quiz"'}>
   <div class="ab-offer">
     <h1 id="ab-h1">${heading}</h1>${price}
     <ul>${checks.map(v=>`<li>${v}</li>`).join('')}</ul>
   </div>
   ${quickForm({consent,uiIcon,gift,service,esc})}
   ${ratings}
 </section>${miniEstimate(consent,uiIcon,service)}${service?'':renderPortfolio(esc,projectDisplayTitle)}`;
}
const tasks=[
 ['Остекление','osteklenie-balkonov','Подберём профиль и окна под ваши задачи.','M4 3h16v18H4zM12 3v18M4 9h16M9 13v3M15 13v3'],
 ['Утепление','uteplenie-balkonov','Утеплим стены, пол и потолок лоджии.','M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5'],
 ['Отделка','otdelka-balkonov','Подберём материалы, цвет и освещение.','M4 4h14v6H4zM18 7h3v6H11v3M9 16h4v6H9z'],
 ['Под ключ','osteklenie-i-otdelka-balkonov','Соберём остекление и отделку в одну смету.','M3 11l9-8 9 8M6 9v12h12V9M10 21v-7h4v7']
];
export function previewServices(glazing){
 return `<section class="ab-services" id="services" aria-labelledby="ab-services-heading"><div class="ab-wrap">
   <h2 class="ab-title" id="ab-services-heading">Что вы хотите сделать на балконе?</h2>
   <div class="ab-tasks">${tasks.map(([label,slug,copy,path])=>`<a href="/${slug}/">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>
    <h3>${label} <span aria-hidden="true">→</span></h3><p>${copy}</p></a>`).join('')}</div>
   <div class="ab-related">${serviceLinks(glazingTypes.slice(0,2))}<a href="/obedinenie-balkona-s-komnatoj/">Объединение с комнатой</a><a href="/osteklenie-kottedzhej/">Остекление коттеджей</a></div>
  </div>
  <details class="ab-details"><summary>Сравнить тёплое и холодное остекление</summary>
   ${glazing}
   <section id="complex-options" class="ab-wrap"><h3>Что ещё можно включить в проект под ключ</h3>
   <p>Установим крышу над балконом, спланируем шкафы и столешницы, проложим проводку под светильники и розетки. Эти работы выполняем в составе комплексного заказа.</p></section>
  </details>
 </section>`;
}
const stages=[
 ['Бесплатный замер','Договоримся об удобном времени. На месте проверим размеры и состояние балкона.'],
 ['Смета и договор','Согласуем материалы и перечень работ. Зафиксируем итоговую стоимость в договоре.'],
 ['Монтаж и приёмка','Установим окна, выполним согласованные работы и вместе с вами проверим результат.']
];
export function previewSteps(){
 return `<section id="about" class="ab-wrap ab-steps">
  <h2 class="ab-title">Как мы работаем</h2>
  <ol>${stages.map(([title,text])=>`<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
 </section>
 <section class="ab-wrap ab-clean" id="waste-removal"><h3>После работ вывозим мусор</h3><p>Заранее согласуем вывоз старых рам и строительного мусора.</p></section>`;
}

// A projecting balcony and a recessed loggia, with no extra image downloads.
function objectDrawing(label){
 if(label!=='Балкон'&&label!=='Лоджия')return '';
 const balcony=label==='Балкон';
 return `<svg viewBox="0 0 124 80" width="124" height="80" fill="none" stroke="#217476" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
  <path d="M17 70V8h90v62" fill="#fff" stroke="#a5cfcd"/>
  <path d="M32 58V17h60v41" fill="#bcebe9"/>
  <path d="M36 40l18-18m-9 19 9-9m19 4 11-11" stroke="#f8ffff" stroke-width="3"/>
  <path d="M55 17v38m14-38v38M32 29h60"/>
  ${balcony?'<path d="M32 58 16 70h92L92 58" fill="#85c5c4"/><path d="M16 48l16-10v20L16 70zm92 0L92 38v20l16 12z" fill="#b4e6df"/>'
    :'<path d="M23 10h78l-9 7H32z" fill="#cfeae5"/><path d="M23 10l9 7v41l-9 8zm78 0-9 7v41l9 8z" fill="#e1f4ef"/>'}
  <g transform="${balcony?'translate(16 47)':'translate(23 43) scale(.848 1)'}">
   <path d="M0 0h92v22H0z" fill="#ecf9f8"/>
   <path d="M8 0v22m11-22v22M30 0v22M41 0v22M52 0v22M63 0v22M74 0v22M85 0v22"/>
   <rect x="-2" y="21" width="96" height="5" rx="1" fill="#86c7c2"/>
  </g>
 </svg>`;
}

function miniEstimate(consent,uiIcon,service){
 const channels=contactChannels(uiIcon);
 const questions=[
  ...estimateQuestions(service),
  ['location','Где находится объект?',['Москва','Московская область']],
  ['timing','Когда планируете начать работы?',['Как можно скорее','В течение месяца','Через 2–3 месяца','Пока прицениваюсь']],
  ['channel','Как удобнее получить расчёт?',channels.map(([label])=>label)]
 ];
 return `<aside class="ab-mini" aria-label="Быстрый расчёт" hidden>
  <button type="button" class="ab-mini-launch" aria-haspopup="dialog" aria-controls="ab-mini-panel" aria-expanded="false">
   <span class="ab-mini-avatar"><img src="/assets/callback-consultant-v9-320.webp" loading="lazy" decoding="async" width="320" height="400" alt="Консультант Арт Балкон" aria-hidden="true"></span>
   <span>Рассчитать стоимость<small>6 вопросов за 1 минуту</small></span>
   <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true"><path d="m8 5 5 5-5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </button>
  <dialog id="ab-mini-panel" aria-labelledby="ab-mini-title">
   <div class="ab-mini-head">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="1.5" width="17" height="21" rx="4"/><path d="M8 6.5h8M8 12h3m-1.5-1.5v3M14 12h2M8 16l2.5 2.5M8 18.5l2.5-2.5M14 16h2m-2 2.5h2"/></svg>
    <strong id="ab-mini-title">Расчёт стоимости</strong>
    <button class="ab-mini-close" type="button" aria-label="Свернуть расчёт"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 5l10 10M5 15 15 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>
   </div>
   <div class="ab-mini-body">
    ${questions.map(([key,title,values],i)=>`<div class="ab-mini-step" data-question="${key}"${i?' hidden':''}>
     <h3 tabindex="-1">${title}</h3>
     <div class="ab-mini-choices${key==='object'&&values[0]==='Балкон'?' ab-mini-pictures':''}">
      ${values.map((label,j)=>`<button type="button" data-answer value="${label}" aria-pressed="false">${key==='object'?objectDrawing(label):key==='channel'?channels[j][2]:''}<span>${label}</span></button>`).join('')}
     </div>
    </div>`).join('')}
    <div class="ab-mini-step" hidden>
     <h3 tabindex="-1">Кому подготовить расчёт?</h3>
     <form id="ab-mini-form" data-lead-form="callback" novalidate>
      <div class="ab-review"></div>
      ${estimateFields}
      <button type="submit" class="ab-btn" disabled>Получить расчёт</button>
      ${consent('ab-mini-consent')}
      <p class="form-error" role="status"></p>
     </form>
    </div>
    <button type="button" class="ab-btn ab-mini-back" hidden>Назад</button>
   </div>
   <div class="ab-mini-progress" role="status"><span></span><strong></strong><div><i></i></div></div>
  </dialog>
 </aside>`;
}
