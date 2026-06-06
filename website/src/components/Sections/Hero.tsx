"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block text-gold font-inter tracking-[0.3em] uppercase text-sm mb-4"
        >
          International Quality • Local Affinity
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-playfair text-navy mb-8 leading-tight"
        >
          Royal Swiss <br /> <span className="text-gold">Lahore</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-navy/70 text-lg md:text-xl font-inter mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Experience the epitome of Swiss hospitality at Lahore&apos;s premier five-star international hotel, steps away from Allama Iqbal International Airport.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <a 
            href="https://royalswisslahore.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-4 bg-navy text-cream font-inter font-semibold rounded-none hover:bg-gold transition-colors duration-500 group flex items-center gap-2"
          >
            BOOK YOUR STAY
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border border-navy text-navy font-inter font-semibold rounded-none hover:bg-navy hover:text-cream transition-all duration-500"
          >
            EXPLORE THE HOTEL
          </button>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-navy/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gold"
          />
        </div>
        <span className="text-[10px] text-navy/40 tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
