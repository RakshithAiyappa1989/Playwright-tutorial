const { test, expect } = require("@playwright/test");
const { log } = require("node:console");

test("browser test", async ({ browser }) => {
  //chrome - plugin, cookies
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://www.google.com");
});

test.only("page test", async ({ page }) => {
  // navigate to webpage
  await page.goto("https://www.google.com/");

  // fetch the title
  const title = await page.title();

  // print the title
  console.log(title);

  // assert the title
  await expect(page).toHaveTitle("Google");
});
