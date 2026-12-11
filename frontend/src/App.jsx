
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')
  const [lastChecked, setLastChecked] = useState(null)

  async function fetchMessage() {
    setStatus('loading')

    try {
      const response = await fetch('/api/message')

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const result = await response.json()

      setData(result)
      setStatus('connected')
    } catch (error) {
      console.error(error)
      setData(null)
      setStatus('disconnected')
    } finally {
      setLastChecked(new Date().toLocaleTimeString())
    }
  }

  useEffect(() => {
    fetchMessage()
  }, [])

  return (
    <main className="container">
      <header>
        <span className="eyebrow">CI/CD LEARNING LAB</span>
        <h1>Deployment Playground V2</h1>
        <p>From code commit to a running application.</p>
      </header>

      <section className="card">
        <div className="status-row">
          <h2>Backend connectivity</h2>
          <span className={`badge ${status}`}>
            {status}
          </span>
        </div>

        <p className="label">Message from Spring Boot</p>

        <h3>
          {status === 'loading'
            ? 'Connecting...'
            : data?.message || 'Backend unavailable'}
        </h3>

        <div className="details">
          <div>
            <span className="label">Backend version</span>
            <strong>{data?.version || '—'}</strong>
          </div>

          <div>
            <span className="label">Last checked</span>
            <strong>{lastChecked || '—'}</strong>
          </div>
        </div>

        <button
          onClick={fetchMessage}
          disabled={status === 'loading'}
        >
          {status === 'loading'
            ? 'Checking...'
            : 'Refresh message'}
        </button>
      </section>

      <footer>
        React · Spring Boot · GitHub Actions
      </footer>
    </main>
  )
}

export default App
