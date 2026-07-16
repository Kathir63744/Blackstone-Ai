"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import TypingText from "./TypingText";

interface Badge {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  x: number;
  y: number;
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
// ECOSYSTEM ZIGZAG — layout constants
// ======================================================
const ICON_SIZE = 104;
const RING_SCALE = 1.1;
const COLUMN_WIDTH = 140;
const COLUMN_GAP = 4;
const COLUMN_HEIGHT = 260;

// Reduced blink animation - only subtle pulse
const BLINK_SEGMENT = 700;
const LINE_STAGGER = 90;
const LINE_DRAW_DURATION = 600;
const RAIL_DRAW_DURATION = 1400;

const services = [
  { icon: "🏨", name: "PMS", subtitle: "CORE OPS", color: "from-emerald-400 to-emerald-600", ring: "border-emerald-300", offset: 26 },
  { icon: "📅", name: "Booking", subtitle: "REVENUE", color: "from-sky-400 to-sky-600", ring: "border-sky-300", offset: 96 },
  { icon: "🔍", name: "Google Hotels", subtitle: "VISIBILITY", color: "from-violet-400 to-violet-600", ring: "border-violet-300", offset: 26 },
  { icon: "🧹", name: "HouseKeeping", subtitle: "AUTOMATION", color: "from-fuchsia-400 to-fuchsia-600", ring: "border-fuchsia-300", offset: 96 },
  { icon: "🤖", name: "AI Pricing", subtitle: "SMART RATES", color: "from-rose-400 to-rose-600", ring: "border-rose-300", offset: 26 },
  { icon: "📊", name: "Dashboards", subtitle: "ANALYTICS", color: "from-amber-400 to-amber-600", ring: "border-amber-300", offset: 96 },
  { icon: "📈", name: "SEO Websites", subtitle: "GROWTH", color: "from-cyan-400 to-cyan-600", ring: "border-cyan-300", offset: 26 },
  { icon: "🔄", name: "OTA Sync", subtitle: "CHANNELS", color: "from-indigo-400 to-indigo-600", ring: "border-indigo-300", offset: 96 },
];

const BLINK_TOTAL = services.length * BLINK_SEGMENT;

const HeroBanner = () => {
  const [activeBadges, setActiveBadges] = useState<string[]>([]);
  const [badgePositions, setBadgePositions] = useState<Record<string, { x: number; y: number }>>({});
  const [isHolding, setIsHolding] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const ecosystemSectionRef = useRef(null);
  const [ecosystemZigzagVisible, setEcosystemZigzagVisible] = useState(false);
  const [linesDrawn, setLinesDrawn] = useState(false);

  const badgeData: Badge[] = [
    { id: "pms", name: "PMS", subtitle: "CORE OPS", icon: "🏨", x: 25, y: 28 },
    { id: "booking", name: "Booking", subtitle: "REVENUE", icon: "📅", x: 50, y: 18 },
    { id: "google", name: "Google Hotels", subtitle: "VISIBILITY", icon: "🔍", x: 75, y: 28 },
    { id: "housekeeping", name: "HouseKeeping", subtitle: "AUTOMATION", icon: "🧹", x: 15, y: 50 },
    { id: "pricing", name: "AI Pricing", subtitle: "SMART RATES", icon: "🤖", x: 85, y: 50 },
    { id: "dashboards", name: "Dashboards", subtitle: "ANALYTICS", icon: "📊", x: 25, y: 72 },
    { id: "seo", name: "SEO Websites", subtitle: "GROWTH", icon: "🌐", x: 50, y: 82 },
    { id: "ota", name: "OTA Sync", subtitle: "CHANNELS", icon: "🔄", x: 75, y: 72 },
  ];

  const topContentRef = useRef<HTMLDivElement>(null);
  const [topContentVisible, setTopContentVisible] = useState(false);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const [ecosystemVisible, setEcosystemVisible] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [ctaVisible, setCtaVisible] = useState(false);

  // Words to cycle through in the typing animation
  const cyclingWords = [
    "Modern Hotels",
    "Independent Hotels",
    "Boutique Stays",
    "Hostels",
    "Vacation Rentals",
    "Groups & Chains",
    "Revenue Teams"
  ];

  const [wordIndex, setWordIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState(cyclingWords[0]);

  // Cycle through words every 4 seconds (matches typing speed + pause)
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % cyclingWords.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Update current word when index changes
  useEffect(() => {
    setCurrentWord(cyclingWords[wordIndex]);
  }, [wordIndex]);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTopContentVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (topContentRef.current) {
      observer.observe(topContentRef.current);
    }

    return () => {
      if (topContentRef.current) {
        observer.unobserve(topContentRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEcosystemVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );

    if (ecosystemRef.current) {
      observer.observe(ecosystemRef.current);
    }

    return () => {
      if (ecosystemRef.current) {
        observer.unobserve(ecosystemRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCtaVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ctaRef.current) {
      observer.observe(ctaRef.current);
    }

    return () => {
      if (ctaRef.current) {
        observer.unobserve(ctaRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setEcosystemZigzagVisible(true),
      { threshold: 0.2 }
    );
    if (ecosystemSectionRef.current) obs.observe(ecosystemSectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!ecosystemZigzagVisible) return;
    const totalDrawTime =
      RAIL_DRAW_DURATION + services.length * LINE_STAGGER + LINE_DRAW_DURATION;
    const t = setTimeout(() => setLinesDrawn(true), totalDrawTime);
    return () => clearTimeout(t);
  }, [ecosystemZigzagVisible]);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    let holdTimeout: NodeJS.Timeout;
    let deployTimeout: NodeJS.Timeout;

    const deployAllBadges = () => {
      setIsAnimating(true);
      setActiveBadges([]);
      setBadgePositions({});

      const centerX = dimensions.width / 2;
      const centerY = dimensions.height / 2;

      const initialPositions: Record<string, { x: number; y: number }> = {};
      badgeData.forEach((badge) => {
        initialPositions[badge.id] = { x: centerX, y: centerY };
      });
      setBadgePositions(initialPositions);

      setActiveBadges(badgeData.map(b => b.id));

      const startTime = Date.now();
      const duration = 2000;

      const animateAll = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const ease = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const newPositions: Record<string, { x: number; y: number }> = {};

        badgeData.forEach((badge) => {
          const destX = (badge.x / 100) * dimensions.width;
          const destY = (badge.y / 100) * dimensions.height;

          const currentX = centerX + (destX - centerX) * ease;
          const currentY = centerY + (destY - centerY) * ease;

          newPositions[badge.id] = { x: currentX, y: currentY };
        });

        setBadgePositions(newPositions);

        if (progress < 1) {
          requestAnimationFrame(animateAll);
        } else {
          const finalPositions: Record<string, { x: number; y: number }> = {};
          badgeData.forEach((badge) => {
            finalPositions[badge.id] = {
              x: (badge.x / 100) * dimensions.width,
              y: (badge.y / 100) * dimensions.height
            };
          });
          setBadgePositions(finalPositions);
          setIsAnimating(false);
          setIsHolding(true);

          holdTimeout = setTimeout(() => {
            setIsHolding(false);
            setActiveBadges([]);
            setBadgePositions({});
            deployTimeout = setTimeout(deployAllBadges, 500);
          }, 60000);
        }
      };

      animateAll();
    };

    deployTimeout = setTimeout(deployAllBadges, 600);

    return () => {
      clearTimeout(deployTimeout);
      clearTimeout(holdTimeout);
    };
  }, [dimensions]);

  const isBadgeVisible = (badgeId: string): boolean => {
    return activeBadges.includes(badgeId);
  };

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;

  return (
    <section className="relative overflow-hidden bg-[#FEFFF3]">
      <style>{`
        @keyframes dashFlow {
          to {
            stroke-dashoffset: 0;
          }
        }
        .connector-line {
          stroke-dasharray: 8 6;
          animation: dashFlow 0.8s linear infinite;
        }
        .connector-line-static {
          stroke-dasharray: 8 6;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        @keyframes dotFlowH {
          0%   { left: 0%;   opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        .dot-flow-h {
          animation: dotFlowH 2.4s linear infinite;
        }

        @keyframes dotFlowV {
          0%   { top: 0%;   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .dot-flow-v {
          animation: dotFlowV 1s linear infinite;
        }

        // MINIMAL PULSE EFFECT - subtle and elegant
        @keyframes subtlePulse {
          0% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.03);
            filter: brightness(1.08);
          }
          100% {
            transform: scale(1);
            filter: brightness(1);
          }
        }
        .icon-subtle-pulse {
          animation-name: subtlePulse;
          animation-duration: var(--blink-total, 5600ms);
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>

      {/* Grid Background */}
      <div
        className="
        absolute inset-0
        bg-[#fdefdc]
        bg-[size:30px_30px sm:50px_50px md:70px_70px]
      "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 pt-3 sm:pt-8 md:pt-10 pb-6 sm:pb-10 md:pb-12">
        {/* TOP CONTENT - Reduced gaps */}
        <div
          ref={topContentRef}
          className={`max-w-5xl mx-auto text-center transition-all duration-700 ease-out ${
            topContentVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Badge - Reduced margin */}
          <div className="mt-2 sm:mt-6 md:mt-10">
            <div className="inline-block mb-1 sm:mb-1.5 md:mb-2 relative">
              <span className="inline-block text-[7px] sm:text-[9px] md:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase text-white px-2.5 sm:px-4 md:px-6 py-1 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg relative">
                Core Services
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
              </span>
            </div>
          </div>
          
          {/* Heading - With cycling words */}
          <h1 className="mt-1 font-onest sm:mt-2 md:mt-3 text-[1.5rem] sm:text-[2.5rem] md:text-[4rem] lg:text-[5.5rem] leading-[1.05] md:leading-[1.30] font-semibold tracking-[-0.03em] text-[#2b3433]">
            The Operating System
            <br />
            for{" "}
            <span className="relative mx-1.5 sm:mx-2 md:mx-3 inline-flex rounded-xl bg-[#741917] px-2 sm:px-3 md:px-4 py-0.5 sm:py-1">
              <span className="font-onest text-white text-[1.2rem] sm:text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-semibold whitespace-nowrap">
                <TypingText
                  key={currentWord}
                  text={currentWord}
                  speed={150}
                />
              </span>
            </span>
          </h1>

          {/* Description - Reduced gap */}
          <p className="mt-2 sm:mt-4 md:mt-6 max-w-2xl mx-auto text-sm sm:text-md md:text-xl text-slate-900 leading-relaxed px-3 sm:px-4 font-onest">
            Powerful hospitality technology that unifies bookings,
            operations, guest experiences, and revenue management into{" "}
            <span className="relative inline-block font-extrabold text-black">
              one intelligent ecosystem
              <span className="absolute left-0 bottom-0 h-[8px] md:h-[8px] w-full bg-amber-300/60 -z-10 origin-left animate-highlight rounded-sm"></span>
            </span>
          </p>

          {/* Platform Connector - Reduced gap */}
          <div className="relative flex flex-col items-center mt-2 sm:mt-5 md:mt-7 mb-1 sm:mb-3 md:mb-4">
            <div className="relative flex items-center justify-center w-full">
              <div className="absolute left-[15%] sm:left-[20%] md:left-[30%] w-[12%] sm:w-[15%] h-px bg-gradient-to-r from-transparent to-[#75c6f2]" />
              <div className="absolute right-[15%] sm:right-[20%] md:right-[30%] w-[12%] sm:w-[15%] h-px bg-gradient-to-l from-transparent to-[#75c6f2]" />
              <div className="relative px-2.5 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-white shadow-lg">
                <span className="uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.25em] text-[7px] sm:text-[9px] md:text-[10px] text-gray-600">
                  View Platform
                </span>
              </div>
            </div>
            <div className="relative flex flex-col items-center">
              <div className="w-px h-1 sm:h-1.5 md:h-2 bg-gradient-to-b from-[#75c6f2] to-transparent" />
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* ECOSYSTEM — background image + zigzag services row */}
        {/* ================================================== */}
        <div
          ref={ecosystemSectionRef}
          className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl py-8 sm:py-10 md:py-12 px-4 sm:px-8 mt-2 sm:mt-4"
        >
          {/* Background image field */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/rb.png"
              alt="Hotel Dashboard"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/55" />
          </div>

          {/* Heading - Reduced gaps */}
          <div
            className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
              ecosystemZigzagVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
            }`}
          >
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-blue-200 uppercase">
              Blackstone AI
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              One Platform. Complete Ops.
            </h2>
            <p className="mt-2 text-base sm:text-lg md:text-xl text-white/70 max-w-xl">
              Every core service, connected to a single hotel operations hub.
            </p>
          </div>

          {/* Zigzag row - with animated connector lines */}
          <div className="mt-6 sm:mt-8 md:mt-10 overflow-x-auto scrollbar-hide">
            <div
              className="relative flex justify-center mx-auto"
              style={{ gap: COLUMN_GAP, minWidth: "max-content", paddingLeft: 10, paddingRight: 10 }}
            >
              {/* shared top rail connecting every column - draws in left→right, then a dot flows along it */}
              <div className="absolute left-[10px] right-[10px] top-0">
                <svg className="w-full h-[2px]" preserveAspectRatio="none">
                  <line
                    x1="0"
                    y1="1"
                    x2="100%"
                    y2="1"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={ecosystemZigzagVisible ? 0 : 100}
                    style={{
                      transition: `stroke-dashoffset ${RAIL_DRAW_DURATION}ms ease-out`,
                    }}
                  />
                </svg>
                {linesDrawn && (
                  <span
                    className="dot-flow-h absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"
                    style={{ boxShadow: "0 0 8px 2px rgba(255,255,255,0.85)" }}
                  />
                )}
              </div>

              {services.map((s, i) => {
                const lineDelay = RAIL_DRAW_DURATION * 0.3 + i * LINE_STAGGER;
                return (
                  <div
                    key={s.name}
                    className="relative flex flex-col items-center flex-shrink-0 transition-all duration-700 ease-out"
                    style={{
                      width: COLUMN_WIDTH,
                      height: COLUMN_HEIGHT,
                      transitionDelay: ecosystemZigzagVisible ? `${i * 70}ms` : "0ms",
                      opacity: ecosystemZigzagVisible ? 1 : 0,
                      transform: ecosystemZigzagVisible ? "translateY(0)" : "translateY(20px)",
                    }}
                  >
                    {/* connector line: rail down to the TOP edge of the badge - draws in one column at a time */}
                    <div
                      className="absolute left-1/2 top-0 -translate-x-1/2"
                      style={{ height: s.offset }}
                    >
                      <svg className="w-[2px] h-full">
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="100%"
                          stroke="rgba(255,255,255,0.4)"
                          strokeWidth="2"
                          pathLength={100}
                          strokeDasharray={100}
                          strokeDashoffset={ecosystemZigzagVisible ? 0 : 100}
                          style={{
                            transition: `stroke-dashoffset ${LINE_DRAW_DURATION}ms ease-out ${lineDelay}ms`,
                          }}
                        />
                      </svg>
                      {linesDrawn && s.offset > 0 && (
                        <span
                          className="dot-flow-v absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white"
                          style={{
                            boxShadow: "0 0 8px 2px rgba(255,255,255,0.85)",
                            animationDelay: `${i * 130}ms`,
                          }}
                        />
                      )}
                    </div>

                    {/* icon + text, all inside one big circle — positioned per its zigzag offset, subtle pulse one-by-one */}
                    <div
                      className="absolute left-1/2 -translate-x-1/2"
                      style={{ top: s.offset }}
                    >
                      <div className="relative rounded-full p-[3px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.35)]">
                        <div
                          className={`absolute inset-0 rounded-full border-2 border-dashed ${s.ring}`}
                          style={{ transform: `scale(${RING_SCALE})` }}
                        />
                        <div
                          className={`flex flex-col items-center justify-center text-center gap-0.5 rounded-full bg-gradient-to-br ${s.color} text-white shadow-inner px-2 ${
                            ecosystemZigzagVisible ? "icon-subtle-pulse" : ""
                          }`}
                          style={{
                            width: ICON_SIZE,
                            height: ICON_SIZE,
                            ...(ecosystemZigzagVisible
                              ? {
                                  animationDelay: `${lineDelay + LINE_DRAW_DURATION + i * 200}ms`, // Increased stagger for smoother feel
                                  ["--blink-total" as any]: `${BLINK_TOTAL + 2000}ms`, // Slower, more subtle
                                }
                              : {}),
                          }}
                        >
                          <span className="text-lg sm:text-xl md:text-2xl leading-none">{s.icon}</span>
                          <div className="max-w-[76px] text-[11px] sm:text-xs md:text-sm font-extrabold leading-[1.1] break-words">
                            {s.name}
                          </div>
                          <span className="text-[6px] sm:text-[7px] md:text-[8px] font-bold tracking-wider uppercase text-white/70 leading-tight">
                            {s.subtitle}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA - Reduced gap */}
        <div
          ref={ctaRef}
          className={`text-center mt-3 sm:mt-5 md:mt-7 transition-all duration-700 ease-out ${
            ctaVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            <Link
              href="#"
              className="px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-[#741917] text-white font-semibold hover:scale-105 transition-all duration-300 text-[10px] sm:text-xs md:text-sm"
            >
              Schedule a Demo
            </Link>
            <Link
              href="#"
              className="px-3.5 sm:px-4 md:px-7 py-1.5 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-white border border-gray-300 font-semibold text-gray-900 hover:bg-gray-50 transition-all duration-300 text-[10px] sm:text-xs md:text-sm"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;