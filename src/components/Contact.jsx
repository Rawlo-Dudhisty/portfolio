
"use client";

import { useState } from "react";
import { useScrollReveal } from "./hooks";
import { PERSONAL } from "./data";

const INITIAL_FORM = {
  name: "",
  email: "",
  type: "",
  message: "",
};

export default function Contact() {
  const [ref, visible] = useScrollReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const email = PERSONAL.email || "rawlo.dudhisty@gmail.com";

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));

    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: false }));
    }

    setApiError("");
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please tell me a little about your project.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSend = async (event) => {
    event.preventDefault();

    if (loading || !validate()) return;

    setLoading(true);
    setApiError("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send your message. Please try again."
        );
      }

      setSent(true);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setApiError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `contact-input ${errors[field] ? "input-error" : ""}`;

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="contact-container">
        <div className={`contact-heading ${visible ? "visible" : ""}`}>
          <span className="contact-eyebrow">
            <span className="contact-dot" />
            HAVE AN IDEA? LET'S TALK.
          </span>

          <div className="heading-row">
            <h2>
              Let's make
              <br />
              something <span>matter.</span>
            </h2>

            <p>
              Good things start with a conversation.
              <br />
              Tell me what you're thinking about.
            </p>
          </div>
        </div>

        <div className="contact-layout">
          <div className={`contact-info ${visible ? "visible" : ""}`}>
            <div className="contact-info-card">
              <span className="info-overline">THE NEXT STEP</span>

              <div className="info-graphic">
                <div className="graphic-ring ring-one" />
                <div className="graphic-ring ring-two" />
                <div className="graphic-center">R.</div>
                <span className="graphic-star">✳</span>
              </div>

              <h3>
                Have a challenge?
                <br />
                Let's <span>solve it.</span>
              </h3>

              <p className="info-description">
                Whether you're exploring an AI-powered product,
                need a full-stack application, or want to discuss
                an opportunity, I'd be happy to connect.
              </p>

              <div className="contact-divider" />

              <div className="contact-detail">
                <span className="detail-icon">@</span>
                <div>
                  <span className="detail-label">WRITE TO ME</span>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="detail-icon">↗</span>
                <div>
                  <span className="detail-label">BASED IN</span>
                  <p>India</p>
                </div>
              </div>

              <div className="contact-bottom">
                <span className="availability-dot" />
                <span>OPEN TO MEANINGFUL CONVERSATIONS</span>
              </div>
            </div>

            <div className="contact-mantra">
              <span>THINK DIFFERENTLY.</span>
              <span>BUILD BETTER.</span>
            </div>
          </div>

          <div className={`contact-form-wrapper ${visible ? "visible" : ""}`}>
            {sent ? (
              <div className="success-panel">
                <div className="success-icon">✓</div>
                <span className="success-label">MESSAGE RECEIVED</span>
                <h3>Thank you for reaching out.</h3>
                <p>
                  Your message has been sent successfully.
                  I'll get back to you as soon as I can.
                </p>

                <button
                  type="button"
                  className="send-again-button"
                  onClick={() => setSent(false)}
                >
                  Send another message ↗
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="contact-form">
                <div className="form-heading">
                  <div>
                    <span className="form-overline">01 — YOUR MESSAGE</span>
                    <h3>Let's start a conversation.</h3>
                  </div>
                  <span className="required-note">* REQUIRED</span>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your name *</label>
                    <input
                      id="contact-name"
                      className={inputClass("name")}
                      type="text"
                      placeholder="Rawlo Dudhisty"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email address *</label>
                    <input
                      id="contact-email"
                      className={inputClass("email")}
                      type="email"
                      placeholder="rawlo@example.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-type">
                    What would you like to build?
                  </label>
                  <select
                    id="contact-type"
                    className="contact-input contact-select"
                    value={form.type}
                    onChange={(e) => updateField("type", e.target.value)}
                  >
                    <option value="">Select a project type</option>
                    <option value="Website">Website</option>
                    <option value="Full Stack App">Full-Stack Application</option>
                    <option value="AI Feature">AI Integration</option>
                    <option value="Dashboard">Dashboard</option>
                    <option value="Other">Something else</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Your message *</label>
                  <textarea
                    id="contact-message"
                    className={inputClass("message")}
                    rows={6}
                    placeholder="Tell me about your idea, goals, or project..."
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                  />
                  {errors.message && (
                    <span className="field-error">{errors.message}</span>
                  )}
                </div>

                {apiError && (
                  <div className="api-error" role="alert">
                    {apiError}
                  </div>
                )}

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={loading}
                >
                  <span>
                    {loading ? "Sending message..." : "Send your message"}
                  </span>
                  <span>{loading ? "..." : "↗"}</span>
                </button>

                <p className="form-privacy">
                  Your details will only be used to respond to your message.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          padding: 120px 24px 100px;
          background: #f8f8f4;
          color: #17211c;
          overflow: hidden;
        }

        .contact-container {
          max-width: 1160px;
          margin: 0 auto;
        }

        .contact-heading,
        .contact-info,
        .contact-form-wrapper {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity .75s ease, transform .75s ease;
        }

        .contact-heading.visible,
        .contact-info.visible,
        .contact-form-wrapper.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .contact-info {
          transition-delay: .08s;
        }

        .contact-form-wrapper {
          transition-delay: .16s;
        }

        .contact-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
          color: #53635b;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .18em;
        }

        .contact-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00bda5;
        }

        .heading-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 65px;
        }

        .contact-heading h2 {
          color: #17211c;
          font-size: clamp(55px, 8vw, 96px);
          font-weight: 800;
          line-height: .98;
          letter-spacing: -.085em;
        }

        .contact-heading h2 span {
          color: #00a994;
        }

        .heading-row > p {
          padding-bottom: 8px;
          color: #78837c;
          font-size: 13px;
          line-height: 1.9;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: .88fr 1.12fr;
          align-items: stretch;
          gap: 24px;
        }

        .contact-info-card {
          position: relative;
          min-height: 500px;
          padding: 34px;
          overflow: hidden;
          background: #172d28;
          color: #fff;
        }

        .info-overline,
        .form-overline {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .17em;
        }

        .info-overline {
          color: #a4b8af;
        }

        .info-graphic {
          position: relative;
          display: grid;
          place-items: center;
          width: 115px;
          height: 115px;
          margin: 28px 0 22px;
        }

        .graphic-ring {
          position: absolute;
          border: 1px solid rgba(0, 199, 173, .35);
          border-radius: 50%;
        }

        .ring-one {
          inset: 0;
        }

        .ring-two {
          inset: 13px;
        }

        .graphic-center {
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          border-radius: 15px;
          background: #00bda5;
          color: #172d28;
          font-size: 22px;
          font-weight: 800;
        }

        .graphic-star {
          position: absolute;
          top: 0;
          right: 0;
          color: #00c7ad;
          font-size: 22px;
        }

        .contact-info-card h3 {
          font-size: clamp(28px, 3vw, 37px);
          font-weight: 800;
          line-height: 1.17;
          letter-spacing: -.06em;
        }

        .contact-info-card h3 span {
          color: #00c7ad;
        }

        .info-description {
          max-width: 340px;
          margin-top: 16px;
          color: #b2c0b9;
          font-size: 12px;
          line-height: 1.9;
        }

        .contact-divider {
          height: 1px;
          margin: 28px 0 23px;
          background: rgba(255, 255, 255, .15);
        }

        .contact-detail {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 19px;
        }

        .detail-icon {
          display: grid;
          place-items: center;
          width: 37px;
          height: 37px;
          flex-shrink: 0;
          border: 1px solid rgba(0, 199, 173, .3);
          border-radius: 9px;
          color: #00c7ad;
          font-size: 15px;
        }

        .detail-label {
          display: block;
          margin-bottom: 5px;
          color: #93a79d;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .13em;
        }

        .contact-detail a,
        .contact-detail p {
          color: #f3f7f4;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .contact-bottom {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 29px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, .15);
          color: #a9bbb2;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .availability-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #00c7ad;
        }

        .contact-mantra {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 17px 4px;
          color: #89948d;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .13em;
        }

        .contact-form {
          height: 100%;
          box-sizing: border-box;
          padding: 37px;
          border: 1px solid #e0e6df;
          background: #fff;
        }

        .form-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 34px;
        }

        .form-overline {
          color: #009e8b;
        }

        .form-heading h3 {
          margin-top: 10px;
          color: #19231d;
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -.045em;
        }

        .required-note {
          color: #929d95;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .1em;
          white-space: nowrap;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .form-field {
          min-width: 0;
          margin-bottom: 22px;
        }

        .form-field label {
          display: block;
          margin-bottom: 9px;
          color: #47544c;
          font-size: 11px;
          font-weight: 750;
        }

        .contact-input {
          display: block;
          width: 100%;
          box-sizing: border-box;
          padding: 14px 15px;
          border: 1px solid #dfe6df;
          border-radius: 5px;
          outline: none;
          background: #fbfcfa;
          color: #202923;
          font-family: inherit;
          font-size: 12px;
          transition: border-color .2s, box-shadow .2s;
        }

        .contact-input::placeholder {
          color: #a1aaa3;
        }

        .contact-input:focus {
          border-color: #00aa96;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(0, 189, 165, .09);
        }

        .contact-input.input-error {
          border-color: #d75d5d;
        }

        .contact-select {
          cursor: pointer;
        }

        textarea.contact-input {
          min-height: 140px;
          resize: vertical;
          line-height: 1.7;
        }

        .field-error {
          display: block;
          margin-top: 6px;
          color: #c74747;
          font-size: 10px;
        }

        .api-error {
          margin-bottom: 16px;
          padding: 12px;
          border: 1px solid #f2caca;
          border-radius: 5px;
          background: #fff6f6;
          color: #b83c3c;
          font-size: 11px;
          line-height: 1.6;
        }

        .contact-submit {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 16px 18px;
          border: none;
          border-radius: 5px;
          background: #00bda5;
          color: #10251f;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: background .2s, transform .2s;
        }

        .contact-submit:hover:not(:disabled) {
          background: #00a994;
          transform: translateY(-2px);
        }

        .contact-submit:disabled {
          cursor: not-allowed;
          opacity: .65;
        }

        .form-privacy {
          margin-top: 14px;
          color: #929d95;
          font-size: 9px;
          text-align: center;
        }

        .success-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 500px;
          padding: 35px;
          border: 1px solid #dfe6df;
          background: #fff;
          text-align: center;
        }

        .success-icon {
          display: grid;
          place-items: center;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #e4f7ef;
          color: #008c65;
          font-size: 27px;
        }

        .success-label {
          margin-top: 24px;
          color: #009e8b;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .17em;
        }

        .success-panel h3 {
          margin-top: 12px;
          color: #17211c;
          font-size: 25px;
          font-weight: 800;
        }

        .success-panel p {
          max-width: 350px;
          margin-top: 12px;
          color: #78837c;
          font-size: 13px;
          line-height: 1.8;
        }

        .send-again-button {
          margin-top: 25px;
          padding: 12px 17px;
          border: 1px solid #cce9e2;
          border-radius: 5px;
          background: #effaf7;
          color: #008f7c;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
        }

        @media (max-width: 850px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }

          .contact-info-card {
            min-height: auto;
          }
        }

        @media (max-width: 550px) {
          .contact-section {
            padding: 85px 18px;
          }

          .heading-row {
            display: block;
            margin-bottom: 45px;
          }

          .contact-heading h2 {
            font-size: clamp(52px, 14vw, 75px);
          }

          .heading-row > p {
            margin-top: 20px;
          }

          .contact-info-card,
          .contact-form {
            padding: 25px 21px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .form-heading {
            align-items: flex-start;
          }

          .contact-mantra {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-heading,
          .contact-info,
          .contact-form-wrapper {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
