"use client";

import {
  Sparkles,
  Zap,
  Shield,
  Clock,
  Users,
  TrendingUp,
  Award,
  Star,
  Target,
  Activity,
  CircleCheck,
  Gem,
  ArrowRight,
} from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ProductKeyPointsProps {
  product: Product;
}

export default function ProductKeyPoints({ product }: ProductKeyPointsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  // ─── Viewport tracking — lets the SAME radial layout scale
  //     down to phones (tail length / triangle sizes are inline
  //     styles, so they can't use Tailwind breakpoints) ─────────
  const [vw, setVw] = useState(0);
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const isMdUp = vw >= 768;
  const isSmUp = vw >= 640;
  // distance from bubble centre to the base of the pointer tail
  const tailOffset = isMdUp ? 74 : isSmUp ? 54 : 42;
  const tailW = isMdUp ? 26 : 16;
  const tailH = isMdUp ? 11 : 7;

  const theme = product.theme;

  // ─── Theme color extraction ──────────────────────────────────────
  const getThemeColor = (className: string) => {
    const colorMap: Record<string, string> = {
      blue: "#3B82F6",
      emerald: "#10B981",
      purple: "#8B5CF6",
      orange: "#F97316",
      rose: "#F43F5E",
      indigo: "#6366F1",
      teal: "#14B8A6",
      sky: "#0EA5E9",
      amber: "#F59E0B",
      cyan: "#06B6D4",
      violet: "#8B5CF6",
      pink: "#EC4899",
      lime: "#84CC16",
      fuchsia: "#D946EF",
      slate: "#64748B",
      red: "#EF4444",
    };

    if (className.includes("blue")) return colorMap.blue;
    if (className.includes("emerald")) return colorMap.emerald;
    if (className.includes("purple")) return colorMap.purple;
    if (className.includes("orange")) return colorMap.orange;
    if (className.includes("rose")) return colorMap.rose;
    if (className.includes("indigo")) return colorMap.indigo;
    if (className.includes("teal")) return colorMap.teal;
    if (className.includes("sky")) return colorMap.sky;
    if (className.includes("amber")) return colorMap.amber;
    if (className.includes("cyan")) return colorMap.cyan;
    if (className.includes("violet")) return colorMap.violet;
    if (className.includes("pink")) return colorMap.pink;
    if (className.includes("lime")) return colorMap.lime;
    if (className.includes("fuchsia")) return colorMap.fuchsia;
    if (className.includes("slate")) return colorMap.slate;
    if (className.includes("red")) return colorMap.red;
    return "#3B82F6";
  };

  const primaryColor = getThemeColor(theme.accent);

  // ─── Data ─────────────────────────────────────────────────────────
  const icons = [Sparkles, Zap, Shield, Clock, Users, TrendingUp];
  const keyPoints = product.keyPoints.slice(0, 6);
  const suitableForItems = product.suitableFor;

  const stats = [
    { value: "98.7%", label: "Success Rate" },
    { value: "2.4s", label: "Avg Response" },
    { value: "99.9%", label: "Uptime" },
  ];

  // ─── Radial layout math ────────────────────────────────────────
  const HUB = { x: 50, y: 62 };
  const n = keyPoints.length;
  const startDeg = 168;
  const endDeg = 12;

  const bubbles = keyPoints.map((point, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const deg = startDeg - t * (startDeg - endDeg);
    const rad = (deg * Math.PI) / 180;
    const rx = 40;
    const ry = 46;
    const x = HUB.x + rx * Math.cos(rad);
    const y = HUB.y - ry * Math.sin(rad);
    // Round to 2 decimal places to prevent hydration mismatches
    const tailDeg =
      Math.round(((Math.atan2((HUB.y - y) * 1.4, HUB.x - x) * 180) / Math.PI) * 100) /
      100;

    const words = point.split(" ");
    const title = words.slice(0, 3).join(" ");
    const description = words.slice(3).join(" ") || "Premium feature";

    return { x, y, tailDeg, title, description, index: i };
  });

  // The step whose description shows in the mobile card below the map
  const mobileStep = bubbles[hoveredStep ?? 0];

  // ─── Animation variants ───────────────────────────────────────────
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const activeTabItem = suitableForItems[activeTab] ?? suitableForItems[0];
  const ActiveIcon = icons[activeTab % icons.length];

  // ─── Badge component with theme color ────────────────────────────
  const ThemeBadge = ({ text }: { text: string }) => (
    <div className="inline-block mb-3 sm:mb-4 md:mb-5 relative">
      <span
        className="inline-block text-[9px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-3.5 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 rounded-lg shadow-lg relative"
        style={{
          backgroundColor: primaryColor,
          boxShadow: `0 8px 20px -8px ${primaryColor}60`,
        }}
      >
        {text}
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
        <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
      </span>
    </div>
  );

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-16 sm:py-24 md:py-32 bg-white"
    >
      {/* ─── Background ─── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, ${primaryColor}08 0%, transparent 55%),
            radial-gradient(ellipse at 15% 90%, ${primaryColor}0A 0%, transparent 45%),
            radial-gradient(ellipse at 90% 95%, #EC489912 0%, transparent 40%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${primaryColor}18 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />
      <div
        className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: `${primaryColor}06` }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: `${primaryColor}05` }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ─── Section Header ─── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-8 sm:mb-10 md:mb-16"
        >
          <motion.div variants={itemVariants}>
            {/* Theme-based badge */}
            <ThemeBadge text="Why Choose This" />
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="mt-4 sm:mt-6 text-[28px] sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-[1.08] tracking-[-0.03em]"
          >
            The Growth Path Of
            <br />
            <span style={{ color: primaryColor }}>{product.title}</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-4 sm:mt-5 text-base sm:text-lg text-[#5a5248] font-light tracking-wide max-w-2xl mx-auto"
          >
            Everything you need to {product.title.toLowerCase()} efficiently and
            effectively — step by step.
          </motion.p>
        </motion.div>

        {/* ══════════════════════════════════════════════════════════
            RADIAL STEP MAP — SAME layout on every screen size.
            Percent-based positions scale with the container;
            hub / bubble / tail sizes step down for phones.
        ══════════════════════════════════════════════════════════ */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-3xl h-[340px] min-[420px]:h-[380px] sm:h-[480px] md:h-[580px] lg:h-[620px]">
            {/* ── Central Hub ── */}
            <div
              className="absolute z-20"
              style={{
                left: `${HUB.x}%`,
                top: `${HUB.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={
                  isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
                }
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 16,
                  delay: 0.15,
                }}
                className="relative"
              >
                {/* Ambient glow */}
                <div
                  className="absolute inset-[-24px] md:inset-[-40px] rounded-full blur-[36px] md:blur-[50px] pointer-events-none"
                  style={{ background: `${primaryColor}35` }}
                />
                {/* Breathing pulse rings */}
                {[0, 1].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute inset-[-8px] md:inset-[-14px] rounded-full pointer-events-none"
                    style={{ border: `2px solid ${primaryColor}25` }}
                    animate={{
                      scale: [1, 1.18, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: ring * 1.3,
                    }}
                  />
                ))}
                <div
                  className="relative w-[130px] h-[130px] min-[420px]:w-[150px] min-[420px]:h-[150px] sm:w-[190px] sm:h-[190px] md:w-[230px] md:h-[230px] lg:w-[260px] lg:h-[260px] rounded-full flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, ${primaryColor}, ${primaryColor}CC 60%, ${primaryColor}99)`,
                    boxShadow: `0 24px 70px -18px ${primaryColor}70, inset 0 2px 14px rgba(255,255,255,0.35)`,
                  }}
                >
                  <h3 className="text-white text-[14px] min-[420px]:text-base sm:text-xl md:text-2xl lg:text-[26px] font-bold leading-tight tracking-[-0.01em]">
                    Which Step Are
                    <br />
                    You On?
                  </h3>
                  <p className="text-white/85 text-[9px] sm:text-[11px] md:text-xs mt-1.5 md:mt-2 font-medium">
                    <span className="hidden md:inline">( Hover a step to explore )</span>
                    <span className="md:hidden">( Tap a step to explore )</span>
                  </p>
                </div>
              </motion.div>
            </div>

            {/* ── Fanned Step Bubbles ── */}
            {bubbles.map((b) => {
              const isHovered = hoveredStep === b.index;

              // Determine where to place the description based on position
              const getDescriptionStyle = () => {
                const x = b.x;
                const y = b.y;

                const isTop = y < 50;
                const isBottom = y > 70;
                const isLeft = x < 35;
                const isRight = x > 65;

                if (isTop && !isLeft && !isRight) {
                  return { top: "-80px", left: "50%", transform: "translateX(-50%)" };
                } else if (isBottom && !isLeft && !isRight) {
                  return { bottom: "-80px", left: "50%", transform: "translateX(-50%)" };
                } else if (isLeft) {
                  return { right: "calc(100% + 30px)", top: "50%", transform: "translateY(-50%)" };
                } else if (isRight) {
                  return { left: "calc(100% + 30px)", top: "50%", transform: "translateY(-50%)" };
                } else {
                  return { left: "calc(100% + 30px)", top: "50%", transform: "translateY(-50%)" };
                }
              };

              const descriptionStyle = getDescriptionStyle();

              return (
                <div
                  key={b.index}
                  className="absolute z-10"
                  style={{
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4, y: 24 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.4, y: 24 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 170,
                      damping: 18,
                      delay: 0.35 + b.index * 0.12,
                    }}
                    onMouseEnter={() => isMdUp && setHoveredStep(b.index)}
                    onMouseLeave={() => isMdUp && setHoveredStep(null)}
                    onClick={() =>
                      setHoveredStep((prev) => (prev === b.index ? null : b.index))
                    }
                  >
                    <motion.div
                      className="relative cursor-pointer"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 3.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: b.index * 0.45,
                      }}
                    >
                      {/* Gray tail pointing to the hub — length and size
                          scale with the current breakpoint */}
                      <div
                        className="absolute left-1/2 top-1/2 w-0 h-0 pointer-events-none"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${b.tailDeg.toFixed(2)}deg) translateX(${tailOffset}px)`,
                          borderTop: `${tailH}px solid transparent`,
                          borderBottom: `${tailH}px solid transparent`,
                          borderLeft: `${tailW}px solid #C7C9CF`,
                          opacity: 0.85,
                        }}
                      />

                      {/* Bubble */}
                      <motion.div
                        className="relative w-[72px] h-[72px] min-[420px]:w-[82px] min-[420px]:h-[82px] sm:w-[104px] sm:h-[104px] md:w-[128px] md:h-[128px] lg:w-[140px] lg:h-[140px] rounded-full flex flex-col items-center justify-center text-center px-1.5 sm:px-3 md:px-4"
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.25 }}
                        style={{
                          background: `radial-gradient(circle at 34% 26%, ${primaryColor}F2, ${primaryColor} 62%, ${primaryColor}D9)`,
                          boxShadow: isHovered
                            ? `0 18px 46px -10px ${primaryColor}70, 0 0 0 6px ${primaryColor}18`
                            : `0 14px 34px -12px ${primaryColor}55`,
                        }}
                      >
                        {/* Number badge */}
                        <div
                          className="w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center mb-1 md:mb-1.5 shadow-md"
                          style={{ color: primaryColor }}
                        >
                          <span className="text-[8px] sm:text-[11px] md:text-[13px] font-bold">
                            {String(b.index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <span className="text-white text-[8px] min-[420px]:text-[9px] sm:text-[11px] md:text-[12.5px] lg:text-[13px] font-semibold leading-snug">
                          {b.title}
                        </span>
                      </motion.div>

                      {/* ─── DESCRIPTION OUTSIDE THE CIRCLE (md+ only —
                          on phones the card below the map takes over) ─── */}
                      <AnimatePresence>
                        {isMdUp && isHovered && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="absolute z-30"
                            style={descriptionStyle}
                          >
                            <div
                              className="relative p-4 rounded-2xl bg-white/95 backdrop-blur-xl border shadow-2xl text-left"
                              style={{
                                borderColor: `${primaryColor}20`,
                                boxShadow: `0 18px 44px -14px ${primaryColor}35`,
                                minWidth: "200px",
                                maxWidth: "280px",
                              }}
                            >
                              <div
                                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                                style={{
                                  background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}30)`,
                                }}
                              />
                              {/* Arrow pointing to the bubble */}
                              <div
                                className="absolute w-0 h-0"
                                style={{
                                  ...(descriptionStyle.left && {
                                    left: "-8px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    borderTop: "8px solid transparent",
                                    borderBottom: "8px solid transparent",
                                    borderRight: "8px solid rgba(255,255,255,0.95)",
                                  }),
                                  ...(descriptionStyle.right && {
                                    right: "-8px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    borderTop: "8px solid transparent",
                                    borderBottom: "8px solid transparent",
                                    borderLeft: "8px solid rgba(255,255,255,0.95)",
                                  }),
                                  ...(descriptionStyle.top && {
                                    top: "-8px",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    borderLeft: "8px solid transparent",
                                    borderRight: "8px solid transparent",
                                    borderBottom: "8px solid rgba(255,255,255,0.95)",
                                  }),
                                  ...(descriptionStyle.bottom && {
                                    bottom: "-8px",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    borderLeft: "8px solid transparent",
                                    borderRight: "8px solid transparent",
                                    borderTop: "8px solid rgba(255,255,255,0.95)",
                                  }),
                                }}
                              />
                              <div className="flex items-center gap-2 mb-1.5">
                                {(() => {
                                  const Icon = icons[b.index % icons.length];
                                  return (
                                    <Icon size={15} style={{ color: primaryColor }} />
                                  );
                                })()}
                                <span className="text-[13px] font-bold text-[#1a1a1a]">
                                  {b.title}
                                </span>
                              </div>
                              <p className="text-xs text-[#5a5248] leading-relaxed">
                                {b.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── MOBILE STEP DETAIL CARD — shows the tapped step's
            description just below the radial map (md+ uses the
            floating popovers instead) ── */}
        {mobileStep && (
          <div className="md:hidden mt-4 max-w-md mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileStep.index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative p-4 rounded-2xl bg-white/95 backdrop-blur-xl border shadow-xl text-left"
                style={{
                  borderColor: `${primaryColor}20`,
                  boxShadow: `0 18px 44px -14px ${primaryColor}35`,
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{
                    background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}30)`,
                  }}
                />
                <div className="flex items-center gap-2 mb-1.5">
                  {(() => {
                    const Icon = icons[mobileStep.index % icons.length];
                    return <Icon size={15} style={{ color: primaryColor }} />;
                  })()}
                  <span className="text-[13px] font-bold text-[#1a1a1a]">
                    {String(mobileStep.index + 1).padStart(2, "0")} ·{" "}
                    {mobileStep.title}
                  </span>
                </div>
                <p className="text-xs text-[#5a5248] leading-relaxed">
                  {mobileStep.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            "PERFECT FOR" — BIGGER, BRIGHTER CARDS
        ══════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 md:mt-4 max-w-6xl mx-auto"
        >
          {/* Panel header — bigger and more prominent */}
          <div className="text-center mb-8 sm:mb-12">
            <ThemeBadge text="Perfect For" />
            <h3 className="text-[26px] sm:text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-[-0.02em] mt-2">
              Choose Your Solution
            </h3>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-[#5a5248] font-light">
              Pick a use case to see how it fits
            </p>
          </div>

          {/* ── Bigger, Brighter TAB CARDS ── */}
          <div
            className="grid gap-3 sm:gap-5"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            }}
          >
            {suitableForItems.map((item, index) => {
              const isActive = activeTab === index;
              const TabIcon = icons[index % icons.length];
              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.6 + index * 0.08 }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="relative text-left p-4 sm:p-6 md:p-8 rounded-2xl border-2 transition-all duration-300 overflow-hidden"
                  style={{
                    background: isActive
                      ? `linear-gradient(145deg, ${primaryColor}, ${primaryColor}E0)`
                      : "rgba(255,255,255,0.8)",
                    borderColor: isActive ? "transparent" : `${primaryColor}20`,
                    boxShadow: isActive
                      ? `0 24px 60px -16px ${primaryColor}70, inset 0 1px 0 rgba(255,255,255,0.2)`
                      : `0 8px 30px -12px ${primaryColor}20`,
                  }}
                >
                  {/* Glow effect for active card */}
                  {isActive && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 70%)`,
                      }}
                    />
                  )}

                  {/* Big index number */}
                  <div className="flex items-start justify-between mb-3 sm:mb-5">
                    <span
                      className="text-3xl sm:text-5xl md:text-6xl font-bold leading-none tracking-[-0.03em]"
                      style={{
                        color: isActive
                          ? "rgba(255,255,255,0.95)"
                          : `${primaryColor}25`,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div
                      className="p-2 sm:p-3 rounded-xl"
                      style={{
                        background: isActive
                          ? "rgba(255,255,255,0.2)"
                          : `${primaryColor}0C`,
                      }}
                    >
                      <TabIcon
                        size={18}
                        style={{
                          color: isActive ? "#ffffff" : primaryColor,
                        }}
                        strokeWidth={isActive ? 2 : 1.75}
                      />
                    </div>
                  </div>

                  {/* Bigger, brighter label */}
                  <span
                    className="block text-base sm:text-2xl md:text-3xl font-bold leading-snug tracking-[-0.01em]"
                    style={{
                      color: isActive ? "#ffffff" : "#1a1a1a",
                      textShadow: isActive ? "0 2px 20px rgba(0,0,0,0.1)" : "none",
                    }}
                  >
                    {item}
                  </span>

                  {/* Subtitle for active card */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="mt-2 sm:mt-3"
                    >
                      <span className="inline-flex items-center gap-2 text-white/85 text-xs sm:text-sm font-medium">
                        <CircleCheck size={14} />
                        Active Selection
                      </span>
                    </motion.div>
                  )}

                  {/* Active indicator bar */}
                  {isActive && (
                    <motion.div
                      layoutId="perfectForActiveBar"
                      className="absolute bottom-0 left-0 right-0 h-1.5 sm:h-2"
                      style={{ background: "rgba(255,255,255,0.3)" }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 28,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* ── BIGGER Detail panel with bright typography ── */}
          <div className="mt-6 sm:mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <div
                  className="relative p-5 sm:p-10 md:p-14 rounded-[1.5rem] sm:rounded-[2.5rem] bg-white/80 backdrop-blur-xl border-2 shadow-2xl overflow-hidden"
                  style={{
                    borderColor: `${primaryColor}15`,
                    boxShadow: `0 32px 80px -24px ${primaryColor}30`,
                    background: `linear-gradient(145deg, rgba(255,255,255,0.95), ${primaryColor}06)`,
                  }}
                >
                  {/* Top accent bar - brighter */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5 sm:h-2"
                    style={{
                      background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}60, ${primaryColor}20, transparent)`,
                    }}
                  />

                  {/* Giant watermark number - more prominent */}
                  <span
                    className="absolute -top-4 sm:-top-8 right-4 sm:right-8 text-[84px] sm:text-[140px] md:text-[180px] font-bold leading-none pointer-events-none select-none"
                    style={{ color: `${primaryColor}08` }}
                  >
                    {String(activeTab + 1).padStart(2, "0")}
                  </span>

                  <div className="relative grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
                    {/* Left: active use case — bigger fonts */}
                    <div>
                      <div className="flex items-center gap-3.5 sm:gap-5 mb-4 sm:mb-6">
                        <div
                          className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-2xl flex items-center justify-center shadow-lg"
                          style={{
                            background: `linear-gradient(145deg, ${primaryColor}, ${primaryColor}E0)`,
                            color: "white",
                            boxShadow: `0 12px 40px -12px ${primaryColor}50`,
                          }}
                        >
                          <ActiveIcon
                            size={26}
                            className="sm:hidden"
                            strokeWidth={1.75}
                          />
                          <ActiveIcon
                            size={36}
                            className="hidden sm:block"
                            strokeWidth={1.75}
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] tracking-[-0.02em] leading-tight">
                            {activeTabItem}
                          </h4>
                          <div className="flex items-center gap-2 mt-1.5 sm:mt-2">
                            <CircleCheck size={16} style={{ color: primaryColor }} />
                            <span className="text-sm sm:text-base font-semibold text-[#5a5248]">
                              Verified Perfect Fit
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-base sm:text-lg md:text-xl text-[#5a5248] leading-relaxed font-light">
                        {product.title} is purpose-built for{" "}
                        <span className="font-semibold text-[#1a1a1a]">
                          {String(activeTabItem).toLowerCase()}
                        </span>{" "}
                        — every step of the growth path above applies directly to
                        this use case with maximum efficiency.
                      </p>

                      <div
                        className="mt-5 sm:mt-8 inline-flex flex-wrap items-center gap-2.5 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-white/80 backdrop-blur-sm border-2"
                        style={{ borderColor: `${primaryColor}15` }}
                      >
                        <div
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full animate-pulse"
                          style={{ background: primaryColor }}
                        />
                        <span className="text-sm sm:text-base font-bold text-[#1a1a1a]">
                          Active
                        </span>
                        <Activity size={16} style={{ color: primaryColor }} />
                        <span className="text-sm sm:text-base text-[#5a5248] font-medium">
                          Live
                        </span>
                        <ArrowRight size={18} style={{ color: primaryColor }} />
                      </div>
                    </div>

                    {/* Right: stats + progress — bigger numbers */}
                    <div>
                      <div className="grid grid-cols-3 gap-2.5 sm:gap-5 mb-6 sm:mb-10">
                        {stats.map((stat, index) => (
                          <motion.div
                            key={index}
                            className="text-center p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm border-2"
                            style={{ borderColor: `${primaryColor}10` }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.1 + index * 0.08,
                            }}
                          >
                            <div
                              className="text-lg sm:text-3xl md:text-4xl font-extrabold tracking-[-0.02em]"
                              style={{ color: primaryColor }}
                            >
                              {stat.value}
                            </div>
                            <div className="text-[10px] sm:text-sm font-medium text-[#5a5248] mt-1 sm:mt-1.5">
                              {stat.label}
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex justify-between text-sm sm:text-base md:text-lg">
                          <span className="text-[#5a5248] font-semibold">
                            Adoption Rate
                          </span>
                          <span
                            className="font-extrabold text-base sm:text-xl"
                            style={{ color: primaryColor }}
                          >
                            87%
                          </span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-gray-100 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}50)`,
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: "87%" }}
                            transition={{ duration: 0.9, delay: 0.2 }}
                          />
                        </div>

                        <div className="flex justify-between text-sm sm:text-base md:text-lg pt-2 sm:pt-3">
                          <span className="text-[#5a5248] font-semibold">
                            Satisfaction
                          </span>
                          <span
                            className="font-extrabold text-base sm:text-xl"
                            style={{ color: primaryColor }}
                          >
                            94%
                          </span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-gray-100 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}30)`,
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: "94%" }}
                            transition={{ duration: 0.9, delay: 0.3 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ─── Trust Badges ─── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto"
        >
          {[
            { label: "99.9%", sub: "Uptime Guaranteed", icon: Award },
            { label: "24/7", sub: "Premium Support", icon: Star },
            { label: "Enterprise", sub: "Security Certified", icon: Target },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -6,
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              className="group"
            >
              <div
                className="relative p-5 sm:p-6 md:p-7 rounded-2xl border shadow-md hover:shadow-xl transition-all duration-300 text-center"
                style={{
                  borderColor: `${primaryColor}15`,
                  background: `linear-gradient(145deg, rgba(255,255,255,0.85), ${primaryColor}03)`,
                  backdropFilter: "blur(8px)",
                }}
              >
                {/* Subtle hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${primaryColor}06, transparent 70%)`,
                  }}
                />

                {/* Icon with background */}
                <div
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 mx-auto mb-3 rounded-xl"
                  style={{
                    background: `${primaryColor}08`,
                  }}
                >
                  <item.icon
                    size={22}
                    style={{ color: primaryColor }}
                    strokeWidth={2}
                  />
                </div>

                {/* Label - medium size */}
                <div
                  className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em]"
                  style={{ color: primaryColor }}
                >
                  {item.label}
                </div>

                {/* Subtitle - medium size */}
                <div className="text-sm md:text-base font-medium text-[#5a5248] mt-1.5">
                  {item.sub}
                </div>

                {/* Decorative bottom line on hover */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 rounded-full transition-all duration-300"
                  style={{
                    background: primaryColor,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}