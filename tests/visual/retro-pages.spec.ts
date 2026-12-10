import { expect, test, type Page } from "@playwright/test";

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
  await expect(page).toHaveScreenshot("identity-dialog.png", { fullPage: true });
});
