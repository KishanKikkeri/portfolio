import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const PRIMARY_ROUTES = [
  "/",
  "/projects",
  "/projects/vision",
  "/projects/sherlock",
  "/projects/thoughtgraph",
  "/projects/orchestrate",
  "/experience",
  "/achievements",
  "/certifications",
  "/skills",
  "/education",
  "/about",
  "/profile",
  "/resume",
  "/contact",
];

const SCREENSHOT_DIR = path.join(process.cwd(), "test-results", "screenshots");

test.describe("Portfolio E2E, Accessibility & Responsive Verification", () => {
  test("primary routes render cleanly with zero console/hydration errors and no horizontal overflow", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(`PAGEERROR: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        const text = msg.text();
        // Ignore expected WebGL warning/error in headless software environments
        if (!/WebGL|THREE\.WebGLRenderer/i.test(text)) {
          errors.push(`CONSOLE: ${text}`);
        }
      }
    });

    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    for (const route of PRIMARY_ROUTES) {
      const res = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `HTTP status for ${route}`).toBe(200);

      // Dismiss intro overlay via Escape if active
      await page.keyboard.press("Escape");
      await page.waitForTimeout(250);

      const h1 = page.locator("h1").first();
      await expect(h1, `h1 visible on ${route}`).toBeVisible();

      const overflow = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth + 2
        );
      });
      expect(overflow, `No horizontal overflow on ${route}`).toBe(false);

      if (
        [
          "/",
          "/projects",
          "/projects/vision",
          "/skills",
          "/profile",
          "/contact",
        ].includes(route)
      ) {
        const slug =
          route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
        await page.screenshot({
          path: path.join(
            SCREENSHOT_DIR,
            `${testInfo.project.name}-${slug}.png`,
          ),
          fullPage: false,
        });
      }
    }

    expect(errors, `Unexpected runtime errors:\n${errors.join("\n")}`).toEqual(
      [],
    );
  });

  test("project archive filtering and case study links work", async ({
    page,
  }) => {
    await page.goto("/projects");
    await page.keyboard.press("Escape");

    const allCards = page.locator('a[href^="/projects/"]');
    const initialCount = await allCards.count();
    expect(initialCount).toBe(15);

    await page
      .getByRole("button", { name: /AI & Multi-Agent Systems/i })
      .click();
    const filteredCount = await allCards.count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(initialCount);

    await page.getByLabel(/Detailed case studies only/i).check();
    const deepCount = await allCards.count();
    expect(deepCount).toBeGreaterThan(0);
    expect(deepCount).toBeLessThanOrEqual(filteredCount);
  });

  test("architecture diagram layers are interactive and keyboard-accessible", async ({
    page,
  }) => {
    await page.goto("/projects/vision");
    await page.keyboard.press("Escape");

    const firstLayer = page.getByRole("button", { name: /01 · Control/i });
    await expect(firstLayer).toBeVisible();
    await firstLayer.click();
    await expect(firstLayer).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("button", { name: /Show all layers/i }),
    ).toBeVisible();
  });

  test("skills explorer reveals linked portfolio projects", async ({
    page,
  }) => {
    await page.goto("/skills");
    await page.keyboard.press("Escape");

    await page.getByRole("button", { name: /Google ADK/i }).click();
    await expect(
      page.getByRole("link", { name: /NeuroFlow AI/i }),
    ).toBeVisible();
  });

  test("contact API fails honestly (503) when email delivery is unconfigured", async ({
    request,
  }) => {
    const res = await request.post("/api/contact", {
      data: {
        name: "Test Visitor",
        email: "visitor@example.com",
        subject: "General Inquiry",
        message: "Testing that unconfigured delivery returns 503 honestly.",
      },
    });
    expect(res.status()).toBe(503);
  });

  test("unknown project slug and unknown route return 404", async ({
    page,
  }) => {
    const r1 = await page.goto("/projects/definitely-not-a-project");
    expect(r1?.status()).toBe(404);
    const r2 = await page.goto("/definitely-not-a-route");
    expect(r2?.status()).toBe(404);
  });

  test("production security headers are present", async ({ request }) => {
    const res = await request.get("/");
    expect(res.headers()["x-content-type-options"]).toBe("nosniff");
    expect(res.headers()["x-frame-options"]).toBe("DENY");
    expect(res.headers()["referrer-policy"]).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(res.headers()["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
  });

  test("mobile navigation menu opens and closes with Escape", async ({
    page,
  }, testInfo) => {
    test.skip(
      !testInfo.project.name.includes("mobile"),
      "Mobile drawer test runs on mobile viewport",
    );
    await page.goto("/");
    await page.keyboard.press("Escape");
    const menuBtn = page.getByRole("button", { name: /navigation menu/i });
    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menuBtn).toHaveAttribute("aria-expanded", "false");
  });
});

for (const route of [
  "/",
  "/projects",
  "/projects/vision",
  "/skills",
  "/profile",
  "/contact",
  "/resume",
]) {
  test(`axe WCAG 2.2 AA audit: ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route, { waitUntil: "networkidle" });
    await page.keyboard.press("Escape");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const serious = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    );
    expect(
      serious,
      `Critical/serious a11y violations on ${route}:\n${JSON.stringify(
        serious.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.length,
          help: v.help,
        })),
        null,
        2,
      )}`,
    ).toEqual([]);
  });
}

test("résumé keeps the applicant name in print and omits navigation", async ({
  page,
}) => {
  await page.emulateMedia({ media: "print" });
  await page.goto("/resume");
  await expect(page.locator("article h1")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
  await expect(
    page.getByText("public/documents/kishan-resume.pdf"),
  ).toHaveCount(0);
});

test("reduced motion keeps hero artwork separate from the introduction", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const hero = page.locator("main section").first();
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(page.locator("[data-loading-fallback]")).toBeHidden();
  await expect(
    page.locator("main section").last().locator("h2 span").first(),
  ).toHaveCSS("opacity", "1");
  const art = await hero.locator("#orbit").boundingBox();
  const intro = await hero.locator(".identity h1").boundingBox();
  expect(
    art &&
      intro &&
      (art.x + art.width * 0.25 >= intro.x + intro.width - 1 ||
        art.y + art.height * 0.15 >= intro.y + intro.height - 1),
  ).toBeTruthy();
});

test("featured worlds switch with controls and lead to the selected case", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Explore work/ }).click();
  const stage = page.locator("#work");
  await stage.getByRole("button", { name: "Next project" }).click();
  await expect(stage.getByRole("heading", { name: "SHERLOCK" })).toBeVisible();
  await stage.getByRole("button", { name: /ThoughtGraph/ }).click();
  await expect(
    stage.getByRole("link", { name: /View case study/ }),
  ).toHaveAttribute("href", "/projects/thoughtgraph");
  await stage.getByRole("link", { name: /View case study/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "ThoughtGraph",
  );
});
