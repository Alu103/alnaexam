import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Welcome() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/api/auth/me')
        setUser(res.data.user)
      } catch (err) {
        navigate('/login')
      }
    })()
  }, [])

  async function handleLogout() {
    try {
      await api.post('/api/auth/logout')
    } finally {
      navigate('/login')
    }
  }

  return (
    <div className="auth-container">
      <h2>Welcome{user ? `, ${user.name}` : ''}!</h2>
      {user && <p className="meta">You're logged in as <strong>{user.email}</strong></p>}
      <div style={{display:'flex',gap:12,marginTop:16}}>
        <button onClick={() => navigate('/tasks')}>Go to Tasks</button>
        <button onClick={handleLogout} style={{background:'transparent',border:'1px solid rgba(255,255,255,0.06)',color:'var(--muted)'}}>Logout</button>
      </div>
    </div>
  )
}
