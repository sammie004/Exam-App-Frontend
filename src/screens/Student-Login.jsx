import React, { useEffect, useState } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Modal from 'react-modal'
import '../css/Login.css'

const StudentLogin = () => {
  useEffect(() => {
    Aos.init({
      duration: 2000,
      easing: 'ease-in-out-back',
      once: true,
      mirror: false
    })
  }, [])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [Mssg, setMssg] = useState('')

  const handleLogin = async e => {
    e.preventDefault()
    if (!email || !password) {
      setIsModalOpen(true)
      setMssg('Those fields can’t be left empty ❌')
      setTimeout(() => setIsModalOpen(false), 3000)
      return
    }

    try {
      const url = 'http://localhost:3000/api/student/login'
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        setIsModalOpen(true)
        setMssg(`❌ ${data.message}`)
        setTimeout(() => setIsModalOpen(false), 3000)
        return
      }

      setIsModalOpen(true)
      setMssg('✅ Login successful!')
      setTimeout(() => setIsModalOpen(false), 2000)

      // Store user info
      localStorage.setItem('token', data.token)
      localStorage.setItem('Username', data.Username)
      localStorage.setItem('student-id', data.student_id)
      localStorage.setItem('email', data.email)
      localStorage.setItem('department', data.department)

      // Redirect
      setTimeout(() => {
        window.location.href = '/Student-Dashboard'
      }, 2000)
    } catch (error) {
      setIsModalOpen(true)
      setMssg(`❌ ${error.message}`)
      setTimeout(() => setIsModalOpen(false), 3000)
    }
  }

  return (
    <div>
      <div className='Login-container'>
        <h2>Login!</h2>
        <form onSubmit={handleLogin} className='login-form'>
          <div className='input-group'>
            <input
              type='email'
              placeholder='Email'
              value={email}
              onChange={e => setEmail(e.target.value)}
              className='input-field'
              required
            />
            <input
              type='password'
              placeholder='Password...'
              value={password}
              onChange={e => setPassword(e.target.value)}
              className='input-field'
              required
            />
          </div>
        </form>

        <p className='redirecter'>
          Don't have an account? <a href='/student'>Sign Up</a>
        </p>

        <button
          type='submit'
          className='button'
          data-aos='fade-up'
          onClick={handleLogin}
        >
          Login
        </button>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        className={`toast-content ${
          Mssg.startsWith('✅')
            ? 'toast-success toast-enter'
            : 'toast-error toast-enter'
        }`}
        overlayClassName='toast-overlay'
      >
        <div>
          <span>{Mssg}</span>
        </div>
      </Modal>
    </div>
  )
}

export default StudentLogin
