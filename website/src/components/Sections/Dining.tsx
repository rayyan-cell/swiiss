"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MenuModal from "@/components/MenuModal";

const venues = [
  {
    name: "Dastar Khwan",
    type: "Pakistani Specialty",
    description: "Authentic local flavors featuring Biryani, Nihari, and Karahi with live cooking stations.",
    image: "https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_1.webp",
  },
  {
    name: "Arigato",
    type: "Pan-Asian",
    description: "Specializing in Sushi, Thai, and Chinese dishes prepared by master chefs.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/46/8d/1c/fruit-tart.jpg",
  },
  {
    name: "Parwaaz Roof Restaurant",
    type: "BBQ & International",
    description: "Chic rooftop venue with open BBQ kitchen and panoramic city views.",
    image: "https://swissinternationalhotels.com/wp-content/uploads/2022/02/33_1639989572.jpg",
  }
];

export default function Dining() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section id="dining" className="py-24 px-6 bg-navy text-cream">
      <MenuModal isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Culinary Excellence</span>
          <h2 className="text-4xl md:text-5xl font-playfair mb-6">A Journey of Flavours</h2>
          <p className="text-cream/60 max-w-2xl mx-auto font-inter">
            From authentic Pakistani specialties at Dastar Khwan to refined Pan-Asian cuisine at Arigato, our culinary venues offer a world of taste crafted with Swiss precision.
          </p>
        </div>

        <div className="space-y-32">
          {venues.map((venue, i) => (
            <div key={venue.name} className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-center`}>
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 aspect-video overflow-hidden"
              >
                <img src={venue.image} alt={venue.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2"
              >
                <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">{venue.type}</span>
                <h3 className="text-3xl md:text-4xl font-playfair mb-6">{venue.name}</h3>
                <p className="text-cream/70 leading-loose font-inter mb-8">
                  {venue.description}
                </p>
                <button 
                  onClick={() => setIsMenuOpen(true)}
                  className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-500 uppercase text-[10px] tracking-widest font-bold"
                >
                  View Menu
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
