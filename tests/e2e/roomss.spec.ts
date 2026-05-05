import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { BookingPage } from "../../pages/BookingPage";

test.describe("Our Rooms", () => {
  let homePage: HomePage;
  let bookingPage: BookingPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    bookingPage = new BookingPage(page);
    await homePage.navigate();
  });

  test("should be able to see the name for each room card", async () => {
    const count = await homePage.roomCards.count();

    for (let i = 0; i < count; i++) {
      await expect(homePage.roomNames.nth(i)).toBeVisible();
    }
  });

  test("should be able to see an image for each room card", async () => {
    const count = await homePage.roomCards.count();

    for (let i = 0; i < count; i++) {
      await expect(homePage.roomImages.nth(i)).toBeVisible();
    }
  });

  test("should be able to see amenities for each room card", async () => {
    const count = await homePage.roomCards.count();

    for (let i = 0; i < count; i++) {
      const amenityCount = await homePage.roomAmenities.count();
      expect(amenityCount).toBeGreaterThan(0);
    }
  });

  test("should be able to see a book button for each room card", async () => {
    const count = await homePage.roomCards.count();

    for (let i = 0; i < count; i++) {
      await expect(homePage.roomBookButtons.nth(i)).toBeVisible();
    }
  });

});
