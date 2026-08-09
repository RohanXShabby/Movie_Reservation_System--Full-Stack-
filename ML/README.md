# Movie recommendation service

This folder contains a content-based recommendation system trained on the two TMDB 5000 CSV files in the project root. It combines genres, keywords, cast, director and overview text, then uses TF-IDF and cosine similarity to find similar movies.

## Run it

```powershell
cd ML
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python train.py
python app.py
```

The service runs at `http://localhost:5001`. The React **Discover** page uses it automatically. To point the client at another host, set `VITE_RECOMMENDER_API_URL` to that base URL.

## Booking-app integration

The Mongo `movies` schema includes `tmdbId`, `keywords`, `voteAverage`, `popularity`, and `voteCount`, matching the fields used by the model. `rating` remains the age certificate (such as `UA`), while `voteAverage` is the 0–10 TMDB score. Populate `tmdbId` when you import or add a movie; it is the reliable link between TMDB recommendations and a movie users can book. The Node API endpoint `GET /api/movies/:movieId/recommendations` calls this service and returns only matching Mongo movies. Set `RECOMMENDER_API_URL` on the Node server when the ML service is not running on `http://localhost:5001`.

Run `npm run import:tmdb` inside `Server` to populate the real booking UI from the TMDB CSV files. The importer is safe to rerun: it upserts movies and preserves existing poster/trailer data where available.

Endpoints:

- `GET /api/movies?q=avatar` — title search for the picker
- `GET /api/recommendations?title=Avatar&count=8` — similar movies
