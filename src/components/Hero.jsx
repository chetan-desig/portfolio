import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const container = useRef();
  const titleRef = useRef();
  const taglineRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.5
    })
      .from(taglineRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.6");
  }, { scope: container });

  return (
    <section id="home" ref={container} className="container hero">
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-name">
          CHETAN DATTA PAILLA
        </h1>
        <div ref={taglineRef} className="hero-tagline-wrapper">
          <p className="hero-tagline">DESIGN WITH A HUMAN TOUCH</p>
          <div className="hero-hint-row">
            <p className="hero-hint">like to see my work? go to <a href="https://www.behance.net/chetanpailla" target="_blank" rel="noreferrer">Behance</a>, <a href="https://chetandatta-portfolio.webflow.io/" target="_blank" rel="noreferrer">Landing Pages</a>, and <a href="https://www.linkedin.com/in/chetandattapailla/" target="_blank" rel="noreferrer">LinkedIn</a></p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 20px;
          position: relative;
        }

        .hero-name {
          font-family: var(--font-heading);
          font-size: clamp(3.5rem, 11vw, 14rem);
          line-height: 0.9;
          letter-spacing: -0.02em;
          margin-bottom: 30px;
          font-weight: 800;
        }

        .hero-tagline {
          font-size: clamp(1rem, 2vw, 1.5rem);
          font-weight: 600;
          color: var(--text-dark);
          text-transform: uppercase;
        }

        .hero-hint-row {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          animation: fadeInHint 2s ease 1.5s both;
          position: relative;
          z-index: 2;
        }

        .hero-hint {
          font-size: 0.85rem;
          font-weight: 700;
          font-family: var(--font-main);
          opacity: 0.55;
          letter-spacing: 0.06em;
          text-transform: lowercase;
          white-space: nowrap;
        }

        /* Long sweeping arrow SVG */
        .long-arrow-svg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          opacity: 0;
          animation: fadeInArrow 0.5s ease 2s forwards;
        }

        .long-arrow-path {
          stroke-dasharray: 700;
          stroke-dashoffset: 700;
          animation: drawLong 1.6s cubic-bezier(0.3, 0, 0.2, 1) 2.2s forwards;
        }

        .long-arrow-head {
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
          animation: drawLong 0.35s ease 3.8s forwards;
        }

        .traveling-dot {
          opacity: 0;
          animation: showDot 0s 2.5s forwards;
        }

        @keyframes showDot {
          to { opacity: 1; }
        }

        @keyframes drawLong {
          to { stroke-dashoffset: 0; }
        }

        @keyframes fadeInArrow {
          to { opacity: 1; }
        }

        @keyframes arrowFloat {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        @keyframes fadeInHint {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-tagline-wrapper {
          overflow: visible;
          position: relative;
        }

        @media (max-width: 768px) {
          .hero-name { font-size: clamp(2.8rem, 10vw, 6rem); margin-bottom: 20px; }
          .hero-tagline { font-size: 0.9rem; }
          .hero-hint { font-size: 0.75rem; }
          .long-arrow-svg { display: none; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
