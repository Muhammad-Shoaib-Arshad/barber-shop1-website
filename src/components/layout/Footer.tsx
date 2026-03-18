import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-wolf-gray border-t border-wolf-black relative overflow-hidden">
      <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-playfair font-bold text-3xl tracking-wider text-wolf-cream">
                MR<span className="text-wolf-gold">WOLF</span>
              </span>
            </Link>
            <p className="text-wolf-cream/70 font-sans mb-6">
              Premium grooming, cold beer, and great conversations. The finest barbershop experience in Newtown, Sydney.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-wolf-black flex items-center justify-center text-wolf-cream hover:bg-wolf-gold hover:text-wolf-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-wolf-black flex items-center justify-center text-wolf-cream hover:bg-wolf-gold hover:text-wolf-black transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          
          <div>
            <h4 className="font-bebas text-2xl text-wolf-gold mb-6 tracking-wider">Navigation</h4>
            <ul className="space-y-3 font-sans">
              {["Services", "Team", "About", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-wolf-cream/70 hover:text-wolf-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h4 className="font-bebas text-2xl text-wolf-gold mb-6 tracking-wider">Contact</h4>
            <ul className="space-y-4 font-sans text-wolf-cream/70">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-wolf-gold shrink-0 mt-1" />
                <span>123 King Street,<br />Newtown, NSW 2042</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-wolf-gold shrink-0" />
                <span>(02) 9876 5432</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-wolf-gold shrink-0" />
                <span>info@mrwolfbarber.com.au</span>
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="font-bebas text-2xl text-wolf-gold mb-6 tracking-wider">Hours</h4>
            <ul className="space-y-2 font-sans text-wolf-cream/70">
              <li className="flex justify-between">
                <span>Mon - Wed</span>
                <span>9am - 7pm</span>
              </li>
              <li className="flex justify-between text-wolf-cream">
                <span>Thursday</span>
                <span>9am - 9pm</span>
              </li>
              <li className="flex justify-between text-wolf-cream">
                <span>Friday</span>
                <span>9am - 9pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8am - 5pm</span>
              </li>
              <li className="flex justify-between text-wolf-cream/40">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-wolf-black mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-wolf-cream/50 text-sm font-sans">
          <p>&copy; {new Date().getFullYear()} Mr Wolf Barber Shop. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-wolf-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-wolf-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
