import axios from 'axios';
import { movieModel } from '../Models/movie.model.js';
import customError from '../Utils/errorHandler.js';

const recommenderUrl = (process.env.RECOMMENDER_API_URL || 'http://localhost:5001').replace(/\/$/, '');

// The ML API ranks TMDB movies; this endpoint returns only movies users can book here.
export const getMovieRecommendationsController = async (request, response) => {
    const { movieId } = request.params;
    const count = Math.min(Math.max(Number.parseInt(request.query.count, 10) || 10, 1), 20);
    const sourceMovie = await movieModel.findById(movieId).select('title');
    if (!sourceMovie) throw new customError('Movie not found', 404);

    let ranking;
    try {
        const result = await axios.get(`${recommenderUrl}/api/recommendations`, {
            params: { title: sourceMovie.title, count: count * 3 },
            timeout: 8000,
        });
        ranking = result.data.recommendations;
    } catch {
        throw new customError('Recommendation service is unavailable. Start the ML service and set RECOMMENDER_API_URL.', 503);
    }

    const tmdbIds = ranking.map(movie => movie.id).filter(Boolean);
    const titles = ranking.map(movie => movie.title).filter(Boolean);
    const availableMovies = await movieModel.find({
        $or: [{ tmdbId: { $in: tmdbIds } }, { title: { $in: titles } }],
    });
    const byTmdbId = new Map(availableMovies.filter(movie => movie.tmdbId).map(movie => [movie.tmdbId, movie]));
    const byTitle = new Map(availableMovies.map(movie => [movie.title.toLocaleLowerCase(), movie]));
    const recommendations = ranking
        .map(rank => {
            const movie = byTmdbId.get(rank.id) || byTitle.get(rank.title.toLocaleLowerCase());
            return movie ? { ...movie.toObject(), matchScore: rank.match_score } : null;
        })
        .filter(Boolean)
        .slice(0, count);

    response.status(200).json({ success: true, basedOn: sourceMovie, recommendations });
};
