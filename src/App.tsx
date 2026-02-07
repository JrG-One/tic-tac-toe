import ErrorBoundary from './components/ErrorBoundary'
import Game from './components/Game'
import './index.css'

function App() {
  return (
    <ErrorBoundary>
      <div className="app-container">
        <Game />
      </div>
    </ErrorBoundary>
  )
}

export default App
