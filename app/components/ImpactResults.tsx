"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Zap,
  TrendingUp,
  Database,
  Clock,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const BRAND = "#741917";
const BRAND_LIGHT = "#9c3b31";
const CAP_COLORS = ["#c9695a", "#a83a2f", "#8a2620", "#5c130f"];

function lighten(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) + (255 - ((n >> 16) & 255)) * amount));
  const g = Math.min(255, Math.round(((n >> 8) & 255) + (255 - ((n >> 8) & 255)) * amount));
  const b = Math.min(255, Math.round((n & 255) + (255 - (n & 255)) * amount));
  return `rgb(${r}, ${g}, ${b})`;
}

const metrics = [
  {
    metric: "50%",
    title: "Less Manual Work",
    description: "Automate repetitive tasks",
    icon: Zap,
    align: "left",
    position: "top",
    dot: { x: 12, y: 32 },
  },
  {
    metric: "4x",
    title: "Faster Decision Making",
    description: "Real-time insights",
    icon: TrendingUp,
    align: "right",
    position: "top",
    dot: { x: 88, y: 32 },
  },
  {
    metric: "100+",
    title: "Connected Systems",
    description: "Seamless integration",
    icon: Database,
    align: "left",
    position: "bottom",
    dot: { x: 12, y: 68 },
  },
  {
    metric: "5 Day",
    title: "Implementation",
    description: "Go live in days",
    icon: Clock,
    align: "right",
    position: "bottom",
    dot: { x: 88, y: 68 },
  },
];

// Updated sequence to start from left top (index 0) and go clockwise
// 0 (left top) -> 1 (right top) -> 2 (right bottom) -> 3 (left bottom)
const CLOCKWISE_SEQUENCE = [0, 1, 3, 2];

// More reliable logo sources
const brands = [
  {
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    color: "#4285F4",
  },
  {
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    color: "#FF9900",
  },
  {
    name: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    color: "#00A4EF",
  },
  {
    name: "Apple",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    color: "#555555",
  },
  {
    name: "React",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    color: "#61DAFB",
  },
  {
    name: "Shopify",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg",
    color: "#7AB55C",
  },
  {
    name: "Stripe",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg",
    color: "#635BFF",
  },
  {
    name: "Slack",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
    color: "#4A154B",
  },
];

const POP_EASE: [number, number, number, number] = [0.34, 1.56, 0.64, 1];
const CARD_W = 380;
const CARD_H = 90;
const CAP_W = 100;
const RING_SIZE = 300;
const RING_VB = 220;
const RING_RADIUS = 96;
const RING_CX = 110;
const RING_CY = 110;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const AUTOPLAY_MS = 3200;

