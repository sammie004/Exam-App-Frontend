import React, { useState, useEffect } from 'react'
import '../src/css/LecturerAuth.css'
import Modal from 'react-modal'

Modal.setAppElement('#root') // important for accessibility

const images = [
  '../images/male1.jpg',
  '../images/femaile1.jpg',
  '../images/male2.jpg'
]

const LecturerAuth = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState('')
  const [email, setEmail] = useState('')
  const [full_name, setFullName] = useState('')
  const [department, setDepartment] = useState('')
  const [password, setPassword] = useState('')
  const [currentImage, setCurrentImage] = useState(0)

  // Cycle through background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const redirect = () => {
    window.location.href = '/lecturer-dashboard'
  }

  const handleSignUp = () => {
    if (!full_name || !email || !department || !password) {
      setModalMessage('Those fields can’t be left empty')
      setIsModalOpen(true)
      setTimeout(() => {
        setIsModalOpen(false)
      }, 3000)
      return
    }

    if (password.length < 8) {
      setModalMessage('Your password is too short (minimum 8 characters)')
      setIsModalOpen(true)
      setTimeout(() => {
        setIsModalOpen(false)
      }, 3000)
      return
    }

    // Success
    setModalMessage('✅ Sign-up successful!')
    setIsModalOpen(true)
    setTimeout(() => {
      setIsModalOpen(false)
      setIsSignUp(false)
    }, 3000)
  }

  return (
    <div className='auth-wrapper'>
      {/* LEFT SIDE - IMAGE SLIDESHOW */}
      <div
        className='auth-left'
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      >
        <div className='overlay'>
          <div className='overlay-text'>
            <h1>Empower Learning.</h1>
            <p>Manage courses, results, and progress seamlessly.</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - AUTH FORM */}
      <div className='auth-right'>
        <div className='auth-card'>
          <h2 className='form-title'>
            {isSignUp ? 'Create Your Account' : 'Welcome Back To Exam App!'}
          </h2>

          <form className='auth-form'>
            {isSignUp && (
              <>
                <input
                  type='text'
                  placeholder='Full Name'
                  value={full_name}
                  onChange={e => setFullName(e.target.value)}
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
                  <option value='software engineering'>
                    Software Engineering
                  </option>
                  <option value='mechanical engineering'>
                    Mechanical Engineering
                  </option>
                  <option value='medicine'>Medicine</option>
                  <option value='computer information systems'>
                    Computer Information Systems
                  </option>
                </select>
              </>
            )}
            <input
              type='email'
              placeholder='Email Address'
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type='password'
              placeholder='Password'
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <button
              type='submit'
              className='auth-btn'
              onClick={e => {
                e.preventDefault()
                if (isSignUp) {
                  handleSignUp()
                } else {
                  redirect()
                }
              }}
            >
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <p className='toggle-text'>
            {isSignUp ? 'Already have an account?' : 'New to the platform?'}
            <span onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? ' Sign In' : ' Create one'}
            </span>
          </p>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        className={`toast-content ${
          modalMessage.startsWith('✅')
            ? 'toast-success toast-enter'
            : 'toast-error toast-enter'
        }`}
        overlayClassName='toast-overlay'
      >
        <div>
          <span>{modalMessage}</span>
        </div>
      </Modal>
    </div>
  )
}

export default LecturerAuth
