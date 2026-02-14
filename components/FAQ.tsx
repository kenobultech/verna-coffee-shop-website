"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What's Your Delivery Timeline?",
    answer: "We roast our beans daily to ensure maximum freshness. Orders placed before 12 PM are shipped the same day. Depending on your location, you can expect your package within 3-5 business days.",
  },
  {
    question: "What Types Of Coffee Do You Offer?",
    answer: "We specialize in premium artisan Arabica beans. Our collection features single-origin roasts from Ethiopia and Colombia, as well as our signature house blends like the bold Americano and chocolatey Mocha.",
  },
  {
    question: "How Fresh Is Your Coffee?",
    answer: "Freshness is our obsession. We hand-roast small batches over an open flame every morning. We package and seal our beans immediately after cooling to lock in the aromatic oils and flavor profile.",
  },
  {
    question: "Where Do You Source Your Beans From?",
    answer: "We believe in ethical sourcing. We work directly with fair-trade farmers in South America and East Africa who practice sustainable farming, ensuring you get the best quality while supporting global communities.",
  },
  {
    question: "Can I Return Or Exchange My Order?",
    answer: "We want you to love every sip. If our coffee doesn't meet your expectations, please contact us within 30 days of purchase, and we will happily offer a replacement bag or a full refund.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 md:py-24 px-4 md:px-12 lg:px-20 bg-verna-peach text-verna-dark overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Title & Image */}
        <div className="relative flex flex-col justify-center">
          
          {/* Decorative Top Line */}
          <div className="w-16 h-[2px] bg-verna-brown/40 mb-6 hidden md:block"></div>

          <span className="uppercase tracking-widest text-sm font-bold text-verna-brown mb-2">
            FAQ
          </span>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-verna-dark leading-tight mb-8">
            Frequently asked <br /> Questions
          </h2>

          {/* Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-[400px] aspect-square mt-4"
          >
            {/* 
              Note: Using the file path you provided. 
              Ensure 'faqs-img.jpeg' is inside 'public/images/' folder 
            */}
            <Image
              src="/images/faqs-image.png"
              alt="Cup of Verna coffee with scattered beans"
              fill
              className="object-contain drop-shadow-xl"
            />
          </motion.div>
        </div>

        {/* Right Side: Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div key={index} className="w-full">
              <button
                onClick={() => toggleAccordion(index)}
                className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-all duration-300 rounded-lg shadow-sm
                  ${
                    activeIndex === index
                      ? "bg-verna-brown text-verna-cream"
                      : "bg-[#8B5E3C] text-white hover:bg-[#7A5235]"
                  }
                `}
              >
                <span className="font-sans font-medium text-lg md:text-xl tracking-wide">
                  {faq.question}
                </span>
                <span className="ml-4 shrink-0">
                  {activeIndex === index ? (
                    <Minus size={20} className="text-verna-gold" />
                  ) : (
                    <Plus size={20} className="text-verna-cream" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 text-verna-brown text-base md:text-lg leading-relaxed border-l-2 border-verna-brown/30 ml-2 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}