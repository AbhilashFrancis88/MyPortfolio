import React, { useState } from 'react';
import './Experience.css';

const jobs = [
  {
    company: 'Acumen Capital Market India Ltd.',
    role: 'Senior Frontend Engineer',
    period: 'May 2022 – Present',
    location: 'Kochi, India',
    color: '#6366F1',
    points: [
      'Architected the frontend of AERO, a Next.js and TypeScript fintech platform serving 20,000+ clients across 20 branches, with role-based access control (RBAC) for 7 user tiers.',
      'Built and extended NestJS REST API endpoints and MySQL queries for new AERO features, working across the frontend and backend.',
      'Led development of 20+ React.js modules for HRMS and KYC (customer onboarding) applications, translating Figma designs into responsive interfaces.',
      'Built a library of 15+ reusable MUI and Tailwind CSS components with Zustand and React Query, cutting feature development time by ~30%.',
      'Integrated 10+ REST APIs for employee management, KRA/KPI, leave and performance review workflows.',
      'Modernized 5+ legacy Laravel/ASP.NET modules into Next.js, improving performance through code splitting, lazy loading and Core Web Vitals tuning.',
      'Reduced form submission errors by 40% using React Hook Form with Zod/Yup validation, and enforced WCAG compliance through Lighthouse and axe audits.',
      'Led code reviews for 4 developers, wrote Jest and React Testing Library tests, and sustained a 95%+ release success rate across CI/CD deployments.',
    ],
  },
  {
    company: 'Knovista Technologies',
    role: 'Python Full-Stack Developer Intern',
    period: 'Sep 2026 – Present',
    location: 'Remote',
    color: '#10B981',
    points: [
      'Completed Python core and OOP modules: inheritance, polymorphism, decorators, generators, file handling, exceptions and regex.',
      'Completed MySQL and PostgreSQL projects covering joins, aggregates, triggers, indexes and normalization, with CRUD from Python via MySQL Connector.',
      'Building Django applications with models, ORM, migrations, foreign keys, class-based views, ModelForms, template inheritance and a customized admin panel.',
    ],
  },
  {
    company: 'Websoullabs',
    role: 'Website Developer',
    period: 'Nov 2021 – May 2022',
    location: 'Kochi, India',
    color: '#22D3EE',
    points: [
      'Delivered 10+ responsive client websites from Figma designs using React.js, JavaScript, HTML5, CSS3 and jQuery, with third-party API integrations.',
    ],
  },
  {
    company: 'CVS Motors',
    role: 'Service Advisor',
    period: '2020 – 2021',
    location: 'Bengaluru, India',
    color: '#94A3B8',
    points: [
      'Handled customer service operations and coordinated vehicle service processes efficiently.',
      'Advised customers on service options, warranty coverage, and cost-effective solutions.',
      'Maintained accurate service records and managed updates using the Royal Enfield application.',
    ],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <section className="section exp-section" id="experience">
      <div className="container">
        <p className="section-label">Work History</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle" style={{ marginBottom: 52 }}>
          My professional journey building products that matter.
        </p>

        <div className="exp-layout">
          {/* Tab list */}
          <div className="exp-tabs">
            {jobs.map((j, i) => (
              <button
                key={j.company}
                className={`exp-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--accent': j.color }}
              >
                <span className="tab-company">{j.company}</span>
                <span className="tab-period">{j.period}</span>
              </button>
            ))}
          </div>

          {/* Content panel */}
          <div className="exp-panel" key={active}>
            <div className="exp-header">
              <div>
                <h3 className="exp-role">{job.role}</h3>
                <p className="exp-meta">
                  <span style={{ color: job.color }}>{job.company}</span>
                  &nbsp;·&nbsp;{job.location}
                </p>
              </div>
              <span className="exp-badge">{job.period}</span>
            </div>

            <ul className="exp-points">
              {job.points.map((p, i) => (
                <li key={i}>
                  <span className="point-dot" style={{ background: job.color }} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