export default function ImpactResults() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Single ref array (avoids calling useRef inside a loop)
  const mobileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [mobileVisible, setMobileVisible] = useState(metrics.map(() => false));

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    metrics.forEach((_, index) => {
      const el = mobileRefs.current[index];
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setMobileVisible((prev) => {
              const next = [...prev];
              next[index] = true;
              return next;
            });
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const [seqPos, setSeqPos] = useState(0);
  const activeIndex = CLOCKWISE_SEQUENCE[seqPos];

  const stepForward = useCallback(() => {
    setSeqPos((p) => (p + 1) % CLOCKWISE_SEQUENCE.length);
  }, []);
  const stepBackward = useCallback(() => {
    setSeqPos((p) => (p - 1 + CLOCKWISE_SEQUENCE.length) % CLOCKWISE_SEQUENCE.length);
  }, []);
  const goToCard = useCallback((cardIndex: number) => {
    const pos = CLOCKWISE_SEQUENCE.indexOf(cardIndex);
    if (pos !== -1) setSeqPos(pos);
  }, []);

  useEffect(() => {
    const isLastInCycle = seqPos === CLOCKWISE_SEQUENCE.length - 1;
    const delay = isLastInCycle ? 5000 : AUTOPLAY_MS;
    const timer = setTimeout(() => {
      setSeqPos((p) => (p + 1) % CLOCKWISE_SEQUENCE.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [seqPos]);

  const handleArrow = (dir: "up" | "down" | "left" | "right") => {
    if (dir === "down" || dir === "right") stepForward();
    else stepBackward();
  };

  const progressFraction = (seqPos + 1) / CLOCKWISE_SEQUENCE.length;
  const dashOffset = CIRCUMFERENCE * (1 - progressFraction);

  // Logo component with fallback
  const Logo = ({ brand }: { brand: (typeof brands)[0] }) => {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
      return (
        <span className="text-base sm:text-xl font-bold" style={{ color: brand.color }}>
          {brand.name}
        </span>
      );
    }

    return (
      <img
        src={brand.logo}
        alt={brand.name}
        className="w-auto h-7 sm:h-12 object-contain transition-all duration-300"
        style={{ filter: "none" }}
        onError={() => setHasError(true)}
      />
    );
  };

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden bg-[#fdefdc] pb-10 sm:pb-14 lg:pb-16 transition-all duration-700 ease-out ${
        sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <style>{`
        @keyframes ringBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        .ring-blink {
          animation: ringBlink 2.4s ease-in-out infinite;
        }
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        .logo-float {
          animation: logoFloat 4s ease-in-out infinite;
        }
        .logo-container {
          transition: all 0.3s ease;
        }
        .logo-container:hover {
          transform: scale(1.1);
        }
        @media (prefers-reduced-motion: reduce) {
          .ring-blink, .logo-float { animation: none !important; }
        }
      `}</style>

      {/* Subtle grid backdrop — needs an actual background-image for
          bg-[size:...] to have any effect */}
      <div
        className="absolute inset-0 opacity-20 bg-[size:30px_30px] sm:bg-[size:60px_60px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(116,25,23,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(116,25,23,0.08) 1px, transparent 1px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trusted By Section */}
        <div className="relative w-full overflow-hidden bg-[#fdefdc] border-y border-slate-200/50 py-5 sm:py-8">
          <div
            className="absolute top-0 left-0 w-full h-[2px]"
            style={{ background: `linear-gradient(to right, transparent, ${BRAND}, transparent)` }}
          />

          {/* Header */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-4 sm:mb-6 px-1">
            <div className="h-px flex-1 max-w-[40px] sm:max-w-[120px] bg-gradient-to-r from-transparent to-slate-300" />
            <span className="text-[9px] sm:text-[13px] uppercase tracking-[0.2em] sm:tracking-[0.5em] text-slate-600 font-semibold whitespace-nowrap">
              Trusted By Leading Brands
            </span>
            <div className="h-px flex-1 max-w-[40px] sm:max-w-[120px] bg-gradient-to-l from-transparent to-slate-300" />
          </div>

          {/* Logo Carousel - Colorful */}
          <div className="relative overflow-hidden py-2 sm:py-3">
            <div className="absolute left-0 top-0 z-20 h-full w-10 sm:w-32 bg-gradient-to-r from-[#fdefdc] to-transparent" />
            <div className="absolute right-0 top-0 z-20 h-full w-10 sm:w-32 bg-gradient-to-l from-[#fdefdc] to-transparent" />

            <motion.div
              className="flex items-center gap-10 sm:gap-24 md:gap-32 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {[...brands, ...brands].map((brand, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 flex items-center justify-center logo-float"
                  style={{ animationDelay: `${(i % brands.length) * 0.2}s` }}
                >
                  <div className="logo-container relative group flex items-center justify-center">
                    <div className="relative w-20 h-10 sm:w-32 sm:h-16 flex items-center justify-center">
                      <Logo brand={brand} />
                    </div>
                    {/* Glow effect on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${brand.color}33, transparent 70%)`,
                        filter: "blur(20px)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom decorative line */}
          <div
            className="absolute bottom-0 left-0 w-full h-[2px]"
            style={{ background: `linear-gradient(to right, transparent, ${BRAND}, transparent)` }}
          />
        </div>

        {/* Header */}
        <div className="text-center mt-8 sm:mt-14 py-3 sm:py-6">
          <h2 className="text-[26px] sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
            Real Impact.
            <span
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(to right, ${BRAND}, ${BRAND_LIGHT})` }}
            >
              Measurable Results.
            </span>
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-md md:text-xl text-slate-700 leading-relaxed px-3 sm:px-4 max-w-3xl mx-auto">
            See how Zotal AI transforms hotel operations with measurable outcomes
          </p>
        </div>

        {/* Desktop Network Layout */}
        <div className="relative -mt-10 h-[520px] hidden lg:block">
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {metrics.map((item, i) => {
              const isActive = i === activeIndex;
              const cy = item.position === "top" ? 32 : 68;
              const cyMirror = item.position === "top" ? 28 : 72;
              const cx = item.align === "left" ? 12 : 88;
              const cxMid = item.align === "left" ? 25 : 75;
              const path =
                item.position === "top"
                  ? item.align === "left"
                    ? `M 50% 50% C 35% 35%, ${cxMid}% ${cyMirror}%, ${cx}% ${cy}%`
                    : `M 50% 50% C 65% 35%, ${cxMid}% ${cyMirror}%, ${cx}% ${cy}%`
                  : item.align === "left"
                  ? `M 50% 50% C 35% 65%, ${cxMid}% ${cyMirror}%, ${cx}% ${cy}%`
                  : `M 50% 50% C 65% 65%, ${cxMid}% ${cyMirror}%, ${cx}% ${cy}%`;
              return (
                <g key={i}>
                  <path
                    d={path}
                    stroke={isActive ? BRAND : "#93c5fd"}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    fill="none"
                    opacity={isActive ? 0.95 : 0.35}
                    className="transition-all duration-500 ease-out"
                  />
                  <path
                    d={path}
                    stroke={isActive ? BRAND_LIGHT : "#60a5fa"}
                    strokeWidth="0.8"
                    fill="none"
                    opacity={isActive ? 0.6 : 0.2}
                    strokeDasharray="3, 5"
                    className="transition-all duration-500 ease-out"
                  />
                  <circle
                    cx={`${item.dot.x}%`}
                    cy={`${item.dot.y}%`}
                    r={isActive ? 5 : 3}
                    fill={isActive ? BRAND : "#60a5fa"}
                    opacity={isActive ? 1 : 0.45}
                    className="transition-all duration-500 ease-out"
                  />
                </g>
              );
            })}
          </svg>

          {/* Left Column Cards */}
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 flex flex-col gap-6">
            {metrics
              .map((item, index) => ({ item, index }))
              .filter(({ item }) => item.align === "left")
              .map(({ item, index }) => (
                <MetricCard
                  key={index}
                  item={item}
                  cardIndex={index}
                  isActive={index === activeIndex}
                  onClick={() => goToCard(index)}
                />
              ))}
          </div>

          {/* Right Column Cards */}
          <div className="absolute -right-2 top-1/2 -translate-y-1/2 flex flex-col gap-6">
            {metrics
              .map((item, index) => ({ item, index }))
              .filter(({ item }) => item.align === "right")
              .map(({ item, index }) => (
                <MetricCard
                  key={index}
                  item={item}
                  cardIndex={index}
                  isActive={index === activeIndex}
                  align="right"
                  onClick={() => goToCard(index)}
                />
              ))}
          </div>

          {/* Center Hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className="relative flex items-center justify-center"
              style={{ width: RING_SIZE, height: RING_SIZE }}
            >
              <svg
                className="absolute inset-0 -rotate-90"
                viewBox={`0 0 ${RING_VB} ${RING_VB}`}
                width={RING_SIZE}
                height={RING_SIZE}
              >
                <circle
                  className="ring-blink"
                  cx={RING_CX}
                  cy={RING_CY}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4"
                  opacity="0.3"
                />
                <circle
                  cx={RING_CX}
                  cy={RING_CY}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="url(#ringGradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700 ease-in-out"
                />
                <defs>
                  <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={BRAND} />
                    <stop offset="100%" stopColor={BRAND_LIGHT} />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-10 w-[200px] text-center px-2">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="text-[19px] leading-snug font-semibold text-slate-900"
                  >
                    Zotal AI helps hotels streamline operations.
                  </motion.p>
                </AnimatePresence>
              </div>

              <button
                aria-label="Previous"
                onClick={() => handleArrow("up")}
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-200"
                style={{ color: BRAND }}
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                aria-label="Next"
                onClick={() => handleArrow("down")}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-200"
                style={{ color: BRAND }}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <button
                aria-label="Previous"
                onClick={() => handleArrow("left")}
                className="absolute top-1/2 -left-3 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-200"
                style={{ color: BRAND }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                aria-label="Next"
                onClick={() => handleArrow("right")}
                className="absolute top-1/2 -right-3 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-200"
                style={{ color: BRAND }}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================
            MOBILE / TABLET LAYOUT
            Same pill design, plus the rotating hub
            message so nothing from desktop is lost.
        ============================================ */}
        <div className="lg:hidden mt-2 sm:mt-4 max-w-xl mx-auto">
          {/* Rotating hub message (the desktop ring's text) */}
          <div
            className="relative mx-auto mb-4 sm:mb-5 max-w-sm text-center rounded-2xl border-2 border-black bg-white px-4 py-3 sm:px-5 sm:py-4"
            style={{ boxShadow: `0 8px 20px -12px ${BRAND}55` }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, ${BRAND}, ${BRAND_LIGHT})` }}
            />
            <AnimatePresence mode="wait">
              <motion.p
                key={activeIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="text-[13px] sm:text-[15px] leading-snug font-semibold text-slate-900"
              >
                Zotal AI helps hotels streamline operations.
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="grid gap-2 sm:gap-2.5">
            {metrics.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === activeIndex;
              const cap = CAP_COLORS[i % CAP_COLORS.length];
              return (
                <button
                  key={i}
                  ref={(el) => {
                    mobileRefs.current[i] = el;
                  }}
                  onClick={() => goToCard(i)}
                  className={`flex items-stretch gap-2 transition-all duration-500 ${
                    mobileVisible[i] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: `${i * 60 + 40}ms`,
                    transform: isActive ? "scale(1.02)" : "scale(1)",
                  }}
                >
                  <div
                    className="flex items-center gap-2 py-2 pl-2.5 pr-3 sm:pl-3 flex-1 min-w-0 rounded-full border border-black bg-white transition-all duration-400"
                    style={{
                      boxShadow: isActive
                        ? `0 6px 14px -6px ${cap}66, inset 0 0 0 1.5px ${cap}33`
                        : "0 3px 8px -6px rgba(15,23,42,0.12), 0 1px 2px rgba(15,23,42,0.04)",
                    }}
                  >
                    <div
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-400"
                      style={{ borderColor: isActive ? cap : "#191a1c" }}
                    >
                      <Icon
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors duration-400"
                        style={{ color: isActive ? cap : "#475569" }}
                      />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] sm:text-xs text-slate-500 leading-snug truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex items-center justify-center px-3 sm:px-4 min-w-[64px] sm:min-w-[76px] flex-shrink-0 rounded-full border border-black transition-all duration-400"
                    style={{
                      background: isActive ? lighten(cap, 0.16) : cap,
                      boxShadow: isActive
                        ? `0 6px 14px -4px ${cap}99`
                        : "0 3px 6px -3px rgba(15,23,42,0.25)",
                    }}
                  >
                    <span className="text-[13px] sm:text-base font-extrabold text-white whitespace-nowrap">
                      {item.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            {CLOCKWISE_SEQUENCE.map((cardIndex, pos) => (
              <button
                key={cardIndex}
                aria-label={`Go to ${metrics[cardIndex].title}`}
                onClick={() => setSeqPos(pos)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: pos === seqPos ? 20 : 6,
                  height: 6,
                  background: pos === seqPos ? BRAND : "#cbd5e1",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  item,
  cardIndex,
  isActive,
  onClick,
  align = "left",
}: {
  item: (typeof metrics)[number];
  cardIndex: number;
  isActive: boolean;
  onClick: () => void;
  align?: "left" | "right";
}) {
  const Icon = item.icon;
  const isRight = align === "right";
  const cap = CAP_COLORS[cardIndex % CAP_COLORS.length];
  const capActive = lighten(cap, 0.16);

  const capBlock = (
    <div
      className="relative flex items-center border-2 border-black justify-center flex-shrink-0 rounded-full transition-all duration-400"
      style={{
        width: CAP_W,
        background: isActive ? capActive : cap,
        boxShadow: isActive
          ? `0 8px 16px -4px ${cap}99, inset 0 0 0 2px rgba(255,255,255,0.35)`
          : "0 3px 8px -4px rgba(15,23,42,0.25)",
      }}
    >
      <span className="text-2xl font-extrabold text-white whitespace-nowrap tracking-tight">
        {item.metric}
      </span>
      {isActive && (
        <span
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-black"
          style={{ background: cap }}
        />
      )}
    </div>
  );

  const contentBlock = (
    <div
      className="flex items-center gap-2.5 flex-1 min-w-0 py-2.5 px-4 rounded-full border-2 border-black bg-white transition-all duration-400"
      style={{
        boxShadow: isActive
          ? `0 8px 18px -8px ${cap}66, 0 1px 4px rgba(15,23,42,0.05), inset 0 0 0 1.5px ${cap}33`
          : "0 4px 10px -8px rgba(15,23,42,0.12), 0 1px 2px rgba(15,23,42,0.04)",
      }}
    >
      <div
        className="w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-400"
        style={{ borderColor: isActive ? cap : "#0e0f0f" }}
      >
        <Icon className="w-4.5 h-4.5 transition-colors duration-400" style={{ color: isActive ? cap : "#0b0b0b" }} />
      </div>
      <div className="min-w-0 text-left">
        <p className="text-[17px] font-semibold text-slate-800 leading-tight">{item.title}</p>
        <p className="text-[12.5px] text-slate-500 leading-snug mt-0.5">{item.description}</p>
      </div>
    </div>
  );

  return (
    <button
      onClick={onClick}
      className="relative flex items-stretch gap-1.5 focus:outline-none"
      style={{
        width: CARD_W,
        height: CARD_H,
        transform: isActive ? "scale(1.05)" : "scale(1)",
        transition: `transform 450ms cubic-bezier(${POP_EASE.join(",")})`,
      }}
    >
      {isRight ? (
        <>
          {capBlock}
          {contentBlock}
        </>
      ) : (
        <>
          {contentBlock}
          {capBlock}
        </>
      )}
    </button>
  );
}