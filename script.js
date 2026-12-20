const $=s=>document.querySelector(s), page=$('#page'), search=$('#search'), viewer=$('#viewer'), input=$('#query');
const world=['lore','geography','factions','kingdoms','cities','peoples','religions','nature','bestiary','ether_rules','artifacts'];
const game=['ancestry','classes','backgrounds','equipment','rules','gm_tools'];
const lands=['Альянс Эверон','Сордийский Доминион','Симбиоз Сильва','Пики Эйры','Дюны Игниса','Оазис Мара','Морской Синдикат','Колыбель Сандари'].map(x=>'factions/'+x);
const slides=[
 ['p13','Хроники Этеры','Два материка, восемь государств и следы Великого Падения.','main/home','Открыть энциклопедию','Элизиум-Прайм','factions/elysium-prime'],
 ['p60','Колыбель Сандари','Здесь первые переселенцы нашли убежище в пещерах. Теперь над ущельями поднимаются целые города.','factions/Колыбель Сандари','Узнать о Сандари','Горы Сандари','geography/География Колыбели Сандари'],
 ['p17','Горы Реверона','В северном королевстве Эверона города высечены в склонах, а улицы проходят над заснеженными ущельями.','kingdoms/Реверон','Исследовать север','Реверон','kingdoms/Реверон'],
 ['p15','Берега Авендора','Из портов южного королевства выходят суда, которые узнают по крою синих парусов.','kingdoms/Авендор','Исследовать Авендор','Южные порты','kingdoms/Авендор'],
 ['p1','Под пологом Сильвы','В нижнем ярусе леса тихо даже тогда, когда в кронах бушует ветер.','factions/Симбиоз Сильва','Читать о Сильве','Висячие угодья','geography/География Симбиоза Сильвы'],
 ['p50','Город над бездной','Между правительственными башнями Дарк-Мура проходит мост. Под ним на обоих склонах живёт город.','factions/Дарк Мур','Открыть Дарк-Мур','Сордийский Доминион',lands[1]]
];
let names,refs,labels,gallery,art,terms,aliases,keys,photos,slide=0,light=0,version=0;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/['’ʼ]/g,'').replace(/[_‐‑–—-]/g,' ').replace(/\s+/g,' ').trim();
const url=k=>'#'+encodeURI(k), cat=k=>k.split('/')[0], of=c=>keys.filter(k=>cat(k)===c);
const link=(k,label)=>'<a href="'+url(k)+'">'+esc(label||names[k])+'</a>';
const cropImages=new Set(["1000063589.jpg","1000063590.jpg","1000063591.jpg","1000063621.jpg","1000063622.jpg","1000063623.jpg","1000063624.jpg","1000063625.jpg"]);
const tarisImages=new Set(["1000063637.jpg","1000063636.jpg","1000063635.jpg","1000063638.jpg"]);
const webpAtlasImages=new Set(['p6','p13','p14','p40']);
const img=k=>{
 if(webpAtlasImages.has(k))return './images/atlas/'+k+'.webp';
 return k==='p42'?'./images/atlas/p42.jpg?v=sandari3763':k==='ethera-digits.jpg'||k==='ethera-clocks.jpg'?'./images/time/'+k:tarisImages.has(k)?'./images/taris/'+k:cropImages.has(k)?'./images/crops/'+k:k.endsWith('.jpg')?'./images/targons/'+k:/^p[0-9]+$/.test(k)?'./images/atlas/'+k+'.jpg':'./images/'+encodeURIComponent(k)+'.png';
};
const pic=(k,cls='')=>'<button class="'+cls+'" data-pic="'+esc(k)+'"><img loading="lazy" src="'+img(k)+'" alt="'+esc(gallery[k])+'"></button>';
const plate=k=>'<button data-pic="'+esc(k)+'" class="'+photoClass(k)+'"><figure><img loading="lazy" src="'+img(k)+'" alt="'+esc(gallery[k])+'"></figure><b>'+esc(gallery[k])+'</b></button>';
const plates=a=>'<div class="gallery">'+a.map(plate).join('')+'</div>';
const section=(title,body,more='',dark=false)=>'<section class="'+(dark?'band':'')+'"><div class="wrap block"><div class="line"><h2>'+title+'</h2>'+more+'</div>'+body+'</div></section>';
const lead=(label,title,desc='')=>'<div class="intro"><div class="eyebrow">'+label+'</div><h1>'+esc(title)+'</h1><p class="lede">'+esc(desc)+'</p></div>';
const groups=(a,extra='')=>'<div class="links">'+a.map(c=>'<a href="#'+c+'/index">'+labels[c]+'<span>'+of(c).length+'　↗</span></a>').join('')+extra+'</div>';
const tile=(k,photo,d)=>'<a class="tile" href="'+url(k)+'"><div><img loading="lazy" alt="'+esc(gallery[photo])+'" src="'+img(photo)+'"></div><small>'+labels[cat(k)]+'</small><h3>'+esc(names[k])+'</h3><p>'+d+'</p></a>';
const grid=(...a)=>'<div class="grid">'+a.join('')+'</div>';
function hero(){let [file,h,d,k,b,l,t]=slides[slide];return '<img fetchpriority="high" src="'+img(file)+'" alt="'+gallery[file]+'"><div class="wrap"><div class="eyebrow">Иллюстрированная энциклопедия</div><h1>'+h+'</h1><p>'+d+'</p><a class="cta" href="'+url(k)+'">'+b+' <span>→</span></a><div class="controls"><button aria-label="Предыдущая панорама" data-step="-1">←</button><span>'+String(slide+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')+'</span><button aria-label="Следующая панорама" data-step="1">→</button>'+link(t,l+' ↗')+'</div></div>'}
function home(){
 return '<section class="hero" id="hero">'+hero()+'</section>'+
 section('Земли Этеры',grid(tile('kingdoms/Авендор','p15','Террасы портовых городов, острова и торговые пути юга.'),tile(lands[2],'p1','Висячие поселения и обычаи лесных общин.'),tile('factions/Дарк Мур','p50','Две башни и шесть районов столицы Доминиона.')),link('atlas','Весь атлас →'))+
 section('На карте мира','<a class="atlasBanner" href="#atlas"><img loading="lazy" src="'+img('p43')+'" alt="Этера · оба полушария"><div><small>Интерактивный атлас</small><h2>От Пиков Эйры до Дюн Игниса</h2><span>Открыть карты →</span></div></a>','',true)+
 section('Мир и его история',groups(world),link('world','Все статьи →'),false)+
 section('Столица крупным планом',grid(tile('cities/Сенат','p14','Шестьдесят лож, центральный зал и галереи.'),tile('cities/Лабиринт Чешуи','p25','Торговые ряды под верхними дорогами.'),tile('factions/Архитектура Элизиума','p13','Камень, свет и переплетение крыш.')),link('gallery','Все иллюстрации →'),true)+
 section('С чего начать',grid(tile('lore/Летосчисление','p13','От исчезновения Предтеч до основания единой Империи.'),tile('bestiary/Карваксы','p54','Как различить четыре разновидности карвакса по окраске крыльев и форме гребня.'),tile('cities/Висячие угодья','p1','Как устроены дома, переходы и сады в кронах Сильвы.')))+
 section('Настольная ролевая игра',groups(game.slice(0,4),'<a href="./character/">Лист персонажа<span>↗</span></a><a href="./character/#create">Создание персонажа<span>↗</span></a>'),link('rpg','К правилам НРИ →'),true)
}
function snippet(k,q=''){
 let t=terms[k].replace(/^\s+/,'');if(t.startsWith(names[k]))t=t.slice(names[k].length).trim();
 const i=q?Math.max(0,norm(t).indexOf(q)-50):0;return esc((i?'…':'')+t.slice(i,i+152).trim()+(t.length>i+152?'…':''))
}
function list(a,q=''){return '<div class="list">'+a.map(k=>'<a href="'+url(k)+'"><small>'+labels[cat(k)]+'</small><h3>'+esc(names[k])+'</h3><p>'+snippet(k,q)+'</p></a>').join('')+'</div>'}
function chips(k,arr){return '<div class="row">'+arr.map(([p,label])=>'<a class="'+(p===k?'selected':'')+'" href="'+url(p)+'">'+esc(label)+'</a>').join('')+'</div>'}
function characterFeature(){
 return `<section class="sheet-feature" aria-labelledby="sheet-heading">
  <div>
   <h2 id="sheet-heading">Интерактивный лист персонажа</h2>
   <p>Создай героя, следи за здоровьем и Эфиром, веди инвентарь и журнал приключений. Записи сохраняются в этом браузере.</p>
   <div class="sheet-actions">
    <a href="./character/" class="sheet-start">Открыть лист <span aria-hidden="true">→</span></a>
    <a href="./character/#create">Создание персонажа</a>
    <a href="./character/#reference">Справочник</a>
   </div>
  </div>
 </section>`;
}
function catalogue(k){
 if(k==='world')return lead('Путеводитель','Энциклопедия мира','Выбери раздел или найди имя, город и событие в общем указателе.')+groups(world)+'<div class="block"><h2>Указатель статей</h2>'+list(keys.filter(x=>world.includes(cat(x))||x==='main/home').sort((a,b)=>names[a].localeCompare(names[b],'ru')))+'</div>';
 if(cat(k)==='atlas')return mapView(k);
 if(k==='rpg')return lead('Игровое собрание','Правила НРИ','Правила первой редакции. Здесь собраны классы, народы, предыстории и игровые таблицы.')+characterFeature()+groups(game.slice(0,4))+'<div class="intro"><h2>Классы</h2></div>'+list(of('classes'))+'<div class="intro"><h2>Игровые материалы в статьях</h2></div>'+list(['archive/factions/Академия','archive/factions/Дюны Игниса','archive/factions/Культ Багрового Рассвета','archive/factions/Дарк Мур','archive/factions/Морской Синдикат','archive/factions/Оазис Мара','archive/factions/Пики Эйры','archive/religions/Культ Вечного Пламени','archive/religions/Культ Падающей Звезды','archive/religions/Путь Эфирного Света'])+'<div class="intro"><h2>Дополнения</h2></div>'+list(['rules/Персонаж','gm_tools/Истории']);
 if(cat(k)==='gallery')return artwork(k);
 const c=cat(k),g=game.includes(c);if(!Object.hasOwn(labels,c))return '';
 const back=g?'rpg':c==='archive'?'':'world';
 return lead(link(back,g?'НРИ':c==='archive'?'Главная':'Энциклопедия'),labels[c],c==='archive'?'Ранние статьи. Названия, устройство мира и возможности техники местами отличаются от современной редакции. Народы, классы и предыстории доступны в разделе НРИ.':g&&!['gm_tools','rules'].includes(c)?'Первая редакция НРИ':'')+chips(k,(g?game:world).map(c=>[c+'/index',labels[c]]))+list(of(c))
}
let sets,album=[];
const landscape=k=>['p13','p14','p15','p17','p1','p25','p6','p40','p50','p60','p43','north','eyra-dawn'].includes(k);
const photoClass=k=>k==='p67'||k==='p68'?'portrait closeup':k==='p25'?'market':landscape(k)?'pan':sets['Карты'].includes(k)?'sheet':sets['Символы'].includes(k)?'flag':'portrait';
// Percentages are tied to the coastlines of each plate, in the order of lands.
const regionPoints={
 p42:[[28,37],[77,47],[51,35],[47,11],[42,84],[40,63],[85,85],[18,77]],
 p44:[[26,34],[79,48],[51,39],[47,12],[40,80],[40,67],[84,83],[18,71]]
};
const atlasSheets=[
 ['atlas','Границы и пути','p42'],
 ['atlas/relief','Рельеф','p44'],
 ['atlas/planet','Оба полушария','p43'],
 ['atlas/elysium-prime','Элизиум-Прайм','p53']
];
function mapView(k){
 const [,,mode]=atlasSheets.find(([route])=>route===k)||atlasSheets[0];
 const showRegions=Object.hasOwn(regionPoints,mode);
 const pins=!showRegions?'':regionPoints[mode].map(([x,y],i)=>'<a class="pin" aria-label="'+esc(names[lands[i]])+'" title="'+esc(names[lands[i]])+'" style="left:'+x+'%;top:'+y+'%" href="'+url(lands[i])+'">'+(i+1)+'</a>').join('');
 const key=mode==='p53'?
  '<div class="capital-key"><small>Столица Альянса Эверон</small><h2>Элизиум-Прайм</h2>'+
  '<p>Кольцевые магистрали окружают здание Сената. От него на север к административному кварталу и на юг к городским воротам ведут радиальные дороги.</p>'+
  '<p>На разрезе слева внизу видны шесть основных уровней города и три подземных.</p>'+
  '<div class="row">'+link('factions/elysium-prime','О городе')+link('cities/Районы Элизиума','Районы')+link('cities/Сенат','Сенат')+'</div></div>':
  mode==='p43'?'<div><h2>Два полушария</h2><p>Слева видны зелёные долины и центральное море с Великим Водоворотом. Справа лежат выжженные земли и кольца ударных впадин.</p><div class="row">'+link('lore/Великое Падение')+link('lore/Экспедиции')+'</div></div>':'<div class="legend"><small>Восемь государств</small>'+lands.map((t,i)=>'<a href="'+url(t)+'"><b>'+(i+1)+'</b>'+esc(names[t])+'<span>↗</span></a>').join('')+'</div>';
 return lead('География','Атлас Этеры')+chips(k,atlasSheets)+'<div class="mapgrid '+(showRegions?'':'planet')+'"><figure><div class="mapcanvas">'+pic(mode,'mapimage')+pins+'</div><figcaption>'+gallery[mode]+' · <button class="more" data-pic="'+mode+'">Увеличить карту ↗</button></figcaption></figure>'+key+'</div><div class="intro"><h2>Путевые очерки</h2></div>'+grid(tile('geography/Морские пути','p15','Гавани Авендора, берега Мары и острова Синдиката.'),tile('cities/Висячие угодья','p1','Дома и переходы среди крон Сильвы.'),tile('cities/Лабиринт Чешуи','p25','Многоярусный рынок столицы.'))+'<div class="intro"><h2>Регионы</h2></div>'+list(of('geography').concat(of('kingdoms'),['factions/Академия','lore/Экспедиции']))
}
const galleryPaths=['gallery/cities','gallery/maps','gallery/signs','gallery/ranks','gallery/people'];
function artwork(k){
 const sections=Object.keys(sets),cat=galleryPaths.indexOf(k);
 return lead('Иллюстрации мира','Галерея Этеры','Открой изображение, чтобы увеличить его. Листать работы можно стрелками на клавиатуре.')+chips(k,[['gallery','Все работы'],...sections.map((c,i)=>[galleryPaths[i],c])])+sections.map((c,i)=>cat<0||i===cat?'<section class="collection"><div class="line"><h2>'+c+'</h2><a href="#'+['cities/index','atlas','lore/Символы','lore/Звания%20Альянса','peoples/index'][i]+'">'+['Читать о городах','В атлас','Символика','Иерархия Альянса','Народы Этеры'][i]+' →</a></div>'+plates(sets[c])+'</section>':'').join('')
}
function resetScale(){
 viewer.querySelector('.zoomframe').classList.remove('enlarged');viewer.querySelector('.zoomframe').scrollTo(0,0);$('#zoom').textContent='Увеличить +'
}
function toggleZoom(){
 const frame=viewer.querySelector('.zoomframe'),on=frame.classList.toggle('enlarged');$('#zoom').textContent=on?'Уместить −':'Увеличить +';
 if(on){frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2}
}
function showImage(pos){
 if(!album.length)return;light=(pos+album.length)%album.length;const k=album[light],photo=viewer.querySelector('img');
 resetScale();photo.src=img(k);photo.alt=gallery[k];viewer.querySelector('span').textContent=gallery[k]+' · '+(light+1)+' / '+album.length;
 viewer.querySelectorAll('[data-dir]').forEach(b=>b.hidden=album.length===1);if(!viewer.open)viewer.showModal()
}
function openImage(k){
 const visible=[...new Set([...page.querySelectorAll('[data-pic]')].map(el=>el.dataset.pic).filter(id=>Object.hasOwn(gallery,id)))];
 album=visible.includes(k)&&(visible.length>1||page.querySelector('.portraits'))?visible:photos;showImage(album.indexOf(k))
}
$('#zoom').onclick=toggleZoom;viewer.querySelector('img').onclick=toggleZoom;

function results(){
 let q=norm(input.value),scope=$('#scope').value;
 let a=keys.filter(k=>{let c=cat(k);return (scope==='archive'?c==='archive':scope==='rpg'?game.includes(c):scope==='world'?world.includes(c)||c==='main':c!=='archive')&&(!q||norm(names[k]+' '+terms[k]).includes(q))});
 if(q&&(scope==='new'||scope==='world')&&a.every(k=>game.includes(cat(k)))){
  const oldKey=Object.keys(aliases).find(key=>norm(key.split('/').pop())===q&&world.includes(cat(aliases[key]))&&Object.hasOwn(names,aliases[key]));
  if(oldKey)a.unshift(aliases[oldKey])
 }
 if(q)a.sort((a,b)=>Number(norm(names[b]).includes(q))-Number(norm(names[a]).includes(q)));
 $('#hits').innerHTML='<p class="tag">Найдено · '+a.length+'</p>'+list(a,q);$('#hits').scrollTop=0
}
function openSearch(){if(!keys)return;search.showModal();input.focus();input.select();results()}
function decode(s){try{return decodeURIComponent(s)}catch{return ''}}
function markup(md,k){
 const raw=md.replace(/^---\s*\n[\s\S]*?\n---\s*\n/,'').replace(/^# .+$/m,'').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(_,to,title)=>'['+(title||to)+'](#'+encodeURIComponent(to)+')');
 if(!window.marked)return '<div style="white-space:pre-wrap">'+esc(raw)+'</div>';
 return marked.parse(raw)
}
const companions={
 'factions/Колыбель Сандари':['peoples/Сандари','geography/География Колыбели Сандари','nature/Сандарит'],
 'geography/География Колыбели Сандари':['factions/Колыбель Сандари','geography/География Дюн Игниса','geography/География Оазиса Мара'],
 'peoples/Сандари':['factions/Колыбель Сандари','lore/Великое Падение','lore/Символы'],
 'religions/Путь Неугасимого Света':['factions/Колыбель Сандари','peoples/Сандари','lore/Великое Падение'],
 'nature/Сандарит':['factions/Колыбель Сандари','nature/Ресурсы','ether_rules/Эфир'],
 factions:['geography/Этера','lore/Империя','lore/Символы'],
 geography:['factions/Академия','lore/Великое Падение','nature/Флора'],
 bestiary:['factions/Пики Эйры','peoples/Эйрит','geography/География Пиков Эйры'],
 nature:['geography/Этера','bestiary/Карваксы','ether_rules/Эфир'],
 peoples:['geography/Этера','lore/Символы','cities/Гильдии'],
 religions:['religions/Религия в Альянсе Эверон','religions/Церковь Последней Жертвы','ether_rules/Эфир'],
 lore:['lore/Предтечи','lore/Великое Падение','lore/Империя'],
 kingdoms:['kingdoms/Реверон','kingdoms/Авендор','kingdoms/Веридия','factions/Альянс Эверон']
};
function tidy(box,k){
 const resolve=s=>{
 let p=decode(s).replace(/^#|^\//,'').replace(/^data\//,'').replace(/\.md$/i,'').replace('facions/','factions/');
 if(!p)return cat(k)+'/index';
 if(Object.hasOwn(aliases,p))p=aliases[p];
 if(Object.hasOwn(names,p)||p==='rpg'||p==='world'||['atlas','gallery'].includes(cat(p))||(p.endsWith('/index')&&Object.hasOwn(labels,cat(p))))return p;
 const name=norm(p.split('/').pop());return keys.find(t=>norm(t.split('/').pop())===name||norm(names[t])===name)
 };
 box.querySelectorAll('a').forEach(a=>{let href=a.getAttribute('href')||'';if(href.startsWith('https://'))return;let t=resolve(href);if(t)a.href=url(t);else a.replaceWith(a.textContent)});
 box.querySelectorAll('img').forEach(i=>{let key=decode(i.getAttribute('src')||'').split('/').pop().replace(/\.(?:png|webp)$/i,'');if(key==="Игнисиец"&&art[k]?.includes(key)){i.remove();return}if(Object.hasOwn(gallery,key)){i.src=img(key);i.dataset.pic=key;i.alt=gallery[key];i.loading='lazy'}else if(!['копье','лук','лук2'].includes(key))i.remove()});
}
function mountClock(box){
 const demo=box.querySelector('.ring-demo');
 if(!demo)return;
 demo.innerHTML='<div class="ring-face" aria-hidden="true"></div><output aria-live="polite"></output><div class="ring-controls"><button>14:37</button><button>18:42:36</button><button>23:59:59</button><button>+1 секунда</button></div>';
 const face=demo.querySelector('.ring-face'),readout=demo.querySelector('output');
 let seconds=0;
 function display(t){
  const parts=t.split(':').map(Number);
  seconds=parts[0]*3600+parts[1]*60+(parts[2]||0);
  readout.textContent=t;
  face.replaceChildren();
  for(const ch of t){
   const el=document.createElement('span');
   if(ch===':')el.textContent=ch;
   else{
    const i=Number(ch),cx=[274,519,766,1013,1260,274,519,766,1013,1260][i];
    el.className='ring-symbol';
    el.style.backgroundPosition=((cx-85)/1366*100)+'% '+((i<5?71:388)/520*100)+'%';
   }
   face.append(el)
  }
 }
 demo.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  if(i<3)display(b.textContent);
  else display(new Date(((seconds+1)%86400)*1000).toISOString().slice(11,19))
 });
 display('23:59:59')
}
async function article(k,id){
 let c=cat(k),arch=c==='archive',rpg=game.includes(c),legacy='archive/'+k;
 const response=await fetch('./'+encodeURI(refs[k])+(k==='archive/factions/elysium-prime'?'?v=elysium3853':'?v=sandarit01'));if(!response.ok)throw Error(k);
 let md=await response.text();if(id!==version)return;
 const people=c==="peoples"||c==="ancestry",pics=art[k]||[],wide=!people&&pics.length&&landscape(pics[0]),other=pics.slice(wide?1:0);
 let alt='';
 if(k==='factions/elysium-prime')alt+=link('atlas/elysium-prime','Карта столицы')+link('cities/Сенат')+link('cities/Лабиринт Чешуи');
 if(k==='factions/Альянс Эверон')alt+=link('lore/Символы','Символ и флаг')+link('atlas/elysium-prime','Карта столицы');
 if(k==='lore/Символы')alt+=link('factions/Альянс Эверон')+link('lore/Звания Альянса')+link('factions/Колыбель Сандари');
 if(k==='factions/Колыбель Сандари')alt+=link('atlas','На карте Этеры')+link('peoples/Сандари','Народ сандари')+link('nature/Сандарит')+link('religions/Путь Неугасимого Света');
 if(k==='geography/География Колыбели Сандари')alt+=link('atlas','Границы и пути')+link('atlas/relief','Рельеф')+link('factions/Колыбель Сандари');
 if(k==='peoples/Сандари'||k==='nature/Сандарит')alt+=link('factions/Колыбель Сандари')+link('geography/География Колыбели Сандари','География');
 if(k==='peoples/Сандари')alt+=link('religions/Путь Неугасимого Света');
 if(k==='religions/Путь Неугасимого Света')alt+=link('factions/Колыбель Сандари')+link('peoples/Сандари','Народ сандари');
 if(k==='factions/Симбиоз Сильва')alt+=link('cities/Висячие угодья');
 if(k==='kingdoms/Авендор')alt+=link('geography/Морские пути');
 if(c==='peoples'&&Object.hasOwn(refs,k.replace('peoples/','ancestry/')))alt+=link(k.replace('peoples/','ancestry/'),'НРИ · исходные характеристики');
 if(c==='ancestry')alt+=link(k.replace('ancestry/','peoples/'),'О народе');
 if(k==='religions/Культ Багрового_Рассвета')legacy='archive/factions/Культ Багрового Рассвета';
 if(['religions/Путь Равновесия','religions/Церковь Грядущего Рассвета'].includes(k))legacy='archive/factions/'+k.split('/')[1];
 if(names[legacy])alt+=link(legacy,'Первая редакция');
 if(arch&&names[aliases[k.slice(8)]||k.slice(8)])alt+=link(aliases[k.slice(8)]||k.slice(8),'Новая редакция');
 const related=(k==='lore/Время'?['lore/Летосчисление','lore/Небо','lore/Империя']:k==='bestiary/Тарис'?['nature/Фауна','bestiary/Таргон','nature/Культуры']:k==='nature/Культуры'?['nature/Флора','nature/Ресурсы','bestiary/Таргон']:k==='bestiary/Таргон'?['nature/Фауна','kingdoms/Авендор','kingdoms/Реверон']:companions[k]||companions[c]||of(c)).filter(x=>x!==k).slice(0,3);
 const path=(c==='main'?link('world','Энциклопедия'):link(c+'/index',labels[c]));
 const note=arch?'Архивная статья. Здесь сохранены прежние версии событий и названий.':rpg&&!['gm_tools','rules'].includes(c)?'НРИ · Первая редакция. Игровые правила сохранены в исходном виде.':'';
 page.innerHTML='<div class="wrap"><div class="intro"><div class="crumb">'+link('','Главная')+'<span> / </span>'+path+'</div><h1'+(k==='nature/Культуры'?' class="crop-title"':'')+'>'+esc(names[k])+'</h1>'+(alt?'<div class="row">'+alt+'</div>':'')+(note?'<p class="note">'+note+'</p>':'')+'</div>'+
 (people&&pics.length?'<div class="portraits">'+plates(pics)+'</div>':'')+
 (wide?'<figure>'+pic(pics[0],'wide')+'<figcaption>'+gallery[pics[0]]+'</figcaption></figure>':'')+
 '<div class="reading"><aside></aside><article class="prose'+(k==='lore/Время'?' time-page':k==='bestiary/Таргон'?' targon-page':k==='bestiary/Тарис'?' taris-page':k==='nature/Культуры'?' crop-page':'')+'">'+markup(md,k)+'</article></div>'+
 (!people&&other.length?'<section class="pics"><h2>Иллюстрации к статье</h2>'+plates(other)+'</section>':'')+'</div>'+
 (related.length?section('Читайте дальше',list(related),'',true):'');
 const box=$('.prose');tidy(box,k);
 // Place selected illustrations next to their text, leaving only the others in the closing gallery.
 const appendix=page.querySelector('.pics');
 if(appendix){
  const cards=new Map([...appendix.querySelectorAll('button[data-pic]')].map(b=>[b.dataset.pic,b]));
  box.querySelectorAll('[data-plates]').forEach(group=>{
   for(const key of group.dataset.plates.split(' ')){
    const card=cards.get(key);
    if(card)group.append(card);
   }
  });
  if(!appendix.querySelector('[data-pic]'))appendix.remove();
 }
 if(k==="lore/Время")mountClock(box);
 const headings=[...box.querySelectorAll('h2')];
 $('aside').innerHTML=(headings.length?'<small>В статье</small>'+headings.map((h,i)=>'<button data-jump="'+i+'">'+esc(h.textContent)+'</button>').join('')+'<hr>':'')+path+(rpg?link('rpg','Все правила')+'<a href="./character/">Лист персонажа →</a>':link('atlas','Атлас'))+alt;
 document.title=names[k]+' · Хроники Этеры'
}
function closeMenu(){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
async function route(){
 const id=++version;closeMenu();search.close();viewer.close();let k=decode(location.hash.slice(1));if(Object.hasOwn(aliases,k))k=aliases[k];
 const zone=(k==='rpg'||game.includes(cat(k)))?'rpg':cat(k)==='gallery'?'gallery':cat(k)==='peoples'?'peoples/index':cat(k)==='atlas'?'atlas':k?'world':'';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+zone));
 document.title='Хроники Этеры · Энциклопедия мира';window.scrollTo(0,0);
 try{
 if(!k){page.innerHTML=home();return}
 if(k.startsWith('search/')){page.innerHTML=home();input.value=k.slice(7);openSearch();return}
 if(Object.hasOwn(refs,k)){page.innerHTML='<p class="wrap intro">Открываем статью…</p>';await article(k,id);return}
 let content=catalogue(k);if(!content)throw Error(k);page.innerHTML='<div class="wrap" style="padding-bottom:64px">'+content+'</div>'
 }catch(e){if(id===version)page.innerHTML='<div class="wrap intro"><h2>Страница не открылась</h2><div class="row">'+link('world','К указателю')+link('','Главная')+'<button onclick="location.reload()">Повторить</button></div></div>'}
}
document.addEventListener('click',e=>{
 let btn=e.target.closest('[data-pic],[data-step],[data-close],[data-dir],[data-jump],a');if(!btn)return;
 let d=btn.dataset;if(btn.tagName==='A'){closeMenu();search.close();if(btn.hash===location.hash)window.scrollTo(0,0)}
 if(d.pic)openImage(d.pic);if(d.dir)showImage(light+Number(d.dir));
 if(d.step){slide=(slide+Number(d.step)+slides.length)%slides.length;$('#hero').innerHTML=hero()}
 if(d.close!==undefined)btn.closest('dialog').close();
 if(d.jump!==undefined)document.querySelectorAll('.prose h2')[Number(d.jump)].scrollIntoView()
});
$('#find').onclick=openSearch;$('#top').onclick=()=>window.scrollTo(0,0);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
input.oninput=results;$('#scope').onchange=results;
$('#form').onsubmit=e=>{e.preventDefault();$('#hits a')?.click()};
document.addEventListener('keydown',e=>{
 if(viewer.open){if(e.key==='ArrowLeft')showImage(light-1);if(e.key==='ArrowRight')showImage(light+1);return}
 if(!search.open&&e.key==='/'){e.preventDefault();openSearch()}
 if(e.key==='Escape')closeMenu()
});
fetch('./data/search.json?v=eyra686c86').then(r=>r.json()).then(data=>{
 ({names,refs,labels,gallery,art,terms,aliases,sets}=data);labels.main="О мире";keys=Object.keys(names);photos=Object.keys(gallery).filter(x=>!x.endsWith('.jpg')&&x!=='eyra-dawn');
 window.addEventListener('hashchange',route);route()
}).catch(()=>{page.innerHTML='<div class="wrap intro">Не удалось получить оглавление. <button onclick="location.reload()">Загрузить снова</button></div>'})
