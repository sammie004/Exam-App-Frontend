import { Link } from 'react-router-dom'
import Aos from 'aos'
import 'aos/dist/aos.css'
import ASCIIText from '../components/ascii'
import '../css/Landing.css'
import SplitText from '../components/split-text'
import { useEffect } from 'react'

function Landing () {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      easing: 'ease-in-out-back',
      once: true,
      mirror: false
    })
  })
  const handleAnimationComplete = () => {
    console.log('All letters have animated!')
  }
  return (
    <div className='landing-container'>
      {/* Hero Section */}
      <section className='hero' data-aos='fade-up'>
        <h1>
          <SplitText
            text='Welcome to Exam App!'
            className='text-2xl font-semibold text-center'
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
        <p>Your smart platform for taking and managing exams seamlessly.</p>
        <Link to='/pick' className='cta-btn'>
          <div className='ascii-wrapper'>
            <ASCIIText
              text='Get_Started'
              asciiFontSize={6}
              textFontSize={150}
              enableWaves={true}
            />
            <span className='ascii-overlay-text'>Get Started</span>
          </div>
        </Link>
      </section>

      {/* Features Section */}
      <section className='features'>
        <h2>Why Choose ExamApp?</h2>
        <div className='features-grid'>
          <div className='feature-card' data-aos='flip-left'>
            <h3>Secure Exams</h3>
            <p>Ensure integrity with advanced security features.</p>
          </div>
          <div className='feature-card' data-aos='flip-right'>
            <h3>User-Friendly</h3>
            <p>Simple and intuitive design for students & teachers.</p>
          </div>
          <div className='feature-card' data-aos='flip-up'>
            <h3>Instant Results</h3>
            <p>Get scores immediately after submission.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className='faq'>
        <h2>Frequently Asked Questions</h2>
        <div className='faq-item' data-aos='fade-left'>
          <h4>How do I sign up?</h4>
          <p>
            Click on the <strong>Sign Up</strong> button at the top and fill out
            your details to create an account.
          </p>
        </div>
        <div className='faq-item' data-aos='fade-right'>
          <h4>Can I retake an exam?</h4>
          <p>
            <strong>No.</strong> Once submitted, exams cannot be retaken unless
            allowed by an administrator.
          </p>
        </div>
        <div className='faq-item' data-aos='fade-left'>
          <h4>How are exams graded?</h4>
          <p>
            Exams are graded automatically based on correct answers stored in
            the system.
          </p>
        </div>
        <div className='faq-item' data-aos='fade-right'>
          <h4>Is my data safe?</h4>
          <p>
            <strong>Yes</strong>. We use industry-standard encryption and
            security practices to keep your data safe.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='footer'>
        <p>© {new Date().getFullYear()} ExamApp. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Landing
