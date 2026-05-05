# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\booking.api.spec.ts >> Booking API >> GET /booking/:id - should be able to retrieve booking details by id
- Location: tests\api\booking.api.spec.ts:78:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 409
```

# Test source

```ts
  1   | import { expect, test } from "@playwright/test";
  2   | import {
  3   |   buildBookingPayload,
  4   |   buildRoomPayload,
  5   |   getAuthToken,
  6   |   validateSchema,
  7   | } from "utils/helpers";
  8   | import { API } from "utils/test-data/fixtures";
  9   | import { validators } from "../../utils/schemas/api-schemas";
  10  | 
  11  | test.describe("Booking API", () => {
  12  |   let authToken: string;
  13  |   let roomId: number;
  14  | 
  15  |   test.beforeAll(async ({ request }) => {
  16  |     authToken = await getAuthToken(request);
  17  | 
  18  |     // cria room
  19  |     const roomResponse = await request.post(API.room, {
  20  |       data: buildRoomPayload(),
  21  |       headers: { Cookie: `token=${authToken}` },
  22  |     });
  23  | 
  24  |     expect([200, 201]).toContain(roomResponse.status());
  25  | 
  26  |     const roomsResponse = await request.get(API.room, {
  27  |       headers: { Cookie: `token=${authToken}` },
  28  |     });
  29  | 
  30  |     const roomsBody = await roomsResponse.json();
  31  |     const rooms = roomsBody.rooms;
  32  | 
  33  |     expect(Array.isArray(rooms)).toBe(true);
  34  |     expect(rooms.length).toBeGreaterThan(0);
  35  | 
  36  |     roomId = rooms[rooms.length - 1].roomid;
  37  | 
  38  |   });
  39  | 
  40  |   test("GET /booking - should be able to retrieve the list of bookings", async ({ request }) => {
  41  |     const response = await request.get(API.booking, {
  42  |       params: { roomid: roomId },
  43  |       headers: { Cookie: `token=${authToken}` },
  44  |     });
  45  | 
  46  |     const body = await response.json();
  47  | 
  48  |     expect(response.status()).toBe(200);
  49  | 
  50  |     const bookings = body.bookings;
  51  |     expect(Array.isArray(bookings)).toBe(true);
  52  | 
  53  |     const errors = validateSchema(validators.bookingList, bookings);
  54  |     expect(errors).toHaveLength(0);
  55  |   });
  56  | 
  57  |   test("POST /booking - should be able to create a booking with valid payload", async ({ request }) => {
  58  |     const payload = buildBookingPayload({ roomid: roomId });
  59  | 
  60  |     const response = await request.post(API.booking, {
  61  |       data: payload,
  62  |       headers: {
  63  |         Cookie: `token=${authToken}`,
  64  |         "Content-Type": "application/json",
  65  |       },
  66  |     });
  67  | 
  68  |     const body = await response.json();
  69  | 
  70  |     expect(response.status()).toBe(201);
  71  | 
  72  |     const errors = validateSchema(validators.booking, body);
  73  |     expect(errors).toHaveLength(0);
  74  | 
  75  |     expect(body.bookingid).toBeDefined();
  76  |   });
  77  | 
  78  |   test("GET /booking/:id - should be able to retrieve booking details by id", async ({ request }) => {
  79  |     
  80  |     const payload = buildBookingPayload({ roomid: roomId });
  81  | 
  82  |     const createResponse = await request.post(API.booking, {
  83  |       data: payload,
  84  |       headers: { Cookie: `token=${authToken}` },
  85  |     });
  86  | 
  87  |     const created = await createResponse.json();
  88  | 
> 89  |     expect(createResponse.status()).toBe(201);
      |                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  90  |     expect(created.bookingid).toBeDefined();
  91  | 
  92  |     const response = await request.get(`${API.booking}/${created.bookingid}`, {
  93  |       headers: { Cookie: `token=${authToken}` },
  94  |     });
  95  | 
  96  |     const body = await response.json();
  97  | 
  98  |     expect(response.status()).toBe(200);
  99  |     expect(body.firstname).toBe(payload.firstname);
  100 |     expect(body.lastname).toBe(payload.lastname);
  101 |   });
  102 | 
  103 |   test("GET /booking/:id - should not be able to retrieve a non-existent booking", async ({ request }) => {
  104 |     const nonExistentId = 999999;
  105 | 
  106 |     const response = await request.get(`${API.booking}/${nonExistentId}`, {
  107 |       headers: { Cookie: `token=${authToken}` },
  108 |     });
  109 | 
  110 |     expect(response.status()).toBe(404);
  111 |   });
  112 | 
  113 |   test("PUT /booking/:id - should be able to update an existing booking", async ({ request }) => {
  114 |     const originalPayload = buildBookingPayload({
  115 |       roomid: roomId,
  116 |       firstname: "Original",
  117 |     });
  118 | 
  119 |     const createResponse = await request.post(API.booking, {
  120 |       data: originalPayload,
  121 |       headers: { Cookie: `token=${authToken}` },
  122 |     });
  123 | 
  124 |     const created = await createResponse.json();
  125 | 
  126 |     expect(createResponse.status()).toBe(201);
  127 |     expect(created.bookingid).toBeDefined();
  128 | 
  129 |     const getResponse = await request.get(
  130 |       `${API.booking}/${created.bookingid}`,
  131 |       { headers: { Cookie: `token=${authToken}` } }
  132 |     );
  133 | 
  134 |     expect(getResponse.status()).toBe(200);
  135 |     const body = await getResponse.json();
  136 |     expect(body.firstname).toBe("Original");
  137 |     expect(body.lastname).toBe("User");
  138 |   });
  139 | 
  140 |   test("DELETE /booking/:id - should be able to delete a booking with valid token", async ({ request }) => {
  141 |     const payload = buildBookingPayload({ roomid: roomId });
  142 | 
  143 |     const createResponse = await request.post(API.booking, {
  144 |       data: payload,
  145 |       headers: { Cookie: `token=${authToken}` },
  146 |     });
  147 | 
  148 |     const created = await createResponse.json();
  149 | 
  150 |     expect(createResponse.status()).toBe(201);
  151 |     expect(created.bookingid).toBeDefined();
  152 | 
  153 |     const deleteResponse = await request.delete(
  154 |       `${API.booking}/${created.bookingid}`,
  155 |       {
  156 |         headers: { Cookie: `token=${authToken}` },
  157 |       }
  158 |     );
  159 | 
  160 |     expect(deleteResponse.status()).toBe(202);
  161 | 
  162 |     const getResponse = await request.get(
  163 |       `${API.booking}/${created.bookingid}`,
  164 |       {
  165 |         headers: { Cookie: `token=${authToken}` },
  166 |       }
  167 |     );
  168 | 
  169 |     expect(getResponse.status()).toBe(404);
  170 |   });
  171 | });
```