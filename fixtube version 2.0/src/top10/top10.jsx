import './top10.css';
import VideoPlayer from '../categories/video-player.jsx';

export default function Top10({ movies }) {
  return (
    <section className="top10-section" aria-labelledby="top10-heading">
      <div className="movie-grid">
        {movies.map((movie) => (
          <article className="movie-card" key={movie.archiveId}>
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
          </article>
        ))}
      </div>
    </section>
  );
}