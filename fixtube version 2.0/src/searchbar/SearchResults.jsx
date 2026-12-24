import VideoPlayer from '../categories/video-player.jsx';
import '../categories/video-cards.css';

export default function SearchResults({ results = [] }) {
  return (
    <section
      className="search-results"
      aria-live="polite"
      style={{ color: 'white' }}
    >
      <h2>Search results</h2>
      {results.length === 0 ? (
        <p>No matching movies found.</p>
      ) : (
        <div className="movie-grid">
          {results.map((movie) => (
            <article className="movie-card" key={movie.archiveId}>
              <VideoPlayer movie={movie} />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year} · Silent film</p>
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
      )}
    </section>
  );
}
