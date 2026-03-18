"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

const team = [
  {
    name: "MARCUS",
    role: "Founder / Master Barber",
    bio: "With over 15 years slicing and shaping in London and Sydney, Marcus brings severe precision to every cut.",
    img: "1"
  },
  {
    name: "LEO",
    role: "Senior Barber",
    bio: "Specializing in skin fades and modern textures, Leo is the architect of fresh looks.",
    img: "2"
  },
  {
    name: "JULIAN",
    role: "Barber / Beard Specialist",
    bio: "Julian treats every beard like a bonsai tree. Total control, absolute perfection.",
    img: "3"
  },
  {
    name: "DANNY",
    role: "Barber",
    bio: "The newest addition to the pack, Danny brings a sharp eye for classic, timeless gentleman's cuts.",
    img: "4"
  }
];

export default function TeamPage() {
  const router = useRouter();
  
  return (
    <div className="pt-32 pb-24 bg-wolf-bg min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-6xl md:text-7xl text-wolf-cream font-bold mb-6">
            THE <span className="text-wolf-gold italic">MASTERS</span>
          </h1>
          <p className="font-sans text-xl text-wolf-cream/70 max-w-2xl mx-auto">
            Meet the craftsmen who will elevate your style.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="group flex flex-col md:flex-row gap-6 bg-wolf-black p-6 rounded-sm border border-wolf-gray hover:border-wolf-gold/50 transition-colors"
            >
              <div className="relative w-full md:w-48 h-64 md:h-auto rounded-sm overflow-hidden shrink-0">
                <Image 
                  src={`https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&q=80&w=600&h=800&sig=${member.img}`}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="flex flex-col flex-1 justify-center py-2">
                <h3 className="font-bebas text-4xl text-wolf-cream tracking-wider mb-1">{member.name}</h3>
                <p className="font-sans text-wolf-gold font-medium mb-4">{member.role}</p>
                <p className="font-sans text-wolf-cream/70 leading-relaxed mb-6 flex-1">
                  {member.bio}
                </p>
                <Button variant="outline" size="sm" onClick={() => router.push(`?booking=true&barber=${member.name.toLowerCase()}`, { scroll: false })} className="w-fit">
                  Book {member.name}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
