import React, { useState, useEffect } from 'react'
import '../css/AvailableExams.css'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Sidebar from '../components/sidebar'
import { useNavigate } from 'react-router-dom'

const AvailableExams = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = '/student-login'
  }
  const navigate = useNavigate()
  const username = localStorage.getItem('Username')
  const email = localStorage.getItem('email')
  const department = localStorage.getItem('department') // 👈 get dept from storage or fallback

  const user = {
    name: username,
    email: email
  }

  const [exams, setExams] = useState([])

  useEffect(() => {
    Aos.init({
      duration: 700,
      mirror: false,
      easing: 'ease-in-out',
      offset: 0
    })
  }, [])

  // ✅ Fetch subjects from backend
  useEffect(() => {
    fetch(`http://localhost:3000/get-subject/get-by/${department}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch subjects')
        }
        return res.json()
      })
      .then(data => {
        // data.results from your backend controller
        setExams(data.results || [])
      })
      .catch(err => {
        console.error(err)
      })
  }, [department])

  const takeexam = exam => {
    alert(`You're about to take ${exam.name}`)
    navigate(`/Exam/${exam.subject_id}`, { state: { ...exam, department } }) // 👈 pass subject_id instead of static exam.id
  }

  return (
    <div className='exams-container'>
      <Sidebar user={user} />
      <div className='exam-grid'>
        {exams.length > 0 ? (
          exams.map(exam => (
            <div className='exam-card' key={exam.subject_id} data-aos='zoom-in'>
              <div className='exam-info'>
                <h3>{exam.code}</h3>
                <p className='exam-title'>
                  {exam.name.length > 15
                    ? exam.name.substring(0, 15) + '...'
                    : exam.name}
                </p>
                <div className='exam-action' onClick={() => takeexam(exam)}>
                  Take-Exam
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No subjects available for your department yet.</p>
        )}
      </div>
    </div>
  )
}

export default AvailableExams
