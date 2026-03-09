import { SparkleParticles } from "./SparkleParticles";

interface LandingPageProps {
  onReveal: () => void;
}

export function LandingPage({ onReveal }: LandingPageProps) {
  return (
    <div
      data-ocid="landing.page"
      className="bg-romantic relative min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-hidden"
    >
      {/* Ambient background layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, oklch(0.22 0.09 355 / 0.5) 0%, transparent 70%)," +
            "radial-gradient(ellipse 40% 60% at 80% 80%, oklch(0.18 0.07 20 / 0.4) 0%, transparent 60%)",
        }}
      />

      {/* Sparkle particles canvas */}
      <SparkleParticles />

      {/* Main content */}
      <main
        className="relative flex flex-col items-center text-center max-w-3xl mx-auto"
        style={{ zIndex: 2, gap: "clamp(1.5rem, 4vw, 3rem)" }}
      >
        {/* Top decorative sparkle */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: "0.1s" }}
          aria-hidden="true"
        >
          <span
            className="text-3xl md:text-4xl"
            style={{ filter: "drop-shadow(0 0 12px rgba(207,176,107,0.8))" }}
          >
            &#x2728;
          </span>
        </div>

        {/* Main heading */}
        <h1
          className="font-playfair font-bold animate-fade-in-up"
          style={{
            fontSize: "clamp(2rem, 6vw, 4rem)",
            lineHeight: 1.2,
            color: "oklch(0.82 0.14 20)",
            textShadow:
              "0 0 40px oklch(0.72 0.18 18 / 0.5), 0 2px 4px oklch(0 0 0 / 0.4)",
            animationDelay: "0.2s",
          }}
        >
          Hey Beautiful&hellip;
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, oklch(0.82 0.14 20) 0%, oklch(0.82 0.16 75) 50%, oklch(0.82 0.14 20) 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            This Page Is Just For You
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="font-figtree italic animate-fade-in-up"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
            lineHeight: 1.75,
            color: "oklch(0.72 0.10 30)",
            maxWidth: "560px",
            animationDelay: "0.55s",
          }}
        >
          Today is not just your birthday&hellip;
          <br />
          It&rsquo;s the day the world was blessed with someone
          <br />
          incredibly kind, strong, and beautiful.
        </p>

        {/* Divider ornament */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: "0.8s" }}
          aria-hidden="true"
        >
          <span
            style={{
              color: "oklch(0.82 0.16 75)",
              fontSize: "1.2rem",
              letterSpacing: "0.5em",
            }}
          >
            &#x2726; &#x2726; &#x2726;
          </span>
        </div>

        {/* Big animated quote */}
        <div
          className="animate-pulse-glow animate-fade-in-up font-playfair font-bold italic"
          style={{
            fontSize: "clamp(1.6rem, 5vw, 3.2rem)",
            lineHeight: 1.3,
            background:
              "linear-gradient(90deg, oklch(0.82 0.16 75) 0%, oklch(0.92 0.14 80) 30%, oklch(0.95 0.02 80) 50%, oklch(0.92 0.14 80) 70%, oklch(0.82 0.16 75) 100%)",
            backgroundSize: "200% auto",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animationDelay: "0.9s",
            maxWidth: "700px",
          }}
          aria-label="The World Is Better Because You're In It"
        >
          &#x2728; &ldquo;The World Is Better
          <br />
          Because You&rsquo;re In It.&rdquo; &#x2728;
        </div>

        {/* CTA Button */}
        <button
          data-ocid="landing.primary_button"
          onClick={onReveal}
          type="button"
          className="font-figtree font-semibold animate-fade-in-up"
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)",
            padding: "1rem 3rem",
            borderRadius: "9999px",
            border: "none",
            cursor: "pointer",
            background:
              "linear-gradient(135deg, oklch(0.60 0.20 18) 0%, oklch(0.72 0.18 18) 35%, oklch(0.78 0.16 45) 65%, oklch(0.82 0.16 75) 100%)",
            color: "oklch(0.98 0.01 80)",
            letterSpacing: "0.02em",
            animationDelay: "1.2s",
            transition: "transform 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform =
              "scale(1.06)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
        >
          Blow the Candles &#x1F382;
        </button>

        {/* Bottom ornament */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: "1.5s", marginTop: "0.5rem" }}
          aria-hidden="true"
        >
          <span
            style={{
              color: "oklch(0.50 0.08 355 / 0.7)",
              fontSize: "0.9rem",
              letterSpacing: "0.3em",
            }}
          >
            &middot; &middot; &middot; &middot; &middot; &middot; &middot;
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="absolute bottom-4 left-0 right-0 text-center font-figtree animate-fade-in"
        style={{
          fontSize: "0.75rem",
          color: "oklch(0.45 0.06 355)",
          animationDelay: "2s",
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
