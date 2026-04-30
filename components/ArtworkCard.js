"use client";

import { useState } from "react";

export default function ArtworkCard({ artwork, currentUser, onPurchase, onEdit, onDelete }) {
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
        <article
            className="dark-surface group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_55px_-28px_rgba(0,0,0,0.8)] stagger-card"
            style={{ animationDelay: artwork._delay || "0ms" }}
        >
            <div className="relative h-56 bg-[#111820]">
                {artwork.imageURL ? (
                    <img
                        src={artwork.imageURL}
                        alt={artwork.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#9aa7b1]">
                        No image available
                    </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070a0d]/75 to-transparent" />
            </div>

            <div className="p-5">
                <h2 className="line-clamp-2 text-xl font-semibold text-[#edf3f7]">
                    {artwork.title}
                </h2>

                <p className="mt-1 text-sm text-[#9aa7b1]">{artistText}</p>

                <div className="mt-4 space-y-1 text-sm text-[#c8d2d8]">
                    <p>
                        <span className="font-semibold text-[#edf3f7]">Date:</span>{" "}
                        {artwork.date || "Unknown"}
                    </p>

                    <p>
                        <span className="font-semibold text-[#edf3f7]">Department:</span>{" "}
                        {artwork.department || "N/A"}
                    </p>

                    <p>
                        <span className="font-semibold text-[#edf3f7]">Classification:</span>{" "}
                        {artwork.classification || "N/A"}
                    </p>

                    <p>
                        <span className="font-semibold text-[#edf3f7]">Price:</span>{" "}
                        €{artwork.price || 0}
                    </p>
                </div>

                {artwork.url && (
                    <a
                        href={artwork.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block text-sm font-semibold text-[#f0a37d] transition hover:text-[#ffb894]"
                    >
                        View original MoMA record
                    </a>
                )}

                <div className="mt-4">
                    <div className="mt-4 flex gap-2">
                        <button
                            onClick={() => onPurchase(artwork)}
                            disabled={!currentUser}
                            className="rounded-xl bg-[#2f7d4f] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#25663f] disabled:cursor-not-allowed disabled:bg-[#5d6670]"
                        >
                            {currentUser ? "Purchase" : "Login to buy"}
                        </button>
                        <button
                            onClick={() => onEdit(artwork)}
                            className="rounded-xl bg-[#d76e49] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#c45f3b]"
                        >
                            Edit
                        </button>
                        <button
                            onClick={startConfirm}
                            className="rounded-xl bg-[#8c3631] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#742824]"
                        >
                            Delete
                        </button>
                    </div>

                    {/* Modal confirmation overlay */}
                    {confirming && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={cancelConfirm} />

                            <div
                                role="dialog"
                                aria-modal="true"
                                className="relative w-full max-w-sm rounded-2xl border border-[#2a3945] bg-[#0c1217] p-6 shadow-2xl"
                            >
                                <h3 className="text-xl font-semibold text-[#edf3f7]">
                                    Delete artwork
                                </h3>
                                <p className="mt-2 text-sm text-[#b3c0c8]">
                                    Are you sure you want to delete &quot;{artwork.title}&quot;? This
                                    action cannot be undone.
                                </p>

                                <div className="mt-4 flex items-center justify-end gap-2">
                                    <button
                                        onClick={cancelConfirm}
                                        disabled={deleting}
                                        className="rounded-xl border border-[#2a3945] bg-[#10171d] px-3 py-1.5 text-sm text-[#dbe5ea]"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={confirmDelete}
                                        disabled={deleting}
                                        className="rounded-xl bg-[#8c3631] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#742824] disabled:opacity-60"
                                    >
                                        {deleting ? "Deleting..." : "Delete"}
                                    </button>
                                </div>

                                {error && (
                                    <p className="mt-3 text-sm text-[#f29a8f]">{error}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}