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

  // Input buffers (permit free typing while keeping slider in sync)
  const [daysInput, setDaysInput] = useState('3');
  const [budgetInput, setBudgetInput] = useState('10000');

  // Ranges and helpers
  const DAYS_MIN = 1;
  const DAYS_MAX = 14;
  const BUDGET_MIN = 2000;
  const BUDGET_MAX = 50000;
  const BUDGET_STEP = 1000;

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const toStep = (val, step) => Math.round(val / step) * step;

  // Dynamic SEO content
  const pageTitle = category 
    ? `Best ${category} Trips in India | TripPlanner` 
    : "Plan Your Perfect Trip | TripPlanner";
  
  const pageDescription = category
    ? `Find customized ${category} vacation packages by budget & duration. Explore ${TOP_STATES.map(s => s.name).join(', ')}`
    : "Discover personalized travel recommendations across India's top destinations";

  // Days handlers
  const handleDaysSlider = (e) => {
    const n = Number(e.target.value);
    setDays(n);
    setDaysInput(String(n));
  };

  const handleDaysInputChange = (e) => {
    const val = e.target.value;
    setDaysInput(val);
    const n = Number(val);
    if (!Number.isNaN(n)) {
      setDays(clamp(n, DAYS_MIN, DAYS_MAX));
    }
  };

  const handleDaysInputBlur = () => {
    const n = Number(daysInput);
    if (Number.isNaN(n) || daysInput === '') {
      setDays(DAYS_MIN);
      setDaysInput(String(DAYS_MIN));
      return;
    }
    const clamped = clamp(n, DAYS_MIN, DAYS_MAX);
    setDays(clamped);
    setDaysInput(String(clamped));
  };

  // Budget handlers
  const handleBudgetSlider = (e) => {
    const n = Number(e.target.value);
    setBudget(n);
    setBudgetInput(String(n));
  };

  const handleBudgetInputChange = (e) => {
    const val = e.target.value;
    setBudgetInput(val);
    const n = Number(val);
    if (!Number.isNaN(n)) {
      setBudget(clamp(n, BUDGET_MIN, BUDGET_MAX));
    }
  };

  const handleBudgetInputBlur = () => {
    const n = Number(budgetInput);
    if (Number.isNaN(n) || budgetInput === '') {
      setBudget(BUDGET_MIN);
      setBudgetInput(String(BUDGET_MIN));
      return;
    }
    const clamped = clamp(n, BUDGET_MIN, BUDGET_MAX);
    const stepped = toStep(clamped, BUDGET_STEP);
    setBudget(stepped);
    setBudgetInput(String(stepped));
  };

  const handleFindTrips = () => {
    // Send selection to backend (fire-and-forget)
    try {
      fetch('/api/filter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, days, budget, region }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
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
                <div className="flex items-center gap-3">
                  <input
                    id="days-range"
                    type="range"
                    min={DAYS_MIN}
                    max={DAYS_MAX}
                    value={days}
                    onChange={handleDaysSlider}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    aria-labelledby="days-range-label"
                  />
                  <div className="w-24">
                    <label htmlFor="days-input" className="sr-only">Days</label>
                    <input
                      id="days-input"
                      type="number"
                      inputMode="numeric"
                      min={DAYS_MIN}
                      max={DAYS_MAX}
                      value={daysInput}
                      onChange={handleDaysInputChange}
                      onBlur={handleDaysInputBlur}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      aria-label="Enter number of days"
                    />
                  </div>
                </div>
                <div id="days-range-label" className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{DAYS_MIN} day</span>
                  <span>{DAYS_MAX} days</span>
                </div>
              </div>

              {/* Budget Input */}
              <div>
                <label htmlFor="budget-range" className="block text-sm font-medium text-gray-700 mb-1">
                  Budget: ₹{Number(budget).toLocaleString()}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="budget-range"
                    type="range"
                    min={BUDGET_MIN}
                    max={BUDGET_MAX}
                    step={BUDGET_STEP}
                    value={budget}
                    onChange={handleBudgetSlider}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    aria-labelledby="budget-range-label"
                  />
                  <div className="w-32 relative">
                    <label htmlFor="budget-input" className="sr-only">Budget</label>
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₹</div>
                    <input
                      id="budget-input"
                      type="number"
                      inputMode="numeric"
                      min={BUDGET_MIN}
                      max={BUDGET_MAX}
                      step={BUDGET_STEP}
                      value={budgetInput}
                      onChange={handleBudgetInputChange}
                      onBlur={handleBudgetInputBlur}
                      className="w-full pl-5 p-2 border border-gray-300 rounded-md text-sm"
                      aria-label="Enter budget in rupees"
                    />
                  </div>
                </div>
                <div id="budget-range-label" className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>₹{BUDGET_MIN / 1000}K</span>
                  <span>₹{BUDGET_MAX / 1000}K</span>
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