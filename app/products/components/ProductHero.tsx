"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  PlayCircle,
  Utensils,
  ClipboardList,
  DoorOpen,
  Package,
  Receipt,
  Zap,
  Users,
  Wallet,
  Clock,
  Star,
  Building2,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  Sparkles,
  Smartphone,
  Calendar,
  Brain,
} from "lucide-react";
import { Product } from "../types";

interface ProductHeroProps {
  product: Product;
}

// Icon mapping for features
const iconMap: Record<string, any> = {
  "Utensils": Utensils,
  "ClipboardList": ClipboardList,
  "DoorOpen": DoorOpen,
  "Package": Package,
  "Receipt": Receipt,
  "Zap": Zap,
  "Users": Users,
  "Wallet": Wallet,
  "Clock": Clock,
  "Star": Star,
  "Building2": Building2,
  "Globe": Globe,
  "Layers": Layers,
  "LayoutDashboard": LayoutDashboard,
  "MessageSquare": MessageSquare,
  "BarChart3": BarChart3,
  "Sparkles": Sparkles,
  "Smartphone": Smartphone,
  "Calendar": Calendar,
  "Brain": Brain,
};

// Horizontal feature pill (bottom strip), matches reference layout
const FeaturePill = ({ icon, title, themeColor, isLast }: any) => (
  <div className="flex items-center gap-3 flex-1 min-w-[150px] sm:min-w-0">
    <div
      className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
      style={{
        background: `linear-gradient(135deg, ${themeColor}18, ${themeColor}08)`,
        color: themeColor,
      }}
    >
      {icon}
    </div>
    <span className="text-xs sm:text-sm font-semibold text-[#1e1b16] leading-snug">
      {title}
    </span>
    {!isLast && (
      <div className="hidden sm:block w-px h-8 bg-[#1e1b16]/10 ml-auto" />
    )}
  </div>
);

export default function ProductHero({ product }: ProductHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [bgImageError, setBgImageError] = useState(false);
  const [centerImageError, setCenterImageError] = useState(false);

  const theme = product.theme;

  // Extract theme colors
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

  // Get icon for feature based on feature content
  const getFeatureIcon = (feature: string) => {
    const iconNames = [
      "Utensils", "ClipboardList", "DoorOpen", "Package", "Receipt",
      "Zap", "Users", "Wallet", "Clock", "Star",
      "Building2", "Globe", "Layers", "LayoutDashboard", "MessageSquare",
      "BarChart3", "Sparkles", "Smartphone", "Calendar", "Brain"
    ];
    const index = Math.abs(feature.length) % iconNames.length;
    const iconName = iconNames[index];
    const Icon = iconMap[iconName] || Utensils;
    return <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.75} />;
  };

  // Prepare features from product data - ONLY from heroFeatures
  const features = product.heroFeatures.slice(0, 5).map((feature, index) => {
    const title = feature.split("—")[0]?.trim() || feature;
    return {
      icon: getFeatureIcon(feature),
      title,
      index,
    };
  });

  const backgroundImage = product.backgroundImage || product.heroImage;
  const centerImage = product.heroImage;

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{
        background:
          product.heroBackground ||
          `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}CC 100%)`,
      }}
    >
      {/* ========================================== */}
      {/* BACKGROUND */}
      {/* ========================================== */}

      <div className="absolute inset-0">
        {!bgImageError && (
          <Image
            src={backgroundImage}
            alt={`${product.title} background`}
            fill
            className="object-cover opacity-[0.08]"
            priority
            onError={() => setBgImageError(true)}
            unoptimized
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}E6 0%, ${primaryColor}B3 40%, ${primaryColor}80 100%)`,
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-[10%] right-[15%] w-2 h-2 sm:w-3 sm:h-3 rounded-full pointer-events-none z-10 bg-white"
        style={{ opacity: 0.2 }}
        animate={{ y: [0, -25, 0], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[6%] w-3 h-3 sm:w-4 sm:h-4 rounded-full pointer-events-none z-10 bg-white"
        style={{ opacity: 0.15 }}
        animate={{ y: [0, 20, 0], opacity: [0.12, 0.28, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* ========================================== */}
      {/* SHARED CONTAINER — guarantees identical left/right */}
      {/* edges for the hero row AND the bottom strip     */}
      {/* ========================================== */}

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 pt-10 sm:pt-14 lg:pt-20 pb-10 sm:pb-12 z-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center w-full">

          {/* ========================================== */}
          {/* LEFT COLUMN - Content */}
          {/* flex-[2] : flex-[3] ratio, basis 0% so the  */}
          {/* gap is subtracted BEFORE the ratio is applied */}
          {/* → columns can never overflow the row width   */}
          {/* ========================================== */}

          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            className="w-full lg:flex-[2_2_0%] min-w-0 z-10 flex flex-col space-y-4 sm:space-y-5"
          >
            {/* Badge */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase w-fit bg-white/15 text-white border border-white/25"
            >
              ✦ {product.badge}
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.05 } },
              }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-white"
            >
              {product.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="font-extrabold text-white/80">
                {product.title.split(" ").slice(-1)}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.1 } },
              }}
              className="text-sm sm:text-base lg:text-lg text-white/80 max-w-md leading-relaxed font-light"
            >
              {product.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } },
              }}
              className="flex items-center gap-3 sm:gap-4 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="text-[#1e1b16] px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
                style={{ background: "#FFFFFF" }}
              >
                Contact Us
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </motion.button>

            </motion.div>
          </motion.div>

          {/* ========================================== */}
          {/* RIGHT COLUMN - Image */}
          {/* w-full inside its flex column, no max-w cap  */}
          {/* → right edge always meets container padding, */}
          {/* same edge the feature strip below uses        */}
          {/* ========================================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:flex-[3_3_0%] min-w-0 z-10 relative"
          >
            <div className="relative w-full">
              {/* Glow behind image */}
              <div className="absolute inset-[-15%] flex items-center justify-center pointer-events-none">
                <div
                  className="w-full h-full rounded-full blur-3xl"
                  style={{ background: "radial-gradient(circle, rgba(255,255,255,0.15), transparent 70%)" }}
                />
              </div>

              {/* Image frame */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
                <div className="relative bg-black/5">
                  {!centerImageError ? (
                    <Image
                      src={centerImage}
                      alt={product.title}
                      width={840}
                      height={560}
                      className="w-full h-auto object-cover brightness-[1.03] contrast-[1.03]"
                      priority
                      onError={() => setCenterImageError(true)}
                      unoptimized
                    />
                  ) : (
                    <div
                      className="w-full h-[280px] sm:h-[360px] flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.08)" }}
                    >
                      <span className="text-sm text-white/60">Image not available</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ========================================== */}
        {/* BOTTOM FEATURE STRIP — same container width */}
        {/* as hero row above, so edges line up exactly */}
        {/* ========================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative z-20 mt-10 sm:mt-14 lg:mt-16 w-full bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] px-5 sm:px-8 py-5 sm:py-6"
        >
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-5 sm:gap-4">
            {features.map((feature, index) => (
              <FeaturePill
                key={index}
                icon={feature.icon}
                title={feature.title}
                themeColor={primaryColor}
                isLast={index === features.length - 1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}