// برای اضافه کردن بازی جدید، یک مورد به آرایه games اضافه کن.
const games = [
  {id:1,title:"GTA V",category:"اکشن",description:"وارد دنیایی بزرگ شو، مأموریت انجام بده و ماجراجویی‌های هیجان‌انگیز را تجربه کن.",emoji:"",cover:"",tag:"محبوب",featured:true,players:"تک‌ نفره" ,url:"https://v2.fiveplay.lol/launcher.html",imageUrl:"https://cdn.awsli.com.br/600x1000/53/53761/produto/13497485/f79f4aac01.jpg"},
  {id:2,title:"CS 1.6",category:"اکشن",description:"در نبردهای آنلاین تیمی شرکت کن و مهارت تیراندازی خودت را نشان بده.",emoji:"🏎️",cover:"cover-blue",tag:"محبوب",featured:true,players:"چند نفره",url:"https://play-cs.com/fa/",imageUrl:null},
  {id:3,title:"GTA IV",category:"اکشن",description:"در نقش نیکو بلیک وارد لیبرتی‌سیتی شو و داستانی پرماجرا را تجربه کن.",emoji:"🚀",cover:"cover-purple",tag:"اکشن",featured:true,players:"تک‌ نفره",url:"https://gta4.fiveplay.lol/",imageUrl:"https://cdn.mobygames.com/covers/284633-grand-theft-auto-iv-playstation-3-front-cover.jpg"},
  {id:4,title:"Skate 3",category:"ورزشی",description:"اسکیت‌سواری کن، حرکات نمایشی اجرا کن و مهارتت را به چالش بکش.",emoji:"⚽",cover:"cover-blue",tag:"ورزشی",players:"تک نفره",url:"https://skate.aaddpp.lol/",imageUrl:"https://cdn.mobygames.com/covers/10714825-skate-3-playstation-3-front-cover.jpg"},
  {id:5,title:"GTA SAN",category:"اکشن",description:"شهر سن آندریاس را بگرد و ماجراهای کارل جانسون را دنبال کن.",emoji:"🧱",cover:"cover-orange",tag:"جهان باز",players:"تک‌نفره",url:"https://wix3.com/ps2/X_GTASA/",imageUrl:"https://s13emagst.akamaized.net/products/4649/4648001/images/res_a14480300f6e7c45ceacc729fd55e467.jpg"},
  {id:6,title:"PES 2013",category:"ورزشی",description:"تیمت را انتخاب کن و در مسابقات جذاب فوتبال شرکت کن.",emoji:"🗝️",cover:"cover-purple",tag:"ورزشی",players:"تک‌نفره",url:"https://pes13.optijuegos.net/pes13",imageUrl:"https://www.discoazul.fr/uploads/media/images/pro-evolution-soccer-2013-ps2-1.jpg"},
  {id:7,title:" PES 2006",category:"ورزشی",description:"با تیم محبوبت وارد زمین شو و فوتبال کلاسیک را تجربه کن.",emoji:"🏀",cover:"cover-orange",tag:"ورزشی",players:"تک نفره",url:"https://pes6.optijuegos.net/",imageUrl:"https://pliki.ppe.pl/storage/acbe7befca449d87c4b2/acbe7befca449d87c4b2.jpg"},
  {id:8,title:"The simpsons: HIt & Run",category:"ماجرا جویی",description:"همراه هومر سیمپسون در اسپرینگفیلد رانندگی و مأموریت انجام بده.",emoji:"🏁",cover:"cover-blue",tag:"ماجرا جویی",players:"تک‌ نفره",url:"https://shar-wasm.cjoseph.workers.dev/?skipmovie",imageUrl:"https://www.old-games.ru/games/pc/simpsons_hit_and_run__the/covers/4495_5efc6060c12ab.jpg"},
  {id:9,title:"QuakeWorld Multiplayer ",category:"اکشن",description:"وارد نبردهای چندنفره شو و با بازیکنان دیگر رقابت کن.",emoji:"🏁",cover:"cover-blue",tag:"اکشن",players:"چند نفره",url:"https://q1.pieter.com/",imageUrl:null},
  {id:10,title:"Return to Castle Wolfenstein Multiplayer",category:"اکشن",description:"در نبردهای تیمی شرکت کن و مهارتت را نشان بده.",emoji:"🏁",cover:"cover-blue",tag:"اکشن",players:"چند نفره",url:"https://rtcw.pieter.com/",imageUrl:null},
  {id:11,title:"Urban Terror Multiplayer ",category:"اکشن",description:"یک بازی تیراندازی تاکتیکی با رقابت‌های چندنفره را تجربه کن.",emoji:"🏁",cover:"cover-blue",tag:"اکشن",players:"چند ‌نفره",url:"https://ut.pieter.com/",imageUrl:null},
  {id:12,title:"Diablo",category:"اکشن",description:"وارد دنیایی تاریک و فانتزی شو و با دشمنان مبارزه کن.",emoji:"🏁",cover:"cover-blue",tag:"مسابقه‌ای",players:"تک‌نفره",url:"https://johnimril.github.io/diablo_web/",imageUrl:"https://www.diablonext.com/w/images/Diablo-Portada.jpg"},
  {id:13,title:"Super oliver",category:"ماجراجویی",description:"در ماجراجویی الیور از موانع عبور کن و رکورد بهتری ثبت کن.",emoji:"🏁",cover:"cover-blue",tag:"مسابقه‌ای",players:"تک‌نفره",url:"https://olivers.tools/play",imageUrl:"https://retromtl.com/cdn/shop/files/DSCN2407-2_1024x1024%402x.jpg?v=1691675727"},
  {id:14,title:"GTA vice city",category:"اکشن",description:"به شهر رنگارنگ وایس‌سیتی برو و مأموریت‌های هیجان‌انگیز انجام بده.",emoji:"🏁",cover:"cover-blue",tag:"مسابقه‌ای",players:"تک‌نفره",url:"https://wasmarcade.com/vice-city",imageUrl:"https://www.kodikoi.gr/images/18305_front.jpg"},
  {id:15,title:"minecraft",category:"ماجراجویی",description:"دنیای خودت را بساز، منابع جمع کن و خلاقیتت را به نمایش بگزار.",emoji:"🏁",cover:"cover-blue",tag:"ماجراجویی",players:"تک‌نفره",url:"https://wasmarcade.com/minecraft",imageUrl:"https://media.karousell.com/media/photos/products/2023/5/31/minecraft_official_activation__1685544165_713e293e_progressive.jpg"},
  {id:16,title:"surfd",category:"مسابقه‌ای",description:"موج‌سواری کن، از چالش‌ها عبور کن و رکورد جدید ثبت کن.",emoji:"🏁",cover:"cover-blue",tag:"مسابقه‌ای",players:"چند نفره",url:"https://surfd.net/",imageUrl:null},
];

