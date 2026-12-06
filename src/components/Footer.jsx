
"use client";

import { NAV_ITEMS, PERSONAL } from "./data";

export default function Footer({ scrollTo }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <button
              className="brand-name"
              onClick={() => scrollTo("Home")}
              aria-label="Back to home"
            >
              RAWLO<span>.</span>
            </button>

            <p>AI Full-Stack Developer</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>
            © {currentYear} {PERSONAL.name}. All rights reserved.
          </p>

          <p className="footer-built">
            Designed with purpose. Built with <span>♥</span> and Next.js.
          </p>

          <button
            className="back-to-top"
            onClick={() => scrollTo("Home")}
          >
            BACK TO TOP <span>↑</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: 45px 24px 25px;
          background: #f8f8f4;
          color: #17211c;
        }

        .footer-container {
          max-width: 1160px;
          margin: 0 auto;
        }

        .footer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          flex-wrap: wrap;
          padding-bottom: 35px;
        }

        .brand-name {
          padding: 0;
          border: none;
          background: none;
          color: #17211c;
          font-size: 25px;
          font-weight: 900;
          letter-spacing: -.08em;
          cursor: pointer;
        }

        .brand-name span {
          color: #00a994;
        }

        .footer-brand p {
          margin-top: 5px;
          color: #7c8880;
          font-size: 11px;
          letter-spacing: .02em;
        }

        .footer-nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 5px;
          flex-wrap: wrap;
        }

        .footer-nav button {
          padding: 9px 11px;
          border: none;
          background: transparent;
          color: #657169;
          font-size: 10px;
          font-weight: 750;
          cursor: pointer;
          transition: color .2s ease;
        }

        .footer-nav button:hover {
          color: #009e8b;
        }

        .footer-divider {
          height: 1px;
          background: #dfe5df;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
          padding-top: 23px;
        }

        .footer-bottom p {
          color: #89948d;
          font-size: 10px;
          line-height: 1.7;
        }

        .footer-built span {
          color: #00a994;
        }

        .back-to-top {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 12px;
          border: 1px solid #dce4dc;
          border-radius: 4px;
          background: transparent;
          color: #526159;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .1em;
          cursor: pointer;
          transition: all .2s ease;
        }

        .back-to-top span {
          color: #009e8b;
          font-size: 14px;
        }

        .back-to-top:hover {
          border-color: #00bda5;
          background: #eaf7f3;
          transform: translateY(-2px);
        }

        @media (max-width: 650px) {
          .footer {
            padding: 38px 18px 22px;
          }

          .footer-top {
            align-items: flex-start;
            flex-direction: column;
            gap: 22px;
          }

          .footer-nav {
            justify-content: flex-start;
          }

          .footer-nav button {
            padding-left: 0;
            padding-right: 15px;
          }

          .footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
          }
        }
      `}</style>
    </footer>
  );
}
