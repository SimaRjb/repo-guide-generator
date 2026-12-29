import { useState } from 'react'
import axios from 'axios'
import Markdown from 'react-markdown'

const API_URL = 'http://localhost:3001/api/guide'

function App() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const { data } = await axios.post(API_URL, { url })
      setResult(data)
    } catch (err) {
      // no response means the server couldn't be reached at all
      setError(err.response ? err.response.data.error : 'Could not reach the server. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Repo Guide Generator</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="url">GitHub repository link</label>
        <input
          id="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://github.com/owner/repo"
        />
        <button type="submit" disabled={loading}>Get guide</button>
      </form>

      {loading && <p>Writing your guide, this can take a little while…</p>}
      {error && <p className="error">{error}</p>}
      {result && (
        <article>
          <h2>Guide for {result.repo}</h2>
          {/* skipHtml drops stray tags like <b> that the AI sometimes adds */}
          <Markdown skipHtml>{result.guide}</Markdown>
        </article>
      )}
    </main>
  )
}

export default App
