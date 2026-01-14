import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import HowItWorks from './components/HowItWorks';
import Research from './components/Research';
import MobileApp from './components/MobileApp';
import Safety from './components/Safety';
import Impact from './components/Impact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <HowItWorks />
        <Research />
        <MobileApp />
        <Safety />
        <Impact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
