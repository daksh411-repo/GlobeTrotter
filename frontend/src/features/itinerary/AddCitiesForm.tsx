import React from 'react';
import { Link } from 'react-router-dom';

export default function AddCitiesForm() {
  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen flex flex-col">
      {/* Top Navigation (Reduced for Flow) */}
      <nav className="bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-md shadow-sm dark:bg-inverse-surface docked full-width top-0 sticky z-50 flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
          <span className="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary">GlobeTrotter</span>
        </div>
        <Link to="/" className="text-on-surface-variant hover:text-secondary transition-colors duration-200 font-label-caps text-label-caps uppercase flex items-center gap-xs">
          <span className="material-symbols-outlined">close</span>
          Exit Setup
        </Link>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow max-w-container-max mx-auto w-full px-gutter py-lg flex flex-col items-center">
        {/* Progress Stepper */}
        <div className="w-full max-w-2xl mb-lg">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-surface-variant -z-10"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-0.5 bg-secondary -z-10"></div>
            
            <div className="flex flex-col items-center gap-xs">
              <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline-sm text-headline-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: "16px" }}>check</span>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Dates</span>
            </div>
            
            <div className="flex flex-col items-center gap-xs">
              <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline-sm text-headline-sm shadow-[0_0_0_4px_theme(colors.surface)]">
                2
              </div>
              <span className="font-label-caps text-label-caps text-secondary font-bold">Cities</span>
            </div>
            
            <div className="flex flex-col items-center gap-xs">
              <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-headline-sm text-headline-sm shadow-[0_0_0_4px_theme(colors.surface)]">
                3
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Activities</span>
            </div>
            
            <div className="flex flex-col items-center gap-xs">
              <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-headline-sm text-headline-sm shadow-[0_0_0_4px_theme(colors.surface)]">
                4
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Review</span>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-md w-full max-w-3xl">
          <h1 className="font-display-lg text-display-lg text-primary mb-sm">Where would you like to go?</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Search and add destinations to build your perfect route.</p>
        </div>

        {/* Wizard Content Area (Grid) */}
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-lg mt-md">
          {/* Left Column: Search & Results */}
          <div className="lg:col-span-2 flex flex-col gap-md">
            {/* Search Input */}
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline group-focus-within:text-secondary transition-colors">search</span>
              </div>
              <input className="w-full pl-lg pr-sm py-sm bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary shadow-[0_2px_4px_rgba(11,28,48,0.04)] transition-all" placeholder="Search for cities (e.g., Tokyo, Paris)" type="text"/>
            </div>

            {/* Suggestions / Trending */}
            <div>
              <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-sm uppercase tracking-wider">Trending Destinations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                {/* City Card 1 */}
                <div className="bg-surface-container-lowest rounded-lg p-sm shadow-[0_2px_4px_rgba(11,28,48,0.04)] hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow border border-transparent hover:border-outline-variant/30 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-sm">
                    <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden shrink-0 relative">
                      <img className="w-full h-full object-cover absolute inset-0" alt="Tokyo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsCWUgYh2XAlTb3YUD5WQr5uZ34R59HUphiMIQFwnfib_jWbuVlP9g2J_wT61JyR4tDzpT5ikE29m_uD6xh8FehvlZwxMLruvcYGg3iWUf2Sm_7oeom1fPOI0dyYP3SKm9fSsPtAbPSxm41ijA-4YpD7hZsAYGxOuo3mpHVcrmmWCfytMIOGJkDmadAWVgIV9d6VvmubjMzeIB0TdvwaVpYp0o5CK9TkC2cXIlPtCcQof9uxT7Jz-u2g"/>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors leading-tight">Tokyo</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">Japan</span>
                      <div className="flex items-center gap-xs mt-1">
                        <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">4.9</span>
                        <span className="text-outline-variant mx-1">•</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">$$$</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-surface-container text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors shrink-0">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>

                {/* City Card 2 */}
                <div className="bg-surface-container-lowest rounded-lg p-sm shadow-[0_2px_4px_rgba(11,28,48,0.04)] hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow border border-transparent hover:border-outline-variant/30 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-sm">
                    <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden shrink-0 relative">
                      <img className="w-full h-full object-cover absolute inset-0" alt="Paris" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrcMPyYR6p0ZJUTiFarRsRu00vr0YGhFJCRBN6whWqWqpTyghMVXNPnj1iaYJUB7cHCGCFnWuOBB31bjinX0MjBcqUNcQba6Vmeqxh8z1x50hm-RlX_Bxhr30qw58tw__fpK7VvA6gQcpDRoPs4Ba8QkzRMCoxxEKTmg3b5qTxHgP46rsHe3BD19NjIOhDpRYOkIb34woRYChXaXxqT_V32k5NnY_P7nkRWnFaxQPsG1XNw9UMkWgUyw"/>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors leading-tight">Paris</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">France</span>
                      <div className="flex items-center gap-xs mt-1">
                        <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">4.8</span>
                        <span className="text-outline-variant mx-1">•</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">$$$</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-surface-container text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors shrink-0">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Current Route */}
          <div className="lg:col-span-1">
            <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)] border border-outline-variant/20 sticky top-24">
              <h2 className="font-headline-sm text-headline-sm text-primary mb-sm">Your Route</h2>
              
              {/* Active Route Timeline */}
              <div className="relative mt-md">
                {/* Connecting Line */}
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-outline-variant/30 -z-10"></div>
                <div className="flex flex-col gap-sm">
                  {/* Route Node 1 */}
                  <div className="flex items-center gap-sm bg-surface p-sm rounded-lg border border-outline-variant/20 hover:border-secondary/50 transition-colors group cursor-grab active:cursor-grabbing">
                    <span className="material-symbols-outlined text-outline-variant cursor-grab active:cursor-grabbing text-[20px] shrink-0">drag_indicator</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-secondary shrink-0 relative z-10 shadow-[0_0_0_4px_theme(colors.surface)]"></div>
                    <div className="flex-grow flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary leading-none text-base">Kyoto</span>
                      <span className="font-label-caps text-label-caps text-on-surface-variant leading-none mt-1">3 Days</span>
                    </div>
                    <button className="text-outline-variant hover:text-error transition-colors shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                  
                  {/* Route Node 2 */}
                  <div className="flex items-center gap-sm bg-surface p-sm rounded-lg border border-outline-variant/20 hover:border-secondary/50 transition-colors group cursor-grab active:cursor-grabbing">
                    <span className="material-symbols-outlined text-outline-variant cursor-grab active:cursor-grabbing text-[20px] shrink-0">drag_indicator</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-surface-variant border border-outline shrink-0 relative z-10 shadow-[0_0_0_4px_theme(colors.surface)]"></div>
                    <div className="flex-grow flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary leading-none text-base">Osaka</span>
                      <span className="font-label-caps text-label-caps text-on-surface-variant leading-none mt-1">2 Days</span>
                    </div>
                    <button className="text-outline-variant hover:text-error transition-colors shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar (Wizard Navigation) */}
      <div className="w-full bg-surface-container-lowest border-t border-outline-variant/20 sticky bottom-0 z-40 py-md px-gutter">
        <div className="max-w-container-max mx-auto flex items-center justify-between">
          <Link to="/create-trip" className="px-md py-sm rounded-lg font-body-md text-body-md font-semibold text-on-surface-variant hover:bg-surface-container-low transition-colors">
            Back
          </Link>
          <Link to="/itinerary" className="px-lg py-sm rounded-lg bg-secondary text-on-secondary font-body-md text-body-md font-semibold hover:bg-secondary-container transition-colors shadow-[0_8px_16px_rgba(11,28,48,0.08)] flex items-center gap-xs">
            Next: Add Activities
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
