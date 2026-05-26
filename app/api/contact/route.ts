import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  console.log("====== CONTACT API HIT ======");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const body = await req.json();
    console.log("REQUEST BODY:", body);

    const { name, email, message } = body;

    const result = await resend.emails.send({
      from: "Stage Konnect <onboarding@resend.dev>",
      to: "ejioforkenneth08@gmail.com",
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p>${message}</p>
      `,
    });

    console.log("RAW RESEND RESPONSE:", result);

    return NextResponse.json(result);
  } catch (error) {
    console.error("API CRASH:", error);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}