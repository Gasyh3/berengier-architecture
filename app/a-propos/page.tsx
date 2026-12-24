import Portrait from "@/components/Portrait";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata({title:"Quentin Bérengier",description:"Architecte d’intérieur diplômé de CREAD, à Aix-en-Provence et à Lyon.",path:"/a-propos"});
export default function About(){return <><h1 className="sr-only">À propos de Quentin Bérengier</h1><Portrait priority/></>}
