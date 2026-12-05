import { Resend } from "resend";
import { STUDIO_EMAIL } from "@/lib/site";

export const runtime = "nodejs";

interface InquireBody {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquireBody;

    // Honeypot field for spam bots.
    if (body.website && body.website.trim().length > 0) {
      return Response.json({ ok: true, delivered: true });
    }

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const topic = body.topic?.trim() || "Studio Inquiry";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return Response.json(
        { error: "Please include your name, email address, and message." },
        { status: 400 },
      );
    }

    if (!EMAIL_RE.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const fallbackMailto =
      `mailto:${STUDIO_EMAIL}?subject=` +
      encodeURIComponent(topic) +
      "&body=" +
      encodeURIComponent(`From: ${name} (${email})\n\n${message}`);

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return Response.json({ ok: true, delivered: false, fallbackMailto });
    }

    const resend = new Resend(apiKey);
    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
    const toEmail =
      process.env.INQUIRY_TO_EMAIL?.trim() ||
      (fromEmail ? STUDIO_EMAIL : "bardionson@gmail.com");
    const from = fromEmail || "Bård Ionson Studio <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from,
      to: [toEmail],
      replyTo: email,
      subject: `[bardionson.art] ${topic} — ${name}`,
      text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      return Response.json({ ok: true, delivered: false, fallbackMailto });
    }

    return Response.json({ ok: true, delivered: true });
  } catch {
    return Response.json(
      { error: "Unable to process inquiry right now." },
      { status: 500 },
    );
  }
}
