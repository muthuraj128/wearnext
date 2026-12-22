import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cross,
  Factory,
  Gem,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Settings,
  SlidersHorizontal,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Gem,
    title: 'Quality First',
    description: 'Reliable, durable and comfortable uniforms.',
  },
  {
    icon: Settings,
    title: 'Technical Expertise',
    description: '15+ years of industry experience.',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Planned production and on-time execution.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customization',
    description: 'Fabrics, designs and branding as per your need.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Flexible, responsive and long-term partnership.',
  },
];

const CAPABILITY_MEDIA = [
  {
    src: '/assets/cap-sewing.jpg',
    title: 'Cutting & Stitching',
    subtitle: 'In-House Lines',
  },
  {
    src: '/assets/cap-yarn.jpg',
    title: 'Premium Weaves',
    subtitle: 'Cotton & Performance',
  },
  {
    src: '/assets/cap-stitch.jpg',
    title: 'Precision Finish',
    subtitle: 'Multi-Stage QC',
  },
];

const CAPABILITIES = [
  {
    label: 'In-House Facilities',
    value: 'Cutting | Stitching | Printing | Embroidery',
  },
  {
    label: 'Fabric Options',
    value: 'Cotton | Polyester | PC Blends | Performance Fabrics',
  },
  {
    label: 'Printing Techniques',
    value: 'Screen Print | DTF | DTG | Sublimation | Heat Transfer',
  },
  {
    label: 'Quality Control',
    value: 'Multi-stage QC with strict standards',
  },
  {
    label: 'Delivery',
    value: 'Rush orders: 4 days | Regular orders: 10–20 days',
  },
  {
    label: 'Bulk Orders',
    value: 'Scalable capacity for large requirements',
  },
];

const INDUSTRIES = [
  {
    icon: Cross,
    label: 'Hospitals & Healthcare',
    image: '/products/07-scrubs-healthcare.png',
    bg: '#0E6B8A',
    panel: '#1884A8',
  },
  {
    icon: GraduationCap,
    label: 'Schools & Colleges',
    image: '/products/01-school-uniforms.png',
    bg: '#16325B',
    panel: '#234A82',
  },
  {
    icon: UtensilsCrossed,
    label: 'Hotels & Restaurants',
    image: '/products/08-chef-hospitality.png',
    bg: '#8C3B2B',
    panel: '#B04F3C',
  },
  {
    icon: Building2,
    label: 'Corporate Offices',
    image: '/products/02-corporate-shirts.png',
    bg: '#244B7A',
    panel: '#3364A0',
  },
  {
    icon: Factory,
    label: 'Manufacturing & Industrial Units',
    image: '/products/04-workwear-industrial.png',
    bg: '#1B3A34',
    panel: '#2A5950',
  },
  {
    icon: CalendarDays,
    label: 'Events & Promotional Needs',
    image: '/products/09-caps-promotional.png',
    bg: '#C86D2D',
    panel: '#E08342',
  },
];

const CONTACTS = [
  { name: 'Sai Saranya', phone: '9994083756' },
  { name: 'Deepa Nallusamy', phone: '9600838377' },
];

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

