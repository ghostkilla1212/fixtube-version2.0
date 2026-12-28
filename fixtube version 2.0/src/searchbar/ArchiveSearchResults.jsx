import { useEffect, useState } from 'react';
import VideoPlayer from '../categories/video-player.jsx';
import './ArchiveSearchResults.css';

const minimumQueryLength = 2;

function escapeSearchTerm(term) {
  return term.replace(/[+\-&|!(){}[\]^"~*?:\\/]/g, '\\$&');
}

async function searchInternetArchive(query, signal) {
  const terms = query.split(/\s+/).filter(Boolean);
  const titleQuery = terms
    .map((term) => `title:${escapeSearchTerm(term)}*`)
    .join(' AND ');
  const url = new URL('https://archive.org/advancedsearch.php');
  url.searchParams.set('q', `mediatype:movies AND year:[1900 TO 1999] AND ${titleQuery}`);
  url.searchParams.set('rows', '8');
  url.searchParams.set('page', '1');
  url.searchParams.set('output', 'json');
  ['identifier', 'title', 'year'].forEach((field) => {
    url.searchParams.append('fl[]', field);
  });
  url.searchParams.append('sort[]', 'downloads desc');

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('The Internet Archive search failed.');
  }

  const data = await response.json();
  const documents = data?.response?.docs;
  if (!Array.isArray(documents)) {
    throw new Error('The Internet Archive returned invalid search data.');
  }

  const seenIds = new Set();
  return documents
    .map((movie) => ({
      ...movie,
      parsedYear: Number.isInteger(Number(movie.year)) ? Number(movie.year) : null,
    }))
    .filter((movie) => (
      typeof movie.identifier === 'string'
      && movie.identifier.length > 0
      && typeof movie.title === 'string'
      && movie.title.length > 0
      && movie.parsedYear >= 1900
      && movie.parsedYear <= 1999
      && !seenIds.has(movie.identifier)
      && seenIds.add(movie.identifier)
    ))
    .map((movie) => ({
      archiveId: movie.identifier,
      title: movie.title,
      year: movie.parsedYear,
    }));
}

export default function ArchiveSearchResults() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const input = document.querySelector('.searchbar-input');
    const form = input?.closest('form');
    if (!input || !form) {
      return undefined;
    }

    let debounceTimer;
    let activeController;

    function cancelSearch() {
      window.clearTimeout(debounceTimer);
      if (activeController) {
        activeController.abort();
        activeController = null;
      }
    }

    async function runSearch(searchTerm) {
      const controller = new AbortController();
      activeController = controller;
      setIsLoading(true);
      setError('');

      try {
        const results = await searchInternetArchive(searchTerm, controller.signal);
        if (!controller.signal.aborted) {
          setMovies(results);
        }
      } catch (searchError) {
        if (searchError?.name !== 'AbortError') {
          setMovies([]);
          setError(searchError.message || 'The search failed.');
        }
      } finally {
        if (activeController === controller) {
          activeController = null;
          setIsLoading(false);
        }
      }
    }

    function handleInput() {
      const searchTerm = input.value.trim();
      setQuery(searchTerm);
      setMovies([]);
      setError('');
      cancelSearch();

      if (searchTerm.length < minimumQueryLength) {
        setIsLoading(false);
        return;
      }

      debounceTimer = window.setTimeout(() => runSearch(searchTerm), 300);
    }

    function handleSubmit(event) {
      event.preventDefault();
      handleInput();
      const searchTerm = input.value.trim();
      if (searchTerm.length >= minimumQueryLength) {
        window.clearTimeout(debounceTimer);
        runSearch(searchTerm);
      }
    }

    input.addEventListener('input', handleInput);
    form.addEventListener('submit', handleSubmit);
    return () => {
      input.removeEventListener('input', handleInput);
      form.removeEventListener('submit', handleSubmit);
      cancelSearch();
    };
  }, []);

  if (query.length < minimumQueryLength) {
    return null;
  }

  return (
    <section className="archive-search-results" aria-live="polite">
      <p className="archive-search-note">
        Movies from the Internet Archive. Please check usage rights on each archive page.
      </p>
      {isLoading && <p className="archive-search-message">Searching movies...</p>}
      {error && <p className="archive-search-message" role="alert">{error}</p>}
      {!isLoading && !error && movies.length === 0 && (
        <p className="archive-search-message">No movies found.</p>
      )}
      <div className="archive-search-list">
        {movies.map((movie) => (
          <article className="archive-search-card" key={movie.archiveId}>
            <VideoPlayer movie={movie} />
            <div className="archive-search-info">
              <h3>{movie.title}</h3>
              {movie.year && <p>{movie.year}</p>}
              <a
                href={`https://archive.org/details/${encodeURIComponent(movie.archiveId)}`}
                target="_blank"
                rel="noreferrer"
              >
                View archive page and usage rights
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
