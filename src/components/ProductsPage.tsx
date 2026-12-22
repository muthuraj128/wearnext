import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from '../data/products';

interface ProductsPageProps {
  highlightSlug?: string;
  onGoHome: () => void;
  onGoQuote?: () => void;
}

export function ProductsPage({ highlightSlug, onGoHome, onGoQuote }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [detailItem, setDetailItem] = useState<ProductItem | null>(null);

  // Scroll cleanly to top on mount, or open/highlight the clicked product smoothly
  useEffect(() => {
    if (highlightSlug) {
      const target = PRODUCTS.find((p) => p.slug === highlightSlug) ?? null;
      if (target) {
        const el = document.getElementById(`product-card-${target.slug}`);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 180);
          return;
        }
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [highlightSlug]);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] text-[#0B1F3A]">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#0B1F3A]/10 bg-gradient-to-b from-[#F6F9FC] via-[#FFFFFF] to-[#FFFFFF] px-6 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F26522]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0B1F3A]/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <button
            type="button"
            onClick={onGoHome}
            className="animate-fade-rise mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0B1F3A]/12 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#0B1F3A] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#0B1F3A]/30 hover:bg-[#F6F9FC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </button>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="animate-fade-rise mb-4 inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#D95316]">
                <Sparkles className="h-3.5 w-3.5" />
                WearNEXT Fabs Catalog · 12 Collections
              </div>
              <h1 className="animate-fade-rise font-serif text-5xl font-normal leading-[0.98] tracking-[-1.8px] text-[#0B1F3A] sm:text-6xl md:text-7xl">
                Our Complete <span className="italic text-[#F26522]">Product Range.</span>
              </h1>
              <p className="animate-fade-rise-delay mt-5 max-w-2xl text-base leading-relaxed text-[#4B5C70] sm:text-lg">
                Custom-manufactured uniforms, corporate apparel, ready-to-use textiles,
                performance finishes, and branded stationery built for schools, colleges,
                hospitals, industries, hotels, and corporate teams.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="animate-fade-rise-delay-2 flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === 'All'
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white shadow-sm'
                        : 'border border-[#0B1F3A]/12 bg-white text-[#4B5C70] hover:border-[#F26522]/40 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {category}
                    <span
                      className={`ml-2 text-xs ${
                        isActive ? 'text-[#F26522]' : 'text-[#4B5C70]/70'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modern 12-Product Showcase Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const isHighlighted = highlightSlug === item.slug;
            return (
              <article
                key={item.slug}
                id={`product-card-${item.slug}`}
                style={{ animationDelay: `${Math.min(idx * 55, 550)}ms` }}
                className={`product-card-reveal group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(11,31,58,0.12)] ${
                  isHighlighted
                    ? 'border-[#F26522] ring-2 ring-[#F26522]/30 shadow-[0_18px_45px_rgba(242,101,34,0.14)]'
                    : 'border-[#0B1F3A]/10 shadow-[0_6px_24px_rgba(11,31,58,0.05)]'
                }`}
              >
                {/* Visual Stage with Transparent Cutout */}
                <button
                  type="button"
                  onClick={() => setDetailItem(item)}
                  className="relative flex h-80 w-full cursor-pointer items-end justify-center overflow-hidden border-0 p-6 pb-0 text-left focus:outline-none"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${item.panel} 0%, ${item.bg} 100%)`,
                  }}
                >
                  {/* Subtle giant index watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-5 select-none font-bold text-white/15"
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: '4.5rem',
                      lineHeight: 0.85,
                    }}
                  >
                    {String(item.id).padStart(2, '0')}
                  </span>

                  <span className="absolute top-5 right-5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {item.category}
                  </span>

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="relative z-10 h-[92%] w-auto max-w-[90%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    style={{ filter: 'drop-shadow(0 16px 28px rgba(0, 0, 0, 0.28))' }}
                  />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-[#0B1F3A]">
                      {item.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setDetailItem(item)}
                      aria-label={`Inspect ${item.name}`}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/12 text-[#0B1F3A] transition-all duration-200 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4B5C70]">
                    {item.fullDescription}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5F9] px-3 py-1 text-xs font-medium text-[#0B1F3A]"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#F26522]" aria-hidden="true" />
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#0B1F3A]/8 pt-5">
                    <span className="text-xs font-medium text-[#4B5C70]">
                      Ideal for: <strong className="font-semibold text-[#0B1F3A]">{item.sectors.join(', ')}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setDetailItem(item)}
                      className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#F26522] transition-colors hover:text-[#D95316]"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bulk Enquiry CTA Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1F3A] px-8 py-14 text-center text-white sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F26522]/25 blur-3xl"
          />
          <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
            Bulk Orders · Custom Manufacturing · 15+ Years Experience
          </p>
          <h2 className="relative mx-auto mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.02] tracking-tight sm:text-6xl">
            Need custom uniforms tailored for your{' '}
            <span className="italic text-[#F26522]">organization?</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            From sample kits and fabric swatches to pan-India bulk delivery, WearNEXT Fabs
            partners with schools, colleges, hospitals, industries, hotels, and corporate offices.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                if (onGoQuote) {
                  onGoQuote();
                } else {
                  setDetailItem(PRODUCTS[0]);
                }
              }}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#F26522] px-9 py-4 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316] sm:w-auto"
            >
              Request a Free Quote
            </a>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 px-9 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 sm:w-auto"
            >
              Return to Home
            </button>
          </div>
        </div>
      </section>

      {/* Product Quick-View Modal */}
      {detailItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={detailItem.name}
          onClick={() => setDetailItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07162A]/65 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-rise relative grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setDetailItem(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-sm transition-transform hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="flex h-72 items-end justify-center p-6 pb-0 md:h-auto md:min-h-[460px]"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${detailItem.panel} 0%, ${detailItem.bg} 100%)`,
              }}
            >
              <img
                src={detailItem.image}
                alt={detailItem.name}
                className="h-[92%] w-auto max-w-[90%] object-contain object-bottom"
                style={{ filter: 'drop-shadow(0 20px 34px rgba(0,0,0,0.3))' }}
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="mb-3 inline-flex w-fit items-center rounded-full bg-[#F26522]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D95316]">
                {detailItem.category} · #{String(detailItem.id).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-4xl leading-[1.02] text-[#0B1F3A]">
                {detailItem.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5C70] sm:text-base">
                {detailItem.fullDescription}
              </p>

              <ul className="mt-6 space-y-2.5">
                {detailItem.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm font-medium text-[#0B1F3A]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F26522]" />
                    {spec}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-[#4B5C70]">
                Recommended for:{' '}
                <span className="font-semibold text-[#0B1F3A]">
                  {detailItem.sectors.join(' · ')}
                </span>
              </p>

              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#0B1F3A] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#07162A]"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
