export default function PurchaseHistory({ purchases }) {
    if (!purchases || purchases.length === 0) {
        return (
            <section className="glass-panel mb-8 rounded-3xl p-5">
                <h2 className="text-2xl font-semibold text-[#edf3f7]">
                    Purchase History
                </h2>
                <p className="mt-2 text-[#b6c2c9]">
                    No purchases yet.
                </p>
            </section>
        );
    }

    return (
        <section className="glass-panel mb-8 rounded-3xl p-5">
            <h2 className="text-2xl font-semibold text-[#edf3f7]">
                Purchase History
            </h2>

            <div className="mt-4 space-y-3">
                {purchases.map((purchase) => (
                    <div
                        key={purchase._id}
                        className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4"
                    >
                        <h3 className="font-semibold text-[#edf3f7]">
                            {purchase.artworkTitle}
                        </h3>

                        <p className="text-sm text-[#9aa7b1]">
                            {purchase.artistName}
                        </p>

                        <p className="mt-2 text-sm text-[#c8d2d8]">
                            Paid: €{purchase.pricePaid}
                        </p>

                        <p className="text-xs text-[#7f8c95]">
                            Purchased:{" "}
                            {new Date(purchase.createdAt).toLocaleString()}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}