import localFont from "next/font/local";

// Seules graisses affichées par le site : 400 et 600 (un texte en 500 utilise le fichier 400).
// Les autres fichiers restent dans public/fonts : les déclarer ici avant d'employer une nouvelle graisse.
export const racoleta = localFont({
  src: [
    { path: "../public/fonts/Recoleta Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Recoleta SemiBold.woff2", weight: "600", style: "normal" }
  ],
  variable: "--font-racoleta",
  display: "swap"
});
