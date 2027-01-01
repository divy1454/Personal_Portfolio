import React from 'react';

const roles = [
  {
    when: 'Apr 2026 to present',
    title: 'Freelance developer',
    where: 'Self-employed',
    points: [
      'Built JDMatcher, a daily job scraper and Kyuniverse Studio',
      'Run their scheduled jobs and bots on Linux cloud servers',
    ],
  },
  {
    when: 'Dec 2025 to Apr 2026',
    title: 'Frontend intern, React',
    where: 'Spontaneous Enterprise',
    points: [
      'Developed an enterprise CRM for leads, tasks and admin workflows, now in live production',
      'Implemented the full lead lifecycle: creation, assignment, status tracking and conversion',
      'Integrated secure REST APIs with authentication and role-based access',
      'Built dashboards with search, filtering, pagination and structured data tables',
    ],
  },
  {
    when: '2024 to 2026',
    title: 'M.Sc. CA & IT',
    where: 'Ganpat University',
  },
  {
    when: '2021 to 2024',
    title: 'B.Sc. CA & IT',
    where: 'Ganpat University',
  },
];

const Experience = () => (
  <section className="wrap section split" id="experience">
    <h2>Experience</h2>
    <ol className="roles">
      {roles.map(({ when, title, where, points }) => (
        <li key={title}>
          <p className="meta">{when}</p>
          <div>
            <h3>{title}</h3>
            <p className="meta">{where}</p>
            {points && (
              <ul className="points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
