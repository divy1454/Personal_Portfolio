import React from 'react';

const skills = [
  { label: 'Frontend', value: 'React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap' },
  { label: 'Mobile', value: 'React Native' },
  { label: 'Backend', value: 'Node.js, Express.js, Fastify, PHP, Laravel, Python, REST APIs' },
  { label: 'Databases', value: 'MySQL, PostgreSQL, MongoDB' },
  { label: 'Tools', value: 'Git, GitHub Actions, Postman, Oracle Cloud' },
];

const About = () => (
  <section className="wrap section split" id="about">
    <h2>About me</h2>
    <div>
      <p className="lead">
        Most of my projects are tools people use at work, for things like leads, job applications, attendance and
        stock. Frontend is my main thing, but I can do the backend too.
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
