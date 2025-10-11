import React, { useState, useEffect } from 'react';
import './Home.css';
import { Link } from "react-router-dom";

const Home = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); 

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Initialize animated background
  useEffect(() => {
    const canvas = document.getElementById('code-bg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '0123456789ABCDEF!@#$%^&*()_-+=[]{}\\|;:,.<>/?';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
      ctx.fillStyle = 'rgba(18, 18, 18, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#EEECDA';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <canvas id="code-bg" className="code-bg"></canvas>

      <header className="header">
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <div className="logo">Jecelyn Grizha</div>
          
          <button 
            className="menu-toggle" 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
          
          <ul className="menu">
            <li>
              <Link to="/" className="active" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/experience" onClick={() => setIsMobileMenuOpen(false)}>
                Experience
              </Link>
            </li>
            <li>
              <Link to="/skills" onClick={() => setIsMobileMenuOpen(false)}>
                Skills
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
          
          <div className="cta-buttons">
            <a 
              href="/Jecelyn grizha-resume.pdf" 
              download="Jecelyn grizha-resume.pdf"
              className="cta-buttCon primary"
            >
              Download CV
            </a>
            
            <a 
              href="https://drive.google.com/drive/folders/1LEfW1kXS5JOy3oCq3V_C-byMUYexBJyc?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-button secondary"
            >
              Portfolio
            </a>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content hero-home-layout">
          <div className="hero-text">
            <h1>Welcome, I'm Jecelyn Grizha</h1>
            <p className="hero-subtitle">
              Computer Science Student at <span className="highlight">Binus University</span>
            </p>
            <p className="hero-description">
              I'm a dedicated student pursuing a degree in Computer Science With a strong background in <span className="highlight">Database Technology</span> at <span className="highlight">Binus University</span>. 
              My passions include <span className="highlight">Data Analytics, Data Science, UI/UX Design, Web Development, and Software Development</span>, where I focus on creating intuitive, innovative, and user-centered digital solutions.
            </p>
          </div>
          
          <div className="hero-profile-pic">
            <img 
              src="/profile4.JPG" 
              alt="Jecelyn Profile" 
              className="hero-profile-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <span className="hero-profile-fallback">J</span>
          </div>
        </div>
      </section>

      <div className="box-container">
        <Link to="/experience" className="box">
          <div className="box-icon">💼</div>
          <div className="box-text">Experience</div>
        </Link>

        <Link to="/skills" className="box">
          <div className="box-icon">🛠️</div>
          <div className="box-text">Skills</div>
        </Link>

        <Link to="/contact" className="box">
          <div className="box-icon">📧</div>
          <div className="box-text">Contact</div>
        </Link>
      </div>
    </>
  );
};

export default Home;