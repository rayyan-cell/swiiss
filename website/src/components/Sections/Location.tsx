"use client";

import { motion } from "framer-motion";
import { MapPin, Plane, Car } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-cream">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="h-[500px] relative overflow-hidden flex items-center justify-center border-4 border-navy/5"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.551737402663!2d74.3986043!3d31.5090153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919050029b3571d%3A0xc5400936353d9f1d!2sRoyal%20Swiss%20Lahore!5e0!3m2!1sen!2s!4v1717650000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
            ></iframe>
            
            {/* Map Overlay for branding */}
            <div className="absolute top-6 left-6 p-4 bg-navy text-cream z-10 hidden md:block">
              <h3 className="text-xl font-playfair mb-1">0.5 KM</h3>
              <p className="text-gold uppercase tracking-[0.4em] text-[8px] font-bold">To Airport</p>
            </div>
          </motion.div>

          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Location Advantage</span>
            <h2 className="text-4xl md:text-5xl font-playfair text-navy mb-8 leading-tight">
              Perfectly Positioned for Business & Transit
            </h2>
            <p className="text-navy/70 leading-loose mb-10 font-inter">
              Royal Swiss Lahore is the only international 5-star hotel located at the doorstep of Allama Iqbal International Airport. Whether you&apos;re here for a quick transit or an extended business stay, our location offers unparalleled convenience.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-navy/5 text-navy">
                  <Plane size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-xl mb-1">Complimentary Shuttle</h4>
                  <p className="text-navy/60 text-sm">24/7 dedicated luxury transfer to and from the airport terminal.</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-3 bg-navy/5 text-navy">
                  <Car size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-xl mb-1">City Connectivity</h4>
                  <p className="text-navy/60 text-sm">A short 15-minute drive to Lahore&apos;s main business and shopping districts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
