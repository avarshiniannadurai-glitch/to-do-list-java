import { useEffect, useState } from "react";

function MovieList() {
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        if (!apiKey) {
            setError("OMDb API key is missing. Add VITE_OMDB_API_KEY to a .env file.");
            return;
        }

        const controller = new AbortController();

        fetch(
            `https://www.omdbapi.com/?i=tt3896198&apikey=${encodeURIComponent(apiKey)}`,
            { signal: controller.signal }
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to fetch movie (${response.status}).`);
                }
                return response.json();
            })
            .then((result) => {
                if (result.Response === "False") {
                    throw new Error(result.Error || "Movie not found.");
                }
                setMovie(result);
            })
            .catch((fetchError) => {
                if (fetchError.name !== "AbortError") {
                    setError(fetchError.message || "Unable to load movie.");
                }
            });

        return () => controller.abort();
    }, []);

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (!movie) {
        return <p>Loading movie...</p>;
    }

    return (
        <article>
            <h2>{movie.Title}</h2>
            <p>{movie.Year} - {movie.Rated}</p>
            {movie.Poster && movie.Poster !== "N/A" && (
                <img src={movie.Poster} alt={`${movie.Title} poster`} />
            )}
        </article>
    );
}

export default MovieList;
