import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Artwork from "@/models/Artwork";
import User from "@/models/User";
import Purchase from "@/models/Purchase";

export async function POST(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "You must be logged in to purchase artwork" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { artworkId } = body;

    if (!artworkId) {
      return NextResponse.json(
        { message: "Artwork ID is required" },
        { status: 400 }
      );
    }

    const artwork = await Artwork.findById(artworkId);

    if (!artwork) {
      return NextResponse.json(
        { message: "Artwork not found" },
        { status: 404 }
      );
    }

    const artistName =
      artwork.artists && artwork.artists.length > 0
        ? artwork.artists.join(", ")
        : "Unknown artist";

    const purchase = await Purchase.create({
      userId: currentUser._id,
      artworkId: artwork._id,
      artworkObjectID: artwork.objectID,
      artworkTitle: artwork.title,
      artistName,
      imageURL: artwork.imageURL || "",
      pricePaid: artwork.price || 0,
    });

    await User.findByIdAndUpdate(currentUser._id, {
      $inc: {
        purchaseCount: 1,
        totalSpent: artwork.price || 0,
      },
    });

    return NextResponse.json(
      {
        message: "Artwork purchased successfully",
        purchase,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Purchase error:", error);

    return NextResponse.json(
      { message: "Failed to purchase artwork" },
      { status: 500 }
    );
  }
}