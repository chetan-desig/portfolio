import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
    "End-to-end UI/UX for apps, websites, and landing pages",
    "Freelance client projects with real-world requirements",
    "Frontend implementation into responsive layouts",
    "Smooth scroll effects, motion interactions & micro-animations",
    "Design systems, reusable components & visual consistency",
    "Generative AI for ideation, content creation & rapid prototyping",
    "Case study creation & portfolio development",
    "Cross-functional collaboration with developers and stakeholders",
];

const roles = [
    { title: "UI/UX Designer", company: "SvabTech", type: "Full-time", current: true },
    { title: "UI/UX Intern", company: "Tesberry", type: "Internship", current: false },
    { title: "Freelance Designer", company: "Independent", type: "Freelance", current: true },
];

const Experience = () => {
    const container = useRef();
    const headingRef = useRef();
    const cardsRef = useRef([]);
    const listRef = useRef([]);

    useGSAP(() => {
        gsap.from(headingRef.current.children, {
            scrollTrigger: {
                trigger: headingRef.current,
                start: "top 80%",
            },
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
        });

        gsap.from(cardsRef.current, {
            scrollTrigger: {
                trigger: cardsRef.current[0],
                start: "top 85%",
            },
            y: 40,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
        });

        gsap.from(listRef.current, {
            scrollTrigger: {
                trigger: listRef.current[0],
                start: "top 90%",
            },
            x: -30,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
        });
    }, { scope: container });

    return (
        <section id="experience" ref={container} className="container exp-section">
            <div ref={headingRef}>
                <h2 className="exp-label">03 / EXPERIENCE</h2>
                <p className="exp-headline">
                    UI/UX Designer&nbsp;&bull;&nbsp;Developer&nbsp;&bull;&nbsp;Gen-AI Practitioner
                </p>
                <p className="exp-years">1+ Year Professional Experience</p>
            </div>

            <p className="exp-intro">
                I have over 1 year of hands-on experience across UI/UX design, frontend development,
                Generative AI, and freelance projects — currently working at <strong>SvabTech</strong> after
                completing my UI/UX internship at <strong>Tesberry</strong>. Alongside professional roles,
                I've delivered freelance design projects for clients, building websites, landing pages, and
                app interfaces tailored to real business needs.
            </p>

            {/* Role Cards */}
            <div className="exp-cards">
                {roles.map((role, i) => (
                    <div
                        key={role.company}
                        ref={el => cardsRef.current[i] = el}
                        className={`exp-card ${role.current ? 'exp-card--active' : ''}`}
                    >
                        <span className="exp-card-badge">{role.type}</span>
                        <h3>{role.title}</h3>
                        <p>{role.company}</p>
                        {role.current && <span className="exp-card-dot" />}
                    </div>
                ))}
            </div>

            {/* Key Highlights */}
            <div className="exp-highlights">
                <h4 className="exp-highlights-title">Key Highlights</h4>
                <ul className="exp-list">
                    {highlights.map((item, i) => (
                        <li
                            key={i}
                            ref={el => listRef.current[i] = el}
                            className="exp-list-item"
                        >
                            <span className="exp-list-bullet">→</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <p className="exp-outro">
                I focus on creating clean, intuitive, and user-first experiences while continuously
                exploring modern design trends and AI-powered workflows.
            </p>

            <style jsx>{`
        .exp-section {
          padding: 150px 0;
        }

        .exp-label {
          font-size: 0.9rem;
          color: var(--accent-red);
          margin-bottom: 20px;
          font-family: var(--font-heading);
        }

        .exp-headline {
          font-family: var(--font-heading);
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 12px;
          color: var(--text-dark);
        }

        .exp-years {
          font-family: var(--font-main);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-red);
          margin-bottom: 50px;
        }

        .exp-intro {
          font-size: 1.15rem;
          line-height: 1.7;
          max-width: 780px;
          opacity: 0.85;
          margin-bottom: 70px;
        }

        /* Cards */
        .exp-cards {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 80px;
        }

        .exp-card {
          position: relative;
          flex: 1 1 200px;
          background: rgba(0,0,0,0.04);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 16px;
          padding: 28px 24px;
          transition: var(--transition-smooth);
        }

        .exp-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-red);
          background: rgba(217,83,79,0.05);
        }

        .exp-card--active {
          border-color: var(--accent-red);
        }

        .exp-card-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          background: var(--accent-red);
          color: #fff;
          padding: 3px 10px;
          border-radius: 99px;
          margin-bottom: 14px;
          text-transform: uppercase;
        }

        .exp-card h3 {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          text-transform: none;
          letter-spacing: 0;
          margin-bottom: 6px;
        }

        .exp-card p {
          font-size: 1rem;
          opacity: 0.6;
        }

        .exp-card-dot {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #3ecf8e;
          box-shadow: 0 0 0 3px rgba(62, 207, 142, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(62,207,142,0.3); }
          50% { box-shadow: 0 0 0 8px rgba(62,207,142,0.1); }
        }

        /* Highlights */
        .exp-highlights {
          margin-bottom: 60px;
        }

        .exp-highlights-title {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          text-transform: uppercase;
          margin-bottom: 30px;
          padding-bottom: 12px;
          border-bottom: 2px solid var(--accent-red);
          display: inline-block;
        }

        .exp-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px 40px;
        }

        @media (max-width: 768px) {
          .exp-list {
            grid-template-columns: 1fr;
          }
          .exp-cards {
            flex-direction: column;
          }
        }

        .exp-list-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 1.05rem;
          line-height: 1.4;
          opacity: 0.85;
          padding: 10px 0;
          border-bottom: 1px dashed rgba(0,0,0,0.1);
        }

        .exp-list-bullet {
          color: var(--accent-red);
          font-weight: 900;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .exp-outro {
          font-size: 1.2rem;
          font-weight: 700;
          font-family: var(--font-main);
          line-height: 1.5;
          max-width: 680px;
          opacity: 0.75;
          border-left: 3px solid var(--accent-red);
          padding-left: 20px;
        }
      `}</style>
        </section>
    );
};

export default Experience;
