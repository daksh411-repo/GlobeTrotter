import React from 'react';

export default function ItineraryBuilder() {
  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col">
      {/* Top Navigation */}
      <nav className="bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-md shadow-sm dark:bg-inverse-surface docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
          <div className="flex items-center gap-md">
            <span className="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary">GlobeTrotter</span>
          </div>
          <div className="hidden md:flex items-center gap-md font-headline-sm text-headline-sm font-semibold text-secondary dark:text-secondary-fixed-dim">
            <a className="text-secondary dark:text-secondary-fixed border-b-2 border-secondary dark:border-secondary-fixed pb-1 hover:text-secondary dark:hover:text-secondary-fixed transition-colors active:scale-95 duration-200" href="#">Itinerary</a>
            <a className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors active:scale-95 duration-200" href="#">Calendar</a>
            <a className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors active:scale-95 duration-200" href="#">Budget</a>
            <a className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors active:scale-95 duration-200" href="#">Community</a>
          </div>
          <div className="flex items-center gap-base">
            <button className="text-on-surface-variant hover:text-secondary transition-colors">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
            </button>
            <button className="bg-secondary text-on-secondary px-sm py-xs rounded-lg font-body-sm text-body-sm font-semibold hover:bg-secondary/90 transition-colors">Share</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full px-gutter max-w-container-max mx-auto py-lg grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Sidebar: Trip Summary & Stops */}
        <aside className="md:col-span-3 flex flex-col gap-md">
          <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)]">
            <h1 className="font-headline-sm text-headline-sm mb-xs">Japan Explorer</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-md flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              Oct 12 - Oct 22
            </p>
            <div className="w-full h-32 rounded bg-surface-container-high overflow-hidden mb-md relative">
              <img className="w-full h-full object-cover" data-alt="A stunning aerial view of Tokyo at twilight, showing the illuminated Tokyo Tower amidst a dense, futuristic cityscape. The sky is a gradient of deep blue and subtle orange. Professional modern photography style, capturing the vibrant yet organized essence of the metropolis." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyK9Mn18jcFQYZ6Sl1W1Z543uioXeYU70_CfWwYU4uCfR2tfNPdbxoNjXxElP3Lv0XIVvHSMfrFhZVU7myCNxMgcH9IdlMwSx2wmGwkw1yPQdTrnO0-R-Tx12Qe7KWyyq0eKQ_JSUzxw3HTiuaABytxOS6VAgEZO0bli_0FJhymoxGH87nm_YRbCfhfBSRJqak1xdSiIBNQKriNc1Z3mwiBDpkLjJAwNQUdYXvrjVm2o2pVMSik_G55w" alt="Tokyo at twilight" />
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)]">
            <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-sm">Itinerary Stops</h2>
            <ul className="flex flex-col relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-[2px] before:bg-outline-variant/30">
              <li className="relative pl-lg py-sm cursor-pointer group">
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-secondary border-[3px] border-surface-container-lowest shadow-[0_0_0_2px_var(--tw-colors-secondary)] z-10 group-hover:scale-125 transition-transform"></div>
                <h3 className="font-body-md text-body-md font-semibold text-secondary">Tokyo</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Days 1-4</p>
              </li>
              <li className="relative pl-lg py-sm cursor-pointer group">
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-outline-variant z-10 group-hover:bg-secondary group-hover:scale-125 transition-all"></div>
                <h3 className="font-body-md text-body-md font-medium text-on-surface group-hover:text-secondary transition-colors">Kyoto</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Days 5-8</p>
              </li>
              <li className="relative pl-lg py-sm cursor-pointer group">
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-outline-variant z-10 group-hover:bg-secondary group-hover:scale-125 transition-all"></div>
                <h3 className="font-body-md text-body-md font-medium text-on-surface group-hover:text-secondary transition-colors">Osaka</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Days 9-11</p>
              </li>
            </ul>
          </div>
        </aside>

        {/* Center Column: Timeline */}
        <section className="md:col-span-6 flex flex-col gap-md">
          <div className="flex items-center justify-between mb-sm">
            <div>
              <h2 className="font-headline-md text-headline-md">Day 2: Tokyo</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Monday, Oct 13</p>
            </div>
            <button className="bg-secondary-container text-secondary px-md py-xs rounded-lg font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-colors flex items-center gap-xs">
              <span className="material-symbols-outlined text-[18px]">add</span> Add Activity
            </button>
          </div>
          
          <div className="flex flex-col gap-sm relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-outline-variant/30">
            {/* Activity 1 */}
            <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)] border-l-2 border-tertiary-fixed-dim ml-lg relative group">
              <div className="absolute -left-[33px] top-4 w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-tertiary-fixed-dim z-10"></div>
              <div className="flex justify-between items-start mb-xs">
                <h3 className="font-headline-sm text-headline-sm">09:00 AM</h3>
                <div className="flex gap-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-on-surface-variant hover:text-secondary"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                  <button className="text-on-surface-variant hover:text-error"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                </div>
              </div>
              <p className="font-body-md text-body-md font-medium mb-sm">Tsukiji Outer Market Breakfast</p>
              <div className="flex flex-wrap gap-xs">
                <span className="bg-surface-container text-on-surface-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 2h</span>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">restaurant</span> Food</span>
                <span className="bg-surface-container-high text-on-surface px-2 py-0.5 rounded font-label-caps text-label-caps font-bold">$45</span>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)] border-l-2 border-secondary ml-lg relative group hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow">
              <div className="absolute -left-[33px] top-4 w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-secondary z-10"></div>
              <div className="flex justify-between items-start mb-xs">
                <h3 className="font-headline-sm text-headline-sm">11:30 AM</h3>
                <div className="flex gap-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-on-surface-variant hover:text-secondary"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                  <button className="text-on-surface-variant hover:text-error"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                </div>
              </div>
              <p className="font-body-md text-body-md font-medium mb-sm">TeamLab Borderless</p>
              <div className="flex flex-wrap gap-xs">
                <span className="bg-surface-container text-on-surface-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 3h</span>
                <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">museum</span> Culture</span>
                <span className="bg-surface-container-high text-on-surface px-2 py-0.5 rounded font-label-caps text-label-caps font-bold">$30</span>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)] border-l-2 border-outline-variant ml-lg relative group">
              <div className="absolute -left-[33px] top-4 w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-outline-variant z-10"></div>
              <div className="flex justify-between items-start mb-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface-variant">03:00 PM</h3>
                <div className="flex gap-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-on-surface-variant hover:text-secondary"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                  <button className="text-on-surface-variant hover:text-error"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                </div>
              </div>
              <p className="font-body-md text-body-md font-medium mb-sm">Meiji Shrine Walk</p>
              <div className="flex flex-wrap gap-xs">
                <span className="bg-surface-container text-on-surface-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 1.5h</span>
                <span className="bg-surface-container-highest text-on-surface-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">park</span> Sightseeing</span>
                <span className="bg-surface-container-low text-secondary px-2 py-0.5 rounded font-label-caps text-label-caps font-bold">Free</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Budget Panel */}
        <aside className="md:col-span-3 flex flex-col gap-md">
          <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)]">
            <h2 className="font-headline-sm text-headline-sm mb-md flex items-center gap-xs">
              <span className="material-symbols-outlined">account_balance_wallet</span> Budget
            </h2>
            <div className="flex flex-col gap-sm mb-md">
              <div>
                <div className="flex justify-between font-body-sm text-body-sm mb-1">
                  <span className="text-on-surface-variant">Daily Budget</span>
                  <span className="font-semibold">$150 / $200</span>
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full" style={{ width: "75%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between font-body-sm text-body-sm mb-1">
                  <span className="text-on-surface-variant">Total Trip</span>
                  <span className="font-semibold">$1,250 / $2,000</span>
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full" style={{ width: "62.5%" }}></div>
                </div>
              </div>
            </div>
            
            <div className="bg-error-container text-on-error-container rounded p-sm flex items-start gap-sm mb-md text-body-sm font-body-sm">
              <span className="material-symbols-outlined text-[18px] mt-0.5">warning</span>
              <p>Over-budget Warning: You are projected to exceed today's dinner budget based on nearby restaurant averages.</p>
            </div>
            
            <div className="pt-sm border-t border-outline-variant/20 flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">Remaining</span>
              <span className="font-headline-sm text-headline-sm text-secondary font-bold">$750</span>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
