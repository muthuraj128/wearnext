import { Globe, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onGoHome?: () => void;
  onGoProducts?: (highlightSlug?: string) => void;
  onGoCustomization?: () => void;
  onGoAbout?: () => void;
  onGoSection?: (sectionId: string) => void;
}

const FEATURED_PRODUCTS = [
  { label: 'School Uniforms', slug: 'school-uniforms' },
  { label: 'Corporate Shirts', slug: 'corporate-shirts' },
  { label: 'Corporate T-Shirts', slug: 'corporate-t-shirts' },
  { label: 'Workwear & Industrial', slug: 'workwear-industrial-uniforms' },
  { label: 'Scrubs & Healthcare', slug: 'scrubs-healthcare-uniforms' },
  { label: 'Chef & Hospitality Wear', slug: 'chef-hospitality-wear' },
];

const wave = 'M0,50 C310,122 690,110 1030,64 C1220,38 1350,28 1440,40';

export function Footer({
  onGoHome,
  onGoProducts,
  onGoCustomization,
  onGoAbout,
  onGoSection,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-white pt-6 text-white">
      {/* Signature Brochure Orange & Navy Wave Divider */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mb-px block h-[72px] w-full sm:h-[104px]"
      >
        <path
          d="M0,18 C260,108 620,98 980,50 C1190,22 1330,12 1440,26 L1440,140 L0,140 Z"
          fill="#F26522"
        />
        <path
          d={wave + ' L1440,140 L0,140 Z'}
          fill="#0B1F3A"
        />
        {[12, 22].map(offset => (
          <path key={offset} d={wave} transform={`translate(0 ${offset})`}
            fill="none" stroke="#fafcff" strokeWidth="1.6" strokeDasharray="9 9"
            strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="bg-[#0B1F3A] px-6 pt-7 pb-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Official White/Orange Logo & Brand Summary */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={onGoHome}
              className="cursor-pointer border-0 bg-transparent p-0 text-left focus:outline-none"
            >
              <img
                src="/assets/wearnext-logo-light.png"
                alt="WearNEXT Fabs"
                className="h-20 w-auto object-contain"
              />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Your trusted partner in custom-manufactured uniforms, corporate apparel,
              performance fabrics, and branded kits — backed by 15+ years of textile expertise.
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wider text-[#F26522] uppercase">
              Quality uniforms. Professional identity. Perfect fit.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F26522]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoProducts?.()}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoCustomization}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  Customization
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoSection?.('industries')}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  Industries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoAbout}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoSection?.('contact')}
                  className="cursor-pointer transition-colors hover:text-[#F26522]"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Products */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F26522]">
              Our Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FEATURED_PRODUCTS.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onGoProducts?.(item.slug)}
                    className="cursor-pointer text-left transition-colors hover:text-[#F26522]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & QR */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F26522]">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26522]" />
                <span>
                  2/384-2, Panakara Thottam, Palladam Road, Veerapandi, Tiruppur – 641 605.
                </span>
              </p>
              <a
                href="mailto:connect@wearnextfabs.com"
                className="flex items-center gap-2.5 transition-colors hover:text-[#F26522]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F26522]" />
                connect@wearnextfabs.com
              </a>
              <a
                href="https://www.wearnextfabs.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#F26522]"
              >
                <Globe className="h-4 w-4 shrink-0 text-[#F26522]" />
                www.wearnextfabs.com
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                <a
                  href="tel:+919994083756"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F26522]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F26522]" />
                  <span>Sai Saranya: 9994083756</span>
                </a>
                <a
                  href="tel:+919600838377"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F26522]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F26522]" />
                  <span>Deepa Nallusamy: 9600838377</span>
                </a>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <img
                  src="/assets/wearnext-qr.png"
                  alt="Scan to explore WearNEXT Fabs"
                  className="h-14 w-14 rounded-lg bg-white p-1"
                />
                <span className="text-[11px] font-medium leading-tight text-white/75">
                  Scan to Explore
                  <br />
                  <strong className="text-white">WearNEXT Fabs</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} WearNEXT Fabs. All rights reserved.</p>
          <p>PSG College of Technology Alumni Venture · Tiruppur, India</p>
        </div>
      </div>
    </footer>
  );
}
