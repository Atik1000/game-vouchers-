"use client";

import { motion } from "framer-motion";
import { Globe2, Smartphone, CreditCard } from "lucide-react";
import { KenyaFlag, TanzaniaFlag, SouthAfricaFlag } from "../icons";

const countries = [
  {
    code: "KE",
    name: "Kenya",
    payment: "M-Pesa",
    icon: Smartphone,
    flag: KenyaFlag,
    color: "text-neon-green",
  },
  {
    code: "TZ",
    name: "Tanzania",
    payment: "Mobile Money",
    icon: Smartphone,
    flag: TanzaniaFlag,
    color: "text-[#FCD116]",
  },
  {
    code: "ZA",
    name: "South Africa",
    payment: "Cards",
    icon: CreditCard,
    flag: SouthAfricaFlag,
    color: "text-neon-blue",
  },
];

export default function AvailableCountries() {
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
            <Globe2 size={18} className="text-neon-blue" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              Available in 3 Countries
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {countries.map((c, i) => {
              const Flag = c.flag;
              return (
                <motion.div
                  key={c.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl glass border border-white/10 hover:border-white/30 p-4 flex flex-col gap-2 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-7 overflow-hidden rounded-md shadow ring-1 ring-white/10 shrink-0">
                      <Flag className="w-full h-full" />
                    </div>
                    <span className="font-display font-semibold text-white text-sm sm:text-base">
                      {c.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/65">
                    <c.icon size={14} className={c.color} />
                    {c.payment}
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
