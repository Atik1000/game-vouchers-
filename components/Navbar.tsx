"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Menu,
  X,
  Trash2,
  Lock,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import {
  Logo,
  PlayStationIcon,
  XboxIcon,
  SteamIcon,
  GooglePlayIcon,
  RobloxIcon,
  PUBGIcon,
  FreeFireIcon,
} from "./icons";
import { useCart } from "@/lib/cart-context";
import type { Platform } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Vouchers", href: "/vouchers" },
  { label: "Security", href: "/#security" },
  { label: "Support", href: "/#support" },
];

const platformIcon: Record<Platform, React.FC<{ className?: string; size?: number }>> = {
  PlayStation: PlayStationIcon,
  Xbox: XboxIcon,
  Steam: SteamIcon,
  "Google Play": GooglePlayIcon,
  Roblox: RobloxIcon,
  "PUBG Mobile": PUBGIcon,
  "Free Fire": FreeFireIcon,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const cartWrapRef = useRef<HTMLDivElement | null>(null);
  const cart = useCart();
  const { items, count, subtotal, total } = cart;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // bump animation when count changes upward
  const prevCount = useRef(count);
  useEffect(() => {
    if (count > prevCount.current) setBump((b) => b + 1);
    prevCount.current = count;
  }, [count]);

  // close on outside click / Esc
  useEffect(() => {
    if (!cartOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!cartWrapRef.current) return;
      if (!cartWrapRef.current.contains(e.target as Node)) setCartOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [cartOpen]);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 backdrop-blur-xl bg-bg-900/70 border-b border-white/5"
          : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Left: Logo */}
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Middle: Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 text-sm font-medium text-white/75 hover:text-white transition-colors group"
            >
              {l.label}
              <span className="absolute left-1/2 -translate-x-1/2 bottom-1 h-[2px] w-0 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-6 transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Right: Cart */}
        <div className="flex items-center gap-3">
          <div ref={cartWrapRef} className="relative">
            <motion.button
              type="button"
              onClick={() => setCartOpen((v) => !v)}
              whileTap={{ scale: 0.96 }}
              aria-haspopup="dialog"
              aria-expanded={cartOpen}
              className="btn-neon shine relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">Cart</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${count}-${bump}`}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 380, damping: 18 }}
                  className="inline-flex items-center justify-center min-w-[22px] h-[22px] rounded-full bg-white text-neon-purple text-xs font-bold px-1.5"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Mini cart popover */}
            <AnimatePresence>
              {cartOpen && (
                <>
                  {/* Backdrop on mobile */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setCartOpen(false)}
                    className="sm:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    role="dialog"
                    aria-label="Cart preview"
                    className="absolute right-0 mt-3 w-[92vw] sm:w-[360px] glass-strong rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50"
                  >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                      <h4 className="font-display font-bold text-white text-sm flex items-center gap-2">
                        <ShoppingCart size={14} className="text-neon-purple" />
                        Your Cart
                        <span className="text-white/45 font-normal text-xs">
                          ({count})
                        </span>
                      </h4>
                      {items.length > 0 && (
                        <button
                          onClick={() => cart.clear()}
                          className="text-[11px] text-white/50 hover:text-neon-pink transition"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {/* Body */}
                    {items.length === 0 ? (
                      <div className="px-4 py-10 text-center">
                        <ShoppingBag size={28} className="text-white/30 mx-auto mb-3" />
                        <p className="text-sm text-white/65">Your cart is empty</p>
                        <Link
                          href="/vouchers"
                          onClick={() => setCartOpen(false)}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-neon-blue hover:text-neon-cyan transition"
                        >
                          Browse vouchers <ArrowRight size={12} />
                        </Link>
                      </div>
                    ) : (
                      <>
                        <div className="max-h-[280px] overflow-y-auto px-2 py-2">
                          <AnimatePresence initial={false}>
                            {items.map((item) => {
                              const Icon = platformIcon[item.voucher.platform];
                              return (
                                <motion.div
                                  key={item.voucher.id}
                                  layout
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, x: 20 }}
                                  transition={{ duration: 0.2 }}
                                  className="px-2 py-2 flex items-center gap-3 rounded-lg hover:bg-white/5 transition"
                                >
                                  <div
                                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.voucher.accent} flex items-center justify-center shrink-0`}
                                  >
                                    {Icon && <Icon size={18} className="text-white" />}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white truncate">
                                      {item.voucher.platform} {item.voucher.amount}
                                    </p>
                                    <p className="text-[11px] text-white/55">
                                      Qty {item.qty} · $
                                      {(item.voucher.price * item.qty).toFixed(2)}
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => cart.remove(item.voucher.id)}
                                    className="text-white/35 hover:text-neon-pink transition shrink-0"
                                    aria-label="Remove"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </motion.div>
                              );
                            })}
                          </AnimatePresence>
                        </div>

                        {/* Totals + actions */}
                        <div className="px-4 py-3 border-t border-white/10 space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-white/65">Subtotal</span>
                            <span className="font-semibold text-white">
                              ${subtotal.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold text-white">
                              Total
                            </span>
                            <span className="font-display font-black text-lg text-white">
                              ${total.toFixed(2)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <Link
                              href="/vouchers"
                              onClick={() => setCartOpen(false)}
                              className="glass inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/10 hover:border-white/30 text-xs font-semibold text-white/85 transition"
                            >
                              View Cart
                            </Link>
                            <Link
                              href="/vouchers"
                              onClick={() => setCartOpen(false)}
                              className="btn-neon shine inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-white"
                            >
                              <Lock size={12} />
                              Checkout
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-lg glass flex items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden glass-strong border-t border-white/5"
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
