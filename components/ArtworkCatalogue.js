"use client";

import { useEffect, useState } from "react";
import ArtworkCard from "./ArtworkCard";
import SearchBar from "./SearchBar";
import ArtworkForm from "./ArtworkForm";

export default function ArtworkCatalogue() {
    const [artworks, setArtworks] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingArtwork, setEditingArtwork] = useState(null);

    async function loadArtworks() {
        try {
            setLoading(true);
            setError("");

            const url = `/api/artworks?search=${encodeURIComponent(
                search
            )}&page=${page}&limit=12`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Failed to load artworks");
            }

            const data = await response.json();

            setArtworks(data.artworks || []);
            setTotalPages(data.totalPages || 1);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadArtworks();
    }, [page]);

    function handleSearchSubmit(e) {
        e.preventDefault();
        setPage(1);
        loadArtworks();
    }

    function startAdd() {
        setEditingArtwork(null);
        setShowForm(true);
    }

    function startEdit(artwork) {
        setEditingArtwork(artwork);
        setShowForm(true);
    }

    function cancelForm() {
        setEditingArtwork(null);
        setShowForm(false);
    }

    async function saveArtwork(payload) {
        try {
            setError("");

            const isEditing = editingArtwork !== null;

            const url = isEditing
                ? `/api/artworks/${editingArtwork.objectID}`
                : "/api/artworks";

            const method = isEditing ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errMsg = isEditing ? "Failed to update artwork" : "Failed to add artwork";
                setError(errMsg);
                throw new Error(errMsg);
            }

            setShowForm(false);
            setEditingArtwork(null);
            loadArtworks();
        } catch (err) {
            setError(err.message);
            throw err;  // Rethrow so form can catch and display error
        }
    }

    return (
        <section className="min-h-screen bg-gray-100 px-6 py-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">
                        MoMA Art Catalogue
                    </h1>
                    <p className="mt-2 text-gray-600">
                        Browse artwork records stored in MongoDB and served through a
                        Next.js REST API.
                    </p>
                </header>

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    onSubmit={handleSearchSubmit}
                />

                <button
                    onClick={startAdd}
                    className="mt-6 rounded bg-green-700 px-4 py-2 text-white"
                >
                    Add New Artwork
                </button>

                {showForm && (
                    <ArtworkForm
                        mode={editingArtwork ? "edit" : "add"}
                        initialData={editingArtwork}
                        onSubmit={saveArtwork}
                        onCancel={cancelForm}
                    />
                )}

                {loading && (
                    <p className="mt-8 text-gray-700">Loading artworks...</p>
                )}

                {error && (
                    <p className="mt-8 rounded bg-red-100 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && artworks.length === 0 && (
                    <p className="mt-8 text-gray-700">No artworks found.</p>
                )}

                {!loading && !error && artworks.length > 0 && (
                    <>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {artworks.map((artwork) => (
                                <ArtworkCard
                                    key={artwork.objectID ?? artwork._id}
                                    artwork={artwork}
                                    onEdit={startEdit}
                                    onDelete={(id) => {
                                        // Optimistically remove the item from UI
                                        setArtworks((current) =>
                                            current.filter((a) => String(a.objectID) !== String(id))
                                        );

                                        // Refresh the current page from server so the page is refilled
                                        // (fetches the next item if available). This is a light-weight
                                        // API call and avoids a full browser reload.
                                        loadArtworks();
                                    }}
                                />
                            ))}
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-4">
                            <button
                                onClick={() => setPage((current) => Math.max(current - 1, 1))}
                                disabled={page === 1}
                                className="rounded bg-gray-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-400"
                            >
                                Previous
                            </button>

                            <span className="text-gray-700">
                                Page {page} of {totalPages}
                            </span>

                            <button
                                onClick={() =>
                                    setPage((current) => Math.min(current + 1, totalPages))
                                }
                                disabled={page === totalPages}
                                className="rounded bg-gray-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-400"
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}