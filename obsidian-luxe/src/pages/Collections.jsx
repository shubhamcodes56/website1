import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';

const Collections = () => {
  const collections = [
    {
      id: 'obsidian',
      title: "The Obsidian Series",
      tag: "Pure Void",
      description: "Our signature series. Hand-polished volcanic glass integrated with aerospace-grade titanium.",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
      count: 12
    },
    {
      id: 'aether',
      title: "Aetheris Couture",
      tag: "Technical Silk",
      description: "Wearable architecture. Garments designed to defy the elements while maintaining absolute silence.",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1974&auto=format&fit=crop",
      count: 8
    },
    {
      id: 'stellar',
      title: "Stellar Jewelry",
      tag: "Celestial",
      description: "Artifacts inspired by the cosmos. Rare minerals and geometric precision.",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
      count: 15
    },
    {
      id: 'heritage',
      title: "The Heritage Series",
      tag: "Legacy",
      description: "Reimagined classics from our century-old archives. Where history meets future tech.",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2070&auto=format&fit=crop",
      count: 24
    },
    {
      id: 'zenith',
      title: "The Zenith Archetypes",
      tag: "Peak Evolution",
      description: "One-of-one artifacts that push the boundaries of physics and material science. For the pioneers of the future.",
      image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop",
      count: 3
    },
    {
      id: 'atelier',
      title: "The Atelier Reserve",
      tag: "Private Client",
      description: "Bespoke creations commissioned by our most distinguished patrons. A dialogue in pure luxury.",
      image: "https://images.unsplash.com/photo-1511405946472-a37e3b5ccd47?q=80&w=2070&auto=format&fit=crop",
      count: 5
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <div className="flex items-center gap-4 text-amber-500 mb-6">
            <Layers size={16} />
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Curation</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif tracking-tighter mb-8">The Collections</h1>
          <p className="text-zinc-500 text-xl max-w-2xl font-light">
            Each collection is a chapter in our narrative, exploring the dialogue between nature's raw power and human precision.
          </p>
        </div>

        <div className="space-y-32">
          {collections.map((col, idx) => (
            <motion.div 
              key={col.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-20 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 group cursor-pointer relative overflow-hidden rounded-[3rem] border border-white/5 bg-zinc-900 aspect-[16/9]">
                <img 
                  src={`${col.image}&w=1000&q=75`} 
                  alt={col.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-12 left-12">
                  <span className="text-amber-500 text-[10px] uppercase tracking-[0.4em] font-bold block mb-2">{col.tag}</span>
                  <h3 className="text-4xl font-serif">{col.title}</h3>
                </div>
              </div>

              <div className="flex-1 space-y-8">
                <div className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] font-bold">{col.count} Artifacts Available</div>
                <h2 className="text-4xl md:text-5xl font-serif leading-tight">{col.title}</h2>
                <p className="text-zinc-500 text-lg font-light leading-relaxed">
                  {col.description}
                </p>
                <div className="pt-6">
                  <Link 
                    to="/shop" 
                    className="group inline-flex items-center gap-6 px-10 py-5 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-white transition-all"
                  >
                    View Collection
                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <section className="mt-40 text-center py-32 border-t border-white/5 relative overflow-hidden rounded-[4rem] bg-gradient-to-b from-zinc-900/20 to-transparent">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to <span className="text-zinc-600 italic">Explore?</span></h2>
            <p className="text-zinc-500 mb-12 max-w-lg mx-auto font-light">Our full archive is open for those who seek the extraordinary.</p>
            <Link to="/shop" className="text-white hover:text-amber-500 transition-colors uppercase text-xs tracking-[0.3em] font-bold flex items-center justify-center gap-4 group">
              Open the Archive
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Collections;
