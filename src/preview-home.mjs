import {readFileSync} from 'node:fs';
import {company} from './content.mjs';
import {newFinishingNavigation,newGlazingNavigation} from './landing-pages.mjs';

const portfolio=readFileSync(new URL('./preview-portfolio.html',import.meta.url),'utf8');

const glazingTypes=[
 ['Тёплое остекление','teploe-osteklenie'],
 ['Холодное остекление','holodnoe-osteklenie'],
 ['Панорамное остекление','panoramnoe-osteklenie'],
 ['Французское остекление','frantsuzskoe-osteklenie'],
 ...newGlazingNavigation
];
const serviceLinks=items=>items.map(([label,slug])=>`<a href="/${slug}/">${label}</a>`).join('');
const sectionLink=(label,id)=>`<a class="nav-section-link" href="#${id}">${label}</a>`;
const serviceMenu=`<details class="ab-catalog">
 <summary>Услуги<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
 <div class="ab-catalog-drop"><div class="ab-catalog-grid">
  <div>
   <a class="ab-category" href="/osteklenie-balkonov/">Остекление <span aria-hidden="true">→</span></a>
   ${serviceLinks(glazingTypes)}
  </div>
  <div>
   <a class="ab-category" href="/otdelka-balkonov/">Отделка <span aria-hidden="true">→</span></a>
   ${serviceLinks(newFinishingNavigation)}
  </div>
  <div>
   <strong class="ab-category">Другие услуги</strong>
   ${serviceLinks([
     ['Остекление и отделка под ключ','osteklenie-i-otdelka-balkonov'],
     ['Утепление балконов','uteplenie-balkonov'],
     ['Объединение с комнатой','obedinenie-balkona-s-komnatoj'],
     ['Остекление коттеджей','osteklenie-kottedzhej']
   ])}
   ${sectionLink('Все услуги на главной ↓','services')}
  </div>
 </div></div>
</details>`;
export const previewNav=[
 sectionLink('Расчёт','ab-quick'),sectionLink('Наши работы','before-after'),serviceMenu,
 sectionLink('Отзывы','reviews'),sectionLink('Контакты','contacts')
].join('');

const calculatorIcon=`<svg width="26" height="31" viewBox="0 0 26 31" fill="none" aria-hidden="true">
 <rect x="1" y="1" width="24" height="29" rx="5" fill="#00797e"/><rect x="5" y="5" width="16" height="6" rx="1.5" fill="white"/>
 <path d="M7 17h.1m5.9 0h.1m5.9 0h.1M7 23h.1m5.9 0h.1m5.9 0h.1" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>`;
const choices=(name,title,options,selected=0)=>`
 <fieldset class="ab-select ab-${name}"><legend>${title}</legend>
 <div class="ab-options">${options.map((opt,i)=>`<label>
   <input type="radio" name="${name}" value="${opt}"${i===selected?' checked':''}>
   <span>${name==='length'&&i===0?'<span class="ab-wide">Меньше 3 м</span><span class="ab-small">&lt; 3 м</span>':opt}</span>
 </label>`).join('')}</div></fieldset>`;

function quickForm(consent){
 return `<div class="ab-request">
 <form class="ab-sheet" data-lead-form="callback" id="ab-quick" data-inline-estimate aria-labelledby="ab-quick-heading" novalidate>
   <div id="ab-options">
     <h2 tabindex="-1" id="ab-quick-heading">${calculatorIcon} <span>Бесплатный расчёт<span class="ab-wide"> стоимости</span></span></h2>
     ${choices('object','Что у вас?',['Балкон','Лоджия','Не уверен'])}
     ${choices('service','Какие работы нужны?',['Всё под ключ','Остекление','Утепление','Отделка'])}
     ${choices('length','<span data-ab-length>Примерная длина балкона</span>',['Меньше 3 м','3–4 м','Больше 4 м','Не знаю'],3)}
     <p class="ab-hint ab-small">Точный размер уточним на замере.</p>
     <button class="ab-btn ab-next" type="button" aria-controls="ab-contact">Запросить расчёт <span aria-hidden="true">→</span></button>
     <p class="ab-hint ab-wide">На следующем шаге выберите, как с вами связаться.</p>
   </div>
   <div id="ab-contact" hidden>
     <h2 tabindex="-1" id="ab-contact-heading">Как с вами связаться?</h2>
     <div class="ab-review">
       <strong data-ab-summary></strong><span data-ab-size></span>
       <span data-ab-case hidden></span>
       <button class="ab-back" type="button">Изменить параметры</button>
     </div>
     ${choices('channel','Способ связи',['Позвоните мне','Напишите в MAX'])}
     <input type="hidden" name="calculation">
     <label class="ab-number"><span>Ваш номер телефона</span><input type="tel" inputmode="tel" name="phone" autocomplete="tel" placeholder="+7 (___) ___-__-__" required></label>
     ${consent('ab-consent')}
     <button type="submit" class="ab-btn" disabled>Отправить заявку</button>
     <p class="form-error" role="status"></p>
     <p class="ab-hint">Специалист уточнит детали и подготовит предварительный расчёт.</p>
   </div>
 </form>
 <a class="ab-detail" href="#finishing-calculator">Рассчитать самостоятельно<span class="ab-wide"> по размерам</span> <span aria-hidden="true">↓</span></a>
 </div>`;
}
const checks=['Замер и смета бесплатно','Фиксируем стоимость в договоре','Гарантия до 5 лет по договору'];
export function previewHero({consent,rating,yandex,avito}){
 const scores=[[company.reviews,rating,'Яндекс Карты',yandex],[company.avito,'4,9','Авито',avito]];
 return `<section class="ab-hero ab-wrap" aria-labelledby="ab-h1" id="quiz">
   <div class="ab-offer">
     <h1 id="ab-h1">Балконы и лоджии<br> под ключ в Москве<br> <span>и Московской области</span></h1>
     <p class="ab-tagline">Остеклим, утеплим и отделаем балкон.<br> Оборудуем кабинет, зону отдыха или место для хранения вещей.</p>
     <ul>${checks.map(v=>`<li>${v}</li>`).join('')}</ul>
   </div>
   ${quickForm(consent)}
   <div class="ab-scores" role="group" aria-label="Рейтинги и отзывы">
     ${scores.map(([url,score,label,count])=>`<a href="${url}" target="_blank" rel="noopener"><strong>${score}</strong><span class="ab-star" aria-hidden="true">★</span><span class="ab-platform"><b>${label}</b><span>${count}</span></span></a>`).join('')}
   </div>
 </section>${portfolio}`;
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
  <details class="ab-more"><summary>Сравнить тёплое и холодное остекление</summary>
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
