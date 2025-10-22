import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePage from './pages/Home';
import CoursesPage from './pages/CoursesPage';
import CourseDetails from './pages/CoursesDetails';
import AllBranches from './pages/AllBranches';
import SignupForm from './pages/SignupForm';
import LoginForm from './pages/LoginForm';
import AdminDashboard from './pages/AdminDashboard';
import CreateBranch from './pages/CreateBranch';
import CourseForm from './pages/CourseForm';
import BranchCard from './component/BranchCard';
import About from './pages/About';
import Hireus from './pages/Hireus';
import Contact from './pages/contact';
import CourseLandingPage from './pages/CourseLandingPage';

function App() {
  return (
    <Router>
      <>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:courseId" element={<CourseDetails />} />
          <Route path="/branches" element={<AllBranches />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/hire_us" element={<Hireus />} />
         <Route path="/course_details" element={<CourseLandingPage />} />
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/add-course" element={<CourseForm />} />
          <Route path="/add-branch" element={<CreateBranch />} />
          <Route path="/edit-course/:id" element={<CourseForm />} />
          <Route path="/edit-branch/:id" element={<CreateBranch isEdit={true} />} />
            <Route path="/course/:courseId" element={<CourseLandingPage />} />
        
        </Routes>

        <ToastContainer position="bottom-right" autoClose={3000} />
      </>
    </Router>
  );
}

export default App;
