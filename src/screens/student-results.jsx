import Sidebar from '../components/sidebar'
import { useState, useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
import '../css/student-results.css'

const Results = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = '/student-login'
  }
  useEffect(() => {
    Aos.init({
      duration: 700,
      mirror: false,
      easing: 'ease-in-out',
      offset: 0
    })
  }, [])

  const username = localStorage.getItem('Username')
  const email = localStorage.getItem('email')
  const student_id = localStorage.getItem('student-id') // make sure you store this at login
  const user = {
    name: username,
    email: email
  }

  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!student_id) {
      setError("No student ID found in localStorage")
      setLoading(false)
      return
    }

    fetch(`http://localhost:3000/get-results/${student_id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch results")
        }
        return res.json()
      })
      .then(data => {
        // if backend sends {message: [...results]} adjust accordingly
        setHistory(data.message || data) 
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [student_id])

  return (
    <div className='main-content'>
      <Sidebar user={user} />

      <div className='exam-History' data-aos="zoom-in">
        <h2>Exam History</h2>

        {loading && <p>Loading results...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!loading && !error && (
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
              {history.map((exam, index) => (
                <tr key={index}>
                  <td>{exam.subject_name || exam.subject}</td>
                  <td>{exam.total_questions}</td>
                  <td>{exam.score}</td>
                  <td>{exam.percentage}%</td>
                  <td>{new Date(exam.taken_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Results
