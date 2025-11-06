
# Multilingual Energy Assistant — React (Vite)

Frontend-only UI for:
- English/Bangla chat
- Annotated map (MapLibre)
- Interactive charts (Recharts)
- Confidence bar and recommendations
- Scenario simulator
- Image/GeoJSON upload
- Text‑to‑Speech

## Run
```bash
npm i
npm run dev
```
Configure your API base at the top right (defaults to `http://localhost:8000`). The UI will gracefully fall back to mocked data if your backend isn't up yet.

## Expected API
- `POST /ask` JSON: `{ query, lang, scenario? }` -> `{ answer, confidence, recommendations[], mapFeatures[], charts[] }`
- `POST /analyze-image` form-data: `file` -> `{ notes, features? }`
