import React from 'react';

const skills = [
  { label: 'Frontend', value: 'React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap' },
  { label: 'Mobile', value: 'React Native' },
  { label: 'Backend', value: 'Node.js, Express.js, Fastify, PHP, Laravel, Python, REST APIs' },
  { label: 'Database', value: 'MySQL, PostgreSQL, MongoDB' },
  { label: 'Tools', value: 'Git, GitHub Actions, Postman, Oracle Cloud' },
];

const About = () => (
  <section className="wrap section split" id="about">
    <h2>About</h2>
    <div>
      <p className="lead">
        I build the software a business runs on day to day: lead pipelines, dashboards with search and filters, and
        role-based access on top of REST APIs. Frontend first, with enough backend to ship a whole product on my own.
      </p>
      <dl className="rows">
        {skills.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
