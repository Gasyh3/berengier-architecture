import { expect, test, type Page } from "@playwright/test";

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