const featuredRoot = document.getElementById("featured-games");
const listRoot = document.getElementById("game-list");
const searchInput = document.getElementById("search-input");
const countLabel = document.getElementById("game-count");
const emptyState = document.getElementById("empty-state");
const toast = document.getElementById("toast");
let activeFilter = "همه";
let favorites = new Set();

const faNumber = n => new Intl.NumberFormat("fa-IR").format(n);

function playGame(game){
  if(game.url && game.url.trim()){
    window.open(game.url, "_blank", "noopener,noreferrer");
  } else {
    showToast(`لینک اجرای «${game.title}» هنوز اضافه نشده؛ آدرس بازی را در فایل script.js وارد کن.`);
  }
}
function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove("show"), 3300);
}
function renderFeatured(){
  featuredRoot.innerHTML = games.filter(g=>g.featured).map(g=>`
    <article class="feature-card">
      <div class="cover ${g.cover}">
        <span class="cover-label">${g.tag}</span>
        <img class="game-cover-image" src="${g.imageUrl || ''}" alt="${g.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="cover-title-mark" style="${g.imageUrl ? 'display:none' : 'display:flex'}">${g.title}</span>
      </div>
      <div class="card-info">
        <div><h3>${g.title}</h3><p>${g.category} · ${g.players}</p></div>
        <button class="play-button" data-play="${g.id}">بازی کن ←</button>
      </div>
    </article>`).join("");
}
function renderGames(){
  const query = searchInput.value.trim().toLocaleLowerCase("fa");
  const filtered = games.filter(g=>{
    const matchesFilter = activeFilter==="همه" || g.category===activeFilter;
    const matchesSearch = `${g.title} ${g.category} ${g.description}`.toLocaleLowerCase("fa").includes(query);
    return matchesFilter && matchesSearch;
  });
  countLabel.textContent = `${faNumber(filtered.length)} بازی`;
  listRoot.innerHTML = filtered.map(g=>`
    <article class="game-row">
      <div class="row-cover ${g.cover}"><img class="game-cover-image" src="${g.imageUrl || ''}" alt="${g.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="cover-title-mark" style="${g.imageUrl ? 'display:none' : 'display:flex'}">${g.title}</span></div>
      <div class="row-details">
        <h3>${g.title}</h3>
        <p>${g.description}</p>
        <div class="row-meta"><span>${g.category}</span><span>•</span><span>${g.players}</span></div>
      </div>
      <div class="row-actions">
        <button class="favorite ${favorites.has(g.id)?"is-favorite":""}" data-favorite="${g.id}" aria-label="افزودن به علاقه‌مندی‌ها" title="علاقه‌مندی">♥</button>
        <button class="play-button" data-play="${g.id}">play</button>
      </div>
    </article>`).join("");
  emptyState.hidden = filtered.length!==0;
}
document.addEventListener("click", event=>{
  const playButton = event.target.closest("[data-play]");
  if(playButton){
    const game = games.find(g=>g.id===Number(playButton.dataset.play));
    if(game) playGame(game);
  }
  const favoriteButton = event.target.closest("[data-favorite]");
  if(favoriteButton){
    const id = Number(favoriteButton.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    renderGames();
    showToast(favorites.has(id)?"به علاقه‌مندی‌ها اضافه شد":"از علاقه‌مندی‌ها حذف شد");
  }
});
document.getElementById("filters").addEventListener("click",event=>{
  const button = event.target.closest("[data-filter]");
  if(!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("selected",chip===button));
  renderGames();
});
searchInput.addEventListener("input",renderGames);
document.addEventListener("keydown",event=>{
  if((event.ctrlKey||event.metaKey) && event.key.toLowerCase()==="k"){
    event.preventDefault();searchInput.focus();
  }
  if(event.key==="Escape") searchInput.blur();
});
renderFeatured();
renderGames();
