import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        number: "01",
        name: "Skyfire Interceptor",
        tag: "3D · Motion · Dark UI",
        url: "https://skyfirechetan.netlify.app/",
        color: "#0d0d1a",
        accent: "#4a90e2",
        desc: "An immersive dark-themed landing page with 3D elements and cinematic scroll animations.",
    },
    {
        number: "02",
        name: "Sight Design",
        tag: "Minimal · Clean · Portfolio",
        url: "https://sightchetandeisgn.netlify.app/",
        color: "#111",
        accent: "#e2c44a",
        desc: "A sleek minimal design portfolio with smooth transitions and elegant typography.",
    },
    {
        number: "03",
        name: "Roast & Co",
        tag: "Brand · Cafe · Warm UI",
        url: "https://roastandcochetan.netlify.app/",
        color: "#2b1a0e",
        accent: "#d9534f",
        desc: "A warm, brand-driven cafe landing page with rich textures and playful layout.",
    },
];

const Landings = () => {
    const container = useRef();
    const cardsRef = useRef([]);

    useGSAP(() => {
        gsap.from('.landings-heading', {
            scrollTrigger: { trigger: '.landings-heading', start: 'top 80%' },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
        });

        cardsRef.current.forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: { trigger: card, start: 'top 88%' },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.12,
                ease: 'power3.out',
            });
        });
    }, { scope: container });

    const handleEnter = (i, e) => {
        gsap.to(cardsRef.current[i], { scale: 1.02, duration: 0.3, ease: 'power2.out' });
    };
    const handleLeave = (i) => {
        gsap.to(cardsRef.current[i], { scale: 1, duration: 0.3, ease: 'power2.out' });
    };

    return (
        <section id="landings" ref={container} className="container landings-section">
            <div className="landings-heading">
                <h2 className="landings-label">04 / LIVE PAGES</h2>
                <p className="landings-title">Live Motion<br />Landing Pages</p>
                <p className="landings-sub">Real projects. Real URLs. Click to explore ↗</p>
            </div>

            <div className="landings-grid">
                {projects.map((p, i) => (
                    <a
                        key={p.name}
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        ref={el => cardsRef.current[i] = el}
                        className="landing-card"
                        onMouseEnter={e => handleEnter(i, e)}
                        onMouseLeave={() => handleLeave(i)}
                        style={{ '--card-color': p.color, '--card-accent': p.accent }}
                    >
                        {/* Mock Browser Window */}
                        <div className="landing-card-preview">
                            <div className="browser-bar">
                                <span className="browser-dot" style={{ background: '#ff5f57' }} />
                                <span className="browser-dot" style={{ background: '#febc2e' }} />
                                <span className="browser-dot" style={{ background: '#28c840' }} />
                                <span className="browser-url">{p.url.replace('https://', '')}</span>
                            </div>
                            <div className="browser-content" style={{ background: p.color }}>
                                <span className="browser-site-name" style={{ color: p.accent }}>{p.name}</span>
                                <div className="browser-lines">
                                    <span style={{ background: p.accent, opacity: 0.6 }} />
                                    <span style={{ background: p.accent, opacity: 0.3 }} />
                                    <span style={{ background: p.accent, opacity: 0.15 }} />
                                </div>
                            </div>
                        </div>

                        {/* Card Info */}
                        <div className="landing-card-info">
                            <span className="landing-num">{p.number}</span>
                            <div>
                                <h3 className="landing-name">{p.name}</h3>
                                <p className="landing-tag">{p.tag}</p>
                                <p className="landing-desc">{p.desc}</p>
                            </div>
                            <span className="landing-arrow" style={{ color: p.accent }}>↗</span>
                        </div>
                    </a>
                ))}
            </div>

            <style jsx>{`
        .landings-section {
          padding: 150px 0;
        }

        .landings-label {
          font-size: 0.9rem;
          color: var(--accent-red);
          margin-bottom: 16px;
          font-family: var(--font-heading);
        }

        .landings-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 800;
          line-height: 1;
          margin-bottom: 16px;
          text-transform: uppercase;
        }

        .landings-sub {
          font-family: var(--font-main);
          font-size: 1.1rem;
          opacity: 0.5;
          margin-bottom: 70px;
          font-weight: 700;
        }

        .landings-grid {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .landing-card {
          text-decoration: none;
          color: var(--text-dark);
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 0;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: 20px;
          overflow: hidden;
          transition: border-color 0.3s;
          will-change: transform;
        }

        .landing-card:hover {
          border-color: var(--card-accent);
        }

        /* Mock Browser */
        .landing-card-preview {
          background: #f9f9f9;
          border-right: 1.5px solid rgba(0,0,0,0.08);
          display: flex;
          flex-direction: column;
        }

        .browser-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 14px;
          background: #ececec;
          border-bottom: 1px solid rgba(0,0,0,0.07);
        }

        .browser-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }

        .browser-url {
          font-size: 0.65rem;
          opacity: 0.5;
          font-family: monospace;
          margin-left: 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .browser-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 30px 20px;
          min-height: 160px;
        }

        .browser-site-name {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 800;
          text-align: center;
          text-transform: uppercase;
        }

        .browser-lines {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 70%;
        }

        .browser-lines span {
          height: 3px;
          border-radius: 4px;
          display: block;
        }

        /* Card Info */
        .landing-card-info {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 32px 30px;
          position: relative;
        }

        .landing-num {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 800;
          opacity: 0.08;
          line-height: 1;
          flex-shrink: 0;
        }

        .landing-name {
          font-family: var(--font-heading);
          font-size: clamp(1.3rem, 2.5vw, 1.8rem);
          font-weight: 800;
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .landing-tag {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--card-accent);
          text-transform: uppercase;
          margin-bottom: 12px;
          font-family: var(--font-main);
        }

        .landing-desc {
          font-size: 1rem;
          line-height: 1.5;
          opacity: 0.65;
          max-width: 460px;
        }

        .landing-arrow {
          position: absolute;
          top: 28px;
          right: 28px;
          font-size: 1.5rem;
          font-weight: 900;
          transition: transform 0.3s;
        }

        .landing-card:hover .landing-arrow {
          transform: translate(4px, -4px);
        }

        /* Mobile */
        @media (max-width: 768px) {
          .landing-card {
            grid-template-columns: 1fr;
          }

          .landing-card-preview {
            border-right: none;
            border-bottom: 1.5px solid rgba(0,0,0,0.08);
          }

          .landing-card-info {
            padding: 24px 20px;
          }

          .landing-num {
            font-size: 2rem;
          }

          .browser-content {
            min-height: 120px;
          }
        }
      `}</style>
        </section>
    );
};

export default Landings;
