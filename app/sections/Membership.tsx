"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import {
  Check,
  Crown,
  Handshake,
  Users,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Star,
  ShieldCheck,
  Leaf,
  Clock,
  Award,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/SectionWrapper";

/* ─── Data ─── */
const fullBenefits = [
  { text: "Voting rights at general meetings", icon: Star },
  { text: "Eligibility for leadership positions", icon: Award },
  { text: "Priority access to training programs", icon: ShieldCheck },
  { text: "Income-generating project participation", icon: Leaf },
  { text: "Savings and credit scheme access", icon: Clock },
  { text: "Networking with partner organizations", icon: Globe },
];

const associateBenefits = [
  "Collaboration on environmental projects",
  "Technical advisory support",
  "Joint funding applications",
  "Knowledge exchange programs",
  "Community development partnerships",
];

const faqs = [
  {
    q: "Who can join as a full member?",
    a: "Full membership is open to all men and women willing to contribute to the achievement of our organizational vision. Members must be trustworthy, keep time, have good moral character, and be sound-minded planners. Founder members, present and past board members are also eligible.",
  },
  {
    q: "What is the membership fee?",
    a: "The Management Committee determines the membership fee at the time of application. Fees are kept affordable to ensure inclusive participation. Contact us for current rates.",
  },
  {
    q: "Can the committee refuse membership?",
    a: "Yes. The Management Committee reserves the right to refuse membership to any applicant where such membership would be detrimental to the aims, purposes, or activities of the organization.",
  },
  {
    q: "How do I apply for associateship?",
    a: "Associateship is accorded by the Board to individuals, organizations, institutions, and agencies within and outside Uganda that are engaged in environmental conservation, community development, and provide essential outstanding services to our organization.",
  },
  {
    q: "What are my voting rights?",
    a: "Every full member has one vote at general meetings. Associate members do not have voting rights but are valued partners in our work.",
  },
];

/* ─── Floating Particle ─── */
function Particle({ delay, x, size, duration }: { delay: number; x: string; size: number; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-earth-gold/12 blur-sm"
      style={{ width: size, height: size, left: x, top: "100%" }}
      animate={{ y: [0, -1300], opacity: [0, 0.4, 0], x: [0, Math.random() * 60 - 30] }}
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
  const opacity = useTransform(scrollProgress, [0, 0.3, 0.7, 1], [0, 0.7, 0.7, 0]);
  return (
    <motion.div
      className={`absolute top-0 w-[2px] h-56 ${color} blur-[2px] rounded-full`}
      style={{ left: position, y, opacity }}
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
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/* ─── FAQ Item ─── */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="border-b border-white/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left group"
      >
        <span className="font-display text-base md:text-lg font-semibold text-cream pr-4 group-hover:text-earth-gold transition-colors">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${open ? "bg-earth-gold text-forest-deep" : "bg-white/5 text-cream/50"}`}>
            <ChevronRight className="h-4 w-4 rotate-90" />
          </div>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-cream/50 leading-relaxed text-sm md:text-base">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Benefit Row ─── */
function BenefitRow({ text, icon: Icon, delay }: { text: string; icon: any; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all group"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-earth-gold/10 text-earth-gold group-hover:bg-earth-gold group-hover:text-forest-deep transition-colors flex-shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <span className="text-sm md:text-base text-cream/80">{text}</span>
    </motion.div>
  );
}

/* ─── Main Component ─── */
export default function Membership() {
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
      id="membership"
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
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-5%] right-[-5%] w-[450px] h-[450px] rounded-full bg-earth-gold/6 blur-[100px]"
        animate={{ x: [0, -20, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] right-[25%] w-[200px] h-[200px] rounded-full bg-teal-500/5 blur-[70px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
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
          />
        ))}
      </div>

      {/* ════════════════════════════════════════
          LIGHTING RAILS
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <LightRail position="12%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={0} />
        <LightRail position="28%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={55} />
        <LightRail position="52%" color="bg-teal-400/18" scrollProgress={smoothProgress} offset={110} />
        <LightRail position="76%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={165} />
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
                Join Our Community
              </span>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-[1.1]">
              Become a <span className="bg-gradient-to-r from-earth-gold via-amber-300 to-earth-gold bg-clip-text text-transparent">Member</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-2xl text-cream/50 text-lg md:text-xl leading-relaxed">
              Membership is open to all who share our vision. Whether you are a community
              member or an external partner, there is a place for you in Rwenzori Action
              Friends For Nature.
            </p>
          </FadeIn>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: Membership Tiers */}
          <div className="space-y-8">

            {/* Full Membership */}
            <FadeIn direction="left">
              <GlassCard hover className="p-8 md:p-10">
                {/* Top accent line */}
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-earth-gold/40 to-transparent" />

                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-earth-gold/15 text-earth-gold border border-earth-gold/20">
                    <Crown className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-cream">
                      Full Membership
                    </h3>
                    <p className="text-sm text-cream/40 mt-0.5">For community members</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {fullBenefits.map((benefit, i) => (
                    <BenefitRow key={benefit.text} text={benefit.text} icon={benefit.icon} delay={i * 0.06} />
                  ))}
                </div>

                <motion.a
                  href="#volunteer"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#volunteer")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="w-full h-13 rounded-xl bg-gradient-to-r from-earth-gold to-amber-400 text-charcoal hover:from-earth-gold hover:to-amber-300 font-bold text-base shadow-lg shadow-earth-gold/10 border border-earth-gold/20">
                    Apply for Full Membership
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.a>
              </GlassCard>
            </FadeIn>

            {/* Associate Membership */}
            <FadeIn direction="left" delay={0.15}>
              <GlassCard hover className="p-8 md:p-10">
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />

                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Handshake className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-cream">
                      Associateship
                    </h3>
                    <p className="text-sm text-cream/40 mt-0.5">For organizations & institutions</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {associateBenefits.map((benefit, i) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.5 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all group"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-forest-deep transition-colors flex-shrink-0">
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="text-sm md:text-base text-cream/80">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.a
                  href="#volunteer"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#volunteer")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="outline"
                    className="w-full h-13 rounded-xl border-white/15 text-cream hover:bg-white/5 hover:text-cream hover:border-white/25 font-bold text-base"
                  >
                    Apply for Associateship
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.a>
              </GlassCard>
            </FadeIn>
          </div>

          {/* Right: FAQ */}
          <div className="lg:pt-4">
            <FadeIn direction="right">
              <GlassCard hover={false} className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-cream border border-white/10">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-cream">
                      Membership FAQ
                    </h3>
                    <p className="text-sm text-cream/40 mt-0.5">Everything you need to know</p>
                  </div>
                </div>

                <div>
                  {faqs.map((faq, i) => (
                    <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
                  ))}
                </div>
              </GlassCard>
            </FadeIn>

            {/* Stats mini card */}
            <FadeIn direction="right" delay={0.3}>
              <motion.div
                whileHover={{ y: -4 }}
                className="mt-6 p-6 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-cream/40 text-sm mb-1">Current Members</p>
                    <p className="font-display text-3xl font-bold text-cream">
                      250<span className="text-earth-gold">+</span>
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-earth-gold/10 flex items-center justify-center border border-earth-gold/20">
                    <Users className="h-5 w-5 text-earth-gold" />
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}