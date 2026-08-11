import { useEffect, useState } from 'react'

function Applications({ onBack, selectedStatus }) {
  const [applications, setApplications] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [companyName, setCompanyName] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')
  const [status, setStatus] = useState('Applied')
  const [applicationDate, setApplicationDate] = useState('')
  const [jobLink, setJobLink] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    getApplications()
  }, [])

  const getApplications = async () => {
    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        'https://job-application-tracker-xg2r.onrender.com/api/applications',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (response.ok) {
        setApplications(data.applications)
      }
    } catch (error) {
      alert('Unable to load applications')
    }
  }

  const clearForm = () => {
    setCompanyName('')
    setJobTitle('')
    setLocation('')
    setJobType('')
    setStatus('Applied')
    setApplicationDate('')
    setJobLink('')
    setNotes('')
    setEditingId(null)
    setShowForm(false)
  }

  const handleAddApplication = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        'https://job-application-tracker-xg2r.onrender.com/api/applications',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Application added successfully')
        clearForm()
        getApplications()
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert('Unable to connect to server')
    }
  }

  const handleEdit = (application) => {
    setEditingId(application.id)
    setCompanyName(application.company_name)
    setJobTitle(application.job_title)
    setLocation(application.location)
    setJobType(application.job_type)
    setStatus(application.status)
    setApplicationDate(application.application_date.split('T')[0])
    setJobLink(application.job_link || '')
    setNotes(application.notes || '')
    setShowForm(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `https://job-application-tracker-xg2r.onrender.com/api/applications/${editingId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Application updated successfully')
        clearForm()
        getApplications()
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert('Unable to connect to server')
    }
  }

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `https://job-application-tracker-xg2r.onrender.com/api/applications/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Application deleted successfully')
        getApplications()
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert('Unable to connect to server')
    }
  }

  const displayedApplications = selectedStatus
    ? applications.filter(
        (application) => application.status === selectedStatus
      )
    : applications

  return (
    <div className="applications">
      <h1>My Applications</h1>

      {selectedStatus && (
        <p>Showing {selectedStatus} applications</p>
      )}

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Application'}
      </button>

      {showForm && (
        <form onSubmit={editingId ? handleUpdate : handleAddApplication}>
          <input
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Type"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>

          <input
            type="date"
            value={applicationDate}
            onChange={(e) => setApplicationDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Link"
            value={jobLink}
            onChange={(e) => setJobLink(e.target.value)}
          />

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit">
            {editingId ? 'Update Application' : 'Save Application'}
          </button>
        </form>
      )}

      {displayedApplications.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        displayedApplications.map((application) => (
          <div className="application-box" key={application.id}>
            <h2>{application.company_name}</h2>
            <p>{application.job_title}</p>
            <p>{application.location}</p>
            <p>Job Type: {application.job_type}</p>
            <p>Status: {application.status}</p>
            <p>Applied on: {application.application_date}</p>
            <p>{application.notes}</p>

            <button onClick={() => handleEdit(application)}>
              Edit
            </button>

            <button onClick={() => handleDelete(application.id)}>
              Delete
            </button>
          </div>
        ))
      )}

      <button onClick={onBack}>
        ← Back to Dashboard
      </button>
    </div>
  )
}

export default Applications

