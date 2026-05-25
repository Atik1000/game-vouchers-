"use client";

import { motion } from "framer-motion";
import {
  Gamepad2,
  Wallet,
  ShieldCheck,
  MailCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Gamepad2,
    title: "Choose Voucher",
    desc: "Select your favorite game and voucher amount.",
    color: "from-neon-blue to-neon-cyan",
  },
  {
    n: "02",
    icon: Wallet,
    title: "Make Payment",
    desc: "Pay securely using your preferred payment method.",
    color: "from-neon-purple to-neon-pink",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Payment Verified",
    desc: "We verify your payment instantly and securely.",
    color: "from-neon-green to-neon-cyan",
  },
  {
    n: "04",
    icon: MailCheck,
    title: "Voucher Delivered",
    desc: "Receive your voucher on-screen and via SMS + email.",
    color: "from-neon-pink to-neon-purple",
  },
];

export default function HowItWorks() {
  return (
    <section id="security" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-neon-blue/30 mb-4">
            <ShieldCheck size={14} className="text-neon-blue" />
            <span className="text-xs font-medium tracking-wide text-white/85">
              How It Works
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight">
            Four steps to your <span className="gradient-text">voucher</span>
          </h2>
          <p className="mt-3 text-white/65 max-w-xl mx-auto">
            Built for speed and trust. From cart to code in under a minute.
          </p>
        </motion.div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Dotted connector line on lg */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-white/15" />

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="relative glass rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all"
            >
              {/* Step number */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}
                >
                  <s.icon size={22} className="text-white" />
                  <div
                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${s.color} blur-md opacity-60 -z-10`}
                  />
                </div>
                <span className="font-display font-black text-3xl text-white/10">
                  {s.n}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">
                {s.desc}
              </p>

              {/* Arrow connector for sm-md */}
              {i < steps.length - 1 && (
                <div className="hidden sm:flex lg:hidden absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-700 border border-white/10 items-center justify-center">
                  <ArrowRight size={12} className="text-white/40" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
