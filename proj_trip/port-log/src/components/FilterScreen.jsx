import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

// Top 11 Tourist States of India (including Meghalaya)
// Top Tourist States of India (Alphabetically Sorted)
// Top Tourist States/UTs of India (Alphabetically Sorted)
const TOP_STATES = [
  { id: 1, name: "Andaman & Nicobar", value: "andaman", keywords: "islands, scuba diving, beaches, coral reefs" },
  { id: 2, name: "Delhi", value: "delhi", keywords: "Red Fort, Qutub Minar, street food, historical monuments" },
  { id: 3, name: "Goa", value: "goa", keywords: "beaches, nightlife, Portuguese heritage, seafood" },
  { id: 4, name: "Himachal Pradesh", value: "himachal", keywords: "Manali, Shimla, snow, mountains" },
  { id: 5, name: "Jammu & Kashmir", value: "jammu-kashmir", keywords: "Srinagar, Gulmarg, Dal Lake, Himalayan valleys" },
  { id: 6, name: "Kerala", value: "kerala", keywords: "backwaters, Ayurveda, houseboats, tea gardens" },
  { id: 7, name: "Ladakh", value: "ladakh", keywords: "Leh, Pangong Lake, Buddhism, adventure" },
  { id: 8, name: "Maharashtra", value: "maharashtra", keywords: "Mumbai, Pune, Ajanta Ellora, beaches" },
  { id: 9, name: "Meghalaya", value: "meghalaya", keywords: "Cherrapunji, living root bridges, waterfalls, caves" },
  { id: 10, name: "Rajasthan", value: "rajasthan", keywords: "Jaipur, Udaipur, desert safari, forts" },
  { id: 11, name: "Sikkim", value: "sikkim", keywords: "Gangtok, monasteries, trekking, Himalayas" },
  { id: 12, name: "Tamil Nadu", value: "tamil-nadu", keywords: "Chennai, temples, beaches, hill stations" },
  { id: 13, name: "Uttarakhand", value: "uttarakhand", keywords: "Rishikesh, Haridwar, yoga, Himalayas" }
].sort((a, b) => a.name.localeCompare(b.name));

// The rest of your component remains exactly the same...
export default function FilterScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get('category');

  // State for user inputs
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(10000);
  const [region, setRegion] = useState('');

  // Dynamic SEO content
  const pageTitle = category 
    ? `Best ${category} Trips in India | TripPlanner` 
    : "Plan Your Perfect Trip | TripPlanner";
  
  const pageDescription = category
    ? `Find customized ${category} vacation packages by budget & duration. Explore ${TOP_STATES.map(s => s.name).join(', ')}`
    : "Discover personalized travel recommendations across India's top destinations";

  const handleFindTrips = () => {
    navigate(`/results?category=${category}&days=${days}&budget=${budget}&region=${region}`);
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`${category} trips, India tourism, ${TOP_STATES.map(s => `${s.name} travel, ${s.keywords}`).join(', ')}`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://tripplanner.com/filter${location.search}`} />
      </Helmet>

      <main className="min-h-screen bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] p-4 md:p-8">
        {/* Header */}
        <header className="max-w-4xl mx-auto text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Plan Your {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Trip` : 'Getaway'}
          </h1>
          <p className="text-gray-600">
            Customize your search to find perfect destinations
          </p>
        </header>

        {/* Filter Form */}
        <section aria-labelledby="filter-heading">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6"
          >
            <h2 id="filter-heading" className="sr-only">Trip Filters</h2>
            
            <div className="space-y-6">
              {/* Days Input */}
              <div>
                <label htmlFor="days-range" className="block text-sm font-medium text-gray-700 mb-1">
                  Trip Duration: {days} {days === 1 ? 'day' : 'days'}
                </label>
                <input
                  id="days-range"
                  type="range"
                  min="1"
                  max="14"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  aria-labelledby="days-range-label"
                />
                <div id="days-range-label" className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 day</span>
                  <span>2 weeks</span>
                </div>
              </div>

              {/* Budget Input */}
              <div>
                <label htmlFor="budget-range" className="block text-sm font-medium text-gray-700 mb-1">
                  Budget: ₹{budget.toLocaleString()}
                </label>
                <input
                  id="budget-range"
                  type="range"
                  min="2000"
                  max="50000"
                  step="1000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  aria-labelledby="budget-range-label"
                />
                <div id="budget-range-label" className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>₹2K</span>
                  <span>₹50K</span>
                </div>
              </div>

              {/* Region Filter */}
              <div>
                <label htmlFor="state-select" className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred State
                </label>
                <select
                  id="state-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  aria-label="Select preferred Indian state"
                >
                  <option value="">All States</option>
                  {TOP_STATES.map((state) => (
                    <option key={state.id} value={state.value}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFindTrips}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium"
                aria-label="Find trips based on selected filters"
              >
                Find My Trips
              </motion.button>
            </div>
          </motion.div>
        </section>

        {/* Hidden SEO Content */}
        <div className="hidden" aria-hidden="true">
          <h2>Popular India Travel Destinations</h2>
          <ul>
            {TOP_STATES.map(state => (
              <li key={state.id}>
                <a href={`/results?region=${state.value}`}>
                  Best {state.name} Tourism Packages - {state.keywords}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}