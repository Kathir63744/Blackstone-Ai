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
import { useRef, useState } from "react";

interface ProductKeyPointsProps {
  product: Product;
}

export default function ProductKeyPoints({ product }: ProductKeyPointsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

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
    const tailDeg =
      (Math.atan2((HUB.y - y) * 1.4, HUB.x - x) * 180) / Math.PI;

    const words = point.split(" ");
    const title = words.slice(0, 3).join(" ");
    const description = words.slice(3).join(" ") || "Premium feature";

    return { x, y, tailDeg, title, description, index: i };
  });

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

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-24 md:py-32 bg-white"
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

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* ─── Section Header ─── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-10 md:mb-16"
        >
          <motion.div variants={itemVariants}>
            <span
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full"
              style={{
                color: primaryColor,
                background: `${primaryColor}08`,
                border: `1px solid ${primaryColor}12`,
              }}
            >
              Why Choose This
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-[1.08] tracking-[-0.03em]"
          >
            The Growth Path Of
            <br />
            <span style={{ color: primaryColor }}>{product.title}</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-5 text-lg text-[#5a5248] font-light tracking-wide max-w-2xl mx-auto"
          >
            Everything you need to {product.title.toLowerCase()} efficiently
            and effectively — step by step.
          </motion.p>
        </motion.div>

        {/* ══════════════════════════════════════════════════════════
            RADIAL STEP MAP (desktop / tablet) — centered fan
        ══════════════════════════════════════════════════════════ */}
        <div className="hidden md:flex justify-center">
          <div className="relative w-full max-w-3xl h-[580px] lg:h-[620px]">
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
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.6 }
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
                  className="absolute inset-[-40px] rounded-full blur-[50px] pointer-events-none"
                  style={{ background: `${primaryColor}35` }}
                />
                {/* Breathing pulse rings */}
                {[0, 1].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute inset-[-14px] rounded-full pointer-events-none"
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
                  className="relative w-[230px] h-[230px] lg:w-[260px] lg:h-[260px] rounded-full flex flex-col items-center justify-center text-center px-8"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, ${primaryColor}, ${primaryColor}CC 60%, ${primaryColor}99)`,
                    boxShadow: `0 24px 70px -18px ${primaryColor}70, inset 0 2px 14px rgba(255,255,255,0.35)`,
                  }}
                >
                  <h3 className="text-white text-2xl lg:text-[26px] font-bold leading-tight tracking-[-0.01em]">
                    Which Step Are
                    <br />
                    You On?
                  </h3>
                  <p className="text-white/85 text-xs mt-2 font-medium">
                    ( Hover a step to explore )
                  </p>
                </div>
              </motion.div>
            </div>

            {/* ── Fanned Step Bubbles ── */}
            {bubbles.map((b) => {
              const isHovered = hoveredStep === b.index;
              
              // Determine where to place the description based on position
              // Top bubbles: description above
              // Bottom bubbles: description below
              // Left bubbles: description to the left
              // Right bubbles: description to the right
              const getDescriptionStyle = () => {
                const x = b.x;
                const y = b.y;
                
                // Determine position relative to center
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
                  // Default to right for middle positions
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
                    onMouseEnter={() => setHoveredStep(b.index)}
                    onMouseLeave={() => setHoveredStep(null)}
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
                      {/* Gray tail pointing to the hub */}
                      <div
                        className="absolute left-1/2 top-1/2 w-0 h-0 pointer-events-none"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${b.tailDeg}deg) translateX(74px)`,
                          borderTop: "11px solid transparent",
                          borderBottom: "11px solid transparent",
                          borderLeft: "26px solid #C7C9CF",
                          opacity: 0.85,
                        }}
                      />

                      {/* Bubble */}
                      <motion.div
                        className="relative w-[128px] h-[128px] lg:w-[140px] lg:h-[140px] rounded-full flex flex-col items-center justify-center text-center px-4"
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
                          className="w-9 h-9 rounded-full bg-white flex items-center justify-center mb-1.5 shadow-md"
                          style={{ color: primaryColor }}
                        >
                          <span className="text-[13px] font-bold">
                            {String(b.index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <span className="text-white text-[12.5px] lg:text-[13px] font-semibold leading-snug">
                          {b.title}
                        </span>
                      </motion.div>

                      {/* ─── DESCRIPTION OUTSIDE THE CIRCLE ─── */}
                      <AnimatePresence>
                        {isHovered && (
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
                                  // Position arrow based on where the description is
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
                                    <Icon
                                      size={15}
                                      style={{ color: primaryColor }}
                                    />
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

        {/* ══════════════════════════════════════════════════════════
            MOBILE FALLBACK — stacked numbered bubbles
        ══════════════════════════════════════════════════════════ */}
        <div className="md:hidden space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="mx-auto w-48 h-48 rounded-full flex flex-col items-center justify-center text-center px-6 mb-8"
            style={{
              background: `radial-gradient(circle at 32% 28%, ${primaryColor}, ${primaryColor}CC)`,
              boxShadow: `0 20px 50px -16px ${primaryColor}60`,
            }}
          >
            <h3 className="text-white text-lg font-bold leading-tight">
              Which Step Are You On?
            </h3>
          </motion.div>

          {keyPoints.map((point, index) => {
            const words = point.split(" ");
            const title = words.slice(0, 3).join(" ");
            const description = words.slice(3).join(" ") || "Premium feature";
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-xl border shadow-lg"
                style={{ borderColor: `${primaryColor}12` }}
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white"
                  style={{
                    background: `radial-gradient(circle at 34% 26%, ${primaryColor}F2, ${primaryColor})`,
                    boxShadow: `0 8px 20px -8px ${primaryColor}60`,
                  }}
                >
                  <span className="text-sm font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon size={14} style={{ color: primaryColor }} />
                    <h4 className="text-[15px] font-semibold text-[#1a1a1a]">
                      {title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#5a5248] mt-1">{description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ══════════════════════════════════════════════════════════
            "PERFECT FOR" — BIG CARD-TAB DESIGN
        ══════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-24 max-w-5xl mx-auto"
        >
          {/* Panel header — big and centered */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3">
              <div
                className="p-2.5 rounded-xl"
                style={{ background: `${primaryColor}10` }}
              >
                <Gem size={22} style={{ color: primaryColor }} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] tracking-[-0.02em]">
                Perfect For
              </h3>
            </div>
            <p className="mt-3 text-base md:text-lg text-[#5a5248] font-light">
              Pick a use case to see how it fits
            </p>
          </div>

          {/* ── Big numbered TAB CARDS ── */}
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))`,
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
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative text-left p-5 md:p-6 rounded-2xl border transition-all duration-300 overflow-hidden"
                  style={{
                    background: isActive
                      ? `linear-gradient(140deg, ${primaryColor}, ${primaryColor}D0)`
                      : "rgba(255,255,255,0.75)",
                    borderColor: isActive
                      ? "transparent"
                      : `${primaryColor}15`,
                    boxShadow: isActive
                      ? `0 20px 45px -14px ${primaryColor}65`
                      : `0 6px 20px -10px ${primaryColor}20`,
                  }}
                >
                  {/* Big index number */}
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-4xl md:text-5xl font-bold leading-none tracking-[-0.03em]"
                      style={{
                        color: isActive ? "rgba(255,255,255,0.95)" : `${primaryColor}30`,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div
                      className="p-2 rounded-xl"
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
                      />
                    </div>
                  </div>

                  {/* Big clear label */}
                  <span
                    className="block text-lg md:text-xl font-bold leading-snug tracking-[-0.01em]"
                    style={{ color: isActive ? "#ffffff" : "#1a1a1a" }}
                  >
                    {item}
                  </span>

                  {/* Active underline indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="perfectForActiveBar"
                      className="absolute bottom-0 left-0 right-0 h-1.5"
                      style={{ background: "rgba(255,255,255,0.85)" }}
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

          {/* ── Detail panel with BIG typography ── */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div
                  className="relative p-8 md:p-12 rounded-[2rem] bg-white/75 backdrop-blur-xl border shadow-2xl overflow-hidden"
                  style={{
                    borderColor: `${primaryColor}12`,
                    boxShadow: `0 24px 70px -22px ${primaryColor}25`,
                    background: `linear-gradient(135deg, rgba(255,255,255,0.9), ${primaryColor}05)`,
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5"
                    style={{
                      background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}40, transparent)`,
                    }}
                  />
                  {/* Giant watermark number */}
                  <span
                    className="absolute -top-6 right-6 text-[120px] md:text-[160px] font-bold leading-none pointer-events-none select-none"
                    style={{ color: `${primaryColor}08` }}
                  >
                    {String(activeTab + 1).padStart(2, "0")}
                  </span>

                  <div className="relative grid md:grid-cols-2 gap-10 items-center">
                    {/* Left: active use case — big fonts */}
                    <div>
                      <div className="flex items-center gap-4 mb-5">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center"
                          style={{
                            background: `${primaryColor}10`,
                            color: primaryColor,
                          }}
                        >
                          <ActiveIcon size={30} strokeWidth={1.75} />
                        </div>
                        <div>
                          <h4 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] tracking-[-0.02em] leading-tight">
                            {activeTabItem}
                          </h4>
                          <div className="flex items-center gap-2 mt-1.5">
                            <CircleCheck
                              size={16}
                              style={{ color: primaryColor }}
                            />
                            <span className="text-sm font-medium text-[#5a5248]">
                              Verified ideal fit
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-base md:text-lg text-[#5a5248] leading-relaxed">
                        {product.title} is purpose-built for{" "}
                        {String(activeTabItem).toLowerCase()} — every step of
                        the growth path above applies directly to this use
                        case.
                      </p>

                      <div
                        className="mt-6 inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm border"
                        style={{ borderColor: `${primaryColor}10` }}
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full animate-pulse"
                          style={{ background: primaryColor }}
                        />
                        <span className="text-sm font-semibold text-[#1a1a1a]">
                          Active
                        </span>
                        <Activity size={15} style={{ color: primaryColor }} />
                        <span className="text-sm text-[#5a5248]">Live</span>
                        <ArrowRight
                          size={16}
                          style={{ color: primaryColor }}
                        />
                      </div>
                    </div>

                    {/* Right: stats + progress — big numbers */}
                    <div>
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {stats.map((stat, index) => (
                          <motion.div
                            key={index}
                            className="text-center p-4 rounded-2xl bg-white/70 backdrop-blur-sm border"
                            style={{ borderColor: `${primaryColor}0A` }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.1 + index * 0.08,
                            }}
                          >
                            <div
                              className="text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
                              style={{ color: primaryColor }}
                            >
                              {stat.value}
                            </div>
                            <div className="text-xs text-[#5a5248] mt-1">
                              {stat.label}
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-sm md:text-base">
                          <span className="text-[#5a5248] font-medium">
                            Adoption Rate
                          </span>
                          <span
                            className="font-bold"
                            style={{ color: primaryColor }}
                          >
                            87%
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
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
                        <div className="flex justify-between text-sm md:text-base pt-2">
                          <span className="text-[#5a5248] font-medium">
                            Satisfaction
                          </span>
                          <span
                            className="font-bold"
                            style={{ color: primaryColor }}
                          >
                            94%
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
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
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          {[
            { label: "99.9%", sub: "Uptime Guaranteed", icon: Award },
            { label: "24/7", sub: "Premium Support", icon: Star },
            { label: "Enterprise", sub: "Security Certified", icon: Target },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
              className="group"
            >
              <div
                className="relative p-5 rounded-2xl bg-white/60 backdrop-blur-sm border shadow-sm hover:shadow-xl transition-all duration-300 text-center"
                style={{
                  borderColor: `${primaryColor}10`,
                  background: `${primaryColor}02`,
                }}
              >
                <div className="flex items-center justify-center gap-2 mb-1">
                  <item.icon
                    size={16}
                    style={{ color: primaryColor }}
                    className="opacity-60"
                  />
                  <div
                    className="text-xl font-bold"
                    style={{ color: primaryColor }}
                  >
                    {item.label}
                  </div>
                </div>
                <div className="text-xs text-[#5a5248]">{item.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}