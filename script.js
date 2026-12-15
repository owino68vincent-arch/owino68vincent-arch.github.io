const toggle=document.querySelector(".menu");
const nav=document.querySelector("#nav");
const links=nav?Array.from(nav.querySelectorAll("a")):[];
const panels=Array.from(document.querySelectorAll(".page-panel"));
function showPage(name){
  const page=name==="skills"?"about":name;
  panels.forEach(panel=>{const visible=panel.dataset.page===page;panel.classList.toggle("active",visible);panel.hidden=!visible;});
  links.forEach(link=>{
    const target=link.dataset.tab||link.getAttribute("href")?.replace("#","");
    link.classList.toggle("active",target===name||(name==="skills"&&target==="skills"));
    if(target===name)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  });
  history.replaceState(null,"",name==="home"?"#home":"#"+name);
  window.scrollTo({top:0,behavior:"instant"});
  if(toggle&&nav){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open menu");}
}
links.forEach(link=>link.addEventListener("click",event=>{
  const target=link.dataset.tab||link.getAttribute("href")?.replace("#","");
  if(["home","about","skills","projects","experience","contact"].includes(target)){event.preventDefault();showPage(target);}
}));
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  if(link.closest("#nav"))return;
  link.addEventListener("click",event=>{
    const target=link.getAttribute("href").slice(1);
    const targetPage=target==="skills"?"about":target;
    if(panels.some(panel=>panel.dataset.page===targetPage)){
      event.preventDefault();showPage(targetPage);
    }
  });
});
if(toggle&&nav)toggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Close menu":"Open menu");
});
const initial=location.hash.slice(1);
showPage(["about","skills","projects","experience","contact"].includes(initial)?initial:"home");
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
