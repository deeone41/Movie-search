import React, { useState } from 'react'
import './App.css'

const API_KEY = '1fef3c91'

const App = () => {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setError('')

    try {
      const url = new URL('https://omdbapi.com')
      url.searchParams.set('apikey', API_KEY)
      url.searchParams.set('s', query.trim())

      const response = await fetch(url.toString())
      const data = await response.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error || 'No movies found.')
      }
    } catch (err) {
      setError('Something went wrong. Check your internet connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Movie Search App</h1>
        <p>Search for your favourite movies</p>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter movie title"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search Movie'}
          </button>
        </form>
      </header>

      {error && <p className="status-message">{error}</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== 'N/A'
                  ? movie.Poster
                  : 'https://placehold.co'
              }
              alt={movie.Title}
            />
            <div className="movie-info">
              <h3>{movie.Title}</h3>
              <span>{movie.Year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App

