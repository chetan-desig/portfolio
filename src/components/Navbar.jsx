import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(menuRef.current, {
        top: 0,
        duration: 0.8,
        ease: "power4.inOut",
      });
      gsap.fromTo(linksRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.4, ease: "power4.out" }
      );
    } else {
      gsap.to(menuRef.current, {
        top: "-100%",
        duration: 0.8,
        ease: "power4.inOut",
      });
    }
  }, [isOpen]);

  const navLinks = [
    { name: "01 HOME", href: "#home" },
    { name: "02 EXPERIENCE", href: "#experience" },
    { name: "03 ABOUT", href: "#about" },
    { name: "04 LIVE PAGES", href: "#landings" },
    { name: "05 CONTACT", href: "#contact" },
  ];

  return (
    <>
      <div className="nav-container">
        <span className="touch-me-label">click me</span>
        <button
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
        >
          {/* Playful Dog SVG */}
          <svg className="dog-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            {/* Dog Face */}
            <path className="dog-face" d="M30,35 Q30,25 50,25 Q70,25 70,35 L70,65 Q70,85 50,85 Q30,85 30,65 Z" fill="#f3e5ab" stroke="#8b4513" strokeWidth="2" />
            {/* Dog Ears (Floppy) */}
            <path className="dog-ear" d="M30,35 Q20,35 20,55 Q20,65 30,60" fill="#8b4513" stroke="#5d2e0a" strokeWidth="2" />
            <path className="dog-ear" d="M70,35 Q80,35 80,55 Q80,65 70,60" fill="#8b4513" stroke="#5d2e0a" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="42" cy="45" r="3" fill="#000" />
            <circle cx="58" cy="45" r="3" fill="#000" />
            {/* Nose */}
            <ellipse cx="50" cy="55" rx="4" ry="3" fill="#333" />
            {/* Tongue (Playful) */}
            <path className="dog-tongue" d="M47,65 Q50,75 53,65" fill="#ff4d4d" stroke="#cc0000" strokeWidth="1" />
            {/* Whiskers/Muzzle */}
            <path d="M44,58 Q50,62 56,58" fill="none" stroke="#8b4513" strokeWidth="1" />
          </svg>
        </button>
      </div>

      <div ref={menuRef} className="nav-overlay">
        <nav className="nav-menu">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              ref={el => linksRef.current[index] = el}
              onClick={() => setIsOpen(false)}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="nav-socials">
          <a href="mailto:paillachetandatta7@gmail.com">EMAIL</a>
          <a href="https://www.linkedin.com/in/chetandattapailla/" target="_blank" rel="noreferrer">LINKEDIN</a>
          <a href="https://chetandatta-portfolio.webflow.io/" target="_blank" rel="noreferrer">LANDING PAGES</a>
          <a href="https://www.behance.net/chetanpailla" target="_blank" rel="noreferrer">BEHANCE</a>
        </div>
      </div>

      <style jsx>{`
        .nav-container {
          position: fixed;
          top: 20px;
          right: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          z-index: 10001;
        }

        .touch-me-label {
          font-family: var(--font-main);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-red);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-5px);}
          60% {transform: translateY(-3px);}
        }

        .nav-toggle {
          width: 110px;
          height: 110px;
          background: transparent;
          border: none;
          cursor: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-dark);
          transition: var(--transition-smooth);
        }

        .dog-icon {
          width: 100%;
          height: 100%;
          transition: var(--transition-smooth);
        }

        .nav-toggle:hover .dog-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .nav-toggle:hover .dog-ear {
          fill: var(--accent-red);
        }

        .nav-toggle.active .dog-icon {
          transform: scale(0.9);
        }

        .nav-overlay {
          position: fixed;
          top: -100%;
          left: 0;
          width: 100%;
          height: 100vh;
          background-color: var(--bg-cream);
          z-index: 10000;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow-y: auto;
          padding: 100px 20px 60px;
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .nav-link {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 8vw, 5rem);
          font-weight: 800;
          text-decoration: none;
          color: var(--text-dark);
          line-height: 1;
          transition: var(--transition-smooth);
        }

        .nav-link:hover {
          color: var(--accent-red);
          transform: skewX(-10deg);
        }

        .nav-socials {
          position: relative;
          margin-top: 40px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .nav-socials a {
          text-decoration: none;
          color: var(--text-dark);
        }

        .nav-socials a:hover {
          color: var(--accent-red);
        }

        @media (max-width: 768px) {
          .nav-container {
            top: 12px;
            right: 12px;
          }
          .nav-toggle {
            width: 80px;
            height: 80px;
          }
          .touch-me-label {
            font-size: 0.6rem;
          }
          .nav-link {
            font-size: clamp(1.8rem, 8vw, 3rem);
          }
          .nav-menu {
            gap: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
