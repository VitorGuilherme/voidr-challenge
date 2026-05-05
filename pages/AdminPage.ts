import { Page, Locator } from "@playwright/test";

export class AdminPage {
  readonly page: Page;

  // Login form
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  // Dashboard
  readonly roomListItems: Locator;
  readonly createRoomButton: Locator;
  readonly logoutButton: Locator;

  // Room form
  readonly roomNameInput: Locator;
  readonly roomTypeSelect: Locator;
  readonly roomAccessibleSelect: Locator;
  readonly roomPriceInput: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator("#doLogin");

    this.roomListItems = page.locator(".room-listing");
    this.createRoomButton = page.locator("#createRoom");
    this.logoutButton = page.locator(".fa-sign-out-alt").or(
      page.getByRole("button", { name: "Logout" })
    );

    this.roomNameInput = page.locator("#roomName");
    this.roomTypeSelect = page.locator("#type");
    this.roomAccessibleSelect = page.locator("#accessible");
    this.roomPriceInput = page.locator("#roomPrice");
  }

  async navigate(): Promise<void> {
    await this.page.goto("/admin");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithDefaults(): Promise<void> {
    await this.login("admin", "password");
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
