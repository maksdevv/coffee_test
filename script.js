/* ================================================================
   ЗОНА РЕДАГУВАННЯ — змінюйте дані тут
   ================================================================ */

// Графік роботи. 0 = неділя, 1 = понеділок ... 6 = субота
// open / close у форматі "ГГ:ХХ". Якщо вихідний — поставте null.
const HOURS = [
  { day: 'Понеділок', d: 1, open: '08:00', close: '21:00' },
  { day: 'Вівторок',  d: 2, open: '08:00', close: '21:00' },
  { day: 'Середа',    d: 3, open: '08:00', close: '21:00' },
  { day: 'Четвер',    d: 4, open: '08:00', close: '21:00' },
  { day: "П'ятниця",  d: 5, open: '08:00', close: '22:00' },
  { day: 'Субота',    d: 6, open: '09:00', close: '22:00' },
  { day: 'Неділя',    d: 0, open: '09:00', close: '20:00' },
];

// Меню: cat — категорія, em — емодзі, name, desc, price (грн), meta (вага/об'єм)
const MENU = [
  { cat:'Кава', em:'☕', name:'Еспресо',       desc:'Класичний, насичений, з ніжною кислинкою', price:55,  meta:'30 мл' },
  { cat:'Кава', em:'☕', name:'Американо',     desc:'Еспресо з гарячою водою',                  price:65,  meta:'250 мл' },
  { cat:'Кава', em:'🥛', name:'Капучино',      desc:'Еспресо, молоко, щільна пінка',            price:85,  meta:'250 мл' },
  { cat:'Кава', em:'🥛', name:'Лате',          desc:'М\'яка кава з великою кількістю молока',   price:95,  meta:'350 мл' },
  { cat:'Кава', em:'🍯', name:'Раф',           desc:'Вершки, ванільний цукор, еспресо',         price:110, meta:'300 мл' },
  { cat:'Кава', em:'🧊', name:'Айс-лате',      desc:'Холодна кава з льодом',                    price:105, meta:'400 мл' },

  { cat:'Не кава', em:'🍵', name:'Чай (на вибір)',   desc:'Чорний, зелений, трав\'яний, фруктовий', price:70,  meta:'400 мл' },
  { cat:'Не кава', em:'🍫', name:'Какао',            desc:'Густе, з маршмелоу',                     price:90,  meta:'300 мл' },
  { cat:'Не кава', em:'🍋', name:'Домашній лимонад', desc:'Сезонний смак, [уточнити]',               price:95,  meta:'400 мл' },
  { cat:'Не кава', em:'🍊', name:'Фреш',             desc:'Апельсиновий, свіжовичавлений',           price:120, meta:'250 мл' },

  { cat:'Випічка', em:'🥐', name:'Круасан класичний', desc:'Масляний, хрусткий, щоранку свіжий',  price:70,  meta:'80 г' },
  { cat:'Випічка', em:'🥐', name:'Круасан мигдальний', desc:'З мигдальним кремом',                 price:95,  meta:'110 г' },
  { cat:'Випічка', em:'🥖', name:'Сендвіч з сиром',    desc:'[Опишіть склад]',                      price:120, meta:'180 г' },
  { cat:'Випічка', em:'🍞', name:'Булочка з корицею',  desc:'З кремом із вершкового сиру',          price:80,  meta:'100 г' },

  { cat:'Десерти', em:'🍰', name:'Чізкейк Нью-Йорк',  desc:'Класичний, з ягідним соусом',          price:130, meta:'130 г' },
  { cat:'Десерти', em:'🍫', name:'Брауні',            desc:'Шоколадний, із волоським горіхом',     price:90,  meta:'90 г' },
  { cat:'Десерти', em:'🧁', name:'Мафін',             desc:'Смак тижня: [уточнити]',               price:75,  meta:'100 г' },
  { cat:'Десерти', em:'🍮', name:'Тірамісу',          desc:'Маскарпоне, савоярді, кава',           price:140, meta:'140 г' },

  { cat:'Сніданки', em:'🍳', name:'Скрембл з тостом',  desc:'Яйця, вершкове масло, зелень',        price:140, meta:'220 г' },
  { cat:'Сніданки', em:'🥞', name:'Сирники',           desc:'З сметаною та варенням',               price:150, meta:'200 г' },
  { cat:'Сніданки', em:'🥣', name:'Вівсянка',          desc:'На молоці, з ягодами та горіхами',     price:110, meta:'250 г' },
  { cat:'Сніданки', em:'🥑', name:'Тост з авокадо',    desc:'Зерновий хліб, яйце пашот',            price:160, meta:'210 г' },
];

