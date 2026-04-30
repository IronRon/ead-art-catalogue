"use client";

import { useState } from "react";

export default function ArtworkCard({ artwork, onEdit, onDelete }) {
    const artistText =
        artwork.artists && artwork.artists.length > 0
            ? artwork.artists.join(", ")
            : "Unknown artist";
    const [confirming, setConfirming] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    // Show inline confirmation UI instead of browser confirm().
    function startConfirm() {
        setConfirming(true);
        setError("");
    }

    function cancelConfirm() {
        setConfirming(false);
        setError("");
    }

    async function confirmDelete() {
        setDeleting(true);
        setError("");
        try {
            const res = await fetch(`/api/artworks/${artwork.objectID}`, {
                method: "DELETE",
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || res.statusText || "Delete failed");
            }

            // Tell parent to remove this artwork from state (no full reload).
            if (onDelete) onDelete(artwork.objectID);
        } catch (err) {
            setError(err.message);
        } finally {
            setDeleting(false);
            setConfirming(false);
        }
    }

    return (
        <article className="overflow-hidden rounded-xl bg-white shadow">
            <div className="h-56 bg-gray-200">
                {artwork.imageURL ? (
                    <img
                        src={artwork.imageURL}
                        alt={artwork.title}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">
                        No image available
                    </div>
                )}
            </div>

            <div className="p-4">
                <h2 className="line-clamp-2 text-lg font-semibold text-gray-900">
                    {artwork.title}
                </h2>

                <p className="mt-1 text-sm text-gray-600">{artistText}</p>

                <div className="mt-4 space-y-1 text-sm text-gray-700">
                    <p>
                        <span className="font-medium">Date:</span>{" "}
                        {artwork.date || "Unknown"}
                    </p>

                    <p>
                        <span className="font-medium">Department:</span>{" "}
                        {artwork.department || "N/A"}
                    </p>

                    <p>
                        <span className="font-medium">Classification:</span>{" "}
                        {artwork.classification || "N/A"}
                    </p>
                </div>

                {artwork.url && (
                    <a
                        href={artwork.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block text-sm font-medium text-blue-700 hover:underline"
                    >
                        View original MoMA record
                    </a>
                )}

                <div className="mt-4">
                    <div className="mt-4 flex gap-2">
                        <button
                            onClick={() => onEdit(artwork)}
                            className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
                        >
                            Edit
                        </button>
                        <button
                            onClick={startConfirm}
                            className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-500"
                        >
                            Delete
                        </button>
                    </div>

                    {/* Modal confirmation overlay */}
                    {confirming && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center">
                            <div className="absolute inset-0 bg-black/50" onClick={cancelConfirm} />

                            <div
                                role="dialog"
                                aria-modal="true"
                                className="relative mx-4 w-full max-w-sm rounded bg-white p-6 shadow-lg"
                            >
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Delete artwork
                                </h3>
                                <p className="mt-2 text-sm text-gray-700">
                                    Are you sure you want to delete &quot;{artwork.title}&quot;? This
                                    action cannot be undone.
                                </p>

                                <div className="mt-4 flex items-center justify-end gap-2">
                                    <button
                                        onClick={cancelConfirm}
                                        disabled={deleting}
                                        className="rounded bg-gray-200 px-3 py-1 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={confirmDelete}
                                        disabled={deleting}
                                        className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-500 disabled:opacity-60"
                                    >
                                        {deleting ? "Deleting..." : "Delete"}
                                    </button>
                                </div>

                                {error && (
                                    <p className="mt-3 text-sm text-red-600">{error}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}