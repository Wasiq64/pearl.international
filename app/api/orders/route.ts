import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";
import { sendOrderNotificationEmails } from "@/lib/mail";

export async function POST(request: Request) {
  await connectDB();
  try {
    const body = await request.json();
    
    // Generate a simple order ID if not provided
    if (!body.orderId) {
      body.orderId = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    const order = await Order.create(body);

    // Send emails
    try {
      await sendOrderNotificationEmails(order);
    } catch (emailError) {
      console.error("Order created but email failed:", emailError);
      // We don't fail the request if email fails, but we should log it
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: "Failed to process order" }, { status: 500 });
  }
}
