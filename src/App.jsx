import './App.css'
import {Navbar} from "./components/Navbar";
import {Hero} from "./components/Hero";
import {About} from "./components/About/About";
import {Features} from "./components/Features";
import {Testimonials} from "./components/Testimonials";
import {Contact} from "./components/Contact/Contact";


import {Footer} from "./components/Footer";
import { useEffect, useState } from 'react';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect( () => {
    setIsLoaded(true);
  }, [])

  return (
    <div className={`app ${isLoaded ? "loaded" : ""}`}>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
