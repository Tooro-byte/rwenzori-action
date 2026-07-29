"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  ArrowRight,
  Globe,
  Heart,
  TreePine,
  GraduationCap,
  Stethoscope,
  PiggyBank,
  Play,
  Pause
} from "lucide-react";
import { useState, useCallback } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface SlideData {
  image: string;
  title: string;
  caption: string;
  location: string;
  category: string;
}

const slides: SlideData[] = [
  {
    image: "/images/slider-1.jpeg",
    title: "Kyarumba & The Rwenzori",
    caption: "Our home at the foot of the legendary Mountains of the Moon",
    location: "Kyarumba Town Council",
    category: "Community",
  },
  {
    image: "/images/slider-2.jpeg",
    title: "Community Reforestation",
    caption: "Hundreds of community members planting trees to restore our hillsides",
    location: "Kasese District",
    category: "Environment",
  },
  {
    image: "/images/slider-3.jpeg",
    title: "Health Outreach Programs",
    caption: "Bringing essential health services to underserved communities",
    location: "Kyarumba Sub-County",
    category: "Health",
  },
  {
    image: "/images/slider-4.jpeg",
    title: "Savings & Empowerment",
    caption: "Women-led savings groups building financial independence",
    location: "Kyarumba Town Council",
    category: "Empowerment",
  },
  {
    image: "/images/slider-5.jpeg",
    title: "Environmental Education",
    caption: "Inspiring the next generation of conservation leaders in our schools",
    location: "Local Primary Schools",
    category: "Education",
  },
];

