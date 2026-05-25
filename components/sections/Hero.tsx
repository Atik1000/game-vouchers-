"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Rocket, Search, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax on the hero bg image
  useEffect(() => {
    const ctx = gsap.context(() => {
      const onMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        gsap.to(".hero-bg-img", {
          x,
          y,
          duration: 1.2,
          ease: "power2.out",
        });
        gsap.to(".hero-float", {
          x: x * -0.5,
          y: y * -0.5,
          duration: 1.4,
          ease: "power2.out",
        });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[92vh] pt-32 pb-20 flex items-center overflow-hidden"
    >
      {/* Hero background image — image 3 uploaded by user.
          Use bg-contain at the proper aspect so BOTH the PUBG soldiers on the
          left and the phone+vouchers on the right are visible (no left-side crop). */}
      <div className="absolute inset-0 -z-10">
        {/* Solid base behind */}
        <div className="absolute inset-0 bg-bg-900" />

        {/* The actual image - sized so it fills width without cropping the left soldiers */}
        <div
          className="hero-bg-img absolute inset-0 bg-no-repeat bg-center"
          style={{
            backgroundImage: "url(/hero-bg.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            opacity: 0.95,
          }}
        />

        {/* Very subtle radial darken only around text area for readability —
            does NOT mask the soldiers or the phone */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_30%_55%,rgba(7,7,19,0.55),transparent_70%)]" />

        {/* Soft top + bottom fade for seamless section transitions */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg-900 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-900 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong border border-neon-purple/30 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green" />
            </span>
            <span className="text-xs font-medium tracking-wide text-white/85">
              Live · 24/7 instant delivery
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
          >
            Buy Gaming
            <br />
            Vouchers <span className="gradient-text">Instantly</span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-5 text-lg text-white/80 max-w-xl leading-relaxed drop-shadow-[0_2px_15px_rgba(0,0,0,0.5)]"
          >
            Fast, secure e-vouchers for{" "}
            <span className="text-white font-semibold">Tanzania, Kenya</span>{" "}
            &amp;{" "}
            <span className="text-white font-semibold">South Africa</span>.
            Purchase top gaming platform credit and receive your code on-screen
            and by SMS after verified payment.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="/vouchers"
              className="btn-neon shine inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white"
            >
              <Rocket size={18} />
              Get Started
            </a>
            <a
              href="/vouchers"
              className="glass-strong shine inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white border border-white/15 hover:border-white/40 transition"
            >
              <Search size={18} />
              Browse Vouchers
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70"
          >
            {[
              "100% Verified Payments",
              "Encrypted Storage",
              "Instant Refund Backup",
            ].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-neon-green shrink-0"
                />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
