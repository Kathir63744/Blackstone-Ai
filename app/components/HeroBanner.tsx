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
      { threshold, rootMargin: "0px 0px -50px 0px" }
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
// ECOSYSTEM ZIGZAG — animation timing constants
// ======================================================
const LINE_STAGGER = 90;
const LINE_DRAW_DURATION = 600;
const RAIL_DRAW_DURATION = 1400;
const PULSE_SEGMENT = 700;

// pos: "top" = circle sits high, "bottom" = circle sits low (zigzag)
const services = [
  { name: "PMS", subtitle: "CORE OPS", color: "from-emerald-400 to-emerald-600", ring: "border-emerald-300", pos: "top" },
  { name: "Booking", subtitle: "REVENUE", color: "from-sky-400 to-sky-600", ring: "border-sky-300", pos: "bottom" },
  { name: "Google Hotels", subtitle: "VISIBILITY", color: "from-violet-400 to-violet-600", ring: "border-violet-300", pos: "top" },
  { name: "Housekeeping", subtitle: "AUTOMATION", color: "from-fuchsia-400 to-fuchsia-600", ring: "border-fuchsia-300", pos: "bottom" },
  { name: "AI Pricing", subtitle: "SMART RATES", color: "from-rose-400 to-rose-600", ring: "border-rose-300", pos: "top" },
  { name: "Dashboards", subtitle: "ANALYTICS", color: "from-amber-400 to-amber-600", ring: "border-amber-300", pos: "bottom" },
  { name: "SEO Websites", subtitle: "GROWTH", color: "from-cyan-400 to-cyan-600", ring: "border-cyan-300", pos: "top" },
  { name: "OTA Sync", subtitle: "CHANNELS", color: "from-indigo-400 to-indigo-600", ring: "border-indigo-300", pos: "bottom" },
];

type Service = (typeof services)[number];

const PULSE_TOTAL = services.length * PULSE_SEGMENT;

// Size configs — every class here is a static string so Tailwind picks it up.
// Compact (mobile / tablet): two rows of 4, fluid columns, no scroll.
// Extra-small phones (<360px) get slightly smaller circles via min-[380px] step.
const compactCfg = {
  colHeight: "h-[128px] min-[380px]:h-[142px] sm:h-[172px]",
  lineTop: "h-[10px] min-[380px]:h-[12px] sm:h-[16px]",
  lineBottom: "h-[46px] min-[380px]:h-[52px] sm:h-[66px]",
  offTop: "top-[10px] min-[380px]:top-[12px] sm:top-[16px]",
  offBottom: "top-[46px] min-[380px]:top-[52px] sm:top-[66px]",
  circle:
    "w-[66px] h-[66px] min-[380px]:w-[76px] min-[380px]:h-[76px] sm:w-[92px] sm:h-[92px]",
  name: "max-w-[56px] min-[380px]:max-w-[64px] sm:max-w-[78px] text-[8px] min-[380px]:text-[9px] sm:text-[10.5px]",
  sub: "text-[5.5px] min-[380px]:text-[6px] sm:text-[7px]",
};

// Wide (desktop lg+): single zigzag row of 8, fluid columns, no scroll.
const wideCfg = {
  colHeight: "h-[206px]",
  lineTop: "h-[20px]",
  lineBottom: "h-[84px]",
  offTop: "top-[20px]",
  offBottom: "top-[84px]",
  circle: "w-[104px] h-[104px]",
  name: "max-w-[90px] text-[13px]",
  sub: "text-[8px]",
};

