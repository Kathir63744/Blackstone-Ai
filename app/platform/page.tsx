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
// COMPONENT
// ============================================

export default function PlatformSolutions() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&h=800&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1000&h=800&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000&h=800&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1000&h=800&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000&h=800&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=800&fit=crop&crop=center",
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

  const renderNavbar = () => (
    <nav className="flex items-center justify-between px-5 sm:px-10 py-5">
      <div className="flex items-center gap-2">
        <Sparkles size={20} className="text-slate-900" strokeWidth={2.5} />
        <span className="text-[17px] font-extrabold text-slate-900 tracking-tight">Blackstone</span>
      </div>

      <div className="hidden md:flex items-center gap-9 text-[13.5px] font-semibold text-slate-700">
        <a href="#" className="hover:text-slate-900 transition-colors">Solutions</a>
        <a href="#" className="hover:text-slate-900 transition-colors">Pricing</a>
        <a href="#" className="hover:text-slate-900 transition-colors">Use Cases</a>
        <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
      </div>

      <div className="flex items-center gap-2">
        <button className="px-4 py-2 rounded-full bg-white text-[13px] font-bold text-slate-800 shadow-sm border border-slate-200">
          Log in
        </button>
        <button className="px-4 py-2 rounded-full bg-slate-800 text-white text-[13px] font-bold hover:bg-slate-900 transition-colors">
          Sign up
        </button>
      </div>
    </nav>
  );

  // ============================================
  // PLATFORM SHOWCASE — replaces the six hero cards.
  // ============================================
  const PlatformShowcase = () => {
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
      <div className="relative mt-10 sm:mt-12 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] rounded-[26px] overflow-hidden border border-slate-200/70 bg-white shadow-xl shadow-slate-900/5">
          <div className="flex md:flex-col gap-1 p-3 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-r border-slate-100">
            {showcaseItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === active;
              return (
                <button
                  key={item.number}
                  onClick={() => setActive(idx)}
                  className={`flex items-center gap-3 shrink-0 md:w-full text-left px-3.5 py-3 rounded-2xl transition-colors ${
                    isActive ? "bg-[#FAF1EF]" : "hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? "bg-[#741917]" : "bg-slate-100"
                    }`}
                  >
                    <Icon size={17} className={isActive ? "text-[#FAF1EF]" : "text-slate-500"} strokeWidth={2} />
                  </div>
                  <div className="min-w-[150px] md:min-w-0">
                    <p className={`text-[14.5px] font-bold leading-tight ${isActive ? "text-[#741917]" : "text-slate-800"}`}>
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[340px] sm:min-h-[440px] bg-slate-100">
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
            <div className="absolute left-5 bottom-5 sm:left-6 sm:bottom-6 bg-[#741917]/95 text-[#FAF1EF] px-4 py-3 rounded-xl text-[14.5px] font-semibold max-w-[85%] shadow-lg">
              {current.caption}
            </div>
          </div>
        </div>

        <p className="text-center text-[12.5px] text-slate-400 mt-4">
          Scroll down for the full breakdown of each solution ↓
        </p>
      </div>
    );
  };

  const renderHeroSection = () => (
    <section className="relative pt-20 sm:pt-24 pb-14 sm:pb-16 overflow-hidden bg-[#FAF7F0]">
      <div className="relative max-w-2xl mx-auto px-5 sm:px-8 text-center">
        <h1 className="mt-5 text-[38px] leading-[1.05] sm:text-[54px] lg:text-[63px] font-black text-slate-900 tracking-tight">
          Run Every Property
          <br />
          <span className="text-[#741917]">On One Platform</span>
        </h1>

        <p className="mt-5 max-w-md mx-auto text-[15px] sm:text-base text-slate-500 leading-relaxed">
          Manage bookings, revenue, and guests with one intuitive dashboard.
          Our platform is ready to help your properties run smoother and grow faster.
        </p>
      </div>

      <PlatformShowcase />
    </section>
  );

  // ============================================
  // STICKY SCROLL SHOWCASE - FIXED VERSION
  // Each section now properly fills the viewport
  // ============================================
  const StickyPropertyShowcase = () => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const { scrollYProgress } = useScroll({
      target: trackRef,
      offset: ["start start", "end end"],
    });

    useEffect(() => {
      const unsubscribe = scrollYProgress.on("change", (v) => {
        // More precise calculation with rounding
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
        {/* Sticky container - full viewport height */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FAF7F0]">
          <div className="w-full h-full flex items-center justify-center px-5 sm:px-10">
            <div className="w-full max-w-6xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                  className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
                >
                  {/* Left Content */}
                  <div className="flex-1 w-full lg:w-1/2 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#7419171A]">
                        <Icon size={22} className="text-[#741917]" strokeWidth={2} />
                      </div>
                      <span className="text-[13px] font-bold uppercase tracking-[3px] text-[#741917]">
                        Solution {section.number}
                      </span>
                    </div>

                    <h2 className="text-[40px] md:text-[52px] font-black text-slate-900 leading-[1.05] tracking-tight">
                      {section.title}
                    </h2>

                    <p className="text-lg md:text-xl text-slate-700 font-semibold">
                      {section.description}
                    </p>

                    <p className="text-base text-slate-500 leading-relaxed max-w-lg">
                      {section.paragraphs[0]}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                      {section.features.slice(0, 4).map((feature, idx) => (
                        <span key={idx} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <Check size={13} strokeWidth={3} className="text-[#741917]" />
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 max-w-md pt-2">
                      {section.stats.map((stat, idx) => {
                        const StatIcon = stat.icon;
                        return (
                          <div key={idx} className="text-left">
                            <StatIcon size={17} className="mb-1.5 text-[#741917]" strokeWidth={2} />
                            <div className="text-[22px] font-extrabold text-slate-900 leading-none">{stat.value}</div>
                            <div className="text-[11px] font-semibold text-slate-400 mt-1 uppercase tracking-wide">{stat.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Image */}
                  <div className="flex-1 w-full lg:w-1/2">
                    <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[420px] rounded-[22px] overflow-hidden bg-slate-100 shadow-lg">
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress indicators */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {platformSections.map((s, i) => (
                  <div
                    key={s.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "w-10 bg-[#741917]" : "w-4 bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="w-full">
      {renderHeroSection()}

      <section className="relative bg-[#FAF7F0]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-8 sm:pb-10 text-center">
          <h2 className="text-[34px] sm:text-[44px] font-black text-slate-900 tracking-tight leading-[1.05]">
            Built for Every Property Type
          </h2>

          <p className="mt-3 text-lg text-slate-500 leading-relaxed">
            Scroll to explore each solution
          </p>
        </div>

        <StickyPropertyShowcase />
      </section>

      <Footer />
    </main>
  );
}