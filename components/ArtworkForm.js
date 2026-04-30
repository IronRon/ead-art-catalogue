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
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={onCancel} />

            <form
                onSubmit={handleSubmit}
                className="relative z-10 mx-4 w-full max-w-2xl rounded bg-white p-6 shadow-lg max-h-[90vh] overflow-y-auto"
            >
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                    {mode === "edit" ? "Edit Artwork" : "Add New Artwork"}
                </h2>

                {/* Basic Information */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-gray-800">Basic Information</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Title *
                        </label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., Starry Night"
                            required
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Artists
                        </label>
                        <input
                            name="artistText"
                            value={formData.artistText}
                            onChange={handleChange}
                            placeholder="e.g., Vincent van Gogh, Pablo Picasso (separate with commas)"
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Date
                        </label>
                        <input
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g., 1889"
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Artwork Details */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-gray-800">Artwork Details</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Medium
                        </label>
                        <input
                            name="medium"
                            value={formData.medium}
                            onChange={handleChange}
                            placeholder="e.g., Oil on canvas"
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Department
                            </label>
                            <input
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="e.g., Painting"
                                className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Classification
                            </label>
                            <input
                                name="classification"
                                value={formData.classification}
                                onChange={handleChange}
                                placeholder="e.g., Modern Art"
                                className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* URLs */}
                <div className="mb-6">
                    <h3 className="mb-3 text-lg font-semibold text-gray-800">Links</h3>

                    <div className="mb-4">
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Image URL
                        </label>
                        <input
                            name="imageURL"
                            value={formData.imageURL}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">
                            Original Record URL
                        </label>
                        <input
                            name="url"
                            value={formData.url}
                            onChange={handleChange}
                            placeholder="https://www.moma.org/collection/..."
                            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                    </div>
                </div>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</p>
                )}

                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="rounded bg-gray-500 px-4 py-2 text-white disabled:opacity-60 hover:bg-gray-600"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-60 hover:bg-green-800"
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