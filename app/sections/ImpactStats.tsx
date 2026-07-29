"use client";

import { motion } from "framer-motion";
import { TreePine, Users, Droplets, Heart } from "lucide-react";
import SectionWrapper, { FadeIn } from "../components/SectionWrapper";
import AnimatedCounter from "../components/AnimatedCounter";

const stats = [
  {
    icon: TreePine,
    value: 15000,
    suffix: "+",
    label: "Trees Planted",
    desc: "Reforesting the Rwenzori foothills",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Community Members",
    desc: "Directly engaged in our programs",
  },
  {
    icon: Droplets,
    value: 7,
    suffix: "",
    label: "Water Sources Protected",
    desc: "Clean water for households",
  },
  {
    icon: Heart,
    value: 1500,
    suffix: "+",
    label: "Lives Improved",
    desc: "Through health & education outreach",
  },
];

export default function ImpactStats() {
  return (
    <SectionWrapper className="bg-earth-gold/5 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230B3D2E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-forest-moss mb-3">
              Our Impact
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-deep mb-6">
              Numbers That <span className="text-earth-gold">Matter</span>
            </h2>
            <p className="mx-auto max-w-2xl text-slate text-lg">
              Measurable results from years of dedicated community service and
              environmental stewardship.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="relative bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-stone/50 group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep/5 text-forest-moss mx-auto mb-5 group-hover:bg-forest-deep group-hover:text-cream transition-colors">
                  <stat.icon className="h-7 w-7" />
                </div>
                <div className="font-display text-4xl md:text-5xl font-bold text-forest-deep mb-2">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                </div>
                <div className="font-semibold text-charcoal mb-1">{stat.label}</div>
                <div className="text-sm text-slate">{stat.desc}</div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
