import Navbar from "@/components/Navbar";
import Hero from "@/components/Sections/Hero";
import AlpsBackground from "@/components/Three/AlpsBackground";
import Rooms from "@/components/Sections/Rooms";
import Dining from "@/components/Sections/Dining";
import Spa from "@/components/Sections/Spa";
import Events from "@/components/Sections/Events";
import Location from "@/components/Sections/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <AlpsBackground />
      
      <div className="relative z-10">
        <Hero />
        
        {/* About Section */}
        <section id="about" className="py-32 px-6 bg-white/60 backdrop-blur-md">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Swiss Heritage • Lahore Soul</span>
                <h2 className="text-4xl md:text-6xl font-playfair text-navy mb-10 leading-[1.1]">
                  Where International Quality Meets Local Affinity
                </h2>
                <p className="text-navy/70 leading-[2] mb-10 font-inter text-lg">
                  Royal Swiss Lahore stands as a beacon of luxury at the gateway of Pakistan. We combine the world-renowned precision of Swiss hospitality with the vibrant warmth of Lahore&apos;s cultural heart, creating an atmosphere that is both globally sophisticated and locally rooted.
                </p>
                <div className="grid grid-cols-2 gap-12 mb-12">
                  <div className="space-y-2">
                    <span className="block text-4xl font-playfair text-navy">310</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-navy/40 font-bold">Luxury Sanctuaries</span>
                  </div>
                  <div className="space-y-2">
                    <span className="block text-4xl font-playfair text-navy">0.5km</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-navy/40 font-bold">From LHE Airport</span>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-6">
                  <button className="px-10 py-4 bg-navy text-cream uppercase text-[10px] tracking-widest font-bold hover:bg-gold transition-colors duration-500">
                    Discover Our Story
                  </button>
                  <a 
                    href="https://royalswisslahore.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-10 py-4 border border-navy text-navy uppercase text-[10px] tracking-widest font-bold hover:bg-navy hover:text-cream transition-all duration-500 text-center"
                  >
                    Book Your Stay
                  </a>
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src="https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_1.webp" 
                    alt="Royal Swiss Lahore Exterior" 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-12 -left-12 w-2/3 aspect-square border-[12px] border-cream shadow-2xl overflow-hidden hidden md:block">
                  <img 
                    src="https://swissinternationalhotels.com/wp-content/uploads/2022/02/Royal_Swiss_Lahore_2.webp" 
                    alt="Luxury Lobby" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative Element */}
                <div className="absolute -top-6 -right-6 w-24 h-24 border border-gold/30 hidden lg:block" />
              </div>
            </div>
          </div>
        </section>

        <Rooms />
        
        <Spa />

        <Dining />
        
        <Events />
        
        <Location />

        <Footer />
      </div>
    </main>
  );
}
