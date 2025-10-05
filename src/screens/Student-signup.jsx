import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect, useState } from 'react'
import Modal from 'react-modal'
import '../css/auth.css'

Modal.setAppElement('#root')

function StudentSignup () {
  const [isOpen, setIsOpen] = useState(false)
  const [mssg, setMssg] = useState('')
  const [full_name, setfull_name] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [department, setDepartment] = useState('')

  useEffect(() => {
    AOS.init({ duration: 600, easing: 'ease-in-out' })
  }, [])

  const handleSignup = async e => {
    e.preventDefault()

    if (password !== confirm) {
      setMssg('❌ Passwords do not match')
      setIsOpen(true)
      return
    }

    try {
      const url = 'http://localhost:3000/api/student/signup'
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'Application/json' },
        body: JSON.stringify({ full_name, email, password, department })
      })
      const data = await response.json()
      if (!data.ok) {
        setMssg(`${data.message}`)
        setIsOpen(true)
        return
      } else {
        setMssg(`${data.message}`)
        setIsOpen(true)
        window.location.href = '/student-login'
        return
      }
    } catch (error) {
      setMssg(error)
    }
  }

  // 🔥 Auto-close after 3s
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false)
      }, 3000) // 3 seconds
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  return (
    <div className='auth-container'>
      <h2>Sign Up!</h2>
      <form onSubmit={handleSignup}>
        <input
          type='text'
          placeholder='Full Name'
          value={full_name}
          onChange={e => setfull_name(e.target.value)}
          required
        />
        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <select
          name='department'
          id='department'
          value={department}
          onChange={e => setDepartment(e.target.value)}
          required
        >
          <option value='' disabled>
            Department
          </option>
          <option value='computer science'>Computer Science</option>
          <option value='software engineering'>Software Engineering</option>
          <option value='mechanical engineering'>Mechanical Engineering</option>
          <option value='medicine'>Medicine</option>
          <option value='computer information systems'>
            Computer Information Systems
          </option>
        </select>
        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <input
          type='password'
          placeholder='Confirm Password'
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          required
        />
        <button type='submit'>Sign Up</button>
      </form>

      <p className='redirect'>
        Already have an account? <a href='/student-login'>Login</a>
      </p>

      {/* ✅ Auto-closing Toast */}
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        className={`toast-content ${
          mssg.startsWith('✅')
            ? 'toast-success toast-enter'
            : 'toast-error toast-enter'
        }`}
        overlayClassName='toast-overlay'
      >
        <div>
          <span>{mssg}</span>
        </div>
      </Modal>
    </div>
  )
}

export default StudentSignup
