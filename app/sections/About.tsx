"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
  Award,
  Shield,
  Sprout,
  Sparkles,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/SectionWrapper";
import AnimatedCounter from "../components/AnimatedCounter";

/* ─── Typewriter Words ─── */
const typewriterWords = [
  { text: "Conservation", color: "#2D8A6E" },      // moss green
  { text: "Community", color: "#C9A227" },          // gold
  { text: "Sustainability", color: "#4AB89A" },     // light green
  { text: "Empowerment", color: "#B85C38" },      // terracotta
  { text: "Rwenzori", color: "#1A5F4A" },         // forest mid
];

/* ─── Core Values Data ─── */
const values = [
  {
    icon: Heart,
    title: "Community First",
    desc: "Every initiative is designed by and for the people of Kyarumba.",
    gradient: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-400",
    iconBg: "bg-rose-500/10",
    hoverBg: "group-hover:bg-rose-500",
  },
  {
    icon: Shield,
    title: "Integrity",
    desc: "We operate with transparency, accountability, and ethical stewardship.",
    gradient: "from-blue-500/20 to-indigo-500/20",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10",
    hoverBg: "group-hover:bg-blue-500",
  },
  {
    icon: Sprout,
    title: "Sustainability",
    desc: "Long-term solutions that protect both people and the planet.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    hoverBg: "group-hover:bg-emerald-500",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "We strive for the highest standards in every program we deliver.",
    gradient: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    hoverBg: "group-hover:bg-amber-500",
  },
];

/* ─── Floating Particle ─── */
function Particle({ delay, x, size, duration }: { delay: number; x: string; size: number; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-earth-gold/10 blur-sm"
      style={{ width: size, height: size, left: x, top: "100%" }}
      animate={{ y: [0, -1400], opacity: [0, 0.35, 0], x: [0, Math.random() * 50 - 25] }}
      transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

/* ─── Light Rail ─── */
function LightRail({
  position, color, scrollProgress, offset,
}: {
  position: string;
  color: string;
  scrollProgress: any;
  offset: number;
}) {
  const y = useTransform(scrollProgress, [0, 1], ["0%", `${100 + offset}%`]);
  const opacity = useTransform(scrollProgress, [0, 0.3, 0.7, 1], [0, 0.6, 0.6, 0]);
  return (
    <motion.div
      className={`absolute top-0 w-[2px] h-56 ${color} blur-[2px] rounded-full`}
      style={{ left: position, y, opacity }}
    />
  );
}

/* ─── Typewriter Effect Component ─── */
function TypewriterEffect() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const word = typewriterWords[currentWordIndex];
    const fullText = word.text;

    if (isPaused) {
      const pauseTimer = setTimeout(() => setIsPaused(false), 1500);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting) {
      if (currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % typewriterWords.length);
      } else {
        const timer = setTimeout(() => {
          setCurrentText((prev) => prev.slice(0, -1));
        }, 60);
        return () => clearTimeout(timer);
      }
    } else {
      if (currentText === fullText) {
        setIsPaused(true);
        setIsDeleting(true);
      } else {
        const timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [currentText, isDeleting, isPaused, currentWordIndex]);

  const currentWord = typewriterWords[currentWordIndex];

  return (
    <span className="inline-flex items-baseline">
      <motion.span
        key={currentWordIndex + currentText}
        style={{ color: currentWord.color }}
        className="font-display font-bold"
      >
        {currentText}
      </motion.span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[3px] h-[1em] ml-1 rounded-full"
        style={{ backgroundColor: currentWord.color }}
      />
    </span>
  );
}

/* ─── Cursor Glow Effect ─── */
function CursorGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }, [mouseX, mouseY]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const glowX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const glowY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  const background = useMotionTemplate`radial-gradient(600px circle at ${glowX}px ${glowY}px, rgba(45,138,110,0.08), transparent 40%)`;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background }}
    />
  );
}

