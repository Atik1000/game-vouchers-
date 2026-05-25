"use client";

import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import {
  PlayStationIcon,
  XboxIcon,
  SteamIcon,
  GooglePlayIcon,
  RobloxIcon,
  PUBGIcon,
  FreeFireIcon,
} from "../icons";

const platforms = [
  { name: "PlayStation", Icon: PlayStationIcon, color: "text-[#3b7df1]" },
  { name: "Xbox", Icon: XboxIcon, color: "text-[#1ea64a]" },
  { name: "Steam", Icon: SteamIcon, color: "text-white" },
  { name: "Google Play", Icon: GooglePlayIcon, color: "" },
  { name: "Roblox", Icon: RobloxIcon, color: "text-white" },
  { name: "PUBG Mobile", Icon: PUBGIcon, color: "" },
  { name: "Free Fire", Icon: FreeFireIcon, color: "" },
];

export default function PopularVouchers() {
  return (
    <section id="vouchers" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl border border-white/10 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Gamepad2 size={18} className="text-neon-purple" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              Popular Gaming Vouchers
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
            {platforms.map((p, i) => {
              const Icon = p.Icon;
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="group flex flex-col items-center justify-center gap-2 rounded-xl glass border border-white/10 hover:border-white/30 p-4 transition-all cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 flex items-center justify-center ${p.color} group-hover:scale-110 transition-transform`}
                  >
                    <Icon size={32} />
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-white/85 text-center leading-tight">
                    {p.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
