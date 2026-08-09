import mongoose from "mongoose";


const movieSchema = new mongoose.Schema({
    // Stable TMDB ID used to match ML results back to a bookable Mongo movie.
    tmdbId: { type: Number, unique: true, sparse: true, index: true, min: 1 },
    title: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },
    genre: {
        type: [String],
        required: true,
        index: true,
    },
    language: {
        type: [String],
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    releaseDate: {
        type: String,
        required: true
    },
    // Certification shown to users (U, UA, A etc.); not the TMDB score.
    rating: { type: String, required: true, trim: true },
    cast: {
        type: [String],
        required: true
    },
    director: {
        type: String,
        required: true
    },
    posterUrl: {
        type: String,
        required: true
    },
    trailerUrl: {
        type: [String],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    // TMDB metadata which improves recommendation quality.
    keywords: { type: [String], default: [], index: true },
    voteAverage: { type: Number, default: 0, min: 0, max: 10 },
    popularity: { type: Number, default: 0, min: 0 },
    voteCount: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

// Mongo's default text-index override field is named `language`, which clashes
// with this model's language array. Use a dedicated override field instead.
movieSchema.index(
    { title: 'text', description: 'text', genre: 'text', keywords: 'text' },
    { language_override: 'textLanguage' }
);

export const movieModel = mongoose.model('movies', movieSchema);