/* ─── Glass Card ─── */
function GlassCard({
  children, className = "", hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/* ─── Main Component ─── */
export default function About() {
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
      id="about"
      ref={containerRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* ════════════════════════════════════════
          CURSOR GLOW EFFECT (follows mouse)
         ════════════════════════════════════════ */}
      <CursorGlow />

      {/* ════════════════════════════════════════
          AMBIENT BACKGROUND
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1c15] via-[#0d2820] to-[#0a1c15]" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-emerald-600/8 blur-[120px]"
        animate={{ x: [0, -25, 0], y: [0, 15, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8%] left-[-5%] w-[450px] h-[450px] rounded-full bg-earth-gold/6 blur-[100px]"
        animate={{ x: [0, 20, 0], y: [0, -12, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[35%] left-[40%] w-[250px] h-[250px] rounded-full bg-teal-500/5 blur-[70px]"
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
            delay={i * 1.7}
            x={`${Math.random() * 100}%`}
            size={Math.random() * 5 + 2}
            duration={Math.random() * 12 + 14}
          />
        ))}
      </div>

      {/* ════════════════════════════════════════
          LIGHTING RAILS
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <LightRail position="10%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={0} />
        <LightRail position="26%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={55} />
        <LightRail position="50%" color="bg-teal-400/18" scrollProgress={smoothProgress} offset={110} />
        <LightRail position="74%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={165} />
        <LightRail position="90%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={220} />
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

        {/* ═══ HERO TYPEWRITER HEADER ═══ */}
        <div className="text-center mb-24">
          <FadeIn>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-2 mb-8"
            >
              <MapPin className="h-4 w-4 text-earth-gold" />
              <span className="text-sm font-medium text-cream/80 tracking-wide">
                Kyarumba, Kasese District — Uganda
              </span>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-[1.1]">
              We Believe in{" "}
              <br className="hidden sm:block" />
              <TypewriterEffect />
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-2xl text-cream/50 text-lg md:text-xl leading-relaxed">
              Rwenzori Action Friends For Nature is a community-based organization
              committed to protecting our environment and uplifting our people.
            </p>
          </FadeIn>
        </div>

        {/* ═══ MISSION & VISION SPLIT ═══ */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-28">
          {/* Left: Image */}
          <FadeIn direction="left">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/about.jpeg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1c15]/60 to-transparent" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -bottom-6 -right-4 md:-right-6"
              >
                <GlassCard hover={false} className="px-6 py-5">
                  <div className="text-4xl font-display font-bold text-earth-gold">
                    <AnimatedCounter target={10} suffix="+" />
                  </div>
                  <div className="text-sm text-cream/60 mt-1">Years of Impact</div>
                </GlassCard>
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-earth-gold/15 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-emerald-500/15 rounded-2xl -z-10" />
            </div>
          </FadeIn>

          {/* Right: Vision & Mission */}
          <div className="space-y-6">
            <FadeIn direction="right">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-forest-light mb-2">
                Who We Are
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
                Guardians of the{" "}
                <span className="bg-gradient-to-r from-earth-gold via-amber-300 to-earth-gold bg-clip-text text-transparent">
                  Rwenzori
                </span>
              </h2>
              <p className="text-cream/50 text-lg leading-relaxed mb-8">
                Based in Kyarumba Town Council, Kasese District, we believe that
                conservation and community development go hand in hand. Our work
                touches every aspect of life in the foothills of the Mountains of the Moon.
              </p>
            </FadeIn>

            {/* Vision Card */}
            <FadeIn delay={0.15} direction="right">
              <GlassCard className="p-6 md:p-8">
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-cream mb-2">
                      Our Vision
                    </h3>
                    <p className="text-cream/50 leading-relaxed text-sm md:text-base">
                      An enlightened and educated community where people live in harmony
                      with a diverse and healthy natural system, promoting sustainable
                      development for all.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </FadeIn>

            {/* Mission Card */}
            <FadeIn delay={0.25} direction="right">
              <GlassCard className="p-6 md:p-8">
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-earth-gold/40 to-transparent" />
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-earth-gold/10 text-earth-gold border border-earth-gold/20 flex-shrink-0">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-cream mb-2">
                      Our Mission
                    </h3>
                    <p className="text-cream/50 leading-relaxed text-sm md:text-base">
                      To responsibly protect, restore, and conserve our environment and
                      protect human health for the benefit of this and future generations.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          </div>
        </div>

        {/* ═══ CORE VALUES ═══ */}
        <div className="mb-12">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-forest-light mb-3">
                What Drives Us
              </span>
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-cream">
                Our Core <span className="text-earth-gold">Values</span>
              </h3>
            </div>
          </FadeIn>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative rounded-3xl p-7 border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden h-full"
              >
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${value.iconBg} ${value.iconColor} mx-auto mb-5 ${value.hoverBg} group-hover:text-white transition-colors duration-300 border border-white/5`}>
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-cream text-center mb-3">
                    {value.title}
                  </h4>
                  <p className="text-sm text-cream/40 text-center leading-relaxed">
                    {value.desc}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-earth-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <FadeIn delay={0.3}>
          <div className="mt-20 text-center">
            <motion.a
              href="#activities"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#activities")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 text-cream hover:bg-white/10 transition-colors group"
            >
              <span className="font-medium">Explore Our Activities</span>
              <ArrowRight className="h-4 w-4 text-earth-gold group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}