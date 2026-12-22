import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  Settings,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

interface AboutPageProps {
  onGoHome: () => void;
  onGoProducts: () => void;
  onGoCustomization: () => void;
  onGoQuote: () => void;
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function AnimatedStat({
  target,
  suffix = '',
  label,
  start,
}: {
  target: number;
  suffix?: string;
  label: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId = 0;
    const duration = 1100;
    const begin = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - begin) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <div className="rounded-2xl border border-[#0B1F3A]/10 bg-white px-5 py-6 text-center shadow-[0_8px_28px_rgba(11,31,58,0.05)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#F26522]/40">
      <p className="font-serif text-4xl font-normal leading-none text-[#0B1F3A] sm:text-5xl">
        {count}
        <span className="text-[#F26522]">{suffix}</span>
      </p>
      <p className="mt-2 text-xs font-medium leading-snug text-[#4B5C70] sm:text-sm">
        {label}
      </p>
    </div>
  );
}

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Strong Relationships',
    quote: 'Build great businesses.',
    description:
      'Long-term partnerships grounded in transparency, dependable communication, and genuine care for every organization we dress.',
  },
  {
    icon: Settings,
    title: 'Technical Expertise',
    quote: 'Drives better solutions.',
    description:
      'Rooted in engineering discipline from PSG College of Technology and 15+ years of hands-on textile, fabric, and garmenting knowledge.',
  },
  {
    icon: Award,
    title: 'Every Garment Counts',
    quote: 'An opportunity to deliver excellence.',
    description:
      'Multi-stage quality control, precision stitching, and consistent finishes ensure every piece represents your brand with pride.',
  },
];

const JOURNEY_CHAPTERS = [
  {
    eyebrow: '01 · Origin & Heritage',
    title: 'From Friendship to Purpose',
    text: 'What began as a friendship has evolved into a shared entrepreneurial journey, combining strong technical foundations, extensive industry exposure, and complementary expertise.',
    icon: Users,
    image: '/assets/cap-yarn.jpg',
    imageAlt: 'Fine woven textile texture representing strong technical foundations',
    isCutout: false,
    bg: '#16325B',
  },
  {
    eyebrow: '02 · Precision & Craft',
    title: 'Quality-Driven Garmenting',
    text: 'Driven by trust, teamwork, and a deep understanding of the industry, WearNEXT Fabs aims to deliver quality-driven garmenting solutions with a focus on precision, efficiency, reliability, and customer satisfaction.',
    icon: Target,
    image: '/assets/cap-stitch.jpg',
    imageAlt: 'Precision sewing machine stitching premium corporate apparel',
    isCutout: false,
    bg: '#0D2B4E',
  },
  {
    eyebrow: '03 · Built for Excellence',
    title: 'Crafted With Technical Rigor',
    text: 'At WearNEXT Fabs, we believe that strong relationships build great businesses, technical expertise drives better solutions, and every garment is an opportunity to deliver excellence.',
    icon: Sparkles,
    image: '/products/11-special-finish.png',
    imageAlt: 'Performance-finished navy blue textile swatch with water-repellent beads',
    isCutout: true,
    bg: '#0B1F3A',
  },
];

const FOUNDERS = [
  { name: 'Sai Saranya', phone: '9994083756' },
  { name: 'Deepa Nallusamy', phone: '9600838377' },
];

