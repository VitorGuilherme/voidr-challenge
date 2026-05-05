import { VALID_CONTACT } from "./fixtures";

export const VALID_ROOM_PAYLOAD = {
  roomName: "101",
  type: "Single",
  accessible: false,
  image: "https://www.mwtestconsultancy.co.uk/img/testroom.jpg",
  description: "Automated test room",
  features: ["TV", "WiFi"],
  roomPrice: 99,
};

export const ROOM_TO_DELETE_PAYLOAD = {
  roomName: "999",
  type: "Double",
  accessible: true,
  image: "https://www.mwtestconsultancy.co.uk/img/testroom.jpg",
  description: "Room to be deleted",
  features: [] as string[],
  roomPrice: 120,
};

export const VALID_MESSAGE_PAYLOAD = {
  name: VALID_CONTACT.name,
  email: VALID_CONTACT.email,
  phone: VALID_CONTACT.phone,
  subject: VALID_CONTACT.subject,
  description: VALID_CONTACT.message,
};
