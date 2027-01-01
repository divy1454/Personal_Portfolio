import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  const [topic, setTopic] = useState('hello'); // what the contact form is about, see TOPICS in Contact.js
  const requestCv = () => setTopic('cv');

  return (
    <>
      <Header onRequestCv={requestCv} />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact topic={topic} onTopic={setTopic} />
      </main>
      <Footer />
    </>
  );
};

export default App;
