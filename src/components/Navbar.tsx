import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActiveRoute = 'home' | 'products' | 'customization' | 'about';

interface NavbarProps {
  activeRoute?: ActiveRoute;
  onGoHome?: () => void;
  onGoProducts?: () => void;
  onGoCustomization?: () => void;
  onGoAbout?: () => void;
  onGoSection?: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', key: 'home', href: '#home' },
  { label: 'Products', key: 'products', href: '#products' },
  { label: 'Customization', key: 'customization', href: '#/customization' },
  { label: 'Industries', key: 'industries', href: '#industries' },
  { label: 'About Us', key: 'about', href: '#/about' },
  { label: 'Contact', key: 'contact', href: '#contact' },
] as const;

export function Navbar({
  activeRoute = 'home',
  onGoHome,
  onGoProducts,
  onGoCustomization,
  onGoAbout,
  onGoSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    key: (typeof NAV_ITEMS)[number]['key'],
  ) => {
    if (key === 'home' && onGoHome) {
      e.preventDefault();
      onGoHome();
    } else if (key === 'products' && onGoProducts) {
      e.preventDefault();
      onGoProducts();
    } else if (key === 'customization' && onGoCustomization) {
      e.preventDefault();
      onGoCustomization();
    } else if (key === 'about' && onGoAbout) {
      e.preventDefault();
      onGoAbout();
    } else if (onGoSection) {
      e.preventDefault();
      onGoSection(key);
    }
    setMobileOpen(false);
  };

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onGoSection) {
      e.preventDefault();
      onGoSection('quote');
    }
    setMobileOpen(false);
  };

  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="WearNEXT Fabs Home"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03]"
        >
          <img
            src="/assets/wearnext-logo.png"
            alt="WearNEXT Fabs"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.key === 'home' && activeRoute === 'home') ||
              (item.key === 'products' && activeRoute === 'products') ||
              (item.key === 'customization' && activeRoute === 'customization') ||
              (item.key === 'about' && activeRoute === 'about');
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.key)}
                className={`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0B1F3A]'
                    : 'text-[#4B5C70] hover:text-[#F26522]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <a
            href="#quote"
            onClick={handleQuoteClick}
            className="inline-flex items-center justify-center rounded-full bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-all duration-200 hover:scale-[1.03] hover:bg-[#07162A]"
          >
            Get a Free Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white/80 text-[#0B1F3A] backdrop-blur-md transition-colors hover:bg-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mx-6 mb-4 rounded-2xl border border-[#0B1F3A]/12 bg-white/75 p-6 shadow-sm backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.key === 'home' && activeRoute === 'home') ||
                (item.key === 'products' && activeRoute === 'products') ||
                (item.key === 'customization' && activeRoute === 'customization');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.key)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0B1F3A]'
                      : 'text-[#4B5C70] hover:text-[#F26522]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#quote"
              onClick={handleQuoteClick}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#F26522] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316]"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
