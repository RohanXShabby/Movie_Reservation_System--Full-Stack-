/** Idempotently import the repository TMDB CSV data into the booking catalogue. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { movieModel } from '../Models/movie.model.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const serverDir = path.resolve(scriptDir, '..');
const projectDir = path.resolve(serverDir, '..');
dotenv.config({ path: path.join(serverDir, '.env') });

function parseCsv(text) {
    const rows = []; let row = []; let cell = ''; let quoted = false;
    for (let i = 0; i < text.length; i += 1) {
        const char = text[i]; const next = text[i + 1];
        if (char === '"' && quoted && next === '"') { cell += '"'; i += 1; }
        else if (char === '"') quoted = !quoted;
        else if (char === ',' && !quoted) { row.push(cell); cell = ''; }
        else if ((char === '\n' || char === '\r') && !quoted) {
            if (char === '\r' && next === '\n') i += 1;
            row.push(cell); if (row.some(value => value.length)) rows.push(row); row = []; cell = '';
        } else cell += char;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    const [headers, ...records] = rows;
    return records.map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ''])));
}

function tmdbNames(raw, limit) {
    try { return JSON.parse(raw).slice(0, limit).map(item => item.name).filter(Boolean); } catch { return []; }
}

function tmdbDirector(raw) {
    try { return JSON.parse(raw).find(person => person.job === 'Director')?.name || 'Unknown'; } catch { return 'Unknown'; }
}

function placeholder(title) {
    return `https://placehold.co/500x750/222831/eeeeee?text=${encodeURIComponent(title)}`;
}

async function importMovies() {
    if (!process.env.MONGO_URL) throw new Error('MONGO_URL is missing from Server/.env');
    const [moviesText, creditsText] = await Promise.all([
        fs.readFile(path.join(projectDir, 'tmdb_5000_movies.csv'), 'utf8'),
        fs.readFile(path.join(projectDir, 'tmdb_5000_credits.csv'), 'utf8'),
    ]);
    const movies = parseCsv(moviesText);
    const creditsByMovieId = new Map(parseCsv(creditsText).map(credit => [credit.movie_id, credit]));
    await mongoose.connect(process.env.MONGO_URL);
    // Replace an older text index that used Mongo's default `language` override
    // field. The application has a `language` array, so that default is invalid.
    const indexes = await movieModel.collection.indexes();
    const oldTextIndexes = indexes.filter(index => Object.values(index.key).includes('text'));
    await Promise.all(oldTextIndexes.map(index => movieModel.collection.dropIndex(index.name)));
    const oldTitleUniqueIndex = indexes.find(index => index.name === 'title_1' && index.unique);
    if (oldTitleUniqueIndex) await movieModel.collection.dropIndex(oldTitleUniqueIndex.name);
    await movieModel.collection.createIndex(
        { title: 'text', description: 'text', genre: 'text', keywords: 'text' },
        { language_override: 'textLanguage' }
    );
    const existingMovies = await movieModel.find({}, 'title tmdbId posterUrl trailerUrl').lean();
    const existingByTmdbId = new Map(existingMovies.filter(movie => movie.tmdbId).map(movie => [movie.tmdbId, movie]));
    const existingByUnlinkedTitle = new Map(existingMovies.filter(movie => !movie.tmdbId).map(movie => [movie.title.toLocaleLowerCase(), movie]));
    const operations = movies.filter(movie => movie.id && movie.title).map(movie => {
        const existing = existingByTmdbId.get(Number(movie.id)) || existingByUnlinkedTitle.get(movie.title.toLocaleLowerCase());
        const credits = creditsByMovieId.get(movie.id) || {};
        const document = {
            tmdbId: Number(movie.id), title: movie.title.trim(), genre: tmdbNames(movie.genres, 10),
            language: tmdbNames(movie.spoken_languages, 10), duration: Number(movie.runtime) || 0,
            releaseDate: movie.release_date || 'Unknown', rating: 'UA', cast: tmdbNames(credits.cast, 8),
            director: tmdbDirector(credits.crew), posterUrl: existing?.posterUrl || placeholder(movie.title),
            trailerUrl: existing?.trailerUrl?.length ? existing.trailerUrl : [`https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} trailer`)}`],
            description: movie.overview || movie.tagline || 'No description available.', keywords: tmdbNames(movie.keywords, 20),
            voteAverage: Number(movie.vote_average) || 0, popularity: Number(movie.popularity) || 0, voteCount: Number(movie.vote_count) || 0,
        };
        return { updateOne: { filter: existing ? { _id: existing._id } : { tmdbId: document.tmdbId }, update: { $set: document }, upsert: true } };
    });
    for (let start = 0; start < operations.length; start += 500) {
        await movieModel.bulkWrite(operations.slice(start, start + 500), { ordered: false });
    }
    console.log(`Imported or updated ${operations.length} TMDB movies.`);
    await mongoose.disconnect();
}

importMovies().catch(async error => { console.error('TMDB import failed:', error.message); await mongoose.disconnect(); process.exitCode = 1; });
