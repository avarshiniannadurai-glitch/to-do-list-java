import Search from "./search";
import { useState, useEffect } from "react";
import Movielist from "./assets/movielist";

function Movie() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;

  function handleSearch(searchTerm) {
    const query = searchTerm.trim();

    if (!query) {
      setError("Please enter a movie title.");
      setData([]);
      setInput("");
      setPage(1);
      setHasMore(false);
      return;
    }

    if (!apiKey) {
      setError("OMDb API key is missing. Add VITE_OMDB_API_KEY to a .env file.");
      setData([]);
      setInput("");
      setPage(1);
      setHasMore(false);
      return;
    }

    setError("");
    setData([]);
    setPage(1);
    setHasMore(false);
    setInput(query);
  }

  useEffect(() => {
    if (!input) {
      return;
    }

    const controller = new AbortController();

    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?s=${encodeURIComponent(input)}&page=${page}&apikey=${apiKey}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const result = await response.json();

        if (result.Response === "True") {
          setData((current) =>
            page === 1 ? result.Search : [...current, ...result.Search],
          );
          setHasMore(page * 10 < Number(result.totalResults));
        } else {
          if (page === 1) {
            setData([]);
          }
          setHasMore(false);
          setError(result.Error || "No movies found.");
        }
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Unable to fetch movies.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovies();
    return () => controller.abort();
  }, [input, page, apiKey]);

  return (
    <main>
      <h1>Movie Search</h1>
      <Search getinput={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      <section className="movie-list">
        {data.map((movie) => (
          <Movielist
            key={movie.imdbID}
            title={movie.Title}
            year={movie.Year}
            poster={movie.Poster}
          />
        ))}
      </section>
      {hasMore && (
        <button
          type="button"
          onClick={() => setPage((currentPage) => currentPage + 1)}
          disabled={loading}
        >
          Load more
        </button>
      )}
    </main>
  );
}

export default Movie;