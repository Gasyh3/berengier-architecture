import Image from "next/image";
import {pageMetadata,contact} from "@/lib/site";
import {Gallery} from "@/components/Portfolio";

export const metadata = pageMetadata({
  title:"Aménagement de cabinets médicaux et centres de santé",
  description:"De la conception au suivi des travaux pour les cabinets médicaux, dentaires et les laboratoires. Aix-en-Provence et Lyon.",
  path:"/sante"
});

export default function Sante(){
  return <article className="book care">
    <section className="navy">
      <div className="folio">Aix-en-Provence / Lyon <span>Architecture intérieure</span></div>
      <div className="duo">
        <div className="blueprint" aria-hidden="true"><Image src="/assets/portfolio/sante0.webp" alt="" fill quality={85} preload fetchPriority="high" sizes="(max-width:760px) 92vw, 44vw"/></div>
        <div><h1>Espaces<br/>de santé.</h1>
        <p>Aménagement de cabinets médicaux, de centres de soins et de laboratoires de biologie médicale.</p>
        <a href="#faisabilite">Découvrir mon approche ↓</a></div>
      </div>
    </section>
    <section id="faisabilite" className="feasibility">
      <h2>Votre projet tient‑il dans ce local ?</h2>
      <p>Un plan de faisabilité peut suffire pour vous décider. J’y vérifie combien de salles de soins peuvent prendre place dans le local, en prévoyant l’accueil, les espaces d’attente et les circulations.</p>
      <p>Vous pouvez ainsi évaluer la rentabilité du projet avant de vous engager. Selon vos besoins, ma mission peut s’arrêter à cette étude ou se poursuivre jusqu’à la fin des travaux.</p>
    </section>
    <section id="etudes">
      <div className="folio">01 / Conception <span>Plan d’aménagement</span></div>
      <div className="duo">
        <div><h2>Organiser les espaces de soins</h2>
        <p>Avant de fixer les cloisons, je reconstitue avec vous une journée type au cabinet.</p>
        <h3>La demande</h3>
        <p>Il fallait diviser un plateau de bureaux entre des psychologues et d’autres professionnels de santé, dont des kinésithérapeutes et des ostéopathes.</p>
        <p>En bas à droite du plan, la petite salle d’attente dessert les bureaux des psychologues, le long de la façade droite. À mi-hauteur, sur la gauche, la plus grande accueille les patients des autres praticiens.</p>
        <p>Pour fluidifier les déplacements, j’ai prévu, chaque fois que possible, une entrée et une sortie distinctes dans chaque espace d’attente. Les patients qui rejoignent leur praticien croisent ainsi moins souvent ceux qui arrivent.</p></div>
        <Gallery health layout="plan" views={[[1,"Implantation des salles autour de l’accueil"]]}/>
      </div>
    </section>
    <section className="navy">
      <div className="folio">02 / Ophtalmologie <span>Berre-l’Étang</span></div>
      <div className="duo"><Gallery health layout="plan" views={[[2,"Cabinet d’ophtalmologie à Berre-l’Étang"]]}/>
        <div><h2>Cabinet d’ophtalmologie</h2><p>La priorité était de remettre en état les sols, les murs et les plafonds en conservant l’essentiel des aménagements existants. Il fallait aussi créer des toilettes accessibles aux personnes à mobilité réduite (PMR), dont le local était dépourvu.</p>
        <p>J’ai pris en charge les démarches administratives liées au changement d’usage du local pour y installer le cabinet d’ophtalmologie.</p></div>
      </div>
    </section>
    <section>
      <div className="folio">03 / Biologie médicale <span>Lons-le-Saunier</span></div>
      <div className="duo"><div><h2>Site de prélèvement</h2><p>De l’ancienne boutique de vêtements, il ne restait qu’un plateau nu. Sa transformation en site de prélèvement nécessitait un changement d’usage et la création de toutes les cloisons.</p>
        <p>J’ai conçu le cloisonnement pour répondre aux exigences de sécurité incendie et d’accessibilité PMR. Le tracé des circulations devait permettre aux patients de rejoindre facilement les salles de prélèvement et aux praticiens de se déplacer librement autour des fauteuils.</p>
        <p>J’ai conçu l’aménagement de plusieurs sites de prélèvement pour ce même client. Pour la plupart de ces projets, j’ai également constitué le dossier d’autorisation de travaux pour les établissements recevant du public (ERP).</p></div>
        <Gallery health layout="plan" views={[[3,"Implantation du laboratoire"]]}/></div>
      <h3>Autorisation de travaux pour les ERP</h3>
      <p>Quatre plans du dossier permettent de comparer l’existant, le projet, les chemins d’évacuation et les conditions d’accès.</p>
      <Gallery health layout="plans" views={[[6,"01 · État des lieux"],[5,"02 · Aménagement"],[4,"03 · Sécurité incendie"],[7,"04 · Accessibilité"]]}/>
    </section>
    <section>
      <div className="folio">04 / Chirurgie dentaire <span>Saint-Georges-de-Reneins</span></div>
      <h2>Un cabinet sur deux niveaux</h2>
      <Gallery health layout="plans" views={[[8,"Rez-de-chaussée · Soins et radiologie"],[9,"Étage · Blocs opératoires et laboratoire"]]}/>
      <div className="duo"><p>Au rez-de-chaussée, quatre cabinets de soins, une salle de radiologie et un espace de stérilisation entourent l’accueil.</p><p>À l’étage, deux blocs opératoires et leur sas côtoient une salle de repos et un laboratoire de prothèses.</p></div>
    </section>
    <section>
      <div className="folio">05 / Perspectives 3D <span>Mobilier et finitions</span></div>
      <h2>Avant les travaux</h2>
      <Gallery health views={[[10,"Le cabinet de consultation"],[11,"La salle de repos"]]}/>
      <div className="duo"><p>Dans le cabinet, la perspective permet de vérifier l’espace disponible entre le bureau et le fauteuil d’examen.</p><p>Dans la salle de repos, l’équipe peut comparer les finitions et juger de la place autour de la table.</p></div>
    </section>
    <section id="contact" className="navy">
      <div className="folio">06 / Contact <span>Quentin Bérengier</span></div>
      <p>Aix-en-Provence / Lyon</p><div className="duo"><h2>Du premier relevé à la fin des travaux</h2>
      <div><p>Je réalise les relevés, les plans techniques, les perspectives 3D et les dossiers administratifs.</p>
      <p>À Lyon, je travaille régulièrement avec 2B Aménagement pour les travaux. À Lyon comme à Aix-en-Provence, vous êtes libre de choisir vos entreprises. Je peux coordonner leurs interventions tout au long du chantier.</p>
      <a href={"mailto:"+contact.email}>{contact.email}</a><br/><a href={"tel:"+contact.phone}>{contact.phoneDisplay}</a></div></div>
    </section>
  </article>
}
