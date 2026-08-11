import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard'
import Applications from './Applications'

function App() {
  const [showSignup, setShowSignup] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showApplications, setShowApplications] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'https://job-application-tracker-xg2r.onrender.com/api/auth/signup',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Signup successful')
        setShowSignup(false)
        setName('')
        setEmail('')
        setPassword('')
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert('Unable to connect to server')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'https://job-application-tracker-xg2r.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Login successful')

        localStorage.setItem('token', data.token)

        setEmail('')
        setPassword('')
        setShowDashboard(true)
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert('Unable to connect to server')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setShowDashboard(false)
    setShowApplications(false)
    setSelectedStatus(null)
  }

  if (showApplications) {
    return (
      <Applications
        onBack={() => setShowApplications(false)}
        selectedStatus={selectedStatus}
      />
    )
  }

  if (showDashboard) {
    return (
      <Dashboard
        onApplications={(status) => {
          setSelectedStatus(status)
          setShowApplications(true)
        }}
        onLogout={handleLogout}
      />
    )
  }

  if (showSignup) {
    return (
      <div className="app">
        <div className="login-box">
          <img
            src="/logo.png"
            alt="Job Application Tracker"
            className="login-logo"
          />

          <h1>Create Account</h1>
          <p>Join Job Application Tracker</p>

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Sign Up</button>
          </form>

          <p className="signup-text">
            Already have an account?{' '}
            <span onClick={() => setShowSignup(false)}>
              Login
            </span>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="login-box">
        <img
          src="/logo.png"
          alt="Job Application Tracker"
          className="login-logo"
        />

        <h1>Job Application Tracker</h1>
        <p>Sign in to manage your job applications</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p className="signup-text">
          New here?{' '}
          <span onClick={() => setShowSignup(true)}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  )
}

export default App

