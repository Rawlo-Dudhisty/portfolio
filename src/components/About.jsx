
"use client";

import { useScrollReveal } from "./hooks";
import { PERSONAL } from "./data";

const PROFILE_DETAILS = [
  {
    number: "01",
    label: "Education",
    value: "B.Tech Computer Science",
    sub: "NIST University · 2022–2026 · CGPA 8.0",
  },
  {
    number: "02",
    label: "Specialization",
    value: "AI Engineering",
    sub: "LLM applications, agents & automation",
  },
  {
    number: "03",
    label: "Development",
    value: "Full-Stack Engineering",
    sub: "Python, FastAPI, React & Next.js",
  },
  {
    number: "04",
    label: "Location",
    value: "India",
    sub: "Srikakulam, Andhra Pradesh",
  },
];

const APPROACH = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "I begin by understanding the actual problem, requirements, and the people who will use the solution.",
  },
  {
    number: "02",
    title: "Design and engineer",
    description:
      "I combine AI capabilities with reliable backend systems and intuitive frontend experiences.",
  },
  {
    number: "03",
    title: "Build and refine",
    description:
      "I test, improve, and refine applications with a focus on usability, performance, and reliability.",
  },
];

export default function About() {
  const [ref, visible] = useScrollReveal();

  const socialLinks = [
    { label: "GitHub", href: PERSONAL.githubUrl },
    { label: "LinkedIn", href: PERSONAL.linkedinUrl },
    {
      label: "Email",
      href: PERSONAL.email ? `mailto:${PERSONAL.email}` : null,
    },
  ].filter(
    (item) =>
      typeof item.href === "string" &&
      (item.href.startsWith("mailto:") ||
        /^https?:\/\//i.test(item.href))
  );

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-container">

        {/* SECTION HEADING */}
        <div className={`about-heading ${visible ? "visible" : ""}`}>
          <div className="about-eyebrow">
            <span className="about-dot" />
            ABOUT ME
          </div>

          <div className="about-heading-row">
            <h2>
              The person
              <br />
              behind <span>the work.</span>
            </h2>

            <p className="about-heading-note">
              Curious by nature.
              <br />
              Engineer by passion.
              <br />
              Always learning.
            </p>
          </div>
        </div>

        {/* PROFILE */}
        <div className="about-profile">
          <div className={`about-photo-column ${visible ? "visible" : ""}`}>
            <div className="about-photo-wrap">
              
<img
  src="/images/portfolio.jpeg"
  alt="Rawlo Dudhisty — AI Full-Stack Developer"
  className="about-profile-image"
/>

            </div>

            <div className="about-photo-caption">
              <span>RAWLO DUDHISTY</span>
              <span>AI FULL-STACK DEVELOPER</span>
            </div>
          </div>

          <div className={`about-main ${visible ? "visible" : ""}`}>
            <div className="about-intro">
              <span className="about-intro-label">THE PERSON BEHIND THE CODE</span>
              <h3>
                Building intelligent
                <br />
                products with <span>purpose.</span>
              </h3>
            </div>

            <div className="about-copy">
              <p className="about-description lead">
                I build intelligent applications that bring together
                artificial intelligence and full-stack engineering.
              </p>

              <p className="about-description">
                My work focuses on developing practical AI-powered
                applications using Python, FastAPI, React, Next.js,
                and modern LLM technologies. I enjoy turning complex
                ideas into useful products — from AI agents and
                intelligent workflows to complete web applications.
              </p>

              <p className="about-description">
                Alongside development, my experience in AI data
                annotation has helped me understand the importance
                of accuracy, quality, and reliable AI outputs.
                I believe in learning continuously, building
                thoughtfully, and improving with every project.
              </p>
            </div>

            <div className="about-divider" />

            {/* BACKGROUND DETAILS */}
            <div className="profile-heading">
              <span>01 / BACKGROUND</span>
              <span>THE DETAILS</span>
            </div>

            <div className="profile-details">
              {PROFILE_DETAILS.map((item) => (
                <div className="profile-detail" key={item.number}>
                  <span className="detail-number">{item.number}</span>

                  <div className="detail-content">
                    <span className="detail-label">{item.label}</span>
                    <h4>{item.value}</h4>
                    <p>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* SOCIAL LINKS */}
            {socialLinks.length > 0 && (
              <div className="about-socials">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                  >
                    {item.label}
                    <span>↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* HOW I WORK */}
        <div className="about-lower">
          <div className={`about-side ${visible ? "visible" : ""}`}>
            <div className="approach-card">
              <div className="approach-decoration">
                <span className="decoration-circle circle-one" />
                <span className="decoration-circle circle-two" />
                <span className="decoration-cross">✳</span>
              </div>

              <div className="approach-top">
                <span>02 / HOW I WORK</span>
                <span className="approach-status">
                  <span />
                  MY PROCESS
                </span>
              </div>

              <h3>
                Ideas are
                <br />
                only the <span>beginning.</span>
              </h3>

              <p className="approach-intro">
                Meaningful technology starts with a clear problem
                and ends with a solution people can actually use.
              </p>

              <div className="approach-list">
                {APPROACH.map((item) => (
                  <div className="approach-item" key={item.number}>
                    <span className="approach-number">
                      {item.number}
                    </span>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="approach-footer">
                <span>THINK</span>
                <span className="footer-line" />
                <span>BUILD</span>
                <span className="footer-line" />
                <span>IMPROVE</span>
              </div>
            </div>
          </div>

          <div className="about-quote">
            <span className="quote-mark">“</span>
            <p>
              Stay curious. Keep building. Let the work speak.
            </p>
            <span className="quote-caption">
              A PERSONAL PRINCIPLE
            </span>
          </div>
        </div>

      </div>

      <style jsx>{`
        .about-section {
          padding: 120px 5%;
          background: #f8f8f5;
          color: #111;
          overflow: hidden;
        }

        .about-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        .about-heading,
        .about-photo-column,
        .about-main,
        .about-side {
          opacity: 0;
          transform: translateY(25px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .about-heading.visible,
        .about-photo-column.visible,
        .about-main.visible,
        .about-side.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-main {
          transition-delay: 0.12s;
        }

        .about-side {
          transition-delay: 0.2s;
        }

        .about-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 25px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.18em;
        }

        .about-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00bda5;
        }

        .about-heading-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 65px;
        }

        .about-heading h2 {
          font-size: clamp(55px, 8vw, 105px);
          line-height: 0.95;
          font-weight: 800;
          letter-spacing: -0.085em;
        }

        .about-heading h2 span {
          color: #00a994;
        }

        .about-heading-note {
          padding-bottom: 8px;
          color: #777;
          font-size: 13px;
          line-height: 1.9;
          text-align: right;
        }

        /* PHOTO AND BIO */

        .about-profile {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 65px;
          align-items: start;
          padding-top: 35px;
          border-top: 1px solid #e4e4df;
        }

        .about-photo-wrap {
          width: 100%;
          overflow: hidden;
          background: #e8e8e4;
        }

        .about-profile-image {
          display: block;
          width: 100%;
          height: 590px;
          object-fit: cover;
          object-position: center 20%;
          filter: grayscale(100%);
          transition: filter 0.5s ease, transform 0.8s ease;
        }

        .about-photo-wrap:hover .about-profile-image {
          filter: grayscale(0%);
          transform: scale(1.025);
        }

        .about-photo-caption {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-top: 13px;
          color: #777;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .about-intro {
          margin-bottom: 28px;
        }

        .about-intro-label {
          display: block;
          margin-bottom: 22px;
          color: #888;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.15em;
        }

        .about-intro h3 {
          font-size: clamp(30px, 3.4vw, 43px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.065em;
        }

        .about-intro h3 span {
          color: #00a994;
        }

        .about-description {
          margin-bottom: 18px;
          color: #686d69;
          font-size: 13px;
          line-height: 1.95;
        }

        .about-description.lead {
          color: #202420;
          font-size: 19px;
          font-weight: 650;
          line-height: 1.6;
          letter-spacing: -0.035em;
        }

        .about-divider {
          height: 1px;
          margin: 32px 0 24px;
          background: #e1e4df;
        }

        /* DETAILS */

        .profile-heading {
          display: flex;
          justify-content: space-between;
          margin-bottom: 22px;
          color: #888;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.14em;
        }

        .profile-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px 18px;
        }

        .profile-detail {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .detail-number {
          padding-top: 3px;
          color: #00a994;
          font-size: 10px;
          font-weight: 800;
        }

        .detail-label {
          color: #89938d;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .detail-content h4 {
          margin-top: 5px;
          color: #202923;
          font-size: 13px;
          font-weight: 750;
          line-height: 1.5;
        }

        .detail-content p {
          margin-top: 3px;
          color: #828c86;
          font-size: 10px;
          line-height: 1.6;
        }

        /* SOCIAL LINKS */

        .about-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 32px;
        }

        .about-socials a {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          padding: 11px 15px;
          border: 1px solid #dce3dd;
          color: #29332e;
          font-size: 11px;
          font-weight: 750;
          text-decoration: none;
          transition: 0.25s ease;
        }

        .about-socials a:hover {
          border-color: #00bda5;
          background: #e8f7f2;
          transform: translateY(-3px);
        }

        .about-socials a span {
          color: #009e8b;
        }

        /* APPROACH */

        .about-lower {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 25px;
          align-items: stretch;
          margin-top: 100px;
        }

        .approach-card {
          position: relative;
          height: 100%;
          overflow: hidden;
          padding: 38px 35px 28px;
          background: #172d28;
          color: #fff;
        }

        .approach-decoration {
          position: absolute;
          top: -85px;
          right: -70px;
          width: 230px;
          height: 230px;
          pointer-events: none;
        }

        .decoration-circle {
          position: absolute;
          border: 1px solid rgba(0, 189, 165, 0.25);
          border-radius: 50%;
        }

        .circle-one {
          inset: 0;
        }

        .circle-two {
          inset: 25px;
        }

        .decoration-cross {
          position: absolute;
          top: 88px;
          left: 88px;
          color: #00bda5;
          font-size: 38px;
        }

        .approach-top {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #9db3aa;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.15em;
        }

        .approach-status {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 8px;
        }

        .approach-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00d2ae;
        }

        .approach-card h3 {
          position: relative;
          margin-top: 52px;
          font-size: clamp(30px, 3.4vw, 43px);
          font-weight: 800;
          letter-spacing: -0.065em;
          line-height: 1.12;
        }

        .approach-card h3 span {
          color: #00c7ad;
        }

        .approach-intro {
          max-width: 340px;
          margin-top: 17px;
          color: #b1c0b9;
          font-size: 12px;
          line-height: 1.85;
        }

        .approach-list {
          margin-top: 30px;
        }

        .approach-item {
          display: flex;
          gap: 17px;
          padding: 21px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .approach-number {
          color: #00c7ad;
          font-size: 11px;
          font-weight: 800;
        }

        .approach-item h4 {
          color: #f4f7f4;
          font-size: 13px;
          font-weight: 750;
        }

        .approach-item p {
          margin-top: 7px;
          color: #a7b8af;
          font-size: 11px;
          line-height: 1.8;
        }

        .approach-footer {
          display: flex;
          align-items: center;
          gap: 9px;
          padding-top: 19px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          color: #b8c8c0;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .footer-line {
          flex: 1;
          height: 1px;
          background: rgba(0, 199, 173, 0.45);
        }

        /* QUOTE */

        .about-quote {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 35px;
          border: 1px solid #e1e4df;
          background: #fff;
        }

        .quote-mark {
          color: #00a994;
          font-family: Georgia, serif;
          font-size: 55px;
          line-height: 0.8;
        }

        .about-quote p {
          margin-top: 15px;
          color: #27332c;
          font-size: clamp(20px, 2.5vw, 30px);
          font-weight: 700;
          line-height: 1.45;
          letter-spacing: -0.04em;
        }

        .quote-caption {
          display: block;
          margin-top: 25px;
          color: #929c95;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.15em;
        }

        /* TABLET */

        @media (max-width: 850px) {
          .about-profile {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .about-photo-column {
            max-width: 580px;
          }

          .about-profile-image {
            height: 600px;
          }

          .about-lower {
            grid-template-columns: 1fr;
            margin-top: 70px;
          }

          .about-quote {
            min-height: 220px;
          }
        }

        /* MOBILE */

        @media (max-width: 540px) {
          .about-section {
            padding: 85px 18px;
          }

          .about-heading-row {
            display: block;
            margin-bottom: 40px;
          }

          .about-heading h2 {
            font-size: clamp(48px, 13vw, 70px);
          }

          .about-heading-note {
            margin-top: 20px;
            text-align: left;
          }

          .about-profile {
            gap: 30px;
          }

          .about-profile-image {
            height: 440px;
          }

          .about-photo-caption {
            font-size: 7px;
          }

          .about-intro h3 {
            font-size: 32px;
          }

          .about-description.lead {
            font-size: 17px;
          }

          .profile-details {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .approach-card {
            padding: 27px 22px 22px;
          }

          .approach-card h3 {
            margin-top: 42px;
          }

          .about-quote {
            min-height: 190px;
            padding: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-heading,
          .about-photo-column,
          .about-main,
          .about-side {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
