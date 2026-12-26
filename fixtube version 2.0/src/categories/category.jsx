import { useEffect, useRef, useState } from 'react';
import './category.css';
import './video-cards.css';
import VideoPlayer from './video-player.jsx';
import '../mobile/category.mobile.css';
import '../mobile/video-cards.mobile.css';
import '../mobile/tablet/category.tablet.css';
import '../mobile/tablet/video-cards.tablet.css';
import '../mobile/tv/category.tv.css';
import '../mobile/tv/video-cards.tv.css';
import CartoonCategory, { CartoonCategoryButton } from './cartoon/CartoonCategory.jsx';
import Top10 from '../top10/top10.jsx';

const categories = [
  { name: 'Horror', subject: 'horror' },
  { name: 'Action', subject: 'action' },
  { name: 'Funny', subject: 'comedy' },
];

const pageSize = 12;
const minimumRuntime = 55 * 60;
const maximumRuntime = 85 * 60;

function parseRuntime(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const time = value.trim().match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
  if (time) {
    const first = Number(time[1]);
    const minutesOrSeconds = Number(time[2]);
    const seconds = time[3] ? Number(time[3]) : minutesOrSeconds;
    if (seconds >= 60 || (time[3] && minutesOrSeconds >= 60)) {
      return null;
    }

    return time[3]
      ? first * 3600 + minutesOrSeconds * 60 + seconds
      : first * 60 + seconds;
  }

  const minutes = value.trim().match(
    /^(\d+)\s*min(?:ute)?s?(?:\s+(\d+)\s*sec(?:ond)?s?)?\.?$/i,
  );
  return minutes
    ? Number(minutes[1]) * 60 + Number(minutes[2] || 0)
    : null;
}

function formatRuntime(seconds) {
  if (seconds < 60) {
    return `${Math.round(seconds)} sec`;
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours) {
    return `${hours} hr ${minutes} min`;
  }

  const remainingSeconds = Math.floor(seconds % 60);
  return remainingSeconds
    ? `${minutes} min ${remainingSeconds} sec`
    : `${minutes} min`;
}

