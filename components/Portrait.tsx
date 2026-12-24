import Image from "next/image";

// priority : seulement là où le portrait est la première image visible (/a-propos).
export default function Portrait({priority=false}: {priority?: boolean}){
  return <section id="apropos" className="portrait">
    <div><small>À propos　 /　 Architecte d’intérieur</small>
      <h2>Quentin<br/>Bérengier</h2>
      <p>Depuis cinq ans, j’exerce à mon compte comme architecte d’intérieur. À Lyon, j’ai accompagné de nombreux particuliers, de la conception d’un agencement sur mesure à la rénovation complète de leur logement.</p>
      <p>Diplômé de l’Institut CREAD de Lyon, j’ai grandi dans une famille d’entrepreneurs du bâtiment. J’en ai gardé le goût du chantier.</p>
      <p>Quand je dessine un meuble sur mesure, je vérifie que chaque élément passera dans la cage d’escalier. Avec le menuisier, je prévois l’ordre de montage. Avec l’électricien, je repère les arrivées de courant pour que les éclairages s’intègrent au meuble dès la pose.</p>
      <p>À Aix-en-Provence et à Lyon, je vous accompagne dans la rénovation de votre maison ou de votre appartement, des premiers croquis aux dernières finitions.</p>
      <a href="/residentiel#contact">Parlons de votre projet ↗</a>
    </div>
    <Image src="/assets/quentin.webp" alt="Quentin Bérengier, architecte d’intérieur" width={1200} height={1798} sizes="(max-width:760px) 88vw, 37vw" quality={85} preload={priority} fetchPriority={priority ? "high" : undefined}/>
  </section>
}
