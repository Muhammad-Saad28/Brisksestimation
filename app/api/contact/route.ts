import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY environment variable");
  }
  return new Resend(apiKey);
}

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Simple in-memory rate limiting (store IP request counts)
const requestCounts = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(ip: string): string {
  return `contact-${ip}`;
}

function checkRateLimit(ip: string): boolean {
  const key = getRateLimitKey(ip);
  const now = Date.now();

  const record = requestCounts.get(key);

  if (!record || now > record.resetTime) {
    // New time window or expired
    requestCounts.set(key, { count: 1, resetTime: now + 3600000 }); // 1 hour window
    return true;
  }

  if (record.count >= 5) {
    return false; // Rate limit exceeded
  }

  record.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Check rate limit (5 requests per hour per IP)
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    // Send email via Resend
    const emailResponse = await getResend().emails.send({
      from: `${validatedData.name} <onboarding@resend.dev>`,
      to: "info.brisksestimation@gmail.com",
      replyTo: validatedData.email,
      subject: `${validatedData.name} - ${validatedData.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #009CBD;">New Contact Form Submission</h2>
          
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p><strong>Name:</strong><br/>${validatedData.name}</p>
            <p><strong>Email:</strong><br/><a href="mailto:${validatedData.email}">${validatedData.email}</a></p>
            <p><strong>Subject:</strong><br/>${validatedData.subject}</p>
          </div>
          
          <div style="background-color: #f0f0f0; padding: 20px; border-radius: 8px; border-left: 4px solid #009CBD;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; color: #555;">${validatedData.message}</p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">
            This message was sent via the Brisks Estimation contact form on ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    });

    if (emailResponse.error) {
      console.error("Email sending error:", emailResponse.error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 }
      );
    }

    // Log successful submission
    console.log("Contact form submission successful:", {
      name: validatedData.name,
      email: validatedData.email,
      subject: validatedData.subject,
      timestamp: new Date().toISOString(),
      ip,
      resendId: emailResponse.data?.id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully!",
      },
      { status: 200 }
    );
  } catch (error) {
    // Handle validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.issues },
        { status: 400 }
      );
    }

    // Handle other errors
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
