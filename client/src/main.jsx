import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'
import Loader from './components/Loader.jsx'

const queryClient = new QueryClient()

function Root() {
  // Show the coin loader on every fresh page load
  const [booting, setBooting] = useState(true)

  return (
    <>
      {booting && <Loader duration={2400} onDone={() => setBooting(false)} />}
      {/* App is always mounted so React Router state isn't lost,
          but it's visually hidden behind the loader until booting = false */}
      <div style={{ visibility: booting ? 'hidden' : 'visible' }}>
        <App />
      </div>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Root />
    </QueryClientProvider>
  </StrictMode>,
)