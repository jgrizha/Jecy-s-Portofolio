import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Experience.css';

const Experience = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [animatedItems, setAnimatedItems] = useState([]);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

    // Initialize animated background
    useEffect(() => {
      const canvas = document.getElementById('code-bg');
      if (!canvas) return;
  
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
  
      // Characters for coding theme: letters, numbers, symbols
      const chars = '0123456789ABCDEF!@#$%^&*()_-+=[]{}\\|;:,.<>/?';
      const fontSize = 14;
      const columns = canvas.width / fontSize;
      const drops = Array(Math.floor(columns)).fill(1);
  
      function draw() {
        // Semi-transparent black to fade trails
        ctx.fillStyle = 'rgba(18, 18, 18, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
  
        ctx.fillStyle = '#EEECDA';
        ctx.font = `${fontSize}px monospace`;
  
        for (let i = 0; i < drops.length; i++) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
  
          // Reset drop if it reaches bottom
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
  
      const interval = setInterval(draw, 50);
  
      // Resize handler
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

  const experiences = [
    {
      id: 1,
      company: "Top 5 Finalist on Data Analysis Infographics Competition (DAIC) 2024 - HIMMAT BINUS",
      position: "Hives Across America: U.S. Bee Colony Infographic",
      duration: "2024",
      location: "Jakarta, Indonesia",
      description: "Collaborated in a team of three to analyze honey bee colony loss data in the United States. Classified states into three bee colony health conditions, outlined key factors of decline that became threats, identified patterns and correlations between factors, and suggested actions based on supporting data.",
      technologies: ["Python (Pandas, Matplotlib, Scikit-learn)", "Figma"],
      achievements: "Designed the insights into an infographic, applying strategic storytelling and design to communicate data effectively. Entered the finalist stage and presented in front of three professional juries."
    },
    {
      id: 2,
      company: "Binus University Project",
      position: "Front-End Developer - VKellogs Website",
      duration: "2024",
      location: "Jakarta, Indonesia",
      description: "Developed an individual website project called VKellogs, a cereal-inspired brand created for academic purposes to avoid copyright issues. The website was built using HTML, CSS, and JavaScript, and includes multiple sections: Home, Products, Recipes, About Us, and Contact Us. The project emphasized clean design, responsive layout, and structured navigation to provide users with a smooth browsing experience.",
      technologies: ["VS Code", "HTML", "CSS", "JavaScript"],
      achievements: "Successfully created a fully functional and responsive static website that showcases product information, recipe ideas, and company details for the fictional brand VKellogs. Designed intuitive navigation and styled the pages for a professional look, demonstrating strong front-end development skills. This project highlighted my ability to translate design concepts into functional code while applying creativity within academic constraints."
    },
    {
      id: 3,
      company: "Binus University Project",
      position: "Breast Cancer Prediction",
      duration: "2025",
      location: "Jakarta, Indonesia",
      description: "Using a dataset provided by the lecturer, conducted data preprocessing and feature selection using correlation analysis, learned how to identify patterns and conclude relations between variables, then evaluated multiple model performances.",
      technologies: ["Excel", "Google Colab", "Python Python (NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, SciPy)"],
      achievements: "We concluded the data processing with the highest accuracy of 97.14% achieved by the Random Forest classifier."
    },
    {
      id: 4,
      company: "Binus University Project",
      position: "Predictive Analysis of Thyroid Disease Using Stacking Technique with Optuna Optimization",
      duration: "2025",
      location: "Jakarta, Indonesia",
      description: "Led a team of five to analyze Kaggle-sourced Thyroid Disease Analytics Dataset. The model demonstrates excellent predictive capabilities with high overall accuracy. It performs exceptionally well on the majority classes, achieving a remarkable 99.04% accuracy for 'Healthy' and 98.33% accuracy for 'Hypothyroid'.",
      technologies: ["Google Colab", "Python (NumPy, Pandas, Optuna, XGBoost, Scikit-learn, Matplotlib, Seaborn, SciPy)"],
      achievements: "Even with a smaller sample size, the model maintains strong performance on the minority class, accurately predicting 87.30% of 'Hyperthyroid' cases. This showcases the model's robustness and reliability across different categories."
    },
    {
      id: 5,
      company: "Binus University Project",
      position: "Impact of Lifestyle and Sleep Patterns on Stress Levels",
      duration: "2025",
      location: "Jakarta, Indonesia",
      description: "Led a team of five to analyze, we analyze the Impact of Lifestyle and Sleep Patterns on Stress Levels is highly relevant in today's world, where many individuals struggle with sleep due to stress and unhealthy lifestyles.",
      technologies: ["Google Colab", "Tableu"],
      achievements: "Succesfully identify the relationship between various lifestyle factors (such as gender, occupation, and BMI category) and sleep patterns (including sleep duration and quality) on a person's stress levels. This analysis provides valuable insights into how lifestyle and sleep quality influence an individual's stress."
    },
    {
      id: 6,
      company: "Binus University Project",
      position: "MyMoney",
      duration: "2025",
      location: "Jakarta, Indonesia",
      description: "MyMoney is a financial management application that helps users manage their daily, monthly, and yearly expenses. The application was created to support SDG 12 (Responsible Consumption and Production) by helping users minimize waste and manage their spending. Through the app, users can input expenses by category, view total spending, and receive financial analysis.",
      technologies: ["Android Studio", "Dart", "Flutter"],
      achievements: "Successfully created a fully functional and responsive static mobile application to track user financial behaviour to support SDG 12 (Responsible Consumption and Production)."
    
    },
    {
      id: 7,
      company: "Binus University Project",
      position: "Nutrio",
      duration: "2025",
      location: "Jakarta, Indonesia",
      description: "We developed Nutrio to raise awareness about the importance of a balanced diet, improve nutrition knowledge, and debunk food misconceptions among Indonesian society. The main features of this web application are the Nutrition Analyst AI and the Meal Planner AI.",
      technologies: ["Figma", "VS Code"],
      achievements: "As the UI/UX Designer, my job encompasses all design tasks of the development, from creating the user flow, constructing the brand identity and design system, copywriting and UX writing, and designing the high-fidelity interface and prototype."
    },
    {
      id: 8,
      company: "Binus University Project",
      position: "I-Cee",
      duration: "2024",
      location: "Jakarta, Indonesia",
      description: "Collaborated in a team of three to ideate an artificial intelligence product. I-Cee program was successfully implemented using the YOLOv7 model. This system utilizes Computer Vision technology to detect objects in real time through the user's camera. In initial testing, the dataset used included common objects often found in outdoor environments, including people.",
      technologies: ["Computer Vision", "VS Code", "YOLOv7"],
      achievements: "The implementation results showed that I-Cee was able to detect these objects when their confidence/accuracy level was above 70%."
    }
  ];

  // Animation on scroll/load hanya untuk cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.dataset.id);
            setAnimatedItems(prev => [...new Set([...prev, id])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Animated Background Canvas - Full page overlay */}
      <canvas id="code-bg" className="code-bg"></canvas>

      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="logo">Jecelyn Grizha</div>
          
          <ul className="menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/experience">Experience</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          
          <div className="cta-buttons">
            <a 
              href="/assets/Jecelyn_CV.pdf" 
              download="Jecelyn_Grizha_CV.pdf"
              className="cta-button primary"
            >
              Download CV
            </a>
            
            <a 
              href="https://drive.google.com/drive/folders/1LEfW1kXS5JOy3oCq3V_C-byMUYexBJyc?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-button secondary"
            >
              Portofolio
            </a>
          </div>
        </nav>
      </header>

      {/* Experience Page Content */}
      <div className="experience-page">
        {/* Hero Section */}
        <section className="experience-hero">
          <div className="hero-content">
            <h1 className="fade-in-up">My Portofolio</h1>
            <p className="fade-in-up delay-1">
              <span className="bold-white"> Welcome to my work: a collection of projects where I merge my passion for Data Science, Data Analytics, UI/UX Design, and Web Development into tangible solutions.</span>
            </p>
            <div className="hero-stats fade-in-up delay-2">
              <div className="stat">
                <span className="stat-number">2+</span>
                <span className="stat-label">Years of Learning & Growing</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">University Projects Completed</span>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="timeline-section">
          <div className="timeline-container">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="timeline-item">
                {/* Experience Card dengan Timeline */}
                <div 
                  className={`experience-card ${animatedItems.includes(exp.id) ? 'animate-in' : ''}`}
                  data-id={exp.id}
                >
                  <div className="experience-content">
                    <div className="experience-header">
                      <h3 className="position">{exp.position}</h3>
                      <span className="duration">{exp.duration}</span>
                    </div>
                    <div className="company-info">
                      <h4 className="company">{exp.company}</h4>
                      <span className="location">📍 {exp.location}</span>
                    </div>
                    <p className="description">{exp.description}</p>
                    <div className="technologies">
                      <h5>Technologies Used:</h5>
                      <div className="tech-tags">
                        {exp.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                    <div className="achievements">
                      <h5>Key Achievements:</h5>
                      <div className="achievements-content">
                        {exp.achievements}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-section fade-in-up">
          <div className="cta-content">
            <h2>Looking to contact me?</h2>
            <p>
              <span className="bold-white">My expertise in Data, Design, and Development allows me to deliver projects that are both functional and impactful. Let's build something great.</span>
            </p>
            <Link to="/contact">
              <button className="cta-button">Get In Touch</button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Experience;