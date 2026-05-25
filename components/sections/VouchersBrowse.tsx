"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Globe2,
  Gamepad2,
  Zap,
  RotateCcw,
  ChevronDown,
  Sparkles,
  ArrowUpDown,
  Grid3x3,
  List,
  ShieldCheck,
  Trash2,
  Minus,
  Plus,
  Lock,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Wallet,
  Clock,
  Database,
  SlidersHorizontal,
  X,
  TrendingUp,
  ShoppingBag,
  Copy,
  Loader2,
  PartyPopper,
  Check,
} from "lucide-react";
import VoucherCard from "@/components/VoucherCard";
import { vouchers, platformCount, type Voucher, type Country, type Platform } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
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
} from "@/components/icons";

const platformList: {
  name: Platform;
  icon: React.FC<{ className?: string; size?: number }>;
  color: string;
  ring: string;
}[] = [
  { name: "PlayStation", icon: PlayStationIcon, color: "text-[#3b82f6]", ring: "ring-[#3b82f6]/50" },
  { name: "Xbox",        icon: XboxIcon,        color: "text-[#22c55e]", ring: "ring-[#22c55e]/50" },
  { name: "Steam",       icon: SteamIcon,       color: "text-white",     ring: "ring-white/40" },
  { name: "Google Play", icon: GooglePlayIcon,  color: "",               ring: "ring-neon-purple/50" },
  { name: "Roblox",      icon: RobloxIcon,      color: "text-white",     ring: "ring-neon-pink/50" },
  { name: "PUBG Mobile", icon: PUBGIcon,        color: "",               ring: "ring-[#c89020]/50" },
  { name: "Free Fire",   icon: FreeFireIcon,    color: "",               ring: "ring-neon-pink/50" },
];

const countryList: { code: Country; name: string; flag: React.FC<{ className?: string }> }[] = [
  { code: "KE", name: "Kenya",        flag: KenyaFlag },
  { code: "TZ", name: "Tanzania",     flag: TanzaniaFlag },
  { code: "ZA", name: "South Africa", flag: SouthAfricaFlag },
];

const paymentOptions = [
  { name: "M-Pesa",       icon: Smartphone },
  { name: "Mobile Money", icon: Wallet },
  { name: "Cards",        icon: CreditCard },
];

type SortKey = "popular" | "newest" | "asc" | "desc";
const sortOptions: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Popular" },
  { key: "newest",  label: "Newest" },
  { key: "asc",     label: "Price: Low to High" },
  { key: "desc",    label: "Price: High to Low" },
];

const PRICE_MIN = 1;
const PRICE_MAX = 100;

const platformIconMap: Record<Platform, React.FC<{ className?: string; size?: number }>> = {
  PlayStation: PlayStationIcon,
  Xbox: XboxIcon,
  Steam: SteamIcon,
  "Google Play": GooglePlayIcon,
  Roblox: RobloxIcon,
  "PUBG Mobile": PUBGIcon,
  "Free Fire": FreeFireIcon,
};

function generateCode() {
  const chunk = () =>
    Math.random().toString(36).slice(2, 6).toUpperCase().replace(/[^A-Z0-9]/g, "X");
  return `${chunk()}-${chunk()}-${chunk()}-${chunk()}`;
}

