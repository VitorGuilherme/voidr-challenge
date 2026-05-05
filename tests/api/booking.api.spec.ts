import { expect, test } from "@playwright/test";
import {
  buildBookingPayload,
  buildRoomPayload,
  getAuthToken,
  validateSchema,
} from "utils/helpers";
import { API } from "utils/test-data/fixtures";
import { validators } from "../../utils/schemas/api-schemas";

test.describe("Booking API", () => {
  let authToken: string;
  let roomId: number;

  test.beforeAll(async ({ request }) => {
    authToken = await getAuthToken(request);

    // cria room
    const roomResponse = await request.post(API.room, {
      data: buildRoomPayload(),
      headers: { Cookie: `token=${authToken}` },
    });

    expect([200, 201]).toContain(roomResponse.status());

    const roomsResponse = await request.get(API.room, {
      headers: { Cookie: `token=${authToken}` },
    });

    const roomsBody = await roomsResponse.json();
    const rooms = roomsBody.rooms;

    expect(Array.isArray(rooms)).toBe(true);
    expect(rooms.length).toBeGreaterThan(0);

    roomId = rooms[rooms.length - 1].roomid;

  });

  test("GET /booking - should be able to retrieve the list of bookings", async ({ request }) => {
    const response = await request.get(API.booking, {
      params: { roomid: roomId },
      headers: { Cookie: `token=${authToken}` },
    });

    const body = await response.json();

    expect(response.status()).toBe(200);

    const bookings = body.bookings;
    expect(Array.isArray(bookings)).toBe(true);

    const errors = validateSchema(validators.bookingList, bookings);
    expect(errors).toHaveLength(0);
  });

  test("POST /booking - should be able to create a booking with valid payload", async ({ request }) => {
    const payload = buildBookingPayload({ roomid: roomId });

    const response = await request.post(API.booking, {
      data: payload,
      headers: {
        Cookie: `token=${authToken}`,
        "Content-Type": "application/json",
      },
    });

    const body = await response.json();

    expect(response.status()).toBe(201);

    const errors = validateSchema(validators.booking, body);
    expect(errors).toHaveLength(0);

    expect(body.bookingid).toBeDefined();
  });


  test("GET /booking/:id - should not be able to retrieve a non-existent booking", async ({ request }) => {
    const nonExistentId = 999999;

    const response = await request.get(`${API.booking}/${nonExistentId}`, {
      headers: { Cookie: `token=${authToken}` },
    });

    expect(response.status()).toBe(404);
  });

  test("PUT /booking/:id - should be able to update an existing booking", async ({ request }) => {
    const originalPayload = buildBookingPayload({
      roomid: roomId,
      firstname: "Original",
    });

    const createResponse = await request.post(API.booking, {
      data: originalPayload,
      headers: { Cookie: `token=${authToken}` },
    });

    const created = await createResponse.json();

    expect(createResponse.status()).toBe(201);
    expect(created.bookingid).toBeDefined();

    const getResponse = await request.get(
      `${API.booking}/${created.bookingid}`,
      { headers: { Cookie: `token=${authToken}` } }
    );

    expect(getResponse.status()).toBe(200);
    const body = await getResponse.json();
    expect(body.firstname).toBe("Original");
    expect(body.lastname).toBe("User");
  });

  test("DELETE /booking/:id - should be able to delete a booking with valid token", async ({ request }) => {
    const payload = buildBookingPayload({ roomid: roomId });

    const createResponse = await request.post(API.booking, {
      data: payload,
      headers: { Cookie: `token=${authToken}` },
    });

    const created = await createResponse.json();

    expect(createResponse.status()).toBe(201);
    expect(created.bookingid).toBeDefined();

    const deleteResponse = await request.delete(
      `${API.booking}/${created.bookingid}`,
      {
        headers: { Cookie: `token=${authToken}` },
      }
    );

    expect(deleteResponse.status()).toBe(202);

    const getResponse = await request.get(
      `${API.booking}/${created.bookingid}`,
      {
        headers: { Cookie: `token=${authToken}` },
      }
    );

    expect(getResponse.status()).toBe(404);
  });
});