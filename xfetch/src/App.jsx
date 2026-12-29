import { useState } from 'react'
import './App.css'

function App() {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchJoke() {
    setJoke(null)
    setError(null)
    setLoading(true)

    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke')
      if (!response.ok) {
        throw new Error('Could not fetch a joke. Try again.')
      }
      const data = await response.json()
      setJoke(data)
    } catch (err) {
      setError(err.message || 'Could not fetch a joke. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Random Joke Generator</h1>

      <button
        className="fetch-btn"
        onClick={fetchJoke}
        disabled={loading}
      >
        {loading ? 'Fetching...' : 'Fetch joke'}
      </button>

      <div className="joke-section">
        {!joke && !error && !loading && (
          <p className="placeholder">Click the button to fetch a fresh one.</p>
        )}

        {joke && (
          <div className="joke-card">
            <p className="setup">{joke.setup}</p>
            <p className="punchline">{joke.punchline}</p>
          </div>
        )}

        {error && (
          <div className="error-block">
            <p className="error-message">{error}</p>
            <button className="retry-btn" onClick={fetchJoke}>
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
