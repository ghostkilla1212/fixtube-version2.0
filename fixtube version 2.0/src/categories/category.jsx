import { useEffect, useRef, useState } from 'react';
import './category.css';
import './video-cards.css';
import '../mobile/category.mobile.css';
import '../mobile/video-cards.mobile.css';

const categories = [
  { name: 'Horror', subject: 'horror' },
  { name: 'Action', subject: 'action' },
  { name: 'Funny', subject: 'comedy' },
  { name: 'Cartoon', subject: 'animation' },
];

const featuredMovies = [
  {
    title: 'The Haunted Curiosity Shop',
    year: 1901,
    category: 'Horror',
    archiveId: 'the-haunted-curiosity-shop-1901-directed-by-walter-r.-booth',
  },
  {
    title: 'The Merry Frolics of Satan',
    year: 1906,
    category: 'Horror',
    archiveId: 'silent-les-quatre-cents-farces-du-diable-aka-the-merry-frolics-of-satan',
  },
  {
    title: 'The Haunted House',
    year: 1908,
    category: 'Horror',
    archiveId: 'TheHauntedHouse1908',
  },
  {
    title: 'The Great Train Robbery',
    year: 1903,
    category: 'Action',
    archiveId: 'TheGreatTrainRobbery1903',
  },
  {
    title: 'The Story of the Kelly Gang',
    year: 1906,
    category: 'Action',
    archiveId: 'silent-the-story-of-the-kelly-gang',
  },
  {
    title: 'The Enchanted Drawing',
    year: 1900,
    category: 'Funny',
    archiveId: 'the-enchanted-drawing-1900-directed-by-j.-stuart-blackton',
  },
  {
    title: 'That Fatal Sneeze',
    year: 1907,
    category: 'Funny',
    archiveId: 'silent-that-fatal-sneeze',
  },
  {
    title: 'Humorous Phases of Funny Faces',
    year: 1906,
    category: 'Cartoon',
    archiveId: 'HumorousPhasesOfFunnyFaces_201509',
  },
  {
    title: 'Fantasmagorie',
    year: 1908,
    category: 'Cartoon',
    archiveId: 'fantasmagorie_1908',
  },
];

const englishTitles = {
  'LeCake-walkInfernal': 'The Infernal Cakewalk',
  LaLgendeDuFantome: 'The Legend of the Ghost',
  NawiedzonyDom1908ReSegundoDeChomon: 'The Haunted House',
  SatanSamuse: 'Satan Has Fun',
};

const pageSize = 12;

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
      `mediatype:movies AND year:[1900 TO 1909] AND subject:${selectedCategory.subject}`,
    );
    url.searchParams.set('rows', String(pageSize));
    url.searchParams.set('page', String(page));
    url.searchParams.set('output', 'json');
    url.searchParams.append('fl[]', 'identifier');
    url.searchParams.append('fl[]', 'title');
    url.searchParams.append('fl[]', 'year');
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
          const title = englishTitles[movie.identifier] || movie.title;

          if (!movie.identifier || !title || !Number.isInteger(year) || year < 1900 || year > 1909) {
            return false;
          }

          if (category === 'Horror') {
            const isHorror = /horror|haunted|ghost|devil|satan|monster|phantom|doll|infernal/i
              .test(title);
            const isCompilation = /cartoon|compilation|collection|19\d{2}\s*[-–]\s*19\d{2}/i
              .test(title);
            return isHorror && !isCompilation;
          }

          return true;
        })
        .map((movie) => ({
          title: englishTitles[movie.identifier] || movie.title,
          year: Number(movie.year),
          category,
          archiveId: movie.identifier,
        }));

      const currentIds = currentMovies.map((movie) => movie.archiveId);
      const moviesToAdd = newMovies.filter((movie) => !currentIds.includes(movie.archiveId));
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
      </div>
      {activeCategory && (
        <section className="movie-results" aria-live="polite">
          <h2>{activeCategory} Movies</h2>
          <p className="movie-results-note">
            Silent film classics from 1900 to 1909, embedded from the Internet Archive.
            Check each archive page for its licensing details.
          </p>
          <div className="movie-grid">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.archiveId}>
                <iframe
                  className="movie-player"
                  src={`https://archive.org/embed/${movie.archiveId}`}
                  title={`Internet Archive video player: ${movie.title} (${movie.year})`}
                  loading="lazy"
                  allowFullScreen
                />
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
      )}
    </>
  );
}
