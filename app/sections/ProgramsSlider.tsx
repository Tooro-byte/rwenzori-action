"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import SectionWrapper, { FadeIn } from "../components/SectionWrapper";

const slides = [
  {
    image: "/images/slider-1.jpeg",
    title: "Kyarumba & The Rwenzori",
    caption: "Our home at the foot of the legendary Mountains of the Moon",
    location: "Kyarumba Town Council",
  },
  {
    image: "/images/slider-2.jpeg",
    title: "Community Reforestation",
    caption: "Hundreds of community members planting trees to restore our hillsides",
    location: "Kasese District",
  },
  {
    image: "/images/slider-3.jpeg",
    title: "Health Outreach Programs",
    caption: "Bringing essential health services to underserved communities",
    location: "Kyarumba Sub-County",
  },
  {
    image: "/images/slider-4.jpeg",
    title: "Savings & Empowerment",
    caption: "Women-led savings groups building financial independence",
    location: "Kyarumba Town Council",
  },
  {
    image: "/images/slider-5.jpeg",
    title: "Environmental Education",
    caption: "Inspiring the next generation of conservation leaders in our schools",
    location: "Local Primary Schools",
  },
];

export default function ProgramsSlider() {
  return (
    <SectionWrapper id="programs" className="bg-forest-deep overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div>
          <FadeIn direction="left">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-forest-light mb-3">
              In Action
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
              Programs That
              <br />
              <span className="text-earth-gold">Change Lives</span>
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              See our work in action across Kyarumba and the greater Kasese District.
              Every photo tells a story of resilience, community, and hope.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="flex items-center gap-4">
              <button className="swiper-prev-btn flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-cream/10 transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button className="swiper-next-btn flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-cream/10 transition-colors">
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="text-sm text-cream/50 ml-2">Navigate slides</span>
            </div>
          </FadeIn>
        </div>

        {/* Slider */}
        <FadeIn direction="right" delay={0.2}>
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectFade]}
              effect="fade"
              navigation={{
                prevEl: ".swiper-prev-btn",
                nextEl: ".swiper-next-btn",
              }}
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop
              className="rounded-2xl overflow-hidden shadow-2xl shadow-black/30"
            >
              {slides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="relative aspect-[4/3] md:aspect-[16/10]">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${slide.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />

                    {/* Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <div className="flex items-center gap-2 text-earth-gold text-sm mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>{slide.location}</span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-cream mb-2">
                        {slide.title}
                      </h3>
                      <p className="text-cream/80 text-sm md:text-base max-w-md">
                        {slide.caption}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-earth-gold/20 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-forest-moss/20 rounded-2xl -z-10" />
          </div>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}
