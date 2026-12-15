const { test } = require("@playwright/test");

test("page test", async ({ page }) => {
  await page.goto("https://www.google.com/");
});
