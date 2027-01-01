import React from 'react';

const roles = [
  {
    when: 'Apr 2026 to present',
    title: 'Freelance developer',
    where: 'Self-employed',
    points: [
      'Built JDMatcher, the job scraper and Kyuniverse Studio',
      'Set up the Linux servers that run the scheduled jobs and bots',
    ],
  },
  {
    when: 'Dec 2025 to Apr 2026',
    title: 'Frontend intern, React',
    where: 'Spontaneous Enterprise',
    points: [
      'Worked on a CRM for leads, tasks and admin work, which is live now',
      'Built the lead screens, from adding a lead to converting it',
      'Connected them to REST APIs, with login and role-based access',
      'Made dashboards with tables, search, filters and pagination',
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
