"use client";

import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Building2,
  Hotel,
  Sparkles,
  Users,
  Bed,
  Calendar,
  Check,
  Star,
  TrendingUp,
  Home,
} from "lucide-react";
import Footer from "../components/Footer";

// ============================================
// TYPES
// ============================================

interface PlatformSection {
  id: string;
  number: string;
  title: string;
  description: string;
  paragraphs: string[];
  features: string[];
  icon: any;
  image: string;
  stats: { label: string; value: string; icon: any }[];
}

// ============================================
// DATA — module scope so the child components
// below never remount when the page re-renders
// ============================================

const platformSections: PlatformSection[] = [
  {
    id: "independent-hotels",
    number: "01",
    title: "Independent Hotels",
    description: "Complete hotel management for independent properties",
    paragraphs: [
      "Independent hotels need a powerful yet flexible system that adapts to their unique operations. Our platform provides everything you need to manage reservations, housekeeping, guest communications, and revenue - all from one intuitive dashboard.",
    ],
    features: [
      "Reservation Management",
      "Housekeeping Automation",
      "Revenue Management",
      "Channel Manager",
      "Guest Communication",
      "Analytics & Reporting",
    ],
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Bookings", value: "2,847", icon: Calendar },
      { label: "Revenue", value: "$124K", icon: TrendingUp },
      { label: "Occupancy", value: "87%", icon: Users },
    ],
  },
  {
    id: "boutique-stays",
    number: "02",
    title: "Boutique Stays",
    description: "Premium digital experiences for boutique properties",
    paragraphs: [
      "Boutique hotels and stays require a unique approach that emphasizes brand identity and personalized guest experiences. Our platform helps you create memorable digital experiences that reflect your property's character.",
    ],
    features: [
      "Branded Booking Engine",
      "Guest Experience Design",
      "Direct Booking Optimization",
      "Premium Visual Showcase",
      "Guest Personalization",
      "Loyalty Features",
    ],
    icon: Hotel,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Bookings", value: "1,234", icon: Calendar },
      { label: "Revenue", value: "$89K", icon: TrendingUp },
      { label: "Satisfaction", value: "96%", icon: Star },
    ],
  },
  {
    id: "hostels",
    number: "03",
    title: "Hostels",
    description: "Optimized management for social accommodations",
    paragraphs: [
      "Hostels have unique operational needs with dormitory beds, private rooms, and social events. Our platform helps you manage everything efficiently while creating a vibrant community atmosphere.",
    ],
    features: [
      "Dormitory Management",
      "Bed Allocation System",
      "Social Event Planning",
      "Group Booking Support",
      "Dynamic Pricing",
      "Guest Community Features",
    ],
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Guests", value: "2,156", icon: Users },
      { label: "Events", value: "48", icon: Calendar },
      { label: "Rating", value: "4.8", icon: Star },
    ],
  },
  {
    id: "vacation-rentals",
    number: "04",
    title: "Vacation Rentals",
    description: "Centralized management for short-term rentals",
    paragraphs: [
      "Vacation rental properties need to reduce OTA dependence and centralize communication. Our platform helps you manage multiple properties efficiently while building direct relationships with guests.",
    ],
    features: [
      "Multi-Property Management",
      "Automated Guest Communication",
      "Channel Management",
      "Dynamic Pricing",
      "Calendar Synchronization",
      "Revenue Optimization",
    ],
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Properties", value: "156", icon: Home },
      { label: "Bookings", value: "3,847", icon: Calendar },
      { label: "Revenue", value: "$289K", icon: TrendingUp },
    ],
  },
  {
    id: "groups-chains",
    number: "05",
    title: "Groups & Chains",
    description: "Centralized management for multi-property operations",
    paragraphs: [
      "Hotel groups and chains need a unified view of operations, revenue, and guest satisfaction across all properties. Our platform delivers enterprise-grade capabilities designed for multi-property management.",
    ],
    features: [
      "Multi-Property Dashboard",
      "Portfolio Analytics",
      "Cross-Property Reporting",
      "Centralized Revenue Management",
      "Brand Standardization",
      "Performance Benchmarking",
    ],
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Properties", value: "42", icon: Building2 },
      { label: "Rooms", value: "5,847", icon: Bed },
      { label: "Occupancy", value: "82%", icon: Users },
    ],
  },
  {
    id: "revenue-teams",
    number: "06",
    title: "Revenue Teams",
    description: "Analytics and optimization for revenue management",
    paragraphs: [
      "Revenue teams need fast, accurate data to make pricing and inventory decisions. Our platform provides comprehensive reporting, forecasting, and analytics tools designed for revenue optimization.",
    ],
    features: [
      "Revenue Analytics",
      "Forecasting Tools",
      "Market Intelligence",
      "Competitor Analysis",
      "Pricing Optimization",
      "Performance Dashboards",
    ],
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=800&fit=crop&crop=center",
    stats: [
      { label: "Revenue", value: "$1.2M", icon: TrendingUp },
      { label: "Growth", value: "23%", icon: TrendingUp },
      { label: "Accuracy", value: "94%", icon: Star },
    ],
  },
];

