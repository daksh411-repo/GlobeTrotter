import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTrips } from '../../hooks/useTrips';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardPage() {
  const { trips, loading, fetchTrips } = useTrips();
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col">
      <nav className="bg-surface/80 backdrop-blur-md shadow-sm docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
          <div className="flex items-center gap-base">
            <span className="font-headline-md text-headline-md font-bold text-primary">GlobeTrotter</span>
          </div>
          <div className="flex items-center gap-base">
            <span className="font-headline-sm text-on-surface-variant">Hello, {user?.full_name}</span>
            <button onClick={logout} className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant hover:text-secondary transition-colors px-4 py-2">Logout</button>
            <Link to="/create-trip" className="bg-secondary text-on-secondary px-4 py-2 rounded-lg font-headline-sm text-headline-sm font-semibold shadow-sm hover:brightness-95 transition-all">New Trip</Link>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 max-w-container-max mx-auto px-gutter py-xl w-full">
        <div className="flex justify-between items-center mb-xl">
          <h1 className="font-display-sm text-display-sm text-primary">Your Trips</h1>
        </div>

        {loading ? (
          <div>Loading your trips...</div>
        ) : trips.length === 0 ? (
          <div className="text-center py-20 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
            <h2 className="font-headline-md mb-2">No trips planned yet!</h2>
            <p className="text-on-surface-variant mb-6">Start planning your next adventure today.</p>
            <Link to="/create-trip" className="bg-secondary text-on-secondary px-6 py-3 rounded-lg font-semibold hover:bg-secondary-container transition-colors">
              Create a Trip
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {trips.map(trip => (
              <Link to={`/itinerary/${trip.id}`} key={trip.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_2px_4px_rgba(11,28,48,0.04)] border border-outline-variant/20 hover:shadow-[0_8px_16px_rgba(11,28,48,0.08)] transition-shadow duration-300 group flex flex-col">
                <div className="h-48 bg-surface-variant w-full overflow-hidden relative">
                  {trip.cover_image ? (
                    <img src={trip.cover_image} alt={trip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary-container/30 text-secondary">
                      <span className="material-symbols-outlined text-[48px]">explore</span>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-surface/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold uppercase text-primary">
                    {trip.status}
                  </div>
                </div>
                <div className="p-md flex-grow flex flex-col">
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-1 line-clamp-1">{trip.title}</h3>
                  <p className="font-body-sm text-on-surface-variant mb-4 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                    {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                  </p>
                  <p className="font-body-sm text-on-surface-variant line-clamp-2 mt-auto">
                    {trip.description || "No description provided."}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
