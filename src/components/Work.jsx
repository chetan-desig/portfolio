import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Work = () => {
    const [filter, setFilter] = useState('ALL');
    const container = useRef();
    const workItemsRef = useRef([]);

    const projects = [
        { id: 1, title: "Dotfun", category: "CMS", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" },
        { id: 2, title: "Senses Int", category: "ANIMATED", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop" },
        { id: 3, title: "Tati & Wina", category: "3D", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop" },
        { id: 4, title: "Interactive Hub", category: "INTERACTIVE", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" },
        { id: 5, title: "Creative Lab", category: "ANIMATED", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop" },
        { id: 6, title: "Global Vision", category: "CMS", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop" },
    ];

    const categories = ["ALL", "CMS", "ANIMATED", "3D", "INTERACTIVE"];

    const filteredProjects = filter === 'ALL'
        ? projects
        : projects.filter(p => p.category === filter);

    useGSAP(() => {
        gsap.fromTo(workItemsRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
    }, [filter]);

    return (
        <section id="work" ref={container} className="container work-section">
            <div className="work-header">
                <h2 className="section-title">SELECTED WORK</h2>
                <div className="filter-bar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="work-grid">
                {filteredProjects.map((project, index) => (
                    <div
                        key={project.id}
                        className="work-item"
                        ref={el => workItemsRef.current[index] = el}
                    >
                        <div className="work-image-wrapper">
                            <img src={project.image} alt={project.title} />
                            <div className="work-overlay">
                                <h3>{project.title}</h3>
                                <p>{project.category}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .work-section {
          padding-top: 150px;
        }

        .work-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
          border-bottom: 1px solid var(--text-dark);
          padding-bottom: 20px;
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 4rem);
          line-height: 1;
        }

        .filter-bar {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: none;
          border: none;
          font-family: var(--font-main);
          font-weight: 700;
          font-size: 0.8rem;
          cursor: pointer;
          color: rgba(26, 26, 26, 0.5);
          transition: var(--transition-smooth);
        }

        .filter-btn.active, .filter-btn:hover {
          color: var(--text-dark);
        }

        .work-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }

        @media (max-width: 768px) {
          .work-grid {
            grid-template-columns: 1fr;
          }
          .work-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
        }

        .work-item {
          position: relative;
          cursor: pointer;
          border-radius: 12px;
          overflow: hidden;
        }

        .work-image-wrapper {
          aspect-ratio: 16/10;
          overflow: hidden;
          background-color: #eee;
        }

        .work-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .work-item:hover img {
          transform: scale(1.05);
        }

        .work-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 30px;
          background: linear-gradient(transparent, rgba(0,0,0,0.7));
          color: white;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .work-item:hover .work-overlay {
          opacity: 1;
        }

        .work-overlay h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
        }
      `}</style>
        </section>
    );
};

export default Work;
