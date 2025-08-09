import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  { id: 1, name: "Mountains", icon: "🏔️", color: "from-blue-100 to-blue-200" },
  { id: 2, name: "Beaches", icon: "🏖️", color: "from-yellow-100 to-yellow-200" },
  { id: 3, name: "Wildlife", icon: "🐅", color: "from-green-100 to-green-200" },
  { id: 4, name: "Others", icon: "✨", color: "from-purple-100 to-purple-200" }
];

function CategoryCard({ category, onSelect }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(category.name.toLowerCase())}
      className={`rounded-2xl p-4 md:p-8 shadow-md bg-gradient-to-br ${category.color} 
                  hover:shadow-xl hover:brightness-105 transition-all duration-300 
                  flex flex-col items-center w-full focus:outline-none focus:ring-2 focus:ring-blue-400`}
      aria-label={`Select ${category.name} destinations`}
    >
      {/* Icon with accessible label - smaller on mobile */}
      <span role="img" aria-label={category.name} className="text-4xl md:text-6xl mb-2 md:mb-4">
        {category.icon}
      </span>
      {/* Smaller text on mobile */}
      <p className="text-xl md:text-2xl font-semibold text-gray-800">{category.name}</p>
    </motion.button>
  );
}

export default function RateChecker() {
  const navigate = useNavigate();

  const handleCategorySelect = (category) => {
      // Fire and forget log to backend
    try {
      fetch('/api/entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category }),
        keepalive: true,
      }).catch(() => {});
    } catch {}

    navigate(`/filter?category=${category}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6ffe6] to-[#ccf5cc] flex flex-col">
      {/* Header - adjusted for mobile */}
      <header className="text-center pt-8 md:pt-16 pb-4 md:pb-6 px-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-2 md:mb-3">
          Hey! Where are you planning to visit?
        </h1>
        <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
          Choose your travel vibe and let's find your perfect destination.
        </p>
      </header>

      {/* Category Grid - 2x2 on mobile, 4 columns on desktop */}
      <main className="flex-grow px-4">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} onSelect={handleCategorySelect} />
          ))}
        </section>
      </main>

      {/* Footer - smaller on mobile */}
      <footer className="text-center mt-6 md:mt-10 pb-4 md:pb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center text-blue-700 hover:text-blue-900 transition-colors text-sm md:text-base font-medium"
          onClick={() => navigate("/home")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z"
              clipRule="evenodd"
            />
          </svg>
          Go to Homepage
        </motion.button>
      </footer>
    </div>
  );
}