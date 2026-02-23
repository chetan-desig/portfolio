import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Landings from './components/Landings';
import Footer from './components/Footer';

gsap.registerPlugin(useGSAP);

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });
      gsap.to(followerRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="app-wrapper">
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={followerRef} className="custom-cursor-follower"></div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Landings />
      </main>

      <Footer />
    </div>
  );
}

export default App;
