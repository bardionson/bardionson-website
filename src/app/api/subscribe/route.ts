import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim() || "";

    if (!email || !EMAIL_RE.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const apiKey =
      process.env.STUDIO_DISPATCH_RESEND_API_KEY?.trim() ||
      process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return Response.json(
        { error: "Newsletter signup is temporarily unavailable." },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const segmentId =
      process.env.RESEND_SEGMENT_ID?.trim() ||
      process.env.RESEND_AUDIENCE_ID?.trim();

    const { error } = await resend.contacts.create(
      segmentId ? { email, segments: [{ id: segmentId }] } : { email },
    );

    if (error) {
      console.error("Studio Dispatch signup failed", error.name);
      return Response.json(
        { error: "Unable to subscribe right now." },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
