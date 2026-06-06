"use client";

import { motion } from "framer-motion";

const treatments = [
  { name: "Full Body Massage", duration: "60/90 min", price: "PKR 8,500+" },
  { name: "Rejuvenating Facial", duration: "60 min", price: "PKR 6,500" },
  { name: "Body Scrub & Wrap", duration: "75 min", price: "PKR 9,000" },
  { name: "Swiss Signature Therapy", duration: "120 min", price: "PKR 15,000" }
];

export default function Spa() {
  return (
    <section id="spa" className="py-32 px-6 relative overflow-hidden bg-cream">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Inspirations Spa</span>
            <h2 className="text-4xl md:text-5xl font-playfair text-navy mb-10">A Sanctuary for the Senses</h2>
            <p className="text-navy/60 font-inter leading-[2] mb-12">
              Retreat into a world of tranquility at our signature Inspirations Spa. From rejuvenating Swiss therapies to our rooftop pool, every moment is designed to restore your harmony. Our expert therapists combine traditional techniques with modern luxury to provide a truly transformative experience.
            </p>
            
            <div className="space-y-6">
              {treatments.map((treatment) => (
                <div key={treatment.name} className="flex justify-between items-center py-4 border-b border-navy/10 group cursor-default">
                  <div>
                    <h4 className="font-playfair text-xl text-navy group-hover:text-gold transition-colors">{treatment.name}</h4>
                    <span className="text-[10px] text-navy/40 uppercase tracking-widest">{treatment.duration}</span>
                  </div>
                  <span className="text-navy font-bold">{treatment.price}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="aspect-[3/4] overflow-hidden">
                <img src="https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_2.webp" alt="Spa Treatment" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="aspect-square overflow-hidden bg-navy flex items-center justify-center p-8 text-center">
                <p className="text-gold font-playfair text-lg italic">"The ultimate escape from the city hustle."</p>
              </div>
            </div>
            <div className="space-y-4 mt-12">
              <div className="aspect-square overflow-hidden">
                <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/24/fc/8b/lobby.jpg" alt="Pool Area" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[3/4] overflow-hidden">
                <img src="https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_5.webp" alt="Wellness Suite" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
