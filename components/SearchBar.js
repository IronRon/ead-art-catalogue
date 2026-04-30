export default function SearchBar({
    search,
    setSearch,
    onSubmit,
    department,
    setDepartment,
    classification,
    setClassification,
    artist,
    setArtist,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,
    departments = [],
    classifications = [],
    artists = [],
}) {
    return (
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
            <div className="flex gap-3">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title, artist, medium, or ID..."
                    className="flex-1 rounded border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-gray-900 focus:outline-none"
                />

                <button
                    type="submit"
                    className="rounded bg-gray-900 px-5 py-2 font-medium text-white hover:bg-gray-700"
                >
                    Search
                </button>
            </div>

            <div className="flex gap-3 flex-wrap">
                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="rounded border border-gray-300 px-3 py-2 text-gray-900"
                >
                    <option value="">All Departments</option>
                    {departments.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>

                <select
                    value={classification}
                    onChange={(e) => setClassification(e.target.value)}
                    className="rounded border border-gray-300 px-3 py-2 text-gray-900"
                >
                    <option value="">All Classifications</option>
                    {classifications.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>

                <select
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    className="rounded border border-gray-300 px-3 py-2 text-gray-900"
                >
                    <option value="">All Artists</option>
                    {artists.map((a) => (
                        <option key={a} value={a}>{a}</option>
                    ))}
                </select>

                <input
                    type="number"
                    value={minPrice ?? ""}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min price"
                    className="w-28 rounded border border-gray-300 px-3 py-2 text-gray-900"
                />

                <input
                    type="number"
                    value={maxPrice ?? ""}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max price"
                    className="w-28 rounded border border-gray-300 px-3 py-2 text-gray-900"
                />

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded border border-gray-300 px-3 py-2 text-gray-900"
                >
                    <option value="objectID">Sort by ID</option>
                    <option value="title">Sort by Title</option>
                    <option value="artists">Sort by Artist</option>
                    <option value="price">Sort by Price</option>
                </select>

                <select
                    value={sortDir}
                    onChange={(e) => setSortDir(e.target.value)}
                    className="rounded border border-gray-300 px-3 py-2 text-gray-900"
                >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>
            </div>
        </form>
    );
}