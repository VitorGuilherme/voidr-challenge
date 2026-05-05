import { test, expect } from "@playwright/test";
import { API } from "utils/test-data/fixtures";
import { VALID_ROOM_PAYLOAD } from "utils/test-data/payloads";
import { validators } from "../../utils/schemas/api-schemas";
import { validateSchema, getAuthToken, buildRoomPayload } from "utils/helpers";

test.describe("Room API", () => {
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

  test("GET /room - should be able to retrieve the list of rooms", async ({ request }) => {
    const response = await request.get(API.room);
    const body = await response.json();

    expect(response.status()).toBe(200);
    const errors = validateSchema(validators.roomList, body);
    expect(errors).toHaveLength(0);
    expect(body.rooms.length).toBeGreaterThan(0);
  });

  test("GET /room/:id - should be able to retrieve a single room by id", async ({ request }) => {
    const listResponse = await request.get(API.room);
    const listBody = await listResponse.json();
    const firstRoomId: number = listBody.rooms[0].roomid;
    const response = await request.get(`${API.room}/${firstRoomId}`);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.roomid).toBe(firstRoomId);
    expect(typeof body.roomName).toBe("string");
    expect(typeof body.roomPrice).toBe("number");
    expect(typeof body.accessible).toBe("boolean");
  });

  test("POST /room - should be able to create a room with valid payload", async ({ request }) => {
    const response = await request.post(API.room, {
      data: VALID_ROOM_PAYLOAD,
      headers: { Cookie: `token=${authToken}` },
    });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.success).toBe(true);
  });

});
