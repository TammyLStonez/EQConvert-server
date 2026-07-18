# EQConvert — Backend

Express API powering [EQConvert](https://github.com/TammyLStonez/EQConvert), a LaTeX → Unicode math notation converter. Handles plain-text LaTeX conversion and `.docx` file parsing.

Part of a from-scratch rebuild used as a learning project for Node.js, Express, and the MERN stack. Frontend and backend are kept as separate repos, matching the planned deployment split (frontend to Netlify/Vercel, backend to a separate host like Render).

## Tech Stack

- Node.js + Express
- ES modules (`import`/`export`) throughout — no CommonJS
- nodemon for local dev auto-restart

## Getting Started

```bash
git clone https://github.com/TammyLStonez/EqConvert-server.git
cd EqConvert-server
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check — confirms the API is running |
| `POST` | `/convert` | Converts plain LaTeX text. Body: `{ "latex": "..." }` → `{ "result": "..." }` |
| `POST` | `/convert-docx` | Converts LaTeX inside an uploaded `.docx` file. Returns a converted `.docx` file |

## Project Structure
```
├── server.js       Express app, routes, CORS middleware
├── converter.js     Symbol tables (Greek, operators, relations, arrows, misc) and conversion logic
```

## Status

Actively in development. Structural LaTeX handling (`\frac`, exponents/subscripts) and `.docx` parsing are being built out incrementally — see the [frontend repo](https://github.com/TammyLStonez/EQConvert) for the overall project roadmap and build-in-public updates.