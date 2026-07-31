import { NextResponse } from "next/server";

/**
 * RFQ Quote API — Accepts POST from the Contact page wizard
 * Generates a PDF proposal and returns it, or sends via WhatsApp
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { purpose, quantity, budget, categories, contact } = body;

    // Validate required fields
    if (!purpose || !quantity || !budget || !contact) {
      return NextResponse.json(
        { error: "Missing required fields: purpose, quantity, budget, contact" },
        { status: 400 }
      );
    }

    // In production: generate PDF proposal, store in database, send via email/WhatsApp
    const proposal = {
      id: `RFQ-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      purpose,
      quantity: Number(quantity),
      budget: Number(budget),
      categories: categories || [],
      contact,
      createdAt: new Date().toISOString(),
      estimatedTotal: Number(quantity) * Number(budget),
      estimatedDelivery: "3-4 weeks",
      status: "pending_review",
    };

    return NextResponse.json({
      success: true,
      proposal,
      message: "RFQ submitted successfully. Our team will review and respond within 2 hours.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
