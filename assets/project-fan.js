/* Portfolio project fan. Inspired by the supplied Corolla Gleam opening/twist
   motion; implemented with real project screenshots and native Web Animations.
   Existing project buttons remain the single source of selection state. */
(() => {
  "use strict";
  const viewer=document.querySelector("#pf-viewer");
  const chooser=document.querySelector("#pf-viewer-select");
  const source=viewer?.querySelector(".pf-viewer-sheet");
  if(!viewer||!chooser||!source||!chooser.querySelector("[data-preview]"))return;
  const root=document.documentElement;
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  const saving=navigator.connection?.saveData===true;
  const ids=["hr-analytics","pizza-sales","supply-chain","autodeploy","unattendbuilder"];
  const files=["hr-powerbi","pizza-powerbi","supply-chain","autodeploy","unattendbuilder"];
  const buttons=()=>[...chooser.querySelectorAll("[data-preview]")];
  const selected=()=>Number(chooser.querySelector('[aria-pressed="true"]')?.dataset.preview||0);
  const rtl=()=>root.dir==="rtl"?-1:1;
  const motion=()=>!reduced.matches&&!saving&&!document.hidden&&visible;
  const viewport=document.createElement("div");
  viewport.className="pf-fan-viewport";
  const stage=document.createElement("div");
  stage.className="pf-fan-stage";
  stage.setAttribute("role","group");
  stage.tabIndex=0;
  const instructions=document.createElement("p");
  instructions.className="pf-fan-instructions";
  instructions.id="pf-fan-instructions";
  stage.setAttribute("aria-describedby",instructions.id);
  const status=document.createElement("span");
  status.className="pf-sr";
  status.setAttribute("role","status");
  status.setAttribute("aria-live","polite");
  status.setAttribute("aria-atomic","true");
  let active=selected(),visible=false,started=false,epoch=0,hovered=false;
  let swipe=null,frame=0;
  const animations=new Set();
  const cards=ids.map((id,i)=>{
    const card=document.createElement("button");
    card.type="button";card.className="pf-fan-card";card.dataset.fanIndex=String(i);
    // The external numbered controls provide one tab stop per choice. The
    // stage also accepts arrows without duplicating five more tab stops.
    card.tabIndex=-1;
    const img=document.createElement("img");
    img.src=`./assets/work/${files[i]}.webp`;
    img.width=1280;img.height=720;img.draggable=false;img.alt="";
    const caption=document.createElement("span");
    caption.className="pf-sheet-caption";
    const domain=document.createElement("span");domain.className="pf-fan-domain";
    const number=document.createElement("span");number.className="pf-sheet-star";
    number.setAttribute("aria-hidden","true");number.textContent=String(i+1).padStart(2,"0");
    caption.append(domain,number);card.append(img,caption);
    card.addEventListener("click",()=>{
      if(swipe?.dragged)return;
      if(i===active)document.querySelector("#pf-viewer-link")?.click();
      else choose(i);
    });
    return card;
  });
  source.before(viewport);viewport.append(stage);stage.append(source,...cards);
  viewport.after(instructions,status);
  source.setAttribute("aria-hidden","true");
  viewer.classList.add("pf-fan-ready");

  function distance(i,index=active){
    let d=(i-index+5)%5;if(d>2)d-=5;return d*rtl();
  }
  function pose(i,index=active,open=false){
    const d=distance(i,index),a=Math.abs(d);
    if(!d)return "translate3d(0,0,0) rotateZ(0deg) rotateY(0deg) scale(1)";
    const spread=open?1.65:1;
    return `translate3d(${d*4.3*spread}%,${a*(open?-1.8:1.3)}%,${-a*34}px) rotateZ(${d*(open?11:4.7)}deg) rotateY(${-d*(open?20:9)}deg) scale(${1-a*.035})`;
  }
  function stop(){
    epoch++;animations.forEach(a=>a.cancel());animations.clear();
    viewer.classList.remove("is-fan-moving");
  }
  function settle(){
    cards.forEach((card,i)=>{
      const d=distance(i),current=i===active;
      card.style.transform=pose(i,active,hovered&&motion());
      card.style.zIndex=String(current?20:10-Math.abs(d));
      card.style.opacity=current?"1":String(.9-Math.abs(d)*.09);
      card.setAttribute("aria-current",String(current));
      card.querySelector("img").alt=current?document.querySelector("#pf-viewer-image").alt:"";
    });
  }
  function localize(){
    const ar=root.lang==="ar";
    instructions.textContent=ar?"اسحب الصور أو اختر رقمًا · استخدم مفاتيح الأسهم للتنقّل":"Drag the fan or choose a number · Arrow keys to browse";
    stage.setAttribute("aria-label",ar?"معاينة المشاريع كمروحة صور":"Project screenshot fan");
    cards.forEach((card,i)=>{
      const project=document.getElementById("case-"+ids[i]);
      const title=project?.querySelector("h3")?.textContent||ids[i];
      card.setAttribute("aria-label",(i===active?(ar?"استكشف: ":"Explore: "):(ar?"اعرض: ":"Preview: "))+title);
      card.querySelector(".pf-fan-domain").textContent=project?.querySelector(".pf-label")?.textContent||title;
    });
  }
  function transition(intro=false){
    const from=cards.map(card=>getComputedStyle(card).transform);
    stop();const token=epoch;
    settle();localize();
    if(!motion()||!stage.animate)return;
    viewer.classList.add("is-fan-moving");
    cards.forEach((card,i)=>{
      const d=distance(i),target=pose(i,active,hovered),edge=i===active?`translate3d(${rtl()*7}%,-3%,40px) rotateZ(${-rtl()*7}deg) rotateY(${rtl()*54}deg) scale(.96)`:pose(i,active,true);
      const animation=card.animate([
        {transform:intro?"translate3d(0,3%,-100px) rotateZ(0deg) rotateY(0deg) scale(.92)":from[i],offset:0},
        {transform:pose(i,active,true),offset:.38},
        {transform:edge,offset:.64},
        {transform:target,offset:1}
      ],{duration:880+Math.abs(d)*45,easing:"cubic-bezier(.22,.7,.22,1)",fill:"none"});
      animations.add(animation);
      animation.finished.then(()=>{
        animations.delete(animation);
        if(token===epoch&&!animations.size){viewer.classList.remove("is-fan-moving");settle();}
      },()=>{});
    });
  }
  function choose(index){
    const target=buttons()[(index+5)%5];
    if(target&&Number(target.dataset.preview)!==active)target.click();
  }
  function sync(){
    frame=0;const next=selected();
    if(next!==active){
      active=next;transition();
      status.textContent=document.querySelector("#pf-viewer-count").textContent+" — "+document.querySelector("#pf-viewer-title").textContent;
    }else{localize();settle();}
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(sync);}
  new MutationObserver(schedule).observe(chooser,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-pressed"]});
  new MutationObserver(()=>{stop();hovered=false;localize();settle();}).observe(root,{attributes:true,attributeFilter:["lang","dir"]});
  stage.addEventListener("keydown",event=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
    event.preventDefault();event.stopPropagation();
    choose(event.key==="Home"?0:event.key==="End"?4:active+(event.key==="ArrowRight"?1:-1)*rtl());
  });
  // Preserve vertical page scrolling. A deliberate horizontal gesture changes
  // one project on release; vertical drags and cancelled gestures never select.
  viewport.addEventListener("pointerdown",event=>{
    if(event.button!==0)return;
    swipe={id:event.pointerId,x:event.clientX,y:event.clientY,dragged:false};
  });
  viewport.addEventListener("pointermove",event=>{
    if(!swipe||swipe.id!==event.pointerId)return;
    if(Math.max(Math.abs(event.clientX-swipe.x),Math.abs(event.clientY-swipe.y))>12)swipe.dragged=true;
  });
  window.addEventListener("pointerup",event=>{
    if(!swipe||swipe.id!==event.pointerId)return;
    const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
    if(swipe.dragged&&Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)choose(active+(dx<0?1:-1)*rtl());
    const ended=swipe;setTimeout(()=>{if(swipe===ended)swipe=null;},0);
  });
  window.addEventListener("pointercancel",()=>{swipe=null;});
  function hover(value){
    if(swipe||!matchMedia("(hover:hover) and (pointer:fine)").matches||!motion())return;
    hovered=value;if(animations.size)return;
    cards.forEach((card,i)=>{
      if(i===active)return;
      const from=getComputedStyle(card).transform,to=pose(i,active,value);
      card.style.transform=to;
      const a=card.animate([{transform:from},{transform:to}],{duration:320,easing:"ease-out"});
      animations.add(a);
      a.finished.then(()=>{animations.delete(a);if(!animations.size)settle();},()=>animations.delete(a));
    });
  }
  viewport.addEventListener("pointerenter",()=>hover(true));
  viewport.addEventListener("pointerleave",()=>{hovered=false;hover(false)});
  function staticNow(){hovered=false;stop();settle();}
  reduced.addEventListener("change",staticNow);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)staticNow()});
  window.addEventListener("resize",staticNow,{passive:true});
  window.addEventListener("beforeprint",staticNow);
  if("IntersectionObserver"in window){
    new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(!visible)staticNow();
      else if(!started){started=true;transition(true)}
    },{threshold:.15}).observe(stage);
  }else{visible=true;started=true;transition(true)}
  localize();settle();
})();
