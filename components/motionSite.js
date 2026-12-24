export function animateSite(){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const controller=new AbortController();
  const on=(el,type,fn,capture=false)=>el.addEventListener(type,fn,{signal:controller.signal,capture});
  const all=selector=>Array.from(document.querySelectorAll(selector));
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  },{rootMargin:"0px 0px -3% 0px"});
  const reveals=all(".heading,.pause h2,.pause p,.portrait>div,.portrait>img,.principles details,.studio>div,.film,.care .duo,.care h2,.homes .views");
  for(const node of reveals){
    node.classList.add("reveal");
    observer.observe(node);
  }
  for(const group of all(".views.archive")){
    const photos=Array.from(group.querySelectorAll(".view"));
    const controls=group.querySelector(".switcher");
    const count=photos.length;
    const number=n=>String(n).padStart(2,"0");
    let current=0;
    const show=n=>{
      current=(n+count)%count;
      photos.forEach((photo,i)=>{
        const offset=(i-current+count)%count;
        photo.dataset.position=offset===0?"center":offset===1?"right":offset===count-1?"left":"away";
        photo.tabIndex=offset===0?0:-1;
        photo.setAttribute("aria-hidden",String(offset!==0));
      });
      controls.querySelector("output").textContent=number(current+1)+" / "+count+"　"+photos[current].querySelector("img").alt;
      controls.querySelector("progress").value=current+1;
    };
    show(0);
    group.classList.add("ready");
    on(controls.querySelector(".back"),"click",()=>show(current-1));
    on(controls.querySelector(".forward"),"click",()=>show(current+1));
    on(group,"click",e=>{
      const photo=e.target.closest(".view");
      if(!photo||photo.dataset.position==="center")return;
      e.stopPropagation();
      show(photos.indexOf(photo));
    },true);
    on(group,"keydown",e=>{
      if(e.target.closest("dialog"))return;
      if(["ArrowLeft","ArrowRight"].includes(e.key)){
        show(current+(e.key==="ArrowLeft"?-1:1));
        if(e.target.closest(".view"))photos[current].focus({preventScroll:true});
      }
    });
  }
  for(const group of all(".views.feature")){
    const photos=Array.from(group.querySelectorAll(".view"));
    let current=0;
    const move=step=>{
      current=(current+step+photos.length)%photos.length;
      photos.forEach((photo,i)=>{
        photo.classList.toggle("active",i===current);
        photo.tabIndex=i===current?0:-1;
        photo.setAttribute("aria-hidden",String(i!==current));
      });
    };
    move(0);
    on(group.querySelector(".advance"),"click",()=>move(1));
    on(group,"keydown",e=>{
      if(e.target.closest("dialog")||!["ArrowLeft","ArrowRight"].includes(e.key))return;
      move(e.key==="ArrowLeft"?-1:1);
      if(e.target.closest(".view"))photos[current].focus({preventScroll:true});
    });
    let x,y;
    on(group,"touchstart",e=>{
      x=undefined;
      if(e.target.closest(".view")&&e.touches.length===1){x=e.touches[0].clientX;y=e.touches[0].clientY}
    });
    on(group,"touchend",e=>{
      if(x===undefined)return;
      const t=e.changedTouches[0], dx=t.clientX-x;
      if(Math.abs(dx)>Math.max(42,1.5*Math.abs(t.clientY-y)))move(dx<0?1:-1);
    });
  }
  for(const group of all(".views")){
    let start, startedAt;
    // Keep fast horizontal swipes from suppressing the next tap.
    on(group,"touchstart",e=>{startedAt=e.timeStamp});
    on(group,"touchmove",e=>{
      if(!start||e.touches.length!==1)return;
      const t=e.touches[0];
      if(e.cancelable && Math.abs(t.clientX-start.clientX)>Math.max(8,1.5*Math.abs(t.clientY-start.clientY)))e.preventDefault();
    });
    on(group,"touchcancel",()=>{start=null});
    on(group,"touchstart",e=>{start=e.touches.length===1?e.touches[0]:null});
    on(group,"touchend",e=>{
      if(!start)return;
      const end=e.changedTouches[0], dx=end.clientX-start.clientX;
      const button=e.target.closest("button");
      if(button && e.cancelable && e.timeStamp-startedAt<450 && Math.hypot(dx,end.clientY-start.clientY)<9){
        e.preventDefault();
        button.click();
        return;
      }
      if(Math.abs(dx)>48 && Math.abs(dx)>1.5*Math.abs(end.clientY-start.clientY)){
        const dialog=group.querySelector("dialog[open]");
        const target=dialog?dialog.querySelectorAll("div button")[dx<0?1:0]:group.querySelector(dx<0?".forward":".back");
        if(target&&!target.hidden)target.click();
      }
    });
  }
  for(const detail of all(".book details"))on(detail,"toggle",()=>{
    if(detail.open)for(const sibling of detail.parentElement.querySelectorAll("details"))if(sibling!==detail)sibling.open=false;
  });
  const films=all(".film");
  const watchers=[];
  for(const film of films){
    const videos=Array.from(film.querySelectorAll("video"));
    const pause=film.querySelector(".pauseFilm");
    let active=0,stopped=reduced.matches,visible=false;
    const update=()=>{
      const v=videos[active];
      if(stopped||!visible){v.pause();pause.textContent="Lecture";return}
      v.muted=true;
      v.play().catch(()=>{if(v===videos[active]&&v.paused)pause.textContent="Lecture"});
      pause.textContent="Pause";
    };
    const next=()=>{
      videos[active].pause();
      videos[active].hidden=true;
      active=1-active;
      videos[active].hidden=false;
      videos[active].currentTime=0;
      update();
    };
    videos.forEach(v=>on(v,"ended",next));
    on(pause,"click",()=>{stopped=!videos[active].paused;update()});
    on(film.querySelector(".nextFilm"),"click",()=>{stopped=false;next()});
    const watcher=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.15});
    watcher.observe(film);watchers.push(watcher);
  }
  const meter=document.createElement("div");
  meter.className="reading";document.body.appendChild(meter);
  let frame=0;
  const draw=()=>{
    frame=0;
    meter.style.transform="scaleX("+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+")";
    if(!reduced.matches)document.querySelector(".cover")?.style.setProperty("--drift",Math.min(scrollY*.22,innerHeight*.22)+"px");
  };
  on(window,"scroll",()=>{if(!frame)frame=requestAnimationFrame(draw)});
  draw();
  return ()=>{
    controller.abort();observer.disconnect();watchers.forEach(w=>w.disconnect());
    cancelAnimationFrame(frame);meter.remove();
    reveals.forEach(node=>node.classList.remove("reveal","entered"));
  };
}
