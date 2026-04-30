import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import fs from "fs/promises";
import path from "path";
import Artwork from "@/models/Artwork";

// Use the global object so the in-memory server and connection
// survive module reloads (e.g. during development with hot-reload).
// This prevents creating multiple servers or connections.
const globalForMongo = globalThis;

// Initialize a small cache on the global object the first time
// this module runs. It stores:
// - server: the MongoMemoryServer instance (the running in-memory DB)
// - connection: the Mongoose connection object (used to query the DB)
// - seeded: a boolean flag to avoid inserting seed data multiple times
if (!globalForMongo.mongoMemoryCache) {
    globalForMongo.mongoMemoryCache = {
        server: null,
        connection: null,
        connectPromise: null,
        seeded: false,
        seedPromise: null,
    };
}

// Convert a raw artwork entry from the JSON file into the shape
// our Mongoose `Artwork` schema expects. This sets defaults and
// renames fields where needed.
function normaliseArtwork(item) {
    return {
        objectID: item.ObjectID,
        title: item.Title || "Untitled",

        // Arrays of values — use empty arrays as safe defaults
        artists: item.Artist || [],
        constituentIDs: item.ConstituentID || [],
        artistBios: item.ArtistBio || [],
        nationalities: item.Nationality || [],
        beginDates: item.BeginDate || [],
        endDates: item.EndDate || [],
        genders: item.Gender || [],

        // Single-value strings
        date: item.Date || "",
        medium: item.Medium || "",
        dimensions: item.Dimensions || "",
        creditLine: item.CreditLine || "",
        accessionNumber: item.AccessionNumber || "",
        classification: item.Classification || "",
        department: item.Department || "",
        dateAcquired: item.DateAcquired || "",
        cataloged: item.Cataloged || "",
        url: item.URL || "",
        imageURL: item.ImageURL || "",
        onView: item.OnView || "",

        // Numeric fields — use null when missing
        heightCm: item["Height (cm)"] || null,
        widthCm: item["Width (cm)"] || null,

        // Fake shop price for assignment features like filtering/purchasing.
        // This is generated locally and not part of the original dataset.
        price: ((item.ObjectID || 1) % 9000) + 100,
        purchasedCount: 0,
    };
}

function getSeedLimit(totalCount) {
    const rawLimit = process.env.ARTWORK_SEED_LIMIT;

    if (!rawLimit) {
        return Math.min(200, totalCount);
    }

    if (rawLimit.toLowerCase() === "full" || rawLimit === "all") {
        return totalCount;
    }

    const parsedLimit = Number.parseInt(rawLimit, 10);

    if (Number.isNaN(parsedLimit) || parsedLimit <= 0) {
        return Math.min(200, totalCount);
    }

    return Math.min(parsedLimit, totalCount);
}

export async function connectDB() {
    // If we already have a Mongoose connection, reuse it.
    // This makes repeated calls cheap and safe.
    if (globalForMongo.mongoMemoryCache.connection) {
        return globalForMongo.mongoMemoryCache.connection;
    }

    // If a connection is currently being established, wait for it.
    if (globalForMongo.mongoMemoryCache.connectPromise) {
        return globalForMongo.mongoMemoryCache.connectPromise;
    }

    globalForMongo.mongoMemoryCache.connectPromise = (async () => {
        // If the in-memory MongoDB server hasn't been created yet,
        // start it now. `MongoMemoryServer.create()` launches a
        // temporary DB process that keeps data in memory.
        if (!globalForMongo.mongoMemoryCache.server) {
            globalForMongo.mongoMemoryCache.server = await MongoMemoryServer.create();
        }

        // The server provides a connection string (URI) like
        // `mongodb://127.0.0.1:XXXXX` which tells clients where to connect.
        const uri = globalForMongo.mongoMemoryCache.server.getUri();

        // Use Mongoose to connect to the server. The returned value is the
        // Mongoose connection object that we store for reuse.
        globalForMongo.mongoMemoryCache.connection = await mongoose.connect(uri, {
            dbName: "ead_art_catalogue",
        });

        console.log("Connected to MongoDB memory server");
        return globalForMongo.mongoMemoryCache.connection;
    })();

    try {
        return await globalForMongo.mongoMemoryCache.connectPromise;
    } finally {
        globalForMongo.mongoMemoryCache.connectPromise = null;
    }
}

export async function seedArtworks() {
    // Ensure the in-memory DB is running and we have a connection.
    await connectDB();

    // If we've already seeded in this session, skip again.
    if (globalForMongo.mongoMemoryCache.seeded) {
        return;
    }

    // If seeding is already in progress, wait for it.
    if (globalForMongo.mongoMemoryCache.seedPromise) {
        await globalForMongo.mongoMemoryCache.seedPromise;
        return;
    }

    globalForMongo.mongoMemoryCache.seedPromise = (async () => {
        // Re-check after waiting for any in-flight setup.
        if (globalForMongo.mongoMemoryCache.seeded) {
            return;
        }

        // Check if the database already has artworks.
        const count = await Artwork.countDocuments();

        // If there is data, mark seeded so we don't try again.
        if (count > 0) {
            globalForMongo.mongoMemoryCache.seeded = true;
            return;
        }

        // Read the raw JSON file from disk and parse it.
        const filePath = path.join(process.cwd(), "data", "Artworks.json");
        const fileContent = await fs.readFile(filePath, "utf8");
        const artworks = JSON.parse(fileContent);

        // Start with a configurable slice for faster local development,
        // or load the full dataset when explicitly requested.
        const seedLimit = getSeedLimit(artworks.length);
        const seedDataset = artworks.slice(0, seedLimit);

        // Normalize each raw artwork to our schema shape, and filter out
        // any items missing important fields.
        // The filter keeps only items with both `objectID` and `title`.
        // That avoids inserting malformed records into the DB.
        const cleanedArtworks = seedDataset
            .map(normaliseArtwork)
            .filter((artwork) => artwork.objectID && artwork.title);

        // Insert the cleaned documents into MongoDB using the Mongoose model.
        await Artwork.insertMany(cleanedArtworks);

        // Remember we've seeded so future calls skip this work.
        globalForMongo.mongoMemoryCache.seeded = true;

        console.log(`Seeded ${cleanedArtworks.length} artworks`);
    })();

    try {
        await globalForMongo.mongoMemoryCache.seedPromise;
    } finally {
        globalForMongo.mongoMemoryCache.seedPromise = null;
    }
}