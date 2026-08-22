import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const fadeUpRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-5');
        }
      });
    }, { threshold: 0.1 });

    fadeUpRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !fadeUpRefs.current.includes(el)) {
      fadeUpRefs.current.push(el);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md antialiased overflow-x-hidden min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="bg-surface/80 backdrop-blur-md shadow-sm docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
          <div className="flex items-center gap-base">
            <span className="font-headline-md text-headline-md font-bold text-primary">GlobeTrotter</span>
          </div>
          <div className="hidden md:flex items-center gap-md">
            <a className="font-headline-sm text-headline-sm font-semibold text-secondary border-b-2 border-secondary pb-1 active:scale-95 duration-200" href="#">Home</a>
            <a className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant hover:text-secondary transition-colors active:scale-95 duration-200" href="#">Trips</a>
            <a className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant hover:text-secondary transition-colors active:scale-95 duration-200" href="#">Budget</a>
            <a className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant hover:text-secondary transition-colors active:scale-95 duration-200" href="#">Community</a>
          </div>
          <div className="flex items-center gap-base">
            <Link to="/auth" className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant hover:text-secondary transition-colors px-4 py-2">Login</Link>
            <Link to="/auth" className="bg-secondary text-on-secondary px-4 py-2 rounded-lg font-headline-sm text-headline-sm font-semibold shadow-sm hover:brightness-95 transition-all">Sign Up</Link>
          </div>
        </div>
      </nav>
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center pt-16">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDNaFqYi8VbwhEfjfHkZkryJM1SgdP-605PoN439_p1v4LgnK08kGB7IgYuQQHX7r5T2GwBLHD-qIJXSqQVdbNgHUiO52f5Nwuz884V_YnsxI-bul71yu98ReMzo7UZBEEYyWCcWo1Lwerjja7prl8DRHm8boLiYfe950ACRLxQ1cmFQfbV8RhiXJAAeM2OberBrbB4x94IsbuGihpRzzQjqEejap0lAaOuI1nAmvyZkIw4kVX8aaXFYw')" }}></div>
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]"></div>
          <div ref={addToRefs} className="opacity-0 translate-y-5 transition-all duration-700 ease-out relative z-10 max-w-container-max mx-auto px-gutter text-center flex flex-col items-center">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-tertiary mb-md max-w-4xl text-balance drop-shadow-lg">
              Master the Art of Multi-City Travel
            </h1>
            <p className="font-body-lg text-body-lg text-on-tertiary/90 mb-xl max-w-2xl text-balance drop-shadow-md">
              Design complex itineraries effortlessly. Seamlessly orchestrate routes, collaborate in real-time, and manage your global budget with precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-base justify-center">
              <Link to="/create-trip" className="bg-secondary text-on-secondary px-8 py-4 rounded-lg font-headline-sm text-headline-sm shadow-md hover:bg-secondary-container transition-colors duration-300">
                Start Planning for Free
              </Link>
              <button className="bg-surface/20 text-on-tertiary border border-on-tertiary/50 backdrop-blur-md px-8 py-4 rounded-lg font-headline-sm text-headline-sm hover:bg-surface/30 transition-colors duration-300 flex items-center gap-xs justify-center">
                <span className="material-symbols-outlined">play_circle</span> View Demo
              </button>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section ref={addToRefs} className="opacity-0 translate-y-5 transition-all duration-700 ease-out py-xl max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-md text-headline-md mb-sm text-primary">Precision Logistics, Beautifully Rendered</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Everything you need to orchestrate the perfect multi-city journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Feature 1 */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_2px_4px_rgba(11,28,48,0.04)] border border-outline-variant/20 hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center mb-md text-secondary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>route</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">Smart Routing</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Intelligent logistics algorithms optimize your multi-city path for time, cost, and scenery.</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_2px_4px_rgba(11,28,48,0.04)] border border-outline-variant/20 hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center mb-md text-secondary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">Real-time Collab</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Plan together seamlessly. Share editing rights and watch itinerary updates happen instantly.</p>
            </div>
            {/* Feature 3 */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_2px_4px_rgba(11,28,48,0.04)] border border-outline-variant/20 hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center mb-md text-secondary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">Budget Tracking</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Keep comprehensive tabs on global spending across multiple currencies with elegant visual reporting.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-lg mt-auto border-t border-outline-variant/20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center">
          <div className="font-headline-sm text-headline-sm font-bold text-primary mb-md md:mb-0">
            GlobeTrotter
          </div>
          <div className="flex gap-md mb-md md:mb-0">
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">About</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Privacy</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Terms</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Contact</a>
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            © 2024 GlobeTrotter SaaS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
