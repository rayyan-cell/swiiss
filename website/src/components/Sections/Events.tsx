"use client";

import { motion } from "framer-motion";
import { Users, Layout, Laptop, Award } from "lucide-react";

const halls = [
  {
    name: "Grand Eventives Hall",
    capacity: "Up to 2,000 Guests",
    size: "1,500 sqm",
    description: "Our premier sound-proofed modular hall, perfect for grand weddings and international conferences.",
    icon: Users
  },
  {
    name: "Meeting Suite 2 & 3",
    capacity: "25 - 60 Guests",
    size: "50-80 sqm",
    description: "Versatile spaces for corporate board meetings, training sessions, and private workshops.",
    icon: Layout
  },
  {
    name: "Aqleem Business Center",
    capacity: "Private Office",
    size: "24/7 Access",
    description: "Fully equipped business facilities with high-speed internet and administrative support.",
    icon: Laptop
  }
];

export default function Events() {
  return (
    <section id="events" className="py-32 px-6 bg-navy text-cream overflow-hidden">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Eventives venues</span>
          <h2 className="text-4xl md:text-6xl font-playfair mb-10 leading-tight">Elevated Gatherings</h2>
          <p className="text-cream/60 font-inter leading-[2] text-lg">
            From intimate boardroom discussions to grand wedding celebrations, our Eventives spaces are designed to provide the perfect backdrop for your most important moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {halls.map((hall, i) => (
            <motion.div
              key={hall.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-10 border border-cream/10 hover:border-gold transition-all duration-500 group relative"
            >
              <div className="mb-10 text-gold">
                <hall.icon size={40} strokeWidth={1} />
              </div>
              <h3 className="text-2xl font-playfair mb-4 group-hover:text-gold transition-colors">{hall.name}</h3>
              <div className="flex gap-4 mb-8 text-[10px] uppercase tracking-widest font-bold text-cream/40">
                <span>{hall.capacity}</span>
                <span className="text-gold">•</span>
                <span>{hall.size}</span>
              </div>
              <p className="text-cream/60 text-sm leading-relaxed mb-10 font-inter">
                {hall.description}
              </p>
              <button className="text-gold uppercase tracking-widest text-[10px] font-bold flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                Inquire Now <Award size={14} />
              </button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 aspect-video overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border-4 border-cream/5"
        >
          <img src="https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_1.webp" alt="Grand Hall Exterior" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
