"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/residentiel#services", label: "Services" },
  { href: "/residentiel#apropos", label: "À propos" },
  { href: "/residentiel#projets", label: "Projets" }
];

export default function Header() {
  // Sur l'accueil le header flotte sur le hero sombre ; ailleurs il prend sa place
  // dans le flux avec un fond sombre pour rester lisible et ne pas recouvrir le titre.
  const path = usePathname();
  if (path === "/") return null;
  const isHome = path === "/residentiel";
  const health = path === "/sante";

  return (
    <header
      className={`${health ? "relative bg-[#0c1726]" : isHome ? "absolute left-0 top-0" : "relative bg-darkbase"} z-50 w-full text-white`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex shrink-0 items-center 2xl:-ml-10">
          <Image
            src="/assets/logo/ico_sf.svg"
            alt="Bérengier Architecture — accueil"
            width={128}
            height={128}
            className="h-12 w-auto md:h-24"
            loading="eager"
          />
        </Link>

        <a className="lg:hidden" href={health ? "#contact" : "/residentiel#contact"}>Contact</a>
        <Link className="lg:hidden" href={health ? "/residentiel" : "/sante"}>{health ? "Résidentiel" : "Espaces de santé"}</Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/90 lg:flex lg:text-sm xl:gap-8 xl:text-base">
          {!health && navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition hover:text-white hover:underline"
            >
              {link.label}
            </a>
          ))}
          <Link href={health ? "/residentiel" : "/sante"}>{health ? "Résidentiel" : "Espaces de santé"}</Link>
          <a href={health ? "#contact" : "/residentiel#contact"} className="whitespace-nowrap font-bold text-white transition hover:underline">
            Contactez-moi
          </a>
        </nav>
      </div>
    </header>
  );
}
