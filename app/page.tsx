"use client"
import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import Link from "next/link";
import Footer from "./components/Footer";
import { useState, useEffect, useRef } from "react";
import { Globe, MonitorSmartphone, Database, Brain, Hotel, MessageCircle, BarChart3, Receipt, Check, ChevronDown, ArrowRight, Building2, TrendingUp } from "lucide-react";
import React from "react";
import ImpactResults from "./components/ImpactResults";
import CoreServicesShowcase from "./components/CoreServicesShowcase";
import WhySwitchSection from "./components/WhySwitchSection";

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
// WRAPPER: Fade In Section
// ======================================================

const FadeInSection = ({ 
  children, 
  delay = 0,
  className = ""
}: { 
  children: React.ReactNode; 
  delay?: number;
  className?: string;
}) => {
  const { ref, isVisible } = useFadeInOnScroll(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

type Plan = {
  title: string;
  audience: string;
  price: string;
  description: string;
  icon: React.ElementType;
  featured: boolean;
  features: string[];
};
const stats = [
  {
    value: "1000+",
    label: "properties on Blackstone AI",
  },
  {
    value: "4x",
    label: "increase in direct bookings",
  },
  {
    value: "100+",
    label: "AI channels synced",
  },
  {
    value: "5 days",
    label: "to get onboarded",
  },
];
const SOLUTIONS = [
  {
    title: "Independent Hotels",
    gradient: "from-slate-900 to-slate-700",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    text: "Run reservations, guest messaging, front desk operations and revenue growth from one platform.",
    badge: "Most Popular",
  },
  {
    title: "Boutique Stays",
    gradient: "from-blue-600 to-sky-400",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    text: "Deliver premium digital experiences with stronger branding and direct bookings.",
    badge: "Premium",
  },
  {
    title: "Hostels",
    gradient: "from-violet-600 to-purple-400",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    text: "Manage beds, dorms and distribution channels without operational complexity.",
    badge: "Flexible",
  },
  {
    title: "Vacation Rentals",
    gradient: "from-cyan-500 to-teal-400",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    text: "Reduce OTA dependence and centralize communication across properties.",
    badge: "Modern",
  },
  {
    title: "Groups & Chains",
    gradient: "from-indigo-400 to-blue-300",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    text: "Standardize operations while maintaining visibility across multiple locations.",
    badge: "Enterprise",
  },
  {
    title: "Revenue Teams",
    gradient: "from-blue-500 to-sky-400",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    text: "Make pricing decisions faster using reporting, forecasting and inventory visibility.",
    badge: "Analytics",
  },
];
const FEATURES = [
  {
    title: "Guest Experience",
    text: "Personalized stays with AI-driven recommendations and seamless digital check-in.",
    bg: "from-blue-500/20 to-blue-400/10",
    icon: (
      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    ),
  },
  {
    title: "Revenue Growth",
    text: "Maximize bookings with dynamic pricing, smart upselling and revenue optimization.",
    bg: "from-emerald-500/20 to-emerald-400/10",
    icon: (
      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: "Operations",
    text: "Automate back-office workflows, reduce costs and improve operational efficiency.",
    bg: "from-purple-500/20 to-purple-400/10",
    icon: (
      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
  {
    title: "Analytics & Insights",
    text: "Data-driven decisions with real-time reporting, forecasting and performance tracking.",
    bg: "from-orange-500/20 to-orange-400/10",
    icon: (
      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const products = [
{
title: "Google Hotel Ads & Booking Engine",
subtitle: "INCREASE DIRECT BOOKINGS",
features: [
"Commission-free reservations",
"Google Hotel Ads visibility",
"Secure online payments",
"Automated cancellation management",
],
},

{
title: "Hotel Website Development",
subtitle: "TURN VISITORS INTO GUESTS",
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
features: [
"Demand-driven pricing",
"Competitor rate monitoring",
"Occupancy-based adjustments",
"AI-powered recommendations",
],
},

{
title: "Front Office Management",
subtitle: "DELIVER BETTER GUEST EXPERIENCES",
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
features: [
"Mobile check-in and check-out",
"Digital room requests",
"Guest self-service options",
"Contactless experiences",
],
},
];


const icons = [
  Globe,
  MonitorSmartphone,
  Database,
  Brain,
  Hotel,
  MessageCircle,
  BarChart3,
  Receipt,
];
const comparisonRows = [
  {
    category: "Operations",
    items: [
      {
        feature: "Booking Engine",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Front Desk PMS",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Housekeeping",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Room Inventory",
        essential: true,
        growth: true,
        enterprise: true,
      },
    ],
  },

  {
    category: "Guest Experience",
    items: [
      {
        feature: "Guest Portal",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Guest CRM",
        essential: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "AI Assistant",
        essential: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "WhatsApp Automation",
        essential: false,
        growth: true,
        enterprise: true,
      },
    ],
  },

  {
    category: "Revenue & Analytics",
    items: [
      {
        feature: "Smart Pricing",
        essential: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Revenue Forecasting",
        essential: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Business Intelligence",
        essential: false,
        growth: false,
        enterprise: true,
      },
      {
        feature: "Executive Reporting",
        essential: false,
        growth: false,
        enterprise: true,
      },
    ],
  },

  {
    category: "Platform & Integrations",
    items: [
      {
        feature: "OTA Connectivity",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Payment Gateway",
        essential: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Open API",
        essential: false,
        growth: false,
        enterprise: true,
      },
      {
        feature: "White Label",
        essential: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
];
const pricingData: Record<string, Plan[]> = {
  "Elite": [
    {
      title: "Elite",
      audience: "For Boutique Hotels",
      price: "$79",
      description: "Perfect for independent properties.",
      icon: Hotel,
      featured: false,
      features: [
        "Increase direct bookings",
        "Reduce manual work",
        "Centralize operations",
      ],
    },
    {
      title: "Essential",
      audience: "For Growing Hotels",
      price: "$149",
      description: "Automation and guest engagement tools.",
      icon: TrendingUp,
      featured: true,
      features: [
        "+38% Direct Bookings",
        "+24% Revenue Growth",
        "Automated Guest Journeys",
      ],
    },
    {
      title: "Enterprise",
      audience: "Large Independent Properties",
      price: "Custom",
      description: "Advanced infrastructure and support.",
      icon: Building2,
      featured: false,
      features: [
        "Advanced Analytics",
        "Custom Integrations",
        "Priority Support",
      ],
    },
  ],

  Essential: [
    {
      title: "Group Starter",
      audience: "Small Hotel Groups",
      price: "$199",
      description: "Manage multiple properties easily.",
      icon: Hotel,
      featured: false,
      features: [
        "Multi-property Dashboard",
        "Shared Inventory",
        "Group Reporting",
      ],
    },
    {
      title: "Group Pro",
      audience: "Growing Chains",
      price: "$299",
      description: "Centralized operations and automation.",
      icon: TrendingUp,
      featured: true,
      features: [
        "Cross-property Insights",
        "Automation Workflows",
        "Revenue Management",
      ],
    },
    {
      title: "Group Enterprise",
      audience: "Large Hospitality Brands",
      price: "Custom",
      description: "Enterprise-level scalability.",
      icon: Building2,
      featured: false,
      features: [
        "Unlimited Properties",
        "Dedicated Success Team",
        "Custom APIs",
      ],
    },
  ],

  Resort: [
    {
      title: "Resort Core",
      audience: "Boutique Resorts",
      price: "$129",
      description: "Manage bookings and experiences.",
      icon: Hotel,
      featured: false,
      features: [
        "Spa Management",
        "Room Packages",
        "Guest Profiles",
      ],
    },
    {
      title: "Resort Growth",
      audience: "Luxury Resorts",
      price: "$249",
      description: "Revenue and experience optimization.",
      icon: TrendingUp,
      featured: true,
      features: [
        "Upsell Automation",
        "Guest Journey Flows",
        "Advanced Analytics",
      ],
    },
    {
      title: "Resort Elite",
      audience: "Destination Resorts",
      price: "Custom",
      description: "Premium enterprise solution.",
      icon: Building2,
      featured: false,
      features: [
        "Custom Workflows",
        "AI Forecasting",
        "Enterprise Integrations",
      ],
    },
  ],

  Enterprise: [
    {
      title: "Enterprise Core",
      audience: "Large Organizations",
      price: "$499",
      description: "Centralized operations platform.",
      icon: Hotel,
      featured: false,
      features: [
        "Unified Dashboard",
        "Security Controls",
        "Reporting",
      ],
    },
    {
      title: "Enterprise Plus",
      audience: "Global Hospitality Brands",
      price: "$999",
      description: "Enterprise-grade intelligence.",
      icon: TrendingUp,
      featured: true,
      features: [
        "AI Revenue Engine",
        "Predictive Analytics",
        "Advanced Automation",
      ],
    },
    {
      title: "Enterprise Custom",
      audience: "Global Chains",
      price: "Custom",
      description: "Tailored solution for large brands.",
      icon: Building2,
      featured: false,
      features: [
        "Custom Development",
        "Dedicated Team",
        "Unlimited Scale",
      ],
    },
  ],
};
export default function Home() {
  const [open, setOpen] = useState("");
  const cardsPerPage = 4;
const [activeTab, setActiveTab] = useState("Elite");
const [currentPage, setCurrentPage] = useState(0);

const totalPages = Math.ceil(products.length / cardsPerPage);

const paginatedProducts = products.slice(
  currentPage * cardsPerPage,
  currentPage * cardsPerPage + cardsPerPage
);
 const [activePlan, setActivePlan] = useState("growth");

  const comparisonData = [
    {
      feature: "Booking Engine",
      essential: true,
      growth: true,
      enterprise: true,
    },
    {
      feature: "Property Management System",
      essential: true,
      growth: true,
      enterprise: true,
    },
    {
      feature: "Housekeeping",
      essential: true,
      growth: true,
      enterprise: true,
    },
    {
      feature: "Guest CRM",
      essential: false,
      growth: true,
      enterprise: true,
    },
    {
      feature: "AI Assistant",
      essential: false,
      growth: true,
      enterprise: true,
    },
    {
      feature: "Revenue Intelligence",
      essential: false,
      growth: true,
      enterprise: true,
    },
    {
      feature: "White Label",
      essential: false,
      growth: false,
      enterprise: true,
    },
    {
      feature: "Open API",
      essential: false,
      growth: false,
      enterprise: true,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroBanner />
      
<FadeInSection delay={50}>
  <section className="py-28 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-5">
          <div className="inline-block mb-8 relative">
            <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-white px-6 py-2 bg-[#741917] rounded-lg shadow-amber-500/25 shadow-lg relative">
              Featured Story
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
              <span className="absolute -bottom-1 -left-1 w-4 h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
            </span>
          </div>

          <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-onest font-semibold leading-[1.1] tracking-[-0.03em] text-[#2b3433]">
            Behind Every
            <br />
            Intelligent
            <br />
            Decision
          </h2>

          <p className="mt-6 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-sm font-onest">
            Discover how AI-powered workflows help businesses
            automate operations, improve efficiency and create
            exceptional customer experiences.
          </p>

          <button className="mt-8 inline-flex items-center gap-3 border border-neutral-300 rounded-full px-6 py-3 text-sm font-medium bg-[#741917] text-white hover:bg-[#5c1311] hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            Watch Full Story
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </button>
        </div>

        {/* Right Video */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto w-full max-w-[1120px]">
            {/* Black Frame with gradient border */}
            <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[32px] border-2 border-black/10 bg-gradient-to-br from-[#741917] via-[#5c1311] to-black p-[3px] shadow-[0_25px_70px_rgba(0,0,0,0.16)]">
              <div className="relative overflow-hidden rounded-[29px] bg-black">
                {/* Video player controls bar */}
                <div className="flex items-center justify-between rounded-t-[29px] bg-[#111111] px-4 py-2.5 sm:px-5 sm:py-3">
                  <div className="flex items-center gap-2">
                    <div className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-neutral-500 bg-black sm:h-4 sm:w-4">
                      <div className="h-1.5 w-1.5 rounded-full bg-neutral-400 sm:h-2 sm:w-2" />
                      <div className="absolute inset-[2px] rounded-full border border-neutral-600" />
                    </div>
                    <span className="text-[10px] font-medium text-neutral-400 sm:text-xs">
                      BLACKSTONE AI
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-neutral-600 sm:h-2 sm:w-2" />
                    <div className="h-1.5 w-1.5 rounded-full bg-neutral-600 sm:h-2 sm:w-2" />
                    <div className="h-1.5 w-1.5 rounded-full bg-[#741917] sm:h-2 sm:w-2" />
                  </div>
                </div>

                {/* Video */}
                <div className="overflow-hidden bg-[#050505]">
                  <video
                    src="/BLACKSTONE_AI_Hotel_Management_S…_202606251210.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-[260px] sm:h-[380px] md:h-[440px] lg:h-[420px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</FadeInSection>

      <ImpactResults/>
      <CoreServicesShowcase/>
      <WhySwitchSection/>
<FadeInSection delay={100}>
  <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
    <style>{`
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .fade-in-section { animation: fadeInUp 0.8s cubic-bezier(0.16,1,0.3,1) both; }
      @media (prefers-reduced-motion: reduce) {
        .fade-in-section { animation: none; }
      }
    `}</style>

    {/* Background */}
    <div
      className="absolute inset-0 bg-cover bg-center opacity-[0.02] sm:opacity-[0.03]"
      style={{ backgroundImage: "url('/section-bg.png')" }}
    />

    {/* Decorative Blur */}
    <div className="absolute -top-24 sm:-top-32 -left-24 sm:-left-32 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-blue-100 blur-[80px] sm:blur-[120px] opacity-60" />
    <div className="absolute -bottom-24 sm:-bottom-32 -right-24 sm:-right-32 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-violet-100 blur-[80px] sm:blur-[120px] opacity-60" />

    {/* Grid Pattern Overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:60px_60px] opacity-20" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">

        {/* ============ LEFT CONTENT ============ */}
        <div className="flex flex-col h-full">
          <div className="inline-block mb-4 sm:mb-5 relative">
            <span className="inline-block text-[10px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
              Hospitality Solutions
              <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
              <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
            Solutions
            <br />
            Built For
            <br />
            Every
            <br />
            <span className="bg-[#741917] bg-clip-text text-transparent">
              Hospitality
            </span>
            <br />
            Model
          </h2>

          <p className="mt-3 sm:mt-4 text-slate-600 text-sm sm:text-md lg:text-lg max-w-xl leading-relaxed">
            Powerful infrastructure designed to simplify operations,
            elevate guest experiences and accelerate revenue growth
            across every hospitality business model.
          </p>

          {/* Features - Now with 4 items to match right side height */}
          <div className="mt-8 space-y-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex gap-3 sm:gap-4 items-start">
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-gradient-to-br ${f.bg} flex items-center justify-center text-md sm:text-lg flex-shrink-0 mt-0.5`}
                >
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900">
                    {f.title}
                  </h4>
                  <p className="text-[12px] sm:text-sm text-slate-500 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============ RIGHT CARDS ============ */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {SOLUTIONS.map((item, index) => (
            <div
              key={index}
              className="
                relative group
                bg-white/95 backdrop-blur-sm
                rounded-xl sm:rounded-2xl
                border border-slate-200/80
                shadow-[0_2px_12px_rgba(15,23,42,0.06)]
                overflow-hidden
                hover:-translate-y-0.5
                hover:shadow-[0_8px_30px_rgba(15,23,42,0.12)]
                transition-all duration-300
                flex items-stretch
                hover:border-[#741917]/30
                min-h-[80px] sm:min-h-[85px] lg:min-h-[90px]
              "
            >
              {/* Icon Panel */}
              <div
                className={`
                  relative w-[70px] sm:w-[80px] lg:w-[90px]
                  bg-gradient-to-br ${item.gradient}
                  text-white flex flex-col items-center justify-center gap-0.5
                  flex-shrink-0
                  px-2 py-2.5
                `}
              >
                <span className="text-white drop-shadow-lg flex items-center justify-center">
                  {item.icon}
                </span>
                <span className="text-[6px] sm:text-[7px] lg:text-[8px] font-extrabold uppercase tracking-[0.15em] text-white/95 text-center leading-tight">
                  {item.badge}
                </span>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 px-3 sm:px-4 lg:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs sm:text-sm lg:text-base font-extrabold text-slate-900 tracking-tight leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs lg:text-[13px] text-slate-600 mt-0.5 leading-relaxed font-medium line-clamp-2">
                    {item.text}
                  </p>
                  
                  <div className="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[7px] sm:text-[8px] font-semibold text-[#741917] uppercase tracking-wider">
                      Learn more →
                    </span>
                  </div>
                </div>

                <button
                  className="
                    shrink-0 w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9
                    rounded-full bg-white shadow-md border border-slate-200
                    flex items-center justify-center text-sm sm:text-base text-slate-600
                    hover:translate-x-0.5 hover:shadow-lg transition-all duration-300
                    group-hover:bg-[#741917] group-hover:text-white group-hover:border-[#741917]
                    hover:scale-105
                  "
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>

              {/* Decorative Corner */}
              <div
                className={`absolute bottom-0 right-0 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-tl ${item.gradient} opacity-10 [clip-path:polygon(100%_100%,0_100%,100%_0)] group-hover:opacity-20 transition-opacity duration-300`}
              />
              
              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          ))}
        </div>

      </div>
    </div>
  </section>
</FadeInSection>
<FadeInSection delay={150}>
  <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">

      <div
        className="
          relative
          overflow-hidden
          rounded-[24px] sm:rounded-[32px] lg:rounded-[42px]
          border border-slate-200
          bg-black
          p-6 sm:p-8 lg:p-14
          shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:shadow-[0_30px_80px_rgba(15,23,42,0.08)]
        "
      >

        {/* Decorative Background */}
        <div
          className="
            absolute
            top-[-100px] sm:top-[-150px]
            right-[-80px] sm:right-[-100px]
            w-[300px] sm:w-[500px]
            h-[300px] sm:h-[500px]
            rounded-full
            bg-blue-100/60
            blur-[80px] sm:blur-[120px]
          "
        />

        <div
          className="
            absolute
            bottom-[-150px] sm:bottom-[-200px]
            left-[-100px] sm:left-[-150px]
            w-[400px] sm:w-[600px]
            h-[400px] sm:h-[600px]
            rounded-full
            bg-sky-100/70
            blur-[100px] sm:blur-[150px]
          "
        />

        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]
            bg-[size:40px_40px_sm:80px_80px]
          "
        />

        {/* Content - Grid with equal columns */}
        <div className="relative z-20 grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-stretch">

          {/* ============ LEFT SIDE ============ */}
          <div className="flex flex-col justify-start">
            <div>
              <div className="inline-block mb-4 sm:mb-6 lg:mb-8 relative">
                <span className="inline-block text-[8px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white px-3 sm:px-6 py-1.5 sm:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
                  Mobile Experience
                  <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                  <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-4 sm:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-100">
                Run your hotel.
                <br />
                From anywhere.
              </h2>

              <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                All the tools you need to manage your property,
                deliver exceptional stays and grow your business
                from one beautifully designed platform.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="mt-8 sm:mt-10">
              <div className="space-y-3 sm:space-y-4">
                {[
                  {
                    title: "Reservations & Calendar",
                    desc: "Manage bookings and availability in real-time.",
                    icon: (
                      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                  {
                    title: "Housekeeping & Tasks",
                    desc: "Assign, track and complete daily operations.",
                    icon: (
                      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                    ),
                  },
                  {
                    title: "Revenue & Analytics",
                    desc: "Track performance and improve profitability.",
                    icon: (
                      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="
                      bg-white/90
                      backdrop-blur-xl
                      rounded-2xl sm:rounded-3xl
                      border
                      border-white
                      p-4 sm:p-5
                      flex
                      items-start
                      gap-3 sm:gap-4
                      shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                      hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)]
                      transition-all
                      duration-300
                    "
                  >
                    <div
                      className="
                        w-12 h-12 sm:w-14 sm:h-14
                        rounded-xl sm:rounded-2xl
                        bg-gradient-to-br
                        from-slate-600
                        to-slate-400
                        flex
                        items-center
                        justify-center
                        text-white
                        shrink-0
                      "
                    >
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-base sm:text-lg">
                        {item.title}
                      </h4>
                      <p className="text-slate-500 mt-0.5 sm:mt-1 text-xs sm:text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ============ RIGHT VISUAL ============ */}
          <div className="relative flex items-center justify-center min-h-[450px] sm:min-h-[550px] lg:min-h-[650px]">

            {/* LEFT IMAGE - Hidden on mobile, visible on tablet+ */}
            <div
              className="
                hidden sm:block
                absolute
                left-0
                top-1/2 -translate-y-1/2
                w-[160px] sm:w-[200px] lg:w-[260px]
                h-[220px] sm:h-[260px] lg:h-[320px]
                rounded-[24px] sm:rounded-[30px] lg:rounded-[36px]
                overflow-hidden
                border-[4px] sm:border-[5px]
                border-white
                shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:shadow-[0_30px_60px_rgba(0,0,0,0.15)]
                rotate-[-6deg]
                z-10
              "
            >
              <img
                src="/card-bg1.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* RIGHT IMAGE - Hidden on mobile, visible on tablet+ */}
            <div
              className="
                hidden sm:block
                absolute
                right-0
                top-1/2 -translate-y-1/2
                w-[160px] sm:w-[200px] lg:w-[260px]
                h-[220px] sm:h-[260px] lg:h-[320px]
                rounded-[24px] sm:rounded-[30px] lg:rounded-[36px]
                overflow-hidden
                border-[4px] sm:border-[5px]
                border-white
                shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:shadow-[0_30px_60px_rgba(0,0,0,0.15)]
                rotate-[6deg]
                z-10
              "
            >
              <img
                src="/card-bg2.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Soft Glass Behind Phone - Hidden on mobile */}
            <div
              className="
                hidden sm:block
                absolute
                w-[280px] sm:w-[340px] lg:w-[400px]
                h-[280px] sm:h-[340px] lg:h-[400px]
                rounded-full
                bg-white/50
                backdrop-blur-3xl
                border
                border-white/60
                z-0
              "
            />

            {/* PHONE */}
            <div className="relative mt-18 z-30">
              <img
                src="/hand1.png"
                alt=""
                className="
                  border-[4px] sm:border-[5px] lg:border-[6px]
                  border-white
                  rounded-[32px] sm:rounded-[36px] lg:rounded-[40px]
                  h-[380px] sm:h-[480px] lg:h-[600px]
                  object-contain
                  drop-shadow-[0_20px_50px_rgba(0,0,0,0.20)] sm:drop-shadow-[0_40px_80px_rgba(0,0,0,0.25)]
                "
              />
            </div>

            {/* ANALYTICS CARD */}
            <div
              className="
                absolute
                left-2 sm:left-6 lg:left-8
                bottom-8 sm:bottom-12 lg:bottom-16
                z-40
                bg-white/95
                backdrop-blur-xl
                rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]
                border
                border-white
                px-3 sm:px-4 lg:px-5
                py-2 sm:py-3 lg:py-4
                shadow-[0_15px_30px_rgba(0,0,0,0.10)] sm:shadow-[0_20px_40px_rgba(0,0,0,0.12)]
              "
            >
              <p className="text-[8px] sm:text-xs uppercase tracking-wider text-slate-500">
                Occupancy
              </p>

              <h4 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 mt-0.5 sm:mt-1">
                72%
              </h4>

              <div className="mt-1 sm:mt-2 text-green-600 text-[10px] sm:text-sm font-semibold">
                ↑ 12% This Month
              </div>
            </div>

            {/* FLOATING HOTEL CARD - Hidden on mobile */}
            <div
              className="
                hidden sm:block
                absolute
                right-2 sm:right-4 lg:right-6
                bottom-12 sm:bottom-16 lg:bottom-20
                z-40
                bg-white/95
                backdrop-blur-xl
                rounded-[20px] sm:rounded-[24px] lg:rounded-[28px]
                border
                border-white
                px-4 sm:px-6 lg:px-8
                py-4 sm:py-5 lg:py-7
                text-center
                shadow-[0_20px_40px_rgba(0,0,0,0.10)] sm:shadow-[0_25px_50px_rgba(0,0,0,0.12)]
              "
            >
              <div
                className="
                  w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16
                  rounded-full
                  bg-gradient-to-br
                  from-blue-100
                  to-sky-200
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-2 sm:mb-3 lg:mb-4
                  text-slate-700
                "
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>

              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                Your Hotel
              </h4>

              <p className="text-slate-500 text-[10px] sm:text-sm mt-0.5 sm:mt-1">
                In Your Hand
              </p>
            </div>

            {/* Floating Revenue Badge - Hidden on mobile */}
            <div
              className="
                hidden sm:block
                absolute
                top-6 sm:top-8 lg:top-10
                right-10 sm:right-14 lg:right-20
                bg-white
                rounded-xl sm:rounded-2xl
                px-3 sm:px-4
                py-2 sm:py-3
                shadow-[0_10px_25px_rgba(0,0,0,0.06)] sm:shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                border
                border-slate-100
                z-40
              "
            >
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-[8px] sm:text-xs text-slate-500">
                  Revenue
                </p>
              </div>

              <h5 className="font-black text-slate-900 text-base sm:text-lg">
                $24.6K
              </h5>
            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</FadeInSection>
<FadeInSection delay={200}>
  <section className="py-16 sm:py-20 lg:py-24 bg-[#FDF8F3] overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">

      <div className="relative rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-[#F2E8DE] bg-[#FFFDFB] p-4 sm:p-6 md:p-8 lg:p-14 overflow-hidden">

        {/* Background Effects - Updated to maroon tones */}
        <div className="absolute -left-20 sm:-left-32 top-10 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full bg-[#741917]/10 blur-[80px] sm:blur-[120px] opacity-60" />
        <div className="absolute -right-20 sm:-right-32 bottom-0 w-[220px] sm:w-[320px] h-[220px] sm:h-[320px] rounded-full bg-[#741917]/5 blur-[80px] sm:blur-[120px] opacity-60" />
        


        <div className="relative z-10">

          {/* Header - Updated with maroon theme */}
          <div className="text-center max-w-3xl mx-auto">

            <div className="inline-block mb-3 sm:mb-4 md:mb-5 relative">
              <span className="inline-block text-[10px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
                Plans & Pricing
                <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
              Choose The Setup That Fits Your Property.
            </h2>

            <p className="mt-3 text-sm sm:text-md md:text-xl text-slate-900 leading-relaxed px-3 sm:px-4 md:px-6 lg:px-8 max-w-3xl mx-auto">
              Built for boutique hotels, resorts, vacation rentals and
              hospitality groups.
            </p>

          </div>

          {/* Tabs - Updated with maroon */}
          <div className="flex justify-center mt-6 sm:mt-8 lg:mt-10">
            <div className="bg-[#F5EFE9] rounded-full p-1.5 flex flex-wrap gap-1 max-w-full overflow-x-auto">
              {[
                "Elite",
                "Essential",
              ].map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    px-3 sm:px-4 md:px-6
                    py-2 sm:py-3
                    rounded-full
                    text-[10px] sm:text-xs md:text-sm
                    font-medium
                    transition-all
                    whitespace-nowrap
                    
                    ${
                      activeTab === tab
                        ? "bg-[#741917] text-white shadow-sm"
                        : "text-[#7B7269] hover:text-[#741917]"
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-8 sm:mt-10 lg:mt-14">

            {pricingData[activeTab]?.map((plan, index) => {
              const Icon = plan.icon;

              return (
                <div
                  key={index}
                  className={`
                    relative
                    bg-white
                    rounded-[20px] sm:rounded-[24px] lg:rounded-[30px]
                    p-5 sm:p-6 md:p-8
                    transition-all
                    duration-300
                    border
                    
                    ${
                      plan.featured
                        ? "border-[#741917] shadow-[0_20px_50px_rgba(116,25,23,0.15)] sm:shadow-[0_25px_60px_rgba(116,25,23,0.18)]"
                        : "border-[#EFE7DF] hover:border-[#741917]/30"
                    }
                  `}
                >

                  {/* Recommended Ribbon - Updated maroon */}
                  {plan.featured && (
                    <div
                      className="
                        absolute
                        top-0
                        right-0
                        bg-[#741917]
                        text-white
                        text-[8px] sm:text-xs
                        font-semibold
                        px-3 sm:px-5
                        py-1.5 sm:py-2
                        rounded-bl-2xl
                        rounded-tr-[20px] sm:rounded-tr-[24px] lg:rounded-tr-[30px]
                        shadow-md
                      "
                    >
                      ⭐ Recommended
                    </div>
                  )}

                  {/* Icon - Updated maroon */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#741917]/10 flex items-center justify-center group-hover:bg-[#741917]/20 transition-colors">
                    <Icon size={18} className="sm:text-[22px] text-[#741917]" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 sm:mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2D241D]">
                    {plan.title}
                  </h3>

                  <p className="mt-1 text-[#8C8178] text-xs sm:text-sm font-medium">
                    {plan.audience}
                  </p>

                  {/* Description */}
                  <p className="mt-4 sm:mt-6 text-[#8C8178] text-sm sm:text-base leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Features - Updated with maroon dots */}
                  <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">

                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 sm:gap-3 text-[#5A5048]"
                      >
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#741917] flex-shrink-0" />
                        <span className="text-xs sm:text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}

                  </ul>

                  {/* Pricing */}
                  <div className="mt-8 sm:mt-10">

                    <p className="text-xs sm:text-sm text-[#8C8178]">
                      Starting from
                    </p>

                    <div className="flex items-end gap-2 mt-2">

                      <h4 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2D241D]">
                        {plan.price}
                      </h4>

                      {plan.price !== "Custom" && (
                        <span className="text-[#8C8178] mb-1 sm:mb-2 text-xs sm:text-sm">
                          / month
                        </span>
                      )}

                    </div>

                  </div>

                  {/* CTA - Updated maroon */}
                  <button
                    className={`
                      w-full
                      mt-6 sm:mt-8
                      py-3 sm:py-4
                      rounded-xl
                      font-semibold
                      text-sm sm:text-base
                      transition-all
                      duration-300
                      relative
                      overflow-hidden
                      
                      ${
                        plan.featured
                          ? "bg-[#741917] text-white hover:bg-[#5f1412] shadow-lg shadow-[#741917]/25"
                          : "border-2 border-[#741917] text-[#741917] hover:bg-[#741917] hover:text-white"
                      }
                    `}
                  >
                    <span className="relative z-10">Get Pricing</span>
                    {plan.featured && (
                      <span className="absolute inset-0 bg-gradient-to-r from-[#741917] to-[#5f1412] opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </button>

                  {/* Decorative corner - Updated maroon */}
                  <div className={`absolute bottom-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tl from-[#741917]/5 to-transparent [clip-path:polygon(100%_100%,0_100%,100%_0)]`} />

                </div>
              );
            })}

          </div>

          {/* Bottom note - New addition */}
          <div className="text-center mt-8 sm:mt-10">
            <p className="text-lg sm:text-lg text-[#8C8178]">
              All plans include 24/7 support · Free migration · No hidden fees
            </p>
            <div className="flex items-center justify-center gap-3 mt-3">
              <div className="flex items-center gap-1.5">
                <svg className="w-3 h-3 text-[#741917]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[19px] sm:text-lg text-[#5A5048]">No credit card required</span>
              </div>
              <span className="w-px h-4 bg-[#EFE7DF]" />
              <div className="flex items-center gap-1.5">
                <svg className="w-3 h-3 text-[#741917]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[19px] sm:text-lg text-[#5A5048]">Cancel anytime</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</FadeInSection>
<FadeInSection delay={250}>
  <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-[#F7F7F4]">
    
    {/* Background Effects */}
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -left-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-amber-200/30 rounded-full blur-[100px] sm:blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-orange-200/30 rounded-full blur-[100px] sm:blur-[140px]" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

      <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-stretch">

        {/* LEFT SIDE */}
        <div className="flex flex-col space-y-4 sm:space-y-5 lg:space-y-6">

          <div>
            <div className="inline-block mb-3 sm:mb-4 lg:mb-6 relative">
          <span className="inline-block text-[10px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
                Contact Us
                <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-4 sm:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
              See How Modern Hotels
              Outperform The Competition.
            </h2>

            <p className="mt-2 sm:mt-3 lg:mt-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              Automate operations, increase direct bookings,
              optimize revenue, and deliver exceptional guest
              experiences from one intelligent platform.
            </p>
          </div>

 {/* Feature Cards - Maroon Theme */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
  {[
    {
      title: "Operations",
      desc: "Manage reservations, housekeeping, front desk and guest services.",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#741917]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: "Revenue",
      desc: "Increase occupancy and maximize room revenue automatically.",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#741917]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Integrations",
      desc: "Connect OTAs, payment gateways and business tools.",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#741917]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ].map((item) => (
    <div
      key={item.title}
      className="
        group
        bg-white/90
        backdrop-blur-sm
        rounded-xl sm:rounded-2xl
        p-3 sm:p-4
        border
        border-[#741917]/10
        shadow-[0_4px_12px_rgba(116,25,23,0.06)]
        
      
        overflow-hidden
      "
    >
      {/* Maroon fade shade gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#741917]/5 via-[#741917]/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Top accent bar - maroon */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#741917] via-[#741917]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Icon with maroon circle background */}
      <div className="relative z-10 flex items-start gap-3">
        <div className="
          w-8 h-8 sm:w-9 sm:h-9
          rounded-lg
          bg-[#741917]/10
          flex items-center justify-center
          shrink-0
          group-hover:bg-[#741917]/20
          transition-all duration-300
        ">
          {item.icon}
        </div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-slate-900 text-sm sm:text-base group-hover:text-[#741917] transition-colors duration-300">
            {item.title}
          </h4>
          <p className="mt-1 sm:mt-2 text-xs text-slate-600 leading-relaxed">
            {item.desc}
          </p>
          

        </div>
      </div>
      
      {/* Decorative corner element */}
      <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-[#741917]/5 to-transparent [clip-path:polygon(100%_100%,0_100%,100%_0)] group-hover:from-[#741917]/10 transition-all duration-300" />
    </div>
  ))}
</div>

          {/* Success Story */}
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 sm:p-6 shadow-xl flex-1">

            <div className="flex items-end gap-3 sm:gap-4">

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                39%
              </h3>

              <p className="font-semibold text-slate-200 text-xs sm:text-sm max-w-xs">
                Increase in RevPAR through automation and
                direct booking growth.
              </p>

            </div>

            <blockquote className="mt-4 sm:mt-5 text-base sm:text-lg font-medium text-white leading-relaxed">
              "The platform transformed how we manage
              bookings and guest communication. Occupancy,
              revenue and guest satisfaction improved
              significantly."
            </blockquote>

            <div className="mt-4 sm:mt-5">
              <p className="font-bold text-white text-sm sm:text-base">
                Romain Stern
              </p>

              <p className="text-slate-400 text-xs">
                Head of Revenue Strategy
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE - Premium Form */}
        <div
          className="
            relative
            overflow-hidden
            rounded-2xl sm:rounded-3xl lg:rounded-[32px]
            p-5 sm:p-6 lg:p-8
            bg-gradient-to-br
            from-slate-950
            via-slate-900
            to-slate-800
            border border-slate-700/50
            shadow-[0_20px_60px_rgba(15,23,42,0.25)] sm:shadow-[0_30px_80px_rgba(15,23,42,0.30)]
            flex flex-col
          "
        >

          {/* Glow Effects */}
          <div className="absolute -top-32 -right-24 w-48 sm:w-72 h-48 sm:h-72 bg-amber-500/20 rounded-full blur-[80px] sm:blur-[120px]" />
          <div className="absolute -bottom-32 -left-24 w-48 sm:w-72 h-48 sm:h-72 bg-orange-500/20 rounded-full blur-[80px] sm:blur-[120px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col flex-1">

            {/* Trust Badge */}
            <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">

              <div className="h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full bg-emerald-400 animate-pulse" />

              <span className="text-[10px] sm:text-xs font-medium text-slate-300">
                Trusted by 500+ Hotels & Resorts
              </span>

            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
              Request a Demo
            </h3>

            <p className="mt-2 sm:mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
              Discover how Blackstone AI helps hotels increase
              bookings, automate operations, and deliver
              exceptional guest experiences.
            </p>

            <form className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 flex-1 flex flex-col">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="First Name"
                  className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-amber-400 text-xs sm:text-sm transition"
                />

                <input
                  placeholder="Last Name"
                  className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-amber-400 text-xs sm:text-sm transition"
                />
              </div>

              <input
                placeholder="Business Email"
                className="w-full h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-amber-400 text-xs sm:text-sm transition"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Phone Number"
                  className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-amber-400 text-xs sm:text-sm transition"
                />

                <input
                  placeholder="Property Name"
                  className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-amber-400 text-xs sm:text-sm transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <select className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-slate-300 text-xs sm:text-sm focus:border-amber-400 transition">
                  <option className="text-slate-900">Property Type</option>
                  <option className="text-slate-900">Hotel</option>
                  <option className="text-slate-900">Resort</option>
                  <option className="text-slate-900">Villa</option>
                  <option className="text-slate-900">Homestay</option>
                </select>

                <select className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-slate-300 text-xs sm:text-sm focus:border-amber-400 transition">
                  <option className="text-slate-900">Number of Rooms</option>
                  <option className="text-slate-900">1-20</option>
                  <option className="text-slate-900">21-50</option>
                  <option className="text-slate-900">51-100</option>
                  <option className="text-slate-900">100+</option>
                </select>

              </div>

              <textarea
                rows={3}
                placeholder="Tell us your biggest operational challenge..."
                className="
                  w-full
                  p-3 sm:p-4
                  rounded-lg sm:rounded-xl
                  bg-white/5
                  border border-white/10
                  text-white
                  placeholder:text-slate-400
                  resize-none
                  outline-none
                  focus:border-amber-400
                  text-xs sm:text-sm
                  transition
                  flex-1
                "
              />

              {/* Benefits */}
              <div className="grid grid-cols-2 gap-2">

                <div className="text-[10px] sm:text-xs text-slate-300">
                  ✓ Free Consultation
                </div>

                <div className="text-[10px] sm:text-xs text-slate-300">
                  ✓ Custom Walkthrough
                </div>

                <div className="text-[10px] sm:text-xs text-slate-300">
                  ✓ No Commitment
                </div>

                <div className="text-[10px] sm:text-xs text-slate-300">
                  ✓ Fast Implementation
                </div>

              </div>

              {/* CTA */}
              <button
                type="submit"
                className="
                  w-full
                  h-10 sm:h-11
                  rounded-full
                  bg-[#741917]
                  text-white
                  font-semibold
                  text-xs sm:text-sm
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-amber-500/25
                  mt-auto
                "
              >
                Schedule My Demo
              </button>

              <p className="text-center text-[8px] sm:text-[10px] text-slate-400 mt-2">
                By submitting this form, you agree to receive
                communications regarding Blackstone AI products
                and services.
              </p>

            </form>

          </div>

        </div>

      </div>

    </div>
  </section>
</FadeInSection>

      <Footer/>
    </div>
  );
}