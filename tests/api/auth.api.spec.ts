import { test, expect } from "@playwright/test";
import { API, ADMIN_CREDENTIALS } from "utils/test-data/fixtures";
import { validators } from "../../utils/schemas/api-schemas";
import { validateSchema } from "utils/helpers";

test.describe("Auth API", () => {
  test("should be able to authenticate with valid credentials", async ({ request }) => {
    const response = await request.post(API.auth, { data: ADMIN_CREDENTIALS });
    const body = await response.json();

    expect(response.status()).toBe(200);
    const errors = validateSchema(validators.authToken, body);
    expect(errors).toHaveLength(0);
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe("string");
  });

  test("should not be able to authenticate with invalid credentials", async ({ request }) => {
    const payload = {
      username: "wrong_user",
      password: "wrong_password",
    };
    const response = await request.post(API.auth, { data: payload });

    expect(response.status()).toBe(401);
  });

  test("should be able to receive a non-empty token on successful authentication", async ({ request }) => {
    const response = await request.post(API.auth, { data: ADMIN_CREDENTIALS });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.token.length).toBeGreaterThan(10);
  });
});
