"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  TreePine,
  Wheat,
  Scale,
  Megaphone,
  HeartHandshake,
  GraduationCap,
  Droplets,
  PiggyBank,
  Music,
  Landmark,
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/SectionWrapper";

/* ─── 4 Featured Activities (with photos) ─── */
const featuredActivities = [
  {
    icon: Wheat,
    title: "Agricultural Improvement",
    desc: "Training farmers in sustainable practices, improved seeds, and post-harvest handling for food security across Kyarumba and beyond.",
    image: "/images/activity-agriculture.jpeg",
    accent: "#f59e0b",
    span: "md:col-span-2 lg:col-span-1",
    tall: true,
  },
  {
    icon: Droplets,
    title: "Water & Health Systems",
    desc: "Promoting clean water access, sanitation infrastructure, and community health education for disease prevention in rural communities.",
    image: "/images/ChatGPT Image Jul 28, 2026, 10_20_13 PM.png",
    accent: "#06b6d4",
    span: "md:col-span-2 lg:col-span-1",
    tall: true,
  },
  {
    icon: Music,
    title: "Music, Dance & Drama",
    desc: "Using performing arts to educate, preserve Bakonzo culture, and build social cohesion among youth and elders alike.",
    image: "/images/FmCmuJWXkAI_ht0 (1).jpg",
    accent: "#a855f7",
    span: "md:col-span-2 lg:col-span-1",
    tall: true,
  },
  {
    icon: Landmark,
    title: "Cultural Promotion",
    desc: "Celebrating and preserving Bakonzo heritage, traditions, indigenous knowledge systems, and oral history for future generations.",
    image: "/images/culture.jpg",
    accent: "#14b8a6",
    span: "md:col-span-2 lg:col-span-1",
    tall: true,
  },
];

/* ─── 6 Listed Activities (icons only) ─── */
const listedActivities = [
  {
    icon: TreePine,
    title: "Environmental Conservation",
    desc: "Protecting forests, restoring degraded land, and promoting biodiversity.",
    accent: "#10b981",
  },
  {
    icon: Scale,
    title: "Gender Equity",
    desc: "Campaigning for equal rights and economic empowerment for women.",
    accent: "#f43f5e",
  },
  {
    icon: Megaphone,
    title: "Lobbying & Advocacy",
    desc: "Representing community interests to government and partners.",
    accent: "#3b82f6",
  },
  {
    icon: HeartHandshake,
    title: "Human Rights Promotion",
    desc: "Defending dignity and rights of all community members.",
    accent: "#8b5cf6",
  },
  {
    icon: GraduationCap,
    title: "Vocational Skills Education",
    desc: "Equipping youth with practical skills for self-employment.",
    accent: "#f97316",
  },
  {
    icon: PiggyBank,
    title: "Savings & Credit Scheme",
    desc: "Building financial resilience through community savings groups.",
    accent: "#22c55e",
  },
];

