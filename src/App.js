import React, { useState } from 'react';
import ClayStage from './components/ClayStage';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Every section with data-chapter gets its own clay object on the stage, in this order.
const App = () => {
  const [topic, setTopic] = useState('hello'); // what the contact form is about, see TOPICS in Contact.js

  return (
    <>
      <ClayStage />
      <Header onRequestCv={() => setTopic('cv')} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact topic={topic} onTopic={setTopic} />
      </main>
      <Footer />
    </>
  );
};

export default App;
