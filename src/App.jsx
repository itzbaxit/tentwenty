import { useCallback, useState } from 'react';
import { HeroSection } from './components/HeroSection.jsx';
import { QualityProductsSection } from './components/QualityProductsSection.jsx';
import { SiteHeader } from './components/SiteHeader.jsx';
import { SplashScreen } from './components/SplashScreen.jsx';
import { slides } from './data/slides.js';
import { products } from './data/products.js';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const heroTotal = slides.length;
  const [heroActiveIndex, setHeroActiveIndex] = useState(0);

  const productsTotal = products.length;
  const [productsActiveIndex, setProductsActiveIndex] = useState(0);

  const advanceHeroSlide = useCallback(() => {
    setHeroActiveIndex((index) => (index + 1) % heroTotal);
  }, [heroTotal]);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <div className="min-h-screen bg-white text-neutral-900 antialiased">
        <main className="relative">
          <div className="relative isolate">
            <HeroSection
              slides={slides}
              activeIndex={heroActiveIndex}
              total={heroTotal}
              onAdvance={advanceHeroSlide}
            />
            <SiteHeader />
          </div>
          <QualityProductsSection
            slides={products}
            activeIndex={productsActiveIndex}
            onActiveIndexChange={setProductsActiveIndex}
          />
        </main>

        <footer id="contact" className="scroll-mt-28 border-t border-neutral-100 py-12 text-center">
          <p className="text-sm text-[#7A7777]">TenTwenty Farms | Sustainable Agriculture</p>
        </footer>
      </div>
    </>
  );
}
