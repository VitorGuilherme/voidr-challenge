import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { VALID_CONTACT, INVALID_CONTACT } from "../../utils/test-data/fixtures";

test.describe("Contact Form", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.contactNameInput.scrollIntoViewIfNeeded();
  });

  test("should be able to submit the contact form with valid data", async () => {
    await homePage.fillContactForm(VALID_CONTACT);
    await homePage.submitContactForm();

    await expect(homePage.contactSuccessMessage).toBeVisible({ timeout: 10_000 });
    await expect(homePage.contactSuccessMessage).toContainText(VALID_CONTACT.name);
  });

  test("should be able to retain input values in form fields after failed submission", async () => {
    await homePage.fillContactForm({
      name: VALID_CONTACT.name,
      email: VALID_CONTACT.email,
      phone: INVALID_CONTACT.shortPhone,
      subject: VALID_CONTACT.subject,
      message: VALID_CONTACT.message,
    });
    
    await homePage.submitContactForm();

    await expect(homePage.contactNameInput).toHaveValue(VALID_CONTACT.name);
  });

  test("should be able to see validation errors when submitting invalid data", async ({ page }) => {
    for (const scenario of homePage.invalidContactScenarios) {
      await test.step(scenario.description, async () => {
        await homePage.navigate();
        await homePage.contactNameInput.scrollIntoViewIfNeeded();
        await homePage.fillContactForm(scenario.data);
        await homePage.submitContactForm();

        const errorBlock = page.locator(".alert.alert-danger");
        await expect(errorBlock).toBeVisible({ timeout: 5_000 });

        for (const expectedError of scenario.expectedErrors) {
          await expect(errorBlock).toContainText(expectedError);
        }
      });
    }
  });
});
