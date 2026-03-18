"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-wolf-bg min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-wolf-black z-0">
          <div className="absolute inset-0 bg-wolf-black/70 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80"
            alt="Barbershop Tools"
            fill
            className="object-cover opacity-50 grayscale"
            priority
          />
        </div>
        <div className="relative z-20 container mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-6xl md:text-8xl text-wolf-cream font-bold mb-6 tracking-tight"
          >
            OUR <span className="text-wolf-gold italic">STORY</span>
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 relative z-30 bg-wolf-bg -mt-10 rounded-t-[3rem] border-t border-wolf-gray">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-invert prose-lg max-w-none font-sans text-wolf-cream/80"
            >
              <h2 className="font-bebas text-4xl text-wolf-gold tracking-widest mb-6">Born in Newtown</h2>
              <p>
                Mr Wolf Barber Shop isn&apos;t just a place to get a haircut. It was founded in 2018 with a simple mission: to preserve the authentic, masculine ritual of the traditional barbershop, whilst injecting the vibrant, rebellious energy of Newtown.
              </p>
              <p>
                We believe that grooming is self-care. It&apos;s about stepping out of the chaos of the city, sitting in a leather chair, enjoying a cold craft beer, and letting masters of their trade take care of you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative h-80 rounded-sm overflow-hidden"
              >
                <Image src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80" alt="Meet the Team" fill className="object-cover grayscale hover:grayscale-0 transition-duration-500" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col justify-center"
              >
                <h3 className="font-bebas text-3xl text-wolf-cream tracking-widest mb-4">Meet Benson</h3>
                <p className="font-sans text-wolf-cream/80 mb-4">
                  The real boss of the shop. Benson is our resident Staffy cross, known for aggressively demanding belly rubs and sleeping through the buzz of clippers.
                </p>
                <p className="font-sans text-wolf-cream/80">
                  Shop is completely dog-friendly. Bring your best mate.
                </p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-wolf-black p-10 rounded-sm border border-wolf-gray text-center"
            >
              <h3 className="font-bebas text-3xl text-wolf-gold tracking-widest mb-4">The Fridge is Always Stocked</h3>
              <p className="font-sans text-wolf-cream/80 mx-auto max-w-2xl">
                Every service includes a complimentary beverage. Choose from a selection of local craft beers, premium whiskey, or a freshly brewed specialty coffee.
              </p>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
