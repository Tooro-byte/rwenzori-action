"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Heart,
  Wallet,
  ArrowRight,
  Gift,
  HandHeart,
  Banknote,
  TreePine,
  Droplets,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper, { FadeIn, StaggerContainer, StaggerItem } from "../components/SectionWrapper";

const impactAreas = [
  {
    icon: TreePine,
    title: "$25 — Seedling Package",
    desc: "Plants 10 indigenous tree seedlings to restore degraded hillsides.",
    color: "from-emerald-500/20 to-teal-500/20",
    iconBg: "bg-emerald-500/10 text-emerald-600",
    hoverBg: "group-hover:bg-emerald-600",
  },
  {
    icon: Droplets,
    title: "$50 — Clean Water Kit",
    desc: "Provides water protection materials for one community spring.",
    color: "from-cyan-500/20 to-blue-500/20",
    iconBg: "bg-cyan-500/10 text-cyan-600",
    hoverBg: "group-hover:bg-cyan-600",
  },
  {
    icon: GraduationCap,
    title: "$100 — Skills Training",
    desc: "Sponsors one youth through a vocational skills course.",
    color: "from-amber-500/20 to-orange-500/20",
    iconBg: "bg-amber-500/10 text-amber-600",
    hoverBg: "group-hover:bg-amber-600",
  },
  {
    icon: Heart,
    title: "$250 — Family Support",
    desc: "Supports a vulnerable family with agricultural inputs and health access.",
    color: "from-rose-500/20 to-pink-500/20",
    iconBg: "bg-rose-500/10 text-rose-600",
    hoverBg: "group-hover:bg-rose-600",
  },
];

const methods = [
  {
    icon: Banknote,
    title: "Bank Transfer",
    desc: "Deposit directly to our organizational account.",
    detail: "COMING SOON",
    accent: "border-emerald-200",
    iconColor: "text-emerald-600",
    bg: "bg-emerald-50/50",
  },
  {
    icon: Wallet,
    title: "Mobile Money",
    desc: "MTN Mobile Money and Airtel Money accepted.",
    detail: "MTN: +256 777 115 636",
    accent: "border-earth-gold/30",
    iconColor: "text-earth-gold",
    bg: "bg-earth-gold/5",
  },
  {
    icon: Gift,
    title: "In-Kind Donations",
    desc: "Tools, seeds, books, medical supplies, and equipment.",
    detail: "Warmly welcomed",
    accent: "border-forest-moss/30",
    iconColor: "text-forest-moss",
    bg: "bg-forest-moss/5",
  },
];

