"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // UPDATED: Links now point to the IDs in Home.tsx
  const navLinks = [
    { name: "Best Sellers", href: "#bestsellers" },
    { name: "About", href: "#about" }, // Maps to Heritage component
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" }, // Maps to Newsletter/Footer area
  ];

  const menuVariants: Variants = {
    closed: { opacity: 0, x: "100%" },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4 },
    }),
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-verna-dark/95 backdrop-blur-md py-4 shadow-lg"
            : "bg-transparent py-6"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
          {/* Logo - Scrolls to top */}
          <Link href="/" className="z-50 relative">
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-verna-cream">
              Verna<span className="text-verna-gold text-4xl">.</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 bg-white/5 px-8 py-3 rounded-full border border-white/10 backdrop-blur-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-white/90 hover:text-verna-gold transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 z-50">
            <button className="hidden sm:block text-white hover:text-verna-gold transition">
              <Search size={22} />
            </button>
            <button className="text-white hover:text-verna-gold transition relative">
              <ShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 bg-verna-gold text-[10px] text-verna-dark font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            
            {/* Buy Now - Scrolls to Bestsellers */}
            <Link 
              href="#bestsellers"
              className="hidden md:block bg-verna-cream text-verna-dark font-sans font-bold text-sm px-6 py-3 rounded-full hover:bg-verna-gold transition-all duration-300 shadow-md"
            >
              Buy Now
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white hover:text-verna-gold transition p-1"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 bg-verna-dark flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  custom={i}
                  variants={linkVariants}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-4xl text-verna-cream hover:text-verna-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}