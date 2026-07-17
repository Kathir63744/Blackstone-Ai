"use client"
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // Check if link is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  // Check if product link is active
  const isProductActive = (productSlug: string) => {
    return pathname === `/products/${productSlug}` || pathname.startsWith(`/products/${productSlug}`);
  };

  // All products list
  const allProducts = [
    { slug: "google-hotel-ads", name: "Google Hotel Ads" },
    { slug: "hotel-website-development", name: "Hotel Website Development" },
    { slug: "channel-management-platform", name: "Channel Management" },
    { slug: "ai-dynamic-pricing-engine", name: "AI Dynamic Pricing" },
    { slug: "front-office-management", name: "Front Office Management" },
    { slug: "whatsapp-automation-suite", name: "WhatsApp Automation" },
    { slug: "revenue-management-system", name: "Revenue Management" },
    { slug: "pos-inventory-management", name: "POS & Inventory" },
    { slug: "restaurant-management-system", name: "Restaurant Management" },
    { slug: "housekeeping-management", name: "Housekeeping Management" },
    { slug: "multi-property-operations", name: "Multi-Property Operations" },
    { slug: "guest-reputation-management", name: "Reputation Management" },
    { slug: "customer-relationship-management", name: "CRM" },
    { slug: "booking-reservation-management", name: "Booking Management" },
    { slug: "analytics-business-intelligence", name: "Analytics & BI" },
    { slug: "guest-mobile-experience", name: "Guest Mobile Experience" },
  ];

  // Split products into two columns
  const midPoint = Math.ceil(allProducts.length / 2);
  const productsCol1 = allProducts.slice(0, midPoint);
  const productsCol2 = allProducts.slice(midPoint);

  return (
    <footer className="relative overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt="Footer Background"
          fill
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Glow Effects - Maroon */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#741917]/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#741917]/15 rounded-full blur-[140px]" />

      <div className="relative z-10">

        {/* Top CTA */}
        <div className="max-w-7xl mx-auto px-6 pt-20">
          <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-14">

            <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Ready to transform
                  your business?
                </h2>

                <p className="mt-4 text-white/70 max-w-xl">
                  Unlock growth, automate operations, and drive innovation
                  with intelligent AI solutions.
                </p>
              </div>

              <Link
                href="/contact"
                className="rounded-xl bg-[#741917] px-8 py-4 font-semibold text-white hover:scale-105 transition shadow-lg shadow-[#741917]/25"
              >
                Book a Demo →
              </Link>

            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

            {/* Company */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">

                <div className="w-12 h-12 rounded-xl bg-[#741917] flex items-center justify-center text-white font-bold text-xl">
                  B
                </div>

                <div>
                  <h3 className="text-white text-xl font-bold">
                    Blackstone AI
                  </h3>
                  <p className="text-white/50 text-sm">
                    Hospitality Intelligence
                  </p>
                </div>
              </div>

              <p className="text-white/60 leading-relaxed text-sm">
                Empowering hospitality businesses with intelligent automation,
                data-driven decisions, and scalable AI innovation.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-semibold mb-6">
                Quick Links
              </h4>

              <div className="space-y-4">
                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Platform
                </Link>

                <Link 
                  href="/products" 
                  className={`block transition ${
                    isActive('/products') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Products
                </Link>

                <Link 
                  href="/pricing" 
                  className={`block transition ${
                    isActive('/pricing') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Pricing
                </Link>

                <Link 
                  href="/contact" 
                  className={`block transition ${
                    isActive('/contact') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Platform Solutions - Links to platform page */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-semibold mb-6">
                Platform Solutions
              </h4>

              <div className="space-y-4">
                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Independent Hotels
                </Link>

                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Boutique Stays
                </Link>

                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Hostels
                </Link>

                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Vacation Rentals
                </Link>

                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Groups & Chains
                </Link>

                <Link 
                  href="/platform" 
                  className={`block transition ${
                    isActive('/platform') 
                      ? 'text-white font-semibold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Revenue Teams
                </Link>
              </div>
            </div>

            {/* Our Products - Column 1 */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-semibold mb-6">
                Our Products
              </h4>

              <div className="space-y-3">
                {productsCol1.map((product) => (
                  <Link 
                    key={product.slug}
                    href={`/products/${product.slug}`} 
                    className={`block transition text-sm ${
                      isProductActive(product.slug) 
                        ? 'text-white font-semibold' 
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Our Products - Column 2 */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-semibold mb-6">
                &nbsp;
              </h4>

              <div className="space-y-3">
                {productsCol2.map((product) => (
                  <Link 
                    key={product.slug}
                    href={`/products/${product.slug}`} 
                    className={`block transition text-sm ${
                      isProductActive(product.slug) 
                        ? 'text-white font-semibold' 
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-white/50 text-sm">
              © 2026 Blackstone AI. All rights reserved.
            </p>

            <div className="flex gap-6">
              <Link 
                href="#" 
                className="text-white/50 hover:text-white transition text-sm"
              >
                Privacy Policy
              </Link>

              <Link 
                href="#" 
                className="text-white/50 hover:text-white transition text-sm"
              >
                Terms
              </Link>

              <Link 
                href="#" 
                className="text-white/50 hover:text-white transition text-sm"
              >
                Support
              </Link>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}