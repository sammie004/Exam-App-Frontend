import React from 'react'
import '../css/sidebar.css'

const Sidebar = ({ user }) => {
  // Generate initials from user name
  const getInitials = name => {
    if (!name) return 'U'
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }
  const handleLogut = () => {
    localStorage.removeItem('Username')
    localStorage.removeItem('token')
    localStorage.removeItem('student-id')
    localStorage.removeItem('department')
    alert(`logged out successfully`)
    window.location.href = '/student-login'
  }
  return (
    <aside className='sidebar'>
      <h2 className='logo'>Exam App!</h2>

      <ul className='nav'>
        <li>
          <a href='/Student-Dashboard'>Home</a>
        </li>
        <li>
          <a href='/Student-Dashboard/Exams'>Exams</a>
        </li>
        <li>
          <a href='/Student-Dashboard/Results'>Results</a>
        </li>
        <li>
          <a href='/Student-Dashboard/Profile'>Profile</a>
        </li>
        <li>
          <a href='/Student-Dashboard/Settings'>Settings</a>
        </li>
      </ul>

      {/* Bottom Section */}
      <div className='sidebar-footer'>
        <div className='logout' onClick={handleLogut}>
          <p className='log'>logout</p>
        </div>
        {/* <button className="logout-btn" onClick={onLogout}>🚪 Logout</button> */}
        <div className='user-info'>
          <div className='avatar'>{getInitials(user?.name)}</div>
          <div className='details'>
            <p className='user-name'>{user?.name || 'Student'}</p>
            <p className='user-email'>{user?.email || 'student@email.com'}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
