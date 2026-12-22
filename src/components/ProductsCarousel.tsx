import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`;

const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';
const DURATION_MS = 650;
const AUTO_SLIDE_MS = 3000;

type Role = 'center' | 'left' | 'right' | 'back' | 'hidden';

interface ProductsCarouselProps {
  onOpenProducts: (highlightSlug?: string) => void;
}

export function ProductsCarousel({ onOpenProducts }: ProductsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const total = PRODUCTS.length;
  const activeProduct = PRODUCTS[activeIndex];

  // Preload all 12 transparent PNG images on mount
  useEffect(() => {
    PRODUCTS.forEach(({ image }) => {
      const img = new Image();
      img.src = image;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) {
        clearTimeout(animTimerRef.current);
      }
    };
  }, []);

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;

    setIsAnimating(true);
    setActiveIndex((prev) =>
      direction === 'next' ? (prev + 1) % total : (prev - 1 + total) % total,
    );

    if (animTimerRef.current !== null) {
      clearTimeout(animTimerRef.current);
    }

    animTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, DURATION_MS);
  };

  // Auto-slide to next product every 3 seconds (resets cleanly after manual navigation)
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, total]);

  const getRole = (index: number): Role => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex - 1 + total) % total) return 'left';
    if (index === (activeIndex + 1) % total) return 'right';
    if (index === (activeIndex + 2) % total) return 'back';
    return 'hidden';
  };

  const getRoleStyle = (role: Role): CSSProperties => {
    const base: CSSProperties = {
      position: 'absolute',
      aspectRatio: '0.68 / 1',
      transition: `transform ${DURATION_MS}ms ${EASING}, filter ${DURATION_MS}ms ${EASING}, opacity ${DURATION_MS}ms ${EASING}, left ${DURATION_MS}ms ${EASING}, height ${DURATION_MS}ms ${EASING}, bottom ${DURATION_MS}ms ${EASING}`,
      willChange: 'transform, filter, opacity',
    };

    switch (role) {
      case 'center':
        return {
          ...base,
          transform: `translateX(-50%) scale(${isMobile ? 1.15 : 1.18})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          left: '50%',
          height: isMobile ? '54%' : '76%',
          bottom: isMobile ? '22%' : '0%',
          cursor: 'pointer',
        };
      case 'left':
        return {
          ...base,
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.78,
          zIndex: 10,
          left: isMobile ? '16%' : '22%',
          height: isMobile ? '20%' : '36%',
          bottom: isMobile ? '34%' : '14%',
          cursor: 'pointer',
        };
      case 'right':
        return {
          ...base,
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.78,
          zIndex: 10,
          left: isMobile ? '84%' : '78%',
          height: isMobile ? '20%' : '36%',
          bottom: isMobile ? '34%' : '14%',
          cursor: 'pointer',
        };
      case 'back':
        return {
          ...base,
          transform: 'translateX(-50%) scale(0.92)',
          filter: 'blur(4px)',
          opacity: 0.45,
          zIndex: 5,
          left: '50%',
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '36%' : '16%',
          cursor: 'pointer',
        };
      case 'hidden':
        return {
          ...base,
          transform: 'translateX(-50%) scale(0.75)',
          filter: 'blur(6px)',
          opacity: 0,
          zIndex: 1,
          left: '50%',
          height: '20%',
          bottom: '16%',
          pointerEvents: 'none',
        };
    }
  };

  // Scale giant ghost text fluidly based on character length so every product name fits cleanly
  const ghostLen = activeProduct.ghostText.length;
  const ghostFontSize =
    ghostLen > 14
      ? 'clamp(42px, 11vw, 185px)'
      : ghostLen > 10
        ? 'clamp(50px, 14vw, 225px)'
        : 'clamp(64px, 18vw, 290px)';

  return (
    <section
      id="products"
      aria-label="Our Products"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: activeProduct.bg,
        transition: `background-color ${DURATION_MS}ms ${EASING}`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="relative w-full" style={{ height: '100vh', minHeight: '640px', overflow: 'hidden' }}>
        {/* 1. Grain overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* 2. Giant dynamic ghost product name behind items */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 flex select-none items-center justify-center px-4 text-center"
          style={{ zIndex: 2, top: isMobile ? '14%' : '14%' }}
        >
          <span
            key={activeProduct.slug}
            className="animate-fade-rise"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: ghostFontSize,
              fontWeight: 900,
              color: '#FFFFFF',
              opacity: 0.96,
              lineHeight: 0.95,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            {activeProduct.ghostText}
          </span>
        </div>

        {/* 3. Top-left label + Top-right counter */}
        <div
          className="absolute top-6 right-4 left-4 flex items-center justify-between sm:right-8 sm:left-8"
          style={{ zIndex: 60 }}
        >
          <span
            className="text-xs font-semibold uppercase text-white"
            style={{
              opacity: 0.92,
              letterSpacing: '0.18em',
            }}
          >
            OUR PRODUCTS
          </span>
          <span
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
            style={{ letterSpacing: '0.08em' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522]" aria-hidden="true" />
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* 4. Carousel of all 12 transparent PNG items */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {PRODUCTS.map((item, index) => {
            const role = getRole(index);
            return (
              <button
                key={item.slug}
                type="button"
                aria-label={`View ${item.name} in products catalog`}
                onClick={() => onOpenProducts(item.slug)}
                style={getRoleStyle(role)}
                className="border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    display: 'block',
                    filter: 'drop-shadow(0 20px 35px rgba(0, 0, 0, 0.25))',
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Subtle bottom readability scrim so white text stays razor crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/40 via-black/15 to-transparent"
          style={{ zIndex: 25 }}
        />

        {/* 5. Bottom-left active product name + description + nav arrows */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-16 sm:left-16 md:left-20"
          style={{ zIndex: 60, maxWidth: '370px' }}
        >
          <div key={activeProduct.slug} className="animate-fade-rise">
            <span className="mb-1.5 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/95 backdrop-blur-sm">
              {activeProduct.category}
            </span>
            <p
              className="mb-2 text-lg font-bold uppercase text-white sm:mb-2.5 sm:text-[24px]"
              style={{
                opacity: 0.98,
                letterSpacing: '0.02em',
                lineHeight: 1.15,
              }}
            >
              {activeProduct.name}
            </p>
            <p
              className="mb-4 text-xs text-white/90 sm:mb-5 sm:text-sm"
              style={{
                lineHeight: 1.6,
              }}
            >
              {activeProduct.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('prev')}
              aria-label="Previous product"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-[rgba(255,255,255,0.14)] sm:h-14 sm:w-14"
            >
              <ArrowLeft size={24} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              onClick={() => navigate('next')}
              aria-label="Next product"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-[rgba(255,255,255,0.14)] sm:h-14 sm:w-14"
            >
              <ArrowRight size={24} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* 6. Bottom-right CTA link -> Products Showcase Page */}
        <button
          type="button"
          onClick={() => onOpenProducts(activeProduct.slug)}
          className="group absolute right-4 bottom-6 flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-white opacity-95 transition-opacity duration-200 hover:opacity-100 sm:right-10 sm:bottom-16 sm:gap-3"
          style={{
            zIndex: 60,
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(20px, 3.8vw, 52px)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textTransform: 'uppercase',
          }}
        >
          <span>DISCOVER ALL</span>
          <ArrowRight
            className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5 sm:h-8 sm:w-8"
            strokeWidth={2.25}
          />
        </button>

        {/* Auto-slide 3s progress bar along bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/15"
          style={{ zIndex: 60 }}
        >
          <div
            key={activeIndex}
            className="h-full bg-[#F26522]"
            style={{
              animation: `carousel-progress ${AUTO_SLIDE_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
