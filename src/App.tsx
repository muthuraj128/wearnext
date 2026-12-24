import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { CompanySections } from './components/CompanySections';
import { CustomizationPage } from './components/CustomizationPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductsCarousel } from './components/ProductsCarousel';
import { ProductsPage } from './components/ProductsPage';
import { VideoBackground } from './components/VideoBackground';

type RouteState =
  | { page: 'home' }
  | { page: 'products'; highlightSlug?: string }
  | { page: 'customization' }
  | { page: 'about' };

function parseHash(): RouteState {
  const hash = window.location.hash;
  if (hash.startsWith('#/about')) {
    return { page: 'about' };
  }
  if (hash.startsWith('#/customization')) {
    return { page: 'customization' };
  }
  if (hash.startsWith('#/products')) {
    const queryPart = hash.split('?')[1];
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const item = params.get('item') || undefined;
      return { page: 'products', highlightSlug: item };
    }
    return { page: 'products' };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '';
    setRoute({ page: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToSection = useCallback((sectionId: string) => {
    setRoute({ page: 'home' });
    window.location.hash = '';
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  }, []);

  const openProducts = useCallback((highlightSlug?: string) => {
    const nextHash = highlightSlug
      ? `#/products?item=${encodeURIComponent(highlightSlug)}`
      : '#/products';
    window.location.hash = nextHash;
    setRoute({ page: 'products', highlightSlug });
  }, []);

  const openCustomization = useCallback(() => {
    window.location.hash = '#/customization';
    setRoute({ page: 'customization' });
  }, []);

  const openAbout = useCallback(() => {
    window.location.hash = '#/about';
    setRoute({ page: 'about' });
  }, []);

  const sharedFooter = (
    <Footer
      onGoHome={goHome}
      onGoProducts={openProducts}
      onGoCustomization={openCustomization}
      onGoAbout={openAbout}
      onGoSection={goToSection}
    />
  );

  if (route.page === 'about') {
    return (
      <div className="min-h-screen w-full bg-background">
        <Navbar
          activeRoute="about"
          onGoHome={goHome}
          onGoProducts={() => openProducts()}
          onGoCustomization={openCustomization}
          onGoAbout={openAbout}
          onGoSection={goToSection}
        />
        <main>
          <AboutPage
            onGoHome={goHome}
            onGoProducts={() => openProducts()}
            onGoCustomization={openCustomization}
            onGoQuote={() => goToSection('quote')}
          />
        </main>
        {sharedFooter}
      </div>
    );
  }

  if (route.page === 'customization') {
    return (
      <>
      <div className="flex min-h-screen w-full flex-col bg-background lg:h-screen lg:overflow-hidden">
        <Navbar
          activeRoute="customization"
          onGoHome={goHome}
          onGoProducts={() => openProducts()}
          onGoCustomization={openCustomization}
          onGoAbout={openAbout}
          onGoSection={goToSection}
        />
        <main className="flex-1 lg:min-h-0 lg:overflow-hidden">
          <CustomizationPage
            onGoHome={goHome}
            onGoQuote={() => goToSection('quote')}
          />
        </main>
      </div>
      {sharedFooter}
      </>
    );
  }

  if (route.page === 'products') {
    return (
      <div className="min-h-screen w-full bg-background">
        <Navbar
          activeRoute="products"
          onGoHome={goHome}
          onGoProducts={() => openProducts()}
          onGoCustomization={openCustomization}
          onGoAbout={openAbout}
          onGoSection={goToSection}
        />
        <main>
          <ProductsPage
            highlightSlug={route.highlightSlug}
            onGoHome={goHome}
            onGoQuote={() => goToSection('quote')}
          />
        </main>
        {sharedFooter}
      </div>
    );
  }

  return (
    <div className="w-full bg-background">
      <div className="relative min-h-screen w-full overflow-hidden bg-background">
        <VideoBackground />
        <Navbar
          activeRoute="home"
          onGoHome={goHome}
          onGoProducts={() => openProducts()}
          onGoCustomization={openCustomization}
          onGoAbout={openAbout}
          onGoSection={goToSection}
        />
        <main>
          <HeroSection onExploreProducts={() => openProducts()} />
        </main>
      </div>
      <ProductsCarousel onOpenProducts={openProducts} />
      <CompanySections />
      {sharedFooter}
    </div>
  );
}
