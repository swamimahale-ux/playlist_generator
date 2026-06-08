# Skyline Playlist Studio

A modern, interactive music playlist generator built with React and Vite. It uses the Last.fm API for artist search and metadata, then assembles mood-based playlists.

## Features
- Multi-select artists with image cards and removable badges
- Mood selection with six curated vibes
- Animated 3-second generation screen with pulsing rings and floating notes
- Responsive grids and smooth transitions

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Ensure your Last.fm API key is set in `.env`:
   ```bash
   VITE_LASTFM_API_KEY=your_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Notes
- The `.env` file is gitignored by default.
- Artist data is fetched from Last.fm and cached in the app state.

## GitHub Upload
1. Keep your real API key only in `.env` locally.
2. Use `.env.example` as the committed template for others.
3. Before pushing, run `git status` and confirm `.env` is not staged.
4. Then create a repo on GitHub and push the project with your normal Git flow.
