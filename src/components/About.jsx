import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef();
  const textRef = useRef();

  useGSAP(() => {
    gsap.from(textRef.current.children, {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        end: "bottom bottom",
        toggleActions: "play none none reverse",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    });
  }, { scope: container });

  return (
    <section id="about" ref={container} className="container about-section">
      <div className="about-content" ref={textRef}>
        <h2 className="section-label">02 / ABOUT</h2>

        <div className="about-layout">
          {/* Photo column */}
          <div className="about-photo-col">
            <div className="about-photo-frame">
              <img
                src="/chetan.jpg"
                alt="Chetan Datta Pailla"
                className="about-photo"
              />
              <div className="about-photo-badge">UI/UX Designer</div>
            </div>
          </div>

          {/* Text column */}
          <div className="about-text-col">
            <p className="large-text">
              I'm a passionate UI/UX Designer creating meaningful digital experiences.
            </p>
            <div className="about-bio">
              <p>I enjoy turning complex ideas into simple, intuitive interfaces for web and mobile products. From wireframes to high-fidelity designs, I build experiences that feel smooth, functional, and visually engaging.</p>
              <br />
              <p>Hi, I'm <strong>Chetan Datta Pailla</strong> — a UI/UX designer with a background in Computer Science and a love for creativity. I found my passion crafting interfaces using Figma and building products that truly help people.</p>
              <br />
              <p>I've worked on personal and freelance projects including mobile apps, websites, and design case studies — always experimenting with motion, micro-interactions, and modern layouts.</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          padding: 130px 0;
          max-width: 1100px !important;
        }

        .section-label {
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 40px;
          color: var(--accent-red);
        }

        /* Two-column layout */
        .about-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 80px;
          align-items: start;
        }

        /* Photo */
        .about-photo-col {
          position: sticky;
          top: 80px;
        }

        .about-photo-frame {
          position: relative;
          display: inline-block;
          width: 100%;
          margin-bottom: 20px;
        }

        .about-photo-frame::before {
          content: '';
          position: absolute;
          inset: -10px;
          border: 2.5px solid var(--accent-red);
          border-radius: 20px;
          transform: rotate(-2.5deg);
          z-index: 0;
        }

        .about-photo {
          position: relative;
          width: 100%;
          border-radius: 16px;
          display: block;
          object-fit: cover;
          aspect-ratio: 4/5;
          z-index: 1;
          box-shadow: 0 24px 60px rgba(0,0,0,0.18);
        }

        .about-photo-badge {
          position: absolute;
          bottom: -16px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--text-dark);
          color: var(--bg-cream);
          font-family: var(--font-heading);
          font-size: 0.85rem;
          padding: 8px 22px;
          border-radius: 99px;
          white-space: nowrap;
          z-index: 2;
          letter-spacing: 0.05em;
        }

        /* Text */
        .about-text-col {
          padding-top: 10px;
        }

        .large-text {
          font-family: var(--font-heading);
          font-size: clamp(1.8rem, 3.5vw, 3rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 40px;
          color: var(--text-dark);
        }

        .about-bio p {
          font-size: 1.05rem;
          line-height: 1.75;
          opacity: 0.8;
        }

        /* Mobile: stack vertically */
        @media (max-width: 900px) {
          .about-layout {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          .about-photo-col {
            position: static;
            max-width: 260px;
            margin: 0 auto;
          }
          .about-photo-frame::before {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .about-photo-col { max-width: 200px; }
          .large-text { font-size: 1.8rem; }
          .about-bio p { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default About;
