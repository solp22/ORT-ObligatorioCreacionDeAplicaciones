import { useState, useEffect } from 'react'
import './ProfileInfo.css'
import { apiFetch } from '../services/api'
import { getCompras } from '../services/compras'
import { logout } from '../services/auth'
import { useNavigate } from 'react-router'

function ProfileInfo() {
  const [user, setUser] = useState(null)
  const [lastCompra, setLastCompra] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const cargar = async () => {
      try {
        const userData = await apiFetch('/api/usuarios/me')
        setUser(userData.user)
      } catch (error) {
        console.error(error.message)
      }

      try {
        const compras = await getCompras()
        if (compras.length > 0) {
          setLastCompra(compras[0])
        }
      } catch (error) {
        console.error(error.message)
      }
    }
    cargar()
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="profile-info">
      <div className="profile-header">
        <h2 className="profile-name">{user?.data?.nombre || 'User'}</h2>
        <button className="profile-logout" onClick={handleLogout}>Logout</button>
      </div>
      <div className="profile-details">
        <div className="profile-field">
          <p className="profile-label">Email Address</p>
          <p className="profile-value">{user?.email || ''}</p>
        </div>
        {lastCompra && (
          <>
            <div className="profile-field">
              <p className="profile-label">Phone Number</p>
              <p className="profile-value">{lastCompra.data?.telefono || ''}</p>
            </div>
            <div className="profile-field">
              <p className="profile-label">Address</p>
              <p className="profile-value">{lastCompra.datosCheckout?.direccion || ''}</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ProfileInfo