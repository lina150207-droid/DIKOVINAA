const $=s=>document.querySelector(s)
const paths={
 sliders:'M2 7h3m5 0h12M2 17h12m5 0h3M10 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M19 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 star:'M12 0 13.6 8 21 3 16 10.4 24 12 16 13.6 21 21 13.6 16 12 24 10.4 16 3 21 8 13.6 0 12 8 10.4 3 3 10.4 8Z',
 spark:'M12 0C13.2 9 15 11 24 12 15 13 13 15 12 24 11 15 9 13 0 12 9 11 11 9 12 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
 heart:'M12 21S2 14.5 2 8.5C2 3 9 1 12 6.5 15 1 22 3 22 8.5 22 14.5 12 21 12 21Z',
 bag:'M4 7H20L21 21H3ZM8 9V6a4 4 0 0 1 8 0v3',
 menu:'M2 6H22M2 12H22M2 18H22',close:'M5 5L19 19M5 19L19 5',
 arrow:'M1 12H23M15 4L23 12 15 20',sort:'M7 21V3L3 7M17 3V21L21 17'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['spark','star'].includes(k)?'currentColor"':'none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"')+'><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const cats=['Все','Декор','Посуда','Мебель','Украшения и аксессуары','Часы','Искусство']
const items=[
 ['Каминные часы «Амуры»','Франция',1880,5,68000,'Позолоченная бронза и фарфор. Под циферблатом — миниатюрная пастораль.'],
 ['Ваза «Ивовый берег»','Китай',1890,1,28500,'Кобальтовая роспись под прозрачной глазурью. Вдоль берега прячутся павильоны и лодки.'],
 ['Зеркало «Маркиза»','Италия',1905,4,12500,'Ручное зеркало в ажурной латунной оправе с позолотой. На стекле сохранились следы времени.'],
 ['Скульптура «Скакун»','Австрия',1870,6,34000,'Бронза с тёмной патиной. На рельефном основании видны тонкие стебли трав.'],
 ['Кресло «Бордо»','Франция',1895,3,96000,'Резной буковый каркас с позолотой и обивка из винного бархата.'],
 ['Канделябр на пять свечей','Франция',1860,1,42500,'Литая бронза. Завитки рожков украшены листьями аканта.'],
 ['Флакон «Изумруд»','Богемия',1910,4,16500,'Гранёное зелёное стекло с накладным латунным орнаментом и притёртой пробкой.'],
 ['Настольный глобус','Англия',1900,1,51000,'Бумажная карта на сфере, точёное дерево и латунный меридиан.'],
 ['Чайная пара «Роза»','Германия',1912,2,8500,'Тонкий фарфор с цветочной росписью и золотым кантом по волнистому краю.'],
 ['Карманные часы «Женева»','Швейцария',1908,5,37500,'Механические часы в гравированном корпусе с отдельным секундным циферблатом.'],
 ['Шкатулка с маркетри','Италия',1885,1,24000,'Цветочный узор набран вручную из шпона разных пород дерева.'],
 ['Бюст Венеры','Италия',1890,6,72000,'Белый мрамор на круглом основании. Камерная версия классической скульптуры.']
].map(([name,country,year,cat,price,desc],id)=>({name,country,year,cat,price,desc,id}))
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const read=k=>{try{return JSON.parse(localStorage.getItem('diko-'+k))||[]}catch{return []}}
const state={cart:read('cart'),favorites:read('favorites')}
let category=0,mode='',query='',previous=''
const dialog=$('dialog'),panel=$('#panel')
const colors=['#ddc8f7,#d7c2f4','#c1daf7,#bed9f6','#fccbd1,#fac6cd','#fdeebf,#feeeb9','#cde9db,#cae6d8','#fdd3c2,#fed1bf','#dbc6f7,#d7c3f6','#c5ddf9,#c3dcf7','#fbc5db,#fbc5dc','#cae8d7,#c4e0d2','#feeeb0,#feefb1','#d8c1f1,#d6c0f1']
const photo=i=>`<span class="photo" style="--bg:${colors[i]};--pos:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`
const like=i=>`<button data-a="like" data-id="${i}" aria-label="В избранное" aria-pressed="${state.favorites.includes(i)}" class="like ${state.favorites.includes(i)?'on':''}">${icon('heart')}</button>`
const quick=i=>`<button class="quick ${state.cart.includes(i)?'picked':''}" data-a="quick" data-id="${i}" aria-label="${state.cart.includes(i)?'Открыть корзину':'В корзину'} — ${items[i].name}">${icon('bag')}<span>${state.cart.includes(i)?'✓':'+'}</span></button>`
function counts(){
 document.querySelectorAll('.quick').forEach(el=>el.outerHTML=quick(+el.dataset.id))
 for(const key in state){
  const btn=$('.tools [data-a="'+key+'"]')
  if(state[key].length)btn.dataset.count=state[key].length
  else delete btn.dataset.count
 }
}
const sorters={
 '0':(a,b)=>a.id-b.id,
 '1':(a,b)=>a.price-b.price,
 '-1':(a,b)=>b.price-a.price,
 oldest:(a,b)=>a.year-b.year,
 newest:(a,b)=>b.year-a.year
}
const countries=[...new Set(items.map(p=>p.country))].sort((a,b)=>a.localeCompare(b,'ru'))
const maxPrice=Math.max(...items.map(p=>p.price))
const defaults={country:'',era:'',limit:maxPrice}
let filters={...defaults},visible=[],gallery=[],current
function matches(p,f){
 return (!category||p.cat===category)&&(!f.country||p.country===f.country)&&
 (!f.era||(f.era==='XIX'?p.year<=1900:p.year>1900))&&p.price<=f.limit
}
function refine(){
 const options=(values,selected)=>values.map(v=>`<option ${selected===v?'selected':''}>${v}</option>`).join('')
 show('Фильтры',`<form id="refining">
 <label>Страна<select name="country"><option value="">Все страны</option>${options(countries,filters.country)}</select></label>
 <label>Век создания<select name="era"><option value="">Любой век</option>${options(['XIX','XX'],filters.era)}</select></label>
 <label>Цена до <output></output><input name="limit" type="range" min="0" max="${maxPrice}" step="500" value="${filters.limit}"></label>
 <button class="cta" type="submit"></button><button type="button" data-a="reset">Сбросить все фильтры</button></form>`)
 const form=$('#refining')
 function draft(){return Object.fromEntries(new FormData(form))}
 form.oninput=()=>{
  const f=draft()
  $('output').textContent=money(+f.limit)
  $('#refining .cta').textContent='Показать · '+items.filter(p=>matches(p,f)).length
 }
 form.onsubmit=e=>{e.preventDefault();filters=draft();filters.limit=+filters.limit;render();dialog.close();$('#catalog').scrollIntoView()}
 form.oninput()
}
function render(){
 const active=[filters.country,filters.era&&filters.era+' век',filters.limit<maxPrice&&'до '+money(filters.limit)].filter(Boolean)
 $('#num').textContent=active.length||''
 visible=items.filter(p=>matches(p,filters)).sort(sorters[$('#sort').value])
 $('#summary').innerHTML=active.length?active.join(' · ')+' &nbsp; <button data-a="reset">Сбросить всё ×</button>':''

 $('#filters').innerHTML=cats.map((c,i)=>`<button data-a="filter" data-id="${i}" aria-pressed="${category===i}" class="${category===i?'active':''}">${c}</button>`).join('')
 $('#amount').textContent='('+visible.length+')'
 $('#grid').innerHTML=visible.map(({id,name,country,year,price},n)=>`
 <article style="animation-delay:${n*30}ms"><button class="product" data-a="item" data-id="${id}">${photo(id)}
 <span class="year">${year} г.</span><small>${country} <i>✦</i> ${cats[items[id].cat]}</small><span class="name">${name}</span><b>${money(price)}</b></button>${like(id)}${quick(id)}</article>`).join('')||'<div class="empty">По этим фильтрам ничего не нашлось.<br><button data-a="reset" class="cta">Показать всё</button></div>'
}
function change(key,id){
 const arr=state[key]
 if(arr.includes(id))arr.splice(arr.indexOf(id),1)
 else arr.push(id)
 try{localStorage.setItem('diko-'+key,JSON.stringify(arr))}catch{}
 counts()
}
function show(title,body){
 dialog.classList.toggle('detail',mode==='item')
 dialog.setAttribute('aria-labelledby',mode==='item'?'productTitle':'title')
 panel.innerHTML='<h3 id="title">'+title+'</h3>'+body
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
const cta=(a,t,i='')=>`<button class="cta" data-a="${a}" data-id="${i}">${t}${icon('arrow')}</button>`
function list(ids,action=''){
 return ids.map(i=>`<div class="line">${photo(i)}<button data-a="item" data-id="${i}">${items[i].name}<small>${items[i].country} · ${items[i].year} г.</small><b>${money(items[i].price)}</b></button>${action?`<button aria-label="Убрать" data-a="${action}" data-id="${i}">${icon('close')}</button>`:''}</div>`).join('')
}
function results(){
 const norm=s=>s.toLowerCase().replaceAll('ё','е')
 $('#results').innerHTML=list(items.filter(p=>norm([p.name,p.country,p.year,cats[p.cat],p.desc].join(' ')).includes(norm(query.trim()))).map(p=>p.id))||'<p>Ничего не найдено. Попробуйте другое название или страну.</p>'
}
function openView(a,i){
 const p=items[i],cart=state.cart,total=money(cart.reduce((s,j)=>s+items[j].price,0))
 if(a==='item'&&mode!=='item'){
 previous=dialog.open?(mode==='done'?'cart':mode):''
 gallery=previous?[...panel.querySelectorAll('[data-a="item"]')].map(b=>+b.dataset.id):visible.map(p=>p.id)
 if(!gallery.includes(i))gallery=items.map(p=>p.id)
 }
 mode=a
 switch(a){
 case 'menu':show('Меню','<p><button data-a="catalog">Каталог</button></p><p><button data-a="about">О лавке</button></p><button data-a="delivery">Доставка</button>');break
 case 'about':show('О лавке','«Диковина» — воображаемая коллекция из усадебных гостиных, кабинетов путешественников и дамских будуаров. Здесь можно собрать свой кабинет редкостей, от крошечного флакона до бархатного кресла.<p>Это демонстрационная витрина. Иллюстрации созданы с помощью ИИ, описания и цены вымышлены.</p>'+cta('catalog','В каталог'));break
 case 'delivery':show('Доставка','В демоверсии можно собрать корзину и примерить способ получения заказа. Для хрупких предметов предусмотрена индивидуальная упаковка. Реальная доставка и оплата пока не подключены.'+cta('catalog','В каталог'));break
 case 'search':
 show('Поиск','<input type="search" placeholder="Предмет, страна или год" aria-label="Найти"><div id="results"></div>')
 $('input').value=query
 $('input').oninput=e=>{query=e.target.value;results()}
 $('input').focus();results();break
 case 'item':
 current=i
 show(p.name,`<div class="visual">${photo(i)}
 ${gallery.length>1?`<div class="pager"><button data-a="prev" aria-label="Предыдущий предмет">${icon('arrow')}</button><span>${gallery.indexOf(i)+1} / ${gallery.length}</span><button data-a="next" aria-label="Следующий предмет">${icon('arrow')}</button></div>`:''}</div>
 <div class="info"><div class="kicker">${icon('spark')} ${cats[p.cat]}</div>
 <h3 id="productTitle">${p.name}</h3>
 <p>${p.desc}</p><dl><dt>Страна</dt><dd>${p.country}</dd><dt>Год создания</dt><dd>${p.year}</dd></dl>
 <strong>${money(p.price)}</strong>
 <div class="actions">${cart.includes(i)?cta('cart','В корзине'):cta('add','В корзину',i)}${like(i)}</div>
 ${previous?`<button class="back" data-a="${previous}">← Назад</button>`:''}</div>`)
 break
 case 'favorites':show('Избранное',list(state.favorites,'like')||'Нажмите на сердечко, чтобы сохранить предмет здесь.'+cta('catalog','В каталог'));break
 case 'cart':show('Корзина',cart.length?list(cart,'remove')+'<p>Итого <b>'+total+'</b></p>'+cta('checkout','К оформлению'):'Корзина пока пуста.'+cta('catalog','В каталог'));break
 case 'checkout':show('Оформление','<button data-a="cart">← В корзину</button><p>Способ получения</p><label><input style="width:auto" type="radio" name="ship" checked> Самовывоз</label> <label><input style="width:auto" type="radio" name="ship"> Курьер</label><p>Сумма за товары <b>'+total+'</b></p>Пробный заказ без оплаты и отправки продавцу.'+cta('done','Создать демозаказ'));break
 case 'done':show('Демозаказ создан','Получение — '+($('input:checked').parentNode.textContent.trim().toLowerCase())+'. '+list(cart)+'<p>Итого '+total+'. Деньги не списаны. Товары остались в корзине.</p>'+cta('catalog','Вернуться в каталог'))
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]')
 if(!b)return
 const a=b.dataset.a,i=Number(b.dataset.id)
 switch(a){
 case 'quick':if(!state.cart.includes(i))change('cart',i);openView('cart');break
 case 'left':case 'right':slide(a==='left'?-1:1);break
 case 'prev':case 'next':step(a==='next'?1:-1);break
 case 'refine':mode='refine';refine();break
 case 'reset':category=0;filters={...defaults};render();$('#filters').scrollLeft=0;if(dialog.open)dialog.close();break
 case 'filter':category=i;render();$('#filters .active').scrollIntoView({block:'nearest',inline:'nearest'});break
 case 'close':dialog.close();break
 case 'catalog':dialog.close();$('#catalog').scrollIntoView();break
 case 'like':
 change('favorites',i)
 document.querySelectorAll('.like[data-id="'+i+'"]').forEach(el=>el.outerHTML=like(i))
 if(dialog.open&&mode==='favorites')openView(mode)
 break
 case 'add':case 'remove':change('cart',i);openView('cart');break
 default:openView(a,i)
 }
})
function step(delta){
 if(gallery.length<2)return
 openView('item',gallery[(gallery.indexOf(current)+delta+gallery.length)%gallery.length])
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 $('.visual .photo').animate([{opacity:.5,transform:'translateX('+delta*22+'px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'})
}
dialog.addEventListener('keydown',e=>{
 if(mode==='item'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
})
let start
panel.addEventListener('touchstart',e=>{start=e.target.closest('.visual')?e.touches[0]:null},{passive:true})
panel.addEventListener('touchend',e=>{
 if(!start||mode!=='item')return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5))step(dx<0?1:-1)
 start=null
})
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{mode='';query=''}
$('#sort').onchange=render
render();counts()




