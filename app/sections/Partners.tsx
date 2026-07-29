"use client";

import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import SectionWrapper, { FadeIn } from "../components/SectionWrapper";

const partners = [
  { name: "Kasese District Local Government", initials: "KDLG" },
  { name: "Rwenzururu Kingdom", initials: "RK" },
  { name: "MTN Foundation", initials: "MTN" },
  { name: "Kihangwa Foundation for Rural Development", initials: "KFRD" },
  { name: "National Environment Management Authority", initials: "NEMA" },
  { name: "Kasese Municipal Council", initials: "KMC" },
  { name: "Uganda Wildlife Authority", initials: "UWA" },
  { name: "World Wide Fund for Nature", initials: "WWF" },
];

export default function Partners() {
  const doubledPartners = [...partners, ...partners];

  return (
    <SectionWrapper id="partners" className="bg-forest-deep overflow-hidden">
      <div className="text-center mb-12">
        <FadeIn>
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-forest-light mb-3">
            Our Network
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Partners & <span className="text-earth-gold">Allies</span>
          </h2>
          <p className="mx-auto max-w-2xl text-cream/60 text-lg">
            We collaborate with government bodies, cultural institutions, corporate
            foundations, and international NGOs to maximize our impact.
          </p>
        </FadeIn>
      </div>

      {/* Infinite Marquee */}
      <FadeIn delay={0.2}>
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-forest-deep to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-forest-deep to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-8 py-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {doubledPartners.map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 group"
                >
                  <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-8 py-5 hover:bg-white/10 transition-colors cursor-default">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-earth-gold/20 text-earth-gold font-bold text-sm">
                      {partner.initials}
                    </div>
                    <span className="text-cream font-medium whitespace-nowrap text-sm md:text-base">
                      {partner.name}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </FadeIn>

      {/* Become a Partner CTA */}
      <FadeIn delay={0.4}>
        <div className="mt-12 text-center">
          <motion.a
            href="#volunteer"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#volunteer")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-8 py-3 text-cream hover:bg-cream/10 transition-colors"
          >
            <Handshake className="h-5 w-5 text-earth-gold" />
            <span className="font-medium">Interested in partnering with us?</span>
          </motion.a>
        </div>
      </FadeIn>
    </SectionWrapper>
  );
}