const showcaseItems = platformSections.map((s) => ({
  number: s.number,
  title: s.title,
  icon: s.icon,
  caption: s.description,
  image: s.image,
}));

// ============================================
// PLATFORM SHOWCASE — hoisted to module scope
// so it keeps its state across parent renders
// ============================================

function PlatformShowcase() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const DURATION = 4200;

  useEffect(() => {
    setProgress(0);
    const start = Date.now();

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(100, (elapsed / DURATION) * 100));
    }, 50);

    const advanceTimer = setTimeout(() => {
      setActive((prev) => (prev + 1) % showcaseItems.length);
    }, DURATION);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(advanceTimer);
    };
  }, [active]);

  const current = showcaseItems[active];

  return (
    <div className="relative mt-8 sm:mt-12 max-w-6xl mx-auto px-4 sm:px-8">
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] rounded-[20px] sm:rounded-[26px] overflow-hidden border border-slate-200/70 bg-white shadow-xl shadow-slate-900/5">
        {/* Tab rail — horizontal scroll strip on mobile, vertical list on md+ */}
        <div className="flex md:flex-col gap-1 p-2.5 sm:p-3 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-r border-slate-100 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {showcaseItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === active;
            return (
              <button
                key={item.number}
                onClick={() => setActive(idx)}
                className={`flex items-center gap-2.5 sm:gap-3 shrink-0 md:w-full text-left px-3 sm:px-3.5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl transition-colors ${
                  isActive ? "bg-[#FAF1EF]" : "hover:bg-slate-50"
                }`}
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? "bg-[#741917]" : "bg-slate-100"
                  }`}
                >
                  <Icon
                    size={15}
                    className={isActive ? "text-[#FAF1EF]" : "text-slate-500"}
                    strokeWidth={2}
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-[13px] sm:text-[14.5px] font-bold leading-tight whitespace-nowrap md:whitespace-normal ${
                      isActive ? "text-[#741917]" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="relative min-h-[240px] sm:min-h-[380px] md:min-h-[440px] bg-slate-100">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-black/5 z-10">
            <div
              className="h-full bg-[#741917]"
              style={{ width: `${progress}%`, transition: "width 60ms linear" }}
            />
          </div>
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute left-3.5 bottom-3.5 sm:left-6 sm:bottom-6 bg-[#741917]/95 text-[#FAF1EF] px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl text-[12.5px] sm:text-[14.5px] font-semibold max-w-[88%] shadow-lg">
            {current.caption}
          </div>
        </div>
      </div>

      <p className="text-center text-[12.5px] text-slate-400 mt-4">
        Scroll down for the full breakdown of each solution ↓
      </p>
    </div>
  );
}

// ============================================
// STICKY SCROLL SHOWCASE
// - No inner scroll container: on touch devices a nested
//   overflow-y-auto swallows the swipe, the page never
//   scrolls, and the showcase stays stuck on solution 01.
//   Instead every slide is compacted to FIT the viewport.
// - Sticky frame is 100svh with top padding that clears
//   the fixed navbar (60px mobile / 68px sm+).
// ============================================

function StickyPropertyShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const rawIdx = v * platformSections.length;
      const idx = Math.min(
        platformSections.length - 1,
        Math.max(0, Math.floor(rawIdx))
      );
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const section = platformSections[activeIndex];
  const Icon = section.icon;

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: `${platformSections.length * 100}vh` }}
    >
      {/* Sticky frame — svh height + navbar clearance */}
      <div className="sticky top-0 h-screen supports-[height:100svh]:h-[100svh] w-full overflow-hidden bg-[#FAF7F0]">
        <div className="w-full h-full flex items-center justify-center px-4 sm:px-10 pt-[64px] sm:pt-[76px] lg:pt-8 pb-3 sm:pb-6">
          <div className="w-full max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                className="flex flex-col lg:flex-row gap-4 sm:gap-8 lg:gap-12 items-center"
              >
                {/* Left Content */}
                <div className="flex-1 w-full lg:w-1/2 space-y-2.5 sm:space-y-5">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center bg-[#7419171A]">
                      <Icon size={18} className="text-[#741917]" strokeWidth={2} />
                    </div>
                    <span className="text-[11px] sm:text-[13px] font-bold uppercase tracking-[2px] sm:tracking-[3px] text-[#741917]">
                      Solution {section.number}
                    </span>
                  </div>

                  <h2 className="text-[24px] min-[380px]:text-[28px] sm:text-[40px] md:text-[46px] lg:text-[52px] font-black text-slate-900 leading-[1.05] tracking-tight">
                    {section.title}
                  </h2>

                  <p className="text-[15px] sm:text-lg md:text-xl text-slate-700 font-semibold">
                    {section.description}
                  </p>

                  {/* Clamped on phones so the slide always fits the screen */}
                  <p className="text-[13px] sm:text-base text-slate-500 leading-relaxed max-w-lg line-clamp-3 sm:line-clamp-none">
                    {section.paragraphs[0]}
                  </p>

                  <div className="flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 sm:gap-y-2 pt-0.5 sm:pt-2">
                    {section.features.slice(0, 4).map((feature, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-semibold text-slate-600"
                      >
                        <Check
                          size={11}
                          strokeWidth={3}
                          className="text-[#741917] shrink-0"
                        />
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md pt-0.5 sm:pt-2">
                    {section.stats.map((stat, idx) => {
                      const StatIcon = stat.icon;
                      return (
                        <div key={idx} className="text-left">
                          <StatIcon
                            size={14}
                            className="mb-0.5 sm:mb-1.5 text-[#741917]"
                            strokeWidth={2}
                          />
                          <div className="text-[15px] sm:text-[20px] md:text-[22px] font-extrabold text-slate-900 leading-none">
                            {stat.value}
                          </div>
                          <div className="text-[9px] sm:text-[11px] font-semibold text-slate-400 mt-0.5 sm:mt-1 uppercase tracking-wide">
                            {stat.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Image */}
                <div className="flex-1 w-full lg:w-1/2">
                  <div className="relative w-full h-[140px] min-[420px]:h-[165px] sm:h-auto sm:aspect-[4/3] lg:aspect-auto lg:h-[380px] xl:h-[420px] rounded-[14px] sm:rounded-[22px] overflow-hidden bg-slate-100 shadow-lg">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress indicators */}
            <div className="flex items-center justify-center gap-2 mt-3 sm:mt-8">
              {platformSections.map((s, i) => (
                <div
                  key={s.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 sm:w-10 bg-[#741917]"
                      : "w-3 sm:w-4 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// PAGE COMPONENT
// ============================================

export default function PlatformSolutions() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main className="w-full overflow-x-clip">
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#FAF7F0]">
        <div className="relative max-w-2xl mx-auto px-4 sm:px-8 text-center">
          <h1 className="mt-5 text-[32px] min-[380px]:text-[38px] leading-[1.05] sm:text-[54px] lg:text-[63px] font-black text-slate-900 tracking-tight">
            Run Every Property
            <br />
            <span className="text-[#741917]">On One Platform</span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-md mx-auto text-[14px] sm:text-base text-slate-500 leading-relaxed">
            Manage bookings, revenue, and guests with one intuitive dashboard.
            Our platform is ready to help your properties run smoother and grow
            faster.
          </p>
        </div>

        <PlatformShowcase />
      </section>

      <section className="relative bg-[#FAF7F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-6 sm:pb-10 text-center">
          <h2 className="text-[24px] min-[380px]:text-[28px] sm:text-[34px] md:text-[40px] lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.05]">
            Built for Every Property Type
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-500 leading-relaxed">
            Scroll to explore each solution
          </p>
        </div>

        <StickyPropertyShowcase />
      </section>

      <Footer />
    </main>
  );
}