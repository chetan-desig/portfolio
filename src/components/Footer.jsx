import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-container">
        <div className="footer-cta">
          <h2 className="footer-heading">LET'S WORK <br /> TOGETHER</h2>
          <a href="mailto:paillachetandatta7@gmail.com" className="email-link">paillachetandatta7@gmail.com</a>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/chetandattapailla/" target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="https://www.behance.net/chetanpailla" target="_blank" rel="noreferrer">BEHANCE</a>
            <a href="https://chetandatta-portfolio.webflow.io/" target="_blank" rel="noreferrer">LANDING PAGES</a>
          </div>
          <div className="footer-copy">
            <p>&copy; {new Date().getFullYear()} CHETAN DATTA PAILLA</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--text-dark);
          color: var(--bg-cream);
          padding: 150px 0 50px;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }

        .footer-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .footer-heading {
          font-size: clamp(4rem, 12vw, 10rem);
          line-height: 0.9;
          margin-bottom: 40px;
        }

        .email-link {
          font-size: clamp(1.5rem, 4vw, 3rem);
          color: var(--accent-red);
          text-decoration: none;
          font-weight: 700;
          transition: var(--transition-smooth);
        }

        .email-link:hover {
          color: var(--bg-cream);
          text-decoration: underline;
        }

        .footer-bottom {
          margin-top: 100px;
          padding-top: 40px;
          border-top: 1px solid rgba(253, 246, 227, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-links {
          display: flex;
          gap: 30px;
        }

        .footer-links a {
          color: var(--bg-cream);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .footer-links a:hover {
          color: var(--accent-red);
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 30px;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
