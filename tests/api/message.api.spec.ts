import { test, expect } from "@playwright/test";
import { API } from "utils/test-data/fixtures";
import { VALID_MESSAGE_PAYLOAD } from "utils/test-data/payloads";
import { validators } from "utils/schemas/api-schemas";
import { validateSchema, getAuthToken } from "utils/helpers";

test.describe("Message API", () => {
  let authToken: string;

  test.beforeAll(async ({ request }) => {
    authToken = await getAuthToken(request);
  });

  test("POST /message - should be able to create a message with valid payload", async ({
    request,
  }) => {
    const response = await request.post(API.message, { data: VALID_MESSAGE_PAYLOAD });
    const body = await response.json();

    expect(response.status()).toBe(200);

    const errors = validateSchema(validators.messageCreated, body);

    expect(errors).toHaveLength(0);
    expect(body.success).toBe(true);
  });

  test("GET /message - should be able to retrieve all messages when authenticated", async ({ request }) => {
    const headers = { Cookie: `token=${authToken}` };
    const response = await request.get(API.message, { headers });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.messages).toBeDefined();
    expect(Array.isArray(body.messages)).toBe(true);
  });
});
