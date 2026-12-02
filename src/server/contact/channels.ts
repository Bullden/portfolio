import type { ContactInput } from "@/lib/contact";

export function formatMessage({ name, email, message }: ContactInput) {
  return `New message from the portfolio\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
}

// both return false if the channel isn't set up in .env
export async function sendToTelegram(input: ContactInput) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: formatMessage(input) }),
  });

  // don't put the url in the error, it contains the token
  if (!res.ok) throw new Error(`Telegram API responded with ${res.status}`);
  return true;
}

export async function sendEmail(input: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      // test sender from resend, only delivers to the account owner's email
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: input.email,
      subject: `New message from ${input.name}`,
      text: formatMessage(input),
    }),
  });

  if (!res.ok) throw new Error(`Resend API responded with ${res.status}`);
  return true;
}
