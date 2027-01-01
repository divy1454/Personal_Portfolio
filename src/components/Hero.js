import React from 'react';
import { LeadBoard } from './Drawings';

const Hero = () => (
  <section className="wrap hero" id="top">
    <h1>I build the apps businesses run on.</h1>
    <div className="hero__side">
      <p className="lead">
        Frontend developer working in React and React Native. I build business software, and the latest is an enterprise
        CRM in live production.
      </p>
      <div className="actions">
        <a className="btn" href="#work">
          See my work
        </a>
        <a className="link" href="#contact">
          Get in touch
        </a>
      </div>
      <p className="meta">Based in Mehsana, Gujarat. Open to full-time frontend roles.</p>
    </div>
    <LeadBoard />
  </section>
);

export default Hero;