/* ─── Floating Particle ─── */
function Particle({ delay, x, size, duration, color = "bg-earth-gold" }: { delay: number; x: string; size: number; duration: number; color?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full ${color}/10 blur-sm`}
      style={{ width: size, height: size, left: x, top: "100%" }}
      animate={{ y: [0, -1400], opacity: [0, 0.4, 0], x: [0, Math.random() * 60 - 30] }}
      transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

/* ─── Light Rail ─── */
function LightRail({ position, color, scrollProgress, offset }: { position: string; color: string; scrollProgress: any; offset: number }) {
  const y = useTransform(scrollProgress, [0, 1], ["0%", `${100 + offset}%`]);
  const opacity = useTransform(scrollProgress, [0, 0.3, 0.7, 1], [0, 0.6, 0.6, 0]);
  return (
    <motion.div
      className={`absolute top-0 w-[2px] h-56 ${color} blur-[2px] rounded-full`}
      style={{ left: position, y, opacity }}
    />
  );
}

/* ─── Featured Card (kimi.com style, large photo) ─── */
function FeaturedCard({ activity, index }: { activity: (typeof featuredActivities)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative ${activity.span} rounded-3xl overflow-hidden cursor-pointer`}
      style={{ minHeight: "520px" }}
    >
      {/* Full-bleed Background Image */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: isHovered ? 1.06 : 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${activity.image}')` }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: isHovered
              ? `linear-gradient(to top, rgba(10,28,21,0.92) 0%, rgba(10,28,21,0.5) 45%, rgba(10,28,21,0.2) 100%)`
              : `linear-gradient(to top, rgba(10,28,21,0.85) 0%, rgba(10,28,21,0.35) 50%, rgba(10,28,21,0.1) 100%)`,
          }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>

      {/* Accent glow from bottom on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 100%, ${activity.accent}18, transparent 70%)`,
        }}
      />

      {/* Top-right arrow */}
      <motion.div
        className="absolute top-6 right-6 z-20"
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8, rotate: isHovered ? 0 : -45 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-xl border border-white/20"
          style={{ backgroundColor: `${activity.accent}25` }}
        >
          <ArrowUpRight className="h-5 w-5 text-white" />
        </div>
      </motion.div>

      {/* Bottom Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-9 z-10">
        {/* Number badge */}
        <motion.div
          className="mb-4"
          animate={{ y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-xs font-bold backdrop-blur-md border border-white/15"
            style={{ backgroundColor: `${activity.accent}30`, color: activity.accent }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </motion.div>

        {/* Icon */}
        <motion.div
          className="mb-4"
          animate={{ y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-xl border border-white/15"
            style={{ backgroundColor: `${activity.accent}25` }}
          >
            <activity.icon className="h-5 w-5 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h3
          className="font-display text-2xl md:text-3xl font-bold text-white mb-3 leading-tight"
          animate={{ y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
        >
          {activity.title}
        </motion.h3>

        {/* Description — expands on hover */}
        <motion.div
          initial={false}
          animate={{ height: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-sm">
            {activity.desc}
          </p>
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          className="mt-5 h-[2px] rounded-full"
          style={{ backgroundColor: activity.accent }}
          animate={{ width: isHovered ? "50%" : "0%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Border + shadow on hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        animate={{
          boxShadow: isHovered
            ? `inset 0 0 0 1px ${activity.accent}50, 0 25px 70px -15px ${activity.accent}25`
            : `inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 0 0 transparent`,
        }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

/* ─── Listed Activity Row ─── */
function ListedRow({ activity, index }: { activity: (typeof listedActivities)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ x: 6, scale: 1.01 }}
      className="group relative flex items-center gap-5 p-5 md:p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/[0.12] transition-all cursor-default"
    >
      {/* Left accent bar */}
      <motion.div
        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
        style={{ backgroundColor: activity.accent }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
      />

      {/* Icon */}
      <div
        className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-2xl flex-shrink-0 border border-white/10 transition-colors duration-300"
        style={{ backgroundColor: `${activity.accent}12` }}
      >
        <activity.icon className="h-5 w-5 md:h-6 md:w-6" style={{ color: activity.accent }} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <h4 className="font-display text-base md:text-lg font-bold text-cream group-hover:text-white transition-colors">
          {activity.title}
        </h4>
        <p className="text-sm text-cream/40 mt-0.5 leading-relaxed">
          {activity.desc}
        </p>
      </div>

      {/* Arrow */}
      <ChevronRight
        className="h-5 w-5 text-cream/20 group-hover:text-cream/60 group-hover:translate-x-1 transition-all flex-shrink-0"
      />
    </motion.div>
  );
}

/* ─── Main Component ─── */
export default function Activities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="activities"
      ref={containerRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* ════════════════════════════════════════
          AMBIENT BACKGROUND
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1c15] via-[#0d2820] to-[#0a1c15]" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-emerald-600/8 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8%] right-[-5%] w-[450px] h-[450px] rounded-full bg-earth-gold/6 blur-[100px]"
        animate={{ x: [0, -20, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] right-[30%] w-[250px] h-[250px] rounded-full bg-teal-500/5 blur-[70px]"
        animate={{ scale: [1, 1.18, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle noise */}
      <div
        className="absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <Particle
            key={i}
            delay={i * 1.6}
            x={`${Math.random() * 100}%`}
            size={Math.random() * 5 + 2}
            duration={Math.random() * 12 + 14}
            color={i % 2 === 0 ? "bg-earth-gold" : "bg-emerald-400"}
          />
        ))}
      </div>

      {/* ════════════════════════════════════════
          LIGHTING RAILS
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <LightRail position="8%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={0} />
        <LightRail position="24%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={55} />
        <LightRail position="48%" color="bg-teal-400/18" scrollProgress={smoothProgress} offset={110} />
        <LightRail position="72%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={165} />
        <LightRail position="92%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={220} />
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-earth-gold/12 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["12%", "88%"]) }}
        />
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["38%", "62%"]) }}
        />
      </div>

      {/* ════════════════════════════════════════
          CONTENT
         ════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-20">
          <FadeIn>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-2 mb-6"
            >
              <Sparkles className="h-4 w-4 text-earth-gold" />
              <span className="text-sm font-medium text-cream/80 tracking-wide">
                Our Work
              </span>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-[1.1]">
              What We <span className="bg-gradient-to-r from-earth-gold via-amber-300 to-earth-gold bg-clip-text text-transparent">Do</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-2xl text-cream/50 text-lg md:text-xl leading-relaxed">
              From the mountains to the marketplace, we implement programs designed
              to transform lives and protect our natural heritage.
            </p>
          </FadeIn>
        </div>

        {/* ════════════════════════════════════════
            FEATURED ACTIVITIES (4 photo cards)
           ════════════════════════════════════════ */}
        <div className="mb-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-10">
              <Leaf className="h-5 w-5 text-earth-gold" />
              <h3 className="font-display text-xl font-bold text-cream/80">
                Featured Programs
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7 mb-24">
          {featuredActivities.map((activity, index) => (
            <FeaturedCard key={activity.title} activity={activity} index={index} />
          ))}
        </div>

        {/* ════════════════════════════════════════
            OTHER ACTIVITIES (6 icon rows)
           ════════════════════════════════════════ */}
        <div className="mb-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-10">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                <TreePine className="h-4 w-4 text-earth-gold" />
              </div>
              <h3 className="font-display text-xl font-bold text-cream/80">
                More Activities
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {listedActivities.map((activity, index) => (
            <ListedRow key={activity.title} activity={activity} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.3}>
          <div className="mt-20 text-center">
            <motion.a
              href="#programs"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 text-cream hover:bg-white/10 transition-colors group"
            >
              <span className="font-medium">See Programs in Action</span>
              <ChevronRight className="h-4 w-4 text-earth-gold group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}