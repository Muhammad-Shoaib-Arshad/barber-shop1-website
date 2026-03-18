"use client";

import { motion } from "framer-motion";

export default function BookPage() {
  return (
    <div className="pt-32 pb-24 bg-wolf-bg min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-6xl md:text-7xl text-wolf-cream font-bold mb-6">
            SECURE YOUR <span className="text-wolf-gold italic">CHAIR</span>
          </h1>
          <p className="font-sans text-xl text-wolf-cream/70 max-w-2xl mx-auto">
            Book your appointment below via Fresha. Can&apos;t find an open slot? Give the shop a call.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full bg-wolf-black border border-wolf-gray rounded-sm overflow-hidden"
          style={{ height: "800px" }}
        >
          <div className="w-full h-full flex flex-col items-center justify-center gap-6">
            <span className="font-bebas text-4xl text-wolf-gold tracking-widest">LOADING BOOKING PORTAL...</span>
            <p className="font-sans text-wolf-cream/50">Fresha iFrame Placeholder</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
