import React, { useEffect, useState, useCallback, useRef } from 'react'
import { useLocation, useParams, useNavigate } from 'react-router-dom'
import '../css/ExamPage.css'

const ExamPage = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const exam = location.state

  const [examData, setExamData] = useState(exam || null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(60 * 45) // start at 0; we'll initialize properly
  const [loading, setLoading] = useState(!exam)
  const [error, setError] = useState(null)

  // Fetch exam details if opened via URL (refresh or direct link)
  useEffect(() => {
    if (!exam && id) {
      setLoading(true)
      const department = localStorage.getItem('department') // fallback from storage
      fetch(`http://localhost:3000/subjects/${id}/${department}`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch exam details')
          return res.json()
        })
        .then(data => {
          setExamData({
            subject_id: id,
            course: data.code || 'N/A',
            title: data.name || 'Untitled Exam',
            duration: 45, // default duration (minutes)
            department
          })
          setLoading(false)
        })
        .catch(err => {
          setError(err.message)
          setLoading(false)
        })
    } else if (exam) {
      // If state is passed, set examData from it (already in initial state), time will be initialized by timer effect
      setExamData(exam)
    }
  }, [id, exam])

  // Load questions once examData is ready (do NOT reset timer here)
  useEffect(() => {
    if (!examData) return
    fetch(
      `http://localhost:3000/questions/questions/${examData.subject_id}/${examData.department}`
    )
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch questions')
        return res.json()
      })
      .then(data => {
        setQuestions(data.questions || [])
        // only update course/title if missing
        setExamData(prev => ({
          ...prev,
          course: prev.course || (data.subject && data.subject.code),
          title: prev.title || (data.subject && data.subject.name)
        }))
      })
      .catch(err => setError(err.message))
  }, [examData?.subject_id, examData?.department])

  // submitExam uses current answers/questions
  const submitExam = useCallback(async () => {
    let score = 0
    questions.forEach(q => {
      if (answers[q.question_id] === q.correct_option) score++
    })

    const student_id = localStorage.getItem('student-id')

    try {
      const res = await fetch('http://localhost:3000/exam/submit-exam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          student_id,
          subject_id: examData.subject_id,
          answers: Object.entries(answers).map(([qid, chosen]) => ({
            question_id: parseInt(qid, 10),
            chosen_option: chosen
          }))
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Submission failed')

      alert(
        `✅ Submitted! Score: ${data.score}/${data.totalQuestions} (${data.percentage}%)`
      )
      navigate('/Student-Dashboard')
    } catch (err) {
      alert(`❌ ${err.message}`)
      setTimeout(() => {
        navigate(`/Student-Dashboard`)
      }, 1500)
    }
  }, [answers, questions, navigate, examData])

  // keep a ref to the latest submitExam so timer effect doesn't need it in deps
  const submitExamRef = useRef(submitExam)
  useEffect(() => {
    submitExamRef.current = submitExam
  }, [submitExam])

  // Timer: initialize once for this exam and start a single interval
  useEffect(() => {
    if (!examData) return

    // Only initialize timeLeft if it's not already running (> 0)
    setTimeLeft(prev => {
      if (typeof prev === 'number' && prev > 0) return prev
      const dur = parseInt(examData.duration, 10)
      const secs = Number.isFinite(dur) ? dur * 60 : 0
      return secs
    })

    // start countdown interval (we don't include timeLeft or submitExam in deps)
    let timerId = setInterval(() => {
      setTimeLeft(prev => {
        // if prev is invalid, treat as 0
        if (typeof prev !== 'number' || isNaN(prev)) return 0

        if (prev <= 1) {
          clearInterval(timerId)
          // call latest submitExam
          try {
            submitExamRef.current && submitExamRef.current()
          } catch (err) {
            console.error('Error auto-submitting exam:', err)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      clearInterval(timerId)
    }
    // only re-run when a different exam loads
  }, [examData?.subject_id])

  // Safe formatter
  const formatTime = seconds => {
    if (typeof seconds !== 'number' || isNaN(seconds) || seconds <= 0)
      return '00:00'
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`
  }

  const handleAnswer = (qid, option) => {
    setAnswers(prev => ({ ...prev, [qid]: option }))
  }

  if (loading) return <p>Loading exam...</p>
  if (error) return <p>{error}</p>
  if (!examData) return <p>No exam selected.</p>

  return (
    <div className='exam-page'>
      <h2>
        {examData.course} – {examData.title}
      </h2>
      <p>Duration: {examData.duration} mins</p>
      <p className='timer'>
        Time Left: <strong>{formatTime(timeLeft)}</strong>
      </p>

      {questions.map(q => (
        <div key={q.question_id} className='question'>
          <p>{q.question_text}</p>
          {JSON.parse(q.options).map(opt => (
            <label key={opt}>
              <input
                type='radio'
                name={`q-${q.question_id}`}
                value={opt}
                checked={answers[q.question_id] === opt}
                onChange={() => handleAnswer(q.question_id, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitExam} className='sub'>
        Submit Exam
      </button>
    </div>
  )
}

export default ExamPage