export function AboutPage({
  onGoHome,
  onGoProducts,
  onGoCustomization,
  onGoQuote,
}: AboutPageProps) {
  const statsReveal = useReveal<HTMLDivElement>();
  const chaptersReveal = useReveal<HTMLDivElement>();
  const pillarsReveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#FFFFFF] text-[#0B1F3A]">
      {/* Deep Navy Editorial Hero Banner matching Brochure */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162A] via-[#0B1F3A] to-[#13325B] px-6 pt-10 pb-24 text-white sm:pt-14 sm:pb-28">
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F26522]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <button
            type="button"
            onClick={onGoHome}
            className="animate-fade-rise mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all hover:-translate-x-0.5 hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </button>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="animate-fade-rise mb-4 inline-flex items-center gap-2 rounded-full border border-[#F26522]/40 bg-[#F26522]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FFAE85]">
                <GraduationCap className="h-4 w-4 text-[#F26522]" />
                PSG College of Technology Alumni
              </div>

              <h1 className="animate-fade-rise font-serif text-5xl font-normal leading-[0.95] tracking-[-2px] text-white sm:text-7xl md:text-8xl">
                About <span className="italic text-[#F26522]">Us</span>
              </h1>
              <div className="shimmer-bar relative mt-4 h-1 w-28 overflow-hidden rounded-full bg-gradient-to-r from-[#F26522] to-white/70" />

              <p className="animate-fade-rise-delay mt-7 max-w-2xl text-base leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
                WearNEXT Fabs is born from the friendship, shared passion, and common
                vision of two professionals who graduated from one of India’s premier
                technical institutes,{' '}
                <strong className="font-semibold text-[#F26522]">
                  “PSG COLLEGE OF TECHNOLOGY”
                </strong>
                , and bring together over{' '}
                <strong className="font-semibold text-white">
                  15 years of experience
                </strong>{' '}
                in the textile and garmenting industry.
              </p>

              <div className="animate-fade-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onGoProducts}
                  className="shimmer-bar relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-[#D95316]"
                >
                  Explore Our Products
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoCustomization}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  Try 3D Customizer
                </button>
              </div>
            </div>

            {/* Right Animated Photo Collage */}
            <div className="animate-fade-rise-delay relative lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                {/* Main Tailoring Photo */}
                <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                  <img
                    src="/assets/cap-tailor.jpg"
                    alt="Tailoring craftsmanship at WearNEXT Fabs"
                    className="h-80 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 sm:h-96"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07162A]/85 via-transparent to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F26522]">
                      Tiruppur · Textile Capital
                    </p>
                    <p className="font-serif text-2xl text-white">
                      Precision in Every Stitch
                    </p>
                  </div>
                </div>

                {/* Floating Secondary Sewing Inset */}
                <div className="animate-float-reverse absolute -bottom-6 -left-6 hidden w-36 overflow-hidden rounded-2xl border-2 border-white shadow-2xl sm:block">
                  <img
                    src="/assets/cap-sewing.jpg"
                    alt="In-house garment stitching"
                    className="h-24 w-full object-cover"
                  />
                </div>

                {/* Floating Rotating 15+ Years Seal */}
                <div className="animate-float-slow absolute -top-5 -right-5 flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#0B1F3A] shadow-2xl">
                  <svg
                    viewBox="0 0 80 80"
                    aria-hidden="true"
                    className="animate-slow-spin absolute inset-0 h-full w-full p-1"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      fill="none"
                      stroke="#F26522"
                      strokeWidth="2.2"
                      strokeDasharray="6 6"
                    />
                  </svg>
                  <div className="relative text-center leading-none">
                    <span className="block font-serif text-3xl text-[#0B1F3A]">15+</span>
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-[#F26522]">
                      Years
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Animated Stats Strip */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-6">
        <div
          ref={statsReveal.ref}
          className={`grid grid-cols-2 gap-4 md:grid-cols-4 transition-all duration-700 ${
            statsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <AnimatedStat target={15} suffix="+" label="Years Industry Experience" start={statsReveal.visible} />
          <AnimatedStat target={2} label="PSG Tech Co-Founders" start={statsReveal.visible} />
          <AnimatedStat target={12} label="Product & Fabric Lines" start={statsReveal.visible} />
          <AnimatedStat target={108} suffix="+" label="Custom Fabric Shades" start={statsReveal.visible} />
        </div>
      </section>

      {/* Story Chapters — Alternating Visual Narrative */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="text-center">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" aria-hidden="true" />
            Our Journey
          </p>
          <h2 className="font-serif text-4xl font-normal tracking-tight text-[#0B1F3A] sm:text-5xl">
            Friendship, Engineering &amp; <span className="italic text-[#F26522]">Craft</span>
          </h2>
        </div>

        <div ref={chaptersReveal.ref} className="mt-16 space-y-16 sm:space-y-24">
          {JOURNEY_CHAPTERS.map((chapter, idx) => {
            const Icon = chapter.icon;
            const reverse = idx % 2 === 1;
            return (
              <div
                key={chapter.eyebrow}
                style={{ transitionDelay: `${idx * 100}ms` }}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 transition-all duration-700 ease-out ${
                  chaptersReveal.visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div
                    className="group relative flex h-80 items-center justify-center overflow-hidden rounded-[2rem] border border-[#0B1F3A]/10 shadow-[0_18px_50px_rgba(11,31,58,0.12)] sm:h-96"
                    style={{ backgroundColor: chapter.bg }}
                  >
                    {chapter.isCutout ? (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#1F477A_0%,#0B1F3A_100%)]"
                        />
                        <img
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          className="animate-float-slow relative z-10 h-[86%] w-auto max-w-[86%] object-contain transition-transform duration-700 group-hover:scale-105"
                          style={{ filter: 'drop-shadow(0 22px 32px rgba(0,0,0,0.38))' }}
                        />
                      </>
                    ) : (
                      <>
                        <img
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-transparent to-transparent" />
                      </>
                    )}
                    <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5 text-[#F26522]" />
                      {chapter.eyebrow}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F26522]">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl font-normal leading-[1.05] text-[#0B1F3A] sm:text-5xl">
                    {chapter.title}
                  </h3>
                  <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#F26522] to-[#0B1F3A]" />
                  <p className="mt-6 text-base leading-relaxed text-[#4B5C70] sm:text-lg">
                    {chapter.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Beliefs Triad */}
      <section className="relative overflow-hidden border-y border-[#0B1F3A]/8 bg-[#F5F8FC] px-6 py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#F26522]/8 blur-3xl"
        />
        <div
          ref={pillarsReveal.ref}
          className={`relative mx-auto max-w-7xl transition-all duration-700 ${
            pillarsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
              What We Believe
            </p>
            <h2 className="font-serif text-4xl font-normal tracking-tight text-[#0B1F3A] sm:text-5xl">
              Our Guiding <span className="italic text-[#F26522]">Philosophy</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, quote, description }, idx) => (
              <div
                key={title}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`group flex flex-col rounded-3xl border border-[#0B1F3A]/10 bg-white p-8 shadow-[0_8px_28px_rgba(11,31,58,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F26522]/40 hover:shadow-[0_22px_50px_rgba(11,31,58,0.12)] ${
                  pillarsReveal.visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F26522] text-white shadow-sm transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-[#0B1F3A]">
                  <Icon className="h-7 w-7" strokeWidth={1.9} />
                </div>
                <h3 className="font-serif text-3xl text-[#0B1F3A]">{title}</h3>
                <p className="mt-1 text-sm font-semibold italic text-[#F26522]">{quote}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5C70]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet & Connect with Leadership + Fabric Showcase */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B1F3A] via-[#13325B] to-[#07162A] p-8 text-white shadow-[0_24px_60px_rgba(11,31,58,0.18)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F26522]/25 blur-3xl"
          />
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFAE85]">
                <MapPin className="h-3.5 w-3.5 text-[#F26522]" />
                Tiruppur, Tamil Nadu
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.04] sm:text-5xl">
                Let’s build your team’s{' '}
                <span className="italic text-[#F26522]">professional identity.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Speak directly with our leadership team for fabric swatches, uniform
                design consultations, or bulk institutional enquiries.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                {FOUNDERS.map((f) => (
                  <a
                    key={f.phone}
                    href={`tel:+91${f.phone}`}
                    className="group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md transition-all hover:border-[#F26522] hover:bg-white/15"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F26522] text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-white/75">{f.name}</p>
                      <p className="text-sm font-bold tracking-wide text-white">{f.phone}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onGoQuote}
                  className="shimmer-bar relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-[#D95316]"
                >
                  Request a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoProducts}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  View All 12 Products
                </button>
              </div>
            </div>

            <div className="flex items-end justify-center gap-4 lg:col-span-5">
              <img
                src="/products/02-corporate-shirts.png"
                alt="Corporate professionals in tailored WearNEXT Fabs shirts"
                className="animate-float-slow h-60 w-auto object-contain sm:h-72"
                style={{ filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.38))' }}
              />
              <img
                src="/products/10-ready-to-use-fabric.png"
                alt="Premium ready-to-use uniform fabrics"
                className="animate-float-reverse hidden h-48 w-auto object-contain sm:block"
                style={{ filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.38))' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
