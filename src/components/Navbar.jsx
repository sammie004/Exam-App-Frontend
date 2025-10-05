import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/Navbar.css'

function Navbar () {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='navbar'>
      <div className='logo1'>ExamApp</div>
      {/* <img src="" alt="" /> */}

      {/* Hamburger menu */}
      <div className='menu-toggle' onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li>
          <Link to='/'>Home</Link>
        </li>
        <li>
          <Link to='/login'>Login</Link>
        </li>
        <li>
          <Link to='/pick'>Sign Up</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
