(() => {
 const buttons=[...document.querySelectorAll(".dock-button[data-action]")];
 const names=new Set(["home","works","skills","profile","resume","journey","approach","contact"]);
 function showPage(name){
  if(!names.has(name))return;
  const target=document.querySelector('[data-page="'+name+'"]');if(!target)return;
  document.querySelectorAll(".page-view").forEach(p=>{if(p!==target){p.classList.remove("is-current","is-leaving","page-enter");p.scrollTo({top:0,behavior:"instant"});}});
  target.classList.remove("page-enter");void target.offsetWidth;target.classList.add("is-current","page-enter");
  buttons.forEach(b=>{const key=name==="skills"?"ai":name;b.classList.toggle("is-active",b.dataset.action===key);b.setAttribute("aria-current",b.dataset.action===key?"page":"false");});
  target.scrollTo({top:0,behavior:"instant"});
  if(name==="journey")revealTimeline();
 }
 buttons.forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.action==="ai"?"skills":b.dataset.action)));
 document.querySelectorAll("[data-go-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goPage)));
 document.getElementById("explore-more")?.addEventListener("click",()=>showPage("profile"));
 document.querySelector(".floating-arrow")?.addEventListener("click",e=>{e.preventDefault();window.location.href="mailto:gowthaman.v28@gmail.com";});
 const modal=document.getElementById("project-modal");
 if(modal){
  const close=()=>{if(modal.open)modal.close();};
  modal.querySelector(".modal-close")?.addEventListener("click",close);
  modal.addEventListener("click",e=>{if(e.target===modal)close();});
  document.querySelectorAll(".work-card").forEach(card=>{
   card.addEventListener("click",e=>{
    if(e.target.closest("a")&&e.target.closest("a")!==card&& !e.target.closest(".work-caption"))return;
    e.preventDefault();
    const caption=card.querySelector(".work-caption span:last-child");
    const title=caption?.textContent?.trim()||"Project";
    const desc=card.querySelector(".project-description")?.textContent?.trim()||"A project in my learning and building journey.";
    const tags=[...card.querySelectorAll(".project-tags span")].map(t=>t.textContent.trim());
    const art=card.querySelector(".work-art");
    const modalArt=modal.querySelector(".modal-art");
    modalArt.replaceChildren();
    if(art){const clone=art.cloneNode(true);clone.removeAttribute("aria-hidden");modalArt.append(clone);}
    modal.querySelector("#modal-title").textContent=title;
    modal.querySelector(".modal-description").textContent=desc;
    modal.querySelector(".modal-tags").replaceChildren(...tags.map(t=>{const s=document.createElement("span");s.textContent=t;return s;}));
    const link=modal.querySelector(".modal-link");
    const href=card.getAttribute("href");
    link.href=href||"mailto:gowthaman.v28@gmail.com";
    link.textContent=href?.startsWith("http")?"Open project ↗":"Ask me about this project ↗";
    if(!modal.open)modal.showModal();
   });
  });
 }
 const revealTargets=document.querySelectorAll(".work-card,.skill-card,.works-contact,.info-columns,.resume-grid,.info-bottom,.approach-grid article");
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if("IntersectionObserver"in window&&!reduce){
  const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-revealed");obs.unobserve(entry.target);}}),{threshold:.1,rootMargin:"0px 0px -30px 0px"});
  revealTargets.forEach(el=>{el.classList.add("reveal-on-scroll");obs.observe(el);});
 }else revealTargets.forEach(el=>el.classList.add("is-revealed"));
 function revealTimeline(){
  const steps=[...document.querySelectorAll(".story-step")];
  if(reduce){steps.forEach(s=>s.classList.add("is-visible"));return;}
  if(!("IntersectionObserver"in window)){steps.forEach(s=>s.classList.add("is-visible"));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{root:document.querySelector(".journey-page"),threshold:.15});
  steps.forEach(s=>observer.observe(s));
 }
 revealTimeline();
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal?.open)showPage("home");});
   const homeScroll=document.querySelector(".home-stage");
  if(homeScroll){
    const revealEls=homeScroll.querySelectorAll(".scroll-panel-top,.about-layout,.about-stats,.scroll-panel h2,.scroll-project,.skill-cloud span,.contact-pill,.do-cards article,.home-timeline article,.desk-scene");
    revealEls.forEach(el=>el.setAttribute("data-reveal",""));
    if("IntersectionObserver" in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target)}}),{root:homeScroll,threshold:.12});revealEls.forEach(el=>revealObserver.observe(el));}
    else revealEls.forEach(el=>el.classList.add("revealed"));
    homeScroll.addEventListener("scroll",()=>{const y=homeScroll.scrollTop;const portrait=homeScroll.querySelector(".portrait-wrap");if(portrait){portrait.style.opacity=String(Math.max(.18,1-y/1400));portrait.style.setProperty("--scroll-depth",Math.min(y/1000,1));}}, {passive:true});
  }
  const heroPortrait=document.querySelector(".home-stage .portrait-wrap");
  if(heroPortrait&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const stage=document.querySelector(".home-stage");
    stage?.addEventListener("pointermove",event=>{
      if(event.pointerType!=="mouse")return;
      const r=stage.getBoundingClientRect();
      const x=(event.clientX-r.left)/r.width-.5;
      const y=(event.clientY-r.top)/r.height-.5;
      heroPortrait.style.setProperty("--portrait-tilt-x",(x*8).toFixed(2)+"deg");
      heroPortrait.style.setProperty("--portrait-tilt-y",(-y*6).toFixed(2)+"deg");
    });
    stage?.addEventListener("pointerleave",()=>{heroPortrait.style.setProperty("--portrait-tilt-x","0deg");heroPortrait.style.setProperty("--portrait-tilt-y","0deg")});
  }
showPage("home");
})();

// 3D pointer parallax for the hero portrait; touch devices keep the gentle idle motion.
(() => {
 const stage=document.querySelector(".home-stage");
 const wrap=stage?.querySelector(".portrait-wrap");
 if(!stage||!wrap) return;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced) return;
 let raf=0;
 stage.addEventListener("pointermove",event=>{
   if(event.pointerType!=="mouse"&&event.pointerType!=="pen") return;
   const r=stage.getBoundingClientRect();
   const nx=(event.clientX-r.left)/r.width-.5;
   const ny=(event.clientY-r.top)/r.height-.5;
   cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{
     wrap.style.setProperty("--portrait-tilt-x",(nx*9).toFixed(2)+"deg");
     wrap.style.setProperty("--portrait-tilt-y",(-ny*7).toFixed(2)+"deg");
   });
 });
 stage.addEventListener("pointerleave",()=>{
   wrap.style.setProperty("--portrait-tilt-x","0deg");
   wrap.style.setProperty("--portrait-tilt-y","0deg");
 });
})();
