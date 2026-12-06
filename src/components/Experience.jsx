
"use client";

const EXPERIENCES = [
  {
    number: "01",
    role: "AI Data Annotator",
    company: "RWS TrainAI",
    type: "Contract",
    period: "January 2026 — Present",
    location: "Remote",
    logo: "/images/rws-trainai.webp",
    logoType: "rws",
    description:
      "Supporting AI development through structured evaluation of multilingual AI-generated speech and text.",
    responsibilities: [
      "Evaluate AI-generated speech and text for accuracy, naturalness, pronunciation, fluency, and prosody.",
      "Identify and document audio defects, including distortion, clipping, and background noise.",
      "Provide structured human feedback to support AI model quality and performance.",
    ],
    technologies: ["AI Evaluation", "Data Annotation", "Quality Analysis"],
  },
  {
    number: "02",
    role: "Full-Stack Web Developer Intern",
    company: "RINL — Vizag Steel Plant",
    type: "Internship",
    period: "June 2024 — July 2024",
    location: "Visakhapatnam, India",
    logo: "/images/vizag-steel.webp",
    logoType: "vizag",
    description:
      "Developed a full-stack employee attendance and payroll management system as part of the development team.",
    responsibilities: [
      "Built an attendance and payroll system managing more than 1,000 employee records.",
      "Designed REST APIs using Node.js and PostgreSQL.",
      "Worked on database schema design, query optimization, and the software development lifecycle.",
    ],
    technologies: ["Node.js", "PostgreSQL", "REST APIs", "Database Design"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        <div className="experience-heading">
          <div>
            <span className="experience-label">
              03 / EXPERIENCE
            </span>
            <h2>
              The work
              <br />
              behind the <span>journey.</span>
            </h2>
          </div>

          <p className="experience-intro">
            From building software systems to evaluating intelligent
            models, every experience has shaped how I approach
            technology and problem-solving.
          </p>
        </div>

        <div className="experience-list">
          {EXPERIENCES.map((item) => (
            <article className="experience-card" key={item.number}>

              <div className="experience-meta">
                <span className="experience-number">
                  {item.number}
                </span>
                <span>{item.period}</span>
              </div>

              <div className="experience-content">

                <div className="experience-company">
                  <div className={`company-logo ${item.logoType}`}>
                    {item.logoType === "vizag" ? (
                      <img
                        src={item.logo}
                        alt="Vizag Steel logo"
                      />
                    ) : (
                      <div className="rws-wordmark">
                        <strong>RWS</strong>
                        <span>TrainAI</span>
                      </div>
                    )}
                  </div>

                  <div className="company-info">
                    <h3>{item.company}</h3>
                    <span>
                      {item.type} · {item.location}
                    </span>
                  </div>
                </div>

                <div className="experience-details">
                  <h4>{item.role}</h4>

                  <p className="experience-description">
                    {item.description}
                  </p>

                  <ul>
                    {item.responsibilities.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>

                  <div className="experience-tags">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

              </div>
            </article>
          ))}
        </div>

        <div className="experience-bottom">
          <span>CONTINUOUSLY LEARNING.</span>
          <span>ALWAYS BUILDING. ↗</span>
        </div>

      </div>

      <style jsx>{`
        .experience-section {
          padding: 125px 5.5%;
          background: #f8f8f5;
          color: #111;
        }

        .experience-container {
          max-width: 1250px;
          margin: auto;
        }

        .experience-heading {
          display: grid;
          grid-template-columns: 1fr 0.7fr;
          align-items: end;
          gap: 50px;
          padding-bottom: 65px;
          border-bottom: 1px solid #deded8;
        }

        .experience-label {
          display: block;
          margin-bottom: 28px;
          color: #008f89;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .experience-heading h2 {
          font-size: clamp(3rem, 7vw, 6rem);
          line-height: 0.95;
          letter-spacing: -0.075em;
          font-weight: 800;
        }

        .experience-heading h2 span {
          color: #00aaa2;
        }

        .experience-intro {
          max-width: 400px;
          padding-bottom: 8px;
          color: #666;
          font-size: 15px;
          line-height: 1.9;
        }

        .experience-card {
          display: grid;
          grid-template-columns: 0.35fr 1fr;
          gap: 45px;
          padding: 55px 0;
          border-bottom: 1px solid #deded8;
          transition: padding 0.3s ease;
        }

        .experience-meta {
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: #777;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .experience-number {
          color: #00aaa2;
          font-size: 13px;
          font-weight: 800;
        }

        .experience-content {
          display: grid;
          grid-template-columns: 0.75fr 1fr;
          gap: 45px;
        }

        .experience-company {
          display: flex;
          align-items: flex-start;
          gap: 17px;
        }

        .company-logo {
          width: 76px;
          height: 76px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #fff;
          border: 1px solid #e8e8e3;
          border-radius: 8px;
        }

        .company-logo.vizag {
          padding: 6px;
        }

        .company-logo.vizag img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .company-logo.rws {
          padding: 8px;
        }

        .rws-wordmark {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #162c48;
          line-height: 1;
        }

        .rws-wordmark strong {
          font-size: 25px;
          font-weight: 900;
          letter-spacing: -2px;
        }

        .rws-wordmark span {
          margin-top: 5px;
          color: #009f91;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.5px;
        }

        .company-info {
          min-width: 0;
        }

        .experience-company h3 {
          font-size: 17px;
          font-weight: 800;
          line-height: 1.4;
          margin: 3px 0 8px;
        }

        .company-info > span {
          color: #888;
          font-size: 11px;
          line-height: 1.7;
        }

        .experience-details h4 {
          font-size: 21px;
          line-height: 1.35;
          letter-spacing: -0.7px;
          margin-bottom: 14px;
        }

        .experience-description {
          color: #666;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .experience-details ul {
          padding-left: 17px;
          color: #555;
        }

        .experience-details li {
          padding-left: 4px;
          margin-bottom: 12px;
          font-size: 12px;
          line-height: 1.8;
        }

        .experience-details li::marker {
          color: #00aaa2;
        }

        .experience-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 24px;
        }

        .experience-tags span {
          padding: 8px 12px;
          border: 1px solid #deded8;
          border-radius: 30px;
          color: #555;
          font-size: 10px;
          transition: 0.25s ease;
        }

        .experience-tags span:hover {
          border-color: #00aaa2;
          background: #e9f7f3;
        }

        .experience-bottom {
          display: flex;
          justify-content: space-between;
          padding-top: 28px;
          color: #888;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        @media (max-width: 800px) {
          .experience-heading {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .experience-card {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .experience-meta {
            flex-direction: row;
            justify-content: space-between;
          }

          .experience-content {
            grid-template-columns: 1fr;
            gap: 25px;
          }
        }

        @media (max-width: 520px) {
          .experience-section {
            padding: 85px 6%;
          }

          .experience-heading h2 {
            font-size: 3.3rem;
          }

          .experience-company h3 {
            font-size: 15px;
          }

          .company-logo {
            width: 65px;
            height: 65px;
          }

          .experience-bottom {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .experience-card,
          .experience-tags span {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
