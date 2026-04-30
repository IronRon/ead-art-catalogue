import { connectDB, seedArtworks } from "@/lib/db";
import Artwork from "@/models/Artwork";

// Tell Next.js to run this handler in Node.js (not Edge Runtime).
export const runtime = "nodejs";

// This function handles GET requests to /api/artworks/[id]
// The [id] part captures the id from the URL (e.g., /api/artworks/2 -> id = "2")
export async function GET(request, { params }) {
  try {
    // Ensure the database is seeded before querying.
    await seedArtworks();

    // Extract the id from the URL parameters.
    const { id } = await params;

    // Find a single artwork by objectID (convert id string to number).
    // .lean() returns a plain object (faster).
    const artwork = await Artwork.findOne({ objectID: Number(id) }).lean();

    // If not found, return a 404 Not Found error.
    if (!artwork) {
      return Response.json({ message: "Artwork not found" }, { status: 404 });
    }

    // Return the artwork as JSON.
    return Response.json(artwork);
  } catch (error) {
    // If any error occurs, return a 500 error response.
    return Response.json(
      { message: "Failed to fetch artwork", error: error.message },
      { status: 500 }
    );
  }
}

// This function handles PUT requests to /api/artworks/[id]
// PUT is used to UPDATE an existing resource.
// The client sends a JSON body with fields to update.
export async function PUT(request, { params }) {
  try {
    // Ensure a database connection.
    await connectDB();

    // Extract the id from the URL and parse the request body.
    const { id } = await params;
    const body = await request.json();

    // Find the artwork by id and update it with the new data from body.
    // new: true -> return the updated document (not the old one).
    // runValidators: true -> check the new data against schema rules.
    const updatedArtwork = await Artwork.findOneAndUpdate(
      { objectID: Number(id) },
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    // If not found, return a 404 error.
    if (!updatedArtwork) {
      return Response.json({ message: "Artwork not found" }, { status: 404 });
    }

    // Return the updated artwork.
    return Response.json(updatedArtwork);
  } catch (error) {
    // If any error occurs (e.g., validation failed), return a 400 error.
    return Response.json(
      { message: "Failed to update artwork", error: error.message },
      { status: 400 }
    );
  }
}

// This function handles DELETE requests to /api/artworks/[id]
// DELETE is used to REMOVE an existing resource.
export async function DELETE(request, { params }) {
  try {
    // Ensure a database connection.
    await connectDB();

    // Extract the id from the URL.
    const { id } = await params;

    // Find the artwork by id and delete it.
    // Returns the deleted document (or null if not found).
    const deletedArtwork = await Artwork.findOneAndDelete({
      objectID: Number(id),
    });

    // If not found, return a 404 error.
    if (!deletedArtwork) {
      return Response.json({ message: "Artwork not found" }, { status: 404 });
    }

    // Return a success message with the deleted artwork.
    return Response.json({
      message: "Artwork deleted successfully",
      deletedArtwork,
    });
  } catch (error) {
    // If any error occurs, return a 500 error response.
    return Response.json(
      { message: "Failed to delete artwork", error: error.message },
      { status: 500 }
    );
  }
}