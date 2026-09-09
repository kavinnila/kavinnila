import type { EnquiryInput } from "./enquiry";

export type DeliveryResult =
  | { delivered: true; channel: "whatsapp" }
  | { delivered: false; reason: "not_configured" | "provider_error"; detail?: string };

/**
 * Isolated delivery adapter.
 *
 * WhatsApp Business is the intended channel but it only runs when all three
 * credentials are configured as server secrets. Nothing here is ever imported
 * into the browser bundle and no phone number is exposed to the client.
 *
 * Required secrets:
 *   WHATSAPP_ACCESS_TOKEN     — WhatsApp Business (Cloud API) token
 *   WHATSAPP_PHONE_NUMBER_ID  — sending number id
 *   WHATSAPP_RECIPIENT        — the number that should receive enquiries
 */
export function isWhatsAppConfigured(): boolean {
  return Boolean(
    process.env["WHATSAPP_ACCESS_TOKEN"] &&
      process.env["WHATSAPP_PHONE_NUMBER_ID"] &&
      process.env["WHATSAPP_RECIPIENT"],
  );
}

export function formatEnquiry(input: EnquiryInput): string {
  const lines = [
    "New enquiry from the website",
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `About: ${input.kind}`,
  ];
  if (input.workTitle) lines.push(`Work: ${input.workTitle}`);
  lines.push("", input.message);
  return lines.join("\n");
}

export async function deliverEnquiry(input: EnquiryInput): Promise<DeliveryResult> {
  if (!isWhatsAppConfigured()) {
    return { delivered: false, reason: "not_configured" };
  }

  const token = process.env["WHATSAPP_ACCESS_TOKEN"]!;
  const phoneNumberId = process.env["WHATSAPP_PHONE_NUMBER_ID"]!;
  const recipient = process.env["WHATSAPP_RECIPIENT"]!;

  try {
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: recipient,
          type: "text",
          text: { body: formatEnquiry(input) },
        }),
      },
    );

    if (!response.ok) {
      const body = await response.text();
      console.error(`WhatsApp delivery failed [${response.status}]: ${body}`);
      return { delivered: false, reason: "provider_error", detail: `status ${response.status}` };
    }

    return { delivered: true, channel: "whatsapp" };
  } catch (error) {
    console.error("WhatsApp delivery threw", error);
    return { delivered: false, reason: "provider_error" };
  }
}
