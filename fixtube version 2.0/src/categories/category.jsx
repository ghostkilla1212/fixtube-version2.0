import { useEffect, useRef, useState } from 'react';
import './category.css';
import './video-cards.css';
import VideoPlayer from './video-player.jsx';
import '../mobile/category.mobile.css';
import '../mobile/video-cards.mobile.css';
import CartoonCategory, { CartoonCategoryButton } from './cartoon/CartoonCategory.jsx';
import Top10 from '../top10/top10.jsx';

const categories = [
  { name: 'Horror', subject: 'horror' },
  { name: 'Action', subject: 'action' },
  { name: 'Funny', subject: 'comedy' },
];

const featuredMovies = [
  {
    title: 'The Screaming Skull',
    year: 1958,
    category: 'Horror',
    runtimeSeconds: 3772,
    archiveId: 'TheScreamingSkull_105',
  },
  {
    title: 'Captain Calamity',
    year: 1936,
    category: 'Action',
    runtimeSeconds: 3637,
    archiveId: 'captain_calamity_1936',
  },
  {
    title: "Girl o' My Dreams",
    year: 1934,
    category: 'Funny',
    runtimeSeconds: 3771,
    archiveId: 'girl_o_my_dreams',
  },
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

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [movies, setMovies] = useState([]);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const requestController = useRef(null);
  const loadMoreButton = useRef(null);

  async function loadMovies(category, page, currentMovies) {
    if (requestController.current) {
      requestController.current.abort();
    }

    const controller = new AbortController();
    requestController.current = controller;
    setIsLoading(true);
    setHasError(false);

    const selectedCategory = categories.find((item) => item.name === category);
    const url = new URL('https://archive.org/advancedsearch.php');
    url.searchParams.set(
      'q',
      `collection:feature_films AND mediatype:movies AND subject:${selectedCategory.subject} AND runtime:[${minimumRuntime} TO ${maximumRuntime}]`,
    );
    url.searchParams.set('rows', String(pageSize));
    url.searchParams.set('page', String(page));
    url.searchParams.set('output', 'json');
    url.searchParams.append('fl[]', 'identifier');
    url.searchParams.append('fl[]', 'title');
    url.searchParams.append('fl[]', 'year');
    url.searchParams.append('fl[]', 'runtime');
    url.searchParams.append('sort[]', 'year asc');

    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error('The Internet Archive search failed.');
      }

      const data = await response.json();
      if (controller.signal.aborted) {
        return;
      }

      const archiveResponse = data?.response;
      if (
        !Array.isArray(archiveResponse?.docs)
        || !Number.isFinite(Number(archiveResponse.numFound))
        || !Number.isFinite(Number(archiveResponse.start))
      ) {
        throw new Error('The Internet Archive returned invalid data.');
      }

      const documents = archiveResponse.docs;
      const newMovies = documents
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
          };
        });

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
        documents.length > 0
        && Number(archiveResponse.start) + documents.length < Number(archiveResponse.numFound),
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

    const categoryMovies = featuredMovies.filter((movie) => movie.category === category);
    setActiveCategory(category);
    setMovies(categoryMovies);
    setNextPage(1);
    setHasMore(true);
    setHasError(false);
    loadMovies(category, 1, categoryMovies);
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
          {categories.map((category) => (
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
        <Top10 movies={featuredMovies} />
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
