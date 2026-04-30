## MoMA Art Catalogue

A Next.js application for browsing, filtering, sorting, and managing artwork records from the MoMA dataset. The app uses a MongoDB in-memory server for local development, so you do not need a separate database installation to run it.

## Features

- Browse artwork cards with images, metadata, and links to the original MoMA record.
- Search by title, artist, medium, or artwork ID.
- Filter by department, classification, artist, and price range.
- Sort by ID, title, artist, or price.
- Choose the page size and jump directly to any page.
- Add, edit, and delete artworks through modal dialogs.

## How It Works

The app loads a curated subset of the MoMA dataset into an in-memory MongoDB instance on first use. The frontend then calls REST endpoints under `/api/artworks` to fetch paginated, filtered, and sorted artwork data.

The search and filter UI lives in the catalogue page. When you submit a query or change pagination controls, the app sends the current search/filter/sort state to the backend. The backend applies the query parameters, returns matching records, and the UI renders them as responsive cards.

## Architecture

![Diagram](diagram.png)


## Technology Stack

- Next.js 16 App Router
- React 19
- MongoDB with Mongoose
- mongodb-memory-server for local development
- Tailwind CSS v4
- ESLint for linting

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

- `GET /api/artworks` returns paginated artwork data and supports search, filters, sorting, and page size.
- `POST /api/artworks` creates a new artwork.
- `GET /api/artworks/:id` returns one artwork.
- `PUT /api/artworks/:id` updates one artwork.
- `DELETE /api/artworks/:id` removes one artwork.
- `GET /api/artworks/filters` returns global department, classification, and artist options.

## Notes

- Artwork records are seeded from [data/Artworks.json](data/Artworks.json).
- The app uses `objectID` as the primary identifier across the frontend and backend.
- Images are rendered directly from artwork URLs, so loading speed depends on the remote source.

