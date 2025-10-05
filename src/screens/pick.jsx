import { Link } from 'react-router-dom'
import Aos from 'aos'
import 'aos/dist/aos.css'
import '../css/Pick.css'
import { useEffect } from 'react'

const Pick = () => {
    useEffect(()=>{
        Aos.init({
            duration:2000,
            easing:'ease-in-out-back',
            once:true,
            mirror:false
        })
    })
  return (
    <div className='pick-container'>
      <h1 className='pick-title'>Who are you?</h1>
      <div className='card-container'>
        <Link to='/student' className='role-card student-card' data-aos = "zoom-in-right">
          <span className='emoji'>🧑🏻‍🎓</span>
          <h2>Student</h2>
        </Link>
        <Link to='/teacher' className='role-card teacher-card' data-aos="zoom-in-left">
          <span className='emoji'>👩🏻‍🏫</span>
          <h2>Teacher</h2>
        </Link>
      </div>
    </div>
  )
}

export default Pick
