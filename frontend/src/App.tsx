import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './features/dashboard/LandingPage';
import TripDetailsForm from './features/itinerary/TripDetailsForm';
import AddCitiesForm from './features/itinerary/AddCitiesForm';
import ItineraryBuilder from './features/itinerary/ItineraryBuilder';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/create-trip" element={<TripDetailsForm />} />
        <Route path="/add-cities" element={<AddCitiesForm />} />
        <Route path="/itinerary" element={<ItineraryBuilder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
