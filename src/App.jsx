import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'
import Landing from './screens/landing'
import Pick from './screens/pick'
import Navbar from './components/Navbar'
import StudentSignup from './screens/Student-signup'
import StudentLogin from './screens/Student-Login'
import StudentDashboard from './screens/dashboard'
import Settings from './screens/student-settings'
import Results from './screens/student-results'
import Profile from './screens/profile'
import AvailableExams from './screens/Exams'
import ExamPage from './screens/takeExams'
import LecturerAuth from '../lecturer-screen/lecturer-dash'
import Lec_dash from '../lecturer-screen/lec_dash'

function AppWrapper () {
  return (
    <Router>
      <App />
    </Router>
  )
}

function App () {
  const location = useLocation()
  const hidenavbaron = [
    '/login',
    '/signup',
    '/pick',
    '/student',
    '/student-login',
    '/student-dashboard',
    '/student-dashboard/settings',
    '/student-dashboard/results',
    '/student-dashboard/profile',
    '/student-dashboard/exams',
    '/lecture-auth',
    '/lecturer-dashboard'
  ]

  // ✅ Correct check for both static and dynamic paths
  const hideNavbar =
    hidenavbaron.includes(location.pathname.toLowerCase()) ||
    location.pathname.startsWith('/Exam/')

  return (
    <div className='App'>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/pick' element={<Pick />} />
        <Route path='/student' element={<StudentSignup />} />
        <Route path='/login' element={<h1>Login Page</h1>} />
        <Route path='/signup' element={<h1>Signup Page</h1>} />
        <Route path='/student-login' element={<StudentLogin />} />
        <Route path='/student-dashboard' element={<StudentDashboard />} />
        <Route path='/student-dashboard/settings' element={<Settings />} />
        <Route path='/student-dashboard/results' element={<Results />} />
        <Route path='/student-dashboard/profile' element={<Profile />} />
        <Route path='/student-dashboard/exams' element={<AvailableExams />} />
        <Route path='/exam/:id' element={<ExamPage />} />
        <Route path='/lecture-auth' element={<LecturerAuth />} />
        <Route path='/lecturer-dashboard' element={<Lec_dash />} />
      </Routes>
    </div>
  )
}

export default AppWrapper
