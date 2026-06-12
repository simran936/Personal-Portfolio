import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import CustomCursor from './components/ui/CustomCursor.jsx';
import LoadingScreen from './components/sections/LoadingScreen.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import Skills from './components/sections/Skills.jsx';
import Education from './components/sections/Education.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/layout/Footer.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      <Toaster position="bottom-right" />
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <>
          <div className="noise-overlay" />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
