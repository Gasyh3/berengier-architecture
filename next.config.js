const isDev = process.env.NODE_ENV === "development";

// Sans nonce : les nonces rendraient les pages dynamiques. Next.js insère des scripts en ligne, d'où 'unsafe-inline'.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // Seuls dossiers de photos acceptés par l'optimiseur, sans paramètre d'adresse : protège le quota de Vercel.
    localPatterns: [
      { pathname: "/assets/*", search: "" },
      { pathname: "/assets/portfolio/*", search: "" }
    ],
    // 75 : accueil (valeur par défaut). 85 : photos et plans dans la page. 90 : photo agrandie.
    qualities: [75, 85, 90],
    // 31 jours : chaque image expirée est refaite et compte dans le quota de Vercel.
    // Pour remplacer une photo, changer aussi son nom de fichier, sinon l'ancienne peut rester affichée chez les visiteurs déjà venus.
    minimumCacheTTL: 2678400
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ];
  }
};

module.exports = nextConfig;
