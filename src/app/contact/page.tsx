"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-wolf-bg min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-6xl md:text-7xl text-wolf-cream font-bold mb-6">
            GET IN <span className="text-wolf-gold italic">TOUCH</span>
          </h1>
          <p className="font-sans text-xl text-wolf-cream/70 max-w-2xl mx-auto">
            Questions? Want to book a large group or groomsmen party? Reach out to the pack.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-wolf-black p-10 rounded-sm border border-wolf-gray"
          >
            <h2 className="font-bebas text-4xl text-wolf-gold tracking-widest mb-8">Send a pigeon</h2>
            <form className="space-y-6 form-control">
              <div className="flex flex-col gap-2">
                <label className="font-bebas text-xl text-wolf-cream tracking-wider">Name</label>
                <input type="text" className="bg-wolf-bg border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" placeholder="John Wick" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-bebas text-xl text-wolf-cream tracking-wider">Email</label>
                <input type="email" className="bg-wolf-bg border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" placeholder="jwick@continental.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-bebas text-xl text-wolf-cream tracking-wider">Message</label>
                <textarea rows={5} className="bg-wolf-bg border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" placeholder="I need a fresh fade..."></textarea>
              </div>
              <Button size="lg" variant="primary" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-12"
          >
            <div>
              <h2 className="font-bebas text-4xl text-wolf-gold tracking-widest mb-6">The Den</h2>
              <ul className="space-y-6 font-sans text-wolf-cream/80 text-lg">
                <li className="flex items-start gap-4">
                  <MapPin size={24} className="text-wolf-gold shrink-0 mt-1" />
                  <span>123 King Street,<br />Newtown, NSW 2042<br/><span className="text-sm text-wolf-gold/60 cursor-pointer hover:underline">Get Directions</span></span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={24} className="text-wolf-gold shrink-0" />
                  <span>(02) 9876 5432</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={24} className="text-wolf-gold shrink-0" />
                  <span>info@mrwolfbarber.com.au</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-bebas text-4xl text-wolf-gold tracking-widest mb-6">Trading Hours</h2>
              <ul className="space-y-3 font-sans text-wolf-cream/80 text-lg max-w-md">
                <li className="flex justify-between border-b border-wolf-gray pb-2">
                  <span>Mon - Wed</span>
                  <span>9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-wolf-gray pb-2 text-wolf-cream">
                  <span>Thursday</span>
                  <span>9:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-wolf-gray pb-2 text-wolf-cream">
                  <span>Friday</span>
                  <span>9:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-wolf-gray pb-2">
                  <span>Saturday</span>
                  <span>8:00 AM - 5:00 PM</span>
                </li>
                <li className="flex justify-between text-wolf-cream/40">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
            
            <div className="w-full h-64 bg-wolf-black border border-wolf-gray rounded-sm overflow-hidden flex items-center justify-center relative group">
              <span className="font-bebas text-wolf-gold z-10 text-2xl tracking-widest group-hover:scale-110 transition-transform">Interactive Map Placeholder</span>
              <div className="absolute inset-0 bg-wolf-bg/50 group-hover:bg-wolf-bg/80 transition-colors" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
