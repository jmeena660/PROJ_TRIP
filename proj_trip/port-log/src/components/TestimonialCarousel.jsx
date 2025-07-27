import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      quote: "TripPlanner helped me discover hidden gems in Rajasthan that fit perfectly within my budget. The personalized recommendations saved me hours of research!",
    },
    {
      id: 2,
      name: "Raj Patel",
      quote: "As a solo traveler, I was amazed by how well TripPlanner understood my preferences. The Himachal itinerary was perfect for my 5-day trekking adventure!",
    },
    {
      id: 3,
      name: "Ananya Reddy",
      quote: "Planning our Kerala trip was effortless with TripPlanner. The family-friendly recommendations and budget breakdown made our vacation stress-free.",
    },
    {
      id: 4,
      name: "Vikram Singh",
      quote: "The weekend getaway suggestions from TripPlanner saved me so much time. Found the perfect luxury resort in Goa that matched my preferences exactly.",
    },
    {
      id: 5,
      name: "Meera Joshi",
      quote: "Our romantic Ladakh trip planned through TripPlanner was magical. The AI recommendations perfectly matched our interests and budget constraints.",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);

  // Auto rotate testimonials
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(timerRef.current);
  }, [testimonials.length]);

  const goToTestimonial = (index, newDirection) => {
    clearInterval(timerRef.current);
    setDirection(newDirection);
    setCurrentIndex(index);
    
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    
    if (diff > 50) {
      goToTestimonial((currentIndex + 1) % testimonials.length, 1);
    } else if (diff < -50) {
      goToTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length, -1);
    }
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.h2 
          className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What Our Users Say
        </motion.h2>
        
        <div 
          className="relative max-w-3xl mx-auto overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative h-[250px] sm:h-[200px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentIndex}
                initial={{ 
                  x: direction > 0 ? 300 : -300, 
                  opacity: 0 
                }}
                animate={{ 
                  x: 0, 
                  opacity: 1 
                }}
                exit={{ 
                  x: direction > 0 ? -300 : 300, 
                  opacity: 0 
                }}
                transition={{ 
                  duration: 0.5, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0"
              >
                <div className="p-6 rounded-xl h-full flex flex-col items-center justify-center text-center">
                  <div className="text-green-500 text-5xl mb-2">“</div>
                  
                  <p className="text-lg text-gray-700 mb-6">
                    {testimonials[currentIndex].quote}
                  </p>
                  
                  <div className="text-gray-600 font-medium">
                    — {testimonials[currentIndex].name}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <button 
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg z-10 transition-all"
            onClick={() => goToTestimonial(
              (currentIndex - 1 + testimonials.length) % testimonials.length,
              -1
            )}
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg z-10 transition-all"
            onClick={() => goToTestimonial(
              (currentIndex + 1) % testimonials.length,
              1
            )}
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index, index > currentIndex ? 1 : -1)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-green-600 w-4' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
        
        {/* Static Testimonials for SEO */}
        <div className="hidden" aria-hidden="true">
          {testimonials.map((testimonial, index) => (
            <div key={`seo-${index}`} className="mt-4">
              <h3 className="font-bold">{testimonial.name}</h3>
              <p>{testimonial.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;