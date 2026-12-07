 


import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Loading — premium gold-on-dark intro/loader screen.
 *
 * Props (all optional):
 *   name       – full name shown under the logo          (default "MANTU KUSHWAHA")
 *   initials   – logo initials                            (default "MK")
 *   accent     – gold accent color                        (default "#D4AF37")
 *   duration   – simulated load time in ms                (default 2800)
 *   onComplete – called after 100% + fade-out             (loader fades itself out)
 *
 * If `onComplete` is omitted, it simply finishes at 100% and stays visible.
 */
const Loading = ({
  name = "MANTU KUSHWAHA",
  initials = "MK",
  accent = "#D4AF37",
  duration = 2800,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  // deterministic "random" stars so SSR/client match and re-renders are stable
  const stars = useMemo(() => {
    let seed = 7;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: 34 }, () => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: 1 + rnd() * 2,
      delay: rnd() * 4,
      dur: 2.5 + rnd() * 3,
    }));
  }, []);

  // simulated progress (ease-out) — updates only when the integer % changes
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration]);

  // fade out + notify parent once we hit 100%
  useEffect(() => {
    if (progress < 100 || !completeRef.current) return;
    const t1 = setTimeout(() => setExiting(true), 480);
    const t2 = setTimeout(() => completeRef.current?.(), 1180);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [progress]);

  const status =
    progress >= 100
      ? "READY"
      : progress >= 82
      ? "FINALIZING"
      : progress >= 50
      ? "LOADING ASSETS"
      : progress >= 22
      ? "BUILDING INTERFACE"
      : "INITIALIZING EXPERIENCE";

  return (
    <div
      className={`mk-loader${exiting ? " mk-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-busy={progress < 100}
      style={{
        "--accent": accent,
        "--accent-soft": `color-mix(in srgb, ${accent} 45%, white)`,
        "--accent-deep": `color-mix(in srgb, ${accent} 55%, black)`,
      }}
    >
      {/* ambient layers */}
      <div className="mk-grid" aria-hidden="true" />
      <div className="mk-glow" aria-hidden="true" />
      <div className="mk-scan" aria-hidden="true" />

      {stars.map((s, i) => (
        <span
          key={i}
          className="mk-star"
          aria-hidden="true"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      {/* HUD corner brackets */}
      <span className="mk-corner tl" aria-hidden="true" />
      <span className="mk-corner tr" aria-hidden="true" />
      <span className="mk-corner bl" aria-hidden="true" />
      <span className="mk-corner br" aria-hidden="true" />

      {/* content */}
      <div className="mk-content">
        {/* emblem */}
        <div className="mk-emblem" aria-hidden="true">
          <div className="mk-halo" />
          <div className="mk-ring-outer" />
          <div className="mk-ring-2" />
          <div className="mk-ring-3" />
          <div className="mk-orbit" />
          <div className="mk-core">
            <span className="mk-initials">{initials}</span>
          </div>
        </div>

        {/* name */}
        <h1 className="mk-name">{name}</h1>

        {/* status */}
        <p className="mk-status">{status}</p>

        {/* progress */}
        <div className="mk-progress">
          <div className="mk-bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="mk-meta">
          <span className="mk-percent">{progress}%</span>
          <span>MK&nbsp;/&nbsp;SYSTEM</span>
        </div>
      </div>

      <style>{`
        .mk-loader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: grid;
          place-items: center;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 34%, #151b22 0%, #0d1014 52%, #08090c 100%);
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .mk-exit {
          opacity: 0;
          transform: scale(1.06);
          pointer-events: none;
        }

        /* ---- ambient ---- */
        .mk-grid {
          position: absolute;
          inset: -1px;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.028) 1px, transparent 1px);
          background-size: 58px 58px;
          -webkit-mask-image: radial-gradient(circle at 50% 45%, #000 0%, transparent 72%);
          mask-image: radial-gradient(circle at 50% 45%, #000 0%, transparent 72%);
          opacity: 0.6;
        }
        .mk-glow {
          position: absolute;
          inset: 0;
          margin: auto;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, color-mix(in srgb, var(--accent) 20%, transparent) 0%, transparent 68%);
          filter: blur(30px);
          animation: mk-breathe 4.5s ease-in-out infinite;
        }
        .mk-star {
          position: absolute;
          border-radius: 50%;
          background: var(--accent-soft);
          opacity: 0.35;
          box-shadow: 0 0 6px var(--accent);
          animation-name: mk-twinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .mk-scan {
          position: absolute;
          left: 0;
          right: 0;
          height: 140px;
          z-index: 1;
          background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--accent) 8%, transparent), transparent);
          animation: mk-scan 6.5s linear infinite;
          opacity: 0.7;
        }
        .mk-corner {
          position: absolute;
          width: 26px;
          height: 26px;
          border: 0 solid color-mix(in srgb, var(--accent) 42%, transparent);
          opacity: 0.55;
        }
        .mk-corner.tl { top: 22px; left: 22px; border-top-width: 1px; border-left-width: 1px; }
        .mk-corner.tr { top: 22px; right: 22px; border-top-width: 1px; border-right-width: 1px; }
        .mk-corner.bl { bottom: 22px; left: 22px; border-bottom-width: 1px; border-left-width: 1px; }
        .mk-corner.br { bottom: 22px; right: 22px; border-bottom-width: 1px; border-right-width: 1px; }

        /* ---- content ---- */
        .mk-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px;
        }

        .mk-emblem {
          position: relative;
          width: 138px;
          height: 138px;
          display: grid;
          place-items: center;
          margin-bottom: 36px;
        }
        .mk-halo {
          position: absolute;
          inset: -18px;
          border-radius: 50%;
          background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent), transparent 65%);
          filter: blur(14px);
          animation: mk-breathe 3s ease-in-out infinite;
        }
        .mk-ring-outer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 30deg,
            var(--accent) 120deg,
            var(--accent-soft) 150deg,
            transparent 220deg,
            transparent 360deg
          );
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px));
          animation: mk-spin 2.1s linear infinite;
        }
        .mk-ring-2 {
          position: absolute;
          inset: 15px;
          border-radius: 50%;
          background: conic-gradient(
            from 180deg,
            transparent 0deg,
            transparent 60deg,
            color-mix(in srgb, var(--accent) 70%, transparent) 160deg,
            transparent 240deg,
            transparent 360deg
          );
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px));
          animation: mk-spin-rev 3.4s linear infinite;
          opacity: 0.85;
        }
        .mk-ring-3 {
          position: absolute;
          inset: 29px;
          border-radius: 50%;
          border: 1px dashed color-mix(in srgb, var(--accent) 22%, transparent);
          animation: mk-spin 14s linear infinite;
        }
        .mk-orbit {
          position: absolute;
          inset: -5px;
          animation: mk-spin 3s linear infinite;
        }
        .mk-orbit::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          width: 7px;
          height: 7px;
          margin-left: -3.5px;
          border-radius: 50%;
          background: radial-gradient(circle, #fff 0%, var(--accent) 70%);
          box-shadow: 0 0 12px 2px color-mix(in srgb, var(--accent) 80%, transparent);
        }
        .mk-core {
          position: relative;
          width: 88px;
          height: 88px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: radial-gradient(circle at 32% 26%, #1c242d 0%, #0f1419 68%, #0a0d11 100%);
          border: 1px solid color-mix(in srgb, var(--accent) 38%, transparent);
          box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.75), 0 0 34px color-mix(in srgb, var(--accent) 22%, transparent);
        }
        .mk-core::after {
          content: "";
          position: absolute;
          left: 0;
          top: -60%;
          bottom: -60%;
          width: 60%;
          background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.28), transparent);
          transform: translateX(-220%) rotate(8deg);
          animation: mk-sheen 3.4s ease-in-out infinite;
        }
        .mk-initials {
          position: relative;
          z-index: 2;
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 0.04em;
          background: linear-gradient(180deg, var(--accent-soft) 0%, var(--accent) 55%, var(--accent-deep) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 55%, transparent));
        }

        .mk-name {
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0.34em;
          text-indent: 0.34em;
          color: #ffffff;
          text-shadow: 0 0 22px rgba(255, 255, 255, 0.18);
          text-align: center;
        }
        .mk-status {
          margin-top: 11px;
          min-height: 12px;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.42em;
          text-indent: 0.42em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
          text-align: center;
        }

        .mk-progress {
          position: relative;
          margin-top: 30px;
          width: 264px;
          max-width: 72vw;
          height: 3px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .mk-bar {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-soft));
          box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 65%, transparent);
          transition: width 0.12s linear;
        }
        .mk-bar::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75), transparent);
          animation: mk-shimmer 1.3s linear infinite;
        }
        .mk-meta {
          margin-top: 12px;
          width: 264px;
          max-width: 72vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 10px;
          letter-spacing: 0.24em;
          color: rgba(255, 255, 255, 0.4);
          font-variant-numeric: tabular-nums;
        }
        .mk-percent {
          color: var(--accent-soft);
          font-weight: 600;
        }

        /* ---- keyframes ---- */
        @keyframes mk-spin { to { transform: rotate(360deg); } }
        @keyframes mk-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes mk-breathe {
          0%, 100% { opacity: 0.65; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        @keyframes mk-twinkle {
          0%, 100% { opacity: 0.12; }
          50% { opacity: 0.7; }
        }
        @keyframes mk-scan {
          0% { top: -20%; }
          100% { top: 110%; }
        }
        @keyframes mk-sheen {
          0% { transform: translateX(-220%) rotate(8deg); }
          55%, 100% { transform: translateX(320%) rotate(8deg); }
        }
        @keyframes mk-shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .mk-loader *,
          .mk-loader *::before,
          .mk-loader *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;