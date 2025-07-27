import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import TestimonialCarousel from './TestimonialCarousel';

const LandingPage = () => {
  const navigate = useNavigate();

  // Hero section variants
  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  // Card animation variants
  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    }
  };

  // Popular destinations in India
  const featuredDestinations = [
    {
      id: 1,
      name: "Himalayan Retreat",
      location: "Himachal Pradesh",
      image: "/ProjectImages/HimachalArt.jpg", 
    },
    {
      id: 2,
      name: "Goan Beaches",
      location: "Goa",
      image: "/ProjectImages/GoaArt.jpg", 
    },
    {
      id: 3,
      name: "Desert Kingdom",
      location: "Rajasthan",
      image: "/ProjectImages/RajasthanArt.jpg", 
    }
  ];

  // Features with illustrations
  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="#2E7D32">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Budget-Friendly",
      description: "Find trips that match your budget without compromising on experiences"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="#2E7D32">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Time-Optimized",
      description: "Perfect itineraries based on your available travel days"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="#2E7D32">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Personalized",
      description: "Recommendations tailored to your travel preferences"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-[#e6ffe6] to-[#ccf5cc]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video - India Tourism */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-woman-walking-on-a-travel-through-the-desert-39770-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Green overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#e6ffe6]/80 to-[#ccf5cc]/80 z-1"></div>

        <motion.div 
          className="container mx-auto px-4 sm:px-6 relative z-10 text-center"
          initial="hidden"
          animate="visible"
          variants={heroVariants}
        >
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-gray-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Discover <span className="text-green-700">Incredible India</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 max-w-2xl mx-auto text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Personalized travel experiences based on your budget and preferences
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/categories')}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full text-base sm:text-lg shadow-lg transition-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Start Your Journey
          </motion.button>
        </motion.div>

        {/* Scrolling indicator */}
        <motion.div 
          className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 text-green-700"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-16 text-gray-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Choose <span className="text-green-600">TripPlanner</span>?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-[#f0fdf4] p-6 sm:p-8 rounded-xl shadow-lg border border-green-100"
                variants={cardVariants}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div 
                  className="mb-4 sm:mb-6 mx-auto w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center"
                  animate={{ 
                    rotate: [0, 10, -10, 5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-[#e6ffe6] to-[#ccf5cc]">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-16 text-gray-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Explore <span className="text-green-700">India's Beauty</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {featuredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                className="relative overflow-hidden rounded-xl shadow-2xl group"
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true }}
                variants={cardVariants}
                custom={index}
              >
                <div className="relative h-60 sm:h-80 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-transparent to-transparent flex flex-col justify-end p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{destination.name}</h3>
                    <div className="flex justify-between items-center mt-1 sm:mt-2">
                      <p className="text-green-200 text-sm sm:text-base">{destination.location}</p>
                      <p className="font-bold text-white text-sm sm:text-base">{destination.price}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 sm:py-20 bg-white">
            <TestimonialCarousel />
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <motion.div 
          className="container mx-auto px-4 sm:px-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Ready for Your Indian Adventure?
          </motion.h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-10 max-w-2xl mx-auto text-green-100">
            Discover the perfect destination tailored just for you
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/categories')}
            className="bg-white text-green-700 font-bold py-3 px-8 sm:py-4 sm:px-10 rounded-full text-base sm:text-lg shadow-lg transition-all"
          >
            Plan Your Trip Now
          </motion.button>
          
        {/* Add bouncing animation for social media logos */}
<motion.div 
  className="mt-8 sm:mt-12 flex justify-center space-x-3 sm:space-x-4"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
>
  {[
    { name: "facebook", icon: <FaFacebook className="w-10 h-10 sm:w-14 sm:h-14 text-blue-600" /> },
    { name: "instagram", icon: <FaInstagram className="w-10 h-10 sm:w-14 sm:h-14 text-pink-500" /> },
    { name: "youtube", icon: <FaYoutube className="w-10 h-10 sm:w-14 sm:h-14 text-red-600" /> }
  ].map((social, i) => (
    <motion.div 
      key={i}
      className="bg-white/20 backdrop-blur-sm p-1 sm:p-2 rounded-full"
      animate={{ y: [0, -10, 0] }}
      transition={{ 
        duration: 3,
        delay: i * 0.3,
        repeat: Infinity,
        repeatType: "reverse"
      }}
    >
      {social.icon}
    </motion.div>
  ))}
</motion.div>

        </motion.div>
      </section>

      {/* Adding Login and Register links styled as text in the top-right corner */}
<header className="absolute top-4 right-4 flex space-x-4">
  <button
    className="text-green-700 hover:text-green-900 font-bold text-sm sm:text-base transition-colors"
    onClick={() => navigate('/login')}
  >
    Login
  </button>
  <button
    className="text-green-700 hover:text-green-900 font-bold text-sm sm:text-base transition-colors"
    onClick={() => navigate('/register')}
  >
    Register
  </button>
</header>

      {/* Footer */}
      <footer className="py-8 bg-green-800 text-green-100">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center space-x-6 mb-4">
            {["facebook", "twitter", "instagram", "youtube"].map((social) => (
              <a key={social} href="#" className="hover:text-white transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-6 h-6 bg-green-200 rounded-full"></div>
              </a>
            ))}
          </div>
          <p className="text-sm">© {new Date().getFullYear()} TripPlanner. All rights reserved.</p>
          <p className="text-xs mt-2">Discover your perfect Indian getaway with our AI-powered recommendations</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;