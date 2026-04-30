"use client";

import { useEffect, useState } from "react";
import ArtworkCard from "./ArtworkCard";
import SearchBar from "./SearchBar";
import ArtworkForm from "./ArtworkForm";

export default function ArtworkCatalogue() {
    const [artworks, setArtworks] = useState([]);
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [classification, setClassification] = useState("");
    const [artist, setArtist] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("objectID");
    const [sortDir, setSortDir] = useState("asc");
    const [filterOptions, setFilterOptions] = useState({
        departments: [],
        classifications: [],
        artists: [],
    });
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingArtwork, setEditingArtwork] = useState(null);

    async function loadArtworks(overrides = {}) {
        try {
            setLoading(true);
            setError("");

            const qSearch = overrides.search ?? search;
            const qDepartment = overrides.department ?? department;
            const qClassification = overrides.classification ?? classification;
            const qArtist = overrides.artist ?? artist;
            const qMinPrice = overrides.minPrice ?? minPrice;
            const qMaxPrice = overrides.maxPrice ?? maxPrice;
            const qSortBy = overrides.sortBy ?? sortBy;
            const qSortDir = overrides.sortDir ?? sortDir;
            const qPage = overrides.page ?? page;

            const params = new URLSearchParams();
            if (qSearch) params.set("search", qSearch);
            if (qDepartment) params.set("department", qDepartment);
            if (qClassification) params.set("classification", qClassification);
            if (qArtist) params.set("artist", qArtist);
            if (qMinPrice !== "" && qMinPrice !== null && qMinPrice !== undefined) params.set("minPrice", String(qMinPrice));
            if (qMaxPrice !== "" && qMaxPrice !== null && qMaxPrice !== undefined) params.set("maxPrice", String(qMaxPrice));
            if (qSortBy) params.set("sortBy", qSortBy);
            if (qSortDir) params.set("sortDir", qSortDir);
            params.set("page", String(qPage));
            params.set("limit", "12");

            const url = `/api/artworks?${params.toString()}`;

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
        const timer = setTimeout(() => {
            loadArtworks();
        }, 0);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    useEffect(() => {
        async function loadFilterOptions() {
            try {
                const response = await fetch("/api/artworks/filters");
                if (!response.ok) {
                    throw new Error("Failed to load filter options");
                }

                const data = await response.json();
                setFilterOptions({
                    departments: data.departments || [],
                    classifications: data.classifications || [],
                    artists: data.artists || [],
                });
            } catch {
                // Keep the UI usable with empty options if metadata call fails.
                setFilterOptions({ departments: [], classifications: [], artists: [] });
            }
        }

        loadFilterOptions();
    }, []);

    function handleSearchSubmit(e) {
        e.preventDefault();
        setPage(1);
        loadArtworks();
    }

    function startAdd() {
        setEditingArtwork(null);
        setShowForm(true);
    }

    function clearFilters() {
        setSearch("");
        setDepartment("");
        setClassification("");
        setArtist("");
        setMinPrice("");
        setMaxPrice("");
        setPage(1);
        // Fetch cleared results immediately
        loadArtworks({
            page: 1,
            search: "",
            department: "",
            classification: "",
            artist: "",
            minPrice: "",
            maxPrice: "",
        });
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
                        department={department}
                        setDepartment={setDepartment}
                        classification={classification}
                        setClassification={setClassification}
                        artist={artist}
                        setArtist={setArtist}
                        minPrice={minPrice}
                        setMinPrice={setMinPrice}
                        maxPrice={maxPrice}
                        setMaxPrice={setMaxPrice}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        sortDir={sortDir}
                        setSortDir={setSortDir}
                        departments={filterOptions.departments}
                        classifications={filterOptions.classifications}
                        artists={filterOptions.artists}
                    />

                <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        {(search || department || classification || artist || minPrice || maxPrice) && (
                            <div className="flex flex-wrap items-center gap-2">
                                {search && <span className="rounded bg-gray-200 px-2 py-1 text-sm">Search: {search}</span>}
                                {department && <span className="rounded bg-gray-200 px-2 py-1 text-sm">Department: {department}</span>}
                                {classification && <span className="rounded bg-gray-200 px-2 py-1 text-sm">Classification: {classification}</span>}
                                {artist && <span className="rounded bg-gray-200 px-2 py-1 text-sm">Artist: {artist}</span>}
                                {(minPrice !== "" || maxPrice !== "") && (
                                    <span className="rounded bg-gray-200 px-2 py-1 text-sm">Price: {minPrice || "0"} - {maxPrice || "∞"}</span>
                                )}
                                <button
                                    onClick={clearFilters}
                                    className="ml-2 rounded bg-gray-900 px-3 py-1 text-white text-sm"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={startAdd}
                        className="rounded bg-green-700 px-4 py-2 text-white"
                    >
                        Add New Artwork
                    </button>
                </div>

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