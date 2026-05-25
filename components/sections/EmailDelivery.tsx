"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Inbox, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function EmailDelivery() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    setEmail("");
  };

  const bullets = [
    { icon: Inbox, text: "Email + SMS double delivery" },
    { icon: ShieldCheck, text: "End-to-end encrypted backup" },
    { icon: CheckCircle2, text: "Re-send anytime from your dashboard" },
  ];

  return (
    <section className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative glass-strong rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 border border-white/10"
        >
          {/* Glow accents */}
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-neon-blue/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-neon-purple/30 blur-3xl pointer-events-none" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-neon-cyan/30 mb-4">
                <Mail size={14} className="text-neon-cyan" />
                <span className="text-xs font-medium tracking-wide text-white/85">
                  Email Delivery
                </span>
              </div>
              <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight">
                Codes that always{" "}
                <span className="gradient-text">land</span>
              </h2>
              <p className="mt-4 text-white/65 max-w-md leading-relaxed">
                Get every voucher delivered straight to your inbox in addition
                to the on-screen view. Receipts, codes, and history all in one
                place.
              </p>

              <ul className="mt-6 space-y-3">
                {bullets.map((b, i) => (
                  <motion.li
                    key={b.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <span className="w-8 h-8 rounded-lg bg-neon-cyan/15 flex items-center justify-center text-neon-cyan">
                      <b.icon size={16} />
                    </span>
                    <span className="text-sm">{b.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right: animated email mockup + form */}
            <div className="relative">
              {/* Floating email card mockup */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative glass-strong rounded-2xl p-5 border border-white/10 shadow-2xl mb-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <Mail size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Your voucher is ready
                    </p>
                    <p className="text-[11px] text-white/50">
                      noreply@gamevoucherhub.com
                    </p>
                  </div>
                  <span className="ml-auto text-[10px] text-white/40">now</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-white tracking-wider">
                  ABCD-1234-EFGH-
                  <span className="text-neon-pink">5678</span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-[11px] text-neon-green">
                  <CheckCircle2 size={12} />
                  Encrypted backup saved
                </div>
              </motion.div>

              {/* Subscribe form */}
              <form
                onSubmit={onSubmit}
                className="glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2 border border-white/10 focus-within:border-neon-purple/50 transition-colors"
              >
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />
                <button
                  type="submit"
                  className="btn-neon shine inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white"
                >
                  <Send size={15} />
                  Enable Email Delivery
                </button>
              </form>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-sm text-neon-green flex items-center gap-2"
                >
                  <CheckCircle2 size={14} /> Email delivery enabled for your
                  next purchase.
                </motion.p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