/* ================================================================
   Далі код сайту — зазвичай його змінювати не потрібно
   ================================================================ */

const tabs = ['home','menu','hours','about','contacts'];

function go(id){
  if(!tabs.includes(id)) id = 'home';
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.id === id));
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  history.replaceState(null,'','#'+id);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('#nav button').forEach(b => b.addEventListener('click', () => go(b.dataset.tab)));

// ---------- Меню ----------
const cats = ['Усе', ...new Set(MENU.map(i => i.cat))];
const filters = document.getElementById('filters');
const grid = document.getElementById('menuGrid');
let current = 'Усе';

function renderFilters(){
  filters.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.textContent = c;
    if(c === current) b.className = 'on';
    b.onclick = () => { current = c; renderFilters(); renderMenu(); };
    filters.appendChild(b);
  });
}
function renderMenu(){
  grid.innerHTML = MENU.filter(i => current === 'Усе' || i.cat === current).map(i => `
    <div class="item">
      <div class="em">${i.em}</div>
      <div class="info">
        <h4>${i.name}<span>${i.price} ₴</span></h4>
        <p>${i.desc}</p>
        <div class="meta">${i.meta || ''}</div>
      </div>
    </div>`).join('');
}
renderFilters(); renderMenu();

// ---------- Графік ----------
function kyivNow(){
  const parts = new Intl.DateTimeFormat('en-GB',{
    timeZone:'Europe/Kyiv', weekday:'short', hour:'2-digit', minute:'2-digit', hour12:false
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  const map = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  return { d: map[get('weekday')], min: (+get('hour') % 24)*60 + +get('minute') };
}
const toMin = s => { const [h,m] = s.split(':').map(Number); return h*60+m; };

function renderHours(){
  const {d, min} = kyivNow();
  document.getElementById('hoursList').innerHTML = HOURS.map(h => `
    <div class="row ${h.d === d ? 'today' : ''}">
      <span>${h.day}</span>
      <span>${h.open ? h.open + ' – ' + h.close : 'Вихідний'}</span>
    </div>`).join('');

  const today = HOURS.find(h => h.d === d);
  document.getElementById('todayHours').textContent =
    today.open ? `${today.open} – ${today.close}` : 'Сьогодні вихідний';

  let isOpen = false, text = '';
  if(today.open){
    const o = toMin(today.open), c = toMin(today.close);
    if(min >= o && min < c){ isOpen = true; text = `Зараз відчинено · до ${today.close}`; }
    else if(min < o){ text = `Зараз зачинено · відкриємось о ${today.open}`; }
  }
  if(!isOpen && !text){
    for(let i=1;i<=7;i++){
      const nx = HOURS.find(h => h.d === (d+i)%7);
      if(nx && nx.open){ text = `Зараз зачинено · відкриємось ${i===1?'завтра':nx.day.toLowerCase()} о ${nx.open}`; break; }
    }
  }
  ['status1','status2'].forEach(id => {
    const el = document.getElementById(id);
    el.className = 'status ' + (isOpen ? 'open' : 'closed');
    el.querySelector('.txt').textContent = text;
  });
}
renderHours(); setInterval(renderHours, 60000);

// ---------- Форма (демо) ----------
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('ok').style.display = 'block';
  e.target.reset();
});

document.getElementById('yr').textContent = new Date().getFullYear();
go(location.hash.slice(1) || 'home');
window.scrollTo(0,0);
