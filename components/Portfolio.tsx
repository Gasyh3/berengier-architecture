"use client";
import {useRef, useState} from "react";
import Image from "next/image";
import {ArrowLeft, ArrowRight, X} from "lucide-react";
import "./portfolio.css";

type View = [number, string];

// Largeur affichée de chaque vue : téléphone (760 px et moins), puis grand écran.
const sizesFor = (layout: string, index: number) => {
  const [phone, desktop] =
    layout==="feature" ? [92, 95] :
    layout==="archive" ? [100, 68] :
    layout==="trio" ? [46, 31] :
    layout==="ajaccio" && index > 1 ? [index < 4 ? 45 : 30, 18] :
    [92, 47];
  return `(max-width:760px) ${phone}vw, ${desktop}vw`;
};

export function Gallery({views, health=false, layout=""}: {views: View[], health?: boolean, layout?: string}) {
  const box = useRef<HTMLDialogElement>(null);
  const [current, select] = useState(0);
  const move = (offset: number) => select(i => (i + offset + views.length) % views.length);
  const src = (id: number) => health && (id === 1 || id === 2) ? `/assets/portfolio/sante${id}.svg` : layout==="trio" && id===4 ? "/assets/portfolio/interieurs4.svg" : "/assets/portfolio/" + (health ? "sante" : layout==="archive" ? "archive" : "interieurs") + id + ".webp";
  return <div className={"views " + layout}>
    {views.map(([id, label], index) => <button key={id} type="button" className="view" aria-label={"Agrandir · " + label}
      onClick={() => {select(index); box.current?.showModal()}}>
      <Image src={src(id)} alt={label} fill sizes={sizesFor(layout, index)} quality={85} />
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
      {/* Dialogue fermé = image masquée : le chargement différé attend l'ouverture. Sans sizes, la grande version est servie, pour le zoom. */}
      <Image key={current} src={src(views[current][0])} alt={views[current][1]} width={2048} height={1366} quality={90}/>
      <div><button hidden={views.length===1} aria-label="Précédent" onClick={()=>move(-1)}><ArrowLeft/></button>
      <span aria-live="polite">{views[current][1]}</span>
      <button hidden={views.length===1} aria-label="Suivant" onClick={()=>move(1)}><ArrowRight/></button></div>
    </dialog>
  </div>
}
