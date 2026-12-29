import { useState } from 'react'
import './App.css'

function App() {
  const [username, setUsername] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function searchUser() {
    if (!username.trim()) {
      setError('Please enter a GitHub username.')
      setUser(null)
      return
    }

    setUser(null)
    setError(null)
    setLoading(true)

    try {
      const res = await fetch(`https://api.github.com/users/${username.trim()}`)
      if (res.status === 404) {
        throw new Error(`No GitHub user found for "${username.trim()}".`)
      }
      if (!res.ok) {
        throw new Error('Something went wrong. Please try again.')
      }
      const data = await res.json()
      setUser(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') searchUser()
  }

  const showInitial = !user && !error && !loading

  return (
    <div className="page">
      <div className="search-card">
        <h1 className="heading">GitHub User Finder</h1>
        <p className="subtitle">Search a GitHub username to see profile details.</p>

        <div className="search-row">
          <input
            type="text"
            name="username"
            className="search-input"
            placeholder="Enter GitHub username…"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="GitHub username"
          />
          <button
            className="search-btn"
            onClick={searchUser}
            disabled={loading}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>

        {error && (
          <p className="message message--error">{error}</p>
        )}

        {showInitial && (
          <p className="message message--hint">
            No user yet. Try searching for &apos;octocat&apos;.
          </p>
        )}
      </div>

      {user && (
        <div className="profile-card">
          <div className="profile-header">
            <img
              className="avatar"
              src={user.avatar_url}
              alt={`${user.login}'s avatar`}
            />
            <div className="profile-identity">
              <h2 className="profile-name">{user.name || user.login}</h2>
              <a
                className="profile-login"
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
              >
                @{user.login}
              </a>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{user.followers}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat">
              <span className="stat-value">{user.following}</span>
              <span className="stat-label">Following</span>
            </div>
            <div className="stat">
              <span className="stat-value">{user.public_repos}</span>
              <span className="stat-label">Repos</span>
            </div>
          </div>

          <ul className="profile-details">
            {user.location && (
              <li>
                <span className="detail-label">Location</span>
                <span className="detail-value">{user.location}</span>
              </li>
            )}
            {user.company && (
              <li>
                <span className="detail-label">Company</span>
                <span className="detail-value">{user.company}</span>
              </li>
            )}
            {user.blog && (
              <li>
                <span className="detail-label">Website</span>
                <a
                  className="detail-link"
                  href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {user.blog}
                </a>
              </li>
            )}
          </ul>

          <a
            className="github-link"
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub →
          </a>
        </div>
      )}
    </div>
  )
}

export default App
