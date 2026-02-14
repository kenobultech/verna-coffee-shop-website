"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Heritage() {
  return (
    <section className="w-full flex flex-col lg:block relative bg-[#8C5A40] lg:bg-verna-dark">
      
      {/* =========================================
          1. DESKTOP BACKGROUND (Hidden on Mobile)
         ========================================= */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <Image
          src="/images/heritage.png" // Updated to .png
          alt="Spilling the beans"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay for desktop text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* =========================================
          2. MOBILE/TABLET IMAGE CARD
         ========================================= */}
      {/* 
         - mx-6: Adds margin on left/right
         - mt-12: Adds margin on top
         - rounded-2xl: Rounds the corners
         - shadow-2xl: Drops a shadow on the brown background
      */}
      <div className="lg:hidden relative w-[calc(100%-3rem)] mx-auto mt-12 h-[40vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        <Image
          src="/images/heritage.png"
          alt="Spilling the beans"
          fill
          // Focus on the RIGHT (80%) where the cup is
          className="object-cover object-[80%_center]" 
        />
      </div>

      {/* =========================================
          3. TEXT CONTENT SECTION
         ========================================= */}
      {/* 
         Mobile: bg-[#8C5A40] (Lighter Brown)
         Desktop: Transparent (Shows wood texture)
      */}
      <div className="relative z-10 w-full bg-[#8C5A40] lg:bg-transparent px-6 md:px-12 lg:px-20 py-12 lg:py-32">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="space-y-6 md:space-y-8 text-left">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-verna-cream leading-tight"
            >
              Spilling the beans <br />
              since 2008!
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 font-sans text-verna-cream/90 text-sm md:text-base leading-relaxed max-w-xl"
            >
              <p>
                At Verna, coffee is more than a beverage — it’s a legacy. Our story began in the misty
                highlands of a small village named Verna, where our founder’s grandmother, Lúcia, hand-roasted
                beans over an open flame, teaching that the soul of good coffee lies in patience,
                passion, and purpose.
              </p>
              <p>
                Inspired by those early mornings and the scent of slow-roasted beans drifting through the
                hills, Verna was born — a modern tribute to tradition. We source only the finest, ethically
                grown beans from small farms around the world, roasting them with the same care Lúcia
                once did.
              </p>
            </motion.div>

            {/* Discover More Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4"
            >
              <a href="#" className="inline-flex items-center gap-2 group text-verna-cream font-medium pb-1 border-b border-verna-cream/30 hover:border-verna-gold transition-colors">
                <span className="group-hover:text-verna-gold transition-colors">Discover More</span>
                <ArrowUpRight size={18} className="group-hover:text-verna-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Empty on Desktop to let the Cup show */}
          <div className="hidden lg:block">
             {/* The cup is in the background image, so we leave this empty! */}
          </div>

        </div>
      </div>
    </section>
  );
}