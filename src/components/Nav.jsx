
"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS } from "./data";

export default function Nav({ active, scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navigate = (section) => {
    scrollTo(section);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`creative-nav ${scrolled ? "nav-scrolled" : ""}`}>
        <button
          className="nav-brand"
          onClick={() => navigate("Home")}
          aria-label="Go to homepage"
        >
          RAWLO<span>.</span>
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => navigate(item)}
              className={`nav-link ${active === item ? "nav-active" : ""}`}
              aria-current={active === item ? "page" : undefined}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className="nav-contact"
          onClick={() => navigate("Contact")}
        >
          Let's talk <span>↗</span>
        </button>

        <button
          className={`mobile-toggle ${menuOpen ? "toggle-open" : ""}`}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu-inner">
          <span className="mobile-menu-label">EXPLORE / NAVIGATION</span>

          {NAV_ITEMS.map((item, index) => (
            <button
              key={item}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => navigate(item)}
              className={`mobile-nav-link ${
                active === item ? "mobile-nav-active" : ""
              }`}
            >
              <span className="mobile-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item}
              <span className="mobile-arrow">↗</span>
            </button>
          ))}

          <p className="mobile-menu-footer">
            DESIGNING & BUILDING DIGITAL EXPERIENCES.
          </p>
        </div>
      </div>

      <style jsx>{`
        .creative-nav {
          position: fixed;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1000;

          width: min(1160px, calc(100% - 64px));
          min-height: 64px;

          display: grid;
          grid-template-columns: 140px minmax(0, 1fr) 120px;
          align-items: center;
          gap: 12px;

          padding: 8px 13px 8px 24px;

          border: 1px solid rgba(220, 225, 218, .85);
          border-radius: 100px;

          background: rgba(248, 248, 244, .94);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);

          transition: background .25s ease, box-shadow .25s ease;
        }

        .nav-scrolled {
          background: rgba(248, 248, 244, .98);
          box-shadow: 0 8px 28px rgba(23, 45, 40, .07);
        }

        .nav-brand {
          justify-self: start;
          padding: 5px 0;
          border: none;
          background: transparent;
          color: #17211c;
          font-size: 20px;
          font-weight: 900;
          letter-spacing: -1.4px;
          cursor: pointer;
        }

        .nav-brand span {
          color: #00aa96;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2px;
          min-width: 0;
        }

        .nav-link {
          padding: 10px 11px;
          border: none;
          border-radius: 30px;
          background: transparent;
          color: #707a73;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }

        .nav-link:hover,
        .nav-active {
          color: #008f7c;
          background: #e4f5f0;
        }

        .nav-contact {
          justify-self: end;
          padding: 13px 17px;
          border: 1px solid #151515;
          border-radius: 100px;
          background: #151515;
          color: #fff;
          font-size: 10px;
          font-weight: 750;
          white-space: nowrap;
          cursor: pointer;
          transition: .25s ease;
        }

        .nav-contact:hover {
          background: #00aa96;
          border-color: #00aa96;
          color: #10251f;
          transform: translateY(-2px);
        }

        .nav-contact span {
          margin-left: 7px;
        }

        .mobile-toggle {
          display: none;
          width: 42px;
          height: 42px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: 1px solid #dce3dc;
          border-radius: 50%;
          background: transparent;
          cursor: pointer;
        }

        .mobile-toggle span {
          width: 17px;
          height: 1.5px;
          background: #17211c;
          transition: transform .2s ease;
        }

        .toggle-open span:first-child {
          transform: translateY(3.75px) rotate(45deg);
        }

        .toggle-open span:last-child {
          transform: translateY(-3.75px) rotate(-45deg);
        }

        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 999;
          padding: 115px 28px 40px;
          background: #f8f8f4;
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transition: opacity .3s ease, visibility .3s ease;
        }

        .mobile-menu-open {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-menu-inner {
          max-width: 600px;
          margin: auto;
        }

        .mobile-menu-label {
          display: block;
          margin-bottom: 28px;
          color: #009e8b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .16em;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          width: 100%;
          gap: 18px;
          padding: 19px 0;
          border: none;
          border-bottom: 1px solid #dfe6df;
          background: transparent;
          color: #17211c;
          font-size: clamp(27px, 7vw, 38px);
          font-weight: 700;
          text-align: left;
          cursor: pointer;
        }

        .mobile-number,
        .mobile-arrow {
          color: #89948d;
          font-size: 11px;
        }

        .mobile-nav-active {
          color: #009e8b;
        }

        .mobile-arrow {
          margin-left: auto;
          color: #00aa96;
        }

        .mobile-menu-footer {
          margin-top: 38px;
          color: #89948d;
          font-size: 9px;
          letter-spacing: .15em;
        }

        @media (max-width: 1050px) {
          .creative-nav {
            grid-template-columns: 100px minmax(0, 1fr) 105px;
            gap: 5px;
            padding-left: 19px;
          }

          .nav-link {
            padding: 10px 7px;
            font-size: 9px;
          }

          .nav-contact {
            padding: 12px 13px;
          }
        }

        @media (max-width: 760px) {
          .creative-nav {
            top: 12px;
            width: calc(100% - 28px);
            min-height: 59px;
            grid-template-columns: 1fr auto;
            padding: 8px 10px 8px 19px;
          }

          .desktop-nav,
          .nav-contact {
            display: none;
          }

          .mobile-toggle {
            display: flex;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .creative-nav,
          .mobile-menu,
          .nav-link,
          .nav-contact {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
