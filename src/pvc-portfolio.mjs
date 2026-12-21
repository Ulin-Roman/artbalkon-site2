// Original photos supplied by the owner for the PVC wall finish.
// scripts/delivery.mjs generates the responsive WebP candidates at build time.
export const pvcSlug='otdelka-balkona-pvh-panelyami';
const photos=[
 ['drive-pvc-dub.jpg',1200,1600,'Лоджия с панелями под белёный дуб и точечными светильниками'],
 ['drive-pvc-white.webp',1280,1280,'Белые ПВХ-панели на стенах лоджии с тёплым оттенком пола'],
 ['drive-pvc-walnut.jpg',1200,1600,'Тёмная отделка балкона под дерево с зелёными подвесными светильниками'],
 ['drive-pvc-silver.webp',1280,1707,'Светло-серые панели на лоджии с широким подоконником'],
 ['drive-pvc-stone.jpg',768,1024,'Панели с рисунком под камень на стенах и откосах лоджии'],
 ['drive-pvc-ash.webp',1280,1707,'Обшивка стен лоджии в серо-бежевых тонах под дерево'],
 ['drive-pvc-sand.webp',1224,1632,'Светлые панели под угловым остеклением балкона'],
 ['drive-pvc-taupe.jpg',1280,960,'Отделка длинной лоджии коричневыми панелями с вертикальным рисунком'],
 ['drive-pvc-beige.webp',1080,1920,'Бежевые стены и белый потолок на длинной лоджии'],
 ['drive-pvc-pale.webp',1280,1707,'Панели под светлое дерево на торце и парапете балкона'],
 ['drive-pvc-oak.webp',1080,1920,'Акцентная стена лоджии с рисунком под дуб в тон полу'],
 ['drive-pvc-linen.jpg',1200,1600,'Отделка стен балкона однотонными панелями песочного оттенка'],
 ['drive-pvc-graphite.webp',1280,1707,'Балкон с серыми стенами и белым реечным потолком'],
 ['drive-pvc-honey.webp',1280,1707,'Светлые панели под дерево и контрастный тёмный пол на балконе'],
 ['drive-pvc-whitewood.jpg',1200,1600,'Светлая обшивка парапета и стен длинной лоджии'],
 ['drive-pvc-lights.jpg',576,1280,'Панели с древесным рисунком на лоджии с потолочной сушилкой'],
 ['drive-pvc-cream.webp',1280,1707,'Однотонная светлая отделка узкого балкона'],
 ['drive-pvc-birch.jpg',1200,1600,'Отделка балкона панелями под дерево при вечернем освещении']
];
export const pvcGallery={
 title:'ПВХ-панели',accent:'«ВЕК»',
 intro:'Доступный способ обновить стены и потолок на застеклённом балконе или лоджии. Подберём оттенок панелей под пол, окна и мебель.',
 benefits:[
  'Однотонные панели, под дерево или камень',
  'Монтаж без штукатурки и покраски стен',
  'Панели не боятся влаги, их легко протирать'
 ],
 photos:photos.map(([file,...meta])=>['owner-projects/'+file,...meta])
};

const zoomIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';

// Reuse the approved PVC layout and its existing selectors on specialist pages.
export function renderServiceGallery(info,{esc,button,buttonIcon}){
 const {photos,examples}=info;
 const batch=Math.min(6,photos.length);
 const single=photos.length===1;
 const sizes=single?'(max-width:767px) 92vw, 680px':'(max-width:767px) 46vw, (max-width:1513px) 30vw, 453px';
 const tiles=photos.map(([file,width,height,alt,focus],i)=>{
   const src='/assets/'+file;
   const label=(examples?'Увеличить иллюстрацию':'Увеличить фото')+(single?'':' '+(i+1)+' из '+photos.length)+'. '+alt;
   return `<a class="pvc-photo" href="${src}" aria-label="${esc(label)}" aria-haspopup="dialog"${i>=batch?' hidden':''}>
      <img src="${src}" data-service-image="${focus||'center'}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt)}" srcset="${src} ${width}w" sizes="${sizes}">
      ${zoomIcon}
    </a>`;
 });
 const count=examples?photos.length+' иллюстраций':batch+' из '+photos.length+' фото';
 const estimate=info.individual
  ?`<button class="button pvc-calculate" type="button" data-service-estimate aria-haspopup="dialog" aria-controls="ab-contact">${buttonIcon('Рассчитать стоимость')}<span class="button-label">Рассчитать стоимость</span></button>`
  :button('Рассчитать стоимость','#finishing-calculator','pvc-calculate',false);
 return `<section class="pvc-works" id="before-after" aria-labelledby="pvc-title">
  <div class="ab-wrap">
   <div class="pvc-intro">
    <div>
     <h2 id="pvc-title">${esc(info.title)} <span>${esc(info.accent)}</span></h2>
     <p>${esc(info.intro)}</p>
    </div>
    <ul>
     ${info.benefits.map(text=>'<li>'+esc(text)+'</li>').join('\n     ')}
    </ul>
   </div>
   <div class="pvc-heading">
    <h3 id="pvc-examples">${esc(examples||info.heading||'Наши работы')}</h3>
    ${single?'':'<span role="status" aria-atomic="true">'+count+'</span>'}
   </div>
   <div class="pvc-grid${single?' pvc-single':''}" id="pvc-grid" role="group" aria-labelledby="pvc-examples">
    ${tiles.join('\n    ')}
   </div>
   <button class="pvc-more" type="button" aria-controls="pvc-grid" hidden>Показать ещё<svg aria-hidden="true" viewBox="0 0 16 10" width="16" height="10"><path d="m2 2 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <noscript><style>.pvc-grid .pvc-photo[hidden]{display:block!important}.pvc-heading span{display:none}</style></noscript>
   <div class="pvc-actions">
    ${estimate}
    ${button('Получить консультацию','#quiz','button-outline',false)}
   </div>
  </div>
 </section>`;
}
