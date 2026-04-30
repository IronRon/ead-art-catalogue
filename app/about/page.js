import Link from "next/link";

export const metadata = {
    title: "About this page | MoMA Art Catalogue",
    description: "Explanation of the MoMA artwork catalogue application",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-6xl">
                <header className="glass-panel mb-8 rounded-3xl p-6 sm:p-8">
                    <Link
                        href="/"
                        className="inline-flex rounded-xl bg-[#cf6b46] px-4 py-2 font-semibold text-white transition hover:bg-[#b95f3d]"
                    >
                        Back to catalogue
                    </Link>

                    <p className="mt-6 inline-flex rounded-full border border-[#4f2f21] bg-[#22140f] px-3 py-1 text-xs font-semibold tracking-wide text-[#ffb894]">
                        ABOUT THIS PAGE
                    </p>

                    <h1 className="mt-4 text-4xl font-semibold text-[#edf3f7] sm:text-5xl">
                        About the MoMA Art Catalogue Application
                    </h1>

                    <p className="mt-4 max-w-3xl text-[#b6c2c9]">
                        This page explains how the application works, the technologies used to build it,
                        the main limitations of the implementation, and alternative approaches that could
                        have been used.
                    </p>
                </header>

                <section className="glass-panel mb-8 rounded-3xl p-6">
                    <h2 className="text-2xl font-semibold text-[#edf3f7]">
                        How the Application Works
                    </h2>

                    <p className="mt-3 text-[#c8d2d8]">
                        This application is an online artwork catalogue based on the MoMA artwork dataset.
                        The user interacts with a frontend catalogue page where they can browse artworks,
                        search the collection, filter by fields such as department, classification, artist
                        and price, and sort or paginate through the results.
                    </p>

                    <p className="mt-3 text-[#c8d2d8]">
                        The frontend sends HTTP requests to backend API routes. These routes handle the
                        main REST operations: creating artwork records, reading artwork records, updating
                        existing artwork records, and deleting artwork records. The data is stored in
                        MongoDB using Mongoose models.
                    </p>

                    <p className="mt-3 text-[#c8d2d8]">
                        The application also includes user accounts and purchase records. A user can sign up,
                        log in, and purchase artworks. When a purchase is made, a purchase record is stored
                        and linked to the user. The user profile can then show information such as their name,
                        email, number of purchases, and total amount spent.
                    </p>

                    <p className="mt-3 text-[#c8d2d8]">
                        Artworks are paginated to improve performance—only the requested page is sent from the server.
                        Search queries use case-insensitive regex matching on multiple fields (title, artists, medium).
                        Price filtering uses MongoDB range queries. All user authentication tokens are stored in secure
                        httpOnly cookies to prevent XSS attacks.
                    </p>

                    <div className="mt-6 rounded-3xl border border-[#24313a] bg-[#0d1217] p-5">
                        <h3 className="mb-4 text-lg font-semibold text-[#edf3f7]">
                            Architecture Overview
                        </h3>

                        <svg viewBox="0 0 800 400" className="w-full text-[#c8d2d8]" style={{ background: "#070a0d", borderRadius: "1rem" }}>
                            {/* Browser box */}
                            <rect x="30" y="20" width="280" height="150" fill="#0d1217" stroke="#24313a" strokeWidth="2" rx="8" />
                            <text x="170" y="50" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#edf3f7">Browser UI</text>
                            <rect x="50" y="65" width="110" height="40" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="105" y="92" textAnchor="middle" fontSize="12" fill="#c8d2d8">Search & Filter</text>
                            <rect x="180" y="65" width="110" height="40" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="235" y="92" textAnchor="middle" fontSize="12" fill="#c8d2d8">Grid & Cards</text>
                            <rect x="50" y="115" width="110" height="40" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="105" y="142" textAnchor="middle" fontSize="12" fill="#c8d2d8">Auth & Purchase</text>
                            <rect x="180" y="115" width="110" height="40" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="235" y="142" textAnchor="middle" fontSize="12" fill="#c8d2d8">React Components</text>

                            {/* API box */}
                            <rect x="370" y="20" width="220" height="150" fill="#0d1217" stroke="#24313a" strokeWidth="2" rx="8" />
                            <text x="480" y="50" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#edf3f7">REST API Routes</text>
                            <text x="380" y="80" fontSize="12" fill="#b6c2c9">GET/POST /api/artworks</text>
                            <text x="380" y="100" fontSize="12" fill="#b6c2c9">GET/PUT/DELETE /api/artworks/:id</text>
                            <text x="380" y="120" fontSize="12" fill="#b6c2c9">POST /api/auth/signup, login</text>
                            <text x="380" y="140" fontSize="12" fill="#b6c2c9">GET /api/auth/me</text>
                            <text x="380" y="160" fontSize="12" fill="#b6c2c9">POST/GET /api/purchases</text>

                            {/* Database box */}
                            <rect x="650" y="20" width="130" height="150" fill="#0d1217" stroke="#24313a" strokeWidth="2" rx="8" />
                            <text x="715" y="50" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#edf3f7">MongoDB</text>
                            <rect x="665" y="65" width="100" height="30" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="715" y="85" textAnchor="middle" fontSize="12" fill="#c8d2d8">Artworks</text>
                            <rect x="665" y="105" width="100" height="30" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="715" y="125" textAnchor="middle" fontSize="12" fill="#c8d2d8">Users</text>
                            <rect x="665" y="145" width="100" height="30" fill="#101820" stroke="#2a3944" strokeWidth="1" rx="4" />
                            <text x="715" y="165" textAnchor="middle" fontSize="12" fill="#c8d2d8">Purchases</text>

                            {/* Arrows */}
                            <path d="M 310 95 L 370 95" stroke="#cf6b46" strokeWidth="2" markerEnd="url(#arrowhead)" />
                            <path d="M 590 95 L 650 95" stroke="#cf6b46" strokeWidth="2" markerEnd="url(#arrowhead)" />

                            {/* Title */}
                            <text x="400" y="240" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#edf3f7">Data Flow</text>

                            {/* User actions */}
                            <text x="50" y="280" fontSize="12" fill="#b6c2c9">1. User searches, filters, sorts artwork data</text>
                            <text x="50" y="300" fontSize="12" fill="#b6c2c9">2. React sends HTTP GET to /api/artworks with query params</text>
                            <text x="50" y="320" fontSize="12" fill="#b6c2c9">3. API validates filters, queries MongoDB with indexes</text>
                            <text x="50" y="340" fontSize="12" fill="#b6c2c9">4. MongoDB returns paginated results (default: 20 per page)</text>
                            <text x="50" y="360" fontSize="12" fill="#b6c2c9">5. UI renders artwork cards with images from external CDN links</text>

                            {/* Arrow marker definition */}
                            <defs>
                                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                    <polygon points="0 0, 10 3, 0 6" fill="#cf6b46" />
                                </marker>
                            </defs>
                        </svg>
                    </div>

                    <div className="mt-6 rounded-3xl border border-[#24313a] bg-[#0d1217] p-5">
                        <h3 className="mb-4 text-lg font-semibold text-[#edf3f7]">
                            Data Model Diagram
                        </h3>

                        <img 
                            src="/EAD_Diagram.png" 
                            alt="EAD Data Model Diagram" 
                            className="w-full rounded-xl border border-[#2a3944]"
                        />
                    </div>
                </section>

                <section className="glass-panel mb-8 rounded-3xl p-6">
                    <h2 className="text-2xl font-semibold text-[#edf3f7]">
                        Technologies Used
                    </h2>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">Next.js</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                Next.js was used as the main framework. It provides routing, frontend pages,
                                and backend API routes in the same project. This made it suitable for building
                                both the catalogue interface and the REST endpoints.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">React</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                React was used to build the interactive user interface. Components such as
                                artwork cards, search controls, forms, authentication panels and purchase
                                history sections make the frontend easier to organise and maintain.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">MongoDB</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                MongoDB was used to store artwork records, users and purchase records. Its
                                document-based structure works well with JSON data such as the MoMA artwork
                                catalogue.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">Mongoose</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                Mongoose was used to define schemas and models for the database. This helps
                                give structure to the MongoDB collections and makes it easier to validate and
                                query data from JavaScript.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">REST API Routes</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                REST-style endpoints were used for create, read, update and delete operations.
                                The frontend communicates with these endpoints using HTTP requests.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">JWT and Cookies</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                Authentication uses login and signup endpoints. A token stored in a cookie
                                allows the application to remember the logged-in user and link purchases to
                                the correct account.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">Tailwind CSS v4</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                Tailwind CSS was used to style the application. It helped create the dark theme,
                                responsive layout, spacing, buttons, cards and visual effects without writing a large
                                amount of custom CSS.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#24313a] bg-[#0d1217] p-4">
                            <h3 className="font-semibold text-[#edf3f7]">mongodb-memory-server</h3>
                            <p className="mt-2 text-sm text-[#c8d2d8]">
                                mongodb-memory-server was used to run MongoDB locally during development.
                                This avoids needing a full MongoDB installation. One weakness is that the data
                                can reset when the server restarts, so a real database would be better for production.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="glass-panel mb-8 rounded-3xl p-6">
                    <h2 className="text-2xl font-semibold text-[#edf3f7]">
                        Key Design Decisions
                    </h2>

                    <div className="mt-4 space-y-4 text-[#c8d2d8]">
                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">Server-Side Pagination</h3>
                            <p>
                                The application does not load every artwork at the same time. Instead,
                                it loads one page of results at a time. This makes the catalogue easier
                                to use when working with a large dataset.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">Search and Filtering</h3>
                            <p>
                                The user can search and filter artworks by fields such as title, artist,
                                department, classification and price. These filters are sent to the backend,
                                and MongoDB returns matching results.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">Database Indexes</h3>
                            <p>
                                Some commonly searched fields are indexed in MongoDB. This helps the database
                                find matching records more efficiently, especially when the dataset becomes larger.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">Reusable React Components</h3>
                            <p>
                                The frontend is divided into reusable components such as artwork cards,
                                search controls, forms, login panels and purchase history sections. This makes
                                the code easier to organise and update.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">User Accounts and Purchases</h3>
                            <p>
                                Users can create an account, log in, and record artwork purchases. Purchase
                                records are linked to the logged-in user, allowing the profile area to show
                                purchase history, number of purchases and total amount spent.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#edf3f7]">Authentication Cookies</h3>
                            <p>
                                After login, the application stores an authentication token in a cookie.
                                This allows the backend to recognise the logged-in user when they make
                                protected requests, such as purchasing an artwork.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="glass-panel mb-8 rounded-3xl p-6">
                    <h2 className="text-2xl font-semibold text-[#edf3f7]">
                        Main Limitations and Weaknesses
                    </h2>

                    <ul className="mt-4 space-y-3 text-[#c8d2d8]">
                        <li>
                            <strong className="text-[#edf3f7]">Development database:</strong>{" "}
                            If mongodb-memory-server is used, the data may reset when the server restarts.
                            This is useful for development but not ideal for a real production system.
                        </li>

                        <li>
                            <strong className="text-[#edf3f7]">No real payment system:</strong>{" "}
                            Purchases are recorded in the database, but the application does not connect to
                            a real payment provider such as Stripe or PayPal.
                        </li>

                        <li>
                            <strong className="text-[#edf3f7]">Simple user roles:</strong>{" "}
                            The application currently focuses on normal users. A stronger version could
                            separate admin users from customers so only admins can add, edit or delete artworks.
                        </li>

                        <li>
                            <strong className="text-[#edf3f7]">Limited security features:</strong>{" "}
                            The application includes basic authentication, but a production version would need
                            stronger validation, rate limiting, improved error handling and more complete
                            protection against common web attacks.
                        </li>

                        <li>
                            <strong className="text-[#edf3f7]">Large dataset performance:</strong>{" "}
                            The application supports searching and pagination, but very large datasets would
                            benefit from stronger indexing, caching and possibly server-side optimisation.
                        </li>
                    </ul>
                </section>

                <section className="glass-panel rounded-3xl p-6">
                    <h2 className="text-2xl font-semibold text-[#edf3f7]">
                        Alternative Approaches
                    </h2>

                    <div className="mt-4 space-y-4 text-[#c8d2d8]">
                        <p>
                            One alternative approach would have been to build a separate Express.js backend
                            and a separate React frontend. This would clearly separate the server and client,
                            but it would require more setup and configuration than keeping everything inside
                            a Next.js project.
                        </p>

                        <p>
                            Another alternative would have been to use MongoDB Atlas instead of a local or
                            memory-based MongoDB server. This would make the data more persistent and closer
                            to a real deployment, but it would also require cloud configuration.
                        </p>

                        <p>
                            The frontend could also have been built using Angular or Vue instead of React.
                            Angular would provide a more complete framework with more built-in structure,
                            while Vue could offer a simpler learning curve. React was chosen because it works
                            naturally with Next.js and supports reusable components.
                        </p>

                        <p>
                            Instead of using fetch requests, the project could have used Axios or a more
                            traditional AJAX approach. The built-in fetch function was enough for this
                            implementation because the API calls are straightforward.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}