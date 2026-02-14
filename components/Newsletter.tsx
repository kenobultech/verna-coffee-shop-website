"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, X, Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "subscribed">("idle");
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("");

  // Email Validation Regex
  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Simulate API delay
    setTimeout(() => {
      setStatus("subscribed");
      setShowToast(true);
      setEmail(""); // Clear input

      // Auto-dismiss toast after 4 seconds
      setTimeout(() => setShowToast(false), 4000);

      // Revert "Subscribed" button state after 5 Minutes (300,000ms)
      setTimeout(() => {
        setStatus("idle");
      }, 5 * 60 * 1000); 
    }, 1500);
  };

  return (
    <section className="w-full py-16 px-4 md:px-12 lg:px-20 bg-verna-peach relative z-10">
      
      {/* 
        Container: Uses a rich gradient to simulate the "Silky" background 
        from the screenshot using your existing variables 
      */}
      <div className="max-w-[1240px] mx-auto rounded-[3rem] overflow-hidden relative shadow-2xl">
        
        {/* Background Gradient Layer */}
        <div className="absolute inset-0 bg-linear-to-br from-[#8B5E3C] via-verna-dark to-[#2D1B18] z-0"></div>
        
        {/* Decorative Circle (Optional Aesthetic) */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-verna-gold/20 rounded-full blur-3xl z-0"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-verna-gold/10 rounded-full blur-3xl z-0"></div>

        {/* Content */}
        <div className="relative z-10 py-16 md:py-24 px-6 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6"
          >
            Stay Caffeinated <br /> with Verna
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-sans text-verna-cream/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Subscribe to our newsletter for exclusive coffee tips, new blend releases, 
            behind-the-scenes stories, and special subscriber-only offers. Fresh brews 
            in your inbox — no spam, just great coffee.
          </motion.p>

          {/* Input Form */}
          <motion.form 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubscribe}
            className="relative max-w-lg mx-auto"
          >
            <div className="relative group">
              <input
                type="email"
                placeholder="Enter your email here"
                disabled={status === "subscribed"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full h-14 md:h-16 pl-6 pr-36 rounded-full bg-white text-verna-dark placeholder:text-gray-400 focus:outline-hidden focus:ring-4 transition-all duration-300 ${
                  error ? "focus:ring-red-400/50 ring-2 ring-red-400" : "focus:ring-verna-gold/50"
                }`}
              />
              
              {/* Button */}
              <button
                type="submit"
                disabled={status !== "idle"}
                className={`absolute right-1 top-1 bottom-1 rounded-full px-6 md:px-8 font-medium transition-all duration-500 flex items-center justify-center gap-2
                  ${
                    status === "subscribed"
                      ? "bg-green-600 text-white w-36 cursor-default"
                      : "bg-verna-peach hover:bg-[#FFCBA4] text-verna-dark w-32 md:w-auto"
                  }
                  ${status === "loading" && "cursor-wait opacity-80"}
                `}
              >
                <AnimatePresence mode="wait">
                  {status === "loading" ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Loader2 className="animate-spin" size={20} />
                    </motion.div>
                  ) : status === "subscribed" ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={18} />
                      <span>Subscribed</span>
                    </motion.div>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      Subscribe
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
            
            {/* Error Message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-300 text-sm mt-3 absolute left-6"
              >
                {error}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>

      {/* 
        CUSTOM TOAST NOTIFICATION 
        Positioned fixed at bottom-center of the screen
      */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-verna-dark text-verna-cream px-6 py-4 rounded-xl shadow-2xl border border-verna-gold/20"
          >
            <div className="bg-green-500 rounded-full p-1 text-verna-dark">
              <Check size={16} strokeWidth={3} />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg">Welcome to the family!</h4>
              <p className="text-sm opacity-80">Check your inbox for a warm welcome brew.</p>
            </div>
            <button 
              onClick={() => setShowToast(false)}
              className="ml-2 hover:bg-white/10 p-1 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}