import React from "react";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { Stats } from "./components/sections/Stats";
import { Services } from "./components/sections/Services";
import { Projects } from "./components/sections/Projects";
import { CTA } from "./components/sections/CTA";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}
