export default function HomePage() {
  return (
    <>
      <main className="coming-soon">
        <div className="grid" aria-hidden="true" />
        <div className="glow glow-left" aria-hidden="true" />
        <div className="glow glow-right" aria-hidden="true" />

        <section className="content" aria-label="FRONTVISIONX coming soon">
          <img
            className="logo"
            src="/images/frontvisionx-logo.png"
            alt="FRONTVISIONX"
            width={1200}
            height={900}
          />

          <div className="status">
            <span className="status-mark" aria-hidden="true">
              <img
                src="/images/frontvisionx-mark.png"
                alt=""
                width={512}
                height={512}
              />
            </span>
            <p>Website coming soon</p>
          </div>
        </section>
      </main>

      <style>{`
        .coming-soon {
          position: relative;
          min-height: 100svh;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #090909;
          color: #f4f4f2;
          isolation: isolate;
        }

        .grid {
          position: absolute;
          inset: 0;
          z-index: -2;
          opacity: 0.16;
          background-image:
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(circle at center, black 5%, transparent 72%);
        }

        .glow {
          position: absolute;
          z-index: -1;
          width: 34rem;
          height: 34rem;
          border-radius: 50%;
          filter: blur(130px);
          opacity: 0.14;
          background: #8b8bff;
        }

        .glow-left {
          left: -24rem;
          top: -20rem;
        }

        .glow-right {
          right: -24rem;
          bottom: -22rem;
        }

        .content {
          width: min(82vw, 760px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(2rem, 6vh, 4.5rem);
          text-align: center;
        }

        .logo {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 45px rgba(0, 0, 0, 0.45));
        }

        .status {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: rgba(244,244,242,.68);
        }

        .status p {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: clamp(.72rem, 1.4vw, .86rem);
          font-weight: 600;
          letter-spacing: .28em;
          text-transform: uppercase;
        }

        .status-mark {
          width: 1.35rem;
          height: 1.35rem;
          display: grid;
          place-items: center;
        }

        .status-mark img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        @media (max-width: 640px) {
          .content {
            width: 88vw;
            gap: 3rem;
          }

          .grid {
            background-size: 40px 40px;
          }

          .status p {
            letter-spacing: .21em;
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .logo {
            animation: reveal 900ms cubic-bezier(.2,.75,.2,1) both;
          }

          .status {
            animation: reveal 900ms 180ms cubic-bezier(.2,.75,.2,1) both;
          }

          @keyframes reveal {
            from {
              opacity: 0;
              transform: translateY(12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>
    </>
  );
}