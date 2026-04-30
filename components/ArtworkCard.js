export default function ArtworkCard({ artwork }) {
  const artistText =
    artwork.artists && artwork.artists.length > 0
      ? artwork.artists.join(", ")
      : "Unknown artist";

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
      </div>
    </article>
  );
}