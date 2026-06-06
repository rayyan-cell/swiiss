"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Phone } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Rooms & Suites", href: "#rooms" },
    { name: "Dining", href: "#dining" },
    { name: "Spa & Wellness", href: "#spa" },
    { name: "Events", href: "#events" },
    { name: "Location", href: "#location" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-cream/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="font-playfair text-2xl font-bold tracking-tight text-navy">
          ROYAL SWISS <span className="text-gold font-light block text-[10px] tracking-[0.4em] uppercase -mt-1">Lahore</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6 mr-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="font-inter text-xs uppercase tracking-widest text-navy hover:text-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="h-6 w-[1px] bg-navy/20 mx-2" />
          
          <a href="tel:+9242111000329" className="flex items-center gap-2 text-navy hover:text-gold transition-colors duration-300">
            <Phone size={14} className="text-gold" />
            <span className="font-inter text-[10px] uppercase tracking-widest font-bold">+92 (42) 111 000 329</span>
          </a>

          <div className="h-6 w-[1px] bg-navy/20 mx-2" />
          
          <button className="flex items-center gap-2 text-navy hover:text-gold transition-colors duration-300">
            <Globe size={16} />
            <span className="font-inter text-[10px] uppercase tracking-widest font-bold">EN</span>
          </button>
          
          <a 
            href="https://royalswisslahore.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-2 bg-navy text-cream text-[10px] uppercase tracking-widest font-bold hover:bg-gold transition-all duration-500"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 h-screen bg-navy text-cream z-50 flex flex-col p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="font-playfair text-2xl font-bold">ROYAL SWISS</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  key={link.name}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-playfair text-4xl hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-6">
              <button className="w-full py-5 bg-gold text-navy font-bold uppercase tracking-widest">
                Book Your Stay
              </button>
              <div className="flex justify-center gap-6">
                <span className="text-xs text-cream/40 uppercase tracking-widest">Lahore, Pakistan</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
