## MoMA Art Catalogue

A Next.js application for browsing, filtering, sorting, and managing artwork records from the MoMA dataset. The app uses a MongoDB in-memory server for local development, so you do not need a separate database installation to run it.

## Features

- Browse artwork cards with images, metadata, and links to the original MoMA record.
- Search by title, artist, medium, or artwork ID.
- Filter by department, classification, artist, and price range.
- Sort by ID, title, artist, or price.
- Choose the page size and jump directly to any page.
- Add, edit, and delete artworks through modal dialogs.
 - User authentication (signup/login) with session cookie for protected actions.
 - Purchase artworks and view personal purchase history.

## How It Works

The app loads a curated subset of the MoMA dataset into an in-memory MongoDB instance on first use. The frontend then calls REST endpoints under `/api/artworks` to fetch paginated, filtered, and sorted artwork data.

The main catalogue page layout was updated to a two-column design: a left sidebar contains authentication and purchase widgets, while the main column displays the header, search controls, and the artwork grid (three cards per row on medium+ screens).

The search and filter UI lives in the catalogue page. When you submit a query or change pagination controls, the app sends the current search/filter/sort state to the backend. The backend applies the query parameters, returns matching records, and the UI renders them as responsive cards.

## Architecture

![Diagram](EAD_Diagram.png)


## Technology Stack

- Next.js 16 App Router
- React 19
- MongoDB with Mongoose
- mongodb-memory-server for local development
- Tailwind CSS v4
- ESLint for linting

Additional runtime helpers:
- `bcryptjs` and `jsonwebtoken` are used for password hashing and issuing JWTs for local auth flows.

## Prerequisites

- Node.js 18 or newer
- npm

## Installation

1. Clone the repository.
2. Open the project folder:

```bash
cd ead-art-catalogue
```

3. Install dependencies:

```bash
npm install
```

## Configuration

No external database configuration is required for local development. The app starts an in-memory MongoDB server automatically the first time an API route needs data.

If you want to customize the app, the most important files are:

- [app/api/artworks/route.js](app/api/artworks/route.js)
- [app/api/artworks/[id]/route.js](app/api/artworks/[id]/route.js)
- [lib/db.js](lib/db.js)
- [models/Artwork.js](models/Artwork.js)

## Running the Application

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

If you want predictable JWT tokens during local testing, set `JWT_SECRET` in your environment before starting the server. Example (PowerShell):

```powershell
$env:JWT_SECRET="local_secret"; npm run dev
```

To test with the full MoMA dataset instead of the default 200-item seed, set `ARTWORK_SEED_LIMIT=full` before starting the dev server. Restart the server after changing it so the in-memory database is recreated with the new seed size.

## Other Commands

Run linting:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## API Overview

Artwork endpoints:
- `GET /api/artworks` returns paginated artwork data and supports search, filters, sorting, and page size.
- `POST /api/artworks` creates a new artwork.
- `GET /api/artworks/:id` returns one artwork.
- `PUT /api/artworks/:id` updates one artwork.
- `DELETE /api/artworks/:id` removes one artwork.
- `GET /api/artworks/filters` returns global department, classification, and artist options.

User endpoints:
- `POST /api/auth/signup` creates a new user with `{ name, email, password }`.
- `POST /api/auth/login` logs a user in and sets an httpOnly `token` cookie.
- `GET /api/auth/me` returns the current authenticated user, or `401` when no user is logged in.
- `POST /api/auth/logout` clears the auth cookie.

Purchase endpoints:
- `POST /api/purchases` purchases an artwork for the logged-in user with `{ artworkId }`.
- `GET /api/purchases/my` returns the logged-in user's purchase history.

## Notes

- Artwork records are seeded from [data/Artworks.json](data/Artworks.json).
- Artwork records use two identifiers: `objectID` (the MoMA collection ID, a number) for API endpoints like GET/PUT/DELETE `/api/artworks/:id`, and `_id` (MongoDB ObjectId) used internally. The `artworkId` parameter for purchases uses the MongoDB `_id`.
- The app uses pagination with a default page size of 12 items. Users can adjust it via the page size control (5-50 range).
- Images are rendered directly from artwork URLs, so loading speed depends on the remote source.

### Quick curl examples (useful for testing locally)

- Signup (create a test user):

```bash
curl -i -X POST http://localhost:3000/api/auth/signup \
	-H "Content-Type: application/json" \
	-d '{"name":"Ronak","email":"ronak@test.com","password":"password123"}'
```

- Login and save cookie jar:

```bash
curl -i -c cookies.txt -X POST http://localhost:3000/api/auth/login \
	-H "Content-Type: application/json" \
	-d '{"email":"ronak@test.com","password":"password123"}'
```

- List artworks (public):

```bash
curl -i http://localhost:3000/api/artworks
```

- Purchase an artwork (authenticated) — replace PASTE_ID with the artwork `_id` from the artworks response:

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/purchases \
	-H "Content-Type: application/json" \
	-d '{"artworkId":"PASTE_ID"}'
```

- View your purchases (authenticated):

```bash
curl -i -b cookies.txt http://localhost:3000/api/purchases/my
```

- Check current user (authenticated):

```bash
curl -i -b cookies.txt http://localhost:3000/api/auth/me
```

Notes:
- The app uses an in-memory MongoDB; created users and purchases persist only while the dev server runs.
- Use the cookie jar (`-c` to save, `-b` to send) when testing endpoints that rely on the `token` cookie.

