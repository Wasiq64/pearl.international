import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { verifyToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  await connectDB();
  try {
    const token = request.cookies.get("admin-token")?.value;
    const decoded: any = verifyToken(token || "");

    if (!decoded || decoded.role !== "super-admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const admins = await Admin.find({}).select("-password");
    return NextResponse.json(admins);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch admins" }, { status: 500 });
  }
}
