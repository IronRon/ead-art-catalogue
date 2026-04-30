import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        artworkId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Artwork",
            required: true,
        },

        artworkObjectID: {
            type: Number,
            required: true,
        },

        artworkTitle: {
            type: String,
            required: true,
        },

        artistName: {
            type: String,
            default: "Unknown artist",
        },

        imageURL: {
            type: String,
            default: "",
        },

        pricePaid: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Purchase ||
    mongoose.model("Purchase", purchaseSchema);