const activities = [
  {
    icon: TreePine,
    title: "Environmental Conservation",
    description: "Restoring ecosystems through community-led reforestation and sustainable land management practices.",
    stat: "50K+",
    statLabel: "Trees Planted",
    color: "emerald",
  },
  {
    icon: Stethoscope,
    title: "Health & Wellness",
    description: "Mobile clinics and outreach programs delivering critical care to remote and underserved populations.",
    stat: "12K+",
    statLabel: "Patients Served",
    color: "rose",
  },
  {
    icon: PiggyBank,
    title: "Economic Empowerment",
    description: "Women-led savings cooperatives and microfinance initiatives fostering financial independence.",
    stat: "800+",
    statLabel: "Women Empowered",
    color: "amber",
  },
  {
    icon: GraduationCap,
    title: "Education & Leadership",
    description: "Youth programs and school partnerships cultivating the next generation of conservation stewards.",
    stat: "25+",
    statLabel: "Schools Partnered",
    color: "sky",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  rose: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  sky: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200" },
};

const UN_BLUE = "#5B92E5";
const UN_NAVY = "#1E3A5F";
const UN_GOLD = "#C9A227";

export default function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);

  const handleSlideChange = useCallback((swiper: any) => {
    setActiveIndex(swiper.realIndex);
  }, []);

  const toggleAutoPlay = useCallback(() => {
    if (!swiperInstance) return;
    if (isAutoPlay) {
      swiperInstance.autoplay.stop();
    } else {
      swiperInstance.autoplay.start();
    }
    setIsAutoPlay(!isAutoPlay);
  }, [isAutoPlay, swiperInstance]);

  const goToSlide = useCallback((index: number) => {
    if (swiperInstance) {
      swiperInstance.slideToLoop(index);
    }
  }, [swiperInstance]);

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: UN_BLUE }}>
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-800 tracking-tight">Kyarumba Initiative</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="hover:text-slate-900 cursor-pointer transition-colors">About</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Programs</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Impact</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Gallery</span>
            <button 
              className="px-4 py-2 rounded-full text-white text-sm font-medium transition-all hover:shadow-lg hover:-translate-y-0.5"
              style={{ backgroundColor: UN_NAVY }}
            >
              Donate
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase mb-6 border border-blue-100">
            <Heart className="w-3 h-3" />
            Our Work in Action
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-4">
            Impact Through <span style={{ color: UN_BLUE }}>Community</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Witness the transformation happening at the foothills of the Rwenzori Mountains. 
            Every initiative is a step toward sustainable development and human dignity.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* PART 1: Activities */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Programs & Activities</h2>
              <div className="w-12 h-1 rounded-full" style={{ backgroundColor: UN_GOLD }} />
            </div>

            <p className="text-slate-600 leading-relaxed">
              Our integrated approach combines environmental stewardship, health access, 
              economic empowerment, and education to build resilient communities in the 
              Kasese District.
            </p>

            <div className="space-y-4">
              {activities.map((activity, idx) => {
                const colors = colorMap[activity.color];
                const Icon = activity.icon;
                return (
                  <div 
                    key={idx}
                    className={`group relative bg-white rounded-xl border ${colors.border} p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`shrink-0 w-12 h-12 rounded-lg ${colors.bg} ${colors.text} flex items-center justify-center transition-transform group-hover:scale-110`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-slate-900">{activity.title}</h3>
                          <div className={`text-right ${colors.text}`}>
                            <div className="text-lg font-bold leading-none">{activity.stat}</div>
                            <div className="text-[10px] uppercase tracking-wider font-medium opacity-80">{activity.statLabel}</div>
                          </div>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">{activity.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" style={{ backgroundColor: UN_BLUE }} />
                <h3 className="font-bold text-lg mb-2 relative z-10">Support Our Mission</h3>
                <p className="text-slate-300 text-sm mb-4 relative z-10">
                  Your contribution directly funds community programs in Kyarumba and surrounding regions.
                </p>
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all hover:shadow-lg hover:-translate-y-0.5 relative z-10" style={{ backgroundColor: UN_GOLD, color: UN_NAVY }}>
                  Get Involved
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* PART 2: Photo Gallery Card */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              {/* Card Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-sm font-medium text-slate-600">Live Gallery</span>
                </div>
                <button 
                  onClick={toggleAutoPlay}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:border-slate-300 transition-colors"
                >
                  {isAutoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isAutoPlay ? "Pause" : "Play"}
                </button>
              </div>

              {/* Swiper */}
              <div className="relative">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay, EffectFade]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  spaceBetween={0}
                  slidesPerView={1}
                  navigation={{
                    prevEl: ".gallery-prev",
                    nextEl: ".gallery-next",
                  }}
                  pagination={{
                    clickable: true,
                    dynamicBullets: true,
                  }}
                  autoplay={isAutoPlay ? {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  } : false}
                  loop={true}
                  speed={800}
                  onSlideChange={handleSlideChange}
                  onSwiper={setSwiperInstance}
                  className="w-full"
                >
                  {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                      <div className="relative aspect-[16/10] bg-slate-100">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                          <div className="flex items-center gap-2 mb-3">
                            <span 
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                              style={{ backgroundColor: UN_BLUE }}
                            >
                              {slide.category}
                            </span>
                            <div className="flex items-center gap-1.5 text-slate-300 text-xs">
                              <MapPin className="w-3 h-3" />
                              <span>{slide.location}</span>
                            </div>
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">
                            {slide.title}
                          </h2>
                          <p className="text-sm md:text-base text-slate-200 max-w-lg leading-relaxed">
                            {slide.caption}
                          </p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Navigation */}
                <button
                  className="gallery-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 
                           bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full p-3 
                           transition-all duration-300 hover:scale-110 border border-white/20"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  className="gallery-next absolute right-4 top-1/2 -translate-y-1/2 z-10 
                           bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full p-3 
                           transition-all duration-300 hover:scale-110 border border-white/20"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="h-1 bg-slate-100">
                <div 
                  className="h-full transition-all duration-500 ease-out"
                  style={{ 
                    width: `${((activeIndex + 1) / slides.length) * 100}%`,
                    backgroundColor: UN_BLUE 
                  }}
                />
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 bg-white border-t border-slate-100">
                <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
                  {slides.map((slide, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`relative shrink-0 w-20 h-14 rounded-lg overflow-hidden transition-all duration-300 group
                               ${activeIndex === index 
                                 ? 'ring-2 shadow-md' 
                                 : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-slate-300'
                               }`}
                      style={{ 
                        ringColor: activeIndex === index ? UN_BLUE : undefined,
                        ringOffsetWidth: activeIndex === index ? '2px' : undefined,
                        ringOffsetColor: activeIndex === index ? 'white' : undefined 
                      } as React.CSSProperties}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {activeIndex === index && (
                        <div className="absolute inset-0 bg-blue-500/20" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer Info */}
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium">
                  {String(activeIndex + 1).padStart(2, '0')} <span className="text-slate-300">/</span> {String(slides.length).padStart(2, '0')}
                </span>
                <span className="text-slate-400">
                  {slides[activeIndex]?.title}
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { label: "Communities", value: "15+" },
                { label: "Volunteers", value: "200+" },
                { label: "Years Active", value: "8" },
              ].map((stat, i) => (
                <div key={i} className="text-center py-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" style={{ color: UN_BLUE }} />
            <span className="font-medium text-slate-700">Kyarumba Initiative</span>
            <span className="text-slate-300">|</span>
            <span>United for Sustainable Development</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-700 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-slate-700 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-slate-700 cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .swiper-pagination {
          position: absolute;
          bottom: 1.5rem !important;
          left: 50% !important;
          transform: translateX(-50%);
          z-index: 10;
        }
        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255, 255, 255, 0.5) !important;
          opacity: 1 !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 4px;
          background: white !important;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}