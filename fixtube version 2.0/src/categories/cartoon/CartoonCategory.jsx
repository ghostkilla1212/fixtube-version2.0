import { useEffect, useRef, useState } from 'react';
import VideoPlayer from '../video-player.jsx';
import './cartoon.css';

const featuredMovies = [
  {
    title: "Gulliver's Travels",
    year: 1939,
    category: 'Cartoon',
    runtimeSeconds: 4360,
    archiveId: 'gullivers_travels1939',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
  },
  {
    title: 'The Snow Queen',
    year: 1957,
    category: 'Cartoon',
    runtimeSeconds: 4106,
    archiveId: 'the_snow_queen_1959_animation',
    creator: 'Lev Atamanov',
    animationType: 'Color animation',
    licenseLabel: 'Public Domain Mark 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
  {
    title: 'The Adventures of Prince Achmed',
    year: 1926,
    category: 'Cartoon',
    runtimeSeconds: 3974,
    archiveId: 'prince-achmed-english-subtitles',
    creator: 'Lotte Reiniger',
    animationType: 'Tinted color animation',
    licenseLabel: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Betty Boop: Be Human',
    year: 1936,
    category: 'Cartoon',
    runtimeSeconds: 389,
    archiveId: 'bb_be_human',
    creator: 'Max Fleischer',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: 'Betty Boop: I Heard',
    year: 1932,
    category: 'Cartoon',
    runtimeSeconds: 436,
    archiveId: 'BettyBoop-IHeared1932',
    creator: 'Max Fleischer',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: 'Felix the Cat in Neptune Nonsense',
    year: 1936,
    category: 'Cartoon',
    runtimeSeconds: 425,
    archiveId: 'Felix_NeptuneNonsense',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: 'Felix the Cat in Bold King Cole',
    year: 1936,
    category: 'Cartoon',
    runtimeSeconds: 440,
    archiveId: 'Felix_BoldKingCole',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: 'Popeye the Sailor Meets Sinbad the Sailor',
    year: 1936,
    category: 'Cartoon',
    runtimeSeconds: 966,
    archiveId: 'Popeye_meetsSinbadtheSailor',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: "Popeye the Sailor Meets Ali Baba's Forty Thieves",
    year: 1937,
    category: 'Cartoon',
    runtimeSeconds: 1036,
    archiveId: 'PopeyeTheSailorMeetsAliBabasFortyThieves',
    creator: 'Max Fleischer',
    animationType: 'Color animation',
    licenseLabel: 'Public Domain Mark 1.0',
    licenseUrl: 'http://creativecommons.org/publicdomain/mark/1.0/',
  },
  {
    title: 'Superman: Son of Krypton',
    year: 1941,
    category: 'Cartoon',
    runtimeSeconds: 613,
    archiveId: 'superman_the_man_of_steele',
    creator: 'Max Fleischer',
    animationType: 'Color animation',
    licenseLabel: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    title: 'Superman: The Mechanical Monsters',
    year: 1941,
    category: 'Cartoon',
    runtimeSeconds: 610,
    archiveId: 'mechanical_monsters_1941',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
  {
    title: 'Spree Lunch',
    year: 1957,
    category: 'Cartoon',
    runtimeSeconds: 363,
    archiveId: 'spree_lunch',
    animationType: 'Color animation',
    licenseLabel: 'Public domain',
    licenseUrl: 'http://creativecommons.org/licenses/publicdomain/',
  },
];

// Fetch a larger batch so more classic shorts and feature cartoons appear at once.
const pageSize = 48;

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

function formatLicenseLabel(licenseUrl) {
  if (typeof licenseUrl !== 'string') {
    return null;
  }

  if (/\/licenses\/publicdomain\/|\/publicdomain\/mark\//i.test(licenseUrl)) {
    return 'Public domain';
  }

  if (/\/publicdomain\/zero\/1\.0\//i.test(licenseUrl)) {
    return 'CC0 1.0';
  }

  const license = licenseUrl.match(/\/licenses\/(by(?:-[a-z]+)*)\/(\d+\.\d+)\//i);
  return license ? `CC ${license[1].toUpperCase()} ${license[2]}` : null;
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

export function CartoonCategoryButton({ selected, onClick }) {
  return (
    <button
      className={`style-btn cartoon-category-button${selected ? ' selected' : ''}`}
      type="button"
      aria-pressed={selected}
      onClick={onClick}
    >
      Cartoon
    </button>
  );
}

export default function CartoonCategory() {
  const [movies, setMovies] = useState(featuredMovies);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const requestController = useRef(null);
  const loadMoreButton = useRef(null);

  async function loadMovies(page, currentMovies) {
    if (requestController.current) {
      requestController.current.abort();
    }

    const controller = new AbortController();
    requestController.current = controller;
    setIsLoading(true);
    setHasError(false);

    const url = new URL('https://archive.org/advancedsearch.php');
    url.searchParams.set(
      'q',
      'collection:classic_cartoons AND mediatype:movies',
    );
    url.searchParams.set('rows', String(pageSize));
    url.searchParams.set('page', String(page));
    url.searchParams.set('output', 'json');
    url.searchParams.append('fl[]', 'identifier');
    url.searchParams.append('fl[]', 'title');
    url.searchParams.append('fl[]', 'year');
    url.searchParams.append('fl[]', 'runtime');
    url.searchParams.append('fl[]', 'licenseurl');
    url.searchParams.append('fl[]', 'creator');
    url.searchParams.append('fl[]', 'color');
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

          return formatLicenseLabel(movie.licenseurl) !== null
            && runtimeSeconds !== null
            && !/trailer|compilation|collection/i.test(movie.title);
        })
        .map((movie) => {
          const year = Number(movie.year);
          const creator = Array.isArray(movie.creator)
            ? movie.creator.join(', ')
            : movie.creator;
          return {
            title: movie.title,
            year: Number.isInteger(year) && year > 0 ? year : null,
            runtimeSeconds: parseRuntime(movie.runtime),
            category: 'Cartoon',
            archiveId: movie.identifier,
            animationType: typeof movie.color === 'string' && /color/i.test(movie.color)
              ? 'Color animation'
              : 'Classic animation',
            creator,
            licenseLabel: formatLicenseLabel(movie.licenseurl),
            licenseUrl: movie.licenseurl,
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

  useEffect(() => {
    loadMovies(1, featuredMovies);
    return () => {
      if (requestController.current) {
        requestController.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    if (!hasMore || isLoading || !loadMoreButton.current) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMovies(nextPage, movies);
        }
      },
      { rootMargin: '400px 0px' },
    );

    observer.observe(loadMoreButton.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading, nextPage, movies]);

  function retryMovies() {
    if (!isLoading) {
      loadMovies(nextPage, movies);
    }
  }

  return (
    <section className="cartoon-category-page" aria-live="polite">
      <div className="cartoon-category-heading">
       <h2 className='retro-text'>Cartoon Movies</h2>
      </div>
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
                {movie.animationType}
              </p>
              {movie.creator && <p>By {movie.creator}</p>}
              {movie.licenseLabel && (
                <p>
                  License:{' '}
                  {movie.licenseUrl ? (
                    <a href={movie.licenseUrl} target="_blank" rel="noreferrer">
                      {movie.licenseLabel}
                    </a>
                  ) : movie.licenseLabel}
                </p>
              )}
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
          onClick={() => loadMovies(nextPage, movies)}
          disabled={isLoading}
        >
          {isLoading ? 'Loading movies...' : 'Load more movies'}
        </button>
      )}
      {!hasMore && !isLoading && !hasError && movies.length > 0 && (
        <p className="movie-load-message">You have reached the end of this category.</p>
      )}
    </section>
  );
}
