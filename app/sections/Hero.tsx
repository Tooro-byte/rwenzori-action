"use client";

import { motion } from "framer-motion";
import { ArrowDown, Heart, Users, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Ken Burns Effect */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/Canada-Mount-Assiniboine-un.jpg')" }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/50 to-forest-deep/80" />
      </motion.div>

      {/* Floating particles / decorative elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-earth-gold/20"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full bg-cream/15 backdrop-blur-sm px-5 py-2 mb-8 border border-cream/20"
        >
          <TreePine className="h-4 w-4 text-earth-gold" />
          <span className="text-sm font-medium text-cream/90 tracking-wide">
            Kyarumba, Kasese District — Uganda
          </span>
        </motion.div> */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-[1.1] mb-6"
        >
          Roots of the
          <br />
          <span className="text-earth-gold">Mountains</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto max-w-2xl text-lg sm:text-xl text-cream/80 leading-relaxed mb-10"
        >
          Rwenzori Action Friends For Nature envisions an enlightened community
          where people live in harmony with a diverse, healthy natural system —
          promoting sustainable development for this and future generations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => handleScroll("#donate")}
            className="bg-earth-gold text-charcoal hover:bg-earth-gold/90 font-semibold text-base px-8 h-14 rounded-full shadow-lg shadow-earth-gold/20"
          >
            <Heart className="mr-2 h-5 w-5" />
            Support Our Cause
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleScroll("#about")}
            className="border-2 border-cream/30 text-cream hover:bg-cream/10 font-semibold text-base px-8 h-14 rounded-full backdrop-blur-sm"
          >
            <Users className="mr-2 h-5 w-5" />
            Learn More
          </Button>
        </motion.div>

        {/* Quick stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "10+", label: "Activities" },
            { value: "500+", label: "Lives Touched" },
            { value: "100%", label: "Community Led" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-display font-bold text-earth-gold">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-cream/60 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-cream/50 cursor-pointer"
          onClick={() => handleScroll("#about")}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
