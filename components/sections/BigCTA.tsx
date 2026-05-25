"use client";

import { motion } from "framer-motion";
import { Rocket, ArrowRight, Sparkles } from "lucide-react";

export default function BigCTA() {
  return (
    <section id="support" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] overflow-hidden p-10 sm:p-16 lg:p-20 text-center"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink bg-[length:200%_200%] animate-gradient-move" />

          {/* Overlay pattern */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Animated stars */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          {/* Inner content */}
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 mb-6">
              <Sparkles size={14} className="text-white" />
              <span className="text-xs font-semibold tracking-wide text-white">
                Ready when you are
              </span>
            </div>

            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight leading-[1.05]">
              Start buying gaming
              <br />
              vouchers <span className="italic">in seconds</span>
            </h2>

            <p className="mt-6 text-lg text-white/90 max-w-xl mx-auto">
              Join thousands of gamers across Kenya, Tanzania and South Africa
              already topping up the instant way.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <motion.a
                href="#vouchers"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-bg-900 font-bold text-base shadow-2xl"
              >
                <Rocket size={18} />
                Buy Vouchers Now
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#vouchers"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/40 text-white font-bold text-base hover:bg-white/10 transition"
              >
                Explore Catalog
              </motion.a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto">
              {[
                { v: "50K+", l: "Vouchers Sold" },
                { v: "4.9★", l: "Avg. Rating" },
                { v: "< 5s", l: "Avg. Delivery" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display font-black text-3xl sm:text-4xl text-white">
                    {s.v}
                  </p>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
