"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle,
  Loader2,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  Heart,
  Globe,
  User,
  MessageSquare,
  ArrowRight,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/SectionWrapper";

/* ─── Floating Particle ─── */
function Particle({ delay, x, size, duration }: { delay: number; x: string; size: number; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-emerald-400/15 blur-sm"
      style={{ width: size, height: size, left: x, top: "100%" }}
      animate={{
        y: [0, -1400],
        opacity: [0, 0.5, 0],
        x: [0, Math.random() * 80 - 40],
      }}
      transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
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
  children,
  className = "",
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative p-6 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/* ─── Floating Label Input ─── */
function FloatingInput({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative">
      <motion.label
        animate={{
          y: focused || hasValue ? -28 : 12,
          scale: focused || hasValue ? 0.85 : 1,
          color: focused ? "#C9A227" : "rgba(247,245,240,0.5)",
        }}
        transition={{ duration: 0.2 }}
        className="absolute left-4 pointer-events-none origin-left text-sm font-medium z-10"
      >
        {label}
        {required && <span className="text-earth-gold ml-0.5">*</span>}
      </motion.label>
      <Input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="h-14 pt-5 bg-white/5 border-white/10 text-cream placeholder:text-transparent focus-visible:border-earth-gold/50 focus-visible:ring-earth-gold/20 transition-all"
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-earth-gold to-forest-moss rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ originX: 0 }}
      />
    </div>
  );
}

/* ─── Floating Label Textarea ─── */
function FloatingTextarea({
  label,
  name,
  required = false,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative">
      <motion.label
        animate={{
          y: focused || hasValue ? -28 : 12,
          scale: focused || hasValue ? 0.85 : 1,
          color: focused ? "#C9A227" : "rgba(247,245,240,0.5)",
        }}
        transition={{ duration: 0.2 }}
        className="absolute left-4 pointer-events-none origin-left text-sm font-medium z-10"
      >
        {label}
        {required && <span className="text-earth-gold ml-0.5">*</span>}
      </motion.label>
      <Textarea
        name={name}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="min-h-[140px] pt-6 bg-white/5 border-white/10 text-cream placeholder:text-transparent focus-visible:border-earth-gold/50 focus-visible:ring-earth-gold/20 transition-all resize-none"
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-earth-gold to-forest-moss rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ originX: 0 }}
      />
    </div>
  );
}

