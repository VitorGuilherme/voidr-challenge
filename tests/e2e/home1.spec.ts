import { test, expect } from "@playwright/test";
import { HomePage } from "pages/HomePage";

test.describe("Home Page", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test("should be able to see the hotel name in the hero section", async () => {
    await expect(homePage.roomHeader).toBeVisible();
  });

  test("should be able to see the home panel link in the footer", async ({ page }) => {
    const adminLink = page.getByRole("link", { name: /Home/i });
    
    await expect(adminLink).toBeVisible();
  });

  test("should be able to navigate to the admin page", async ({ page }) => {
    const adminLink = page.getByRole("link", { name: /admin/i }).first();
    await adminLink.click();

    await expect(page).toHaveURL(/admin/);
    await expect(page.locator("#username")).toBeVisible();
  });

  test("should be able to see the page title", async ({ page }) => {
    const title = await page.title();

    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });
});
