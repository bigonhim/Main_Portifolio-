"use server";

import { person } from "@/content/site";

export interface MessageState {
  status: "idle" | "invalid" | "failed" | "sent";
  note?: string;
  /** What was typed, so nothing is lost when something goes wrong. */
  values: { name: string; email: string; message: string };
}

const LIMITS = { name: 80, email: 200, message: 5000 };

/** Emails a visitor's message to Achim through Resend. See .env.example for the settings. */
export async function sendMessage(_: MessageState, form: FormData): Promise<MessageState> {
  const read = (key: keyof typeof LIMITS) =>
    String(form.get(key) ?? "")
      .trim()
      .slice(0, LIMITS[key]);
  const values = { name: read("name").replace(/\s+/g, " "), email: read("email"), message: read("message") };

  if (!values.name || !values.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { status: "invalid", note: "Please fill in your name, a working email address and a message.", values };
  }
  // People never see this field, so only a robot fills it in. Let it think it worked.
  if (form.get("website")) return { status: "sent", values };

  const failed: MessageState = { status: "failed", note: "Your message could not be sent from here.", values };
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("The contact form is not connected: RESEND_API_KEY is missing.");
    return failed;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO ?? person.email,
        reply_to: values.email,
        subject: `Portfolio message from ${values.name}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { status: "sent", values };
    console.error("Resend refused the message:", response.status, await response.text());
  } catch (error) {
    console.error("Resend could not be reached:", error);
  }
  return failed;
}
