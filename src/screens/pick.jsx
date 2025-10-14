import { Link } from 'react-router-dom'
import Aos from 'aos'
import 'aos/dist/aos.css'
import SplitText from '../components/split-text'
import '../css/Pick.css'
import { useEffect } from 'react'

const Pick = () => {
  useEffect(() => {
    Aos.init({
      duration: 2000,
      easing: 'ease-in-out-back',
      once: true,
      mirror: false
    })
  })
  const handleAnimationComplete = () => {
    console.log('All letters have animated!')
  }
  return (
    <div className='pick-container'>
      <h1 className='pick-title'>
        <SplitText
          text='Who are you ?'
          delay={100}
          duration={0.6}
          ease='power3.out'
          splitType='chars'
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin='-100px'
          textAlign='center'
          onLetterAnimationComplete={handleAnimationComplete}
        />
      </h1>
      <div className='card-container'>
        <Link
          to='/student'
          className='role-card student-card'
          data-aos='zoom-in-right'
          onMouseEnter={e => (
            (e.currentTarget.style.scale = 1.2),
            (e.currentTarget.style.transition = 'all 0.3s ease-in-out')
          )}
          onMouseLeave={e => (
            (e.currentTarget.style.scale = 1),
            (e.currentTarget.style.transition = 'all 0.3s ease-in-out')
          )}
        >
          <span className='emoji'>🧑🏻‍🎓</span>
          <h2>Student</h2>
        </Link>
        <Link
          to='/lecture-auth'
          className='role-card teacher-card'
          data-aos='zoom-in-left'
          onMouseEnter={e => (
            (e.currentTarget.style.scale = 1.2),
            (e.currentTarget.style.transition = 'all 0.3s ease-in-out')
          )}
          onMouseLeave={e => (
            (e.currentTarget.style.scale = 1),
            (e.currentTarget.style.transition = 'all 0.3s ease-in-out')
          )}
        >
          <span className='emoji'>👩🏻‍🏫</span>
          <h2>Teacher</h2>
        </Link>
      </div>
    </div>
  )
}

export default Pick
