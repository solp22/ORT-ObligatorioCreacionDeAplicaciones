import './Nav.css'
import rareLogo from '../assets/rareLogo.png'
import { useNavigate } from 'react-router'
import { estaLogueado } from '../services/api'


function Nav({ onCategorySelect, onCartClick, cartItems = [] }) {
  const navigate = useNavigate()

  const handleCategoryClick = (e, category) => {
    e.preventDefault()
    onCategorySelect(category)
    setTimeout(() => {
      document.getElementById('shop-category').scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const handleProfile = (e) => {
    e.preventDefault()
    if (estaLogueado()) {
      navigate('/profile')
    } else {
      navigate('/login')
    }
  }

  const totalItems = cartItems.reduce((sum, i) => sum + (i.cantidad || 0), 0)
  return (
    <nav className="nav">
      <div className="nav-logo">
        <img src={rareLogo} alt="Rare Beauty" />
      </div>
      <div className="nav-links">
        {["Face", "Body", "Eye", "Lip"].map((cat) => (
          <a key={cat} href="#" onClick={(e) => handleCategoryClick(e, cat)}>
            {cat}
          </a>
        ))}
      </div>
      <div className="nav-actions">
        <a href="#" onClick={handleProfile}>Profile</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onCartClick() }}>
          Cart ({totalItems})
        </a>
      </div>
    </nav>
  )
}

export default Nav