import { connectDB, seedArtworks } from "@/lib/db";
import Artwork from "@/models/Artwork";

// Tell Next.js to run this handler in Node.js (not Edge Runtime).
// This allows us to use server-only libraries like Mongoose and MongoDB.
export const runtime = "nodejs";

// This function handles GET requests to /api/artworks
// Clients can add query params: ?search=...&page=...&limit=...&department=...&classification=...
export async function GET(request) {
  try {
    // Ensure the in-memory DB is seeded before querying.
    await seedArtworks();

    // Extract query parameters from the URL.
    const { searchParams } = new URL(request.url);

    // Get filter parameters (default to empty string if not provided).
    const search = searchParams.get("search") || "";
    const department = searchParams.get("department") || "";
    const classification = searchParams.get("classification") || "";
    const artist = searchParams.get("artist") || "";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    // Get pagination parameters (convert to numbers, use sensible defaults).
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 12;  // default: 12 items per page
    const skip = (page - 1) * limit;  // e.g. page 2 with limit 12 skips first 12 docs

    // Sorting
    const sortBy = searchParams.get("sortBy") || "objectID";
    const sortDir = (searchParams.get("sortDir") || "asc").toLowerCase();
    const sortOrder = sortDir === "desc" ? -1 : 1;

    // Build a MongoDB filter object based on query params.
    const filter = {};

    // If search term provided, search multiple fields case-insensitively.
    // $or means: match if title matches OR artists match OR medium matches.
    // $regex with $options: "i" means case-insensitive substring match.
    if (search) {
      const searchOr = [
        { title: { $regex: search, $options: "i" } },
        { artists: { $regex: search, $options: "i" } },
        { medium: { $regex: search, $options: "i" } },
      ];

      // Also support searching by numeric objectID.
      const parsedId = Number(search);
      if (!isNaN(parsedId)) {
        searchOr.push({ objectID: parsedId });
      }

      filter.$or = searchOr;
    }

    // Add exact field filters if provided.
    if (department) {
      filter.department = department;
    }

    if (classification) {
      filter.classification = classification;
    }

    // Filter by artist name (case-insensitive). Matching against array field `artists`.
    if (artist) {
      filter.artists = { $regex: artist, $options: "i" };
    }

    // Price range filtering. Convert to numbers when provided.
    const priceFilter = {};
    if (minPrice !== null && minPrice !== undefined && minPrice !== "") {
      const min = Number(minPrice);
      if (!isNaN(min)) priceFilter.$gte = min;
    }
    if (maxPrice !== null && maxPrice !== undefined && maxPrice !== "") {
      const max = Number(maxPrice);
      if (!isNaN(max)) priceFilter.$lte = max;
    }
    if (Object.keys(priceFilter).length > 0) {
      filter.price = priceFilter;
    }

    // Query the database using the filter object.
    // .find() retrieves matching documents.
    // .sort() orders by objectID ascending.
    // .skip() and .limit() handle pagination.
    // .lean() returns plain objects instead of Mongoose wrappers (faster).
    // Build sort object safely from allowed fields
    const allowedSort = ["objectID", "title", "artists", "department", "classification", "price"];
    const sortObj = {};
    if (allowedSort.includes(sortBy)) {
      sortObj[sortBy] = sortOrder;
    } else {
      sortObj.objectID = 1;
    }

    const artworks = await Artwork.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean();

    // Count total matching documents (used to compute totalPages).
    const total = await Artwork.countDocuments(filter);

    // Return the results as JSON with pagination metadata.
    return Response.json({
      artworks,
      total,
      page,
      totalPages: Math.ceil(total / limit),  // e.g. 100 total docs, 12 per page = 9 pages
    });
  } catch (error) {
    // If any error occurs, return a 500 error response.
    return Response.json(
      { message: "Failed to fetch artworks", error: error.message },
      { status: 500 }
    );
  }
}

// This function handles POST requests to /api/artworks.
// Clients send a JSON body with artwork data to create a new record.
export async function POST(request) {
  try {
    // Ensure a database connection exists.
    await connectDB();

    // Parse the request body (expected to be JSON).
    const body = await request.json();

    // Create a new artwork document in the database.
    // Use values from the body, with sensible defaults if fields are missing.
    // (objectID defaults to current timestamp if not provided)
    const newArtwork = await Artwork.create({
      objectID: body.objectID || Date.now(),
      title: body.title,
      artists: body.artists || [],
      date: body.date || "",
      medium: body.medium || "",
      classification: body.classification || "",
      department: body.department || "",
      imageURL: body.imageURL || "",
      url: body.url || "",
      price: body.price || 0,
    });

    // Return the created artwork with HTTP status 201 (Created).
    return Response.json(newArtwork, { status: 201 });
  } catch (error) {
    // If any error (e.g. missing required field), return a 400 error.
    return Response.json(
      { message: "Failed to create artwork", error: error.message },
      { status: 400 }
    );
  }
}