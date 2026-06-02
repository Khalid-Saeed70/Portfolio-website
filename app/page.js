"use client";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";

import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Background from "./components/Background";
import Stats from "./components/Stats";
import CursorGlow from "./components/CursorGlow";
import Reveal from "./components/Reveal";

export default function Home() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 1500);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (

    

  <main className="px-6 md:px-20 relative">

    <CursorGlow />

    <Background />

    <Navbar />

    <Hero />

    <Reveal>
      <Stats />
    </Reveal>

    <Reveal>
      <About />
    </Reveal>

    <Reveal>
      <Skills />
    </Reveal>

    <Reveal>
      <Experience />
    </Reveal>

    <Reveal>
      <Projects />
    </Reveal>

    <Reveal>
      <Certificates />
    </Reveal>

    

    <Reveal>
      <Contact />
    </Reveal>

    <Footer />

  </main>



  );
}