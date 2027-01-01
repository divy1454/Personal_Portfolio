import React from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { Boxes, Faces, Feeds, Phones, Reel, Verdict } from './Drawings';

const projects = [
  {
    id: 'jdmatcher',
    title: 'JDMatcher',
    meta: 'Chrome extension and web app',
    text: 'Open a job post and it checks it against the candidate’s resume, then says apply or skip. It can fill in the application form too. Made for US IT staffing agencies.',
    stack: 'Next.js, TypeScript, Fastify, PostgreSQL',
    href: 'https://github.com/divy1454/JDMatcher',
    Drawing: Verdict,
  },
  {
    id: 'job-scraper',
    title: 'Job scraper',
    meta: 'Runs every day',
    text: 'Picks up new jobs from Workday, Greenhouse, Ashby and Lever. They show up in a private dashboard and on Telegram.',
    stack: 'Python, GitHub Actions, Oracle Cloud',
    Drawing: Feeds,
  },
  {
    id: 'kyuniverse-studio',
    title: 'Kyuniverse Studio',
    meta: 'Makes and posts short videos',
    text: 'It writes the script, adds the voice, renders the video and posts it to YouTube and Instagram on schedule. I control it from Telegram.',
    stack: 'Remotion, React, Oracle Cloud, Telegram Bot API',
    Drawing: Reel,
  },
  {
    id: 'sk-art-studio',
    title: 'SK Art Studio',
    meta: 'Event photo app, still in progress',
    text: 'Wedding guests take a selfie and get the photos they’re in. The family picks the album photos, and the studio manages it all in one place.',
    stack: 'Next.js, TypeScript, FastAPI, PostgreSQL, OpenCV',
    Drawing: Faces,
  },
  {
    id: 'texport',
    title: 'TexPort',
    meta: 'Mobile app and admin panel',
    text: 'Helps textile businesses keep track of staff attendance and salaries. Admins manage it from their own panel.',
    stack: 'React Native, Laravel API, MySQL',
    href: 'https://github.com/divy1454/TexPortApp',
    Drawing: Phones,
  },
  {
    id: 'inventory',
    title: 'Inventory management',
    meta: 'Web app',
    text: 'Products, billing and reports for a small warehouse. What you can do depends on your role.',
    stack: 'PHP, MySQL, Bootstrap',
    href: 'https://github.com/divy1454/InventoryManagement',
    Drawing: Boxes,
  },
];

const Projects = () => (
  <section className="wrap section" id="work">
    <h2>Projects</h2>
    <ul className="projects">
      {projects.map(({ id, title, meta, text, stack, href, Drawing }) => (
        <li key={id}>
          <Drawing />
          <h3>{title}</h3>
          <p className="meta">{meta}</p>
          <p>{text}</p>
          <p className="meta">{stack}</p>
          {href ? (
            <a className="link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`See the ${title} code on GitHub`}>
              See the code
              <LuArrowUpRight className="icon" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : (
            <p className="meta">Code is private</p>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
