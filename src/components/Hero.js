import React from 'react';
import { LeadBoard } from './Drawings';

const Hero = () => (
  <section className="wrap hero" id="top">
    <h1>I’m Divy. I build web apps.</h1>
    <div className="hero__side">
      <p className="lead">
        Frontend developer from Mehsana, Gujarat. I work mostly in React, and in React Native for mobile apps.
      </p>
      <div className="actions">
        <a className="btn" href="#work">
          See projects
        </a>
        <a className="link" href="#contact">
          Contact me
        </a>
      </div>
      <p className="meta">Open to full-time frontend jobs.</p>
    </div>
    <LeadBoard />
  </section>
);

export default Hero;
