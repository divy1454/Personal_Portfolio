import React from 'react';

const Header = ({ onRequestCv }) => (
  <header className="top">
    <div className="wrap top__row">
      <a className="name" href="#top">
        Divy Patel
      </a>
      <nav aria-label="Sections">
        <a href="#work">Projects</a>
        <a className="wide" href="#experience">
          Experience
        </a>
        <a href="#contact">Contact</a>
        <a className="cv" href="#contact-form" onClick={onRequestCv}>
          Ask for CV
        </a>
      </nav>
    </div>
  </header>
);

export default Header;
