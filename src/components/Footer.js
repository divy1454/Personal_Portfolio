import React from 'react';

const Footer = () => (
  <footer className="wrap foot">
    <span>© {new Date().getFullYear()} Divy Patel</span>
    <a className="link" href="#top">
      Back to top
    </a>
  </footer>
);

export default Footer;
