"use client";

import { motion } from "framer-motion";
import { Zap, Monitor, MessageSquare, Mail, CheckCircle2 } from "lucide-react";

const cards = [
  {
    icon: Monitor,
    title: "On-screen success message",
    desc: "See your voucher instantly right after payment.",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
    border: "border-neon-green/30",
  },
  {
    icon: MessageSquare,
    title: "SMS delivery",
    desc: "Voucher is also sent to your phone via SMS.",
    color: "text-neon-blue",
    bg: "bg-neon-blue/10",
    border: "border-neon-blue/30",
  },
  {
    icon: Mail,
    title: "Email delivery",
    desc: "Get a copy in your inbox with receipt and code.",
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
    border: "border-neon-cyan/30",
  },
];

export default function InstantDelivery() {
  return (
    <section className="section-pad-sm relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl border border-white/10 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Zap size={18} className="text-neon-green" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              Instant Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ y: -3 }}
                  className={`rounded-xl glass border ${c.border} p-4 flex items-start gap-3 transition-all`}
                >
                  <div
                    className={`shrink-0 w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center ${c.color}`}
                  >
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className={c.color} />
                      <h3 className="font-display font-semibold text-sm text-white">
                        {c.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-white/60 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
