import { seedArtworks } from "@/lib/db";
import Artwork from "@/models/Artwork";

export const runtime = "nodejs";

// Returns distinct global filter values for the search UI.
export async function GET() {
  try {
    await seedArtworks();

    const [departments, classifications, artists] = await Promise.all([
      Artwork.distinct("department"),
      Artwork.distinct("classification"),
      Artwork.distinct("artists"),
    ]);

    const cleanSort = (values) =>
      values
        .filter((value) => typeof value === "string" && value.trim().length > 0)
        .sort((a, b) => a.localeCompare(b));

    return Response.json({
      departments: cleanSort(departments),
      classifications: cleanSort(classifications),
      artists: cleanSort(artists),
    });
  } catch (error) {
    return Response.json(
      { message: "Failed to fetch filter options", error: error.message },
      { status: 500 }
    );
  }
}
