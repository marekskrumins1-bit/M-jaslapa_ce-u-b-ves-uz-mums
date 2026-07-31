import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validations/contact";
import { siteConfig } from "@/lib/seo/site-config";

export async function sendContactEmail(data: ContactFormValues) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "BAUWER <onboarding@resend.dev>";

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const resend = new Resend(apiKey);

  return resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject: `Jauns pieprasījums no ${data.name}`,
    text: [
      `Vārds: ${data.name}`,
      `E-pasts: ${data.email}`,
      `Tālrunis: ${data.phone}`,
      "",
      data.message,
    ].join("\n"),
  });
}
