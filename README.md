# Birthday Surprise React Website

A responsive birthday letter, birthday card and gift surprise page built with React + Vite.

## Run locally
1. Install Node.js.
2. Extract this project.
3. Open a terminal in this folder.
4. Run `npm install`
5. Run `npm run dev`

## Vercel deployment
- Import the GitHub repository into Vercel.
- Framework preset: **Vite**
- Root directory: the folder containing this `package.json`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables are required.

The build script calls Vite through Node directly to avoid executable permission problems with `node_modules/.bin/vite`.

## Features
- Envelope opens into a birthday card.
- The supplied birthday collage image appears on the card.
- Personal-style birthday wishes are included.
- A generated instrumental birthday melody loops while the card is open. Use the music toggle to pause or resume.
- Gift Surprise opens a separate white-background page with all three supplied gift photos.
- Gift page returns to the card; closing the card stops the melody and returns to the envelope.
- Responsive layout for mobile and desktop.

All supplied images are loaded from the Cloudinary URLs in `src/App.jsx`.
