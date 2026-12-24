import { expect, test, type Locator, type Page } from "@playwright/test";

const pages = [
  "/",
  "/residentiel",
  "/sante",
  "/architecte-interieur-lyon",
  "/services",
  "/plans-3d-architecture",
  "/permis-de-construire-lyon",
  "/a-propos",
  "/contact"
];

// Relève les erreurs console et les exceptions, dont les erreurs d'hydratation de React.
function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("le sitemap contient exactement les 9 pages attendues", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => new URL(match[1]).pathname);
  expect(paths.sort()).toEqual([...pages].sort());
});

for (const path of pages) {
  test(`${path} répond 200 sans erreur console ni d'hydratation`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    // .reading est ajoutée par motionSite.js : sa présence prouve que React a démarré.
    await expect(page.locator(".reading")).toBeAttached();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

test("une URL inconnue répond 404", async ({ page }) => {
  const response = await page.goto("/page-inexistante");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page introuvable" })).toBeVisible();
});

const entrances = [
  { name: "en accès direct", open: (page: Page) => page.goto("/residentiel") },
  {
    name: "depuis l'accueil",
    open: async (page: Page) => {
      await page.goto("/");
      await page.getByRole("link", { name: /Résidentiel/ }).click();
      await page.waitForURL("**/residentiel");
    }
  }
];

for (const { name, open } of entrances) {
  test.describe(`/residentiel ${name}`, () => {
    let errors: string[];

    test.beforeEach(async ({ page }) => {
      errors = collectErrors(page);
      await open(page);
      await expect(page.locator(".reading")).toBeAttached();
    });

    test.afterEach(() => {
      expect(errors).toEqual([]);
    });

    test("la galerie passe à la vue 2", async ({ page }) => {
      const gallery = page.locator("#projets .views.feature");
      await expect(gallery.locator(".view").nth(0)).toHaveClass(/active/);
      await gallery.getByRole("button", { name: "Vue suivante" }).click();
      await expect(gallery.locator(".view").nth(1)).toHaveClass(/active/);
      await expect(gallery.locator(".view.active")).toHaveCount(1);
    });

    test("le carnet avance et recule", async ({ page }) => {
      const book = page.locator(".views.archive");
      const counter = book.locator("output");
      await expect(counter).toContainText("01 / 12");
      await book.getByRole("button", { name: "Vue suivante" }).click();
      await expect(counter).toContainText("02 / 12");
      await book.getByRole("button", { name: "Vue précédente" }).click();
      await expect(counter).toContainText("01 / 12");
    });

    test("la vidéo démarre, se met en pause et change de vue", async ({ page }) => {
      const film = page.locator(".film");
      const videos = film.locator("video");
      const isPlaying = (index: number) =>
        videos.nth(index).evaluate((video: HTMLVideoElement) => !video.paused && video.currentTime > 0);

      await film.scrollIntoViewIfNeeded();
      await expect.poll(() => isPlaying(0)).toBe(true);
      await film.getByRole("button", { name: "Pause" }).click();
      await expect(film.getByRole("button", { name: "Lecture" })).toBeVisible();
      await film.getByRole("button", { name: /Autre vue/ }).click();
      await expect(videos.nth(0)).toBeHidden();
      await expect(videos.nth(1)).toBeVisible();
      await expect.poll(() => isPlaying(1)).toBe(true);
    });

    test("l'agrandissement s'ouvre, change de photo et se ferme", async ({ page }) => {
      const gallery = page.locator("#projets .views.pair");
      const dialog = gallery.getByRole("dialog", { name: "Vue agrandie" });
      await gallery.getByRole("button", { name: "Agrandir · L’escalier et la verrière" }).click();
      await expect(dialog).toBeVisible();
      await dialog.getByRole("button", { name: "Suivant" }).click();
      await expect(dialog.getByRole("img")).toHaveAttribute("alt", "La baignoire sous la charpente");
      await dialog.getByRole("button", { name: "Fermer" }).click();
      await expect(dialog).toBeHidden();
    });
  });
}

test("/conception-video répond 308 vers /residentiel#projets", async ({ request }) => {
  const response = await request.get("/conception-video", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toMatch(/\/residentiel#projets$/);
});

test("les en-têtes de sécurité sont présents et X-Powered-By absent", async ({ request }) => {
  for (const path of pages) {
    const headers = (await request.get(path)).headers();
    const csp = headers["content-security-policy"].split("; ");
    expect(csp, path).toEqual([
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' blob: data:",
      "font-src 'self'",
      "media-src 'self'",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'"
    ]);
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(headers["x-frame-options"], path).toBe("DENY");
    expect(headers["permissions-policy"], path).toBe("camera=(), microphone=(), geolocation=()");
    expect(headers["x-powered-by"], path).toBeUndefined();
  }
});

// Relève les violations par l'événement du navigateur, plus sûr que le seul texte de la console.
async function collectCspViolations(page: Page) {
  const violations: string[] = [];
  await page.exposeFunction("reportCsp", (text: string) => violations.push(text));
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      (window as unknown as { reportCsp: (text: string) => void }).reportCsp(
        `${event.violatedDirective} ${event.blockedURI}`
      );
    });
  });
  page.on("console", (message) => {
    if (/content security policy/i.test(message.text())) violations.push(message.text());
  });
  return violations;
}

