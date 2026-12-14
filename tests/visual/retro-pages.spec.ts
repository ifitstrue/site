import axe from "axe-core";
import { expect, test, type Page } from "@playwright/test";

test("migrated sections redirect to the right homepage", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name === "mobile");
  for (const [path, url] of [
    ["/projects", "https://ifitstrue.dev/"],
    ["/tools", "https://ifitstrue.dev/"],
    ["/tools/wordle", "https://ifitstrue.dev/"],
    ["/recipes", "https://edgecase.recipes/"],
    ["/recipes/cookies", "https://edgecase.recipes/"],
    ["/candles", "https://www.sleepingstonecandles.com/"],
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(308);
    expect(response.headers().location, path).toBe(url);
  }
});

async function settlePage(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: `
      *, *::before, *::after { caret-color: transparent !important; }
      nextjs-portal { display: none !important; }
    `,
  });
}

for (const { name, path } of [
  { name: "homepage", path: "/" },
  { name: "about", path: "/about" },
  { name: "resume", path: "/resume" },
]) {
  test(`${name} matches its approved layout`, async ({ page }) => {
    await page.goto(path);
    await settlePage(page);

    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}

test("homepage switches to the desktop grid at 768px", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "One browser project is sufficient for breakpoint coverage.");

  await page.setViewportSize({ width: 767, height: 900 });
  await page.goto("/");
  const grid = page.locator(".retro-destinations-grid");
  await expect(grid).toBeVisible();
  expect(await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ")))
    .toHaveLength(1);

  await page.setViewportSize({ width: 768, height: 900 });
  expect(await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ")))
    .toHaveLength(3);
  await settlePage(page);
  await triggerIdentity(page);
});

test("If It's True wordmark keeps its approved browser typography", async ({ page }, testInfo) => {
  await page.goto("/");
  await settlePage(page);

  const wordmark = page.getByRole("link", { name: "If It's True" });
  await expect(wordmark).toHaveAttribute("href", "https://ifitstrue.dev");
  expect(await wordmark.evaluate((element) => element.innerHTML)).toBe("if<br>it’s<br>true.");

  const styles = await wordmark.evaluate((element) => {
    const computed = getComputedStyle(element);
    return {
      fontFamily: computed.fontFamily,
      fontWeight: computed.fontWeight,
      fontStyle: computed.fontStyle,
      fontSize: computed.fontSize,
      lineHeight: computed.lineHeight,
      letterSpacing: computed.letterSpacing,
      color: computed.color,
      textShadow: computed.textShadow,
      display: computed.display,
      textDecorationLine: computed.textDecorationLine,
    };
  });

  expect(styles.fontFamily).toContain("Lilita One");
  expect(styles.fontWeight).toBe("400");
  expect(styles.fontStyle).toBe("normal");
  expect(styles.fontSize).toBe(testInfo.project.name === "mobile" ? "44px" : "57px");
  expect(Number.parseFloat(styles.lineHeight) / Number.parseFloat(styles.fontSize)).toBeCloseTo(0.83, 2);
  expect(styles.letterSpacing).toBe("-1.4px");
  expect(styles.color).toBe("rgb(165, 37, 53)");
  expect(styles.textShadow).toBe("rgb(233, 186, 60) 2px 2px 0px");
  expect(styles.display).toBe("block");
  expect(styles.textDecorationLine).toBe("none");
});

test("identity Easter Egg dialog matches its approved layout", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "The Easter Egg is desktop-only by design.");

  await page.goto("/");
  await settlePage(page);

  await triggerIdentity(page);
  await expect(page).toHaveScreenshot("identity-dialog.png", { fullPage: true });
});

async function triggerIdentity(page: Page) {
  for (const [word, destination] of [
    ["engineer", "projects"],
    ["baker", "recipes"],
    ["candlemaker", "candles"],
  ] as const) {
    const wordBox = await page.getByTestId(`identity-word-${word}`).boundingBox();
    const targetBox = await page.locator(`[data-destination="${destination}"]`).boundingBox();
    if (!wordBox || !targetBox) throw new Error(`Could not locate ${word} or ${destination}.`);

    await page.mouse.move(wordBox.x + wordBox.width / 2, wordBox.y + wordBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2);
    await page.mouse.up();
  }

  await expect(page.getByRole("alertdialog", { name: "Identity Update" })).toBeVisible({
    timeout: 3_000,
  });
}

test("homepage accessible names match the visible labels", async ({ page }) => {
  await page.goto("/");
  await settlePage(page);
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const { axe: browserAxe } = window as Window & { axe?: typeof axe };
    if (!browserAxe) throw new Error("axe-core failed to load");
    const result = await browserAxe.run(document.querySelector("main")!, {
      runOnly: ["label-content-name-mismatch"],
    });
    return result.violations.flatMap(({ nodes }) => nodes.map(({ target }) => target));
  });
  expect(violations).toEqual([]);
});

test("keyboard selection follows Page Down", async ({ page }) => {
  await page.goto("/");
  await settlePage(page);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const first = page.getByTestId("token-heading-0");
  await expect(first).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("PageDown");
  await expect(first).toHaveCSS("outline-style", "none");
  await expect(page.getByTestId("token-heading-1")).toHaveCSS("outline-style", "solid");
});

test("swiping scrolls and holding first drags a word", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  await settlePage(page);
  const word = page.getByTestId("identity-word-candlemaker");
  const session = await page.context().newCDPSession(page);
  async function swipe(hold: boolean) {
    const box = await word.boundingBox();
    if (!box) throw new Error("Missing word");
    const point = { x: box.x + 10, y: box.y + 10 };
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] });
    if (hold) await expect(word).toHaveAttribute("data-dragging", "true");
    for (const distance of [10, 30, 60, 90]) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [{ ...point, y: point.y - distance }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  await swipe(false);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await expect(word).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
  await page.goto("/?hold");
  await settlePage(page);
  await swipe(true);
  await expect(word).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -90)");
  expect(await page.evaluate(() => scrollY)).toBe(0);
});
