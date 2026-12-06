
"use client";

import { useState } from "react";
import { TECH } from "./data";
import { useScrollReveal } from "./hooks";

const CATEGORIES = [
  "All",
  "AI/ML",
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Cloud & Tools",
];

const CATEGORY_INFO = {
  "AI/ML": "Building intelligent systems, AI agents and LLM-powered applications.",
  Languages: "Programming languages and problem-solving foundations.",
  Frontend: "Creating modern interfaces and digital experiences.",
  Backend: "APIs, application logic and backend architecture.",
  Database: "Data modelling, storage and retrieval.",
  "Cloud & Tools": "Development workflows, deployment and infrastructure.",
};

export default function Skills() {
  const [ref, visible] = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? TECH
      : TECH.filter((technology) => technology.cat === activeCategory);

  return (
    <section id="skills" ref={ref} className="skills-section">
      <div className="skills-container">

        {/* HEADING */}
        <div className={`skills-heading ${visible ? "visible" : ""}`}>
          <div className="skills-eyebrow">
            <span className="skills-dot" />
            CAPABILITIES / TECHNOLOGY
          </div>

          <div className="heading-row">
            <h2>
              Tools of
              <br />
              <span>my trade.</span>
            </h2>

            <p>
              A growing collection of technologies I use to
              engineer intelligent applications, build scalable
              systems and create meaningful digital products.
            </p>
          </div>
        </div>

        {/* SKILLS CONTENT */}
        <div className="skills-layout">

          {/* CATEGORY NAVIGATION */}
          <aside className="skills-sidebar">
            <span className="sidebar-label">EXPLORE MY STACK</span>

            {CATEGORIES.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category ? "category-active" : ""
                }
              >
                <span className="category-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {category}

                <span className="category-arrow">↗</span>
              </button>
            ))}
          </aside>

          {/* TECHNOLOGY GRID */}
          <div className="skills-main">

            <div className="skills-main-heading">
              <div>
                <span className="main-overline">
                  MY STACK / {activeCategory.toUpperCase()}
                </span>

                <h3>
                  {activeCategory === "All"
                    ? "Technologies I work with"
                    : activeCategory}
                </h3>

                <p>
                  {activeCategory === "All"
                    ? "The tools and technologies behind my development workflow."
                    : CATEGORY_INFO[activeCategory]}
                </p>
              </div>

              <div className="skill-count">
                {String(filtered.length).padStart(2, "0")}
                <span>TOOLS</span>
              </div>
            </div>

            <div className="technology-grid">
              {filtered.map((technology, index) => (
                <article
                  key={technology.name}
                  className={`technology-card ${
                    visible ? "technology-visible" : ""
                  }`}
                  style={{
                    "--tech-color": technology.color || "#00aaa2",
                    animationDelay: `${index * 45}ms`,
                  }}
                >
                  <div className="technology-top">
                    <span className="technology-icon">
                      {technology.icon}
                    </span>

                    <span className="technology-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h4>{technology.name}</h4>

                  <span className="technology-category">
                    {technology.cat}
                  </span>

                  <div className="technology-line" />
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="empty-skills">
                No technologies found in this category.
              </p>
            )}

          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="skills-bottom">
          <span className="bottom-star">✳</span>
          <p>Technology evolves. So do I.</p>
          <span className="bottom-star">✳</span>
        </div>

      </div>

      <style jsx>{`
        .skills-section {
          position: relative;
          padding: 125px 5.5%;
          overflow: hidden;
          background: #ffffff;
          color: #111;
        }

        .skills-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        /* HEADING */

        .skills-heading {
          opacity: 0;
          transform: translateY(22px);
          transition: 0.75s ease;
        }

        .skills-heading.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .skills-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #777;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .skills-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00bda5;
        }

        .heading-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          margin: 30px 0 70px;
        }

        .skills-heading h2 {
          font-size: clamp(4rem, 8vw, 7rem);
          line-height: 0.9;
          font-weight: 800;
          letter-spacing: -0.09em;
        }

        .skills-heading h2 span {
          color: #00aaa2;
        }

        .heading-row > p {
          max-width: 400px;
          padding-bottom: 8px;
          color: #777;
          font-size: 14px;
          line-height: 1.9;
        }

        /* MAIN LAYOUT */

        .skills-layout {
          display: grid;
          grid-template-columns: 245px 1fr;
          gap: 55px;
          padding-top: 38px;
          border-top: 1px solid #e5e5df;
        }

        /* SIDEBAR */

        .skills-sidebar {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 8px;
        }

        .sidebar-label,
        .main-overline {
          color: #009e97;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }

        .sidebar-label {
          margin-bottom: 15px;
        }

        .skills-sidebar button {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px 12px;
          border: 0;
          border-bottom: 1px solid #ededeb;
          background: transparent;
          color: #777;
          text-align: left;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .category-number {
          color: #aaa;
          font-size: 9px;
        }

        .skills-sidebar button:hover,
        .skills-sidebar button.category-active {
          padding-left: 17px;
          border-radius: 5px;
          background: #eaf7f4;
          color: #008f89;
        }

        .category-arrow {
          margin-left: auto;
          opacity: 0;
          color: #00aaa2;
        }

        .category-active .category-arrow {
          opacity: 1;
        }

        /* SKILLS MAIN */

        .skills-main {
          min-width: 0;
        }

        .skills-main-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .skills-main-heading h3 {
          margin-top: 12px;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .skills-main-heading p {
          margin-top: 9px;
          color: #888;
          font-size: 12px;
          line-height: 1.7;
        }

        .skill-count {
          display: flex;
          flex-direction: column;
          color: #00aaa2;
          font-size: 34px;
          font-weight: 800;
          line-height: 1;
        }

        .skill-count span {
          margin-top: 7px;
          color: #999;
          font-size: 8px;
          letter-spacing: 1px;
        }

        /* TECHNOLOGY CARDS */

        .technology-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .technology-card {
          position: relative;
          min-width: 0;
          min-height: 145px;
          padding: 19px;
          overflow: hidden;
          border: 1px solid #e8e8e3;
          background: #fafaf8;
          opacity: 0;
          transform: translateY(15px);
          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        .technology-card.technology-visible {
          animation: cardEnter 0.55s ease forwards;
        }

        .technology-card:hover {
          transform: translateY(-4px);
          border-color: var(--tech-color);
          background: #fff;
        }

        .technology-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 23px;
        }

        .technology-icon {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border-radius: 9px;
          background: #eaf5f2;
          font-size: 21px;
        }

        .technology-index {
          color: #c4c4be;
          font-size: 9px;
          font-weight: 800;
        }

        .technology-card h4 {
          color: #171717;
          font-size: 13px;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .technology-category {
          display: block;
          margin-top: 7px;
          color: #999;
          font-size: 9px;
        }

        .technology-line {
          width: 25px;
          height: 2px;
          margin-top: 16px;
          background: var(--tech-color);
          transition: width 0.3s ease;
        }

        .technology-card:hover .technology-line {
          width: 55px;
        }

        .empty-skills {
          padding: 35px 0;
          color: #888;
          font-size: 13px;
        }

        /* FOOTER */

        .skills-bottom {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          margin-top: 70px;
          color: #888;
          font-size: 12px;
          font-weight: 600;
        }

        .bottom-star {
          color: #00aaa2;
        }

        @keyframes cardEnter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 850px) {
          .skills-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .skills-sidebar {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .sidebar-label {
            width: 100%;
          }

          .skills-sidebar button {
            border: 1px solid #deded8;
            border-radius: 30px;
            padding: 10px 13px;
          }

          .skills-sidebar button:hover,
          .skills-sidebar button.category-active {
            padding-left: 13px;
          }

          .category-number,
          .category-arrow {
            display: none;
          }
        }

        /* MOBILE */

        @media (max-width: 560px) {
          .skills-section {
            padding: 85px 6%;
          }

          .heading-row {
            display: block;
            margin-bottom: 45px;
          }

          .skills-heading h2 {
            font-size: clamp(3.7rem, 14vw, 5rem);
          }

          .heading-row > p {
            margin-top: 22px;
          }

          .technology-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .technology-card {
            min-height: 135px;
            padding: 14px;
          }

          .skills-main-heading h3 {
            font-size: 20px;
          }

          .skill-count {
            font-size: 27px;
          }

          .skills-bottom {
            margin-top: 45px;
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-heading,
          .technology-card {
            animation: none;
            transition: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
