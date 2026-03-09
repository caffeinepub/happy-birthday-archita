import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeSpeed: number;
  symbol: string;
  color: string;
  rotation: number;
  rotationSpeed: number;
}

export function SparkleParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const symbols = [
      "\u2726",
      "\u2727",
      "\u2605",
      "\u2728",
      "\u00b7",
      "*",
      "\u2729",
      "\u25c7",
    ];
    const colors = [
      "rgba(207,176,107,0.8)",
      "rgba(180,80,80,0.8)",
      "rgba(230,210,160,0.7)",
      "rgba(200,140,160,0.7)",
      "rgba(240,220,180,0.6)",
    ];

    let particles: Particle[] = [];
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 20,
      size: Math.random() * 14 + 8,
      speedX: (Math.random() - 0.5) * 1.2,
      speedY: -(Math.random() * 1.5 + 0.5),
      opacity: Math.random() * 0.6 + 0.4,
      fadeSpeed: Math.random() * 0.003 + 0.001,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
    });

    for (let i = 0; i < 40; i++) {
      const p = spawnParticle();
      p.y = Math.random() * canvas.height;
      p.opacity = Math.random() * 0.5 + 0.1;
      particles.push(p);
    }

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (frame % 8 === 0 && particles.length < 80) {
        particles.push(spawnParticle());
      }

      particles = particles.filter((p) => p.opacity > 0 && p.y > -50);

      for (const p of particles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.symbol, 0, 0);
        ctx.restore();

        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= p.fadeSpeed;
        p.rotation += p.rotationSpeed;
      }

      frame++;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
