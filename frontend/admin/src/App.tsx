import { useState, useEffect } from 'react'
import LoginPage from './_legacy/LoginPage'
import DashboardPage from './_legacy/DashboardPage'
import { clearToken } from './api/client'

export default function App() {
  const [authed, setAuthed] = useState(() => {
    console.log('--- ADMIN_APP_BOOT ---');
    return !!localStorage.getItem('ironex_admin_token');
  })

  const handleLogin = () => setAuthed(true)

  const handleLogout = () => {
    clearToken()
    setAuthed(false)
  }

  if (!authed) {
    return <LoginPage onLogin={handleLogin} />
  }

  return <DashboardPage onLogout={handleLogout} />
}