/* ─── Main Component ─── */
export default function Volunteer() {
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

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="volunteer"
      ref={containerRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* ════════════════════════════════════════
          AMBIENT BACKGROUND
         ════════════════════════════════════════ */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1c15] via-[#0f2e23] to-[#0a1c15]" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-emerald-600/8 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-earth-gold/6 blur-[100px]"
        animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[50%] left-[30%] w-[250px] h-[250px] rounded-full bg-teal-500/6 blur-[80px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <Particle
            key={i}
            delay={i * 1.8}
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
        <LightRail position="8%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={0} />
        <LightRail position="22%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={60} />
        <LightRail position="48%" color="bg-teal-400/18" scrollProgress={smoothProgress} offset={120} />
        <LightRail position="72%" color="bg-earth-gold/20" scrollProgress={smoothProgress} offset={180} />
        <LightRail position="92%" color="bg-emerald-400/25" scrollProgress={smoothProgress} offset={240} />
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-earth-gold/15 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["15%", "85%"]) }}
        />
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/12 to-transparent"
          style={{ y: useTransform(smoothProgress, [0, 1], ["40%", "60%"]) }}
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
              <Heart className="h-4 w-4 text-earth-gold fill-earth-gold" />
              <span className="text-sm font-medium text-cream/80 tracking-wide">
                Join Our Community
              </span>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-[1.1]">
              Be Part of the
              <br />
              <span className="bg-gradient-to-r from-earth-gold via-amber-300 to-earth-gold bg-clip-text text-transparent">
                Change
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-2xl text-cream/50 text-lg md:text-xl leading-relaxed">
              Whether you want to volunteer in Kyarumba, partner from abroad, or contribute
              your skills remotely — we welcome passionate individuals who believe in
              community-led conservation.
            </p>
          </FadeIn>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Left: Contact Info (2 cols) */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 space-y-6">
            <FadeIn direction="left">
              <h3 className="font-display text-2xl font-bold text-cream mb-8 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-earth-gold" />
                Get In Touch
              </h3>
            </FadeIn>

            <StaggerContainer className="space-y-4">
              <StaggerItem>
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 flex-shrink-0 border border-emerald-500/20">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-cream mb-1">
                        Visit Us
                      </h4>
                      <p className="text-sm text-cream/40 leading-relaxed">
                        Kyarumba Town Council
                        <br />
                        Kasese District, Uganda
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </StaggerItem>

              <StaggerItem>
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-earth-gold/10 text-earth-gold flex-shrink-0 border border-earth-gold/20">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-cream mb-1">
                        Email
                      </h4>
                      <p className="text-sm text-cream/40">
                        kihangwafoundatioon@gmail.com
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </StaggerItem>

              <StaggerItem>
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 flex-shrink-0 border border-teal-500/20">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-cream mb-1">
                        Phone
                      </h4>
                      <p className="text-sm text-cream/40">
                        +256 777 115 636
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </StaggerItem>

              <StaggerItem>
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 flex-shrink-0 border border-rose-500/20">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-cream mb-1">
                        Remote Volunteering
                      </h4>
                      <p className="text-sm text-cream/40 leading-relaxed">
                        Not in Uganda? We welcome remote skills — fundraising,
                        grant writing, design, and advocacy.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </StaggerItem>
            </StaggerContainer>

            {/* Trust badge */}
            <FadeIn delay={0.5}>
              <div className="flex items-center gap-3 mt-8 px-2">
                <ShieldCheck className="h-5 w-5 text-earth-gold/60" />
                <span className="text-xs text-cream/30">
                  Your data is encrypted and never shared with third parties.
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right: Form (3 cols) */}
          <div className="lg:col-span-3">
            <FadeIn direction="right" delay={0.2}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                {/* Form container */}
                <div className="relative p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl overflow-hidden">
                  {/* Top glow */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-earth-gold/30 to-transparent" />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-earth-gold/20 rounded-tl-3xl" />
                  <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-earth-gold/20 rounded-tr-3xl" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-earth-gold/20 rounded-bl-3xl" />
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-earth-gold/20 rounded-br-3xl" />

                  <AnimatePresence mode="wait">
                    {status === "success" ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center py-16"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                          className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 mx-auto mb-6"
                        >
                          <CheckCircle className="h-10 w-10 text-emerald-400" />
                        </motion.div>
                        <h4 className="font-display text-2xl font-bold text-cream mb-3">
                          Application Received!
                        </h4>
                        <p className="text-cream/50 max-w-sm mx-auto mb-8">
                          Thank you for your interest. We will review your application
                          and contact you within 5 business days.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setStatus("idle")}
                          className="border-white/20 text-cream hover:bg-white/10 hover:text-cream"
                        >
                          Send Another Application
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="flex items-center gap-3 mb-8">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-earth-gold/10 border border-earth-gold/20">
                            <User className="h-5 w-5 text-earth-gold" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-bold text-cream">
                              Volunteer Application
                            </h3>
                            <p className="text-sm text-cream/40">
                              Fill in your details below
                            </p>
                          </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="grid sm:grid-cols-2 gap-6">
                            <FloatingInput label="First Name" name="firstName" required />
                            <FloatingInput label="Last Name" name="lastName" required />
                          </div>

                          <FloatingInput label="Email Address" name="email" type="email" required />
                          <FloatingInput label="Phone Number" name="phone" type="tel" />
                          <FloatingInput label="Location / Country" name="location" required />

                          {/* Custom Select */}
                          <div className="relative">
                            <label className="block text-sm font-medium text-cream/50 mb-2">
                              Area of Interest <span className="text-earth-gold">*</span>
                            </label>
                            <select
                              name="interest"
                              required
                              className="h-14 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-cream text-sm focus-visible:outline-none focus-visible:border-earth-gold/50 focus-visible:ring-1 focus-visible:ring-earth-gold/20 transition-all appearance-none cursor-pointer"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='rgba(247,245,240,0.3)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "right 1rem center",
                                backgroundSize: "1rem",
                              }}
                            >
                              <option value="" className="bg-[#0f2e23]">Select an area...</option>
                              <option value="environment" className="bg-[#0f2e23]">Environmental Conservation</option>
                              <option value="agriculture" className="bg-[#0f2e23]">Agricultural Improvement</option>
                              <option value="gender" className="bg-[#0f2e23]">Gender Equity Programs</option>
                              <option value="health" className="bg-[#0f2e23]">Community Health & Water</option>
                              <option value="vocational" className="bg-[#0f2e23]">Vocational Skills Training</option>
                              <option value="fundraising" className="bg-[#0f2e23]">Fundraising & Advocacy</option>
                              <option value="other" className="bg-[#0f2e23]">Other</option>
                            </select>
                          </div>

                          <FloatingTextarea
                            label="Why do you want to volunteer?"
                            name="message"
                            required
                          />

                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button
                              type="submit"
                              disabled={status === "submitting"}
                              className="w-full h-14 rounded-xl bg-gradient-to-r from-earth-gold to-amber-400 text-charcoal hover:from-earth-gold hover:to-amber-300 font-bold text-base shadow-lg shadow-earth-gold/10 border border-earth-gold/20 transition-all"
                            >
                              {status === "submitting" ? (
                                <>
                                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                  Submitting...
                                </>
                              ) : (
                                <>
                                  <Send className="mr-2 h-5 w-5" />
                                  Submit Application
                                  <ArrowRight className="ml-2 h-5 w-5" />
                                </>
                              )}
                            </Button>
                          </motion.div>

                          {status === "error" && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-sm text-rose-400 text-center bg-rose-500/10 rounded-lg py-2 border border-rose-500/20"
                            >
                              Something went wrong. Please try again or email us directly.
                            </motion.p>
                          )}
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-3 -right-3 w-20 h-20 border-2 border-earth-gold/15 rounded-2xl -z-10" />
                <div className="absolute -bottom-3 -left-3 w-28 h-28 border-2 border-emerald-500/15 rounded-2xl -z-10" />
              </motion.div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.4}>
          <div className="mt-24 text-center">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-3">
              <Leaf className="h-5 w-5 text-earth-gold" />
              <span className="text-cream/60 text-sm">
                Already a member?{" "}
                <a href="#membership" className="text-earth-gold font-medium hover:underline">
                  View membership benefits
                </a>
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}