"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1559599101-f09722fb4948",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
  "https://images.unsplash.com/photo-1581382575275-97901c2635b7",
  "https://images.unsplash.com/photo-1583864697784-a0efc8379f70",
  "https://images.unsplash.com/photo-1504257432389-52343af06ae3",
];

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 bg-wolf-bg min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-6xl md:text-7xl text-wolf-cream font-bold mb-6">
            THE <span className="text-wolf-gold italic">GALLERY</span>
          </h1>
          <p className="font-sans text-xl text-wolf-cream/70 max-w-2xl mx-auto">
            A look inside Mr Wolf Barber Shop and the cuts we are producing every day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {images.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="relative aspect-square w-full overflow-hidden rounded-sm group cursor-pointer"
            >
              <Image 
                src={`${src}?auto=format&fit=crop&q=80&w=600&h=600`}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-duration-700 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-wolf-gold/0 group-hover:bg-wolf-gold/20 transition-colors duration-500 mix-blend-overlay" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
