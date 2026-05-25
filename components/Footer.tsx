"use client";

import Link from "next/link";
import { Logo } from "./icons";

const sections: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Why GameVoucher Hub", href: "#why" },
      { label: "Browse Vouchers",     href: "/vouchers" },
      { label: "Pricing",             href: "#pricing" },
    ],
  },
  {
    title: "Privacy",
    links: [{ label: "Privacy Policy", href: "#privacy" }],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "#terms" },
      { label: "Terms of Use",     href: "#terms-of-use" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-14 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 text-sm text-white/65 leading-relaxed max-w-[260px]">
              Buy gaming vouchers instantly. Secure payments, on-screen + SMS
              delivery across Kenya, Tanzania and South Africa.
            </p>
          </div>

          {/* Link sections */}
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-display font-bold text-white text-sm mb-4">
                {s.title}
              </h4>
              <ul className="space-y-3">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/65 hover:text-white transition relative inline-block group"
                    >
                      {l.label}
                      <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-full transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom rule + copyright */}
        <div className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} GameVoucher Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