export function CompanySections() {
  const topGridReveal = useReveal<HTMLDivElement>();
  const industriesReveal = useReveal<HTMLDivElement>();
  const contactReveal = useReveal<HTMLDivElement>();

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    sector: 'Corporate Offices',
    contact: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectSectorAndScroll = (sectorLabel: string) => {
    setFormData((prev) => ({ ...prev, sector: sectorLabel }));
    setSubmitted(false);
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] text-[#0B1F3A]">
      {/* Sections 1 & 2: Why Choose Us? + Our Capabilities */}
      <section
        id="about"
        aria-label="Why Choose Us and Our Capabilities"
        className="relative overflow-hidden mx-auto max-w-7xl px-6 py-20 sm:py-28"
      >
        {/* Subtle decorative ambient blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -left-32 h-72 w-72 rounded-full bg-[#F26522]/6 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -right-32 h-80 w-80 rounded-full bg-[#0B1F3A]/6 blur-3xl"
        />

        <div
          ref={topGridReveal.ref}
          className={`relative flex flex-col gap-20 transition-all duration-700 ease-out ${
            topGridReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Section 1: Our Promise — Why Choose Us? */}
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F26522]" />
              </span>
              Our Promise
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl">
              Why Choose <span className="italic text-[#F26522]">Us?</span>
            </h2>
            <div className="shimmer-bar relative mt-3 h-1 w-24 overflow-hidden rounded-full bg-gradient-to-r from-[#F26522] to-[#0B1F3A]" />

            <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="space-y-3.5 lg:col-span-7">
                {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, description }, idx) => (
                  <div
                    key={title}
                    style={{ transitionDelay: `${idx * 75}ms` }}
                    className={`group flex items-center gap-4 rounded-2xl border border-[#0B1F3A]/8 bg-[#F4F7FB] p-3.5 pr-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-[#F26522]/40 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,31,58,0.09)] sm:gap-5 ${
                      topGridReveal.visible
                        ? 'translate-x-0 opacity-100'
                        : '-translate-x-6 opacity-0'
                    }`}
                  >
                    <div className="flex h-13 w-15 shrink-0 items-center justify-center rounded-xl bg-[#F26522] text-white shadow-sm transition-all duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-[#0B1F3A] sm:w-18">
                      <Icon className="h-6 w-6" strokeWidth={2.1} />
                    </div>
                    <p className="text-sm leading-snug text-[#27384D] sm:text-base">
                      <strong className="font-bold text-[#0B1F3A]">{title}</strong>
                      <span className="mx-1.5 text-[#F26522]">–</span>
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Editorial Tailoring Craft Visual Card */}
              <div
                className={`group relative min-h-[280px] overflow-hidden rounded-3xl border border-[#0B1F3A]/10 shadow-[0_16px_42px_rgba(11,31,58,0.12)] transition-all duration-700 delay-300 lg:col-span-5 ${
                  topGridReveal.visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
              >
                <img
                  src="/assets/cap-tailor.jpg"
                  alt="Master tailor measuring bespoke corporate uniform fit"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />

                {/* Floating rotating 15+ Years seal */}
                <div className="animate-float-slow absolute top-5 right-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lg backdrop-blur-md">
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
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />
                  </svg>
                  <div className="relative text-center leading-none">
                    <span className="block font-serif text-2xl font-normal text-[#0B1F3A]">
                      15+
                    </span>
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-[#F26522]">
                      Years
                    </span>
                  </div>
                </div>

                <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                      Tailored Precision
                    </p>
                    <p className="mt-0.5 font-serif text-2xl leading-tight sm:text-3xl">
                      Quality uniforms. Perfect fit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Manufacturing Strength — Our Capabilities (below Our Promise) */}
          <div id="capabilities" className="border-t border-[#0B1F3A]/10 pt-16">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F26522]" />
                  </span>
                  Manufacturing Strength
                </p>
                <h2 className="font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl">
                  Our <span className="italic text-[#F26522]">Capabilities</span>
                </h2>
                <div className="shimmer-bar relative mt-3 h-1 w-24 overflow-hidden rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#F26522]" />
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#4B5C70]">
                <span className="shimmer-bar relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#F26522] px-4 py-2 text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  4-Day Rush Turnaround
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-[#F4F7FB] px-4 py-2 text-[#0B1F3A]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F26522]" />
                  Pan-India Bulk Dispatch
                </span>
              </div>
            </div>

            {/* 3-Photo Manufacturing Visual Strip */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
              {CAPABILITY_MEDIA.map((photo, idx) => (
                <div
                  key={photo.title}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  className={`group relative overflow-hidden rounded-3xl border border-[#0B1F3A]/10 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-lg ${
                    topGridReveal.visible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-48"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
                  <div className="absolute right-4 bottom-3.5 left-4 text-white">
                    <p className="text-sm font-bold leading-tight">{photo.title}</p>
                    <p className="text-xs text-white/75">{photo.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#0B1F3A]/15 bg-white shadow-[0_12px_38px_rgba(11,31,58,0.06)]">
              <div className="grid grid-cols-1 divide-y divide-[#0B1F3A]/10 lg:grid-cols-2 lg:divide-x">
                {CAPABILITIES.map((row, idx) => (
                  <div
                    key={row.label}
                    style={{ transitionDelay: `${idx * 65 + 150}ms` }}
                    className={`group grid grid-cols-1 transition-all duration-300 hover:bg-[#FFF6F1] sm:grid-cols-12 ${
                      topGridReveal.visible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-2 bg-[#F4F7FB]/90 px-5 py-4 text-sm font-bold text-[#0B1F3A] transition-colors group-hover:bg-[#FFF0E8] sm:col-span-5 sm:border-r sm:border-[#0B1F3A]/10 sm:py-5">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#F26522] opacity-60 transition-transform group-hover:scale-150 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      {row.label}
                    </div>
                    <div className="flex items-center px-5 py-3.5 text-sm leading-relaxed text-[#3A4B61] sm:col-span-7 sm:py-5">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Industries We Serve (with Real Product Cutout Images!) */}
      <section
        id="industries"
        aria-label="Industries We Serve"
        className="relative overflow-hidden border-y border-[#0B1F3A]/8 bg-[#F5F8FC] px-6 py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F26522]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#0B1F3A]/8 blur-3xl"
        />

        <div
          ref={industriesReveal.ref}
          className={`relative mx-auto max-w-7xl transition-all duration-700 ease-out ${
            industriesReveal.visible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" aria-hidden="true" />
                Sectors &amp; Partners
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl">
                Industries <span className="italic text-[#F26522]">We Serve</span>
              </h2>
            </div>
            <div className="shimmer-bar relative hidden h-0.5 flex-1 overflow-hidden bg-gradient-to-r from-[#F26522] via-[#0B1F3A]/20 to-transparent sm:ml-8 sm:mb-4 sm:block" />
            <p className="max-w-xs text-sm leading-relaxed text-[#4B5C70]">
              Click any sector below to request a custom quote tailored for your team.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map(({ icon: Icon, label, image, bg, panel }, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => selectSectorAndScroll(label)}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className={`group flex cursor-pointer items-center gap-5 overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-white p-0 pr-5 text-left shadow-[0_8px_28px_rgba(11,31,58,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F26522]/40 hover:shadow-[0_22px_48px_rgba(11,31,58,0.12)] focus:outline-none ${
                  industriesReveal.visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
              >
                {/* Product Cutout Visual Tile */}
                <div
                  className="relative flex h-40 w-36 shrink-0 items-end justify-center overflow-hidden p-2 pb-0 sm:w-40"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${panel} 0%, ${bg} 100%)`,
                  }}
                >
                  <img
                    src={image}
                    alt={label}
                    loading="lazy"
                    className="h-[92%] w-auto max-w-[96%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110"
                    style={{ filter: 'drop-shadow(0 12px 20px rgba(0,0,0,0.28))' }}
                  />
                </div>

                {/* Label + Circular Icon Badge */}
                <div className="flex flex-1 flex-col justify-between gap-4 py-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-[#F5F8FC] text-[#0B1F3A] transition-all duration-300 group-hover:scale-110 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#4B5C70] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F26522]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl leading-[1.08] tracking-tight text-[#0B1F3A]">
                      {label}
                    </h3>
                    <span className="mt-1 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F26522]">
                      Enquire Now →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Get in Touch */}
      <section
        id="contact"
        aria-label="Get in Touch"
        className="relative overflow-hidden mx-auto max-w-7xl px-6 pt-20 pb-24 sm:pt-28"
      >
        <div
          id="quote"
          ref={contactReveal.ref}
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 transition-all duration-700 ease-out ${
            contactReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Left: Brochure Contact Info + Floating Visual Card + QR Code */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F26522]" />
                </span>
                Connect With Us
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl">
                Get <span className="italic text-[#F26522]">in Touch</span>
              </h2>
              <div className="shimmer-bar relative mt-3 h-1 w-28 overflow-hidden rounded-full bg-gradient-to-r from-[#F26522] to-[#0B1F3A]" />

              <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
                {/* Address / Email / Web */}
                <div className="space-y-5">
                  <div className="group flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <MapPin className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <p className="text-sm leading-relaxed font-medium text-[#0B1F3A]">
                      2/384-2, Panakara Thottam,
                      <br />
                      Palladam Road, Veerapandi,
                      <br />
                      Tiruppur – 641 605.
                    </p>
                  </div>

                  <a
                    href="mailto:connect@wearnextfabs.com"
                    className="group flex items-center gap-3.5 transition-colors hover:text-[#F26522]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <Mail className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#F26522]">
                      connect@wearnextfabs.com
                    </span>
                  </a>

                  <a
                    href="https://www.wearnextfabs.com"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5 transition-colors hover:text-[#F26522]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <Globe className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#F26522]">
                      www.wearnextfabs.com
                    </span>
                  </a>
                </div>

                {/* Direct Contacts + QR Card */}
                <div className="space-y-5">
                  {CONTACTS.map((person) => (
                    <a
                      key={person.phone}
                      href={`tel:+91${person.phone}`}
                      className="group flex items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Phone className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-[#4B5C70]">{person.name}</p>
                        <p className="text-base font-bold tracking-wide text-[#0B1F3A] transition-colors group-hover:text-[#F26522]">
                          {person.phone}
                        </p>
                      </div>
                    </a>
                  ))}

                  <div className="group flex items-center gap-4 rounded-2xl border border-[#0B1F3A]/10 bg-[#F5F8FC] p-3.5 transition-all duration-300 hover:border-[#F26522]/35 hover:shadow-md">
                    <img
                      src="/assets/wearnext-qr.png"
                      alt="QR code to explore WearNEXT Fabs"
                      className="h-20 w-20 shrink-0 rounded-lg border border-[#0B1F3A]/10 bg-white p-1 transition-transform duration-300 group-hover:scale-105"
                    />
                    <p className="text-sm leading-snug font-semibold text-[#0B1F3A]">
                      Scan to
                      <br />
                      Explore
                      <br />
                      <span className="text-[#F26522]">WearNEXT Fabs</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Welcome Kit / Corporate Partner Banner */}
            <div className="relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-[#153560] to-[#0B1F3A] px-6 py-5 text-white shadow-[0_14px_38px_rgba(11,31,58,0.16)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[#F26522]/30 blur-2xl"
              />
              <div className="relative z-10 max-w-xs">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                  Tiruppur Manufacturing Hub
                </span>
                <p className="mt-2 font-serif text-2xl leading-tight">
                  Free Sample Kits &amp; <span className="italic text-[#F26522]">Fabric Swatches</span>
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Typically responds within 2 business hours.
                </p>
              </div>
              <img
                src="/products/12-customised-stationery.png"
                alt="WearNEXT Fabs welcome kit and stationery"
                className="animate-float-reverse relative z-10 -my-3 hidden h-28 w-auto shrink-0 object-contain sm:block"
                style={{ filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.35))' }}
              />
            </div>
          </div>

          {/* Right: Quick Free Quote Enquiry Card */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-[#F5F8FC] p-7 shadow-[0_16px_46px_rgba(11,31,58,0.07)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#F26522]/10 blur-3xl"
              />
              {submitted ? (
                <div className="relative flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-[#F26522]/15 text-[#F26522]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#0B1F3A]">Enquiry Received!</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4B5C70]">
                    Thank you, <strong>{formData.name || 'valued partner'}</strong>. Our team
                    will get back to you shortly with samples and pricing for{' '}
                    <strong>{formData.sector}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        organization: '',
                        sector: 'Corporate Offices',
                        contact: '',
                        message: '',
                      });
                    }}
                    className="mt-6 cursor-pointer rounded-full bg-[#0B1F3A] px-7 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-4">
                  <div>
                    <h3 className="font-serif text-3xl text-[#0B1F3A] sm:text-4xl">
                      Request a <span className="italic text-[#F26522]">Free Quote</span>
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5C70]">
                      Share your uniform requirements for fast bulk pricing &amp; samples.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="School / Company Name"
                      value={formData.organization}
                      onChange={(e) =>
                        setFormData({ ...formData, organization: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <select
                      aria-label="Industry Sector"
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind.label} value={ind.label}>
                          {ind.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Phone or Email *"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={4}
                    placeholder="Product type, estimated quantity, branding or delivery timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="shimmer-bar relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#D95316]"
                  >
                    <Send className="h-4 w-4" />
                    Send Free Quote Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Navy & Orange Wave Footer matching brochure */}
      <footer className="relative overflow-hidden bg-white pt-10">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-14 w-full sm:h-20"
        >
          <path
            d="M0,20 C260,115 620,105 980,55 C1190,25 1330,15 1440,28 L1440,120 L0,120 Z"
            fill="#F26522"
          />
          <path
            d="M0,55 C310,130 690,118 1030,68 C1220,40 1350,30 1440,42 L1440,120 L0,120 Z"
            fill="#0B1F3A"
          />
        </svg>
        <div className="bg-[#0B1F3A] px-6 py-5 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-white/75 sm:flex-row">
            <p className="font-serif text-lg tracking-tight text-white">
              WearNEXT <span className="italic text-[#F26522]">Fabs</span>
            </p>
            <p>Quality uniforms. Professional identity. Perfect fit.</p>
            <p>© {new Date().getFullYear()} WearNEXT Fabs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
