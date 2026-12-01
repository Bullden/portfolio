"use server";

import { headers } from "next/headers";
import {
  hasErrors,
  readContactForm,
  validateContact,
  type ContactState,
} from "@/lib/contact";
import { sendEmail, sendToTelegram } from "./channels";
import { createRateLimiter } from "./rateLimit";

// 3 messages per 10 minutes from one ip
const isAllowed = createRateLimiter(3, 10 * 60 * 1000);

const SEND_FAILED =
  "Something went wrong on my side. Please email me directly, I'll still get it.";

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // honeypot is filled = bot. Say ok and do nothing
  if (formData.get("website")) return { status: "success" };

  const input = readContactForm(formData);
  const errors = validateContact(input);
  if (hasErrors(errors)) return { status: "error", errors };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (!isAllowed(ip)) {
    return { status: "error", formError: "Too many messages, please try again in a few minutes." };
  }

  // send to both, ok if at least one works
  const results = await Promise.allSettled([sendToTelegram(input), sendEmail(input)]);

  let delivered = 0;
  for (const result of results) {
    if (result.status === "fulfilled" && result.value === "sent") delivered++;
    if (result.status === "rejected") console.error("[contact]", result.reason);
  }

  if (delivered === 0) {
    console.error("[contact] message was not delivered, check env variables");
    return { status: "error", formError: SEND_FAILED };
  }

  return { status: "success" };
}
