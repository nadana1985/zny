import { NextResponse } from "next/server";

/**
 * Newsletter Subscription API
 */
export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Valid email address required" },
        { status: 400 }
      );
    }

    // In production: add to Mailchimp/SendGrid list
    return NextResponse.json({
      success: true,
      message: "Successfully subscribed to the Zen N Youniq newsletter.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
