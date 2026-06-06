import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050B14] text-cream py-20 px-6 relative overflow-hidden">
      {/* Background Alps Silhouette (Simple CSS shape) */}
      <div className="absolute bottom-0 left-0 w-full h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full fill-gold">
          <path d="M0,120 L200,40 L400,100 L600,20 L800,80 L1000,30 L1200,120 Z" />
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-8 tracking-tight">ROYAL SWISS <span className="text-gold block text-[10px] tracking-[0.4em] uppercase -mt-1 font-light">Lahore</span></h3>
            <p className="text-cream/50 text-sm leading-relaxed font-inter mb-8">
              International quality meets local affinity. Experience the premier five-star luxury destination at the heart of Pakistan&apos;s culture.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-cream/10 hover:border-gold hover:text-gold transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 border border-cream/10 hover:border-gold hover:text-gold transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 border border-cream/10 hover:border-gold hover:text-gold transition-all duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-inter text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm font-inter text-cream/70">
              <li><a href="#rooms" className="hover:text-gold transition-colors">Rooms & Suites</a></li>
              <li><a href="#dining" className="hover:text-gold transition-colors">Dining Venues</a></li>
              <li><a href="#spa" className="hover:text-gold transition-colors">Inspirations Spa</a></li>
              <li><a href="#events" className="hover:text-gold transition-colors">Meetings & Events</a></li>
              <li><a href="#location" className="hover:text-gold transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-inter text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-8">Contact Us</h4>
            <ul className="space-y-6 text-sm font-inter text-cream/70">
              <li className="flex gap-4">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>Opposite Cargo Complex, Allama Iqbal International Airport, Lahore</span>
              </li>
              <li className="flex gap-4">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+92 (42) 111 000 329</span>
              </li>
              <li className="flex gap-4">
                <Mail size={18} className="text-gold shrink-0" />
                <span>reservations@royalswisslahore.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-inter text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-8">Newsletter</h4>
            <p className="text-sm text-cream/50 mb-6">Stay updated with our latest offers and luxury experiences.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold w-full"
              />
              <button className="bg-gold text-navy px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-cream transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-cream/30">
            © 2026 Royal Swiss Lahore. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-cream/30">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
