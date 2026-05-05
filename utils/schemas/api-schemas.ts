import Ajv, { JSONSchemaType } from "ajv";
import addFormats from "ajv-formats";

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

// ─────────────────────────────────────────────
// Booking
// ─────────────────────────────────────────────

export interface Booking {
  bookingid: number;
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export interface BookingId {
  bookingid: number;
}

const bookingSchema: JSONSchemaType<Booking> = {
  type: "object",
  properties: {
    bookingid: { type: "number" },
    firstname: { type: "string" },
    lastname: { type: "string" },
    totalprice: { type: "number" },
    depositpaid: { type: "boolean" },
    bookingdates: {
      type: "object",
      properties: {
        checkin: { type: "string" },
        checkout: { type: "string" },
      },
      required: ["checkin", "checkout"],
    },
    additionalneeds: { type: "string", nullable: true },
  },
  required: ["bookingid", "firstname", "lastname", "depositpaid", "bookingdates"],
};

const bookingListSchema = {
  type: "array",
  items: {
    type: "object",
    properties: {
      bookingid: { type: "number" },
    },
    required: ["bookingid"],
  },
};

// ─────────────────────────────────────────────
// Room
// ─────────────────────────────────────────────

export interface Room {
  roomid: number;
  roomName: string;
  type: string;
  accessible: boolean;
  image: string;
  description: string;
  features: string[];
  roomPrice: number;
}

const roomSchema: JSONSchemaType<Room> = {
  type: "object",
  properties: {
    roomid: { type: "number" },
    roomName: { type: "string" },
    type: { type: "string" },
    accessible: { type: "boolean" },
    image: { type: "string" },
    description: { type: "string" },
    features: { type: "array", items: { type: "string" } },
    roomPrice: { type: "number" },
  },
  required: ["roomid", "roomName", "type", "accessible", "image", "description", "features", "roomPrice"],
};

const roomListSchema = {
  type: "object",
  properties: {
    rooms: {
      type: "array",
      items: {
        type: "object",
        properties: {
          roomid: { type: "number" },
          roomName: { type: "string" },
          type: { type: "string" },
          accessible: { type: "boolean" },
          roomPrice: { type: "number" },
        },
        required: ["roomid", "roomName", "type", "accessible", "roomPrice"],
      },
    },
  },
  required: ["rooms"],
};

// ─────────────────────────────────────────────
// Auth
// ─────────────────────────────────────────────

const authTokenSchema = {
  type: "object",
  properties: {
    token: { type: "string" },
  },
  required: ["token"],
};

// ─────────────────────────────────────────────
// Message
// ─────────────────────────────────────────────

const messageCreatedSchema = {
  type: "object",
  properties: {
    success: { type: "boolean" },
  },
  required: ["success"],
};

// ─────────────────────────────────────────────
// Compiled validators
// ─────────────────────────────────────────────

export const validators = {
  booking: ajv.compile(bookingSchema),
  bookingList: ajv.compile(bookingListSchema),
  room: ajv.compile(roomSchema),
  roomList: ajv.compile(roomListSchema),
  authToken: ajv.compile(authTokenSchema),
  messageCreated: ajv.compile(messageCreatedSchema),
};
