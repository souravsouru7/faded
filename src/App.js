import './App.css';
import { useEffect, useRef } from 'react';

function App() {
  const visualRef = useRef(null);
  const rootRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const element = visualRef.current;
    if (!element) return;

    let rafId = 0;
    const onMove = (e) => {
      const rect = element.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        element.style.setProperty('--parallax-x', String(dx));
        element.style.setProperty('--parallax-y', String(dy));
        if (rootRef.current) {
          rootRef.current.style.setProperty('--mouse-x', e.clientX + 'px');
          rootRef.current.style.setProperty('--mouse-y', e.clientY + 'px');
        }
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const btn = ctaRef.current;
    if (!btn) return;
    let id = 0;
    const move = (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const limit = 8; // px
      const tx = Math.max(-limit, Math.min(limit, dx * 0.08));
      const ty = Math.max(-limit, Math.min(limit, dy * 0.08));
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        btn.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    };
    const reset = () => {
      btn.style.transform = 'translate(0, 0)';
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', reset);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', reset);
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <div className="site-root" ref={rootRef}>
      <nav className="navbar">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-text">Create360</span>
        </div>
        <ul className="nav-links">
          <li>Home</li>
          <li>About Us</li>
          <li>Courses</li>
          <li>Instructors</li>
          <li>Testimonials</li>
          <li>Blog</li>
          <li>
            <button className="contact-btn">Contact us</button>
          </li>
        </ul>
        <div className="stat">5000+ Happy Students Graduated !</div>
      </nav>

      <main className="hero">
        <div className="hero-left">
          <p className="eyebrow">SPOTS FOR JULY COHORT AVAILABLE NOW</p>
          <h1 className="hero-title">
            <span>Master</span>
            <br />
            <span className="gradient">Industrial Design.</span>
          </h1>
          <p className="subtitle">We offer comprehensive courses that equip aspiring industrial designers with the skills and knowledge to excel in the industry.</p>
          <div className="cta-group">
            <button className="cta primary" ref={ctaRef}>
              Enroll now for July Cohort <span className="arrow">→</span>
            </button>
            <button className="cta ghost">View curriculum</button>
          </div>
          <div className="benefits">
            <span>Mentor-led</span>
            <span>Real-world projects</span>
            <span>Career support</span>
          </div>
          <div className="sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true" ref={visualRef}>
          <div className="gloss-blob" />
          <div className="gloss-overlay" />
          <div className="edge-highlight" />
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="rim-light" />
          <div className="floating-card">
            <div className="fc-title">Cohort Insights</div>
            <div className="fc-stats">
              <div><strong>5,000+</strong><span>Graduates</span></div>
              <div><strong>4.9/5</strong><span>Avg Rating</span></div>
              <div><strong>12</strong><span>Weeks</span></div>
            </div>
          </div>
          <svg className="swoosh" viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9fd9ff" stopOpacity="0.0"/>
                <stop offset="35%" stopColor="#e8f7ff" stopOpacity="0.9"/>
                <stop offset="60%" stopColor="#9fd9ff" stopOpacity="0.0"/>
              </linearGradient>
            </defs>
            <path d="M10 320 C 220 250, 380 120, 790 80" stroke="url(#sw)" strokeWidth="2.5" fill="none" />
          </svg>
        </div>
      </main>

      <div className="fx-grain" aria-hidden="true" />
      <div className="cursor-spotlight" aria-hidden="true" />
    </div>
  );
}

export default App;
