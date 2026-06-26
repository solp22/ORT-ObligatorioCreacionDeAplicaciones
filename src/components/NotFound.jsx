import { useNavigate } from 'react-router'
import './NotFound.css'

function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="notfound">
      <div className="notfound-glow notfound-glow-1" />
      <div className="notfound-glow notfound-glow-2" />
      <div className="notfound-content">
        <p className="notfound-eyebrow">Page not found</p>
        <h1 className="notfound-code">404</h1>
        <p className="notfound-message">Sorry, we can't find the page you're looking for.</p>
        <button className="notfound-btn" onClick={() => navigate('/home')}>Back to Home</button>
      </div>
    </div>
  )
}

export default NotFound