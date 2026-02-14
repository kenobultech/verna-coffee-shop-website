"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bean, ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Americano",
    description: "Smooth, bold, and unapologetically strong — a true classic with a modern edge.",
    image: "/images/verna-1.png",
    strength: 3,
  },
  {
    id: 2,
    name: "Mocha",
    description: "Decadent chocolate meets bold coffee — a sweet twist on your daily brew.",
    image: "/images/verna-2.png",
    strength: 2,
  },
  {
    id: 3,
    name: "Cappuccino",
    description: "Rich espresso topped with creamy foam — where comfort meets sophistication.",
    image: "/images/verna-3.png",
    strength: 3,
  },
];

export default function Bestsellers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === "left" ? -current.clientWidth : current.clientWidth;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    // UPDATED: bg-verna-peach to match the design screenshot
    <section className="w-full py-16 md:py-20 px-4 md:px-12 lg:px-20 bg-verna-peach text-verna-dark relative">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-5xl font-bold text-verna-dark"
          >
            Taste our bestselling beans
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-xs md:text-base text-verna-brown opacity-80 tracking-wide"
          >
            Spilling the beans since 2008. Artisan hand roasted over flame daily.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">
          <div 
            ref={scrollRef}
            className="flex lg:grid lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pt-4 lg:pb-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="min-w-[85vw] md:min-w-[45vw] lg:min-w-0 snap-center flex flex-col items-center text-center group"
              >
                {/* 
                   UPDATED CARD CONTAINER:
                   1. Border is white (border-white)
                   2. Gradient goes from Peach (top) to White (bottom)
                */}
                <div className="relative w-full aspect-4/5 border-4 border-white rounded-sm flex items-end justify-center mb-6 transition-transform duration-300 group-hover:-translate-y-2 overflow-hidden">
                  
                  {/* The Gradient Background: Matches design (Peach -> White) */}
                  <div className="absolute inset-0 bg-linear-to-b from-verna-peach via-verna-peach/50 to-white z-0"></div>

                  {/* Image */}
                  <div className="relative w-[70%] h-[85%] z-10 mb-4">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <h3 className="font-serif text-2xl font-bold mb-2 text-verna-dark">
                  {product.name}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-verna-brown mb-4 max-w-[280px] mx-auto">
                  {product.description}
                </p>

                {/* Strength Indicator */}
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs md:text-sm uppercase tracking-wider text-verna-dark">
                    Strength:
                  </span>
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <Bean
                        key={i}
                        size={16}
                        className={`${
                          i < product.strength 
                            ? "fill-verna-dark text-verna-dark"
                            : "fill-verna-dark/20 text-verna-dark/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Arrows (Mobile Only) */}
          <button 
            onClick={() => scroll("left")}
            className="lg:hidden absolute left-0 top-[40%] -translate-y-1/2 bg-verna-dark/10 hover:bg-verna-dark/20 text-verna-dark p-2 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={() => scroll("right")}
            className="lg:hidden absolute right-0 top-[40%] -translate-y-1/2 bg-verna-dark/10 hover:bg-verna-dark/20 text-verna-dark p-2 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}