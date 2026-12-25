import { useEffect, useState } from 'react';
import VideoPlayer from '../categories/video-player.jsx';
import './top10.css';
import '../mobile/top10.mobile.css';

export default function Top10({ movies }) {
  const topMovies = movies.slice(0, 4);
  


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
