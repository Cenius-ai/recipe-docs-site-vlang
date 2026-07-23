# Installation

## 1. Prerequisites

- **Node.js 20 or later** (install from [nodejs.org](https://nodejs.org))
- **npm** (ships with Node.js)
- Git (to clone the repository)

## 2. Get the code

```bash
git clone <repository-url>
cd recipe-blog
```

## 3. Install dependencies

```bash
npm install
```

## 4. Environment (optional)

Copy the example environment file if you need to add variables later:

```bash
cp .env.example .env.local
```

The project runs without any environment variables.

## 5. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`. It binds to all interfaces (`0.0.0.0`), so you can also reach it from your local network using your machine’s IP address.

## 6. Build for production

```bash
npm run build
npm start
```

Before building, make sure the search index is up to date (see step 7).

## 7. Generate the search index

The search page relies on a pre‑built JSON index at `public/search-index.json`. Run this command **after adding or editing recipe files**:

```bash
npm run generate-index
```

You only need to run it before a production build; in development the index is re‑fetched on every search page load.

## Troubleshooting

- **Port already in use**  
  The dev server uses port `3000`. If it's occupied, kill the process or pass a different port:
  ```bash
  npx next dev -H 0.0.0.0 -p 3001
  ```

- **Search returns no results**  
  Make sure `public/search-index.json` exists. Run `npm run generate-index` and restart the dev server.

- **Module not found errors**  
  Delete `node_modules` and `package-lock.json`, then run `npm install` again.