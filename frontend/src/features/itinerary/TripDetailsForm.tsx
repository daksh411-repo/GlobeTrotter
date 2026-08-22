import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function TripDetailsForm() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      {/* Nav Suppressed: Transactional Screen (Create Trip) */}
      <main className="flex-grow flex items-center justify-center p-md">
        <div className="w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_rgba(11,28,48,0.12)] overflow-hidden">
          
          {/* Header & Stepper */}
          <div className="bg-surface-container-low p-md border-b border-outline-variant/20 flex flex-col items-center">
            <Link className="flex items-center gap-2 mb-lg self-start text-on-surface-variant hover:text-secondary transition-colors" to="/">
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="font-body-md text-body-md">Back to Dashboard</span>
            </Link>
            
            <h1 className="font-headline-md text-headline-md text-on-surface mb-lg text-center">Start a New Adventure</h1>
            
            {/* Stepper */}
            <div className="w-full max-w-lg flex justify-between items-center relative z-0">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant/30 -z-10 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-0 w-1/4 h-0.5 bg-secondary -z-10 -translate-y-1/2"></div>
              
              {/* Step 1: Active */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-label-caps font-bold shadow-[0_8px_16px_rgba(11,28,48,0.08)]">
                  1
                </div>
                <span className="font-label-caps text-label-caps text-secondary hidden sm:block">Details</span>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant border-2 border-surface flex items-center justify-center font-label-caps text-label-caps">
                  2
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant hidden sm:block">Cities</span>
              </div>
              
              {/* Step 3 */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant border-2 border-surface flex items-center justify-center font-label-caps text-label-caps">
                  3
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant hidden sm:block">Activities</span>
              </div>
              
              {/* Step 4 */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant border-2 border-surface flex items-center justify-center font-label-caps text-label-caps">
                  4
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant hidden sm:block">Schedule</span>
              </div>
              
              {/* Step 5 */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant border-2 border-surface flex items-center justify-center font-label-caps text-label-caps">
                  5
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant hidden sm:block">Review</span>
              </div>
            </div>
          </div>
          
          {/* Form Body */}
          <div className="p-lg">
            <form className="space-y-md flex flex-col gap-sm">
              {/* Trip Name Input */}
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface mb-xs" htmlFor="tripName">Trip Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-on-surface-variant">
                    <span className="material-symbols-outlined">explore</span>
                  </span>
                  <input aria-describedby="tripNameHint" className="w-full pl-10 pr-3 py-2 bg-surface border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary shadow-[0_2px_4px_rgba(11,28,48,0.04)] transition-shadow" id="tripName" name="tripName" placeholder="e.g., European Summer" required type="text"/>
                </div>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant/80" id="tripNameHint">Give your adventure a memorable title.</p>
              </div>
              
              {/* Description Textarea */}
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface mb-xs" htmlFor="tripDescription">Description <span className="text-on-surface-variant font-normal">(Optional)</span></label>
                <textarea className="w-full p-3 bg-surface border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary shadow-[0_2px_4px_rgba(11,28,48,0.04)] transition-shadow resize-none" id="tripDescription" name="tripDescription" placeholder="What's the vibe of this trip?" rows={3}></textarea>
              </div>
              
              {/* Date Range Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                {/* Start Date */}
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface mb-xs" htmlFor="startDate">Start Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-on-surface-variant">
                      <span className="material-symbols-outlined">calendar_today</span>
                    </span>
                    <input className="w-full pl-10 pr-3 py-2 bg-surface border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary shadow-[0_2px_4px_rgba(11,28,48,0.04)] transition-shadow text-on-surface-variant" id="startDate" name="startDate" type="date"/>
                  </div>
                </div>
                {/* End Date */}
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface mb-xs" htmlFor="endDate">End Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-on-surface-variant">
                      <span className="material-symbols-outlined">event</span>
                    </span>
                    <input className="w-full pl-10 pr-3 py-2 bg-surface border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary shadow-[0_2px_4px_rgba(11,28,48,0.04)] transition-shadow text-on-surface-variant" id="endDate" name="endDate" type="date"/>
                  </div>
                </div>
              </div>
              
              {/* Form Actions */}
              <div className="pt-lg flex justify-end items-center border-t border-outline-variant/20 mt-md">
                <Link to="/" className="px-md py-2 font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors mr-sm">
                  Cancel
                </Link>
                <Link to="/add-cities" className="px-md py-2 bg-secondary text-on-secondary rounded-lg font-body-md text-body-md font-semibold hover:bg-secondary-container transition-colors flex items-center gap-2 shadow-[0_8px_16px_rgba(11,28,48,0.08)] active:scale-95 duration-200">
                  Next: Select Cities
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
