"use client";
// app/components/CoreServicesShowcase.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  Cloud,
  Shield,
  Headphones,
  Moon,
  Sun,
  Megaphone,
  Globe2,
  Share2,
  TrendingUp,
  UserCheck,
  MessageCircle,
  LineChart,
  ShoppingCart,
  UtensilsCrossed,
  Sparkles,
  Building2,
  Star,
  Heart,
  CalendarCheck,
  BarChart3,
  Smartphone,
  Puzzle,
} from 'lucide-react';
import Link from 'next/link';

// ======================================================
// TYPES
// ======================================================

interface Product {
  title: string;
  subtitle: string;
  features: string[];
  slug?: string;
}

interface TrustItem {
  icon: React.ElementType;
  title: string;
  description: string;
  highlight?: string;
  gradient?: string;
}

// ======================================================
// FADE IN ON SCROLL HOOK
// ======================================================

const useFadeInOnScroll = (threshold: number = 0.1) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};

// ======================================================
// DATA
// NOTE: slugs here MUST match products/data/products.ts —
// the card links are built from these. The first card was
// "google-hotel-ads-booking" but the real product slug is
// "google-hotel-ads", which is why its page 404'd.
// ======================================================

const products: Product[] = [
  {
    title: "Google Hotel Ads & Booking",
    subtitle: "INCREASE DIRECT BOOKINGS",
    slug: "google-hotel-ads",
    features: [
      "Commission-free reservations",
      "Google Hotel Ads visibility",
      "Secure online payments",
      "Auto cancellation management",
    ],
  },
  {
    title: "Hotel Website Development",
    subtitle: "TURN VISITORS INTO GUESTS",
    slug: "hotel-website-development",
    features: [
      "SEO-ready website structure",
      "Mobile-first responsive design",
      "Fast loading performance",
      "Brand-focused user experience",
    ],
  },
  {
    title: "Channel Management Platform",
    subtitle: "STAY PERFECTLY SYNCHRONIZED",
    slug: "channel-management-platform",
    features: [
      "100+ OTA integrations",
      "Instant inventory updates",
      "Rate and availability sync",
      "Centralized distribution control",
    ],
  },
  {
    title: "AI Dynamic Pricing Engine",
    subtitle: "MAXIMIZE REVENUE AUTOMATICALLY",
    slug: "ai-dynamic-pricing-engine",
    features: [
      "Demand-driven pricing",
      "Competitor rate monitoring",
      "Occupancy-based adjustments",
      "AI-powered recommendations",
    ],
  },
  {
    title: "Front Office Management",
    subtitle: "BETTER GUEST EXPERIENCES",
    slug: "front-office-management",
    features: [
      "Quick check-in and check-out",
      "Guest profile management",
      "Role-based permissions",
      "Night audit automation",
    ],
  },
  {
    title: "WhatsApp Automation Suite",
    subtitle: "ENGAGE GUESTS INSTANTLY",
    slug: "whatsapp-automation-suite",
    features: [
      "Booking confirmations",
      "Pre-arrival communication",
      "Review collection campaigns",
      "Booking recovery workflows",
    ],
  },
  {
    title: "Revenue Management System",
    subtitle: "BOOST HOTEL PROFITABILITY",
    slug: "revenue-management-system",
    features: [
      "Revenue forecasting",
      "ADR and occupancy insights",
      "Performance pacing analysis",
      "Strategic pricing support",
    ],
  },
  {
    title: "POS & Inventory Management",
    subtitle: "SIMPLIFY DAILY OPERATIONS",
    slug: "pos-inventory-management",
    features: [
      "Multi-outlet billing",
      "Inventory tracking",
      "Guest room posting",
      "Detailed transaction reports",
    ],
  },
  {
    title: "Restaurant Management System",
    subtitle: "SPEED UP FOOD SERVICE",
    slug: "restaurant-management-system",
    features: [
      "Order-to-billing automation",
      "Kitchen order management",
      "Multi-outlet operations",
      "Room service integration",
    ],
  },
  {
    title: "Housekeeping Management",
    subtitle: "KEEP ROOMS READY FASTER",
    slug: "housekeeping-management",
    features: [
      "Live room status updates",
      "Task allocation tools",
      "Maintenance tracking",
      "Faster room turnaround",
    ],
  },
  {
    title: "Multi-Property Operations",
    subtitle: "MANAGE ALL HOTELS FROM ONE PLACE",
    slug: "multi-property-operations",
    features: [
      "Centralized dashboard",
      "Cross-property reporting",
      "Unified workflows",
      "Portfolio-wide visibility",
    ],
  },
  {
    title: "Guest Reputation Management",
    subtitle: "BUILD TRUST AND CREDIBILITY",
    slug: "guest-reputation-management",
    features: [
      "Automated review requests",
      "Review response management",
      "Online reputation monitoring",
      "Improved guest confidence",
    ],
  },
  {
    title: "Customer Relationship Management",
    subtitle: "CREATE LOYAL GUESTS",
    slug: "customer-relationship-management",
    features: [
      "Guest history tracking",
      "Personalized communication",
      "Loyalty program support",
      "Targeted marketing campaigns",
    ],
  },
  {
    title: "Booking & Reservation Management",
    subtitle: "HANDLE BOOKINGS EFFORTLESSLY",
    slug: "booking-reservation-management",
    features: [
      "Central reservation dashboard",
      "Real-time availability",
      "Group booking support",
      "Flexible reservation controls",
    ],
  },
  {
    title: "Analytics & Business Intelligence",
    subtitle: "MAKE SMARTER DECISIONS",
    slug: "analytics-business-intelligence",
    features: [
      "Real-time dashboards",
      "Revenue analytics",
      "Occupancy insights",
      "Performance benchmarking",
    ],
  },
  {
    title: "Guest Mobile Experience",
    subtitle: "MODERNIZE EVERY STAY",
    slug: "guest-mobile-experience",
    features: [
      "Mobile check-in and check-out",
      "Digital room requests",
      "Guest self-service options",
      "Contactless experiences",
    ],
  },
];

