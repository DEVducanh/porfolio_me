import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    company.length > 150 ||
    !message ||
    message.length > 5000
  ) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("Contact email is not configured: RESEND_API_KEY is required.");
    return NextResponse.json({ error: "Message sending is not configured yet. Please try again later." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: email,
        subject: `Portfolio inquiry from ${name.replace(/[\r\n]/g, " ")}`,
        text: `Name: ${name}\nCompany / role: ${company || "Not provided"}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error(`Resend rejected contact email with status ${response.status}.`);
      return NextResponse.json({ error: "Unable to send your message right now. Please try again later." }, { status: 502 });
    }
  } catch (error) {
    console.error("Failed to send contact email through Resend.", error);
    return NextResponse.json({ error: "Unable to send your message right now. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
