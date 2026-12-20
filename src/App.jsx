import { useState } from 'react'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <main style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '4rem' }}>
      <h1>Cloud Computing CI/CD Demo</h1>
      <p data-testid="release-version">Version: v3.0 (Auto-Deployed via Jenkins!)</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Deployments Tested: {count}
      </button>
    </main>
  )
}

export default App
