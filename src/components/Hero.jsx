
"use client";

import { PERSONAL, TYPEWRITER_WORDS } from "./data";
import { useTypewriter } from "./hooks";

export default function Hero({ scrollTo }) {
  const [tw] = useTypewriter(TYPEWRITER_WORDS);

  const socials = [
    { label: "GitHub", href: PERSONAL.githubUrl },
    { label: "LinkedIn", href: PERSONAL.linkedinUrl },
  ].filter((item) => item.href && /^https?:\/\//i.test(item.href));

  return (
    <section id="home" className="hero-section">

      {/* ABSTRACT TURQUOISE ARTWORK */}
      <div className="hero-art" aria-hidden="true">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-shape shape-one" />
        <div className="art-shape shape-two" />
        <div className="art-shape shape-three" />
        <div className="art-shape shape-four" />
        <div className="art-glow" />
        <div className="art-highlight" />
        <span className="art-label">ARTIFICIAL INTELLIGENCE</span>
        <span className="art-number">001 — 026</span>
      </div>

      {/* LEFT SOCIAL RAIL */}
      <aside className="hero-rail">
        <span className="rail-line" />
        <span className="rail-label">PORTFOLIO / 2026</span>

        <div className="hero-socials">
          {socials.map((item) => (
            <a
              href={item.href}
              key={item.label}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
            >
              {item.label}
            </a>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="hero-main">
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-name">{PERSONAL.name}</p>

          <p className="hero-intro">
            HELLO, I'M A DEVELOPER WHO BUILDS WITH AI.
          </p>

          <h1 className="hero-title">
            AI Engineer
            <span className="title-plus">+</span>
            <br />
            <span className="title-second">Developer.</span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-description-wrap">
              <p className="hero-description">
                I design and build intelligent digital products,
                AI-powered applications, and scalable full-stack
                experiences.
              </p>

              <p className="hero-focus">
                CURRENTLY EXPLORING
                <strong>{tw || "AI Agents"}</strong>
              </p>
            </div>

            <div className="hero-buttons">
              <button
                className="hero-primary"
                onClick={() => scrollTo("Projects")}
              >
                Explore my work <span>↗</span>
              </button>

              <button
                className="hero-secondary"
                onClick={() => scrollTo("Contact")}
              >
                Get in touch <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="hero-footer">
        <span>BASED IN INDIA</span>
        <span className="footer-center">
          THINK · BUILD · IMPROVE
        </span>
        <button onClick={() => scrollTo("About")}>
          DISCOVER MORE ↓
        </button>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          min-height: 100svh;
          padding: 0 6%;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          isolation: isolate;
          background: #f7f7f4;
          color: #101010;
        }

        /* TURQUOISE ABSTRACT ART */

        .hero-art {
          position: absolute;
          z-index: -1;
          top: 0;
          right: -3%;
          width: 66%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 68% 48%,
              rgba(0, 218, 205, 0.18),
              transparent 67%
            );
        }

        .art-shape {
          position: absolute;
          width: 76%;
          height: 100%;
          top: 2%;
          right: -3%;
          border-radius: 48% 52% 62% 38% / 40% 42% 58% 60%;
          filter: blur(2px);
          transform: rotate(-25deg);
          transform-origin: center;
        }

        .shape-one {
          background: linear-gradient(
            140deg,
            #d8fff8 0%,
            #80f5e8 25%,
            #12d7ca 55%,
            #00a7ad 100%
          );
          opacity: 0.9;
          animation: floatOne 13s ease-in-out infinite;
        }

        .shape-two {
          width: 65%;
          height: 115%;
          top: -10%;
          right: 23%;
          border-radius: 55% 45% 35% 65% / 45% 55% 45% 55%;
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.95),
            rgba(119, 245, 231, 0.8) 45%,
            rgba(0, 168, 180, 0.8)
          );
          opacity: 0.8;
          transform: rotate(35deg);
          animation: floatTwo 16s ease-in-out infinite;
        }

        .shape-three {
          width: 54%;
          height: 83%;
          top: 13%;
          right: -9%;
          background: linear-gradient(
            130deg,
            #b9fff5,
            #00d4c7 55%,
            #008f9e
          );
          opacity: 0.75;
          transform: rotate(55deg);
          animation: floatThree 18s ease-in-out infinite;
        }

        .shape-four {
          width: 42%;
          height: 65%;
          top: 20%;
          right: 31%;
          background: linear-gradient(
            130deg,
            rgba(255, 255, 255, 0.9),
            rgba(99, 239, 224, 0.4)
          );
          opacity: 0.75;
          filter: blur(12px);
          transform: rotate(-42deg);
        }

        .art-glow {
          position: absolute;
          width: 60%;
          height: 65%;
          top: 17%;
          right: 7%;
          background: #00e6d5;
          filter: blur(110px);
          opacity: 0.32;
        }

        .art-highlight {
          position: absolute;
          width: 25%;
          height: 40%;
          top: 25%;
          right: 24%;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          filter: blur(55px);
        }

        .art-orbit {
          position: absolute;
          border: 1px solid rgba(0, 140, 145, 0.15);
          border-radius: 50%;
        }

        .orbit-one {
          width: 600px;
          height: 600px;
          top: 10%;
          right: -5%;
        }

        .orbit-two {
          width: 450px;
          height: 450px;
          top: 20%;
          right: 5%;
        }

        .art-label,
        .art-number {
          position: absolute;
          z-index: 2;
          color: rgba(0, 48, 48, 0.6);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .art-label {
          top: 17%;
          right: 12%;
        }

        .art-number {
          bottom: 17%;
          right: 15%;
        }

        /* LEFT RAIL */

        .hero-rail {
          position: absolute;
          z-index: 4;
          left: 2.5%;
          top: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;
          transform: translateY(-50%);
        }

        .rail-line {
          width: 1px;
          height: 75px;
          background: #00b9ae;
        }

        .rail-label {
          color: #777;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 2px;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }

        .hero-socials {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 35px;
        }

        .hero-socials a {
          color: #777;
          font-size: 9px;
          font-weight: 700;
          text-decoration: none;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          transition: color 0.25s ease;
        }

        .hero-socials a:hover {
          color: #00a99e;
        }

        /* HERO CONTENT */

        .hero-main {
          position: relative;
          flex: 1;
          min-height: 680px;
          display: flex;
          align-items: center;
          padding: 75px 0;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          margin-left: 4%;
        }

        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 30px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00bda5;
          box-shadow: 0 0 12px rgba(0, 189, 165, 0.5);
        }

        .hero-name {
          margin-bottom: 18px;
          color: #555;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 5px;
          text-transform: uppercase;
        }

        .hero-intro {
          margin-bottom: 18px;
          color: #777;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .hero-title {
          max-width: 1050px;
          font-size: clamp(4.5rem, 10.5vw, 10rem);
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.09em;
          position: relative;
          z-index: 3;
        }

        .title-plus {
          display: inline-block;
          margin-left: 15px;
          color: #00bdb5;
          font-weight: 500;
        }

        .title-second {
          white-space: nowrap;
        }

        /* DESCRIPTION AND BUTTONS */

        .hero-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 35px;
          max-width: 850px;
          margin-top: 48px;
        }

        .hero-description-wrap {
          max-width: 355px;
        }

        .hero-description {
          color: #515653;
          font-size: 14px;
          line-height: 1.9;
        }

        .hero-focus {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
          color: #888;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .hero-focus strong {
          color: #009e97;
          font-size: 11px;
          letter-spacing: 0;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          flex-shrink: 0;
        }

        .hero-primary,
        .hero-secondary {
          padding: 15px 22px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .hero-primary {
          border: 1px solid #101010;
          background: #101010;
          color: #fff;
        }

        .hero-secondary {
          border: 1px solid #aaa;
          background: transparent;
          color: #111;
        }

        .hero-primary:hover {
          border-color: #00a99e;
          background: #00a99e;
          transform: translateY(-4px);
        }

        .hero-secondary:hover {
          border-color: #00a99e;
          color: #008f88;
          transform: translateY(-4px);
        }

        .hero-primary span,
        .hero-secondary span {
          margin-left: 12px;
        }

        /* FOOTER */

        .hero-footer {
          position: relative;
          z-index: 4;
          min-height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-top: 1px solid #e5e5e0;
          color: #777;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .footer-center {
          color: #999;
        }

        .hero-footer button {
          padding: 8px 0;
          border: none;
          background: none;
          color: #555;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
          cursor: pointer;
        }

        .hero-footer button:hover {
          color: #00a99e;
        }

        /* ANIMATIONS */

        @keyframes floatOne {
          0%, 100% {
            transform: translateY(0) rotate(-25deg) scale(1);
          }
          50% {
            transform: translateY(-22px) rotate(-17deg) scale(1.04);
          }
        }

        @keyframes floatTwo {
          0%, 100% {
            transform: translateY(0) rotate(35deg);
          }
          50% {
            transform: translateY(18px) rotate(43deg);
          }
        }

        @keyframes floatThree {
          0%, 100% {
            transform: translateY(0) rotate(55deg);
          }
          50% {
            transform: translateY(-15px) rotate(45deg);
          }
        }

        /* TABLET */

        @media (max-width: 900px) {
          .hero-section {
            padding: 0 6%;
          }

          .hero-rail {
            display: none;
          }

          .hero-content {
            margin-left: 0;
          }

          .hero-art {
            width: 85%;
            right: -20%;
            opacity: 0.8;
          }

          .hero-title {
            font-size: clamp(4.5rem, 12vw, 7.5rem);
          }

          .hero-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 25px;
          }
        }

        /* MOBILE */

        @media (max-width: 540px) {
          .hero-section {
            min-height: 100svh;
            padding: 0 20px;
          }

          .hero-main {
            min-height: 720px;
            align-items: flex-start;
            padding-top: 145px;
          }

          .hero-art {
            width: 120%;
            height: 65%;
            top: 24%;
            right: -38%;
            opacity: 0.65;
          }

          .hero-name {
            font-size: 11px;
            letter-spacing: 3px;
          }

          .hero-eyebrow {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .hero-intro {
            max-width: 260px;
            font-size: 8px;
            line-height: 1.7;
          }

          .hero-title {
            font-size: clamp(3.5rem, 14vw, 5rem);
            line-height: 0.96;
          }

          .title-plus {
            margin-left: 5px;
          }

          .title-second {
            white-space: normal;
          }

          .hero-bottom {
            margin-top: 35px;
          }

          .hero-description {
            max-width: 310px;
            font-size: 13px;
          }

          .hero-buttons {
            gap: 8px;
          }

          .hero-primary,
          .hero-secondary {
            padding: 13px 15px;
            font-size: 10px;
          }

          .hero-footer {
            min-height: 65px;
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .footer-center {
            display: none;
          }

          .hero-footer button {
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .art-label,
          .art-number {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shape-one,
          .shape-two,
          .shape-three {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