async function fetchCategoryMovies(category, page, signal, rows = pageSize, sortByDownloads = false) {
  const selectedCategory = categories.find((item) => item.name === category);
  if (!selectedCategory) {
    throw new Error(`Unknown movie category: ${category}`);
  }

  const url = new URL('https://archive.org/advancedsearch.php');
  url.searchParams.set(
    'q',
    `collection:feature_films AND mediatype:movies AND subject:${selectedCategory.subject} AND runtime:[${minimumRuntime} TO ${maximumRuntime}]`,
  );
  url.searchParams.set('rows', String(rows));
  url.searchParams.set('page', String(page));
  url.searchParams.set('output', 'json');
  ['identifier', 'title', 'year', 'runtime', 'downloads'].forEach((field) => {
    url.searchParams.append('fl[]', field);
  });
  url.searchParams.append('sort[]', sortByDownloads ? 'downloads desc' : 'year asc');

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('The Internet Archive search failed.');
  }

  const data = await response.json();
  const archiveResponse = data?.response;
  if (
    !Array.isArray(archiveResponse?.docs)
    || !Number.isFinite(Number(archiveResponse.numFound))
    || !Number.isFinite(Number(archiveResponse.start))
  ) {
    throw new Error('The Internet Archive returned invalid data.');
  }

  const movies = archiveResponse.docs
    .filter((movie) => {
      const year = Number(movie.year);
      const runtimeSeconds = parseRuntime(movie.runtime);
      if (!movie.identifier || !movie.title || (movie.year && !Number.isInteger(year))) {
        return false;
      }

      return runtimeSeconds !== null
        && runtimeSeconds >= minimumRuntime
        && runtimeSeconds <= maximumRuntime
        && !/trailer|double feature|triple feature|compilation|assorted|shorts/i.test(movie.title);
    })
    .map((movie) => {
      const year = Number(movie.year);
      return {
        title: movie.title,
        year: Number.isInteger(year) && year > 0 ? year : null,
        runtimeSeconds: parseRuntime(movie.runtime),
        category,
        archiveId: movie.identifier,
        downloads: Number.isFinite(Number(movie.downloads)) ? Number(movie.downloads) : 0,
      };
    });

  return {
    movies,
    documentCount: archiveResponse.docs.length,
    start: Number(archiveResponse.start),
    numFound: Number(archiveResponse.numFound),
  };
}

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [movies, setMovies] = useState([]);
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const featuredRequestController = useRef(null);
  const requestController = useRef(null);
  const loadMoreButton = useRef(null);

  async function loadFeaturedMovies() {
    if (featuredRequestController.current) {
      featuredRequestController.current.abort();
    }

    const controller = new AbortController();
    featuredRequestController.current = controller;

    try {
      const results = await Promise.allSettled(
        categories.map((category) => (
          fetchCategoryMovies(category.name, 1, controller.signal, 10, true)
        )),
      );
      if (controller.signal.aborted) {
        return;
      }

      const successfulResults = results.filter((result) => result.status === 'fulfilled');
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.error(`Could not load ${categories[index].name} featured movies.`, result.reason);
        }
      });
      const seenMovieIds = new Set();
      const seenTitles = new Set();
      const moviesFound = successfulResults
        .flatMap((result) => result.value.movies)
        .sort((first, second) => second.downloads - first.downloads)
        .filter((movie) => {
          const normalizedTitle = movie.title
            .replace(/\s*\(\d{4}\)\s*$/, '')
            .trim()
            .toLowerCase();
          if (seenMovieIds.has(movie.archiveId) || seenTitles.has(normalizedTitle)) {
            return false;
          }

          seenMovieIds.add(movie.archiveId);
          seenTitles.add(normalizedTitle);
          return true;
        })
        .slice(0, 10);

      setFeaturedMovies(moviesFound);
    } finally {
      if (featuredRequestController.current === controller) {
        featuredRequestController.current = null;
      }
    }
  }

  useEffect(() => {
    loadFeaturedMovies();
    return () => {
      if (featuredRequestController.current) {
        featuredRequestController.current.abort();
      }
    };
  }, []);

  async function loadMovies(category, page, currentMovies) {
    if (requestController.current) {
      requestController.current.abort();
    }

    const controller = new AbortController();
    requestController.current = controller;
    setIsLoading(true);
    setHasError(false);

    try {
      const result = await fetchCategoryMovies(category, page, controller.signal);
      if (controller.signal.aborted) {
        return;
      }

      const { movies: newMovies, documentCount, start, numFound } = result;

      const currentIds = new Set(currentMovies.map((movie) => movie.archiveId));
      const currentTitles = new Set(
        currentMovies.map((movie) => movie.title.replace(/\s*\(\d{4}\)\s*$/, '').trim().toLowerCase()),
      );
      const moviesToAdd = newMovies.filter((movie) => {
        const normalizedTitle = movie.title.replace(/\s*\(\d{4}\)\s*$/, '').trim().toLowerCase();
        if (currentIds.has(movie.archiveId) || currentTitles.has(normalizedTitle)) {
          return false;
        }

        currentIds.add(movie.archiveId);
        currentTitles.add(normalizedTitle);
        return true;
      });
      const nextPageToLoad = page + 1;

      setMovies([...currentMovies, ...moviesToAdd]);
      setNextPage(nextPageToLoad);
      setHasMore(
        documentCount > 0
        && start + documentCount < numFound,
      );
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setHasError(true);
        setHasMore(false);
      }
    } finally {
      if (requestController.current === controller) {
        setIsLoading(false);
      }
    }
  }

  function selectCategory(category) {
    if (requestController.current) {
      requestController.current.abort();
      requestController.current = null;
    }

    if (!category || category === activeCategory) {
      setActiveCategory(null);
      setMovies([]);
      setNextPage(1);
      setHasMore(false);
      setIsLoading(false);
      setHasError(false);
      return;
    }

    if (category === 'Cartoon') {
      setActiveCategory(category);
      setMovies([]);
      setNextPage(1);
      setHasMore(false);
      setIsLoading(false);
      setHasError(false);
      return;
    }

    setActiveCategory(category);
    setMovies([]);
    setNextPage(1);
    setHasMore(true);
    setHasError(false);
    loadMovies(category, 1, []);
  }

  function loadMoreMovies() {
    if (activeCategory && hasMore && !isLoading) {
      loadMovies(activeCategory, nextPage, movies);
    }
  }

  function retryMovies() {
    if (activeCategory && !isLoading) {
      loadMovies(activeCategory, nextPage, movies);
    }
  }

  useEffect(() => {
    if (!activeCategory || !hasMore || isLoading || !loadMoreButton.current) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMovies(activeCategory, nextPage, movies);
        }
      },
      { rootMargin: '400px 0px' },
    );

    observer.observe(loadMoreButton.current);
    return () => observer.disconnect();
  }, [activeCategory, hasMore, isLoading, nextPage, movies]);

  return (
    <>
      <div className={activeCategory === 'Cartoon' ? 'cartoon-category-view' : ''}>
        <div className={`category-container${activeCategory ? ' category-container-active' : ''}`}>
          <button
            className={`style-btn${activeCategory === null ? ' selected' : ''}`}
            type="button"
            aria-pressed={activeCategory === null}
            onClick={() => selectCategory(null)}
          >
            All
          </button>
          {activeCategory !== 'Cartoon' && categories.map((category) => (
              <button
                className={`style-btn${activeCategory === category.name ? ' selected' : ''}`}
                type="button"
                aria-pressed={activeCategory === category.name}
                key={category.name}
                onClick={() => selectCategory(category.name)}
              >
                {category.name}
              </button>
            ))}
          <CartoonCategoryButton
            selected={activeCategory === 'Cartoon'}
            onClick={() => selectCategory('Cartoon')}
          />
        </div>
        {activeCategory === null && (
          <Top10
            movies={featuredMovies}
          />
        )}
        {activeCategory === 'Cartoon' ? (
          <CartoonCategory />
        ) : activeCategory ? (
        <section className="movie-results" aria-live="polite">
          <h2>{activeCategory} Movies</h2>
          <p className="movie-results-note">
            Feature films around one hour long from the Internet Archive.
            {' '}Check each archive page for its licensing details.
          </p>
          <div className="movie-grid">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.archiveId}>
                <VideoPlayer movie={movie} />
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>
                    {movie.year ? `${movie.year} · ` : ''}
                    {formatRuntime(movie.runtimeSeconds)}
                    {' · '}
                    Feature film
                  </p>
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
          {hasError && (
            <div className="movie-load-message" role="alert">
              <p>Could not load movies. Please check your connection.</p>
              <button className="movie-load-button" type="button" onClick={retryMovies}>
                Try again
              </button>
            </div>
          )}
          {isLoading && <p className="movie-load-message">Loading movies...</p>}
          {!isLoading && !hasError && movies.length === 0 && (
            <p className="movie-load-message">No movies found in this category.</p>
          )}
          {hasMore && !hasError && (
            <button
              className="movie-load-button"
              type="button"
              ref={loadMoreButton}
              onClick={loadMoreMovies}
              disabled={isLoading}
            >
              {isLoading ? 'Loading movies...' : 'Load more movies'}
            </button>
          )}
          {!hasMore && !isLoading && !hasError && movies.length > 0 && (
            <p className="movie-load-message">You have reached the end of this category.</p>
          )}
        </section>
        ) : null}
      </div>
    </>
  );
}
