import Navbar from './components/Navbar';
import About from './components/sections/About';
import Education from './components/sections/Education';
import ProjectGallery from './components/sections/ProjectGallery';
import Tournament from './components/sections/Tournament';
// import Achievements from '@/components/sections/Achievements';
// import Activities from '@/components/sections/Activities';
// import Projects from '@/components/sections/Projects';
// import Certs from '@/components/sections/Certs';
// import Contact from '@/components/sections/Contact';

import './main.css'

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-24">
        <About />
        <Education />
        <Tournament />
        {/* 
        <Achievements />
        <Activities />
        <Projects />
        <Certs />
        <Contact /> */}
      </main>
      <ProjectGallery />
    </>
  );
}
