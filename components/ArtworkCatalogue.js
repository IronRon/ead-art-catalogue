"use client";

import { useEffect, useState } from "react";
import ArtworkCard from "./ArtworkCard";
import SearchBar from "./SearchBar";
import ArtworkForm from "./ArtworkForm";
import AuthPanel from "./AuthPanel";
import PurchaseHistory from "./PurchaseHistory";
import Link from "next/link";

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
    const [pageSize, setPageSize] = useState(12);
    const [jumpPage, setJumpPage] = useState("1");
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

    const [currentUser, setCurrentUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [purchases, setPurchases] = useState([]);
    const [purchaseMessage, setPurchaseMessage] = useState("");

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
            const qLimit = overrides.limit ?? pageSize;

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
            params.set("limit", String(qLimit));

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

    async function loadCurrentUser() {
        try {
            const response = await fetch("/api/auth/me");

            if (!response.ok) {
                setCurrentUser(null);
                return;
            }

            const data = await response.json();
            setCurrentUser(data.user);
        } catch {
            setCurrentUser(null);
        } finally {
            setAuthLoading(false);
        }
    }

    async function loadPurchases() {
        try {
            const response = await fetch("/api/purchases/my");

            if (!response.ok) {
                setPurchases([]);
                return;
            }

            const data = await response.json();
            setPurchases(data.purchases || []);
        } catch {
            setPurchases([]);
        }
    }

    async function purchaseArtwork(artwork) {
        if (!currentUser) {
            setPurchaseMessage("Please login before purchasing artwork.");
            return;
        }

        try {
            setPurchaseMessage("");

            const response = await fetch("/api/purchases", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    artworkId: artwork._id,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to purchase artwork");
            }

            setPurchaseMessage(`Purchased "${artwork.title}" successfully.`);

            await loadCurrentUser();
            await loadPurchases();
        } catch (err) {
            setPurchaseMessage(err.message);
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            loadArtworks();
        }, 0);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, pageSize]);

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

    useEffect(() => {
        loadCurrentUser();
    }, []);

    useEffect(() => {
        if (currentUser) {
            loadPurchases();
        } else {
            setPurchases([]);
        }
    }, [currentUser]);

    function handleSearchSubmit(e) {
        e.preventDefault();
        setPage(1);
        setJumpPage("1");
        loadArtworks();
    }

    function startAdd() {
        setEditingArtwork(null);
        setShowForm(true);
    }

    function changePageSize(e) {
        const nextLimit = Number(e.target.value);
        setPageSize(nextLimit);
        setPage(1);
        setJumpPage("1");
    }

    function goToPage(nextPage) {
        const target = Math.min(Math.max(1, nextPage), totalPages || 1);
        setPage(target);
        setJumpPage(String(target));
    }

    function handleJumpToPage(e) {
        e.preventDefault();
        const parsed = Number(jumpPage);
        if (isNaN(parsed)) return;

        goToPage(parsed);
    }

    function clearFilters() {
        setSearch("");
        setDepartment("");
        setClassification("");
        setArtist("");
        setMinPrice("");
        setMaxPrice("");
        setPage(1);
        setJumpPage("1");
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
        <section className="relative min-h-screen px-4 py-8 sm:px-6">
            <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-[#cf6b46]/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#12303b]/15 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                <header className="glass-panel fade-rise mb-8 rounded-3xl p-6 sm:p-8">
                    <p className="inline-flex rounded-full border border-[#4f2f21] bg-[#22140f] px-3 py-1 text-xs font-semibold tracking-wide text-[#ffb894]">
                        CURATED COLLECTION
                    </p>
                    <h1 className="mt-4 text-4xl font-semibold text-[#edf3f7] sm:text-5xl">
                        MoMA Art Catalogue
                    </h1>
                    <p className="mt-3 max-w-3xl text-[#b6c2c9]">
                        Explore, filter, and manage artwork records in a gallery-inspired
                        interface designed for fast discovery and smooth editing.
                    </p>
                    <div className="mt-5">
                        <Link
                            href="/about"
                            className="inline-flex rounded-xl border border-[#4f2f21] bg-[#22140f] px-4 py-2 font-semibold text-[#ffb894] transition hover:bg-[#2d1a12]"
                        >
                            About this page
                        </Link>
                    </div>
                </header>

                {/* Top area: header + search */}
                <div className="mb-8">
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
                </div>

                {/* Main layout: left sidebar (auth + purchases) and right content (artworks) */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
                    <aside className="order-2 lg:order-1">
                        {authLoading ? (
                            <p className="glass-panel mb-6 rounded-2xl p-4 text-[#d1dbe1]">Checking login status...</p>
                        ) : (
                            <AuthPanel currentUser={currentUser} onAuthChange={setCurrentUser} />
                        )}

                        {purchaseMessage && (
                            <p className="mb-6 rounded-2xl border border-[#24313a] bg-[#0d1217] p-4 text-[#d1dbe1]">
                                {purchaseMessage}
                            </p>
                        )}

                        {currentUser && <PurchaseHistory purchases={purchases} />}
                    </aside>

                    <main className="order-1 lg:order-2">

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-2">
                                {(search || department || classification || artist || minPrice || maxPrice) && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        {search && <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1 text-sm text-[#c8d2d8]">Search: {search}</span>}
                                        {department && <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1 text-sm text-[#c8d2d8]">Department: {department}</span>}
                                        {classification && <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1 text-sm text-[#c8d2d8]">Classification: {classification}</span>}
                                        {artist && <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1 text-sm text-[#c8d2d8]">Artist: {artist}</span>}
                                        {(minPrice !== "" || maxPrice !== "") && (
                                            <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1 text-sm text-[#c8d2d8]">Price: {minPrice || "0"} - {maxPrice || "∞"}</span>
                                        )}
                                        <button
                                            onClick={clearFilters}
                                            className="ml-1 rounded-full bg-[#cf6b46] px-3 py-1 text-sm font-medium text-white transition hover:bg-[#b95f3d]"
                                        >
                                            Clear filters
                                        </button>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={startAdd}
                                className="rounded-xl bg-[#cf6b46] px-4 py-2 font-semibold text-white transition hover:bg-[#b95f3d]"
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
                            <p className="glass-panel mt-8 rounded-2xl p-4 text-[#d1dbe1]">Loading artworks...</p>
                        )}

                        {error && (
                            <p className="mt-8 rounded-2xl border border-[#64312a] bg-[#2a1412] p-4 text-[#ffb1a6]">
                                {error}
                            </p>
                        )}

                        {!loading && !error && artworks.length === 0 && (
                            <p className="glass-panel mt-8 rounded-2xl p-6 text-[#d1dbe1]">No artworks found.</p>
                        )}

                        {!loading && !error && artworks.length > 0 && (
                            <>
                                <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
                                    {artworks.map((artwork, index) => (
                                        <ArtworkCard
                                            key={artwork.objectID ?? artwork._id}
                                            artwork={{ ...artwork, _delay: `${index * 70}ms` }}
                                            currentUser={currentUser}
                                            onPurchase={purchaseArtwork}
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
                                        onClick={() => goToPage(page - 1)}
                                        disabled={page === 1}
                                        className="rounded-xl bg-[#d76e49] px-4 py-2 font-medium text-white transition hover:bg-[#c25f3a] disabled:cursor-not-allowed disabled:bg-[#5d6670]"
                                    >
                                        Previous
                                    </button>

                                    <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-4 py-2 text-[#d1dbe1]">
                                        Page {page} of {totalPages}
                                    </span>

                                    <button
                                        onClick={() => goToPage(page + 1)}
                                        disabled={page === totalPages}
                                        className="rounded-xl bg-[#d76e49] px-4 py-2 font-medium text-white transition hover:bg-[#c25f3a] disabled:cursor-not-allowed disabled:bg-[#5d6670]"
                                    >
                                        Next
                                    </button>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                                    <label className="text-sm text-[#b6c2c9]" htmlFor="page-size">
                                        Per page
                                    </label>
                                    <select
                                        id="page-size"
                                        value={pageSize}
                                        onChange={changePageSize}
                                        className="dark-control rounded-xl px-3 py-1.5"
                                    >
                                        {[10, 12, 15, 20, 50].map((size) => (
                                            <option key={size} value={size}>{size}</option>
                                        ))}
                                    </select>

                                    <form onSubmit={handleJumpToPage} className="flex items-center gap-2">
                                        <label className="text-sm text-[#b6c2c9]" htmlFor="jump-page">
                                            Jump to
                                        </label>
                                        <input
                                            id="jump-page"
                                            type="number"
                                            min="1"
                                            max={totalPages}
                                            value={jumpPage}
                                            onChange={(e) => setJumpPage(e.target.value)}
                                            className="dark-control w-20 rounded-xl px-2 py-1.5"
                                        />
                                        <button
                                            type="submit"
                                            className="rounded-xl bg-[#cf6b46] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#b95f3d]"
                                        >
                                            Go
                                        </button>
                                    </form>
                                </div>
                            </>
                        )}
                    </main>
                </div>
            </div>
        </section>
    );
}