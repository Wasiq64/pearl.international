import connectDB from "../lib/mongodb";
import Admin from "../models/Admin";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function setup() {
  await connectDB();

  try {
    const superAdminEmail = "wasiq161102@gmail.com";
    const existing = await Admin.findOne({ email: superAdminEmail });

    if (existing) {
      console.log("Super Admin already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 12); // Default password
    await Admin.create({
      email: superAdminEmail,
      password: hashedPassword,
      role: "super-admin",
    });

    console.log("Super Admin created successfully!");
    console.log("Email:", superAdminEmail);
    console.log("Password: admin123 (Please change this immediately)");
    process.exit(0);
  } catch (error) {
    console.error("Setup error:", error);
    process.exit(1);
  }
}

setup();
