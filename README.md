AR Menu (React + Vite + Tailwind + WebAR)

A simple React web application that displays restaurants and their menu items, with WebAR support via `<model-viewer>`.

Features
- React functional components
- React Router navigation: Home → Restaurant → Menu → AR Viewer
- Tailwind CSS styling
- Hardcoded JSON data (no backend)
- `<model-viewer>` for AR (Scene Viewer on Android, Quick Look on iOS, WebXR where supported)

Getting Started

Prerequisites
- Node.js 18+

Install and Run
```bash
npm install
npm start
```
Then open `http://localhost:5173` if it doesn’t open automatically.

Project Structure
```
src/
  App.jsx
  main.jsx
  index.css
  data.js
  components/
    Home.jsx
    RestaurantMenu.jsx
    ARViewer.jsx
index.html
```

Notes on AR
- The `<model-viewer>` web component is imported in `index.html` from Google’s CDN.
- We pass both `src` (GLB) and `ios-src` (USDZ) to support Android and iOS respectively.
- Example models use public demo assets from modelviewer.dev; replace with your own.

Tailwind
- Tailwind is configured via `tailwind.config.js` and `postcss.config.js`.
- Global styles and Tailwind directives are in `src/index.css`.

Routing
- Defined in `App.jsx` with routes for Home, Restaurant Menu, and AR Viewer pages.

License
MIT

