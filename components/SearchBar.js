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
        <form onSubmit={onSubmit} className="glass-panel mt-6 space-y-3 rounded-2xl p-4 fade-rise">
            <div className="flex flex-wrap gap-3">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title, artist, medium, or ID..."
                    className="dark-control min-w-64 flex-1 rounded-xl px-4 py-2.5 shadow-sm outline-none transition focus:border-[#cf6b46] focus:ring-2 focus:ring-[#cf6b46]/20"
                />

                <button
                    type="submit"
                    className="rounded-xl bg-[#cf6b46] px-5 py-2.5 font-semibold text-white transition hover:bg-[#b95f3d]"
                >
                    Search
                </button>
            </div>

            <div className="flex flex-wrap gap-3">
                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="dark-control rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                >
                    <option value="">All Departments</option>
                    {departments.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>

                <select
                    value={classification}
                    onChange={(e) => setClassification(e.target.value)}
                    className="dark-control rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                >
                    <option value="">All Classifications</option>
                    {classifications.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>

                <select
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    className="dark-control rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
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
                    className="dark-control w-28 rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                />

                <input
                    type="number"
                    value={maxPrice ?? ""}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max price"
                    className="dark-control w-28 rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                />

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="dark-control rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                >
                    <option value="objectID">Sort by ID</option>
                    <option value="title">Sort by Title</option>
                    <option value="artists">Sort by Artist</option>
                    <option value="price">Sort by Price</option>
                </select>

                <select
                    value={sortDir}
                    onChange={(e) => setSortDir(e.target.value)}
                    className="dark-control rounded-xl px-3 py-2 outline-none transition focus:border-[#cf6b46]"
                >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>
            </div>
        </form>
    );
}