// app/products/page.tsx
// A static listing page. The previous version exported
// generateStaticParams and read `params: { slug: string[] }`,
// which is catch-all dynamic-route code — invalid on a static
// route and enough to break the whole /products tree.
// The per-product pages live in app/products/[slug]/page.tsx.

import Link from "next/link";
import { products } from "./data/products";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "Products | Blackstone AI",
  description:
    "Explore the complete Blackstone AI hospitality platform — booking, pricing, operations, and guest experience modules.",
};

export default function ProductsPage() {
  return (
    <main className="bg-[#FAF7F0] min-h-screen">
      <Navbar />

      {/* Header — pt clears the fixed navbar */}
      <section className="pt-24 sm:pt-28 pb-8 sm:pb-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 py-1.5 bg-[#741917] rounded-lg shadow-lg">
            All Products
          </span>
          <h1 className="mt-4 text-[28px] min-[380px]:text-[32px] sm:text-[44px] md:text-[52px] font-black text-slate-900 tracking-tight leading-[1.05]">
            One Platform.
            <br />
            <span className="text-[#741917]">Sixteen Ways to Grow.</span>
          </h1>
          <p className="mt-4 text-[14px] sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
            Every module connects to the same hotel operations hub. Pick the one
            you need today — the rest are ready when you are.
          </p>
        </div>
      </section>

      {/* Product grid */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group relative flex flex-col p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#741917]/25 transition-all duration-300"
            >
              <span
                className={`self-start text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-md ${product.theme.badgeBg} ${product.theme.badgeText}`}
              >
                {product.badge}
              </span>

              <h2 className="mt-3 text-[16px] sm:text-[17px] font-extrabold text-slate-900 leading-snug">
                {product.title}
              </h2>
              <p className={`mt-1 text-[12.5px] sm:text-[13px] font-semibold ${product.theme.accent}`}>
                {product.subtitle}
              </p>

              <p className="mt-2.5 text-[12.5px] sm:text-[13px] text-slate-500 leading-relaxed line-clamp-3 flex-1">
                {product.description}
              </p>

              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] sm:text-[13px] font-bold text-[#741917] group-hover:gap-2 transition-all">
                Explore module
                <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}