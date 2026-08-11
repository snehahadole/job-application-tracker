import { useEffect, useState } from 'react'

function Dashboard({ onApplications, onLogout }) {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const getStats = async () => {
      const token = localStorage.getItem('token')

      try {
        const response = await fetch(
          'https://job-application-tracker-xg2r.onrender.com/api/dashboard/stats',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (response.ok) {
          setStats(data.stats)
        }
      } catch (error) {
        console.log('Unable to load dashboard')
      }
    }

    getStats()
  }, [])

  if (!stats) {
    return <p>Loading dashboard...</p>
  }

  return (
    <div className="dashboard">
      <h1>My Dashboard</h1>
      <p>Track your job applications</p>

      <div className="stats">
        <div className="stat-box">
          <h2>{stats.total}</h2>
          <p>Total Applications</p>
        </div>

        <div
          className="stat-box"
          onClick={() => onApplications('Applied')}
        >
          <h2>{stats.applied}</h2>
          <p>Applied</p>
        </div>

        <div
          className="stat-box"
          onClick={() => onApplications('Interview')}
        >
          <h2>{stats.interview}</h2>
          <p>Interview</p>
        </div>

        <div
          className="stat-box"
          onClick={() => onApplications('Rejected')}
        >
          <h2>{stats.rejected}</h2>
          <p>Rejected</p>
        </div>

        <div
          className="stat-box"
          onClick={() => onApplications('Selected')}
        >
          <h2>{stats.selected}</h2>
          <p>Selected</p>
        </div>
      </div>

      <button onClick={() => onApplications(null)}>
        View Applications
      </button>

      <button onClick={onLogout}>
        Logout
      </button>
    </div>
  )
}

export default Dashboard
