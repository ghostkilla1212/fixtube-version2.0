import { useEffect, useState } from 'react';
import VideoPlayer from '../categories/video-player.jsx';
import './top10.css';
import '../mobile/top10.mobile.css';
import '../mobile/tablet/top10.tablet.css';
import '../mobile/tv/top10.tv.css';

export default function Top10({ movies = [] }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = Math.min(3, movies.length);
  const topMovies = Array.from(
    { length: visibleCount },
    (_, index) => movies[(startIndex + index) % movies.length],
  );

  useEffect(() => {
    if (!movies.length) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % movies.length);
    }, 10800000);

    return () => clearInterval(timer);
  }, [movies.length]);


  return (
    <section className="top10-section">
      <h1 className='top10-text'>Most Viewed</h1>
      <div className="movie-grid">
        {topMovies.map((movie, index) => {
          const number = index + 1;

          return (
            <article className="movie-card top10-video" key={movie.archiveId}>
              <VideoPlayer movie={movie} />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year} · {movie.category} · Feature film</p>
                <a
                  href={`https://archive.org/details/${movie.archiveId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on Internet Archive
                </a>
              </div>
              <span className="top10-number">{number}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
