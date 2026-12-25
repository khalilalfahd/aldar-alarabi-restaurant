(()=>{"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const chips=$$(".menu-chip"),groups=$$(".menu-section"),search=$("#menu-search"),count=$("#menu-count"),empty=$("#menu-empty");
const ui={en:{search:"Search dishes…",count:n=>n+" dishes",categories:"Menu categories"},ar:{search:"ابحث عن طبق…",count:n=>n+" طبق",categories:"أقسام المنيو"},zh:{search:"搜索菜品…",count:n=>n+" 道菜",categories:"菜单分类"}};
let selected="all",lang=document.documentElement.lang||"en";
const normalize=s=>String(s||"").toLocaleLowerCase().normalize("NFKD").replace(/[\u064b-\u065f\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").trim();
function update(animate=false){
 const q=normalize(search.value);let total=0;
 groups.forEach(group=>{
  let n=0;group.querySelectorAll(".menu-card").forEach(card=>{
   const visible=(selected==="all"||group.dataset.menuGroup===selected)&&(!q||normalize(card.dataset.search).includes(q));
   card.hidden=!visible;if(visible)n++;
  });
  group.hidden=n===0;group.querySelector(".section-count").textContent=String(n);total+=n;
  if(animate&&!group.hidden){group.classList.remove("has-entered");requestAnimationFrame(()=>group.classList.add("has-entered"))}
 });
 count.textContent=ui[lang].count(total);empty.hidden=total!==0;
}
function localize(l){
 lang=ui[l]?l:"en";document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 $$("[data-menu-local]").forEach(el=>el.textContent=el.dataset[lang]||el.dataset.en);
 $$("[data-alt-label]").forEach(el=>{const alt=lang==="en"?["ar","zh"]:lang==="ar"?["en","zh"]:["ar","en"];el.textContent=alt.map(k=>el.dataset[k]).join(" · ");el.setAttribute("lang",alt[0])});
 $$("img[data-alt-en]").forEach(im=>im.alt=im.dataset["alt"+lang[0].toUpperCase()+lang.slice(1)]||im.dataset.altEn);
 search.placeholder=ui[lang].search; $(".menu-chips").setAttribute("aria-label",ui[lang].categories);update();
}
chips.forEach(chip=>chip.addEventListener("click",()=>{selected=chip.dataset.category;chips.forEach(c=>{const on=c===chip;c.classList.toggle("active",on);c.setAttribute("aria-pressed",String(on))});update(true)}));
search.addEventListener("input",()=>update(false));
window.addEventListener("aldar:language",e=>localize(e.detail));localize(lang);
})();
