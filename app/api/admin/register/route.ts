import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { verifyToken } from "@/lib/auth";

export async function POST(request: Request) {
  await connectDB();
  try {
    // Check if the requester is a super-admin
    const token = request.cookies.get("admin-token")?.value;
    const decoded: any = verifyToken(token || "");

    if (!decoded || decoded.role !== "super-admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { email, password, role } = await request.json();

    const existing = await Admin.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "Admin already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const admin = await Admin.create({
      email,
      password: hashedPassword,
      role: role || "admin",
    });

    return NextResponse.json({ message: "Admin created successfully" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create admin" }, { status: 500 });
  }
}
