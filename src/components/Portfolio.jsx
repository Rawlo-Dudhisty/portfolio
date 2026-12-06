
"use client";

import { useState, useEffect, useCallback } from "react";

import Background from "./Background";
import Nav from "./Nav";
import Hero from "./Hero";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

const SECTIONS = [
  "Home",
  "Experience",
  "Projects",
  "Skills",
  "About",
  "Contact",
];

export default function Portfolio() {
  const [active, setActive] = useState("Home");

  const scrollTo = useCallback((section) => {
    const element = document.getElementById(section.toLowerCase());

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length) {
          const match = SECTIONS.find(
            (item) => item.toLowerCase() === visible[0].target.id
          );

          if (match) setActive(match);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.2, 0.4, 0.6],
      }
    );

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.toLowerCase());
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="portfolio-shell">
      <Background />

      <Nav active={active} scrollTo={scrollTo} />

      <div className="portfolio-content">
        <Hero scrollTo={scrollTo} />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
        <Footer scrollTo={scrollTo} />
      </div>
    </main>
  );
}
