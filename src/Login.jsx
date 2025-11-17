import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from './Modal'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showError, setShowError] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    const user = String(username || '').trim().toLowerCase()
    const pass = String(password || '')

    if (user === 'user' && pass === '123') {
      localStorage.setItem('role', 'user')
      navigate('/user', { replace: true })
      return
    }
    if (user === 'admin' && pass === '123') {
      localStorage.setItem('role', 'admin')
      navigate('/admin', { replace: true })
      return
    }

    setShowError(true)
    setTimeout(() => setShowError(false), 3000)
  }

  return (
    <div className="bg-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username (user / admin)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password (123)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>

      {showError && <Modal message="Invalid username or password" />}
    </div>
  )
}
