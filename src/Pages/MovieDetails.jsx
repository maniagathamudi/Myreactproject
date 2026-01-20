import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../Services/MovieAPI";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      />
      <div>
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <p>⭐ {movie.vote_average}</p>
      </div>
    </div>
  );
}

export default MovieDetails;
