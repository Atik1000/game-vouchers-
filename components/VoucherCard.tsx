"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Zap, Check } from "lucide-react";
import {
  PlayStationIcon,
  XboxIcon,
  SteamIcon,
  GooglePlayIcon,
  RobloxIcon,
  PUBGIcon,
  FreeFireIcon,
  KenyaFlag,
  TanzaniaFlag,
  SouthAfricaFlag,
} from "./icons";
import type { Voucher } from "@/lib/data";

const platformIconMap: Record<
  string,
  React.FC<{ className?: string; size?: number }>
> = {
  PlayStation: PlayStationIcon,
  Xbox: XboxIcon,
  Steam: SteamIcon,
  "Google Play": GooglePlayIcon,
  Roblox: RobloxIcon,
  "PUBG Mobile": PUBGIcon,
  "Free Fire": FreeFireIcon,
};

const flagMap = {
  KE: KenyaFlag,
  TZ: TanzaniaFlag,
  ZA: SouthAfricaFlag,
};

export default function VoucherCard({
  voucher,
  index,
  onAdd,
}: {
  voucher: Voucher;
  index: number;
  onAdd?: (v: Voucher) => void;
}) {
  const Icon = platformIconMap[voucher.platform];
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd?.(voucher);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: (index % 4) * 0.07,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -8 }}
      className={`voucher-card group relative rounded-2xl overflow-hidden bg-gradient-to-br ${voucher.accent} p-5 cursor-pointer ${voucher.glow}`}
    >
      <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-white/10 blur-2xl group-hover:bg-white/20 transition-all duration-700" />

      <div className="relative flex justify-between items-start mb-8">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center text-white">
            {Icon && <Icon size={22} className="text-white" />}
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg leading-none">
              {voucher.platform}
            </h3>
            <p className="text-xs text-white/70 mt-1">{voucher.subtitle}</p>
          </div>
        </div>
        <span className="bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-md border border-white/15">
          {voucher.badge}
        </span>
      </div>

      <div className="relative">
        <p className="font-display font-black text-3xl text-white tracking-tight">
          {voucher.amount}
        </p>
      </div>

      <div className="relative mt-4 flex justify-between items-center">
        <div className="flex gap-1.5">
          {voucher.countries.map((c) => {
            const Flag = flagMap[c];
            return (
              <div key={c} className="flex items-center gap-1">
                <Flag className="rounded-sm" />
                <span className="text-[10px] font-semibold text-white/85">
                  {c}
                </span>
              </div>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neon-green bg-neon-green/15 px-2 py-1 rounded-md border border-neon-green/30">
          <Zap size={11} fill="currentColor" /> Instant
        </span>
      </div>

      <motion.button
        type="button"
        onClick={handleAdd}
        whileTap={{ scale: 0.96 }}
        animate={added ? { backgroundColor: "rgba(34,197,94,0.35)" } : { backgroundColor: "rgba(255,255,255,0.1)" }}
        className={`relative mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm text-white backdrop-blur-sm border transition-colors overflow-hidden ${
          added ? "border-neon-green/60" : "border-white/15 hover:bg-white/20"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.span
              key="added"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 text-neon-green"
            >
              <Check size={15} strokeWidth={3} />
              Added to Cart
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              <ShoppingCart size={15} />
              Add to Cart
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