const trustItems: TrustItem[] = [
  {
    icon: Zap,
    title: "AI Powered",
    description: "Intelligent automation for every operation",
    highlight: "98% Accuracy",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    description: "Scalable infrastructure, always available",
    highlight: "99.9% Uptime",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade protection for your data",
    highlight: "256-bit Encryption",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated experts, always on standby",
    highlight: "Average 2-min Response",
    gradient: "from-orange-500 to-amber-500",
  },
];

// ======================================================
// ICON MAP — keys must match the slugs above
// ======================================================

const iconMap: Record<string, React.ElementType> = {
  "google-hotel-ads": Megaphone,
  "hotel-website-development": Globe2,
  "channel-management-platform": Share2,
  "ai-dynamic-pricing-engine": TrendingUp,
  "front-office-management": UserCheck,
  "whatsapp-automation-suite": MessageCircle,
  "revenue-management-system": LineChart,
  "pos-inventory-management": ShoppingCart,
  "restaurant-management-system": UtensilsCrossed,
  "housekeeping-management": Sparkles,
  "multi-property-operations": Building2,
  "guest-reputation-management": Star,
  "customer-relationship-management": Heart,
  "booking-reservation-management": CalendarCheck,
  "analytics-business-intelligence": BarChart3,
  "guest-mobile-experience": Smartphone,
};

// ======================================================
// BADGE COLORS
// ======================================================

const badgeColors = [
  { solid: "#7c3aed", ring: "#ede9fe", text: "#5b21b6" },
  { solid: "#2563eb", ring: "#dbeafe", text: "#1e40af" },
  { solid: "#10b981", ring: "#d1fae5", text: "#047857" },
  { solid: "#f97316", ring: "#ffedd5", text: "#c2410c" },
  { solid: "#ec4899", ring: "#fce7f3", text: "#be185d" },
  { solid: "#14b8a6", ring: "#ccfbf1", text: "#0f766e" },
  { solid: "#6366f1", ring: "#e0e7ff", text: "#4338ca" },
  { solid: "#ef4444", ring: "#fee2e2", text: "#b91c1c" },
  { solid: "#f59e0b", ring: "#fef3c7", text: "#b45309" },
  { solid: "#06b6d4", ring: "#cffafe", text: "#0e7490" },
  { solid: "#f43f5e", ring: "#ffe4e6", text: "#be123c" },
  { solid: "#a855f7", ring: "#f3e8ff", text: "#7e22ce" },
  { solid: "#65a30d", ring: "#ecfccb", text: "#4d7c0f" },
  { solid: "#d946ef", ring: "#fae8ff", text: "#a21caf" },
  { solid: "#0ea5e9", ring: "#e0f2fe", text: "#0369a1" },
  { solid: "#64748b", ring: "#f1f5f9", text: "#334155" },
];

