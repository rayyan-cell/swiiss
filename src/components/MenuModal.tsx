"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const mockMenu: MenuCategory[] = [
  {
    title: "Dastar Khwan (Pakistani Specialty)",
    items: [
      { name: "Mutton Nihari", price: "PKR 1,850", description: "Slow-cooked mutton shank in a rich, spicy gravy." },
      { name: "Chicken Tikka Karahi", price: "PKR 1,450", description: "Fresh chicken prepared with tomatoes, ginger, and green chilies." },
      { name: "Daal Makhni", price: "PKR 850", description: "Creamy black lentils slow-cooked overnight with butter and spices." }
    ]
  },
  {
    title: "Arigato (Pan-Asian)",
    items: [
      { name: "Dragon Roll Sushi", price: "PKR 1,250", description: "Tempura prawn, cucumber, and avocado topped with eel sauce." },
      { name: "Thai Red Curry", price: "PKR 1,650", description: "Aromatic coconut curry with bamboo shoots and basil." },
      { name: "Kung Pao Chicken", price: "PKR 1,350", description: "Stir-fried chicken with peanuts, vegetables, and chili peppers." }
    ]
  },
  {
    title: "Desserts & Beverages",
    items: [
      { name: "Shahi Tukray", price: "PKR 650", description: "Royal bread pudding with saffron, nuts, and silver leaf." },
      { name: "Swiss Chocolate Fondant", price: "PKR 850", description: "Warm chocolate cake with a molten center, served with vanilla bean ice cream." },
      { name: "Leafs & Beans Special Coffee", price: "PKR 550", description: "Signature artisanal roast prepared by our master baristas." }
    ]
  }
];

export default function MenuModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-navy/80 backdrop-blur-lg"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-cream w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-navy hover:text-gold transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-12 overflow-y-auto custom-scrollbar">
              <div className="text-center mb-16">
                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">Culinary Selection</span>
                <h2 className="text-4xl md:text-5xl font-playfair text-navy">Signature Menu</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {mockMenu.map((category) => (
                  <div key={category.title}>
                    <h3 className="font-playfair text-2xl text-navy mb-8 pb-2 border-b border-navy/10">{category.title}</h3>
                    <div className="space-y-8">
                      {category.items.map((item) => (
                        <div key={item.name} className="group">
                          <div className="flex justify-between items-baseline mb-2">
                            <h4 className="font-inter font-bold text-navy group-hover:text-gold transition-colors">{item.name}</h4>
                            <span className="text-gold font-bold text-sm">{item.price}</span>
                          </div>
                          <p className="text-navy/50 text-xs italic">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-20 pt-10 border-t border-navy/10 text-center">
                <p className="text-navy/40 text-xs italic">
                  Prices are subject to applicable taxes. Please inform your server of any allergies.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
