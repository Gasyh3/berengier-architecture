import Image from "next/image";
import {pageMetadata} from "@/lib/site";
import {Gallery} from "@/components/Portfolio";
import Portrait from "@/components/Portrait";
import ContactSection from "@/components/ContactSection";

export const metadata = pageMetadata({
  title: "Architecture d’intérieur résidentielle à Aix-en-Provence et Lyon",
  description: "Maisons et appartements à Lyon et à Ajaccio. Mes quatre projets de rénovation les plus récents, des plans aux perspectives 3D.",
  path: "/residentiel"
});

export default function Residence(){
  return <div className="overflow-x-hidden">
    <article className="book homes">
      <section className="cover">
        {/* La photo (2720 × 1568) couvre la hauteur de l'écran : sa largeur affichée vaut 1,74 fois cette hauteur. */}
        <Image src="/assets/portfolio/sejour.jpg" alt="" fill quality={85} preload fetchPriority="high" sizes="max(100vw, 174svh, 1024px)"/>
        <p>Architecture intérieure<br/>Maisons &amp; appartements</p>
        <h1>Intérieurs.</h1>
        <a href="#debut">Découvrir mon approche ↓</a>
      </section>
      <section id="debut" className="pause">
        <small>Votre maison　 /　 Votre appartement</small>
        <h2>Vous avez un projet d’aménagement ?</h2>
        <p>Je transforme vos idées en réalité concrète.</p>
        <h3 className="recent">Mes quatre derniers projets</h3>
        <nav aria-label="Mes quatre derniers projets">{["Le Pigeonnier","Maison bourgeoise","Les Brotteaux","Ajaccio"].map((title,i)=><a key={title} href={"#"+["projets","maison","brotteaux","ajaccio"][i]}>0{i+1}　{title}</a>)}</nav>
      </section>
      <section id="projets" className="cocoa">
        <div className="folio">01 / 04 <span>Réhabilitation</span></div>
        <div className="heading"><h2>Le Pigeonnier</h2><p>Au-dessus de l’îlot, une verrière laisse passer la lumière entre les marches. Le bois de la charpente se retrouve dans les façades de la cuisine.</p></div>
        <Gallery layout="feature" views={[[0,"La cuisine sous la charpente"],[20,"L’îlot côté fenêtres"],[21,"L’escalier depuis la cuisine"],[24,"Le plancher vitré à l’étage"],[25,"Les rangements de la chambre"]]}/>
        <Gallery layout="pair" views={[[2,"L’escalier et la verrière"],[1,"La baignoire sous la charpente"]]}/>
      </section>
      <section className="pause linen">
        <small>Mon accompagnement</small>
        <h2>De l’audit de vos espaces à la livraison du chantier, je vous guide pas à pas.</h2>
        <p>Finis les doutes techniques, les erreurs coûteuses et les compromis esthétiques.</p>
        <a href="#services">Explorer les prestations ↓</a>
      </section>
      <section id="maison">
        <div className="folio">02 / 04 <span>Rénovation résidentielle</span></div>
        <div className="heading"><h2>Maison bourgeoise</h2><p>Quatre pièces fermées occupaient le rez-de-chaussée. Le nouveau plan réunit le salon, la salle à manger et la cuisine autour de l’entrée vitrée.</p></div>
        <Gallery layout="feature" views={[[3,"Le salon et le vitrail"],[26,"La verrière entre salon et salle à manger"],[27,"La table côté jardin"],[28,"L’entrée depuis le salon"],[29,"Variante du séjour ouvert sur la cuisine"]]}/>
        <Gallery layout="trio" views={[[4,"Plan du rez-de-chaussée"],[6,"Le vitrail depuis le salon"],[5,"L’entrée vers la salle à manger"]]}/>
      </section>
      <section className="principles">
        <small>Trois engagements</small>
        {[
          ["Vos envies, nos idées","Une grande table pour recevoir, un bureau à cacher le soir, une cuisine ouverte sur le jardin… Je pars de vos habitudes pour dessiner les premières variantes."],
          ["Fonctionnel et durable","Nous choisissons les matières selon ce qu’elles vont vivre. Pour un sol d’entrée, son entretien compte autant que sa teinte dans la lumière du matin."],
          ["Un service abouti","Je reste votre interlocuteur du premier croquis à la réception du chantier. Nous validons ensemble les choix qui engagent votre budget."]
        ].map(([title,copy],i)=><details key={title} open={i===0}><summary><small>0{i+1}</small>{title}</summary><p>{copy}</p></details>)}
      </section>
      <section id="brotteaux" className="olive">
        <div className="folio">03 / 04 <span>Lyon · Place des Brotteaux</span></div>
        <div className="heading"><h2>Les Brotteaux</h2><p>Dans ces anciens bureaux, la cuisine s’ouvre sur le séjour. Les lignes des moulures se prolongent jusque dans la chambre, derrière la tête de lit.</p></div>
        <Gallery layout="feature" views={[
          [7,"La cuisine ouverte"],[38,"Le séjour depuis le canapé"],[32,"L’îlot et la crédence"],[33,"La cuisine côté fenêtre"],
          [37,"Le salon depuis l’îlot"],[40,"Les niches et la verrière"],[41,"Le bureau depuis l’entrée"],[30,"Le bureau sur mesure"],
          [31,"La chambre côté fenêtre"],[39,"Les rangements de la chambre"],[34,"La double vasque"],[35,"La douche et le miroir rétroéclairé"]
        ]}/>
        <Gallery layout="pair" views={[[8,"Le séjour côté fenêtres"],[9,"La chambre et ses moulures"]]}/>
      </section>
      <section id="services" className="studio">
        <div><small>Prestations pour les particuliers</small>
        <h2>Votre intérieur, à votre rythme.</h2>
        <p>Un plan pour ouvrir la cuisine ou une maison entière à rénover ? Choisissez les étapes dont vous avez besoin.</p>
        {[
          ["Relevé et état des lieux","Je mesure les pièces, les ouvertures et les hauteurs pour établir un plan précis de votre logement."],
          ["Plan d’aménagement","Je dessine plusieurs implantations pour comparer la circulation, la lumière et la place du mobilier."],
          ["Perspectives 3D","Vous pouvez comparer les matières, les teintes et les volumes avant de commander le mobilier."],
          ["Plans techniques et démarches","Je prépare les plans d’exécution pour les artisans et, selon le projet, les pièces du dossier de déclaration préalable ou de permis de construire."],
          ["Accompagnement pour le choix des matériaux et du mobilier","Je vous aide à comparer les échantillons chez vous, à la lumière du jour. Ensemble, nous choisissons les sols, les revêtements et le mobilier en tenant compte des dimensions, de vos habitudes et de votre budget."],
          ["Suivi des travaux","Je coordonne les interventions et vérifie avec vous les finitions jusqu’à la réception."]
        ].map(([title,copy])=><details key={title}><summary>{title}</summary><p>{copy}</p></details>)}
        </div>
        <figure className="film">
          <video muted playsInline preload="none" poster="/assets/videos/vd222-poster.jpg" src="/assets/videos/vd222.mp4" aria-label="Ambiance intérieure"/>
          <video muted playsInline preload="none" poster="/assets/videos/vd11-poster.jpg" src="/assets/videos/vd11.mp4" aria-label="Détail du mobilier" hidden/>
          <button type="button" className="pauseFilm">Lecture</button>
          <button type="button" className="nextFilm">Autre vue →</button>
        </figure>
      </section>
      <section id="ajaccio">
        <div className="folio">04 / 04 <span>Ajaccio · Habitat contemporain</span></div>
        <div className="heading"><h2>À hauteur de paysage</h2><p>Une fenêtre en bandeau cadre les collines au-dessus de l’îlot. Le soir, la lumière traverse la maison depuis la baie ouverte sur la mer.</p></div>
        <Gallery views={[[11,"La fenêtre en bandeau"],[10,"La cuisine depuis la salle à manger"],[13,"La banquette de l’entrée"],[14,"Le rangement intégré"],[16,"Le miroir et la vasque"],[12,"Le soir sur la terrasse"],[15,"La baie ouverte sur la mer"]]} layout="ajaccio"/>
      </section>
    </article>
    <Portrait/>
    <article className="book homes">
      <section className="archives" aria-label="Carnet de projets">
        <div className="folio">Croquis et perspectives <span>Aix-en-Provence / Lyon</span></div>
        <h2>Carnet de projets</h2>
        <Gallery layout="archive" views={[[3, "Croquis de cuisine"], [1, "La perspective du couloir"], [2, "Le salon sous les poutres"], [27, "L’arche entre cuisine et séjour"], [13, "L’escalier du salon"], [15, "Le salon et sa cheminée"], [7, "La salle à manger"], [9, "Le séjour ouvert"], [4, "Le plan de travail"], [14, "La cuisine en noir et bois"], [12, "Le bureau à la maison"], [11, "La chambre sous les toits"]]}/>
      </section>
    </article>
    <ContactSection/>
  </div>
}
