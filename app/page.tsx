"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./entree.css";

export default function Entree() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      if (["#services", "#apropos", "#conception-video", "#contact"].includes(location.hash))
        router.replace("/residentiel" + location.search + (location.hash === "#conception-video" ? "#projets" : location.hash));
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);

  return <section className="entree">
    <h1><Image src="/assets/logo/blanc_sf.svg" alt="Bérengier Architecture" width={3240} height={785} loading="eager" /></h1>
    <Link href="/residentiel" prefetch={false}>
      <Image src="/assets/accueil-residentiel.png" fill preload fetchPriority="high" sizes="(max-width: 760px) 100vw, 65vw" alt="" />
      <div><small>Maisons & appartements</small><h2>Résidentiel</h2>
      <span><ArrowLeft /> Découvrir</span></div>
    </Link>
    <Link href="/sante" prefetch={false}>
      <Image src="/assets/cabinet.webp" fill loading="eager" sizes="(max-width: 760px) 100vw, 65vw" alt="" />
      <div><small>Cabinets & centres médicaux</small><h2>Espaces de santé</h2>
      <span>Découvrir <ArrowRight /></span></div>
    </Link>
  </section>;
}
