export default function SearchBar({ search, setSearch, onSubmit }) {
    return (
        <form onSubmit={onSubmit} className="mt-6 flex gap-3">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, artist, or medium..."
                className="w-full rounded border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-gray-900 focus:outline-none"
            />

            <button
                type="submit"
                className="rounded bg-gray-900 px-5 py-2 font-medium text-white hover:bg-gray-700"
            >
                Search
            </button>
        </form>
    );
}