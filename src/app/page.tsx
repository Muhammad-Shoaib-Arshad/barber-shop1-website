"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, Scissors } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="flex flex-col min-h-screen">
      {/* ======================== HERO ======================== */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        
        {/* Real Shop Interior Photo - full bleed background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/shop-interior.png"
            alt="Mr Wolf Barber Shop Interior"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Multi-layer gradient for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-wolf-black via-wolf-black/85 to-wolf-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-wolf-black/60 via-transparent to-wolf-black/30" />
        </div>

        {/* Decorative gold vertical line */}
        <div className="absolute left-[55%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-wolf-gold/40 to-transparent hidden lg:block z-10" />

        <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center pt-24">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="font-playfair font-bold text-wolf-cream mb-6 leading-[0.88] text-4xl sm:text-5xl md:text-6xl lg:text-7xl 2xl:text-[8rem]"
            >
              CRAFTED<br />
              FOR<br />
              <span className="text-wolf-gold italic font-light drop-shadow-[0_0_25px_rgba(186,155,94,0.5)]">GENTLEMEN</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="font-sans text-xl text-wolf-cream/70 max-w-md mb-12 font-light leading-relaxed"
            >
              Step inside Newtown&apos;s most iconic shop. Where vintage craft meets modern precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Button size="lg" variant="primary" onClick={() => router.push("?booking=true", { scroll: false })} className="text-lg px-10 h-14 shadow-[0_0_35px_rgba(186,155,94,0.45)] hover:shadow-[0_0_55px_rgba(186,155,94,0.65)] transition-all duration-300 tracking-wider">
                Reserve Your Chair
              </Button>
              <button
                onClick={() => router.push('/services')}
                className="font-bebas text-wolf-cream/70 text-xl tracking-[0.2em] hover:text-wolf-gold uppercase transition-all duration-300 border-b border-transparent hover:border-wolf-gold pb-1 w-fit"
              >
                Explore Services
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right half: visible shop interior highlight with subtle glass badge */}
        <div className="absolute right-0 top-0 bottom-0 w-[45%] z-10 hidden lg:flex flex-col items-end justify-end p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-wolf-black/50 backdrop-blur-2xl border border-wolf-gold/25 p-6 max-w-xs shadow-[0_0_60px_rgba(0,0,0,0.6)]"
          >
            <p className="font-bebas text-wolf-gold text-4xl tracking-widest mb-1">4.9★</p>
            <p className="font-sans text-wolf-cream/80 text-sm">Over 500+ five-star reviews</p>
            <div className="mt-4 pt-4 border-t border-wolf-gold/20">
              <p className="font-playfair text-wolf-cream/70 italic text-sm">&quot;Best barber shop in Sydney&quot;</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar - Glassmorphism */}
      <section className="relative z-30 -mt-1">
        <div className="bg-wolf-black/60 backdrop-blur-2xl border-y border-wolf-gold/10">
          <div className="container mx-auto px-6 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 text-center divide-y md:divide-y-0 md:divide-x divide-wolf-gold/10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="px-8 py-6 md:py-0 flex flex-col items-center gap-3"
              >
                <div className="flex text-wolf-gold drop-shadow-[0_0_8px_rgba(186,155,94,0.5)]">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={22} />)}
                </div>
                <p className="font-bebas text-3xl tracking-widest text-wolf-cream">4.9 / 5</p>
                <span className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest">500+ Google Reviews</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="px-8 py-6 md:py-0 flex flex-col items-center gap-3"
              >
                <ShieldCheck className="text-wolf-gold drop-shadow-[0_0_8px_rgba(186,155,94,0.5)]" size={36} />
                <p className="font-bebas text-3xl tracking-widest text-wolf-cream">Master Barbers</p>
                <span className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest">Decades of combined experience</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="px-8 py-6 md:py-0 flex flex-col items-center gap-3"
              >
                <Scissors className="text-wolf-gold drop-shadow-[0_0_8px_rgba(186,155,94,0.5)]" size={36} />
                <p className="font-bebas text-3xl tracking-widest text-wolf-cream">Precision Cuts</p>
                <span className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest">Tailored to your unique style</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Glassmorphism Split */}
      <section className="py-28 bg-wolf-bg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-wolf-gold/5 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-stretch gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative h-[600px] w-full overflow-hidden group"
            >
              <Image 
                src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80"
                alt="Barbershop culture"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[2000ms] scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-wolf-bg via-transparent to-transparent z-10" />
              <div className="absolute bottom-8 left-8 z-20">
                <span className="font-bebas text-6xl text-wolf-gold/20 leading-none">Since<br/>2018</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 flex flex-col justify-center bg-wolf-black/30 backdrop-blur-xl border border-wolf-gold/15 p-10 md:p-16 relative overflow-hidden"
            >
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-wolf-gold/10 rounded-full blur-[80px] pointer-events-none" />
              <h3 className="font-bebas text-wolf-gold tracking-widest text-xl mb-4">The Wolf Pack</h3>
              <h2 className="font-playfair text-5xl md:text-6xl text-wolf-cream font-bold mb-8 leading-tight">MORE THAN<br/>JUST A <span className="italic text-wolf-gold font-light">CUT</span></h2>
              <p className="font-sans text-lg text-wolf-cream/70 mb-5 leading-relaxed">
                Located in the vibrant heart of Newtown, Mr Wolf Barber Shop is your sanctuary. We believe in the timeless art of barbering mixed with modern flair.
              </p>
              <p className="font-sans text-lg text-wolf-cream/70 mb-10 leading-relaxed">
                Grab an ice-cold beer on the house, say hi to our shop dog, and relax. Here, conversations flow as smoothly as our fades.
              </p>
              <Button size="lg" variant="outline" className="border-wolf-gold text-wolf-gold hover:bg-wolf-gold hover:text-wolf-black shadow-[0_0_20px_rgba(186,155,94,0.2)] hover:shadow-[0_0_30px_rgba(186,155,94,0.4)] transition-all w-fit" onClick={() => router.push('/about')}>
                Our Story
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview - Editorial Layout */}
      <section className="py-24 bg-wolf-black border-y border-wolf-gray relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-wolf-bg/50 skew-x-12 translate-x-32" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="w-full lg:w-1/2">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-playfair text-5xl md:text-6xl text-wolf-cream font-bold mb-4"
              >
                SIGNATURE <span className="text-wolf-gold italic">SERVICES</span>
              </motion.h2>
              <p className="font-sans text-wolf-cream/60 max-w-md mb-12">
                Every service is an experience. Engineered with precision and executed with mastery.
              </p>

              <div className="space-y-8">
                {[
                  { title: "The Wolf Classic", price: "$55", desc: "Signature tailored haircut, neck shave, and premium styling." },
                  { title: "The Alpha Beard", price: "$40", desc: "Beard sculpt, hot towel treatment, straight razor lineup." },
                  { title: "Skin Fade", price: "$60", desc: "Zero fade with foils or razor, expertly blended." },
                ].map((service, idx) => (
                  <motion.div 
                    key={service.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group border-b border-wolf-gray/30 pb-6 hover:border-wolf-gold transition-colors"
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-bebas text-3xl text-wolf-cream tracking-wider group-hover:text-wolf-gold transition-colors">{service.title}</h4>
                      <span className="font-playfair text-2xl text-wolf-gold font-bold">{service.price}</span>
                    </div>
                    <p className="font-sans text-wolf-cream/50 group-hover:text-wolf-cream/80 transition-colors">{service.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12">
                <Button size="lg" variant="outline" className="border-wolf-gold text-wolf-gold hover:bg-wolf-gold hover:text-wolf-black" onClick={() => router.push('/services')}>
                  View Full Editorial Menu
                </Button>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 h-[750px] relative rounded-sm overflow-hidden"
            >
              <Image 
                src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80"
                alt="Signature Barber Service"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-[2000ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wolf-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 border-l-[3px] border-wolf-gold pl-6">
                 <p className="font-playfair text-3xl italic text-wolf-cream">"Perfection isn't a goal.<br/>It's our standard."</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Team Preview - High-End Profiles */}
      <section className="py-24 bg-wolf-bg border-b border-wolf-gray relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-wolf-gray/30 pb-8">
            <div>
              <h3 className="font-bebas text-wolf-gold tracking-widest text-xl mb-4">The Talent</h3>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-playfair text-5xl md:text-7xl text-wolf-cream font-bold mb-4"
              >
                MEET THE <span className="text-wolf-gold italic font-light">MASTERS</span>
              </motion.h2>
              <p className="font-sans text-wolf-cream/60 max-w-xl text-lg">
                Our barbers are craftsmen dedicated to the art of grooming. Book your preferred specialist.
              </p>
            </div>
            <div className="mt-8 md:mt-0">
              <Button variant="outline" className="border-wolf-gray text-wolf-cream hover:border-wolf-gold hover:text-wolf-gold transition-colors" onClick={() => router.push('/team')}>
                View All Barbers
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { id: 1, name: "MARCUS", role: "Master Barber", img: "1537225228614-56cc3556d7ed" },
              { id: 2, name: "LEO", role: "Senior Barber", img: "1507003211169-0a1dd7228f2d" },
              { id: 3, name: "JAMES", role: "Barber", img: "1472099645785-5658abf4ff4e" }
            ].map((barber, index) => (
              <motion.div 
                key={barber.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group cursor-pointer flex flex-col items-center text-center"
              >
                <div className="relative h-[480px] w-full mb-6 overflow-hidden">
                  <div className="absolute inset-0 border border-wolf-gray/50 z-20 pointer-events-none group-hover:border-wolf-gold transition-colors duration-500 m-4" />
                  <Image 
                    src={`https://images.unsplash.com/photo-${barber.img}?auto=format&fit=crop&q=80&w=600&h=800`}
                    alt={barber.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-wolf-black/40 group-hover:bg-transparent transition-colors duration-700 z-10" />
                </div>
                
                <h3 className="font-playfair text-3xl text-wolf-cream mb-1">{barber.name}</h3>
                <p className="font-bebas text-wolf-gold tracking-widest text-lg mb-6">{barber.role}</p>
                
                <Button variant="outline" size="sm" onClick={() => router.push("?booking=true", { scroll: false })} className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 border-wolf-gold text-wolf-gold hover:bg-wolf-gold hover:text-wolf-black px-8">
                  Book {barber.name}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview - Asymmetric Masonry */}
      <section className="py-28 bg-wolf-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(186,155,94,0.04)_0%,_transparent_70%)] pointer-events-none" />
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-14"
          >
            <div>
              <h3 className="font-bebas text-wolf-gold tracking-widest text-xl mb-3">@mrwolfbarbershop</h3>
              <h2 className="font-playfair text-5xl md:text-6xl text-wolf-cream font-bold">
                THE <span className="text-wolf-gold italic drop-shadow-[0_0_12px_rgba(186,155,94,0.4)]">GALLERY</span>
              </h2>
            </div>
            <button onClick={() => router.push('/gallery')} className="font-bebas text-wolf-cream/50 tracking-widest hover:text-wolf-gold transition-colors mt-6 md:mt-0 text-xl hidden md:block">
              View All Work
            </button>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 1, img: "1559599101-f09722fb4948", tall: true },
              { id: 2, img: "1605497788044-5a32c7078486", tall: false },
              { id: 3, img: "1522337360788-8b13dee7a37e", tall: false },
              { id: 4, img: "1581382575275-97901c2635b7", tall: true },
            ].map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative w-full overflow-hidden group cursor-pointer ${item.tall ? 'row-span-2 aspect-[3/4]' : 'aspect-square'}`}
              >
                <Image 
                  src={`https://images.unsplash.com/photo-${item.img}?auto=format&fit=crop&q=80&w=600`}
                  alt="Gallery"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] scale-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-wolf-black/30 group-hover:bg-wolf-black/0 transition-colors duration-700" />
                <div className="absolute inset-0 border border-wolf-gold/0 group-hover:border-wolf-gold/30 transition-colors duration-500 m-3" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Dark Cinematic */}
      <section className="py-36 bg-wolf-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,_rgba(186,155,94,0.15)_0%,_transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[2px] bg-gradient-to-r from-transparent via-wolf-gold/50 to-transparent" />
        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="font-bebas text-wolf-gold tracking-[0.4em] text-xl mb-6">Your Chair is Waiting</h3>
            <h2 className="font-playfair text-6xl md:text-8xl lg:text-9xl text-wolf-cream font-bold leading-[0.9]">
              BOOK YOUR<br/><span className="italic text-wolf-gold font-light drop-shadow-[0_0_20px_rgba(186,155,94,0.4)]">SESSION</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-sans text-lg text-wolf-cream/60 max-w-md mb-14 font-light"
          >
            Appointments recommended. Walk-ins welcome when chairs are available.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" onClick={() => router.push("?booking=true", { scroll: false })} className="bg-wolf-gold text-wolf-black hover:bg-wolf-cream px-16 h-16 text-xl font-bold border-none shadow-[0_0_40px_rgba(186,155,94,0.35)] hover:shadow-[0_0_60px_rgba(186,155,94,0.6)] transition-all duration-300">
              Reserve Your Chair Now
            </Button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
