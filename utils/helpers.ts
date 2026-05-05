import { APIRequestContext } from "@playwright/test";
import { ADMIN_CREDENTIALS, API } from "./test-data/fixtures";

/**
 * Retrieves an auth token from the API.
 * Use this to authenticate requests that require a valid session.
 */
export async function getAuthToken(request: APIRequestContext): Promise<string> {
  const response = await request.post(API.auth, {
    data: {
      username: ADMIN_CREDENTIALS.username,
      password: ADMIN_CREDENTIALS.password,
    },
  });

  if (!response.ok()) {
    throw new Error(`Auth failed: ${response.status()} ${await response.text()}`);
  }

  const body = await response.json();
  return body.token as string;
}

/**
 * Validates a response body against an AJV compiled validator.
 * Returns the validation errors array (empty if valid).
 */
export function validateSchema<T>(
  validator: (data: unknown) => boolean,
  data: unknown
): string[] {
  const valid = validator(data);
  if (!valid) {
    const v = validator as unknown as { errors: Array<{ message: string }> | null };
    return (v.errors ?? []).map((e) => e.message);
  }
  return [];
}

/**
 * Builds a minimal valid booking payload for POST /api/booking.
 */
export function buildBookingPayload(overrides: Partial<Record<string, unknown>> = {}) {
  const randomOffset = Math.floor(Math.random() * 30) + 365;
  const checkinDate = new Date(Date.now() + randomOffset * 86_400_000);
  const checkin = formatDate(checkinDate);
  const checkout = formatDate(new Date(checkinDate.getTime() + 2 * 86_400_000));

  return {
    roomid: 1,
    firstname: "Test",
    lastname: "User",
    totalprice: "150",
    depositpaid: true,
    bookingdates: {
      checkin,
      checkout,
    },
    additionalneeds: "Breakfast",
    ...overrides,
  };
}

export function buildRoomPayload(overrides: Partial<Record<string, unknown>> = {}) {
  return {
    roomName: `Test-${Date.now()}`,
    type: "Double",
    accessible: true,
    image: "https://www.mwtestconsultancy.co.uk/img/testroom.jpg",
    description: "Room to be deleted",
    features: [] as string[],
    roomPrice: 120,
    ...overrides,
  };
}

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}
