import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Gem, Crown, History } from 'lucide-react';

const Heritage = () => {
  const milestones = [
    {
      year: "1924",
      title: "The Founding",
      desc: "Obsidian Luxe began as a private atelier in the heart of Geneva, serving only royal families.",
      icon: <Crown className="w-8 h-8 text-amber-500" />
    },
    {
      year: "1958",
      title: "Master of Stones",
      desc: "Revolutionized diamond cutting techniques, introducing the 'Shadow Brilliance' cut.",
      icon: <Gem className="w-8 h-8 text-blue-400" />
    },
    {
      year: "1982",
      title: "Global Presence",
      desc: "Opened flagship boutiques in London, Paris, and Tokyo, redefining global luxury.",
      icon: <Shield className="w-8 h-8 text-emerald-400" />
    },
    {
      year: "2024",
      title: "The Digital Frontier",
      desc: "Transcending physical boundaries to bring the Aetheris Prime experience to the modern era.",
      icon: <History className="w-8 h-8 text-purple-400" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] z-10" />
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 2 }}
            className="w-full h-full bg-[url('https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"
          />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-amber-500 font-medium tracking-[0.3em] uppercase mb-4 block"
          >
            Since 1924
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-light mb-8 bg-gradient-to-r from-white via-zinc-400 to-white bg-clip-text text-transparent"
          >
            A Century of Elegance
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto"
          >
            From the deep mines of the earth to the corridors of power, Obsidian Luxe has been the silent companion of the extraordinary.
          </motion.p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif mb-8 text-amber-500">The Obsidian Philosophy</h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-6">
            We believe that true luxury isn't about being noticed, but about being remembered. Our craft is a dialogue between the timeless beauty of nature and the relentless pursuit of human perfection.
          </p>
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <h4 className="text-white font-medium mb-2">Uncompromising Quality</h4>
              <p className="text-zinc-500 text-sm">Every stone is hand-selected and ethically sourced from private reserves.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Infinite Legacy</h4>
              <p className="text-zinc-500 text-sm">Designs that transcend trends, meant to be passed through generations.</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-amber-500/10 rounded-2xl blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />
          <img 
            src="https://images.unsplash.com/photo-1584305323473-d3b3a5a7b301?q=80&w=2070&auto=format&fit=crop" 
            alt="Craftsmanship" 
            className="relative rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif text-center mb-24"
          >
            Chronicles of Luxe
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent -translate-y-1/2" />
            
            {milestones.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.1)] hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-all">
                  {item.icon}
                </div>
                <span className="text-amber-500 font-serif text-2xl mb-2">{item.year}</span>
                <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-serif mb-8 italic">"Luxury is the ease of a t-shirt in a very expensive dress."</h2>
          <p className="text-zinc-500 mb-12">- Karl Lagerfeld</p>
          <button className="px-12 py-4 bg-white text-black font-medium tracking-widest uppercase hover:bg-amber-500 hover:text-white transition-all duration-300 rounded-full">
            Discover the Collection
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default Heritage;
