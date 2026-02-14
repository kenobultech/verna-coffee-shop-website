"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    title: "A Bold Start to My Morning!",
    text: "The aroma alone had me hooked. The flavor is rich and full-bodied, with just the right hint of bitterness to wake you up. I’ve tried dozens of brands, but this one stands out with its smooth finish and consistent quality.",
    name: "Emily R.",
    image: "/images/testimony-1.jpeg",
    stars: 5,
  },
  {
    id: 2,
    title: "Smooth and Satisfyingly Strong",
    text: "This coffee strikes the perfect balance—smooth enough for sipping slowly, yet strong enough to give you that energizing kick. Whether brewed in a French press or a drip machine, the taste remains bold and complex.",
    name: "Jordan T.",
    image: "/images/testimony-2.jpeg",
    stars: 5,
  },
  {
    id: 3,
    title: "Tastes Like a Coffeehouse Classic",
    text: "I felt like I was sitting in my favorite café when I took the first sip. The flavor is layered with notes of chocolate and a subtle nuttiness that lingers pleasantly. It’s honestly one of the best coffees I’ve had at home.",
    name: "Jane P.",
    image: "/images/testimony-3.jpeg",
    stars: 5,
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll handler
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === "left" ? -current.clientWidth : current.clientWidth;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full py-20 px-6 md:px-12 lg:px-20 bg-[#F9DCC4] text-verna-dark relative">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-5xl font-bold text-verna-dark"
          >
            What our customers have to say...
          </motion.h2>
        </div>

        {/* Carousel / Grid Container */}
        <div className="relative group/carousel">
          
          <div 
            ref={scrollRef}
            className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 lg:pb-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                // Mobile: 85% width | Tablet: 45% width | Desktop: auto
                className="min-w-[85vw] md:min-w-[45vw] lg:min-w-0 snap-center bg-verna-cream/60 backdrop-blur-sm border border-white/40 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center h-auto"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4 text-verna-brown">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="text-verna-brown" />
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-bold mb-3 text-verna-dark">
                  {item.title}
                </h3>

                {/* Body Text */}
                <p className="font-sans text-xs md:text-sm leading-relaxed text-verna-brown/90 mb-8 italic">
                  "{item.text}"
                </p>

                {/* Footer: User Profile */}
                <div className="mt-auto flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-verna-brown/20">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                  <span className="font-sans text-sm font-semibold text-verna-dark">
                    By {item.name}
                  </span>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Navigation Arrows (Mobile/Tablet Only) */}
          <button 
            onClick={() => scroll("left")}
            className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 bg-verna-dark/10 hover:bg-verna-dark/20 text-verna-dark p-2 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={() => scroll("right")}
            className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 bg-verna-dark/10 hover:bg-verna-dark/20 text-verna-dark p-2 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}