"use client"
import { ChevronDown, Menu, X, Building2, Globe, Layers, Zap, LayoutDashboard, MessageSquare, BarChart3, Package, Utensils, Sparkles, Building, Star, Users, Calendar, Brain, Smartphone, PlayCircle, TrendingUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { products } from "../products/data/products";
import { Product } from "../products/types";

// Icon mapping type
type IconMap = Record<string, any>;

// Curated "Explore" content for the products mega-menu
const exploreItems = [
  {
    title: "How AI dynamic pricing lifts RevPAR by 18%",
    tag: "Guide",
    icon: TrendingUp,
  },
  {
    title: "How a 3-property group cut OTA commissions 40%",
    tag: "Case study",
    icon: BarChart3,
  },
  {
    title: "The hotelier's playbook for WhatsApp automation",
    tag: "Playbook",
    icon: MessageSquare,
  },
];

// Icon mapping function - returns icon component
const getProductIcon = (productTitle: string) => {
  const iconMap: IconMap = {
    "Google Hotel Ads & Booking": Building2,
    "Hotel Website Development": Globe,
    "Channel Management Platform": Layers,
    "AI Dynamic Pricing Engine": Zap,
    "Front Office Management": LayoutDashboard,
    "WhatsApp Automation Suite": MessageSquare,
    "Revenue Management System": BarChart3,
    "POS & Inventory Management": Package,
    "Restaurant Management System": Utensils,
    "Housekeeping Management": Sparkles,
    "Multi-Property Operations": Building,
    "Guest Reputation Management": Star,
    "Customer Relationship Management": Users,
    "Booking & Reservation Management": Calendar,
    "Analytics & Business Intelligence": Brain,
    "Guest Mobile Experience": Smartphone,
  };
  return iconMap[productTitle] || Building2;
};

// Product subtitle mapping for dropdown
const getProductSubtitle = (productTitle: string) => {
  const subtitleMap: Record<string, string> = {
    "Google Hotel Ads & Booking": "Commission-free direct bookings",
    "Hotel Website Development": "Turn visitors into guests",
    "Channel Management Platform": "Stay perfectly synchronized",
    "AI Dynamic Pricing Engine": "Maximize revenue automatically",
    "Front Office Management": "Better guest experiences",
    "WhatsApp Automation Suite": "Engage guests instantly",
    "Revenue Management System": "Boost hotel profitability",
    "POS & Inventory Management": "Simplify daily operations",
    "Restaurant Management System": "Speed up food service",
    "Housekeeping Management": "Keep rooms ready faster",
    "Multi-Property Operations": "Manage all hotels from one place",
    "Guest Reputation Management": "Build trust and credibility",
    "Customer Relationship Management": "Create loyal guests",
    "Booking & Reservation Management": "Handle bookings effortlessly",
    "Analytics & Business Intelligence": "Make smarter decisions",
    "Guest Mobile Experience": "Modernize every stay",
  };
  return subtitleMap[productTitle] || "Premium hospitality solution";
};

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Simple mount fade (no IntersectionObserver needed for a fixed header,
  // and no translate transform: a transform on the header would turn it
  // into the containing block for the fixed-positioned mobile menu and
  // break its placement on mobile browsers)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset the products accordion whenever the mobile menu closes
  useEffect(() => {
    if (!isMobileMenuOpen) setIsMobileProductsOpen(false);
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProductsOpen(false);
  }, [pathname]);

  // Close menus on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsProductsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Hover delay handlers
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsProductsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
    }, 200);
  };

  // Check if link is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 w-full max-w-[100vw] z-50 transition-opacity duration-700 ease-out ${
          mounted ? 'opacity-100' : 'opacity-0'
        } ${
          isScrolled
            ? 'bg-[#faf7f0]/95 backdrop-blur-md border-b border-[#741917]/10 shadow-sm'
            : 'bg-[#faf7f0]/90 backdrop-blur-sm border-b border-[#741917]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto h-[60px] sm:h-[68px] px-3 min-[380px]:px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 rounded-xl bg-white border border-[#741917]/25 flex items-center justify-center">
              <span className="text-[#741917] text-[14px] sm:text-lg font-bold">B</span>
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="text-[13px] sm:text-[15px] text-[#741917] font-semibold leading-none whitespace-nowrap">
                Blackstone AI
              </h2>
              <p className="text-[7px] min-[380px]:text-[8px] sm:text-[10px] text-neutral-500 uppercase tracking-[0.1em] min-[380px]:tracking-[0.12em] sm:tracking-[0.15em] mt-0.5 sm:mt-1 whitespace-nowrap">
                Hospitality Intelligence
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <div className="flex items-center gap-6 xl:gap-8">
              <Link
                href="/platform"
                className={`text-[14px] font-semibold transition-colors ${
                  isActive('/platform')
                    ? 'text-[#741917]'
                    : 'text-neutral-600 hover:text-[#741917]'
                }`}
              >
                Platform
              </Link>

              {/* Products Dropdown */}
              <div
                ref={productsRef}
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center gap-1 text-[14px] font-semibold transition-colors ${
                    isProductsOpen || isActive('/products') ? 'text-[#741917]' : 'text-neutral-600 hover:text-[#741917]'
                  }`}
                >
                  Products
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      isProductsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu — width clamped to the viewport so it
                    never overflows on smaller laptop screens */}
                {isProductsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(860px,calc(100vw-32px))] bg-white rounded-2xl shadow-2xl border border-[#741917]/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex">
                      {/* Left: Products list */}
                      <div className="flex-1 p-5 max-h-[min(440px,calc(100vh-160px))] overflow-y-auto scrollbar-hide">
                        <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.14em] mb-3 px-2">
                          Products
                        </p>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                          {products.map((product: Product) => {
                            const Icon = getProductIcon(product.title);
                            const subtitle = getProductSubtitle(product.title);
                            const isProductActive = isActive(`/products/${product.slug}`);

                            return (
                              <Link
                                key={product.slug}
                                href={`/products/${product.slug}`}
                                className={`group flex items-start gap-3 py-2.5 px-2 rounded-lg transition-colors duration-150 ${
                                  isProductActive ? 'bg-[#faf7f0]' : 'hover:bg-[#faf7f0]'
                                }`}
                                onClick={() => setIsProductsOpen(false)}
                              >
                                <div
                                  className={`flex-shrink-0 w-9 h-9 mt-0.5 rounded-lg flex items-center justify-center transition-colors duration-150 ${
                                    isProductActive ? 'bg-[#741917]' : 'bg-neutral-100 group-hover:bg-[#741917]'
                                  }`}
                                >
                                  <Icon
                                    className={`w-4 h-4 transition-colors duration-150 ${
                                      isProductActive ? 'text-white' : 'text-neutral-500 group-hover:text-white'
                                    }`}
                                    strokeWidth={1.75}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h4 className="text-[13px] font-semibold text-neutral-900 leading-tight">
                                    {product.title}
                                  </h4>
                                  <p className="text-[11.5px] text-neutral-500 mt-0.5 leading-tight line-clamp-1">
                                    {subtitle}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right: Explore panel */}
                      <div className="w-[268px] flex-shrink-0 bg-[#faf7f0] border-l border-[#741917]/10 p-5 flex flex-col max-h-[min(440px,calc(100vh-160px))]">
                        <p className="text-[11px] font-semibold text-[#741917] uppercase tracking-[0.14em] mb-3 px-1">
                          Explore
                        </p>
                        <div className="space-y-1.5 overflow-y-auto scrollbar-hide flex-1">
                          {exploreItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <div
                                key={item.title}
                                className="group flex items-start gap-3 p-2 rounded-lg hover:bg-white transition-colors duration-150 cursor-pointer"
                              >
                                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white border border-[#741917]/10 group-hover:border-[#741917]/20 flex items-center justify-center shadow-sm">
                                  <Icon className="w-4 h-4 text-[#741917]" strokeWidth={1.75} />
                                </div>
                                <div className="min-w-0">
                                  <span className="text-[10px] font-semibold text-[#741917]/70 uppercase tracking-wide">
                                    {item.tag}
                                  </span>
                                  <p className="text-[12.5px] font-medium text-neutral-800 leading-snug mt-0.5">
                                    {item.title}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <Link
                          href="/resources"
                          className="group mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#741917] hover:text-[#5a1310] transition-colors"
                          onClick={() => setIsProductsOpen(false)}
                        >
                          View all articles
                          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-[#741917]/10 bg-white">
                      <p className="text-[13px] text-neutral-600">
                        <span className="font-semibold text-neutral-900">Product tour?</span>{" "}
                        See Blackstone AI in action with an interactive demo
                      </p>
                      <Link
                        href="/get-started"
                        className="flex items-center gap-1.5 text-[13px] font-semibold text-[#741917] hover:text-[#5a1310] transition-colors flex-shrink-0"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        <PlayCircle size={16} />
                        Watch now
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/pricing"
                className={`text-[14px] font-semibold transition-colors ${
                  isActive('/pricing')
                    ? 'text-[#741917]'
                    : 'text-neutral-600 hover:text-[#741917]'
                }`}
              >
                Pricing
              </Link>

              <Link
                href="/contact"
                className={`text-[14px] font-semibold transition-colors ${
                  isActive('/contact')
                    ? 'text-[#741917]'
                    : 'text-neutral-600 hover:text-[#741917]'
                }`}
              >
                Contact
              </Link>
            </div>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-1.5 min-[380px]:gap-2 sm:gap-4 flex-shrink-0">
            <Link
              href="/get-started"
              className="h-8 sm:h-9 px-2.5 min-[380px]:px-3 sm:px-4 rounded-lg text-[11px] min-[380px]:text-[12px] sm:text-[13px] font-medium transition-all hover:scale-105 duration-300 whitespace-nowrap flex items-center bg-[#741917] text-white hover:bg-[#5a1310]"
            >
              Book Demo
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden p-1.5 sm:p-2 rounded-lg hover:bg-[#741917]/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================
          MOBILE MENU — rendered as a SIBLING of the header,
          never inside it. Any transform/backdrop-filter on
          the header makes it the containing block for fixed
          children, which breaks the menu's position on
          mobile browsers. Out here, fixed = viewport.
      ================================================== */}

      {/* Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Slide-down panel */}
      <div
        className={`lg:hidden fixed top-[60px] sm:top-[68px] inset-x-0 max-w-[100vw] z-40 bg-[#faf7f0] border-b border-[#741917]/10 shadow-xl transition-all duration-300 ease-in-out overflow-y-auto overscroll-contain max-h-[calc(100vh-60px)] supports-[height:100dvh]:max-h-[calc(100dvh-60px)] sm:max-h-[calc(100vh-68px)] sm:supports-[height:100dvh]:max-h-[calc(100dvh-68px)] ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-2.5 sm:space-y-4">
          <Link
            href="/platform"
            className={`block py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors text-[14px] sm:text-[15px] font-medium ${
              isActive('/platform')
                ? 'bg-white text-[#741917] shadow-sm'
                : 'text-black hover:bg-white/70'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Platform
          </Link>

          {/* Products — collapsible accordion so the 16-product grid
              doesn't bury the rest of the menu */}
          <div>
            <button
              type="button"
              onClick={() => setIsMobileProductsOpen((v) => !v)}
              aria-expanded={isMobileProductsOpen}
              className={`w-full flex items-center justify-between py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors text-[14px] sm:text-[15px] font-semibold ${
                isActive('/products') || isMobileProductsOpen
                  ? 'bg-white text-[#741917] shadow-sm'
                  : 'text-black hover:bg-white/70'
              }`}
            >
              Products
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isMobileProductsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isMobileProductsOpen
                  ? 'grid-rows-[1fr] opacity-100 mt-2'
                  : 'grid-rows-[0fr] opacity-0 mt-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 px-1 pb-1">
                  {products.map((product: Product) => {
                    const Icon = getProductIcon(product.title);
                    const subtitle = getProductSubtitle(product.title);
                    const isProductActive = isActive(`/products/${product.slug}`);

                    return (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className={`flex flex-col items-center text-center gap-1.5 p-2.5 sm:p-3 rounded-lg transition-colors border ${
                          isProductActive
                            ? 'bg-white border-[#741917]/15 shadow-sm'
                            : 'border-transparent hover:border-[#741917]/15 hover:bg-white/70'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <div className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center ${
                          isProductActive ? 'bg-[#741917]' : 'bg-white'
                        }`}>
                          <Icon className={`w-[18px] h-[18px] sm:w-5 sm:h-5 ${isProductActive ? 'text-white' : 'text-[#741917]'}`} strokeWidth={1.75} />
                        </div>
                        <div className="w-full">
                          <div className="text-[11px] sm:text-xs font-semibold text-neutral-900 leading-tight">
                            {product.title}
                          </div>
                          <div className="text-[9px] sm:text-[10px] text-neutral-500 mt-0.5 leading-tight line-clamp-1">
                            {subtitle}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/pricing"
            className={`block py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors text-[14px] sm:text-[15px] ${
              isActive('/pricing')
                ? 'bg-white text-[#741917] font-medium shadow-sm'
                : 'text-neutral-600 hover:bg-white/70'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Pricing
          </Link>

          <Link
            href="/contact"
            className={`block py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors text-[14px] sm:text-[15px] ${
              isActive('/contact')
                ? 'bg-white text-[#741917] font-medium shadow-sm'
                : 'text-neutral-600 hover:bg-white/70'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>

          <div className="pt-3 sm:pt-4 border-t border-[#741917]/10 space-y-3">
            <Link
              href="/get-started"
              className="block w-full py-2.5 sm:py-3 rounded-lg text-[14px] sm:text-[15px] font-medium transition-colors text-center bg-[#741917] text-white hover:bg-[#5a1310]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Global styles for hiding scrollbar and line-clamp */}
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}