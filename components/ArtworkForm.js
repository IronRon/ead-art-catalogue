"use client";

import { useState } from "react";

export default function ArtworkForm({ mode, initialData, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        artistText: initialData?.artists?.join(", ") || "",
        date: initialData?.date || "",
        medium: initialData?.medium || "",
        department: initialData?.department || "",
        classification: initialData?.classification || "",
        price: initialData?.price !== undefined && initialData?.price !== null ? String(initialData.price) : "",
        imageURL: initialData?.imageURL || "",
        url: initialData?.url || "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const payload = {
            title: formData.title,
            artists: formData.artistText
                .split(",")
                .map((artist) => artist.trim())
                .filter((artist) => artist !== ""),
            date: formData.date,
            medium: formData.medium,
            department: formData.department,
            classification: formData.classification,
            price: formData.price === "" ? 0 : Number(formData.price),
            imageURL: formData.imageURL,
            url: formData.url,
        };

        try {
            await onSubmit(payload);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onCancel} />

            <form
                onSubmit={handleSubmit}
                className="dark-surface relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6"
            >
                <h2 className="mb-6 text-3xl font-semibold text-[#edf3f7]">
                    {mode === "edit" ? "Edit Artwork" : "Add New Artwork"}
                </h2>

                {/* Basic Information */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-[#d7e0e6]">Basic Information</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Title *
                        </label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., Starry Night"
                            required
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Artists
                        </label>
                        <input
                            name="artistText"
                            value={formData.artistText}
                            onChange={handleChange}
                            placeholder="e.g., Vincent van Gogh, Pablo Picasso (separate with commas)"
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Date
                        </label>
                        <input
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g., 1889"
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>
                </div>

                {/* Artwork Details */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-[#d7e0e6]">Artwork Details</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Medium
                        </label>
                        <input
                            name="medium"
                            value={formData.medium}
                            onChange={handleChange}
                            placeholder="e.g., Oil on canvas"
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                                Department
                            </label>
                            <input
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="e.g., Painting"
                                className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                                Classification
                            </label>
                            <input
                                name="classification"
                                value={formData.classification}
                                onChange={handleChange}
                                placeholder="e.g., Modern Art"
                                className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                                Price
                            </label>
                            <input
                                name="price"
                                type="number"
                                min="0"
                                step="1"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="e.g., 1500"
                                className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                            />
                        </div>
                    </div>
                </div>

                {/* URLs */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-[#d7e0e6]">Links</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Image URL
                        </label>
                        <input
                            name="imageURL"
                            value={formData.imageURL}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-[#d7e0e6]">
                            Original Record URL
                        </label>
                        <input
                            name="url"
                            value={formData.url}
                            onChange={handleChange}
                            placeholder="https://www.moma.org/collection/..."
                            className="dark-control w-full rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                        />
                    </div>
                </div>

                {error && (
                    <p className="mb-4 rounded-xl border border-[#64312a] bg-[#2a1412] p-3 text-sm text-[#ffb1a6]">{error}</p>
                )}

                <div className="flex justify-end gap-3 border-t border-[#24313a] pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="rounded-xl border border-[#2a3945] bg-[#10171d] px-4 py-2 font-medium text-[#dbe5ea] transition hover:bg-[#151e25] disabled:opacity-60"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-[#cf6b46] px-4 py-2 font-semibold text-white transition hover:bg-[#b95f3d] disabled:opacity-60"
                    >
                        {loading
                            ? mode === "edit"
                                ? "Saving..."
                                : "Adding..."
                            : mode === "edit"
                                ? "Save Changes"
                                : "Add Artwork"}
                    </button>
                </div>
            </form>
        </div>
    );
}