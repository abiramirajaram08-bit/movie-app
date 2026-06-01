import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MovieDetailPage.css';

function MovieDetailPage({ match }) {
  const { id } = match.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((payload) => {
        setMovie(payload.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load movie.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return <p>Movie not found.</p>;

  // Localize release_date using browser settings
  const formattedDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString()
    : 'Unknown';

  return (
    <div className="detail-container">
      <Link to="/" className="back-btn">← Back to Movies</Link>

      <h2 className="detail-title">{movie.title}</h2>
      {movie.tagline && <p className="detail-tagline">"{movie.tagline}"</p>}

      <div className="detail-fields">
        <div className="detail-field">
          <span className="field-label">Original Title</span>
          <span>{movie.original_title}</span>
        </div>
        <div className="detail-field">
          <span className="field-label">Overview</span>
          <span>{movie.overview}</span>
        </div>
        <div className="detail-field">
          <span className="field-label">Release Date</span>
          <span>{formattedDate}</span>
        </div>
        <div className="detail-field">
          <span className="field-label">Runtime</span>
          <span>{movie.runtime} minutes</span>
        </div>
        <div className="detail-field">
          <span className="field-label">Status</span>
          <span>{movie.status}</span>
        </div>
        <div className="detail-field">
          <span className="field-label">Rating</span>
          <span>⭐ {movie.vote_average.toFixed(1)} / 10 ({movie.vote_count} votes)</span>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailPage;
