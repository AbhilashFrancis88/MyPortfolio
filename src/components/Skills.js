import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import CountUp from 'react-countup';
import './Skills.css';

const categories = [
  {
    title: 'Frontend',
    icon: '⚛',
    items: ['React.js', 'Next.js (SSR)', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'State & UI',
    icon: '🎨',
    items: ['Redux Toolkit', 'Zustand', 'Context API', 'React Query', 'React Router', 'MUI', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod', 'Yup'],
  },
  {
    title: 'Backend',
    icon: '{ }',
    items: ['Node.js', 'NestJS', 'REST APIs', 'GraphQL', 'Python', 'Django (in progress)'],
  },
  {
    title: 'Databases',
    icon: '🗄',
    items: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB (familiar)'],
  },
  {
    title: 'Testing & Quality',
    icon: '✓',
    items: ['Jest', 'React Testing Library', 'Code Review', 'Lighthouse', 'axe', 'WCAG', 'Core Web Vitals'],
  },
  {
    title: 'DevOps & Tools',
    icon: '🛠',
    items: ['Git', 'CI/CD', 'Docker', 'AWS EC2', 'Vercel', 'phpMyAdmin', 'VS Code', 'PyCharm', 'GitHub Copilot', 'Claude Code', 'ChatGPT'],
  },
];

const alsoWorkedWith = ['Laravel', 'ASP.NET', 'jQuery', 'Figma'];

const proficiency = [
  { label: 'React.js',    pct: 95 },
  { label: 'TypeScript',  pct: 80 },
  { label: 'Next.js',     pct: 78 },
  { label: 'Material UI', pct: 90 },
  { label: 'CSS / Tailwind', pct: 88 },
  { label: 'REST APIs',   pct: 85 },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 },
  }),
};

export default function Skills() {
  const [inView, setInView] = useState(false);
  const panelRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <p className="section-label">Technical Skills</p>
        <h2 className="section-title">My Tech Stack</h2>
        <p className="section-subtitle" style={{ marginBottom: 56 }}>
          Tools and technologies I use to build delightful, performant user experiences.
        </p>

        <div className="skills-layout">
          {/* Bento cards */}
          <div className="skills-bento">
            {categories.map((cat, i) => (
              <motion.div
                className="skill-card"
                key={cat.title}
                custom={i}
                variants={prefersReduced ? undefined : cardVariants}
                initial={prefersReduced ? undefined : 'hidden'}
                whileInView={prefersReduced ? undefined : 'visible'}
                viewport={{ once: true, margin: '-60px' }}
              >
                <div className="skill-card-header">
                  <span className="skill-icon">{cat.icon}</span>
                  <span className="skill-cat-title">{cat.title}</span>
                </div>
                <div className="skill-tags">
                  {cat.items.map(item => (
                    <span className="skill-tag" key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Proficiency bars */}
          <div className="proficiency-panel" ref={panelRef}>
            <h3 className="prof-title">Proficiency</h3>
            <div className="prof-list">
              {proficiency.map(p => (
                <div className="prof-row" key={p.label}>
                  <div className="prof-label-row">
                    <span className="prof-label">{p.label}</span>
                    <span className="prof-pct">
                      {inView ? (
                        <CountUp end={p.pct} duration={1.4} suffix="%" />
                      ) : '0%'}
                    </span>
                  </div>
                  <div className="prof-track">
                    <div
                      className="prof-fill"
                      style={{ width: inView ? `${p.pct}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="also-worked-with">
          <h3 className="also-title">Also Worked With</h3>
          <div className="skill-tags">
            {alsoWorkedWith.map(item => (
              <span className="skill-tag" key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
