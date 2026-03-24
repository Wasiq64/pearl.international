import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";
import crypto from "crypto";
import { sendEmail } from "@/lib/mail";

export async function POST(request: Request) {
  await connectDB();
  try {
    const { email } = await request.json();

    const admin = await Admin.findOne({ email });
    if (!admin) {
      // Don't reveal if admin exists for security, just say if email is valid we sent it
      return NextResponse.json({ message: "If an account with that email exists, we have sent a reset link." });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    admin.resetPasswordToken = resetToken;
    admin.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
    await admin.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/admin/reset-password?token=${resetToken}`;
    const emailHtml = `
      <h1>Password Reset Request</h1>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>If you didn't request this, please ignore this email.</p>
    `;

    await sendEmail(email, "Password Reset Request - Pearl International", emailHtml);

    return NextResponse.json({ message: "Reset link sent successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
