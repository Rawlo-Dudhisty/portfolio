
"use client";

export default function Background() {
  return (
    <div className="site-background" aria-hidden="true">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="background-grid" />

      <style jsx>{`
        .site-background {
          position: fixed;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
          background: #ffffff;
        }

        .ambient {
          position: absolute;
          border-radius: 50%;
          filter: blur(85px);
          opacity: 0.5;
        }

        .ambient-one {
          width: 550px;
          height: 450px;
          top: -220px;
          right: -100px;
          background: rgba(95, 139, 255, 0.12);
        }

        .ambient-two {
          width: 460px;
          height: 460px;
          top: 35%;
          left: -280px;
          background: rgba(6, 182, 212, 0.07);
        }

        .ambient-three {
          width: 500px;
          height: 420px;
          right: -250px;
          bottom: -180px;
          background: rgba(123, 97, 255, 0.07);
        }

        .background-grid {
          position: absolute;
          inset: 0;
          opacity: 0.16;
          background-image:
            linear-gradient(
              rgba(52, 87, 232, 0.045) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(52, 87, 232, 0.045) 1px,
              transparent 1px
            );
          background-size: 72px 72px;
          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 85%
          );
        }
      `}</style>
    </div>
  );
}
