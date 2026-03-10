// src/App.jsx
import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Check local storage on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, []);

  // Smooth Toggle theme function
  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  return (
    <>
      <header>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
          <button id="theme-toggle" onClick={toggleTheme} aria-label="Toggle Dark Mode" title="Toggle Theme">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm <span>Aratakatla Poorna Sai Ganesh</span></h1>
          <p>Electronics & Communication Engineer & Full Stack Developer. I bridge the gap between Hardware IoT and clean Web Interfaces.</p>
          <div style={{ marginTop: '20px' }}>
            <a href="#projects" className="btn">View My Work</a>
            <a href="https://www.linkedin.com/in/a-poorna-sai-ganesh-307773330" target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn Profile</a>
          </div>
        </div>
        <div className="hero-image-container">
          <img 
            src="/profile.jpg" 
            alt="Poorna Sai Ganesh" 
            className="hero-image" 
            onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Poorna+Sai+Ganesh&size=500&background=2563eb&color=fff' }} 
          />
        </div>
      </section>

      <div className="section-alt-wrapper">
        <section id="about">
          <h2>About & Background</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Who I Am</h3>
              <p>I specialize in integrating hardware sensors with real-time web dashboards, writing clean code, and solving complex algorithmic challenges.</p>
              <p>Beyond coding, I am an active competitive programmer, a 3-Star Coder on CodeChef, and a Student Institute Innovation Ambassador under the Ministry of Education (MoE).</p>
            </div>
            <div className="card">
              <h3>Education</h3>
              <p style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>Vignan's Institute of Information Technology</p>
              <p>B.Tech in Electronics & Communication Engineering</p>
              <div style={{ marginTop: 'auto', background: 'var(--bg-color)', padding: '15px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                <p style={{ marginBottom: '8px', color: 'var(--primary)', fontWeight: 600 }}>🎓 Expected Graduation: 2028</p>
                <p style={{ marginBottom: 0, fontWeight: 600 }}>📊 Current CGPA: 8.95</p>
              </div>
            </div>
            <div className="card">
              <h3>My Tech Stack</h3>
              <div className="tags">
                <span className="tag">C / C++</span>
                <span className="tag">Python</span>
                <span className="tag">Java</span>
                <span className="tag">HTML/CSS/React</span>
                <span className="tag">Firebase</span>
                <span className="tag">Arduino/ESP32</span>
                <span className="tag">VS Code</span>
                <span className="tag">MATLAB/Simulink</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section id="projects">
        <h2>Featured Projects</h2>
        <div className="grid-2">
          <div className="card">
            <h3>Smart IoT Washroom Monitoring</h3>
            <p>Engineered a three-tier odor detection and hygiene monitoring system utilizing an ESP8266 NodeMCU alongside multiple environmental sensors (MQ-135, MQ-137, BME680, DHT-22).</p>
            <p>Developed a real-time web dashboard using HTML, CSS, JavaScript, and Firebase, featuring an 'AI Hygiene Analyst' to generate automated cleanliness reports.</p>
            <div className="tags">
              <span className="tag">IoT / Hardware</span>
              <span className="tag">Firebase</span>
              <span className="tag">JavaScript</span>
            </div>
          </div>
          <div className="card">
            <h3>RFID-Based Smart Library</h3>
            <p>Developed an integrated hardware-software solution to automate library asset management and tracking using RFID technology.</p>
            <p>Built and deployed a responsive frontend web interface to allow users to monitor library inventory dynamically in real-time.</p>
            <div className="tags">
              <span className="tag">React</span>
              <span className="tag">Web Dev</span>
              <span className="tag">Hardware</span>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <a href="https://rfid-library-react.vercel.app/" target="_blank" rel="noreferrer" style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                Live Demo <span style={{ fontSize: '1.2rem' }}>&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="section-alt-wrapper">
        <section id="achievements">
          <h2>Milestones & Achievements</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Naukri Young Turks</h3>
              <p>Secured AIR 12 in Engineering (Electronics) and ranked ~1600 in Coding (96.4 percentile) out of a nationwide pool. Awarded a ₹10,000 cash prize.</p>
            </div>
            <div className="card">
              <h3>IIT Madras Shaastra</h3>
              <p>Cleared the rigorous first round of the Shaastra Coding Contest, earning a Certificate of Merit and an invitation to the onsite finals.</p>
            </div>
            <div className="card">
              <h3>BITS Pilani Hackathon</h3>
              <p>Secured 1st Prize in a highly competitive workshop-cum-hackathon held at the BITS Pilani, Hyderabad Campus.</p>
            </div>
            <div className="card">
              <h3>Competitive Programming</h3>
              <p>Consistent participant in competitive programming contests, achieving a peak 3-Star rating on the CodeChef platform.</p>
            </div>
            <div className="card">
              <h3>Smart India Hackathon</h3>
              <p>Successfully shortlisted at the institute level for innovative problem-solving in the prestigious Smart India Hackathon (SIH).</p>
            </div>
            <div className="card">
              <h3>AP SpaceTech Summit</h3>
              <p>Awarded a cash prize (₹500) for an outstanding poster presentation at the 2026 summit held at Vignan's University.</p>
            </div>
          </div>
        </section>
      </div>

      <section id="certifications">
        <h2>Internships & Certifications</h2>
        <div className="grid-2">
          <div className="card">
            <h3>Internship Experience</h3>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li><strong>Future Interns:</strong> Full Stack Web Development Intern (1-Month intensive program).</li>
              <li><strong>EduSkills Virtual Internships:</strong> Completed Google AI/ML and Microchip Embedded Systems programs.</li>
              <li><strong>Forage:</strong> Completed Deloitte Australia Data Analytics Job Simulation.</li>
            </ul>
          </div>
          <div className="card">
            <h3>Professional Certifications</h3>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li><strong>NPTEL:</strong> Certified in Python; currently pursuing domain certification in VLSI.</li>
              <li><strong>Cisco:</strong> Obtained C-Essentials Certificate.</li>
              <li><strong>CIT i-studio:</strong> Qualified the Common Internship Test.</li>
              <li><strong>Corporate Training:</strong> Completed courses in Soft Skills, Communication, and AI via TCS iON and Infosys Springboard.</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="section-alt-wrapper">
        <section id="contact">
          <h2>Let's Connect</h2>
          <div className="contact-container">
            <form id="contactForm" action="https://formspree.io/f/xjgayyrg" method="POST">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" name="message" rows="5" placeholder="How can I help you build amazing hardware/software integrations?" required></textarea>
              </div>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </section>
      </div>

      <footer>
        <p>&copy; 2026 Aratakatla Poorna Sai Ganesh. All Rights Reserved.</p>
        <p style={{ fontSize: '0.9rem', marginTop: '10px', opacity: 0.7 }}>Built with React.js & Vite for Future Interns Task 1.</p>
      </footer>
    </>
  );
}

export default App;