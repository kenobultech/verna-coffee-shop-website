"use client";
import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-verna-peach pt-12 md:pt-20 pb-0">
      
      {/* Container */}
      <div className="bg-verna-dark text-verna-cream rounded-t-[2.5rem] md:rounded-t-[4rem] px-6 py-12 md:px-16 md:py-20 lg:px-24">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Brand */}
          <div className="lg:w-1/3 space-y-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight">
                Verna
              </h2>
              <p className="text-xs uppercase tracking-[0.3em] opacity-70 mt-1">
                Coffee Shop
              </p>
            </div>
            
            <p className="font-sans text-sm md:text-base opacity-80 max-w-xs leading-relaxed">
              Brewed to Awaken. Crafted to Inspire.
            </p>

            <div className="flex gap-4 pt-2">
              <SocialLink href="#" icon={<Instagram size={20} />} />
              <SocialLink href="#" icon={<Twitter size={20} />} />
              <SocialLink href="#" icon={<Facebook size={20} />} />
            </div>
          </div>

          {/* RIGHT COLUMNS: Navigation Links */}
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-sm font-sans">
            
            {/* Column 1: Navigation */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white mb-2">Navigation</h4>
              {/* UPDATED LINKS */}
              <FooterLink href="/">Home</FooterLink>
              <FooterLink href="#bestsellers">Our Products</FooterLink>
            </div>

            {/* Column 2: Company */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white mb-2">Company</h4>
              {/* UPDATED LINKS */}
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#testimonials">Reviews</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
            </div>

            {/* Column 3: Resources */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white mb-2">Resources</h4>
              {/* These usually remain separate pages or modal popups */}
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms and Conditions</FooterLink>
            </div>

            {/* Column 4: Contact Info */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white mb-2">Contact</h4>
              <div className="space-y-4 opacity-80">
                <p>Tel: +254 796 242 561</p>
                <p>Mon-Sat 8am-7pm GMT</p>
                <a href="mailto:support@verna.com" className="hover:text-verna-gold transition-colors block">
                  obulken10@gmail.com
                </a>
              </div>
            </div>

          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs opacity-40 font-sans">
          © {new Date().getFullYear()} Verna Coffee Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// Helper Component for Links
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="opacity-70 hover:opacity-100 hover:text-verna-gold transition-all duration-300 w-fit"
    >
      {children}
    </Link>
  );
}

// Helper Component for Social Icons
function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href}
      className="p-2 border border-white/20 rounded-full hover:bg-verna-gold hover:border-verna-gold hover:text-verna-dark transition-all duration-300"
    >
      {icon}
    </a>
  );
}