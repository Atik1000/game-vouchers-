"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Ambient site-wide animated background.
 * - Slow floating gradient orbs (GSAP)
 * - Drifting particle canvas
 * - Subtle moving grid
 */
export default function BackgroundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // GSAP orb motion
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".bg-orb").forEach((el, i) => {
        gsap.to(el, {
          x: `+=${gsap.utils.random(-160, 160)}`,
          y: `+=${gsap.utils.random(-140, 140)}`,
          scale: gsap.utils.random(0.9, 1.25),
          duration: gsap.utils.random(12, 22),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.6,
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const COUNT = Math.min(
      80,
      Math.floor((window.innerWidth * window.innerHeight) / 22000)
    );
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.4,
      hue: Math.random() > 0.5 ? 220 : 270, // blue / purple
      a: Math.random() * 0.4 + 0.15,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Lines between near particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.strokeStyle = `rgba(139,92,246,${0.08 * (1 - d / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, `hsla(${p.hue},90%,70%,${p.a})`);
        grad.addColorStop(1, `hsla(${p.hue},90%,70%,0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden
    >
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-900 via-bg-800 to-bg-900" />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Gradient orbs */}
      <div className="bg-orb orb w-[480px] h-[480px] -top-32 -left-32 bg-neon-blue/40" />
      <div className="bg-orb orb w-[560px] h-[560px] top-1/3 -right-40 bg-neon-purple/40" />
      <div className="bg-orb orb w-[380px] h-[380px] bottom-0 left-1/3 bg-neon-pink/25" />
      <div className="bg-orb orb w-[300px] h-[300px] top-1/2 left-1/4 bg-neon-cyan/20" />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,7,19,0.7)_100%)]" />
    </div>
  );
}
