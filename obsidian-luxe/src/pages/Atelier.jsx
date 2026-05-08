import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Atelier = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);

  return (
    <div className="min-h-screen bg-black text-white pt-24 overflow-hidden">
      {/* Intro */}
      <section className="px-6 py-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-amber-500 font-medium tracking-[0.4em] uppercase text-xs mb-4 block">The Inner Sanctum</span>
          <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-8">The Craft of <br /><span className="italic">Silence</span></h1>
          <p className="text-zinc-500 text-lg leading-relaxed max-w-lg">
            At Obsidian Luxe, we don't just manufacture; we manifest. Our atelier is a place where time slows down, and precision is measured in heartbeats.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div 
            style={{ y: y1 }}
            className="w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/5"
          >
            <img 
              src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2070&auto=format&fit=crop" 
              alt="Hands of Craft" 
              className="w-full h-full object-cover grayscale brightness-50"
            />
          </motion.div>
          <motion.div 
            style={{ y: y2 }}
            className="absolute -bottom-20 -left-20 w-64 aspect-square rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl hidden lg:block"
          >
            <img 
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2069&auto=format&fit=crop" 
              alt="Detail" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Process Grid */}
      <section className="py-40 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-serif mb-20 text-center">The Three Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Selection",
                desc: "Only 0.01% of the world's stones meet our criteria for clarity, fire, and soul.",
                img: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?q=80&w=2070&auto=format&fit=crop"
              },
              {
                title: "Evolution",
                desc: "Months of design iterations before a single cut is made, ensuring perfect balance.",
                img: "https://images.unsplash.com/photo-1611085583191-a3b1a308c021?q=80&w=2070&auto=format&fit=crop"
              },
              {
                title: "Assembly",
                desc: "Housed in our Geneva vault, where the climate is controlled to the second decimal.",
                img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="group"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-8 border border-white/5 relative">
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-transparent transition-all duration-500 z-10" />
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all duration-700" />
                </div>
                <h3 className="text-2xl font-serif mb-4 text-amber-500">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Width Visual */}
      <section className="relative h-screen overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
            alt="Atelier View" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </motion.div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-serif mb-8 max-w-4xl"
          >
            Where Art Meets Eternity
          </motion.h2>
          <p className="text-zinc-400 max-w-xl text-lg mb-12">
            Every piece that leaves our doors carries the signature of an artist who gave it life.
          </p>
          <button className="px-10 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all uppercase tracking-[0.2em] text-sm">
            Request Private Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Atelier;