/* ─── Floating Particle ─── */
function Particle({ delay, x, size, duration }: { delay: number; x: string; size: number; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-earth-gold/20 blur-sm"
      style={{
        width: size,
        height: size,
        left: x,
        top: "100%",
      }}
      animate={{
        y: [0, -1200],
        opacity: [0, 0.6, 0],
        x: [0, Math.random() * 60 - 30],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    />
  );
}

/* ─── Light Rail ─── */
function LightRail({
  position,
  color,
  scrollProgress,
  offset,
}: {
  position: string;
  color: string;
  scrollProgress: any;
  offset: number;
}) {
  const y = useTransform(scrollProgress, [0, 1], ["0%", `${100 + offset}%`]);
  const opacity = useTransform(scrollProgress, [0, 0.3, 0.7, 1], [0, 0.8, 0.8, 0]);

  return (
    <motion.div
      className={`absolute top-0 w-[2px] h-64 ${color} blur-[2px] rounded-full`}
      style={{
        left: position,
        y,
        opacity,
      }}
    />
  );
}

/* ─── Main Component ─── */
export default function Donors() {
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

  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      id="donate"
      ref={containerRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* ════════════════════════════════════════
          AMBIENT BACKGROUND LAYERS
         ════════════════════════════════════════ */}

      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2e23] via-[#143d2f] to-[#0f2e23]" />

      {/* Animated mesh gradient orbs */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-600/10 blur-[120px]"
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-earth-gold/8 blur-[100px]"
        animate={{
          x: [0, -30, 0],
          y: [0, -20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-teal-500/8 blur-[80px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(201,162,39,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Particle
            key={i}
            delay={i * 1.5}
            x={`${Math.random() * 100}%`}
            size={Math.random() * 6 + 2}
            duration={Math.random() * 10 + 15}
          />
        ))}
      </div>

      {/* ════════════════════════════════════════
          LIGHTING RAILS (Scroll-linked)
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <LightRail position="10%" color="bg-emerald-400/30" scrollProgress={smoothProgress} offset={0} />
        <LightRail position="25%" color="bg-earth-gold/25" scrollProgress={smoothProgress} offset={50} />
        <LightRail position="50%" color="bg-teal-400/20" scrollProgress={smoothProgress} offset={100} />
        <LightRail position="75%" color="bg-earth-gold/25" scrollProgress={smoothProgress} offset={150} />
        <LightRail position="90%" color="bg-emerald-400/30" scrollProgress={smoothProgress} offset={200} />

        {/* Horizontal glow lines */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-earth-gold/20 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["10%", "90%"]) }}
        />
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/15 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["30%", "70%"]) }}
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
                Support Our Mission
              </span>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-[1.1]">
              Every Donation
              <br />
              <span className="bg-gradient-to-r from-earth-gold via-amber-300 to-earth-gold bg-clip-text text-transparent">
                Plants a Seed
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-2xl text-cream/60 text-lg md:text-xl leading-relaxed">
              Your contribution directly funds environmental conservation, community health,
              vocational training, and gender equity programs in Kyarumba and beyond.
            </p>
          </FadeIn>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-24">

          {/* Left: Methods */}
          <div className="space-y-5">
            <FadeIn direction="left">
              <h3 className="font-display text-2xl font-bold text-cream mb-8 flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-earth-gold" />
                Ways to Give
              </h3>
            </FadeIn>

            {methods.map((method, i) => (
              <FadeIn key={method.title} delay={0.1 + i * 0.1} direction="left">
                <motion.div
                  whileHover={{ x: 6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`group relative p-6 rounded-2xl border ${method.accent} ${method.bg} backdrop-blur-sm overflow-hidden`}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative flex items-start gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${method.iconColor} bg-white/10 backdrop-blur-sm flex-shrink-0 border border-white/10`}>
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display text-lg font-bold text-cream mb-1">
                        {method.title}
                      </h4>
                      <p className="text-sm text-cream/50 leading-relaxed mb-2">
                        {method.desc}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-earth-gold bg-earth-gold/10 px-3 py-1 rounded-full">
                        {method.detail}
                      </span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-cream/20 group-hover:text-earth-gold/60 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </motion.div>
              </FadeIn>
            ))}

            {/* Transparency Card */}
            <FadeIn delay={0.5} direction="left">
              <motion.div
                whileHover={{ y: -4 }}
                className="relative p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-earth-gold/5 rounded-full blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl text-earth-gold bg-earth-gold/10 flex-shrink-0">
                    <HandHeart className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-cream mb-1">
                      100% Transparency
                    </h4>
                    <p className="text-sm text-cream/50 leading-relaxed">
                      All donations are publicly accounted for in our annual general meetings.
                      Join us and see your impact firsthand.
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>

          {/* Right: Hero Image */}
          <FadeIn direction="right" delay={0.2}>
            <div className="relative lg:sticky lg:top-28">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/donor.jpeg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2e23]/90 via-[#0f2e23]/20 to-transparent" />

                {/* Floating stat badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-6 left-6 right-6"
                >
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-cream/60 text-sm mb-1">Total Impact</p>
                        <p className="font-display text-3xl font-bold text-cream">
                          15,000<span className="text-earth-gold">+</span>
                        </p>
                        <p className="text-cream/40 text-xs mt-1">Trees planted since founding</p>
                      </div>
                      <div className="h-14 w-14 rounded-full bg-earth-gold/20 flex items-center justify-center">
                        <TreePine className="h-7 w-7 text-earth-gold" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-earth-gold/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-emerald-500/20 rounded-2xl -z-10" />
            </div>
          </FadeIn>
        </div>

        {/* ════════════════════════════════════════
            IMPACT CARDS
           ════════════════════════════════════════ */}
        <div className="mb-8">
          <FadeIn>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-cream text-center mb-4">
              Your Impact Breakdown
            </h3>
            <p className="text-cream/40 text-center mb-14 max-w-lg mx-auto">
              Every dollar creates measurable change in our community
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactAreas.map((area) => (
            <StaggerItem key={area.title}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-7 border border-white/10 hover:border-white/20 transition-colors overflow-hidden h-full"
              >
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${area.iconBg} mx-auto mb-5 ${area.hoverBg} group-hover:text-white transition-colors duration-300`}>
                    <area.icon className="h-7 w-7" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-cream text-center mb-3">
                    {area.title}
                  </h4>
                  <p className="text-sm text-cream/50 text-center leading-relaxed">
                    {area.desc}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-earth-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* ════════════════════════════════════════
            CTA
           ════════════════════════════════════════ */}
        <FadeIn delay={0.3}>
          <div className="mt-20 text-center">
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-earth-gold to-amber-400 text-charcoal hover:from-earth-gold hover:to-amber-300 font-bold text-lg px-12 h-16 rounded-full shadow-2xl shadow-earth-gold/20 border border-earth-gold/30"
              >
                <Heart className="mr-2 h-5 w-5 fill-current" />
                Donate Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            <p className="mt-6 text-sm text-cream/30">
              For donation inquiries, email us at{" "}
              <span className="text-earth-gold/70 font-medium hover:text-earth-gold transition-colors cursor-pointer">
                info@rwenzoriaction.org
              </span>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}