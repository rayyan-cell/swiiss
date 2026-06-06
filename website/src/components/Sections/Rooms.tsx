"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const rooms = [
  {
    name: "Deluxe Room",
    description: "Elegant space with premium bedding and city views.",
    image: "https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_4.webp",
    size: "32 sqm",
  },
  {
    name: "Executive Suite",
    description: "Spacious luxury with separate living area and exclusive lounge access.",
    image: "https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_5.webp",
    size: "64 sqm",
  },
  {
    name: "Presidential Suite",
    description: "The pinnacle of luxury with multiple rooms and panoramic views.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/25/5b/13/royal-swiss-lahore-airport.jpg",
    size: "128 sqm",
  }
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Accommodation</span>
            <h2 className="text-4xl md:text-5xl font-playfair text-navy">Refined Sanctuary</h2>
          </div>
          <button className="text-navy uppercase tracking-widest text-xs font-bold flex items-center gap-2 hover:text-gold transition-colors">
            View All Rooms <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room, i) => (
            <motion.div 
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-playfair text-navy mb-2">{room.name}</h3>
              <p className="text-navy/60 text-sm font-inter mb-4">{room.description}</p>
              <span className="text-[10px] uppercase tracking-widest text-gold font-bold">{room.size}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
