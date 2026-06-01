import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MovieListPage.css';

function MovieListPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/movies')
      .then((res) => res.json())
      .then((payload) => {
        setMovies(payload.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load movies.');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2 className="page-title">All Movies</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <Link to={`/movies/${movie.id}`} key={movie.id} className="movie-card">
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-tagline">{movie.tagline || 'No tagline'}</p>
<p className="movie-rating">⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} / 10</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieListPage;
