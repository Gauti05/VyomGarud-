import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Capabilities from './components/Capabilities';
import Highlights from './components/Highlights';
import ContactFooter from './components/ContactFooter';

function App() {
  return (
    <div className="App bg-charcoal min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <ContactFooter />
    </div>
  );
}

export default App;
