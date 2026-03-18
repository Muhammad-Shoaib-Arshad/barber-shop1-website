"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Team", href: "/team" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-wolf-black/60 backdrop-blur-xl border-b border-wolf-gold/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start gap-0 z-50">
          <span className="font-playfair font-bold text-2xl tracking-wider text-wolf-cream leading-none">
            MR<span className="text-wolf-gold">WOLF</span>
          </span>
          <span className="font-bebas text-wolf-gold/80 text-xs tracking-[0.25em] leading-none mt-1">Est. 2018 · Newtown</span>
        </Link>


        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-bebas text-lg tracking-wider transition-colors hover:text-wolf-gold ${
                pathname === link.href ? "text-wolf-gold" : "text-wolf-cream/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button variant="primary" size="sm" onClick={() => router.push("?booking=true", { scroll: false })}>
            Book Now
          </Button>
        </nav>


        <button
          className="md:hidden z-50 text-wolf-cream hover:text-wolf-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>


      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-wolf-black z-40 flex flex-col items-center justify-center pt-20"
          >
            <nav className="flex flex-col items-center gap-8 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-bebas text-4xl tracking-widest ${
                    pathname === link.href ? "text-wolf-gold" : "text-wolf-cream"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-8">
                <Button variant="primary" size="md" onClick={() => {
                  setIsMobileMenuOpen(false);
                  router.push("?booking=true", { scroll: false });
                }}>
                  Book Appointment
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
