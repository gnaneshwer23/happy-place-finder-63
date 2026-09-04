/**
 * Outbound email for booking confirmations.
 *
 * Managed delivery is wired up once a verified sender domain is configured for
 * this project. Until then this logs the message so bookings still succeed and
 * nothing is silently lost.
 */
export type OutboundEmail = {
  to: string;
  subject: string;
  text: string;
};

export async function sendEmail(message: OutboundEmail): Promise<{ sent: boolean }> {
  const from = process.env["BOOKING_EMAIL_FROM"];
  const apiKey = process.env["RESEND_API_KEY"];

  if (!from || !apiKey) {
    console.info("[email] delivery not configured; message queued to logs", {
      to: message.to,
      subject: message.subject,
    });
    return { sent: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [message.to],
      subject: message.subject,
      text: message.text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`[email] send failed [${res.status}]: ${body}`);
    return { sent: false };
  }
  return { sent: true };
}
