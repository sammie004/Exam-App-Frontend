import React, { useEffect, useState } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
import '../css/Login.css'
const StudentLogin = () => {
  useEffect(() => {
    Aos.init({
      duration: 2000,
      easing: 'ease-in-out-back',
      once: true,
      mirror: false
    })
  })
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleLogin = async e => {
    e.preventDefault()
    if (!email || !password) {
      alert('Please fill all the fields')
      return
    }

    try {
      const url = 'http://localhost:3000/api/student/login'
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json() // ✅ FIXED

      if (!response.ok) {
        alert(`❌ ${data.message}`)
        return
      }

      alert(`✅ ${data.message}`)
      localStorage.setItem('token', data.token) // ✅ will now save
      localStorage.setItem('Username', data.Username) // ✅ will now save
      localStorage.setItem('student-id', data.student_id) // ✅ will now save
      localStorage.setItem('email', data.email)
      localStorage.setItem('department', data.department) // ✅ will now save

      window.location.href = '/Student-Dashboard'
    } catch (error) {
      alert(`❌ ${error.message}`)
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
              placeholder='password....'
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
    </div>
  )
}
export default StudentLogin
