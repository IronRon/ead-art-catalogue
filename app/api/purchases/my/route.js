import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Purchase from "@/models/Purchase";

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "You must be logged in to view purchases" },
        { status: 401 }
      );
    }

    const purchases = await Purchase.find({ userId: currentUser._id })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ purchases });
  } catch (error) {
    console.error("Purchase history error:", error);

    return NextResponse.json(
      { message: "Failed to load purchase history" },
      { status: 500 }
    );
  }
}