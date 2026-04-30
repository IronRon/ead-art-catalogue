import mongoose from "mongoose";

const ArtworkSchema = new mongoose.Schema(
  {
    objectID: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      default: "Untitled",
    },

    artists: [String],
    constituentIDs: [Number],
    artistBios: [String],
    nationalities: [String],
    beginDates: [Number],
    endDates: [Number],
    genders: [String],

    date: String,
    medium: String,
    dimensions: String,
    creditLine: String,
    accessionNumber: String,
    classification: {
      type: String,
      index: true,
    },
    department: {
      type: String,
      index: true,
    },
    dateAcquired: String,
    cataloged: String,
    url: String,
    imageURL: String,
    onView: String,

    heightCm: Number,
    widthCm: Number,

    // Extra fields you can use later for higher marks
    price: {
      type: Number,
      default: 0,
    },
    purchasedCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Artwork ||
  mongoose.model("Artwork", ArtworkSchema);