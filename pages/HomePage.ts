import { Page, Locator } from "@playwright/test";
import { VALID_CONTACT, INVALID_CONTACT } from "../utils/test-data/fixtures";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type InvalidContactScenario = {
  description: string;
  data: ContactFormData;
  expectedErrors: string[];
};

export class HomePage {
  readonly page: Page;

  // Header
  readonly logo: Locator;

  // Room listing
  readonly roomCards: Locator;
  readonly roomHeader: Locator;
  readonly roomNames: Locator;
  readonly roomImages: Locator;
  readonly roomBookButtons: Locator;
  readonly roomAmenities: Locator;

  // Contact form (footer)
  readonly contactNameInput: Locator;
  readonly contactEmailInput: Locator;
  readonly contactPhoneInput: Locator;
  readonly contactSubjectInput: Locator;
  readonly contactMessageInput: Locator;
  readonly contactSubmitBtn: Locator;
  readonly contactSuccessMessage: Locator;
  readonly contactErrorMessages: Locator;
  readonly invalidContactScenarios: InvalidContactScenario[];

  constructor(page: Page) {
    this.page = page;

    this.logo = page.locator(".hotel-logoUrl");
    this.roomCards = page.locator(".room-card").first();
    this.roomHeader = page.getByRole("heading", { name: "Shady Meadows B&B" }).first();
    this.roomNames = page.locator(".hotel-room-info h3");
    this.roomImages = page.locator(".hotel-room-info img");
    this.roomBookButtons = page.locator(".hotel-room-info button");
    this.roomAmenities = page.locator(".hotel-room-info ul li");

    this.contactNameInput = page.locator('[data-testid="ContactName"]');
    this.contactEmailInput = page.locator('[data-testid="ContactEmail"]');
    this.contactPhoneInput = page.locator('[data-testid="ContactPhone"]');
    this.contactSubjectInput = page.locator('[data-testid="ContactSubject"]');
    this.contactMessageInput = page.locator('[data-testid="ContactDescription"]');
    this.contactSubmitBtn = page.getByRole("button", { name: "Submit" });
    this.contactSuccessMessage = page.getByText(/Thanks for getting in touch/);
    this.contactErrorMessages = page.locator(".alert.alert-danger p");

    this.invalidContactScenarios = [
      {
        description: "empty form",
        data: { name: "", email: "", phone: "", subject: "", message: "" },
        expectedErrors: [
          "Name may not be blank",
          "Email may not be blank",
          "Phone may not be blank",
          "Subject may not be blank",
          "Message may not be blank",
        ],
      },
      {
        description: "short phone",
        data: { ...VALID_CONTACT, phone: INVALID_CONTACT.shortPhone },
        expectedErrors: ["Phone must be between 11 and 21 characters"],
      },
      {
        description: "short subject",
        data: { ...VALID_CONTACT, subject: INVALID_CONTACT.shortSubject },
        expectedErrors: ["Subject must be between 5 and 100 characters"],
      },
      {
        description: "short message",
        data: { ...VALID_CONTACT, message: INVALID_CONTACT.shortMessage },
        expectedErrors: ["Message must be between 20 and 2000 characters"],
      },
    ];
  }

  async navigate(): Promise<void> {
    await this.page.goto("/");
  }

  async fillContactForm(data: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<void> {
    if (data.name) await this.contactNameInput.fill(data.name);
    if (data.email) await this.contactEmailInput.fill(data.email);
    if (data.phone) await this.contactPhoneInput.fill(data.phone);
    if (data.subject) await this.contactSubjectInput.fill(data.subject);
    if (data.message) await this.contactMessageInput.fill(data.message);
  }

  async submitContactForm(): Promise<void> {
    await this.contactSubmitBtn.click();
  }

  async getFirstRoomBookButton(): Promise<Locator> {
    return this.page.locator(".hotel-room-info button").first();
  }
}
