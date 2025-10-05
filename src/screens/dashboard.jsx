import React, { useState, useEffect } from 'react'
import Sidebar from './../components/sidebar'
import '../css/Dashboard.css'

const StudentDashboard = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = '/student-login'
  }
  const username = localStorage.getItem('Username')
  const email = localStorage.getItem('email')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])
  // const department = localStorage.getItem('department')
  const student_id = localStorage.getItem('student-id') // <-- important
  const user = {
    name: username,
    email: email
  }
  const viewResults = () => {
    window.location.href = '/Student-Dashboard/Results'
  }
  // ✅ Correct useState declaration
  useEffect(() => {
    if (!student_id) {
      setError('No student ID found in localStorage')
      setLoading(false)
      return
    }

    fetch(`http://localhost:3000/get-results/${student_id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch results')
        }
        return res.json()
      })
      .then(data => {
        setHistory(data.message || data) // adapt if backend sends {message: [...]}
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [student_id])

  const handleLogout = () => {
    console.log('Logging out...')
    window.location.href = '/login'
    // Later: clear tokens, session, etc.
  }

  return (
    <div className='dashboard'>
      <Sidebar user={user} onLogout={handleLogout} />

      <main className='main'>
        <header className='topbar'>
          <h2>Welcome back, {user.name.split(' ')[0]}!</h2>
        </header>

        <section className='cards'>
          <div className='card'>
            <h3>📚 Upcoming Classes</h3>
            <p>Next: Software Engineering @ 10:00 AM</p>
          </div>
          <div className='card'>
            <h3>📊 GPA</h3>
            <p>3.8 / 5.0</p>
          </div>
          <div className='card'>
            <h3>🔔 Notifications</h3>
            <p>You have 2 new announcements.</p>
            {/* <div className="red"></div> */}
            <p className='red'></p>
          </div>
        </section>

        {/* Exam History Table */}
        <div className='exam-history'>
          <h2>Exam History</h2>
          {loading && <p>Loading...</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {!loading && !error && (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Total Questions</th>
                    <th>Score</th>
                    <th>Percentage (%)</th>
                    <th>Date Taken</th>
                  </tr>
                </thead>
                <tbody>
                  {history.slice(0, 5).map((exam, index) => (
                    <tr key={index}>
                      <td>{exam.subject_name}</td>
                      <td>{exam.total_questions}</td>
                      <td>{exam.score}</td>
                      <td>{exam.percentage}%</td>
                      <td>{new Date(exam.taken_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
                <button className='view' onClick={viewResults}>
                  View all results
                </button>
              </table>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default StudentDashboard
