import { Page, Locator } from "@playwright/test";

export class BookingPage {
  readonly page: Page;

  // Availability check
  readonly checkInInput: Locator;
  readonly checkOutInput: Locator;
  readonly checkAvailabilityBtn: Locator;

  // Booking form
  readonly bookButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly bookConfirmButton: Locator;
  readonly bookingSuccessMessage: Locator;
  readonly bookingConfirmationText: Locator;
  readonly bookingConfirmationDates: Locator;
  readonly returnHomeButton: Locator;
  readonly bookingErrorMessages: Locator;
  readonly closeModalButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.checkInInput = page.getByLabel("Check In");
    this.checkOutInput = page.getByLabel("Check Out");
    this.checkAvailabilityBtn = page.getByRole("button", { name: "Check Availability" });

    this.bookButton = page.getByRole("link", { name: "Contact" }).first();
    this.firstNameInput = page.locator(".hotel-room-booking input").nth(0);
    this.lastNameInput = page.locator(".hotel-room-booking input").nth(1);
    this.emailInput = page.locator(".hotel-room-booking input").nth(2);
    this.phoneInput = page.locator(".hotel-room-booking input").nth(3);
    this.bookConfirmButton = page.getByRole("button", { name: "Book" });
    this.bookingSuccessMessage = page.locator(".booking-confirmation h3");
    this.bookingConfirmationText = page.locator(".booking-confirmation p").first();
    this.bookingConfirmationDates = page.locator(".booking-confirmation p strong");
    this.returnHomeButton = page.getByRole("button", { name: "Return home" });
    this.bookingErrorMessages = page.locator(".alert.alert-danger p");
    this.closeModalButton = page.locator(".hotel-room-booking .btn-outline-danger");
  }

  async openBookingPanel(): Promise<void> {
    await this.bookButton.click();
  }

  async checkAvailability(checkIn: string, checkOut: string): Promise<void> {
    await this.checkInInput.fill(checkIn);
    await this.checkOutInput.fill(checkOut);
    await this.checkAvailabilityBtn.click();
  }

  async fillBookingDetails(data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
  }

  async confirmBooking(): Promise<void> {
    await this.bookConfirmButton.click();
  }

  async closeBookingPanel(): Promise<void> {
    await this.closeModalButton.click();
  }
}
