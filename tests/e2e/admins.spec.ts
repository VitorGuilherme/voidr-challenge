import { expect, test } from "@playwright/test";
import { AdminPage } from "pages/AdminPage";
import { ADMIN_CREDENTIALS } from "utils/test-data/fixtures";

test.describe("Admin Panel", () => {
  let adminPage: AdminPage;

  test.beforeEach(async ({ page }) => {
    adminPage = new AdminPage(page);
    await adminPage.navigate();
  });

  test("should be able to log in with valid credentials", async ({ page }) => {
    const credentials = ADMIN_CREDENTIALS;
    await adminPage.login(credentials.username, credentials.password);

    await expect(page).toHaveURL(/admin/);
    await expect(page.locator("#createRoom").or(page.locator(".room-listing"))).toBeVisible({
      timeout: 10_000,
    });
  });

  test("should not be able to log in with invalid credentials", async ({ page }) => {
    const invalidCredentials = {
      username: "wronguser",
      password: "wrongpassword",
    };

    await adminPage.login(invalidCredentials.username, invalidCredentials.password);

    await expect(page.locator("#username")).toBeVisible({ timeout: 5_000 });
    await expect(page).toHaveURL(/admin/);
    await expect(page.getByText(/invalid credentials/i)).toBeVisible();
  });
});
