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
export const pvcCover='owner-projects/'+photos[0][0];

const zoomIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';

export function pvcPortfolio(esc,button){
 const batch=6;
 const tiles=photos.map(([file,width,height,alt],i)=>{
   const src='/assets/owner-projects/'+file;
   return `<a class="pvc-photo" href="${src}" aria-label="Увеличить фото ${i+1} из ${photos.length}. ${esc(alt)}" aria-haspopup="dialog"${i>=batch?' hidden':''}>
      <img src="${src}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt)}" srcset="${src} ${width}w" sizes="(max-width:767px) 46vw, (max-width:1513px) 30vw, 453px">
      ${zoomIcon}
    </a>`;
 });
 return `<section class="pvc-works" id="before-after" aria-labelledby="pvc-title">
  <div class="ab-wrap">
   <div class="pvc-intro">
    <div>
     <h2 id="pvc-title">ПВХ-панели <span>«ВЕК»</span></h2>
     <p>Доступный способ обновить стены и потолок на застеклённом балконе или лоджии. Подберём оттенок панелей под пол, окна и мебель.</p>
    </div>
    <ul>
     <li>Однотонные панели, под дерево или камень</li>
     <li>Монтаж без штукатурки и покраски стен</li>
     <li>Панели не боятся влаги, их легко протирать</li>
    </ul>
   </div>
   <div class="pvc-heading">
    <h3 id="pvc-examples">Наши работы</h3>
    <span role="status" aria-atomic="true">${batch} из ${photos.length} фото</span>
   </div>
   <div class="pvc-grid" id="pvc-grid" role="group" aria-labelledby="pvc-examples">
    ${tiles.join('\n    ')}
   </div>
   <button class="pvc-more" type="button" aria-controls="pvc-grid" hidden>Показать ещё<svg aria-hidden="true" viewBox="0 0 16 10" width="16" height="10"><path d="m2 2 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <noscript><style>.pvc-grid .pvc-photo[hidden]{display:block!important}.pvc-heading span{display:none}</style></noscript>
   <div class="pvc-actions">
    ${button('Рассчитать стоимость','#finishing-calculator','pvc-calculate',false)}
    ${button('Получить консультацию','#quiz','button-outline',false)}
   </div>
  </div>
 </section>`;
}
