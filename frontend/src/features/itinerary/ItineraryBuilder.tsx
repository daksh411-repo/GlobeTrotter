import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTrips } from '../../hooks/useTrips';
import { useTripCities } from '../../hooks/useTripCities';
import { useActivities } from '../../hooks/useActivities';
import ActivityModal from './ActivityModal';

export default function ItineraryBuilder() {
  const { tripId } = useParams<{ tripId: string }>();
  const { currentTrip, fetchTrip } = useTrips();
  const { cities, fetchCities } = useTripCities(tripId || '');
  const [activeCityId, setActiveCityId] = useState<string | null>(null);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  const { activities, fetchActivities, addActivity, deleteActivity } = useActivities(tripId || '', activeCityId);

  useEffect(() => {
    if (tripId) {
      fetchTrip(tripId);
      fetchCities();
    }
  }, [tripId, fetchTrip, fetchCities]);

  useEffect(() => {
    if (cities.length > 0 && !activeCityId) {
      setActiveCityId(cities[0].id);
    }
  }, [cities, activeCityId]);

  useEffect(() => {
    if (activeCityId) {
      fetchActivities();
    }
  }, [activeCityId, fetchActivities]);

  const handleActivitySubmit = async (activityData: any) => {
    if (!activeCityId) return;
    try {
      await addActivity(activityData);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const activeCity = cities.find(c => c.id === activeCityId);
  const totalCost = activities.reduce((sum, a) => sum + (Number(a.estimated_cost) || 0), 0);

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col">
      {/* Top Navigation */}
      <nav className="bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-md shadow-sm dark:bg-inverse-surface docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
          <div className="flex items-center gap-md">
            <Link to="/dashboard" className="text-on-surface-variant hover:text-secondary mr-2">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <span className="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary">GlobeTrotter</span>
          </div>
          <div className="hidden md:flex items-center gap-md font-headline-sm text-headline-sm font-semibold text-secondary dark:text-secondary-fixed-dim">
            <a className="text-secondary dark:text-secondary-fixed border-b-2 border-secondary dark:border-secondary-fixed pb-1 hover:text-secondary dark:hover:text-secondary-fixed transition-colors active:scale-95 duration-200" href="#">Itinerary</a>
          </div>
          <div className="flex items-center gap-base">
            <button className="bg-secondary text-on-secondary px-sm py-xs rounded-lg font-body-sm text-body-sm font-semibold hover:bg-secondary/90 transition-colors">Share</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full px-gutter max-w-container-max mx-auto py-lg grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Sidebar: Trip Summary & Stops */}
        <aside className="md:col-span-3 flex flex-col gap-md">
          <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)]">
            <h1 className="font-headline-sm text-headline-sm mb-xs">{currentTrip?.title || 'Loading...'}</h1>
            {currentTrip && (
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-md flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                {new Date(currentTrip.start_date).toLocaleDateString()} - {new Date(currentTrip.end_date).toLocaleDateString()}
              </p>
            )}
            <div className="w-full h-32 rounded bg-surface-container-high overflow-hidden mb-md relative">
              <div className="w-full h-full flex items-center justify-center bg-secondary-container/30 text-secondary">
                <span className="material-symbols-outlined text-[48px]">explore</span>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)]">
            <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-sm">Itinerary Stops</h2>
            {cities.length === 0 ? (
              <p className="text-sm text-on-surface-variant">No cities added.</p>
            ) : (
              <ul className="flex flex-col relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-[2px] before:bg-outline-variant/30">
                {cities.map((city) => (
                  <li 
                    key={city.id} 
                    onClick={() => setActiveCityId(city.id)}
                    className="relative pl-lg py-sm cursor-pointer group"
                  >
                    <div className={`absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${activeCityId === city.id ? 'bg-secondary border-[3px] border-surface-container-lowest shadow-[0_0_0_2px_var(--tw-colors-secondary)]' : 'bg-outline-variant'} z-10 group-hover:scale-125 transition-transform`}></div>
                    <h3 className={`font-body-md text-body-md font-semibold ${activeCityId === city.id ? 'text-secondary' : 'text-on-surface'}`}>{city.city_name}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{new Date(city.arrival_date).toLocaleDateString()}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Center Column: Timeline */}
        <section className="md:col-span-6 flex flex-col gap-md">
          {activeCity ? (
            <>
              <div className="flex items-center justify-between mb-sm">
                <div>
                  <h2 className="font-headline-md text-headline-md">{activeCity.city_name}</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{new Date(activeCity.arrival_date).toLocaleDateString()}</p>
                </div>
                <button onClick={() => setIsActivityModalOpen(true)} className="bg-secondary-container text-secondary px-md py-xs rounded-lg font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-colors flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[18px]">add</span> Add Activity
                </button>
              </div>
              
              <div className="flex flex-col gap-sm relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-outline-variant/30">
                {activities.length === 0 ? (
                  <div className="ml-lg text-on-surface-variant text-sm">No activities planned yet.</div>
                ) : (
                  activities.map((activity) => (
                    <div key={activity.id} className="bg-surface-container-lowest rounded-lg p-md shadow-[0_2px_4px_rgba(11,28,48,0.04)] border-l-2 border-secondary ml-lg relative group hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow">
                      <div className="absolute -left-[33px] top-4 w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-secondary z-10"></div>
                      <div className="flex justify-between items-start mb-xs">
                        <h3 className="font-headline-sm text-headline-sm">{activity.start_time || 'No time set'}</h3>
                        <div className="flex gap-xs opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => deleteActivity(activity.id)} className="text-on-surface-variant hover:text-error"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                        </div>
                      </div>
                      <p className="font-body-md text-body-md font-medium mb-sm">{activity.name}</p>
                      <div className="flex flex-wrap gap-xs">
                        <span className="bg-surface-container text-on-surface-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> {activity.duration_minutes || 0}m</span>
                        <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-2 py-0.5 rounded font-label-caps text-label-caps flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">category</span> {activity.category}</span>
                        <span className="bg-surface-container-high text-on-surface px-2 py-0.5 rounded font-label-caps text-label-caps font-bold">${activity.estimated_cost || 0}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <div className="text-center mt-10 text-on-surface-variant">
              Select a city to view its itinerary.
            </div>
          )}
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
                  <span className="text-on-surface-variant">Current City Spent</span>
                  <span className="font-semibold">${totalCost}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <ActivityModal 
        isOpen={isActivityModalOpen} 
        onClose={() => setIsActivityModalOpen(false)} 
        onSubmit={handleActivitySubmit} 
        initialDate={activeCity?.arrival_date || currentTrip?.start_date || new Date().toISOString().split('T')[0]} 
        orderIndex={activities.length} 
      />
    </div>
  );
}
