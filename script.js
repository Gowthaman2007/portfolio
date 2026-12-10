(() => {
  const buttons = [...document.querySelectorAll(".dock-button[data-action], .controller-key[data-action]")];
  const validPages = new Set(["home","works","skills","profile","resume","journey","approach","contact"]);

  function showPage(name) {
    if (!validPages.has(name)) return;
    const target = document.querySelector('[data-page="' + name + '"]');
    if (!target) return;
    document.body.classList.toggle("show-project-orbit", name === "works");
    document.querySelectorAll(".page-view").forEach(page => {
      page.classList.toggle("is-current", page === target);
      page.classList.remove("is-leaving");
      page.scrollTop = 0;
    });
    buttons.forEach(button => {
      const active = button.dataset.action === (name === "skills" ? "ai" : name);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "page" : "false");
    });
  }

  buttons.forEach(button => button.addEventListener("click", () => {
    const action = button.dataset.action === "ai" ? "skills" : button.dataset.action;
    showPage(action);
  }));
  document.querySelectorAll("[data-go-page]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage(link.dataset.goPage);
    });
  });

  const modal = document.getElementById("project-modal");
  if (modal) {
    const close = () => { if (modal.open) modal.close(); };
    modal.querySelector(".modal-close")?.addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    document.querySelectorAll(".work-card").forEach(card => {
      card.addEventListener("click", event => {
        if (event.target.closest("a") && event.target.closest("a") !== card) return;
        event.preventDefault();
        const title = card.querySelector(".work-caption span:last-child")?.textContent?.trim() || "Project";
        const description = card.querySelector(".project-description")?.textContent?.trim() || "A project from my learning and building journey.";
        const tags = [...card.querySelectorAll(".project-tags span")].map(tag => tag.textContent.trim());
        const art = card.querySelector(".work-art");
        const modalArt = modal.querySelector(".modal-art");
        modalArt.replaceChildren();
        if (art) modalArt.append(art.cloneNode(true));
        modal.querySelector("#modal-title").textContent = title;
        modal.querySelector(".modal-description").textContent = description;
        modal.querySelector(".modal-tags").replaceChildren(...tags.map(value => {
          const tag = document.createElement("span"); tag.textContent = value; return tag;
        }));
        const link = modal.querySelector(".modal-link");
        const href = card.getAttribute("href");
        link.href = href || "mailto:gowthaman.v28@gmail.com";
        link.textContent = href?.startsWith("http") ? "Open project ↗" : "Ask me about this project ↗";
        if (!modal.open) modal.showModal();
      });
    });
  }

  // No scroll-triggered reveals or scroll-linked movement. Page changes remain button-driven.
  const stage = document.querySelector(".home-stage");
  const portrait = stage?.querySelector(".portrait-wrap");
  if (stage && portrait && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    stage.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      portrait.style.setProperty("--portrait-tilt-x", (x * 3).toFixed(2) + "deg");
      portrait.style.setProperty("--portrait-tilt-y", (-y * 2).toFixed(2) + "deg");
    });
    stage.addEventListener("pointerleave", () => {
      portrait.style.setProperty("--portrait-tilt-x", "0deg");
      portrait.style.setProperty("--portrait-tilt-y", "0deg");
    });
  }

  // Reveal each stacked project card as it enters the viewport.
  const projectCards = document.querySelectorAll(".works-page .project-card");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const projectObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("project-visible");
          projectObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    projectCards.forEach(card => projectObserver.observe(card));
  } else {
    projectCards.forEach(card => card.classList.add("project-visible"));
  }

  // Interactive skills arsenal: category selection swaps the skill list.
  const arsenalSets = {
    programming: { title: "Programming", rows: [["python","Python","Building with"],["java","Java","Building with"],["javascript","JavaScript","Building with"],["cplusplus","C / C++","Exploring"]] },
    web: { title: "Web Development", rows: [["html5","HTML & CSS","Building with"],["react","React","Building with"],["vite","Vite","Building with"],["tailwindcss","Tailwind CSS","Building with"],["nodejs","Node.js","Building with"],["express","Express","Exploring"]] },
    ai: { title: "AI / ML", rows: [["python","Python","Building with"],["pytorch","NLP / ML workflows","Exploring"],["python","XLM-RoBERTa","Project experience"],["python","AI Agents & RAG","Project exploration"]] },
    database: { title: "Database", rows: [["mongodb","MongoDB","Building with"],["mysql","MySQL","Building with"],["postgresql","PostgreSQL","Building with"]] },
    tools: { title: "Tools & Platforms", rows: [["git","Git & GitHub","Building with"],["vscode","VS Code","Daily tool"],["postman","Postman","API testing"],["vercel","Vercel","Deployment"],["render","Render","Deployment"],["jest","Jest","Exploring"]] },
    core: { title: "Core Skills", rows: [["javascript","Problem solving","Practising"],["python","REST APIs","Project experience"],["mysql","Database design","Practising"],["git","Debugging & collaboration","Practising"]] }
  };
  const arsenalIcons = {
    python:"python",java:"java",javascript:"javascript",cplusplus:"cplusplus",html5:"html5",react:"react",vite:"vite",tailwindcss:"tailwindcss",nodejs:"nodejs",express:"express",pytorch:"pytorch",mongodb:"mongodb",mysql:"mysql",postgresql:"postgresql",git:"git",vscode:"vscode",postman:"postman",vercel:"vercel",render:"render",jest:"jest"
  };
  const arsenalPanel = document.getElementById("arsenal-skills");
  const arsenalTitle = document.getElementById("arsenal-panel-title");
  document.querySelectorAll("[data-skill-filter]").forEach(button => button.addEventListener("click", () => {
    const set = arsenalSets[button.dataset.skillFilter];
    if (!set || !arsenalPanel) return;
    document.querySelectorAll("[data-skill-filter]").forEach(item => item.classList.toggle("is-selected", item === button));
    arsenalTitle.textContent = set.title;
    arsenalPanel.replaceChildren(...set.rows.map(([icon,name,status],index) => {
      const row=document.createElement("div"); row.className="arsenal-skill-row"; row.style.animationDelay=(index*.055)+"s";
      const img=document.createElement("img"); img.src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/"+(arsenalIcons[icon]||"python")+"/"+(icon==="html5"?"html5-original.svg":icon+"-original.svg"); img.alt="";
      const label=document.createElement("b"); label.textContent=name;
      const state=document.createElement("span"); state.textContent=status;
      row.append(img,label,state); return row;
    }));
  }));

  // Delegated orbit control works after navigation and on touch/keyboard too.
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".arsenal-orbit-toggle");
    if (!toggle) return;
    const person = toggle.closest(".arsenal-person");
    if (!person) return;
    const paused = person.classList.toggle("orbit-paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "Resume technology orbit" : "Pause technology orbit");
    toggle.setAttribute("title", paused ? "Resume technology orbit" : "Pause technology orbit");
    toggle.textContent = paused ? "▶" : "Ⅱ";
  });

  // Theme-matched custom cursor and trailing particles on desktop pointers.
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const cursor = document.createElement("img");
    cursor.src = "/assets/neon-cursor.gif";
    cursor.alt = "";
    cursor.className = "theme-cursor";
    cursor.setAttribute("aria-hidden", "true");
    let particlesIndex=0;
    const particles = Array.from({length:12}, () => {
      const el=document.createElement("i");
      el.className="theme-cursor-trail "+(particlesIndex++%2===0?"trail-blue":"trail-red");
      el.setAttribute("aria-hidden","true");
      document.body.appendChild(el);
      return el;
    });
    document.body.appendChild(cursor);
    let x=-100,y=-100,raf=0;
    const points=particles.map(()=>({x:-100,y:-100}));
    function animateCursor(){
      cursor.style.transform="translate3d("+(x-3)+"px,"+(y-2)+"px,0)";
      let tx=x,ty=y;
      particles.forEach((el,i)=>{
        const p=points[i]; p.x+=(tx-p.x)*.32; p.y+=(ty-p.y)*.32;
        el.style.transform="translate3d("+(p.x-3.5)+"px,"+(p.y-3.5)+"px,0) scale("+(1-i*.075)+")";
        tx=p.x; ty=p.y;
      });
      raf=requestAnimationFrame(animateCursor);
    }
    document.addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(animateCursor)},{passive:true});
    document.addEventListener("pointerover",e=>cursor.classList.toggle("is-hover",!!e.target.closest("a,button,[role='button'],input,textarea,select")),{passive:true});
    document.addEventListener("pointerout",e=>{if(!e.relatedTarget){cursor.style.opacity="0";particles.forEach(p=>p.style.opacity="0")}},{passive:true});
    document.addEventListener("pointerover",()=>{cursor.style.opacity="1";particles.forEach(p=>p.style.opacity=".7")},{passive:true});
  }

  // A clearly labelled live-style demo feed: cycles through platform problem-solving examples.
  const liveExamples = [
    ["Python","Logic and automation workflows","⌘"],
    ["React","Interactive UI components","◈"],
    ["Node.js","API routes and server workflows","⬡"],
    ["MongoDB","Data modelling and query workflows","▤"],
    ["GitHub","Version control and collaboration","⌁"],
    ["Postman","API request testing","↗"],
    ["Vercel","Deployment and build checks","▲"],
    ["JavaScript","Application logic and interactions","JS"],
    ["MySQL","Relational data and queries","▦"],
    ["HTML / CSS","Responsive interface structure","◇"]
  ];
  const liveList = document.getElementById("arsenal-live-list");
  const liveCaption = document.getElementById("arsenal-live-caption");
  let liveOffset = 0;
  function renderLiveExamples() {
    if (!liveList) return;
    const batch = Array.from({length:4},(_,i)=>liveExamples[(liveOffset+i)%liveExamples.length]);
    liveList.replaceChildren(...batch.map(([platform,detail,symbol],i)=>{
      const row=document.createElement("article"); row.className="arsenal-live-row"; row.style.animationDelay=(i*.07)+"s";
      const icon=document.createElement("span"); icon.className="arsenal-live-icon"; icon.textContent=symbol;
      const copy=document.createElement("div"); const name=document.createElement("b"); name.textContent=platform;
      const description=document.createElement("small"); description.textContent=detail; copy.append(name,description);
      const status=document.createElement("strong"); status.textContent="PROBLEM SOLVED";
      row.append(icon,copy,status); return row;
    }));
    if (liveCaption) liveCaption.textContent = "Showcase " + (liveOffset+1) + "–" + (liveOffset+4) + " of " + liveExamples.length + " platforms";
    liveOffset=(liveOffset+1)%liveExamples.length;
  }
  renderLiveExamples();
  if (liveList && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.setInterval(renderLiveExamples,4200);


  // About-page stacked cards: preserve a small visible edge of the previous card
  // and reveal each incoming card's copy word by word.
  const aboutCards = Array.from(document.querySelectorAll(
    ".about-page .about-portrait-card,.about-page .about-intro-card,.about-page .about-education-card,.about-page .about-info-card,.about-page .about-do-card,.about-page .about-beyond-card"
  ));
  aboutCards.forEach((card,index) => {
    card.style.setProperty("--stack-index", index);
    card.style.setProperty("--stack-top", (76 + index * 13) + "px");
  });
  function prepareWordReveal(card) {
    if (card.dataset.wordsPrepared) return;
    card.dataset.wordsPrepared = "true";
    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim() || node.parentElement.closest("script,style,button,a,.about-label,.about-card-icon,.about-timeline-dot")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      const fragment=document.createDocumentFragment();
      const parts=node.nodeValue.split(/(\\s+)/);
      let wordIndex=0;
      parts.forEach(part=>{
        if(!part) return;
        if(/^\\s+$/.test(part)){fragment.append(document.createTextNode(part));return;}
        const word=document.createElement("span");
        word.className="about-word";
        word.textContent=part;
        word.style.setProperty("--word-delay",(wordIndex++*38)+"ms");
        fragment.append(word);
      });
      node.parentNode.replaceChild(fragment,node);
    });
  }
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const aboutWordObserver = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const card=entry.target;
          prepareWordReveal(card);
          card.classList.remove("about-card-typing");
          void card.offsetWidth;
          card.classList.add("about-card-typing");
          aboutWordObserver.unobserve(card);
        }
      });
    },{threshold:.24});
    aboutCards.forEach(card=>aboutWordObserver.observe(card));
  } else {
    aboutCards.forEach(card=>{prepareWordReveal(card);card.classList.add("about-card-typing");});
  }

  // Journey timeline: reveal milestones as the visitor scrolls, with a moving
  // progress rail and a gentle marker pulse. Reduced-motion users get static content.
  const journeyPage = document.querySelector(".journey-page");
  const journeySteps = journeyPage ? [...journeyPage.querySelectorAll(".story-step")] : [];
  if (journeyPage && journeySteps.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const journeyObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("journey-in-view");
            journeyObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18, rootMargin: "0px 0px -7% 0px" });
      journeySteps.forEach((step, index) => {
        step.style.setProperty("--journey-delay", (index * 85) + "ms");
        journeyObserver.observe(step);
      });
      const photo = journeyPage.querySelector(".journey-photo");
      if (photo) {
        const photoObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("journey-in-view");
              photoObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.2 });
        photoObserver.observe(photo);
      }
    } else {
      journeySteps.forEach(step => step.classList.add("journey-in-view"));
      journeyPage.querySelector(".journey-photo")?.classList.add("journey-in-view");
    }
  }

  // Move the portrait down the timeline in sync with Journey-page scrolling.
  const journeyWalker = journeyPage?.querySelector(".journey-walker");
  const journeyTimeline = journeyPage?.querySelector(".story-timeline");
  if (journeyWalker && journeyTimeline) {
    const updateJourneyWalker = () => {
      const timelineHeight = journeyTimeline.offsetHeight;
      const visibleCenter = journeyPage.clientHeight * 0.48;
      const timelineTop = journeyTimeline.getBoundingClientRect().top - journeyPage.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (visibleCenter - timelineTop) / Math.max(1, timelineHeight)));
      const travel = Math.max(0, timelineHeight - journeyWalker.offsetHeight);
      journeyWalker.style.transform = "translate3d(0," + (progress * travel).toFixed(1) + "px,0)";
    };
    journeyPage.addEventListener("scroll", updateJourneyWalker, { passive: true });
    window.addEventListener("resize", updateJourneyWalker, { passive: true });
    document.querySelector('.dock-button[data-action="journey"]')?.addEventListener("click", () => requestAnimationFrame(updateJourneyWalker));
    updateJourneyWalker();
  }


  showPage("home");
})();