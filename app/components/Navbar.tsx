"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Leaf, ChevronRight } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#home", label: "Home", tooltip: "Return to top" },
  { href: "#about", label: "About", tooltip: "Our story, vision & mission" },
  { href: "#activities", label: "Activities", tooltip: "10 core community programs" },
  { href: "#programs", label: "Programs", tooltip: "See our work in action" },
  { href: "#membership", label: "Membership", tooltip: "Join our community" },
  { href: "#partners", label: "Partners", tooltip: "Our allies & collaborators" },
  { href: "#donate", label: "Donate", tooltip: "Support our cause" },
  { href: "#volunteer", label: "Volunteer", tooltip: "Apply to join us" },
];

/* ─── Tooltip Component ─── */
function NavTooltip({ text, visible }: { text: string; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 z-[60] pointer-events-none"
        >
          <div className="relative px-4 py-2 rounded-xl bg-forest-deep/95 backdrop-blur-xl text-cream text-xs font-medium whitespace-nowrap shadow-2xl shadow-forest-deep/30 border border-white/10">
            {text}
            {/* Arrow */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-forest-deep/95 rotate-45 border-l border-t border-white/10" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Nav Link with Tooltip ─── */
function NavLink({
  link,
  active,
  onClick,
}: {
  link: (typeof navLinks)[0];
  active: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        href={link.href}
        onClick={(e) => onClick(e, link.href)}
        className="relative px-4 py-2.5 text-[15px] font-semibold tracking-wide transition-colors duration-300 rounded-lg group"
        style={{
          color: active ? "#0B3D2E" : "rgba(28,28,28,0.65)",
        }}
      >
        {/* Hover background glow */}
        <motion.div
          className="absolute inset-0 rounded-lg bg-forest-deep/[0.06]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
        />

        {/* Label */}
        <span className="relative z-10">{link.label}</span>

        {/* Animated underline — active */}
        {active && (
          <motion.div
            layoutId="activeNavIndicator"
            className="absolute -bottom-0.5 left-3 right-3 h-[3px] rounded-full"
            style={{
              background: "linear-gradient(90deg, #C9A227 0%, #2D8A6E 100%)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}

        {/* Hover underline — only when not active */}
        {!active && (
          <motion.div
            className="absolute -bottom-0.5 left-4 right-4 h-[2px] rounded-full bg-forest-moss/40"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ originX: 0.5 }}
          />
        )}
      </a>

      {/* Tooltip */}
      <NavTooltip text={link.tooltip} visible={hovered && !active} />
    </div>
  );
}

/* ─── Main Navbar ─── */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollY } = useScroll();

  /* Always stay visible – only update scrolled state + active section */
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 100);

    /* Active section detection */
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-1 left-0 right-0 z-50 px-4 sm:px-6"
      >
        <div
          className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-500 ${
            isScrolled
              ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(11,61,46,0.12)] border-white/40"
              : "bg-white/10 backdrop-blur-md border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
          }`}
        >
          <div className="flex h-[68px] items-center justify-between px-2 sm:px-4">
            {/* ── Logo ── */}
            <motion.a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-500 ${
                  isScrolled
                    ? "bg-forest-deep text-cream shadow-lg shadow-forest-deep/20"
                    : "bg-white/20 text-cream backdrop-blur-sm border border-white/30"
                }`}
              >
                <Leaf className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <span
                  className={`font-display text-[17px] font-bold leading-tight transition-colors duration-500 ${
                    isScrolled ? "text-forest-deep" : "text-cream"
                  }`}
                >
                  Rwenzori Action
                </span>
                <span
                  className={`block text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${
                    isScrolled ? "text-forest-moss" : "text-cream/70"
                  }`}
                >
                  Friends For Nature
                </span>
              </div>
            </motion.a>

            {/* ── Desktop Navigation ── */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  link={link}
                  active={activeSection === link.href.replace("#", "")}
                  onClick={handleNavClick}
                />
              ))}
            </nav>

            {/* ── CTA + Mobile Toggle ── */}
            <div className="flex items-center gap-3">
              <motion.a
                href="#donate"
                onClick={(e) => handleNavClick(e, "#donate")}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:inline-flex"
              >
                <Button
                  size="sm"
                  className="bg-earth-gold text-charcoal hover:bg-earth-gold/90 font-bold text-sm tracking-wide px-6 h-10 rounded-full shadow-lg shadow-earth-gold/20 transition-all"
                >
                  Donate Now
                </Button>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsMobileOpen(true)}
                className={`xl:hidden p-2.5 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? "text-forest-deep hover:bg-forest-deep/5"
                    : "text-cream hover:bg-white/10"
                }`}
              >
                <Menu className="h-6 w-6" strokeWidth={2.2} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ════════════════════════════════════════
          MOBILE DRAWER
         ════════════════════════════════════════ */}
      <Sheet isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)}>
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-stone/50">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-deep text-cream shadow-lg shadow-forest-deep/20">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold text-forest-deep block leading-tight">
                Rwenzori Action
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-moss">
                Friends For Nature
              </span>
            </div>
          </div>

          {/* Drawer Links */}
          <nav className="flex flex-col gap-1 flex-1">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-all ${
                    isActive
                      ? "bg-forest-deep text-cream shadow-md shadow-forest-deep/10"
                      : "text-charcoal hover:bg-stone/60"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      isActive ? "text-earth-gold" : "text-slate/40"
                    }`}
                  />
                </motion.a>
              );
            })}
          </nav>

          {/* Drawer Footer */}
          <div className="pt-6 border-t border-stone/50">
            <a href="#donate" onClick={(e) => handleNavClick(e, "#donate")}>
              <Button className="w-full bg-earth-gold text-charcoal hover:bg-earth-gold/90 font-bold h-12 rounded-xl shadow-lg shadow-earth-gold/20">
                Donate Now
              </Button>
            </a>
            <p className="text-center text-xs text-slate mt-4">
              Kyarumba, Kasese District — Uganda
            </p>
          </div>
        </div>
      </Sheet>
    </>
  );
}