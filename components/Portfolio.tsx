"use client";
import {useRef, useState} from "react";
import Image from "next/image";
import {ArrowLeft, ArrowRight, X} from "lucide-react";
import "./portfolio.css";

type View = [number, string];
export function Gallery({views, health=false, layout=""}: {views: View[], health?: boolean, layout?: string}) {
  const box = useRef<HTMLDialogElement>(null);
  const [current, select] = useState(0);
  const move = (offset: number) => select(i => (i + offset + views.length) % views.length);
  const src = (id: number) => health && (id === 1 || id === 2) ? `/assets/portfolio/sante${id}.svg` : layout==="trio" && id===4 ? "/assets/portfolio/interieurs4.svg" : "/assets/portfolio/" + (health ? "sante" : layout==="archive" ? "archive" : "interieurs") + id + ".webp";
  return <div className={"views " + layout}>
    {views.map(([id, label], index) => <button key={id} type="button" className="view" aria-label={"Agrandir · " + label}
      onClick={() => {select(index); box.current?.showModal()}}>
      <Image src={src(id)} alt={label} fill sizes="(max-width:760px) 100vw, 55vw" unoptimized />
    </button>)}
    {layout==="feature" && <button className="advance" type="button" aria-label="Vue suivante"><ArrowRight size={21}/></button>}
    {layout==="archive" && <div className="switcher">
      <output aria-live="polite"/>
      <button type="button" className="back" aria-label="Vue précédente"><ArrowLeft/></button>
      <progress aria-label="Progression du carnet" max={views.length} value={1}/>
      <button type="button" className="forward" aria-label="Vue suivante"><ArrowRight/></button>
    </div>}
    <dialog ref={box} aria-label="Vue agrandie" onKeyDown={e => {
      if(e.key==="ArrowLeft") move(-1);
      if(e.key==="ArrowRight") move(1);
    }}>
      <button aria-label="Fermer" onClick={()=>box.current?.close()}><X/></button>
      <img key={current} loading="lazy" src={src(views[current][0])} alt={views[current][1]}/>
      <div><button hidden={views.length===1} aria-label="Précédent" onClick={()=>move(-1)}><ArrowLeft/></button>
      <span aria-live="polite">{views[current][1]}</span>
      <button hidden={views.length===1} aria-label="Suivant" onClick={()=>move(1)}><ArrowRight/></button></div>
    </dialog>
  </div>
}
