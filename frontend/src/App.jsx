import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import LearningPath from './pages/LearningPath';
import Enquiry from './pages/Enquiry';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const TitleUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'Home - EduSpark Academy',
      '/about': 'About Us - EduSpark Academy',
      '/courses': 'Courses - EduSpark Academy',
      '/learning-path': 'Learning Path - EduSpark Academy',
      '/enquiry': 'Enquiry - EduSpark Academy',
      '/login': 'Admin Login - EduSpark Academy',
      '/contact': 'Contact Us - EduSpark Academy',
    };

    // Dynamic title for details page handling could be added here or inside component
    if (location.pathname.startsWith('/courses/')) {
      document.title = 'Course Details - EduSpark Academy';
    } else {
      document.title = titles[location.pathname] || 'EduSpark Academy';
    }

  }, [location]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <TitleUpdater />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/learning-path" element={<LearningPath />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