export default function VouchersBrowse() {
  const [search, setSearch] = useState("");
  const [activeSort, setActiveSort] = useState<SortKey>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState<Country[]>(["KE", "TZ", "ZA"]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(
    platformList.map((p) => p.name)
  );
  const [selectedPayments, setSelectedPayments] = useState<string[]>(
    paymentOptions.map((p) => p.name)
  );
  const [priceMax, setPriceMax] = useState(PRICE_MAX);
  const [instantOnly, setInstantOnly] = useState(true);
  const [openSections, setOpenSections] = useState({
    country: true,
    platform: true,
    payment: true,
    price: true,
    availability: true,
  });
  const cart = useCart();
  const cartItems = cart.items;
  const addToCart = cart.add;
  const toast = cart.lastAdded;

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"pay" | "verify" | "delivered">("pay");
  const [payMethod, setPayMethod] = useState("M-Pesa");

  // auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => cart.dismissLastAdded(), 2200);
    return () => clearTimeout(t);
  }, [toast, cart]);

  // checkout flow auto-advance
  useEffect(() => {
    if (!checkoutOpen) return;
    if (checkoutStep === "verify") {
      const t = setTimeout(() => setCheckoutStep("delivered"), 1800);
      return () => clearTimeout(t);
    }
  }, [checkoutOpen, checkoutStep]);

  const openCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep("pay");
    setCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    if (checkoutStep === "delivered") {
      cart.clear();
    }
  };

  useEffect(() => {
    if (filterOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [filterOpen]);

  useEffect(() => {
    if (!filterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filterOpen]);

  // Filter + sort logic
  const filtered = useMemo(() => {
    const list = vouchers.filter((v) => {
      if (!selectedPlatforms.includes(v.platform)) return false;
      if (!v.countries.some((c) => selectedCountries.includes(c))) return false;
      if (v.price > priceMax) return false;
      if (search) {
        const hay = `${v.platform} ${v.subtitle} ${v.amount} ${v.badge}`.toLowerCase();
        if (!hay.includes(search.toLowerCase())) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (activeSort === "popular") {
      sorted.sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    } else if (activeSort === "newest") {
      sorted.sort((a, b) => Number(!!b.newest) - Number(!!a.newest));
    } else if (activeSort === "asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (activeSort === "desc") {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [search, selectedPlatforms, selectedCountries, priceMax, activeSort]);

  const toggle = <T,>(arr: T[], v: T): T[] =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  const { subtotal, serviceFee, total, count: cartCount } = cart;

  const allPlatforms = platformList.map((p) => p.name);
  const allCountries = countryList.map((c) => c.code);

  const resetFilters = () => {
    setSelectedCountries(allCountries);
    setSelectedPlatforms(allPlatforms);
    setSelectedPayments(paymentOptions.map((p) => p.name));
    setSearch("");
    setPriceMax(PRICE_MAX);
    setInstantOnly(true);
  };

  // Active filter chips (only show non-default values)
  const activeChips: { key: string; label: React.ReactNode; onRemove: () => void }[] = [];
  if (search.trim()) {
    activeChips.push({
      key: `search`,
      label: <>Search: <span className="text-white">{search}</span></>,
      onRemove: () => setSearch(""),
    });
  }
  if (selectedPlatforms.length !== allPlatforms.length) {
    selectedPlatforms.forEach((p) => {
      activeChips.push({
        key: `p-${p}`,
        label: p,
        onRemove: () => setSelectedPlatforms((prev) => prev.filter((x) => x !== p)),
      });
    });
  }
  if (selectedCountries.length !== allCountries.length) {
    selectedCountries.forEach((c) => {
      const meta = countryList.find((x) => x.code === c);
      activeChips.push({
        key: `c-${c}`,
        label: meta?.name ?? c,
        onRemove: () => setSelectedCountries((prev) => prev.filter((x) => x !== c)),
      });
    });
  }
  if (priceMax !== PRICE_MAX) {
    activeChips.push({
      key: `pmax`,
      label: <>Up to ${priceMax}</>,
      onRemove: () => setPriceMax(PRICE_MAX),
    });
  }

  return (
    <section className="pt-32 pb-20 min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:pr-[376px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight">
            Browse Gaming <span className="gradient-text">Vouchers</span>
          </h1>
          <p className="mt-2 text-white/65">
            Choose your platform, country, and amount. Instant delivery after verified payment.
          </p>
        </motion.div>

        {/* Top toolbar: Filters button + Search + reset */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-4 flex flex-col lg:flex-row gap-3"
        >
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="glass shine inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 hover:border-neon-purple/50 text-sm font-medium text-white min-w-[140px] relative"
          >
            <SlidersHorizontal size={16} className="text-neon-purple" />
            Filters
            {activeChips.length > 0 && (
              <span className="ml-1 inline-flex items-center justify-center min-w-[20px] h-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-[10px] font-bold text-white px-1.5">
                {activeChips.length}
              </span>
            )}
          </button>

          <div className="flex-1 flex items-center gap-2 glass rounded-xl px-4 py-3 border border-white/10 focus-within:border-neon-purple/50 transition">
            <Search size={17} className="text-white/50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vouchers, games or platforms..."
              className="bg-transparent flex-1 text-sm text-white placeholder:text-white/40 outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-white/40 hover:text-white transition"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="glass inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 hover:border-white/30 text-sm text-white/85"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </motion.div>

        {/* Platform quick-filter chip bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mb-4 flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin"
        >
          {(() => {
            const allActive = selectedPlatforms.length === allPlatforms.length;
            return (
              <button
                onClick={() => setSelectedPlatforms(allPlatforms)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                  allActive
                    ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white border-transparent shadow-glow"
                    : "glass border-white/10 text-white/70 hover:text-white hover:border-white/30"
                }`}
              >
                <Sparkles size={12} />
                All
                <span className="ml-1 text-[10px] opacity-80">{vouchers.length}</span>
              </button>
            );
          })()}

          {platformList.map((p) => {
            const active =
              selectedPlatforms.length === 1 && selectedPlatforms[0] === p.name;
            return (
              <button
                key={p.name}
                onClick={() =>
                  active
                    ? setSelectedPlatforms(allPlatforms)
                    : setSelectedPlatforms([p.name])
                }
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                  active
                    ? `glass-strong text-white border-white/40 ring-2 ${p.ring}`
                    : "glass border-white/10 text-white/75 hover:text-white hover:border-white/30"
                }`}
              >
                <p.icon size={13} className={p.color} />
                {p.name}
                <span className="text-[10px] opacity-70">{platformCount(p.name)}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Active filter chips */}
        <AnimatePresence>
          {activeChips.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 flex flex-wrap items-center gap-2"
            >
              <span className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">
                Active:
              </span>
              {activeChips.map((chip) => (
                <motion.button
                  key={chip.key}
                  layout
                  onClick={chip.onRemove}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-neon-purple/30 text-xs text-white/85 hover:border-neon-pink/60 hover:text-white transition"
                >
                  {chip.label}
                  <X size={11} className="text-white/50 group-hover:text-neon-pink transition" />
                </motion.button>
              ))}
              <button
                onClick={resetFilters}
                className="ml-1 text-[11px] text-neon-blue hover:text-neon-cyan transition"
              >
                Clear all
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="min-w-0"
          >
            {/* Sort bar */}
            <div className="glass-strong rounded-2xl border border-white/10 px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-white/70">
                Showing <span className="text-white font-semibold">{filtered.length}</span> of{" "}
                <span className="text-white/50">{vouchers.length}</span> vouchers
              </p>

              <div className="flex items-center gap-1 flex-wrap">
                {sortOptions.map((opt, i) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setActiveSort(opt.key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition ${
                      activeSort === opt.key
                        ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-glow"
                        : "text-white/65 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {opt.key === "popular" && <Sparkles size={12} />}
                    {opt.key === "newest"  && <TrendingUp size={12} />}
                    {(opt.key === "asc" || opt.key === "desc") && <ArrowUpDown size={12} />}
                    {opt.label}
                  </button>
                ))}

                <div className="ml-2 flex items-center gap-1 glass rounded-lg p-1 border border-white/10">
                  <button
                    onClick={() => setView("grid")}
                    className={`p-1.5 rounded ${view === "grid" ? "bg-white/10 text-white" : "text-white/50"}`}
                    aria-label="Grid"
                  >
                    <Grid3x3 size={14} />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`p-1.5 rounded ${view === "list" ? "bg-white/10 text-white" : "text-white/50"}`}
                    aria-label="List"
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Cards grid */}
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-4"
                  : "grid grid-cols-1 gap-3"
              }
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((v, i) => (
                  <motion.div
                    key={v.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: (i % 8) * 0.03 }}
                  >
                    <VoucherCard
                      voucher={v}
                      index={i}
                      onAdd={addToCart}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filtered.length === 0 && (
              <div className="glass rounded-2xl p-12 text-center border border-white/10">
                <p className="text-white/65">No vouchers match your filters.</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 btn-neon shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
                >
                  <RotateCcw size={14} /> Reset filters
                </button>
              </div>
            )}
          </motion.div>

          {/* RIGHT: CART PANEL */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-6 lg:mt-0 lg:fixed lg:top-28 lg:right-4 xl:right-8 lg:w-[340px] lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto space-y-5 z-30"
          >
            <div className="glass-strong rounded-2xl p-5 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-white">
                  Your Cart ({cartCount})
                </h3>
                {cartItems.length > 0 && (
                  <button
                    onClick={() => cart.clear()}
                    className="text-xs text-white/50 hover:text-neon-pink transition"
                  >
                    Clear
                  </button>
                )}
              </div>

              {cartItems.length === 0 ? (
                <div className="glass rounded-xl p-6 border border-white/10 mb-4 text-center">
                  <ShoppingBag size={28} className="text-white/30 mx-auto mb-2" />
                  <p className="text-sm text-white/60">Your cart is empty</p>
                  <p className="text-[11px] text-white/40 mt-1">
                    Tap "Add to Cart" on any voucher above.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 mb-4 max-h-[280px] overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {cartItems.map((item) => {
                      const Icon = platformIconMap[item.voucher.platform];
                      const lineTotal = item.voucher.price * item.qty;
                      return (
                        <motion.div
                          key={item.voucher.id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 20, scale: 0.95 }}
                          transition={{ duration: 0.25 }}
                          className="glass rounded-xl p-3 border border-white/10"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.voucher.accent} flex items-center justify-center shrink-0`}
                            >
                              {Icon && <Icon size={22} className="text-white" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white truncate">
                                {item.voucher.platform} {item.voucher.amount}
                              </p>
                              <p className="text-[11px] text-white/55">
                                {item.voucher.subtitle}
                              </p>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="flex items-center gap-1 bg-white/5 rounded-md">
                                  <button
                                    onClick={() => cart.decrement(item.voucher.id)}
                                    className="w-6 h-6 flex items-center justify-center text-white/70 hover:text-white"
                                    aria-label="Decrease"
                                  >
                                    <Minus size={12} />
                                  </button>
                                  <span className="text-xs font-semibold text-white w-5 text-center">
                                    {item.qty}
                                  </span>
                                  <button
                                    onClick={() => cart.increment(item.voucher.id)}
                                    className="w-6 h-6 flex items-center justify-center text-white/70 hover:text-white"
                                    aria-label="Increase"
                                  >
                                    <Plus size={12} />
                                  </button>
                                </div>
                                <span className="text-sm font-bold text-white">
                                  ${lineTotal.toFixed(2)}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => cart.remove(item.voucher.id)}
                              className="text-white/40 hover:text-neon-pink transition shrink-0"
                              aria-label="Remove"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}

              <div className="space-y-2 text-sm pb-4 border-b border-white/10">
                <div className="flex justify-between text-white/70">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span className="flex items-center gap-1">
                    Service Fee <span className="text-white/30">(i)</span>
                  </span>
                  <span className="font-semibold text-white">${serviceFee.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 mb-4">
                <span className="font-display font-bold text-white">Total</span>
                <span className="font-display font-black text-2xl text-white">
                  ${total.toFixed(2)}
                </span>
              </div>

              <div className="glass rounded-xl p-3 border border-neon-green/20 mb-3 flex items-start gap-2">
                <ShieldCheck size={16} className="text-neon-green shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-neon-green">Verified payments only</p>
                  <p className="text-[10px] text-white/55">
                    Your payment is secure and encrypted.
                  </p>
                </div>
              </div>

              <motion.button
                onClick={openCheckout}
                disabled={cartItems.length === 0}
                whileHover={cartItems.length > 0 ? { scale: 1.02 } : undefined}
                whileTap={cartItems.length > 0 ? { scale: 0.98 } : undefined}
                className={`btn-neon shine w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white ${
                  cartItems.length === 0 ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <Lock size={15} />
                Checkout Securely
              </motion.button>
              <p className="mt-2 text-[10px] text-white/45 text-center">
                ⓘ Instant delivery after verified payment
              </p>
            </div>

            <div className="glass-strong rounded-2xl p-5 border border-white/10">
              <h4 className="font-display font-bold text-white flex items-center gap-2 mb-3">
                <ShieldCheck size={16} className="text-neon-blue" />
                We've got you covered
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                {[
                  "100% Verified Payments",
                  "Instant On-screen Delivery",
                  "SMS delivery to your phone",
                  "Backup stock available",
                  "Secure encrypted storage",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-neon-green shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>

        {/* Bottom trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 glass-strong rounded-2xl p-5 border border-white/10 grid grid-cols-2 md:grid-cols-5 gap-5"
        >
          {[
            { icon: ShieldCheck, label: "Verified payments only", desc: "All payments are verified and secure", c: "text-neon-green" },
            { icon: Zap,         label: "Instant on-screen delivery", desc: "Receive your voucher instantly",  c: "text-neon-blue"  },
            { icon: Smartphone,  label: "SMS delivery",              desc: "Vouchers sent via SMS too",        c: "text-neon-cyan"  },
            { icon: Database,    label: "Backup stock available",    desc: "We've got you covered always",     c: "text-neon-purple"},
            { icon: Lock,        label: "Secure encrypted storage",  desc: "Your data and orders are safe",    c: "text-neon-pink"  },
          ].map((t) => (
            <div key={t.label} className="flex items-start gap-3">
              <t.icon size={20} className={`${t.c} shrink-0 mt-0.5`} />
              <div>
                <p className="text-sm font-semibold text-white">{t.label}</p>
                <p className="text-[11px] text-white/55">{t.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* OFFCANVAS FILTER */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Filter vouchers"
              className="fixed top-0 left-0 z-[61] h-full w-[88vw] max-w-[360px] glass-strong border-r border-white/10 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
                <h3 className="font-display font-bold text-white flex items-center gap-2">
                  <Sparkles size={16} className="text-neon-purple" />
                  Filter Vouchers
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={resetFilters}
                    className="text-xs text-neon-blue hover:text-neon-cyan transition"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white/75 hover:text-white hover:border-white/30 transition"
                    aria-label="Close filters"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-2">
                <FilterGroup
                  title="Country"
                  icon={Globe2}
                  open={openSections.country}
                  onToggle={() => setOpenSections((s) => ({ ...s, country: !s.country }))}
                >
                  {countryList.map((c) => {
                    const Flag = c.flag;
                    return (
                      <Checkbox
                        key={c.code}
                        checked={selectedCountries.includes(c.code)}
                        onChange={() => setSelectedCountries((p) => toggle(p, c.code))}
                        label={
                          <span className="flex items-center gap-2">
                            <Flag className="w-5 h-3.5 rounded-sm" />
                            {c.name}
                          </span>
                        }
                      />
                    );
                  })}
                </FilterGroup>

                <FilterGroup
                  title="Platform"
                  icon={Gamepad2}
                  open={openSections.platform}
                  onToggle={() => setOpenSections((s) => ({ ...s, platform: !s.platform }))}
                >
                  {platformList.map((p) => (
                    <Checkbox
                      key={p.name}
                      checked={selectedPlatforms.includes(p.name)}
                      onChange={() => setSelectedPlatforms((prev) => toggle(prev, p.name))}
                      label={
                        <span className="flex items-center justify-between w-full">
                          <span className="flex items-center gap-2">
                            <p.icon size={14} className={p.color} />
                            {p.name}
                          </span>
                          <span className="text-[10px] text-white/40">
                            {platformCount(p.name)}
                          </span>
                        </span>
                      }
                    />
                  ))}
                </FilterGroup>

                <FilterGroup
                  title="Payment Options"
                  icon={CreditCard}
                  open={openSections.payment}
                  onToggle={() => setOpenSections((s) => ({ ...s, payment: !s.payment }))}
                >
                  {paymentOptions.map((p) => (
                    <Checkbox
                      key={p.name}
                      checked={selectedPayments.includes(p.name)}
                      onChange={() => setSelectedPayments((prev) => toggle(prev, p.name))}
                      label={
                        <span className="flex items-center gap-2">
                          <p.icon size={14} className="text-white/70" />
                          {p.name}
                        </span>
                      }
                    />
                  ))}
                </FilterGroup>

                <FilterGroup
                  title="Price / Denomination"
                  icon={Clock}
                  open={openSections.price}
                  onToggle={() => setOpenSections((s) => ({ ...s, price: !s.price }))}
                >
                  <div className="flex justify-between text-xs text-white/65 mb-2">
                    <span>${PRICE_MIN}</span>
                    <span className="text-white font-semibold">Up to ${priceMax}</span>
                    <span>${PRICE_MAX}</span>
                  </div>
                  <input
                    type="range"
                    min={PRICE_MIN}
                    max={PRICE_MAX}
                    value={priceMax}
                    onChange={(e) => setPriceMax(parseInt(e.target.value))}
                    className="w-full accent-neon-purple"
                  />
                </FilterGroup>

                <FilterGroup
                  title="Availability"
                  icon={Database}
                  open={openSections.availability}
                  onToggle={() => setOpenSections((s) => ({ ...s, availability: !s.availability }))}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/85">Instant Delivery Only</span>
                    <button
                      onClick={() => setInstantOnly((v) => !v)}
                      className={`relative w-10 h-5 rounded-full transition ${
                        instantOnly ? "bg-gradient-to-r from-neon-blue to-neon-purple" : "bg-white/15"
                      }`}
                      aria-label="Toggle instant delivery"
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                          instantOnly ? "left-5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </FilterGroup>
              </div>

              <div className="px-5 py-4 border-t border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="btn-neon shine w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white"
                >
                  Show {filtered.length} vouchers
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* TOAST: Added to cart */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] glass-strong border border-neon-green/40 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl max-w-[92vw]"
          >
            <div className="w-9 h-9 rounded-lg bg-neon-green/15 flex items-center justify-center text-neon-green shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                Added to cart
              </p>
              <p className="text-[11px] text-white/65 truncate">
                {toast.voucher.platform} {toast.voucher.amount} · $
                {toast.voucher.price.toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => cart.dismissLastAdded()}
              className="text-white/40 hover:text-white transition"
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        open={checkoutOpen}
        step={checkoutStep}
        payMethod={payMethod}
        setPayMethod={setPayMethod}
        items={cartItems}
        subtotal={subtotal}
        serviceFee={serviceFee}
        total={total}
        onPay={() => setCheckoutStep("verify")}
        onClose={closeCheckout}
      />
    </section>
  );
}

function CheckoutModal({
  open,
  step,
  payMethod,
  setPayMethod,
  items,
  subtotal,
  serviceFee,
  total,
  onPay,
  onClose,
}: {
  open: boolean;
  step: "pay" | "verify" | "delivered";
  payMethod: string;
  setPayMethod: (m: string) => void;
  items: { voucher: Voucher; qty: number }[];
  subtotal: number;
  serviceFee: number;
  total: number;
  onPay: () => void;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");

  // Generate a fresh code each time we land on the delivered step.
  useEffect(() => {
    if (step === "delivered") setVoucherCode(generateCode());
    if (step !== "delivered") setCopied(false);
  }, [step]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  // Esc closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(voucherCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[71] flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-[480px] glass-strong rounded-3xl border border-white/10 overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-neon-purple/30 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-neon-blue/30 blur-3xl pointer-events-none" />

              {/* Header / Stepper */}
              <div className="relative flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <Lock size={14} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-white">
                    Secure Checkout
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white/75 hover:text-white hover:border-white/30 transition"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Stepper indicator */}
              <div className="relative flex items-center justify-between px-6 py-4 border-b border-white/10">
                {(["pay", "verify", "delivered"] as const).map((s, i, arr) => {
                  const stepIndex = arr.indexOf(step);
                  const active = i === stepIndex;
                  const done = i < stepIndex;
                  return (
                    <div key={s} className="flex items-center flex-1 last:flex-none">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition ${
                            done
                              ? "bg-neon-green text-bg-900"
                              : active
                              ? "bg-gradient-to-br from-neon-blue to-neon-purple text-white shadow-glow"
                              : "bg-white/8 text-white/40"
                          }`}
                        >
                          {done ? <Check size={13} strokeWidth={3} /> : i + 1}
                        </div>
                        <span
                          className={`text-[11px] font-semibold tracking-wide hidden sm:inline ${
                            active ? "text-white" : done ? "text-neon-green" : "text-white/40"
                          }`}
                        >
                          {s === "pay" ? "Payment" : s === "verify" ? "Verifying" : "Delivered"}
                        </span>
                      </div>
                      {i < arr.length - 1 && (
                        <div
                          className={`flex-1 h-px mx-3 ${
                            i < stepIndex ? "bg-neon-green/60" : "bg-white/10"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Body */}
              <div className="relative px-6 py-5 max-h-[60vh] overflow-y-auto">
                <AnimatePresence mode="wait">
                  {step === "pay" && (
                    <motion.div
                      key="pay"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-xs uppercase tracking-wider text-white/45 font-semibold mb-2">
                        Order Summary
                      </p>
                      <div className="space-y-2 mb-5 max-h-[160px] overflow-y-auto pr-1">
                        {items.map((it) => {
                          const Icon = platformIconMap[it.voucher.platform];
                          return (
                            <div
                              key={it.voucher.id}
                              className="glass rounded-lg p-3 border border-white/10 flex items-center gap-3"
                            >
                              <div
                                className={`w-9 h-9 rounded-lg bg-gradient-to-br ${it.voucher.accent} flex items-center justify-center shrink-0`}
                              >
                                {Icon && <Icon size={18} className="text-white" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white truncate">
                                  {it.voucher.platform} {it.voucher.amount}
                                </p>
                                <p className="text-[11px] text-white/55">
                                  Qty {it.qty} · ${it.voucher.price.toFixed(2)} each
                                </p>
                              </div>
                              <span className="text-sm font-bold text-white">
                                ${(it.voucher.price * it.qty).toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <p className="text-xs uppercase tracking-wider text-white/45 font-semibold mb-2">
                        Payment Method
                      </p>
                      <div className="grid grid-cols-3 gap-2 mb-5">
                        {[
                          { name: "M-Pesa",       icon: Smartphone },
                          { name: "Mobile Money", icon: Wallet },
                          { name: "Card",         icon: CreditCard },
                        ].map((m) => (
                          <button
                            key={m.name}
                            onClick={() => setPayMethod(m.name)}
                            className={`relative py-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                              payMethod === m.name
                                ? "border-neon-purple/60 bg-gradient-to-br from-neon-blue/15 to-neon-purple/15 text-white shadow-glow"
                                : "border-white/10 glass text-white/70 hover:text-white hover:border-white/30"
                            }`}
                          >
                            <m.icon size={18} />
                            {m.name}
                            {payMethod === m.name && (
                              <span className="absolute top-1.5 right-1.5 text-neon-green">
                                <CheckCircle2 size={12} />
                              </span>
                            )}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-2 text-sm pt-4 border-t border-white/10">
                        <div className="flex justify-between text-white/70">
                          <span>Subtotal</span>
                          <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-white/70">
                          <span>Service fee</span>
                          <span className="text-white font-semibold">${serviceFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2">
                          <span className="font-display font-bold text-white">Total</span>
                          <span className="font-display font-black text-2xl gradient-text">
                            ${total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === "verify" && (
                    <motion.div
                      key="verify"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="py-10 flex flex-col items-center justify-center text-center"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center mb-5 shadow-glow"
                      >
                        <Loader2 size={28} className="text-white" />
                      </motion.div>
                      <h4 className="font-display font-bold text-white text-lg">
                        Verifying payment...
                      </h4>
                      <p className="mt-1 text-sm text-white/65 max-w-xs">
                        Confirming your {payMethod} transaction with the supplier. This
                        usually takes a few seconds.
                      </p>
                      <div className="mt-6 w-full max-w-[240px] h-1.5 rounded-full bg-white/8 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 1.8, ease: "easeInOut" }}
                          className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === "delivered" && (
                    <motion.div
                      key="delivered"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center mb-5">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                          className="inline-flex w-16 h-16 rounded-full bg-neon-green/15 border border-neon-green/40 items-center justify-center mb-3"
                        >
                          <PartyPopper size={28} className="text-neon-green" />
                        </motion.div>
                        <h4 className="font-display font-bold text-white text-xl">
                          Voucher Delivered!
                        </h4>
                        <p className="mt-1 text-sm text-white/65">
                          Your code is below and a copy was sent via SMS + email.
                        </p>
                      </div>

                      <div className="glass rounded-xl p-4 border border-neon-green/30 flex items-center justify-between gap-3">
                        <p className="font-mono text-base tracking-wider text-white">
                          {voucherCode}
                        </p>
                        <button
                          onClick={copy}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                            copied
                              ? "bg-neon-green/20 text-neon-green border border-neon-green/40"
                              : "bg-white/10 text-white hover:bg-white/15 border border-white/15"
                          }`}
                        >
                          {copied ? <Check size={13} /> : <Copy size={13} />}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>

                      <ul className="mt-5 space-y-2 text-sm">
                        {[
                          "Receipt sent to your email",
                          "Backup copy stored in your account",
                          "SMS delivered to your phone",
                        ].map((t) => (
                          <li key={t} className="flex items-center gap-2 text-white/75">
                            <CheckCircle2 size={14} className="text-neon-green" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="relative px-6 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                {step === "pay" && (
                  <>
                    <div className="text-[11px] text-white/55 flex items-center gap-1.5">
                      <ShieldCheck size={13} className="text-neon-green" />
                      Encrypted & PCI compliant
                    </div>
                    <motion.button
                      onClick={onPay}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-neon shine inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white"
                    >
                      <Lock size={15} />
                      Pay ${total.toFixed(2)}
                    </motion.button>
                  </>
                )}
                {step === "verify" && (
                  <p className="w-full text-center text-[12px] text-white/45">
                    Please don't close this window...
                  </p>
                )}
                {step === "delivered" && (
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-neon shine w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white"
                  >
                    <CheckCircle2 size={15} />
                    Done
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


function FilterGroup({
  title,
  icon: Icon,
  open,
  onToggle,
  children,
}: {
  title: string;
  icon: React.ElementType;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="py-3 border-b border-white/5 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left mb-3"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-white">
          <Icon size={14} className="text-neon-blue" />
          {title}
        </span>
        <ChevronDown
          size={14}
          className={`text-white/50 transition-transform ${open ? "" : "-rotate-90"}`}
        />
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <span
        className={`w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0 ${
          checked
            ? "bg-gradient-to-br from-neon-blue to-neon-purple border-neon-purple"
            : "bg-white/5 border-white/20 group-hover:border-white/40"
        }`}
        onClick={onChange}
      >
        {checked && <CheckCircle2 size={10} className="text-white" />}
      </span>
      <span
        onClick={onChange}
        className="flex-1 text-[13px] text-white/80 group-hover:text-white transition select-none"
      >
        {label}
      </span>
    </label>
  );
}
