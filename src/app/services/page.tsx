"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const categories = [
  {
    name: "Haircuts & Styling",
    items: [
      { name: "The Wolf Classic", price: "$55", desc: "Signature tailored haircut, neck shave, and premium styling." },
      { name: "Skin Fade", price: "$60", desc: "Zero fade with foils or razor, expertly blended." },
      { name: "Scissor Cut", price: "$65", desc: "All-over scissor work for a longer, textured finish." },
      { name: "Buzz Cut", price: "$30", desc: "Simple one-grade clipper cut all over, edged up." },
    ]
  },
  {
    name: "Beards & Shaves",
    items: [
      { name: "The Alpha Beard", price: "$40", desc: "Beard sculpt, hot towel treatment, straight razor lineup, and beard oil." },
      { name: "Beard Trim", price: "$25", desc: "Quick tidy up with clippers and scissors." },
      { name: "Traditional Wet Shave", price: "$50", desc: "Full face hot towel straight razor shave. The ultimate relaxation." },
    ]
  },
  {
    name: "The Rituals (Combos)",
    items: [
      { name: "The Full Ritual", price: "$90", desc: "Haircut and Alpha Beard combo. The ultimate grooming package." },
      { name: "Fade & Beard", price: "$95", desc: "Skin fade combined with the Alpha Beard sculpt." },
    ]
  }
];

export default function ServicesPage() {
  const router = useRouter();

  return (
    <div className="pt-32 pb-24 bg-wolf-bg min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-6xl md:text-7xl text-wolf-cream font-bold mb-6">
            OUR <span className="text-wolf-gold italic">MENU</span>
          </h1>
          <p className="font-sans text-xl text-wolf-cream/70 max-w-2xl mx-auto">
            Traditional techniques. Modern execution. Prices are subject to change based on custom requirements.
          </p>
        </motion.div>

        <div className="space-y-16">
          {categories.map((category, catIdx) => (
            <motion.div 
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1 + 0.2 }}
            >
              <h2 className="font-bebas text-4xl text-wolf-gold tracking-widest mb-8 border-b border-wolf-gray pb-4">
                {category.name}
              </h2>
              <div className="space-y-8">
                {category.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-bebas text-2xl text-wolf-cream tracking-wider group-hover:text-wolf-gold transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex-1 mx-4 border-b border-dotted border-wolf-gray relative top-[-6px]" />
                      <span className="font-playfair text-xl text-wolf-gold font-bold">{item.price}</span>
                    </div>
                    <p className="font-sans text-wolf-cream/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center bg-wolf-black p-12 rounded-sm border border-wolf-gray"
        >
          <h3 className="font-playfair text-3xl text-wolf-cream mb-4">Ready for an upgrade?</h3>
          <p className="font-sans text-wolf-cream/60 mb-8 max-w-lg mx-auto">
            If you are unsure which service to book, select the Wolf Classic and we can consult upon arrival.
          </p>
          <Button size="lg" variant="primary" onClick={() => router.push("?booking=true", { scroll: false })}>
            Book Now
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
