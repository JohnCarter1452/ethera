const labels={
  "lore": "Хроники",
  "geography": "География",
  "factions": "Государства и организации",
  "peoples": "Народы",
  "nature": "Природа",
  "bestiary": "Бестиарий",
  "ether_rules": "Эфир",
  "artifacts": "Наследие Предтеч",
  "religions": "Верования",
  "rules": "Правила НРИ",
  "classes": "Классы",
  "backgrounds": "Предыстории",
  "gm_tools": "Мастеру",
  "equipment": "Снаряжение"
}, titles={
  "lore/Летосчисление": "От Предтеч до двух держав",
  "lore/Небо": "Аэтерас и две луны",
  "lore/Герои": "Кайл, Кира и Рэми",
  "lore/Люди Эверона": "Люди Эверона",
  "lore/Символы": "Знаки королевств и Сената",
  "geography/Этера": "Обитаемое полушарие",
  "geography/География Альянса Эверон": "География Альянса Эверон",
  "geography/География Сордийского Доминиона": "География Сордийского Доминиона",
  "geography/География Дюн Игниса": "География Дюн Игниса",
  "geography/География Морского Синдиката": "География Морского Синдиката",
  "geography/География Пиков Эйры": "География Пиков Эйры",
  "geography/География Симбиоза Сильвы": "География Симбиоза Сильвы",
  "geography/География Оазиса Мара": "География Оазиса Мара",
  "factions/Академия": "Академия",
  "factions/Альянс Эверон": "Альянс Эверон",
  "factions/elysium-prime": "Элизиум-Прайм",
  "factions/Архитектура Элизиума": "Архитектура Элизиума-Прайм",
  "factions/Виадуки": "Виадуки Веридии",
  "factions/Демография_Альянса_Эверон": "Население Эверона",
  "factions/Инфраструктура и транспорт": "Транспорт и связь Эверона",
  "factions/История_Альянса_Эверон": "Имперское наследство Эверона",
  "factions/Культура_и_архитектура_Альянса": "Три школы зодчества Эверона",
  "factions/Культурная жизнь": "Культурная жизнь Эверона",
  "factions/Наука_и_технологии_Альянса": "Наука и мастерские Альянса",
  "factions/Пневматическая сеть": "Пневматическая сеть",
  "factions/Политика_Альянса_Эверон": "Монарх и Сенат",
  "factions/Поющие башни": "Поющие башни",
  "factions/Социальная_структура_Альянса": "Положение в обществе",
  "factions/Сордийский Доминион": "Сордийский Доминион",
  "factions/Дарк Мур": "Дарк-Мур",
  "factions/Дюны Игниса": "Дюны Игниса",
  "factions/Оазис Мара": "Оазис Мара",
  "factions/Морской Синдикат": "Морской Синдикат",
  "factions/Пики Эйры": "Пики Эйры",
  "factions/Симбиоз Сильва": "Симбиоз Сильвы",
  "factions/Доктрина": "Архитекторы Духа",
  "factions/Иерархия": "Иерархия Церкви Грядущего Рассвета",
  "factions/Печать Мира": "Печать Мира",
  "factions/Ритуалы": "Служба в Чертогах Света",
  "factions/Философия": "Познание и Даяние",
  "factions/Культ Багрового Рассвета": "Культ Багрового Рассвета",
  "peoples/Игнисиец": "Игнисийцы",
  "peoples/Маранец": "Маранцы",
  "peoples/Пираты Синдиката": "Островитяне Морского Синдиката",
  "peoples/Сильванец": "Сильванцы",
  "peoples/Сордиец": "Сордийцы",
  "peoples/Эверонец": "Эверонцы",
  "peoples/Эйрит": "Эйриты",
  "nature/Флора": "Леса Этеры",
  "nature/Фауна": "Животные Этеры",
  "nature/Ресурсы": "Материалы и недра",
  "bestiary/Карваксы": "Карваксы",
  "ether_rules/Эфир": "Эфир",
  "artifacts/Артефакты": "Артефакты Предтеч",
  "artifacts/Столпы": "Пять Столпов",
  "religions/Путь Равновесия": "Путь Равновесия",
  "religions/Религия в Альянсе Эверон": "Вера в Эвероне",
  "religions/Церковь Грядущего Рассвета": "Церковь Грядущего Рассвета",
  "religions/Культ Багрового_Рассвета": "Культ Багрового Рассвета",
  "religions/Церковь Последней Жертвы": "Церковь Последней Жертвы",
  "religions/Верования народа Мара": "Верования народа Мара",
  "religions/Закон Нерушимого Камня": "Закон Нерушимого Камня",
  "religions/Культ Вечного Пламени": "Пепельный кодекс и Культ Вечного Пламени",
  "religions/Культ Падающей Звезды": "Культ Падающей Звезды",
  "religions/Культ Пепельного Ветра": "Культ Пепельного Ветра",
  "religions/Путь Раскалённого Камня": "Путь Раскалённого Камня",
  "religions/Путь Эфирного Света": "Путь Эфирного Света",
  "religions/Религия Морского Синдиката": "Морские обычаи Синдиката",
  "religions/Религия Пика Эйры": "Этика Базальта",
  "religions/Религия Сплетения": "Религия Сплетения",
  "religions/Стальная Доктрина": "Стальная доктрина",
  "religions/Традиция Синего Ила": "Традиция Синего Ила",
  "rules/Персонаж": "Персонаж для НРИ",
  "classes/Варвар": "Варвар",
  "classes/Воин": "Воин",
  "classes/Вор": "Вор",
  "classes/Инженер": "Инженер",
  "classes/Культист": "Культист",
  "classes/Охотник": "Охотник",
  "classes/Учёный": "Учёный",
  "backgrounds/гвардеец": "Гвардеец",
  "backgrounds/гладиатор": "Гладиатор",
  "backgrounds/горец": "Горец",
  "backgrounds/дезертир": "Дезертир",
  "backgrounds/изгой": "Изгой",
  "backgrounds/каннибал": "Каннибал",
  "backgrounds/капер": "Капер",
  "backgrounds/капитан": "Капитан",
  "backgrounds/каторжник": "Каторжник",
  "backgrounds/моряк": "Моряк",
  "backgrounds/мутант": "Мутант",
  "backgrounds/мятежник": "Мятежник",
  "backgrounds/наёмник": "Наёмник",
  "backgrounds/питфайтер": "Питфайтер",
  "backgrounds/раб": "Раб",
  "backgrounds/солдат": "Солдат",
  "backgrounds/телохранитель": "Телохранитель",
  "backgrounds/штурмовик": "Штурмовик",
  "gm_tools/Истории": "Три истории для игры",
  "equipment/холодное_оружие": "холодное оружие"
};
const el=id=>document.getElementById(id), target=el('dynamicContent'), menu=el('sidebar');
const html=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let serial=0;
function cards(list){return '<div class="list-grid">'+list.map(k=>'<a class="list-card" href="#'+encodeURI(k)+'"><h3>'+html(titles[k])+'</h3></a>').join('')+'</div>'}
function show(h,body){target.innerHTML='<div class="entry-header"><h1>'+html(h)+'</h1></div><div class="entry-content">'+body+'</div>';window.scrollTo(0,0)}
async function route(){
 const id=++serial;
 menu.classList.remove('open');
 try {
 const key=decodeURIComponent(location.hash.slice(1))||'main/home';
 if(key.startsWith('search/')){
 const q=key.slice(7).toLowerCase();
 const res=await fetch('./data/search.json');
 if(!res.ok)throw Error();
 const index=await res.json();
 if(id!==serial)return;
 const matches=Object.keys(titles).filter(k=>(titles[k]+' '+(index[k]||'')).toLowerCase().includes(q));
 show('Поиск «'+q+'»',matches.length?cards(matches):'Ничего не найдено');return}
 if(key.endsWith('/index')){
 const cat=key.split('/')[0];
 const res=await fetch('./data/'+encodeURIComponent(cat)+'/catalog.json');
 if(!res.ok)throw Error();
 const list=await res.json();
 if(id===serial)show(labels[cat]||cat,cards(list.map(s=>cat+'/'+s).filter(k=>Object.hasOwn(titles,k))));
 return}
 if(!/^[\p{L}0-9_’' /-]+$/u.test(key))throw Error();
 const res=await fetch('./data/'+encodeURI(key)+'.md');
 if(!res.ok)throw Error();
 const md=await res.text();
 if(id===serial)show(md.match(/^# (.+)/m)?.[1]||key,marked.parse(md.replace(/^# .+$/m,'')));
 }catch{if(id===serial)show('Страница недоступна','<a href="#main/home">К началу</a>')}
}
el('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim())location.hash='search/'+encodeURIComponent(e.target.value.trim())});
el('backButton').onclick=()=>history.back();
el('menuToggle').onclick=()=>menu.classList.toggle('open');
el('closeSidebarBtn').onclick=()=>menu.classList.remove('open');
document.querySelectorAll('.nav-list a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
window.addEventListener('hashchange',route);
route();