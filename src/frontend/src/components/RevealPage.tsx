import { useEffect, useState } from "react";
import { ConfettiParticles } from "./ConfettiParticles";
import { FloatingHearts } from "./FloatingHearts";

export function RevealPage() {
  const [showMessage, setShowMessage] = useState(false);
  const [showHeading, setShowHeading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowHeading(true), 100);
    const t2 = setTimeout(() => setShowMessage(true), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      data-ocid="reveal.page"
      className="bg-romantic relative min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-hidden"
    >
      {/* Background glow layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.25 0.10 355 / 0.6) 0%, transparent 70%)," +
            "radial-gradient(ellipse 50% 40% at 20% 80%, oklch(0.20 0.08 20 / 0.5) 0%, transparent 60%)," +
            "radial-gradient(ellipse 40% 50% at 80% 20%, oklch(0.22 0.09 60 / 0.4) 0%, transparent 60%)",
        }}
      />

      {/* Confetti burst */}
      <ConfettiParticles />

      {/* Floating hearts */}
      <FloatingHearts />

      {/* Content */}
      <main
        className="relative flex flex-col items-center text-center max-w-2xl mx-auto"
        style={{ gap: "clamp(1.5rem, 4vw, 2.5rem)", zIndex: 5 }}
      >
        {/* Celebration emojis */}
        <div
          className="animate-scale-in"
          style={{
            fontSize: "clamp(2rem, 6vw, 3.5rem)",
            letterSpacing: "0.2em",
          }}
          aria-hidden="true"
        >
          &#x1F389; &#x1F382; &#x1F38A;
        </div>

        {/* Main HAPPY BIRTHDAY ARCHITA heading */}
        {showHeading && (
          <h1
            className="font-playfair font-black animate-scale-in"
            style={{
              fontSize: "clamp(2.2rem, 8vw, 5.5rem)",
              lineHeight: 1.1,
              letterSpacing: "0.04em",
              background:
                "linear-gradient(90deg," +
                "oklch(0.82 0.16 75) 0%," +
                "oklch(0.92 0.14 80) 20%," +
                "oklch(0.96 0.04 80) 40%," +
                "oklch(0.92 0.14 80) 60%," +
                "oklch(0.82 0.16 75) 80%," +
                "oklch(0.92 0.14 80) 100%)",
              backgroundSize: "200% auto",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation:
                "scaleIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both, shimmer 3s linear 0.8s infinite",
              wordBreak: "break-word",
            }}
          >
            HAPPY BIRTHDAY
            <br />
            ARCHITA
          </h1>
        )}

        {/* Ornamental divider */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: "0.6s" }}
          aria-hidden="true"
        >
          <span
            style={{
              color: "oklch(0.82 0.16 75)",
              fontSize: "1.4rem",
              letterSpacing: "0.6em",
              filter: "drop-shadow(0 0 8px oklch(0.82 0.16 75 / 0.7))",
            }}
          >
            &#x2726; &#x2726; &#x2726;
          </span>
        </div>

        {/* Birthday message */}
        {showMessage && (
          <div
            className="animate-fade-in"
            style={{ maxWidth: "620px", width: "100%" }}
          >
            <div
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.16 0.06 355 / 0.92) 0%, oklch(0.14 0.05 20 / 0.85) 100%)",
                border: "1px solid oklch(0.35 0.10 20 / 0.4)",
                borderRadius: "1.5rem",
                padding: "clamp(1.5rem, 4vw, 2.5rem) clamp(1.5rem, 5vw, 3rem)",
                boxShadow:
                  "0 0 40px oklch(0.72 0.18 18 / 0.15), 0 0 80px oklch(0.82 0.16 75 / 0.08), inset 0 1px 0 oklch(0.45 0.10 30 / 0.3)",
              }}
            >
              <p
                className="font-figtree"
                style={{
                  fontSize: "clamp(1rem, 2.2vw, 1.18rem)",
                  lineHeight: 1.85,
                  color: "oklch(0.90 0.03 60)",
                  textAlign: "center",
                }}
              >
                <span
                  className="font-playfair font-bold"
                  style={{
                    fontSize: "clamp(1.25rem, 3vw, 1.6rem)",
                    color: "oklch(0.82 0.14 20)",
                    display: "block",
                    marginBottom: "1rem",
                  }}
                >
                  Happy Birthday!
                </span>
                You are one of the most sweet, humble, and intelligent people I
                know. Your kindness and positive nature make everyone around you
                feel special. Even though you are living far away, your
                beautiful personality always stays close to the hearts of those
                who know you.
                <br />
                <br />
                Wishing you a wonderful year ahead filled with happiness,
                success, and all the things you truly deserve. &#x1F4AB;
              </p>
            </div>
          </div>
        )}

        {/* Floating decorative hearts */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: "1.4s" }}
          aria-hidden="true"
        >
          <span
            style={{
              color: "oklch(0.72 0.18 18 / 0.7)",
              fontSize: "1.2rem",
              letterSpacing: "0.5em",
            }}
          >
            &#x2665; &#x2665; &#x2665; &#x2665; &#x2665;
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="absolute bottom-4 left-0 right-0 text-center font-figtree"
        style={{
          fontSize: "0.75rem",
          color: "oklch(0.45 0.06 355)",
          zIndex: 10,
        }}
      >
        &copy; {new Date().getFullYear()}. Built with{" "}
        <span style={{ color: "oklch(0.72 0.18 18)" }}>&#x2665;</span> using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "oklch(0.60 0.12 18)", textDecoration: "none" }}
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
