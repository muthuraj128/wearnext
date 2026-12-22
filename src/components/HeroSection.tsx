const HIGHLIGHTS = [
  'Custom Manufacturing',
  'Bulk Orders',
  '15+ Years Experience',
];

interface HeroSectionProps {
  onExploreProducts?: () => void;
}

export function HeroSection({ onExploreProducts }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative z-10 flex flex-col items-center justify-center px-6 pb-32 text-center"
      style={{ paddingTop: 'calc(8rem - 75px)' }}
    >
      <div className="animate-fade-rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#0B1F3A]/12 bg-white/50 px-4 py-1.5 text-xs font-medium tracking-wide text-[#0B1F3A] uppercase backdrop-blur-md">
        <img
          src="/assets/wearnext-mark.png"
          alt=""
          aria-hidden="true"
          className="h-4 w-4 object-contain"
        />
        Your Trusted Partner in Uniform &amp; Corporate Wear
      </div>

      <h1 className="animate-fade-rise max-w-7xl font-serif text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-[#0B1F3A] sm:text-7xl md:text-8xl">
        Dress Your Team
        <br />
        <span className="italic text-[#F26522]">for Success.</span>
      </h1>

      <p className="animate-fade-rise-delay mt-6 max-w-3xl text-lg font-medium tracking-tight text-[#0B1F3A] sm:text-xl">
        Premium Uniforms &amp; Corporate Apparel, Made for Your Brand.
      </p>

      <div className="animate-fade-rise-delay-2 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#products"
          onClick={(e) => {
            if (onExploreProducts) {
              e.preventDefault();
              onExploreProducts();
            }
          }}
          className="inline-flex w-full items-center justify-center rounded-full bg-[#0B1F3A] px-10 py-4 text-base font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-[#07162A] sm:w-auto"
        >
          Explore Our Products
        </a>
        <a
          href="#quote"
          className="inline-flex w-full items-center justify-center rounded-full bg-[#F26522] px-10 py-4 text-base font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316] sm:w-auto"
        >
          Get a Free Quote
        </a>
      </div>

      <div className="animate-fade-rise-delay-3 mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-[#0B1F3A]/12 bg-white/45 px-6 py-3 text-xs font-medium text-[#0B1F3A] shadow-[0_4px_20px_rgba(11,31,58,0.06)] backdrop-blur-md sm:text-sm">
        {HIGHLIGHTS.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-5">
            <span>{item}</span>
            {idx < HIGHLIGHTS.length - 1 && (
              <span
                className="h-1 w-1 rounded-full bg-[#F26522]"
                aria-hidden="true"
              />
            )}
          </span>
        ))}
      </div>

      <p className="animate-fade-rise-delay-3 mt-4 text-xs tracking-wide text-[#0B1F3A]/75 sm:text-sm">
        Quality uniforms. Professional identity. Perfect fit.
      </p>
    </section>
  );
}
