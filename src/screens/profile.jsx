import React, { useEffect, useState } from 'react'
import Sidebar from '../components/sidebar'
import Gauge from '../components/guage'
import Aos from 'aos'
import 'aos/dist/aos.css'
import '../css/Profile.css'

const Profile = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = '/student-login'
  }
  useEffect(() => {
    Aos.init({
      duration: 700,
      easing: 'ease-in-out',
      mirror: false,
      offset: 0
    })
  }, [])

  // ✅ Get user info from localStorage
  const username = localStorage.getItem('Username')
  const email = localStorage.getItem('email')
  const department = localStorage.getItem('department')
  const student_id = localStorage.getItem('student-id') // <-- important

  const [history, setHistory] = useState([]) // exam history
  const [loading, setLoading] = useState(true) // loading state
  const [error, setError] = useState(null) // error state

  const user = {
    name: username,
    email: email
  }

  const profile = {
    department: department,
    avatar: 'https://i.pravatar.cc/150?img=6' // placeholder avatar
  }

  // ✅ Fetch exam history when profile loads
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

  // ✅ Calculate average safely
  const avgScore =
    history.length > 0
      ? history.reduce(
          (sum, exam) => sum + (exam.score / exam.total_questions) * 100,
          0
        ) / history.length
      : 0

  return (
    <div className='profile-page'>
      <Sidebar user={user} />

      <main className='profile-main' data-aos='zoom-in'>
        {/* Header */}
        <div className='profile-header'>
          <div className='profile-info'>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{profile.department}</p>
          </div>
          <img src={profile.avatar} alt='Avatar' className='profile-avatar' />
        </div>

        {/* Loading / Error Handling */}
        {loading && <p>Loading results...</p>}
        {error && <p className='error'>{error}</p>}

        {!loading && !error && (
          <>
            {/* Insights */}
            <section className='profile-insights'>
              <h3>Insights</h3>
              <div className='insights-container'>
                <Gauge value={avgScore.toFixed(2)} max={100} />
                <div className='insights-text'>
                  <p>
                    Average Score: <strong>{avgScore.toFixed(2)}%</strong>
                  </p>
                  <p>
                    Performance trend:{' '}
                    {avgScore >= 70 ? (
                      <span className='trendUp'>
                        Improving <span className='up'>⬆</span>
                      </span>
                    ) : (
                      <span className='trendDown'>
                        Needs work <span className='down'>⬇</span>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </section>

            {/* Exam History */}
            <section className='profile-history'>
              <h3>Recent Exams</h3>
              {history.length === 0 ? (
                <p>No exams found.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Score</th>
                      <th>Total</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((exam, index) => (
                      <tr key={index}>
                        <td>{exam.subject_name}</td>
                        <td>{exam.score}</td>
                        <td>{exam.total_questions}</td>
                        <td>{new Date(exam.taken_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default Profile
