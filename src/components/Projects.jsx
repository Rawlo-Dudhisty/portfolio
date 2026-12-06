
"use client";

import { useState } from "react";
import { PROJECTS } from "./data";
import { useScrollReveal } from "./hooks";

const FILTERS = ["All", "AI", "Full-Stack"];

export default function Projects() {
  const [ref, visible] = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === "All") return true;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" ref={ref} className="projects-section">
      <div className="projects-container">

        {/* HEADING */}
        <div className={`projects-heading ${visible ? "visible" : ""}`}>
          <div>
            <span className="section-label">
              SELECTED WORK / 03 PROJECTS
            </span>

            <h2>
              Turning ideas
              <br />
              into <span>products.</span>
            </h2>

            <p>
              A collection of intelligent applications and digital
              products built through AI engineering and full-stack
              development.
            </p>
          </div>

          <div className="project-filters">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "active" : ""}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT GALLERY */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const githubValid =
              typeof project.githubUrl === "string" &&
              /^https?:\/\//i.test(project.githubUrl);

            const liveValid =
              typeof project.liveUrl === "string" &&
              /^https?:\/\//i.test(project.liveUrl);

            const hasImage =
              typeof project.image === "string" &&
              project.image.trim().length > 0;

            return (
              <article
                key={project.id}
                className={`project-card ${
                  index === 0 ? "project-featured" : ""
                } ${visible ? "card-visible" : ""}`}
                style={{
                  "--accent": project.color || "#00aaa2",
                  animationDelay: `${index * 120}ms`,
                }}
              >
                {/* PROJECT IMAGE / VISUAL */}
                <div className="project-visual">
                  <div className="visual-top">
                    <span>
                      PROJECT /{" "}
                      {project.num ||
                        String(index + 1).padStart(2, "0")}
                    </span>

                    <span>{project.tag || project.category}</span>
                  </div>

                  {hasImage ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      className="project-image"
                    />
                  ) : (
                    <div className="project-art">
                      <div className="art-glow" />
                      <div className="art-orbit orbit-one" />
                      <div className="art-orbit orbit-two" />
                      <div className="art-orbit orbit-three" />

                      <div className="art-center">
                        <span>{project.emoji || "✳"}</span>
                      </div>

                      <span className="art-caption">
                        {project.category === "AI"
                          ? "INTELLIGENCE / SYSTEMS"
                          : "SOFTWARE / ENGINEERING"}
                      </span>

                      <span className="art-year">
                        {project.year || "2026"}
                      </span>
                    </div>
                  )}

                  <span className="visual-index">
                    0{index + 1}
                  </span>
                </div>

                {/* PROJECT INFORMATION */}
                <div className="project-body">
                  <div className="project-title-row">
                    <div>
                      <span className="project-overline">
                        {project.category || "DEVELOPMENT"}
                      </span>

                      <h3>{project.title}</h3>
                    </div>

                    <span className="project-arrow">↗</span>
                  </div>

                  <p className="project-description">
                    {project.desc}
                  </p>

                  {project.features?.length > 0 && (
                    <div className="project-features">
                      {project.features.map((feature) => (
                        <div key={feature}>
                          <span>↗</span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="project-stack">
                    {project.stack?.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {githubValid && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github-button"
                      >
                        View source code <span>↗</span>
                      </a>
                    )}

                    {liveValid && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="live-button"
                      >
                        Live project <span>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <p className="empty-projects">
            No projects found in this category.
          </p>
        )}

        <div className="projects-footer">
          <span />
          <p>THINK. BUILD. TEST. IMPROVE.</p>
          <span />
        </div>
      </div>

      <style jsx>{`
        .projects-section {
          padding: 125px 5.5%;
          background: #f7f7f4;
          color: #111;
        }

        .projects-container {
          max-width: 1250px;
          margin: auto;
        }

        /* HEADING */

        .projects-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 35px;
          margin-bottom: 60px;
          opacity: 0;
          transform: translateY(22px);
          transition: 0.75s ease;
        }

        .projects-heading.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section-label {
          color: #009e97;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .projects-heading h2 {
          margin-top: 25px;
          font-size: clamp(3.3rem, 7vw, 6.5rem);
          line-height: 0.94;
          font-weight: 800;
          letter-spacing: -0.085em;
        }

        .projects-heading h2 span {
          color: #00aaa2;
        }

        .projects-heading p {
          max-width: 430px;
          margin-top: 22px;
          color: #777;
          font-size: 14px;
          line-height: 1.9;
        }

        /* FILTERS */

        .project-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-bottom: 5px;
        }

        .project-filters button {
          padding: 11px 18px;
          border: 1px solid #deded8;
          border-radius: 30px;
          background: transparent;
          color: #666;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .project-filters button:hover,
        .project-filters button.active {
          background: #101010;
          border-color: #101010;
          color: white;
        }

        /* GRID */

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 55px 25px;
        }

        .project-card {
          min-width: 0;
          opacity: 0;
          transform: translateY(25px);
          transition:
            transform 0.35s ease,
            opacity 0.6s ease;
        }

        .project-card.card-visible {
          animation: cardEnter 0.7s ease forwards;
        }

        .project-card:hover {
          transform: translateY(-5px);
        }

        .project-featured {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 45px;
          align-items: center;
          padding-bottom: 55px;
          border-bottom: 1px solid #deded8;
        }

        /* VISUAL PREVIEW */

        .project-visual {
          position: relative;
          min-width: 0;
          min-height: 320px;
          overflow: hidden;
          background: #eaf4f1;
        }

        .project-featured .project-visual {
          min-height: 440px;
        }

        .visual-top {
          position: absolute;
          z-index: 4;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 19px;
          color: #33433d;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .project-image {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 320px;
          position: absolute;
          inset: 0;
          object-fit: cover;
          transition: transform 0.7s ease;
        }

        .project-featured .project-image {
          min-height: 440px;
        }

        .project-card:hover .project-image {
          transform: scale(1.035);
        }

        /* FALLBACK ARTWORK */

        .project-art {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 50% 50%,
              var(--accent),
              transparent 65%
            ),
            #eaf4f1;
        }

        .art-glow {
          position: absolute;
          width: 55%;
          height: 55%;
          border-radius: 50%;
          background: var(--accent);
          filter: blur(75px);
          opacity: 0.22;
        }

        .art-orbit {
          position: absolute;
          width: 190px;
          height: 190px;
          border: 1px solid rgba(0, 100, 90, 0.3);
          border-radius: 50%;
        }

        .orbit-one {
          transform: scaleX(1.5) rotate(30deg);
        }

        .orbit-two {
          transform: scaleX(1.5) rotate(-30deg);
        }

        .orbit-three {
          width: 235px;
          height: 235px;
          border-style: dashed;
          opacity: 0.5;
        }

        .art-center {
          position: relative;
          z-index: 2;
          display: grid;
          place-items: center;
          width: 95px;
          height: 95px;
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 25px;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
          transform: rotate(-8deg);
          transition: transform 0.5s ease;
        }

        .project-card:hover .art-center {
          transform: rotate(0deg) scale(1.08);
        }

        .art-center span {
          font-size: 38px;
        }

        .art-caption,
        .art-year {
          position: absolute;
          bottom: 18px;
          color: #52645e;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .art-caption {
          left: 18px;
        }

        .art-year {
          right: 18px;
        }

        .visual-index {
          position: absolute;
          z-index: 3;
          right: 18px;
          top: 50%;
          color: rgba(0, 0, 0, 0.12);
          font-size: 65px;
          font-weight: 900;
          transform: translateY(-50%);
        }

        /* PROJECT BODY */

        .project-body {
          padding-top: 23px;
        }

        .project-featured .project-body {
          padding: 20px 0;
        }

        .project-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
        }

        .project-overline {
          display: block;
          margin-bottom: 12px;
          color: var(--accent);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .project-title-row h3 {
          font-size: clamp(21px, 2.5vw, 31px);
          line-height: 1.2;
          letter-spacing: -1.2px;
          font-weight: 800;
        }

        .project-arrow {
          color: var(--accent);
          font-size: 23px;
        }

        .project-description {
          margin-top: 15px;
          color: #707070;
          font-size: 13px;
          line-height: 1.9;
        }

        .project-features {
          display: grid;
          gap: 10px;
          margin-top: 20px;
        }

        .project-features div {
          display: flex;
          gap: 9px;
          align-items: flex-start;
          color: #555;
          font-size: 11px;
          line-height: 1.7;
        }

        .project-features div span {
          color: var(--accent);
          font-weight: 800;
        }

        /* TECHNOLOGIES */

        .project-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 22px;
        }

        .project-stack span {
          padding: 8px 11px;
          border: 1px solid #e2e2dc;
          background: #fff;
          color: #666;
          font-size: 9px;
          font-weight: 650;
        }

        /* LINKS */

        .project-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 25px;
        }

        .github-button,
        .live-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 12px 17px;
          border: 1px solid #111;
          border-radius: 30px;
          color: #111;
          font-size: 10px;
          font-weight: 700;
          text-decoration: none;
          transition: 0.25s ease;
        }

        .github-button:hover {
          background: #111;
          color: white;
        }

        .live-button {
          background: #111;
          color: white;
        }

        .live-button:hover {
          background: var(--accent);
          border-color: var(--accent);
        }

        .empty-projects {
          padding: 40px;
          color: #777;
          text-align: center;
        }

        .projects-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin-top: 70px;
        }

        .projects-footer span {
          width: 45px;
          height: 1px;
          background: #deded8;
        }

        .projects-footer p {
          color: #999;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        @keyframes cardEnter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 850px) {
          .projects-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .project-featured {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .project-featured .project-visual {
            min-height: 350px;
          }

          .project-featured .project-image {
            min-height: 350px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .projects-section {
            padding: 85px 6%;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 42px;
          }

          .project-featured {
            grid-column: auto;
          }

          .projects-heading h2 {
            font-size: 3.5rem;
          }

          .project-visual,
          .project-image {
            min-height: 240px;
          }

          .project-featured .project-visual,
          .project-featured .project-image {
            min-height: 260px;
          }

          .project-title-row h3 {
            font-size: 23px;
          }

          .projects-footer p {
            font-size: 7px;
            letter-spacing: 1px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card,
          .projects-heading,
          .project-image,
          .art-center {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