// Card height adjusted for bigger features
const CARD_HEIGHT = 400;

// ======================================================
// SUB-COMPONENTS
// ======================================================

const ServiceCell = ({ product, index, isDark }: {
  product: Product;
  index: number;
  isDark: boolean;
}) => {
  const { ref, isVisible } = useFadeInOnScroll(0.15);
  const color = badgeColors[index % badgeColors.length];
  const Icon = (product.slug && iconMap[product.slug]) || Puzzle;
  const zig = index % 2 === 0 ? '-38px' : '38px';

  const productSlug = product.slug || product.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const danceDuration = 5.2 + (index % 4) * 0.35;
  const danceDelay = (index % 5) * 0.3;

  return (
    <Link href={`/products/${productSlug}`} className="block h-full">
      <div
        ref={ref}
        className={`group relative ${isVisible ? 'card-pop' : 'card-hidden'}`}
        style={{ animationDelay: `${Math.min(index * 65, 850)}ms`, ['--zig' as any]: zig }}
      >
        <div
          className="card-dance"
          style={{
            animationDuration: `${danceDuration}s`,
            animationDelay: `${danceDelay}s`,
          }}
        >
          <div className="relative pt-5">
            {/* Shaded edge box */}
            <div
              className="absolute inset-0 top-5 translate-x-[7px] translate-y-[7px] rounded-[10px] transition-transform duration-300 ease-out group-hover:translate-x-[10px] group-hover:translate-y-[10px]"
              style={{ background: `${color.solid}30`, height: `${CARD_HEIGHT}px` }}
            />

            {/* Paper clip */}
            <div className="paper-clip absolute right-[20px] -top-[10px] z-30 transition-transform duration-300 ease-out group-hover:-rotate-3" />

            {/* Sticky note */}
            <div
              className="absolute right-3 -top-2 z-20 flex h-[60px] w-[60px] rotate-6 items-center justify-center rounded-[4px] transition-transform duration-300 ease-out group-hover:rotate-[8deg]"
              style={{
                background: `linear-gradient(155deg, ${color.solid} 0%, ${color.text} 100%)`,
                boxShadow: '0 8px 16px -4px rgba(15,23,42,0.4), 0 2px 4px rgba(15,23,42,0.18)',
              }}
            >
              <Icon className="h-7 w-7 text-white" strokeWidth={1.9} />
            </div>

            {/* Paper card */}
            <div
              className={`relative z-10 flex flex-col overflow-hidden rounded-[10px] border-2 transition-all duration-300 ease-out cursor-pointer group-hover:-translate-y-1.5 ${
                isDark ? 'bg-gray-800/95' : 'bg-white'
              }`}
              style={{
                height: `${CARD_HEIGHT}px`,
                borderColor: `${color.solid}55`,
                boxShadow: isDark
                  ? '0 1px 2px rgba(0,0,0,0.4), 0 14px 28px -10px rgba(0,0,0,0.55)'
                  : `0 1px 2px rgba(15,23,42,0.06), 0 14px 28px -10px ${color.solid}35`,
              }}
            >
              {/* Shine sweep */}
              <span
                className="shine-sweep pointer-events-none absolute inset-0 z-20"
                style={{
                  animationDelay: `${(index % 6) * 1.1}s`,
                }}
              />

              {/* Browser header */}
              <div className="flex items-center gap-[5px] px-5 pt-4">
                <span className={`h-[5px] w-[5px] rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
                <span className={`h-[5px] w-[5px] rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
                <span className={`h-[5px] w-[5px] rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
              </div>

              {/* Title */}
              <h3 className={`mt-3 px-5 text-center text-[17px] font-extrabold uppercase leading-[1.2] tracking-wide ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {product.title}
              </h3>

              {/* Ruled divider */}
              <div className={`mx-6 mt-2.5 border-t-2 border-dashed`} style={{ borderColor: `${color.solid}45` }} />

              {/* Features - BIGGER with more white space */}
              <ul className="flex-1 space-y-4 px-6 pb-6 pt-4">
                {product.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3.5">
                    <span
                      className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full"
                      style={{ background: color.solid }}
                    />
                    <span className={`text-[15px] font-semibold leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Folded paper corner */}
              <span className={`paper-fold pointer-events-none absolute bottom-0 right-0 z-10 ${isDark ? 'paper-fold-dark' : ''}`} />
              <span className="paper-fold-shadow pointer-events-none absolute bottom-0 right-0 z-10" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Trust bar cell — extracted so the fade-in hook isn't called
// inside a .map() callback (a React hooks-rules violation)
const TrustCell = ({ item, index }: { item: TrustItem; index: number }) => {
  const Icon = item.icon;
  const { ref, isVisible } = useFadeInOnScroll(0.1);

  return (
    <div
      ref={ref}
      className={`group relative px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-7 transition-all duration-700 ease-out hover:bg-white/5 ${
        index > 0 ? 'border-l border-white/10' : ''
      } ${index === 2 ? 'border-l md:border-l' : ''} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100 + 50}ms` }}
    >
      <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg mb-3 transition-transform duration-300 group-hover:scale-110`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" strokeWidth={1.75} />
      </div>
      <h4 className="text-sm sm:text-base md:text-lg font-extrabold text-white mb-1">
        {item.title}
      </h4>
      <p className="text-xs sm:text-sm text-gray-400 mb-2">
        {item.description}
      </p>
      {item.highlight && (
        <span className="inline-block text-[10px] sm:text-xs font-bold text-amber-400 tracking-wide">
          {item.highlight}
        </span>
      )}
    </div>
  );
};

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function CoreServicesShowcase() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('calendarTheme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('calendarTheme', newTheme ? 'dark' : 'light');
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current);
      }
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerVisible, setContainerVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setContainerVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <section
      className="w-full max-w-7xl mx-auto px-3 sm:px-3 md:px-4 py-6 sm:py-6 md:py-10 lg:py-16 bg-white"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className={`text-center mb-6 sm:mb-7 md:mb-9 transition-all duration-700 ease-out ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="inline-block mb-3 sm:mb-4 md:mb-5 relative">
          <span className="inline-block text-[10px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
            Core Services
            <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
            <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
          Everything You Need.
          <br />
          <span className="text-[#741917]">One Intelligent Platform.</span>
        </h2>
        <p className="text-sm sm:text-md md:text-xl text-slate-700 leading-relaxed px-3 sm:px-4 py-3 sm:py-4 max-w-3xl mx-auto">
          Discover the complete ecosystem powering modern hotels with Blackstone AI.
        </p>
      </div>

      {/* Outer frame */}
      <div
        className={`relative rounded-[28px] p-2 sm:p-3 transition-all duration-700 ease-out ${
          isDark
            ? 'bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 ring-1 ring-gray-700'
            : 'bg-gradient-to-br from-violet-50 via-white to-amber-50 ring-1 ring-violet-100'
        } ${containerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        style={{
          boxShadow: isDark
            ? '0 30px 80px -30px rgba(0,0,0,0.6)'
            : '0 30px 80px -28px rgba(124,58,237,0.28)',
        }}
        ref={containerRef}
      >
        {/* Decorative glow blobs */}
        <div className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 w-64 h-64 rounded-full bg-amber-300/25 blur-3xl" />

        {/* Inner panel */}
        <div
          className={`relative rounded-3xl border overflow-hidden ${
            isDark ? 'bg-gray-900/90 border-gray-700/80' : 'bg-white/90 backdrop-blur-sm border-white'
          }`}
        >
          {/* Toolbar */}
          <div className={`border-b px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 flex items-center justify-between transition-colors duration-300 ${
            isDark ? 'bg-gray-800/95 border-gray-700/80' : 'bg-white/95 border-gray-200/80'
          }`}>
            <div className="flex items-center gap-2">
              <Puzzle className={`w-4 h-4 sm:w-5 sm:h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} strokeWidth={2.25} />
              <span className={`text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-[0.1em] ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                Platform Modules
              </span>
            </div>

            <button
              onClick={toggleTheme}
              className={`p-1.5 sm:p-2 rounded-lg transition-all duration-300 ${
                isDark ? 'bg-gray-700/50 hover:bg-gray-600/50 text-yellow-400' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Module cards — native Tailwind breakpoints (the old
              styled-jsx xs: class was scoped and never applied) */}
          <div className={`transition-colors duration-300 ${isDark ? 'bg-gray-900' : 'bg-gray-50/60'}`}>
            <div className="p-4 sm:p-6 md:p-8">
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 md:gap-x-6 md:gap-y-9">
                {products.map((product, index) => (
                  <ServiceCell
                    key={product.slug ?? index}
                    product={product}
                    index={index}
                    isDark={isDark}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="mt-6 sm:mt-8 md:mt-10 rounded-2xl overflow-hidden shadow-xl shadow-amber-900/10">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-gradient-to-br from-gray-900 to-gray-800">
          {trustItems.map((item, index) => (
            <TrustCell key={item.title} item={item} index={index} />
          ))}
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500" />
      </div>

      <style jsx>{`
        /* Line-clamp fallback */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Zigzag pop-in */
        @keyframes cardPop {
          0% { opacity: 0; transform: scale(0.55) translateY(36px) translateX(var(--zig, 0px)); }
          60% { opacity: 1; transform: scale(1.04) translateY(-6px) translateX(0); }
          80% { transform: scale(0.99) translateY(1px); }
          100% { opacity: 1; transform: scale(1) translateY(0) translateX(0); }
        }
        .card-hidden {
          opacity: 0;
        }
        .card-pop {
          animation: cardPop 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Slow continuous sway */
        @keyframes cardDance {
          0% { transform: rotate(-1.6deg); }
          50% { transform: rotate(1.6deg); }
          100% { transform: rotate(-1.6deg); }
        }
        .card-dance {
          transform-origin: top center;
          animation-name: cardDance;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .card-dance {
            animation: none;
          }
        }

        /* Shine sweep */
        .shine-sweep {
          background: linear-gradient(
            115deg,
            transparent 20%,
            rgba(255, 255, 255, 0.55) 46%,
            rgba(255, 255, 255, 0.55) 50%,
            transparent 72%
          );
          background-size: 250% 250%;
          background-position: -60% -60%;
          mix-blend-mode: overlay;
          animation: shineSweep 6.5s ease-in-out infinite;
        }
        @keyframes shineSweep {
          0% { background-position: -60% -60%; opacity: 0; }
          8% { opacity: 1; }
          35% { background-position: 160% 160%; opacity: 1; }
          45% { opacity: 0; }
          100% { background-position: 160% 160%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .shine-sweep {
            animation: none;
            opacity: 0;
          }
        }

        /* Paper clip */
        .paper-clip {
          width: 14px;
          height: 34px;
          transform: rotate(-6deg);
          filter: drop-shadow(0 2px 2px rgba(15, 23, 42, 0.25));
        }
        .paper-clip::before,
        .paper-clip::after {
          content: "";
          position: absolute;
          border-radius: 999px;
          box-sizing: border-box;
        }
        .paper-clip::before {
          top: 0;
          left: 0;
          width: 10px;
          height: 22px;
          border: 2.5px solid #71717a;
        }
        .paper-clip::after {
          top: 6px;
          left: 2px;
          width: 8px;
          height: 18px;
          border: 2.5px solid #52525b;
          border-top: none;
          border-top-left-radius: 4px;
          border-top-right-radius: 4px;
        }

        /* Folded paper corner */
        .paper-fold {
          width: 22px;
          height: 22px;
          background: linear-gradient(135deg, #f4f4f5 45%, #d4d4d8 100%);
          clip-path: polygon(100% 0, 0 100%, 100% 100%);
        }
        .paper-fold-dark {
          background: linear-gradient(135deg, #4b5563 45%, #374151 100%);
        }
        .paper-fold-shadow {
          width: 22px;
          height: 22px;
          box-shadow: -3px -3px 6px -2px rgba(15, 23, 42, 0.18) inset;
          clip-path: polygon(100% 0, 0 100%, 100% 100%);
        }
      `}</style>
    </section>
  );
}