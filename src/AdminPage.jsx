import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminPage() {
  const [text, setText] = useState('Please wait...')
  const [ready, setReady] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const rawRole = localStorage.getItem('role')
    const role = rawRole ? String(rawRole).trim().toLowerCase() : null

    if (!role) {
      setText('No active session — redirecting to login...')
      const t = setTimeout(() => navigate('/', { replace: true }), 1000)
      return () => clearTimeout(t)
    }

    if (role !== 'admin') {
      setText('Access denied — redirecting...')
      const t = setTimeout(() => {
        if (role === 'user') navigate('/user', { replace: true })
        else navigate('/', { replace: true })
      }, 800)
      return () => clearTimeout(t)
    }

    setText('Please wait...')
    const t = setTimeout(() => {
      setText('Welcome — Logged in as Admin')
      setReady(true)
    }, 3000)

    return () => clearTimeout(t)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('role')
    navigate('/', { replace: true })
  }

  return (
    <div className="center-page">
      <div style={{ textAlign: 'center' }}>
        <h1>{text}</h1>
        {ready && (
          <div style={{ marginTop: 16 }}>
            <button className="btn btn-elite" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  )
}
