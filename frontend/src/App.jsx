import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'

export default function App() {
  const appName = import.meta.env.VITE_APP_NAME || 'DevOps Student App'

  return (
    <div className="container">
      <header className="header">
        <h1>{appName}</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  )
}
