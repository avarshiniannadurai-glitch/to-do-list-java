import { useEffect, useState } from "react";
import Search from "./search";

function Movie() {
    const [input, setInput] = useState("avengers");
    const [data, setData] = useState([]);
    const [error, setError] = useState("");

    function handleSearch(searchTerm) {
        setError("");
        setInput(searchTerm);
    }

    useEffect(() => {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        if (!apiKey) {
            return;
        }

        const controller = new AbortController();

        const params = new URLSearchParams({ s: input, apikey: apiKey });
        fetch(`https://www.omdbapi.com/?${params}`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Movie search failed (${response.status}).`);
                }
                return response.json();
            })
            .then((result) => {
                if (result.Response === "False") {
                    throw new Error(result.Error || "No movies found.");
                }
                setData(result.Search || []);
            })
            .catch((fetchError) => {
                if (fetchError.name !== "AbortError") {
                    setData([]);
                    setError(fetchError.message || "Unable to search for movies.");
                }
            });

        return () => controller.abort();
    }, [input]);

    return (
        <main>
            <Search initialValue={input} onSearch={handleSearch} />
            {(error || (!import.meta.env.VITE_OMDB_API_KEY && "Set VITE_OMDB_API_KEY to search for movies.")) && (
                <p role="alert">{error || "Set VITE_OMDB_API_KEY to search for movies."}</p>
            )}
            <ul>
                {data.map((movie) => (
                    <li key={movie.imdbID}>
                        {movie.Title} ({movie.Year})
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default Movie;

