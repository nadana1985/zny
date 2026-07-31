import { NextResponse } from "next/server";

/**
 * WhatsApp Export API — Generates a pre-filled WhatsApp link for instant contact
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { purpose, quantity, budget, categories, contact } = body;

    const message = encodeURIComponent(
      ` *Zen N Youniq — Bulk Gifting Inquiry*\n\n` +
      `Purpose: ${purpose || "N/A"}\n` +
      `Quantity: ${quantity || "N/A"} units\n` +
      `Budget: ₹${budget || "N/A"} per box\n` +
      `Categories: ${(categories || []).join(", ") || "N/A"}\n\n` +
      `Contact: ${contact?.name || "N/A"} (${contact?.company || "N/A"})\n` +
      `Email: ${contact?.email || "N/A"}\n` +
      `Phone: ${contact?.phone || "N/A"}\n\n` +
      `Sent via Zen N Youniq RFQ Wizard`
    );

    const whatsappUrl = `https://wa.me/919600044499?text=${message}`;

    return NextResponse.json({
      success: true,
      url: whatsappUrl,
      message: "WhatsApp pre-filled link generated.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
