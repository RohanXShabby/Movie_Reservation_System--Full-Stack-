"""Flask API for the trained TMDB content-based recommendation model."""
from __future__ import annotations

import pickle
from pathlib import Path

from flask import Flask, jsonify, request # type: ignore
from flask_cors import CORS # type: ignore
from sklearn.metrics.pairwise import cosine_similarity # type: ignore

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "artifacts" / "movie_recommender.pkl"

app = Flask(__name__)
CORS(app)

if not MODEL_PATH.exists():
    raise FileNotFoundError("Model not found. Run `python train.py` from the ML folder first.")

with MODEL_PATH.open("rb") as model_file:
    model = pickle.load(model_file)

catalogue = model["catalogue"].reset_index(drop=True)
feature_matrix = model["feature_matrix"]


def movie_payload(index: int, score: float | None = None) -> dict:
    movie = catalogue.iloc[index]
    payload = {
        "id": int(movie["id"]),
        "title": movie["title"],
        "overview": movie["overview"],
        "genres": movie["genres_text"].split(),
        "rating": float(movie["vote_average"]) if movie["vote_average"] != "" else None,
        "release_date": movie["release_date"],
    }
    if score is not None:
        payload["match_score"] = round(score * 100)
    return payload


@app.get("/health")
def health():
    return {"status": "ok", "movies": len(catalogue)}


@app.get("/api/movies")
def search_movies():
    query = request.args.get("q", "").strip().casefold()
    matches = catalogue if not query else catalogue[catalogue["title"].str.casefold().str.contains(query, na=False)]
    return jsonify([movie_payload(index) for index in matches.index[:12]])


@app.get("/api/recommendations")
def recommendations():
    title = request.args.get("title", "").strip()
    try:
        count = min(max(int(request.args.get("count", 8)), 1), 20)
    except ValueError:
        count = 8
    found = catalogue.index[catalogue["title"].str.casefold() == title.casefold()]
    if found.empty:
        return jsonify({"error": f"Movie '{title}' was not found."}), 404

    source_index = found[0]
    similarities = cosine_similarity(feature_matrix[source_index], feature_matrix).ravel()
    closest = similarities.argsort()[::-1]
    results = [index for index in closest if index != source_index][:count]
    return jsonify({"based_on": movie_payload(source_index), "recommendations": [movie_payload(i, similarities[i]) for i in results]})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
