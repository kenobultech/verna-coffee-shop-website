"use client";
import Image from "next/image";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const avatars = [
    "/images/avatar-1.jpeg",
    "/images/avatar-2.jpeg",
    "/images/avatar-3.jpeg",
    "/images/avatar-4.jpeg",
  ];

  // The unified background color you requested
  const brownBgColor = "#8C5A40";

  return (
    <section
      className="relative w-full min-h-dvh flex flex-col lg:block overflow-hidden"
      // 1. APPLY COLOR GLOBALLY TO THE PARENT
      // This ensures the whole screen is this color on mobile
      style={{ backgroundColor: brownBgColor }}
    >
      {/* =========================================
          DESKTOP BACKGROUND (Hidden on Mobile)
         ========================================= */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Verna Coffee Bag Background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay for desktop text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* =========================================
          MOBILE IMAGE SECTION (Hidden on Desktop)
         ========================================= */}
      {/* 
          - Removed specific bg color (it uses the parent's now).
          - Added 'pt-24' so the bag doesn't go behind the mobile navbar.
      */}
      <div className="lg:hidden relative w-full h-[40vh] flex items-center justify-center pt-24 px-8">
        <div className="relative w-full h-full">
          <Image
            src="/images/verna-bag.png"
            alt="Verna Coffee Bag"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* =========================================
          MAIN CONTENT
         ========================================= */}
      <div
        // 2. LAYOUT FIXES
        // lg:pt-24 -> Pushes content down on laptop so it doesn't touch the Navbar
        // justify-center -> Vertically centers content within the remaining space
        className="relative z-10 w-full flex-1 lg:h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 pb-24 lg:pb-0 lg:pt-24"
      >
        <div className="max-w-xl text-left mx-auto lg:mx-0">
          
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-3 md:mb-4"
          >
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-verna-gold"></span>
            <p className="font-sans text-xs md:text-sm tracking-widest uppercase text-white/90">
              100% Ethically Sourced
            </p>
          </motion.div>

          {/* H1 Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-4 md:mb-8"
          >
            Brewed to <span className="italic text-verna-gold">Awaken.</span>
            <br />
            Crafted to Inspire.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-white/80 text-base md:text-lg leading-relaxed mb-6 md:mb-10 max-w-md"
          >
            Start your day with more than just caffeine—sip bold flavor, rich
            aroma, and a moment of clarity in every cup.
          </motion.p>

          {/* Buttons & Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8"
          >
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button className="group flex items-center justify-center gap-2 bg-verna-cream text-verna-dark px-8 py-3 md:py-4 rounded-full font-sans font-bold hover:bg-verna-gold transition-all duration-300 w-full sm:w-auto text-sm md:text-base shadow-lg">
                Order Now
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>

              <button className="flex items-center justify-center gap-2 px-6 py-3 md:py-4 rounded-full font-sans text-white border border-white/30 hover:bg-white/10 transition-all w-full sm:w-auto text-sm md:text-base">
                <PlayCircle size={18} />
                Find Your Brew
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-row items-center gap-4 sm:flex-col sm:gap-1 sm:items-start mt-2 sm:mt-0">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-verna-dark overflow-hidden relative bg-gray-400"
                  >
                    <Image
                      src={src}
                      alt={`Customer ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-verna-gold text-sm leading-none">
                  ★★★★★
                </span>
                <span className="text-[10px] md:text-xs text-white/70">
                  1200+ Reviews
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =========================================
          MARQUEE TICKER (Sticks to bottom)
         ========================================= */}
      <div className="absolute bottom-0 left-0 w-full bg-verna-dark/90 backdrop-blur-sm py-3 md:py-4 border-t border-white/10 z-20 overflow-hidden flex">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-8 md:gap-16 px-4 md:px-8">
              {[
                "Cappuccino",
                "Latte",
                "Espresso",
                "Mocha",
                "Americano",
                "Macchiato",
              ].map((drink) => (
                <div key={drink} className="flex items-center gap-2 md:gap-4">
                  <span className="opacity-60 text-verna-gold text-sm md:text-base">
                    🫘
                  </span>
                  <span className="font-serif text-verna-cream text-sm md:text-lg uppercase tracking-widest">
                    {drink}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}