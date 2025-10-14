import React, { useEffect, useState } from 'react'
import Sidebar from './../components/sidebar'
import Modal from './../components/modal'
import AOS from 'aos'
import 'aos/dist/aos.css'
import '../css/Settings.css'

const Settings = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = '/student-login'
  }
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-in-out' })
  }, [])

  const username = localStorage.getItem('Username')
  const email = localStorage.getItem('email')
  // const department = localStorage.getItem('department')
  const user = {
    name: username,
    email: email
  }
  const [name, setName] = useState('')
  const [theme, setTheme] = useState('light')
  const [notifications, setNotifications] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [confirmationText, setConfirmationText] = useState('')

  const handleThemeChange = e => setTheme(e.target.value)
  const handleToggleNotifications = () => setNotifications(!notifications)

  const handleDeleteClick = () => setShowModal(true)

  const handleConfirmDelete = () => {
    if (confirmationText === 'DELETE') {
      const id = localStorage.getItem('student-id')
      const url = `http://localhost:3000/delete/${id}`
      fetch(url, {
        method: 'delete',
        headers: {
          'content-type': 'application/json'
        }
      })
      alert('Account deleted!')
      localStorage.clear()
      setShowModal(false)
      setConfirmationText('')
      window.location.href = '/student-login'
      // 🔥 Call API here to delete account
    } else {
      alert('You must type DELETE to confirm.')
    }
  }

  const handleUpdate = async () => {
    const id = localStorage.getItem('student-id')
    const url = `http://localhost:3000/edit-info/${id}`
    const response = await fetch(url, {
      method: 'put',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ full_name: username, email: email })
    })
    const data = await response.json()
    if (!data.ok) {
      alert(`${data}`)
    } else {
      alert(`user details updated successfully`)
    }
  }

  return (
    <div className='settings-page'>
      <Sidebar user={user} />

      <main className='settings-main'>
        <h2>⚙️ Settings</h2>

        {/* Profile Section */}
        <section className='settings-section' data-aos='fade-up'>
          <h3>Profile</h3>
          <form>
            <label>
              Name
              <input
                type='text'
                value={name}
                onChange={() => setName(name)}
                defaultValue='Samuel Ndih'
              />
            </label>
            <label>
              Email
              <input type='email' value={email} />
            </label>
            <label>
              Change Password
              <input type='password' placeholder='New password' />
            </label>
            <button className='sub-btn' onClick={handleUpdate}>
              Save Changes
            </button>
          </form>
        </section>

        {/* Preferences */}
        <section className='settings-section'>
          <h3>Preferences</h3>
          <div className='settings-option'>
            <label>Theme</label>
            <select value={theme} onChange={handleThemeChange}>
              <option value='light'>Light</option>
              <option value='dark'>Dark</option>
              <option value='system'>System Default</option>
            </select>
          </div>

          <div className='settings-option'>
            <label>Notifications</label>
            <input
              type='checkbox'
              checked={notifications}
              onChange={handleToggleNotifications}
            />
          </div>
        </section>

        {/* Danger Zone */}
        <section className='settings-section danger'>
          <h3>Danger Zone</h3>
          <button className='delete-btn' onClick={handleDeleteClick}>
            Delete Account
          </button>
        </section>
      </main>

      {/* 🔥 Modal Component */}
      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmDelete}
        confirmationText={confirmationText}
        setConfirmationText={setConfirmationText}
      />
    </div>
  )
}

export default Settings
