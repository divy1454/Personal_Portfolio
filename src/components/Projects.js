import React from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { Boxes, Faces, Feeds, Phones, Reel, Verdict } from './Drawings';

const projects = [
  {
    id: 'jdmatcher',
    title: 'JDMatcher',
    meta: 'SaaS and Chrome extension',
    text: 'Checks a job post against a candidate’s resume, gives an apply-or-skip verdict and autofills the application. Web portals cover recruiters, agency admins and billing.',
    stack: 'Next.js, TypeScript, Fastify, PostgreSQL',
    href: 'https://github.com/divy1454/JDMatcher',
    Drawing: Verdict,
  },
  {
    id: 'job-scraper',
    title: 'Job scraper',
    meta: 'Daily automation and dashboard',
    text: 'Collects new openings every day from Workday, Greenhouse, Ashby and Lever boards, then delivers them to a private dashboard and Telegram.',
    stack: 'Python, GitHub Actions, Oracle Cloud',
    Drawing: Feeds,
  },
  {
    id: 'kyuniverse-studio',
    title: 'Kyuniverse Studio',
    meta: 'Video automation',
    text: 'Scripts, voices, renders and publishes short videos to YouTube and Instagram on a schedule, controlled from Telegram.',
    stack: 'Remotion, React, Oracle Cloud, Telegram Bot API',
    Drawing: Reel,
  },
  {
    id: 'sk-art-studio',
    title: 'SK Art Studio',
    meta: 'Event photo platform, in development',
    text: 'Wedding guests take a selfie and see only the photos they are in. Families pick the album, and the studio runs it all from one admin panel.',
    stack: 'Next.js, TypeScript, FastAPI, PostgreSQL, OpenCV',
    Drawing: Faces,
  },
  {
    id: 'texport',
    title: 'TexPort',
    meta: 'Mobile app and admin panel',
    text: 'Textile management with staff attendance and salary modules, secure sign-in and subscription-based admin access.',
    stack: 'React Native, Laravel API, MySQL',
    href: 'https://github.com/divy1454/TexPortApp',
    Drawing: Phones,
  },
  {
    id: 'inventory',
    title: 'Inventory management',
    meta: 'Web application',
    text: 'Role-based sign-in with billing, reporting and product modules, built for a small warehouse to keep its stock straight.',
    stack: 'PHP, MySQL, Bootstrap',
    href: 'https://github.com/divy1454/InventoryManagement',
    Drawing: Boxes,
  },
];

const Projects = () => (
  <section className="wrap section" id="work">
    <h2>Work</h2>
    <ul className="projects">
      {projects.map(({ id, title, meta, text, stack, href, Drawing }) => (
        <li key={id}>
          <Drawing />
          <h3>{title}</h3>
          <p className="meta">{meta}</p>
          <p>{text}</p>
          <p className="meta">{stack}</p>
          {href ? (
            <a className="link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title} source on GitHub`}>
              Source on GitHub
              <LuArrowUpRight className="icon" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : (
            <p className="meta">Private code</p>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
