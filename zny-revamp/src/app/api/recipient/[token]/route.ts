import { NextResponse } from "next/server";

/**
 * Recipient Claim API — Validates token and returns gift details
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    if (!token || token.length < 8) {
      return NextResponse.json(
        { error: "Invalid or missing token" },
        { status: 400 }
      );
    }

    // In production: look up token in database, fetch gift details
    const giftDetails = {
      token,
      valid: true,
      senderName: "Your Sender",
      message: "A special gift curated just for you.",
      giftName: "Zen N Youniq Luxury Hamper",
      giftTier: "Signature",
      shippingStatus: "pending_confirmation",
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    return NextResponse.json({
      success: true,
      gift: giftDetails,
    });
  } catch {
    return NextResponse.json(
      { error: "Token validation failed" },
      { status: 500 }
    );
  }
}
