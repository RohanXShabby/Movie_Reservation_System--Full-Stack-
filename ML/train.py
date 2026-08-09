"""Build the content-based movie recommendation model from the TMDB 5000 CSVs."""
from __future__ import annotations

import ast
import json
import pickle
from pathlib import Path

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer

BASE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BASE_DIR.parent
MOVIES_CSV = PROJECT_DIR / "tmdb_5000_movies.csv"
CREDITS_CSV = PROJECT_DIR / "tmdb_5000_credits.csv"
MODEL_PATH = BASE_DIR / "artifacts" / "movie_recommender.pkl"


def names(value: object, limit: int | None = None) -> str:
    """Return the name fields from TMDB's JSON-like CSV values safely."""
    try:
        items = ast.literal_eval(value) if isinstance(value, str) else []
        result = [item.get("name", "") for item in items if isinstance(item, dict)]
        return " ".join(result[:limit])
    except (ValueError, SyntaxError, TypeError):
        return ""


def director(value: object) -> str:
    try:
        crew = ast.literal_eval(value) if isinstance(value, str) else []
        return " ".join(person["name"] for person in crew if person.get("job") == "Director")
    except (ValueError, SyntaxError, TypeError):
        return ""


def build_model() -> None:
    if not MOVIES_CSV.exists() or not CREDITS_CSV.exists():
        raise FileNotFoundError("Put tmdb_5000_movies.csv and tmdb_5000_credits.csv in the project root.")

    movies = pd.read_csv(MOVIES_CSV)
    credits = pd.read_csv(CREDITS_CSV)
    data = movies.merge(credits[["movie_id", "cast", "crew"]], left_on="id", right_on="movie_id")
    data = data.dropna(subset=["title"]).drop_duplicates(subset=["title"])

    data["genres_text"] = data["genres"].map(names)
    data["keywords_text"] = data["keywords"].map(names)
    data["cast_text"] = data["cast"].map(lambda value: names(value, limit=5))
    data["director_text"] = data["crew"].map(director)
    data["overview"] = data["overview"].fillna("")
    data["features"] = (
        data["genres_text"] + " " + data["keywords_text"] + " " + data["cast_text"]
        + " " + data["director_text"] + " " + data["overview"]
    )

    vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2), max_features=30_000)
    feature_matrix = vectorizer.fit_transform(data["features"])
    catalogue = data[["id", "title", "overview", "genres_text", "vote_average", "release_date"]].fillna("")

    MODEL_PATH.parent.mkdir(exist_ok=True)
    with MODEL_PATH.open("wb") as model_file:
        pickle.dump({"vectorizer": vectorizer, "feature_matrix": feature_matrix, "catalogue": catalogue}, model_file)

    print(f"Model trained for {len(catalogue):,} movies and saved to {MODEL_PATH}")


if __name__ == "__main__":
    build_model()