for (const path of pages) {
  test(`${path} ne provoque aucune violation de CSP`, async ({ page }) => {
    const violations = await collectCspViolations(page);
    await page.goto(path);
    await expect(page.locator(".reading")).toBeAttached();
    // Parcourt toute la page pour déclencher les chargements différés.
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    });
    await page.waitForLoadState("networkidle");
    expect(violations).toEqual([]);
  });
}

test("les galeries, l'agrandissement et la vidéo ne provoquent aucune violation de CSP", async ({ page }) => {
  const violations = await collectCspViolations(page);
  await page.goto("/residentiel");
  await expect(page.locator(".reading")).toBeAttached();

  await page.locator("#projets .views.feature").getByRole("button", { name: "Vue suivante" }).click();
  await page.locator(".views.archive").getByRole("button", { name: "Vue suivante" }).click();

  const pair = page.locator("#projets .views.pair");
  await pair.getByRole("button", { name: "Agrandir · L’escalier et la verrière" }).click();
  const enlarged = pair.getByRole("dialog").getByRole("img");
  await expect.poll(() => enlarged.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await pair.getByRole("button", { name: "Fermer" }).click();

  const film = page.locator(".film");
  await film.scrollIntoViewIfNeeded();
  await expect
    .poll(() => film.locator("video").first().evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  expect(violations).toEqual([]);
});

test("/contact est atteignable par un lien interne", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("navigation", { name: "À découvrir aussi" }).getByRole("link", { name: "Contact" }).click();
  await page.waitForURL("**/contact");
  await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
});

test.describe("/residentiel sur téléphone", () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });

  test("aucune image ne dépasse 500 Ko au premier chargement", async ({ page }) => {
    const images: Promise<{ url: string; size: number }>[] = [];
    page.on("response", (response) => {
      if (response.request().resourceType() !== "image") return;
      images.push(response.body().then((body) => ({ url: response.url(), size: body.length })));
    });
    await page.goto("/residentiel");
    await page.waitForLoadState("networkidle");
    const loaded = await Promise.all(images);
    expect(loaded.some((image) => image.url.includes("sejour.jpg"))).toBe(true);
    expect(loaded.filter((image) => image.size > 500 * 1024)).toEqual([]);
  });
});

for (const path of pages) {
  test(`${path} ne charge aucune ressource manquante ni image cassée`, async ({ page }) => {
    test.setTimeout(60_000);
    const problems: string[] = [];
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    page.on("requestfailed", (request) => {
      if (request.resourceType() === "image") problems.push(`échec ${request.url()}`);
    });
    // Attend le décodage de l'image visée ; une image cassée est signalée avec son adresse.
    const checkImage = async (image: Locator) => {
      const broken = await image.evaluate((node: HTMLImageElement) => {
        // Pied de page masqué de l'accueil : une image non affichée n'est jamais chargée.
        if (node.getClientRects().length === 0) return null;
        return node.decode().then(
          () => null,
          () => node.currentSrc || node.src
        );
      });
      if (broken) problems.push(`image cassée ${broken}`);
    };

    await page.goto(path);
    await expect(page.locator(".reading")).toBeAttached();
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
    });
    await page.waitForLoadState("networkidle");

    for (const gallery of await page.locator(".views").all()) {
      const count = await gallery.locator(".view").count();
      const next = gallery.locator(".advance, .forward");
      if (await next.count()) {
        for (let i = 0; i < count; i++) await next.click();
      }
      // Ouvre l'agrandissement depuis une vue cliquable, puis fait le tour de toutes les photos.
      const dialog = gallery.locator("dialog");
      await gallery.locator(".view:not([aria-hidden=true])").first().click();
      for (let i = 0; i < count; i++) {
        await checkImage(dialog.locator("img"));
        if (count > 1) await dialog.getByRole("button", { name: "Suivant" }).click();
      }
      await dialog.getByRole("button", { name: "Fermer" }).click();
    }

    // Toutes les images de la page, agrandissements fermés exclus.
    for (const image of await page.locator("body img:not(dialog img)").all()) await checkImage(image);
    expect(problems).toEqual([]);
  });
}
