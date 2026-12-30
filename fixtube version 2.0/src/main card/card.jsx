import { useEffect, useState } from 'react';
import './card.css';
import '../mobile/card.mobile.css';
import '../mobile/tablet/card.tablet.css';
import VideoPlayer from '../categories/video-player.jsx';

export default function Card() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://archive.org/advancedsearch.php?q=mediatype%3Amovies+AND+year%3A%5B1900+TO+1999%5D&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=6&page=1&output=json&sort%5B%5D=downloads+desc', { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setMovies((data.response?.docs || []).map((movie) => ({
        archiveId: movie.identifier,
        title: movie.title,
        year: movie.year,
      }))))
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return (
    <section className="top10-section home-card" id="movies">
      <h1 className="top10-text">Movies</h1>
      {loading && <p>Loading movies...</p>}
      {!loading && movies.length === 0 && <p>Movies could not be loaded.</p>}
      <div className="movie-grid">
        {movies.map((movie) => (
          <article className="movie-card top10-video home-movie-card" key={movie.archiveId}>
            <VideoPlayer movie={movie} />
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>{movie.year} · Feature film</p>
              <a href={`https://archive.org/details/${encodeURIComponent(movie.archiveId)}`} target="_blank" rel="noreferrer">
                Watch on Internet Archive
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