let scene=0
function slide(delta){
 scene=(scene+3+delta)%3
 const id=[11,0,1][scene],hero=$('.hero')
 hero.dataset.slide=scene
 hero.style.setProperty('--progress',((scene+1)*100/3)+'%')
 $('#counter').textContent='0'+(scene+1)
 $('h1').innerHTML=['Лавка<br><i>диковин</i>','Каминные<br><i>часы</i>','Китайский<br><i>фарфор</i>'][scene]
 $('.label').innerHTML=icon('spark')+['Антикварная барахолка','Франция · 1880 год','Китай · 1890 год'][scene]
 $('.hotspot').dataset.id=id
 $('.hotspot em').textContent=items[id].name
 $('.hotspot').setAttribute('aria-label',items[id].name)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 $('.scene').animate([{opacity:.3,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
 $('.intro').animate([{opacity:0,transform:'translateX('+delta*18+'px)'},{opacity:1,transform:'none'}],{duration:390,easing:'ease-out'})
 }
}
let origin
$('.hero').addEventListener('touchstart',e=>origin=e.touches[0],{passive:true})
$('.hero').addEventListener('touchend',e=>{
 if(!origin)return
 const dx=e.changedTouches[0].clientX-origin.clientX
 if(Math.abs(dx)>Math.max(50,Math.abs(e.changedTouches[0].clientY-origin.clientY)*1.5))slide(dx<0?1:-1)
 origin=null
})
