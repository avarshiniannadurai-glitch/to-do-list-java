import { useState } from "react";

function Movielist(props) {
  const [posterUnavailable, setPosterUnavailable] = useState(
    !props.poster || props.poster === "N/A",
  );

  return (
    <article className="movie-card">
      {posterUnavailable ? (
        <div className="movie-poster-placeholder">Poster unavailable</div>
      ) : (
        <img
          src={props.poster}
          alt={`${props.title} poster`}
          onError={() => setPosterUnavailable(true)}
        />
      )}
      <h3>{props.title}</h3>
      <p>{props.year}</p>
    </article>
  );
}

export default Movielist;