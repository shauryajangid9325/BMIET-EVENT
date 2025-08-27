import React, { useState } from 'react';
import PreLoader from './components/PreLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import About from './components/About';
import Admissions from './components/Admissions';
import Courses from './components/Courses';
import Departments from './components/Departments';
import Facilities from './components/Facilities';
import Placements from './components/Placements';
import ExtraCurricular from './components/ExtraCurricular';
import Events from './components/Events';
import NoticeBoard from './components/NoticeBoard';
import StudentDashboard from './components/StudentDashboard';
import Footer from './components/Footer';
// Contact import hata diya

function App() {
  const [PreLoaderComplete, setPreLoaderComplete] = useState(false);
  const [showVirtualTour, setShowVirtualTour] = useState(false);

  const handleVirtualTourClick = () => {
    setShowVirtualTour(true);
    setTimeout(() => {
      document.getElementById('campus3d').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (!PreLoaderComplete) {
    return <PreLoader onComplete={() => setPreLoaderComplete(true)} />;
  }

  return (
    <div className="App">
      <Navbar />
      <Hero onVirtualTourClick={handleVirtualTourClick} />
      <Highlights />
      <About />
      <Admissions />
      <Courses />
      <Departments />
      <Facilities />
      <Placements />
      <ExtraCurricular />
      <Events />
      <NoticeBoard />
      <StudentDashboard />
      <Footer />
      {/* Contact component yahan se hata diya */}
    </div>
  );
}

export default App;