import React from 'react';
import './About.css';

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '20K+', label: 'Clients Served' },
  { value: '20+', label: 'React Modules Led' },
  { value: '95%+', label: 'Release Success Rate' },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <p className="section-label">About Me</p>
            <h2 className="section-title">Crafting Interfaces<br />That <span className="gradient-text">Just Work</span></h2>
            <p className="about-text">
              I'm a Senior Frontend Engineer based in Kochi, India (open to remote), with 5+ years of
              professional React.js experience. I lead React.js, Next.js and TypeScript development for
              enterprise fintech, HRMS and KYC platforms.
            </p>
            <p className="about-text">
              At Acumen Capital Market, I architected the frontend of AERO, a fintech platform serving
              20,000+ clients and 120+ staff. I also extend its NestJS APIs and MySQL queries, and lead
              code reviews for a team of 4.
            </p>
            <p className="about-text">
              I'm currently strengthening my backend skills in Python, Django and SQL through a full-stack
              internship. I'm a Mechanical Engineering graduate and a self-taught software engineer.
            </p>
            <div className="about-actions">
              <a href="mailto:abhilashfrancis88@gmail.com" className="btn-primary">Get In Touch</a>
              <a href="#experience" className="btn-outline">My Journey</a>
            </div>
          </div>

          <div className="about-right">
            <div className="stats-grid">
              {stats.map(s => (
                <div className="stat-card" key={s.label}>
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="about-card">
              <div className="about-card-row">
                <span className="about-card-icon">📍</span>
                <span>Kochi, Kerala, India · Open to Remote</span>
              </div>
              <div className="about-card-row">
                <span className="about-card-icon">💼</span>
                <span>Senior Frontend Engineer @ Acumen</span>
              </div>
              <div className="about-card-row">
                <span className="about-card-icon">🐍</span>
                <span>Python Full-Stack Intern @ Knovista</span>
              </div>
              <div className="about-card-row">
                <span className="about-card-icon">🎓</span>
                <span>B.Tech Mechanical, VTU (2018)</span>
              </div>
              <div className="about-card-row">
                <span className="about-card-icon">✅</span>
                <span className="available">Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
