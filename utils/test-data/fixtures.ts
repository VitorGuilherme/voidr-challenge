export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "password",
} as const;

export const BASE_URL = "https://automationintesting.online";

export const VALID_CONTACT = {
  name: "John Doe",
  email: "johndoe@example.com",
  phone: "01234567890",
  subject: "Test inquiry subject",
  message: "This is a test message that should be long enough to pass validation.",
} as const;

export const VALID_BOOKING = {
  firstName: "Jane",
  lastName: "Smith",
  email: "janesmith@example.com",
  phone: "01987654321",
} as const;

export const INVALID_CONTACT = {
  shortSubject: "Hi",
  shortMessage: "Short",
  invalidEmail: "not-an-email",
  shortPhone: "123",
} as const;

export const BOOKING_DATES = {
  checkIn: "2026-06-10",
  checkOut: "2026-06-15",
} as const;

export const API = {
  auth: "/api/auth/login",
  booking: "/api/booking",
  room: "/api/room",
  message: "/api/message",
  branding: "/api/branding",
} as const;