type SizeCfg = typeof compactCfg;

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
    "Revenue Teams",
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

      setActiveBadges(badgeData.map((b) => b.id));

      const startTime = Date.now();
      const duration = 2000;

      const animateAll = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const ease =
          progress < 0.5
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
              y: (badge.y / 100) * dimensions.height,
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

  // ======================================================
  // ZIGZAG ROW RENDERER — rail + branch lines + circles.
  // Fluid columns (flex-1) so the row ALWAYS fits the frame
  // width with no horizontal scroll.
  // ======================================================
  const renderZigzagRow = (items: Service[], baseIndex: number, cfg: SizeCfg) => (
    <div className="relative flex justify-center gap-1 sm:gap-1.5 md:gap-2 px-1">
      {/* shared top rail — draws in, then a glowing pulse travels along it */}
      <div className="absolute left-1 right-1 top-0">
        <svg className="w-full h-[3px] overflow-visible" preserveAspectRatio="none">
          <line
            x1="0"
            y1="1.5"
            x2="100%"
            y2="1.5"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={ecosystemZigzagVisible ? 0 : 100}
            style={{
              transition: `stroke-dashoffset ${RAIL_DRAW_DURATION}ms ease-out`,
            }}
          />
          {linesDrawn && (
            <line
              x1="0"
              y1="1.5"
              x2="100%"
              y2="1.5"
              stroke="#bfdbfe"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={100}
              className="rail-flow"
            />
          )}
        </svg>
      </div>

      {items.map((s, i) => {
        const gi = baseIndex + i; // global index for staggered delays
        const lineDelay = RAIL_DRAW_DURATION * 0.3 + gi * LINE_STAGGER;
        const isTop = s.pos === "top";
        return (
          <div
            key={s.name}
            className={`relative flex flex-col items-center flex-1 min-w-0 max-w-[150px] transition-all duration-700 ease-out ${cfg.colHeight}`}
            style={{
              transitionDelay: ecosystemZigzagVisible ? `${gi * 70}ms` : "0ms",
              opacity: ecosystemZigzagVisible ? 1 : 0,
              transform: ecosystemZigzagVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            {/* branch line: rail down to the top edge of the badge.
                Draws in, then carries a flowing light pulse along the line. */}
            <div
              className={`absolute left-1/2 top-0 -translate-x-1/2 ${
                isTop ? cfg.lineTop : cfg.lineBottom
              }`}
            >
              <svg className="w-[3px] h-full overflow-visible">
                <line
                  x1="1.5"
                  y1="0"
                  x2="1.5"
                  y2="100%"
                  stroke="rgba(255,255,255,0.38)"
                  strokeWidth="2"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={ecosystemZigzagVisible ? 0 : 100}
                  style={{
                    transition: `stroke-dashoffset ${LINE_DRAW_DURATION}ms ease-out ${lineDelay}ms`,
                  }}
                />
                {linesDrawn && (
                  <line
                    x1="1.5"
                    y1="0"
                    x2="1.5"
                    y2="100%"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength={100}
                    className="branch-flow"
                    style={{ animationDelay: `${gi * 200}ms` }}
                  />
                )}
              </svg>
            </div>

            {/* badge circle — text only, bright type, whole words only */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 ${
                isTop ? cfg.offTop : cfg.offBottom
              }`}
            >
              <div className="relative rounded-full p-[3px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.35)]">
                <div
                  className={`absolute inset-0 rounded-full border-2 border-dashed ${s.ring} scale-105`}
                />
                <div
                  className={`flex flex-col items-center justify-center text-center gap-0.5 rounded-full bg-gradient-to-br ${s.color} text-white shadow-inner px-1.5 ${cfg.circle} ${
                    ecosystemZigzagVisible ? "icon-subtle-pulse" : ""
                  }`}
                  style={
                    ecosystemZigzagVisible
                      ? ({
                          animationDelay: `${lineDelay + LINE_DRAW_DURATION + gi * 200}ms`,
                          "--blink-total": `${PULSE_TOTAL + 2000}ms`,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  <div
                    className={`${cfg.name} font-extrabold leading-[1.15] break-normal [overflow-wrap:normal] [hyphens:none] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]`}
                  >
                    {s.name}
                  </div>
                  <span
                    className={`${cfg.sub} font-bold tracking-wider uppercase text-white/95 leading-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]`}
                  >
                    {s.subtitle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-[#FEFFF3]">
      <style>{`
        /* ============================================
           LIGHT FLOW — a glowing segment travels along
           the connector lines themselves (no dots)
           ============================================ */
        @keyframes lineFlow {
          from { stroke-dashoffset: 100; }
          to   { stroke-dashoffset: 0; }
        }
        .rail-flow {
          stroke-dasharray: 12 88; /* 12% glowing segment, 88% gap (pathLength=100) */
          animation: lineFlow 3.2s linear infinite;
          filter: drop-shadow(0 0 5px rgba(147, 197, 253, 0.95))
                  drop-shadow(0 0 12px rgba(147, 197, 253, 0.55));
        }
        .branch-flow {
          stroke-dasharray: 35 65; /* short pulse running down each branch */
          animation: lineFlow 1.6s linear infinite;
          filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.9))
                  drop-shadow(0 0 9px rgba(147, 197, 253, 0.6));
        }

        @media (prefers-reduced-motion: reduce) {
          .rail-flow, .branch-flow, .icon-subtle-pulse {
            animation: none !important;
          }
        }

        /* MINIMAL PULSE EFFECT - subtle and elegant */
        @keyframes subtlePulse {
          0% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.02);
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

      {/* Grid Background — responsive tile size (the old
          bg-[size:30px_30px sm:50px_50px] syntax is invalid Tailwind) */}
      <div
        className="
        absolute inset-0
        bg-[#fdefdc]
        bg-[size:30px_30px]
        sm:bg-[size:50px_50px]
        md:bg-[size:70px_70px]
      "
      />

      {/* pt values include clearance for a fixed navbar so the badge +
          heading are never hidden behind it — tune to your navbar height */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 pt-20 sm:pt-24 md:pt-28 pb-6 sm:pb-10 md:pb-12">
        {/* TOP CONTENT - Reduced gaps */}
        <div
          ref={topContentRef}
          className={`max-w-5xl mx-auto text-center transition-all duration-700 ease-out ${
            topContentVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {/* Badge — section padding now provides navbar clearance,
              so the badge itself needs only a small margin */}
          <div className="mt-0 sm:mt-1 md:mt-2">
            <div className="inline-block mb-1 sm:mb-1.5 md:mb-2 relative">
              <span
                className="inline-block text-[7px] sm:text-[9px] md:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase text-white px-2.5 sm:px-4 md:px-6 py-1 sm:py-1.5 md:py-2 bg-[#741917] shadow-amber-500/25 rounded-lg relative"
                suppressHydrationWarning
              >
                All-in-One Platform
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
              </span>
            </div>
          </div>

          {/* Heading - With cycling words.
              Fluid clamp() sizing keeps the longest cycling word
              ("Independent Hotels") on one line on any phone. */}
          <h1 className="mt-1 font-onest sm:mt-2 md:mt-3 text-[clamp(1.35rem,6.5vw,1.6rem)] sm:text-[2.5rem] md:text-[4rem] lg:text-[5.5rem] leading-[1.12] md:leading-[1.30] font-semibold tracking-[-0.03em] text-[#2b3433] px-1">
            The Operating System
            <br />
            for{" "}
            <span className="relative mx-1 sm:mx-2 md:mx-3 inline-flex max-w-full rounded-lg sm:rounded-xl bg-[#741917] px-1.5 sm:px-3 md:px-4 py-0.5 sm:py-1 align-middle">
              <span className="font-onest text-white text-[clamp(1.05rem,5.5vw,1.35rem)] sm:text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-semibold whitespace-nowrap">
                <TypingText key={currentWord} text={currentWord} speed={150} />
              </span>
            </span>
          </h1>

          {/* Description - Reduced gap */}
          <p className="mt-2 sm:mt-4 md:mt-6 max-w-2xl mx-auto text-[13px] leading-snug sm:leading-relaxed sm:text-md md:text-xl text-slate-900 px-3 sm:px-4 font-onest">
            Powerful hospitality technology that unifies bookings, operations,
            guest experiences, and revenue management into{" "}
            <span className="relative inline-block font-extrabold text-black">
              one intelligent ecosystem
              <span className="absolute left-0 bottom-0 h-[6px] md:h-[8px] w-full bg-amber-300/60 -z-10 origin-left animate-highlight rounded-sm"></span>
            </span>
          </p>

          {/* Platform Connector - Reduced gap */}
          <div className="relative flex flex-col items-center mt-2 sm:mt-5 md:mt-7 mb-1 sm:mb-3 md:mb-4">
            <div className="relative flex items-center justify-center w-full">
              <div className="absolute left-[8%] sm:left-[20%] md:left-[30%] w-[14%] sm:w-[15%] h-px bg-[#741917]" />
              <div className="absolute right-[8%] sm:right-[20%] md:right-[30%] w-[14%] sm:w-[15%] h-px bg-[#741917]" />
              <div className="relative px-2.5 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-1.5 rounded-full bg-[#741917]/10 backdrop-blur-xl border border-[#741917]/20 shadow-lg shadow-[#741917]/10 group-hover:shadow-[#741917]/20 transition-all duration-300">
                <span className="uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.25em] text-[7px] sm:text-[9px] md:text-[10px] text-[#741917] font-semibold">
                  View Platform
                </span>

                {/* Hover shine effect */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-[#741917]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12" />
              </div>
            </div>
            <div className="relative flex flex-col items-center">
              <div className="w-px h-1 sm:h-1.5 md:h-2 bg-[#741917]" />
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* ECOSYSTEM — background image + zigzag services      */}
        {/* Everything stays INSIDE the rounded frame:          */}
        {/* fluid columns, no fixed widths, no side scroll.     */}
        {/* ================================================== */}
        <div
          ref={ecosystemSectionRef}
          className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl py-5 sm:py-8 md:py-10 px-2.5 sm:px-5 md:px-8 mt-2 sm:mt-4"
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
            <span className="text-[10px] sm:text-sm font-semibold tracking-[0.2em] sm:tracking-[0.25em] text-blue-200 uppercase">
              Blackstone AI
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight px-2">
              One Platform. Complete Ops.
            </h2>
            <p className="mt-1.5 sm:mt-2 text-sm sm:text-lg md:text-xl text-white/80 max-w-xl px-3">
              Every core service, connected to a single hotel operations hub.
            </p>
          </div>

          {/* COMPACT VIEW (mobile / tablet): two zigzag rows of 4 — fits any width */}
          <div className="lg:hidden mt-5 sm:mt-8 flex flex-col gap-2 sm:gap-3">
            {renderZigzagRow(services.slice(0, 4), 0, compactCfg)}
            {renderZigzagRow(services.slice(4, 8), 4, compactCfg)}
          </div>

          {/* WIDE VIEW (desktop lg+): single zigzag row of 8 — fluid, fits the frame */}
          <div className="hidden lg:block mt-10">
            {renderZigzagRow(services, 0, wideCfg)}
          </div>
        </div>

        {/* CTA - Reduced gap */}
        <div
          ref={ctaRef}
          className={`text-center mt-3 sm:mt-5 md:mt-7 transition-all duration-700 ease-out ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 px-2">
            <Link
              href="#"
              className="px-4 sm:px-4 md:px-6 py-2 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-[#741917] text-white font-semibold hover:scale-105 transition-all duration-300 text-[11px] sm:text-xs md:text-sm"
            >
              Schedule a Demo
            </Link>
            <Link
              href="#"
              className="px-4 sm:px-4 md:px-7 py-2 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-white border border-gray-300 font-semibold text-gray-900 hover:bg-gray-50 transition-all duration-300 text-[11px] sm:text-xs md:text-sm"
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