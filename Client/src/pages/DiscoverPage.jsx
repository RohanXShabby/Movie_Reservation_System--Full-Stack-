import { useEffect, useState } from "react";
import { FaMagic, FaSearch, FaStar } from "react-icons/fa";

const API_URL = import.meta.env.VITE_RECOMMENDER_API_URL || "http://localhost:5001";

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState([]);
  const [chosen, setChosen] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (query.trim().length < 2 || chosen?.title === query) return setMatches([]);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`${API_URL}/api/movies?q=${encodeURIComponent(query)}`);
        setMatches(response.ok ? await response.json() : []);
      } catch { setMatches([]); }
    }, 250);
    return () => clearTimeout(timer);
  }, [query, chosen]);

  const getRecommendations = async (movie = chosen) => {
    if (!movie) return;
    setLoading(true); setError(""); setResult(null);
    try {
      const response = await fetch(`${API_URL}/api/recommendations?title=${encodeURIComponent(movie.title)}&count=8`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not create recommendations.");
      setResult(data);
    } catch {
      setError("The recommender service is unavailable. Start it with: cd ML; python app.py");
    } finally { setLoading(false); }
  };

  const selectMovie = (movie) => { setChosen(movie); setQuery(movie.title); setMatches([]); getRecommendations(movie); };

  return <main className="min-h-screen bg-dark-primary text-dark-text px-4 py-10 md:px-10">
    <section className="discover-hero mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 px-6 py-12 md:px-12">
      <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[.2em] text-dark-accent"><FaMagic /> Smart picks for movie nights</p>
      <h1 className="max-w-2xl text-4xl font-black leading-tight md:text-6xl">Find your next <span className="text-dark-accent">great watch.</span></h1>
      <p className="mt-4 max-w-xl text-dark-text/70">Pick a movie you enjoyed. Our model compares its story, genre, cast, director and keywords to uncover movies with the same vibe.</p>
      <div className="relative mt-8 max-w-2xl">
        <FaSearch className="absolute left-5 top-5 text-dark-text/50" />
        <input value={query} onChange={(event) => { setQuery(event.target.value); setChosen(null); }} placeholder="Search for a movie, e.g. Interstellar" className="w-full rounded-2xl border border-white/15 bg-dark-primary/80 py-4 pl-12 pr-5 text-lg outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/30" />
        {matches.length > 0 && <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#29333f] shadow-2xl">
          {matches.map(movie => <button key={movie.id} onClick={() => selectMovie(movie)} className="flex w-full items-center justify-between px-5 py-3 text-left hover:bg-white/10"><span>{movie.title}</span><span className="text-sm text-dark-text/50">{String(movie.release_date).slice(0, 4)}</span></button>)}
        </div>}
      </div>
      {chosen && <button onClick={() => getRecommendations()} className="mt-5 rounded-xl bg-dark-accent px-5 py-3 font-bold transition hover:scale-[1.02]">Recommend movies like {chosen.title}</button>}
    </section>

    {loading && <div className="mx-auto max-w-6xl py-16 text-center"><div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-dark-secondary border-t-dark-accent" /><p className="mt-4 text-dark-text/70">Finding movies with a similar feel…</p></div>}
    {error && <p className="mx-auto mt-8 max-w-6xl rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-red-200">{error}</p>}
    {result && <section className="mx-auto max-w-6xl py-12"><div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-widest text-dark-accent">Because you liked</p><h2 className="text-3xl font-bold">{result.based_on.title}</h2></div><p className="text-sm text-dark-text/60">{result.recommendations.length} hand-picked matches</p></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{result.recommendations.map(movie => <article key={movie.id} className="recommendation-card rounded-2xl border border-white/10 bg-dark-secondary/25 p-5"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-dark-accent/15 text-dark-accent"><FaMagic /></div><h3 className="text-lg font-bold">{movie.title}</h3><div className="mt-2 flex items-center gap-2 text-sm text-amber-300"><FaStar /> {movie.rating?.toFixed(1) || "N/A"}<span className="text-dark-text/50">• {movie.match_score}% match</span></div><div className="mt-3 flex flex-wrap gap-1">{movie.genres.slice(0, 3).map(genre => <span key={genre} className="rounded-full bg-white/8 px-2 py-1 text-xs text-dark-text/65">{genre}</span>)}</div><p className="mt-4 line-clamp-3 text-sm leading-6 text-dark-text/65">{movie.overview || "No overview available."}</p></article>)}</div>
    </section>}
  </main>;
}
