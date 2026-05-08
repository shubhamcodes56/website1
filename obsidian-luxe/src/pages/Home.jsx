import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Globe, Cpu, ArrowUpRight } from 'lucide-react';
import { db } from '../firebase';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, "products"), where("featured", "==", true), limit(3));
        const querySnapshot = await getDocs(q);
        const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeaturedProducts(prods);
      } catch (err) {
        console.error("Error fetching featured products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);
  return (
    <div className="bg-black text-white selection:bg-amber-500/30 overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black z-10" />
          <img 
            src="https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale opacity-60"
            alt="Hero Background"
            loading="eager"
          />
        </motion.div>

        <div className="relative z-20 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <motion.span 
              initial={{ letterSpacing: "1.5em", opacity: 0 }}
              animate={{ letterSpacing: "0.5em", opacity: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              className="text-amber-500 font-medium uppercase text-[10px] mb-8 block"
            >
              The Architecture of Silence
            </motion.span>
            <h1 className="text-7xl md:text-[10rem] font-serif tracking-tighter leading-none mb-10 bg-gradient-to-b from-white via-white to-zinc-600 bg-clip-text text-transparent italic">
              OBSIDIAN
            </h1>
            <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light leading-relaxed tracking-wide">
              Defining luxury through the absence of noise. <br className="hidden md:block" />
              Crafting artifacts for those who transcend the ordinary.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/shop" className="btn-primary px-16 py-6 group relative overflow-hidden">
                <span className="relative z-10">Enter the Vault</span>
                <motion.div 
                  className="absolute inset-0 bg-amber-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" 
                />
              </Link>
              <Link to="/collections" className="text-zinc-500 hover:text-white transition-all uppercase text-[10px] tracking-[0.4em] font-bold py-4">
                The Collections
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Narrative Section 1: The Craft */}
      <section className="py-40 px-6 md:px-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 text-amber-500">
              <div className="w-12 h-[1px] bg-amber-500" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold">The Process</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">Forged in the <br /><span className="text-zinc-600">Shadow Atelier</span></h2>
            <p className="text-zinc-500 text-lg leading-relaxed">
              Every piece in our collection undergoes a thousand-hour refinement process. We don't build for seasons; we build for eternity. Our artisans work in absolute silence, guided only by the pulse of perfection.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-3">
                <Cpu className="text-amber-500 w-6 h-6" />
                <h4 className="text-white font-medium">Precision Tech</h4>
                <p className="text-zinc-600 text-sm">Micro-calibrated tools with 0.001mm tolerance.</p>
              </div>
              <div className="space-y-3">
                <Shield className="text-amber-500 w-6 h-6" />
                <h4 className="text-white font-medium">Soul Protection</h4>
                <p className="text-zinc-600 text-sm">Each artifact is registered on a private ledger.</p>
              </div>
            </div>
            <Link to="/atelier" className="inline-flex items-center gap-4 text-white hover:text-amber-500 transition-all group pt-8">
              <span className="text-xs uppercase tracking-[0.2em] font-bold">Discover the Atelier</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5 bg-zinc-900 group">
              <img 
                src="https://images.unsplash.com/photo-1584305323473-d3b3a5a7b301?q=80&w=800&auto=format&fit=crop" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>
            {/* Floating Element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 bg-white/5 backdrop-blur-3xl border border-white/10 p-8 rounded-3xl hidden md:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
                  <Zap className="text-white w-5 h-5" />
                </div>
                <div>
                  <div className="text-white text-sm font-bold">98.4% Purity</div>
                  <div className="text-zinc-500 text-[10px] uppercase">Carbon Analysis</div>
                </div>
              </div>
              <div className="w-48 h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "98%" }}
                  className="h-full bg-amber-500" 
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Curated Vault Section */}
      <section className="py-40 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <div className="flex items-center gap-4 text-amber-500 mb-6">
                <div className="w-12 h-[1px] bg-amber-500" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Latest Acquisitions</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-serif">Curated <span className="text-zinc-600 italic">Vault</span></h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-4 text-white hover:text-amber-500 transition-all uppercase text-[10px] tracking-widest font-bold">
              View Full Archive
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.length === 0 && !loading && (
              <div className="col-span-3 py-20 text-center border border-white/5 rounded-[3rem] bg-zinc-900/20">
                <p className="text-zinc-600 italic">The vault is currently sealed. Visit Admin to synchronize inventory.</p>
              </div>
            )}
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-white/5 mb-8">
                    <img 
                      src={`${product.image}&w=800&q=75`} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <div className="w-full flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">Inspect Artifact</span>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-6 right-6 px-4 py-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-amber-500 font-bold">
                      {product.category}
                    </div>
                  </div>
                  <div className="px-4">
                    <h3 className="text-2xl font-serif mb-2 group-hover:text-amber-500 transition-colors">{product.name}</h3>
                    <p className="text-zinc-500 font-mono text-sm">${product.price.toLocaleString()}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-40 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif mb-6 italic">Selected Archetypes</h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Explore the four pillars of the Obsidian Luxe universe.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Timepieces", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop" },
              { title: "Couture", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2072&auto=format&fit=crop" },
              { title: "Artifacts", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop" },
              { title: "Aura", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop" }
            ].map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/5 cursor-pointer"
              >
                <img src={`${cat.img}&w=600&q=75`} alt={cat.title} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="text-2xl font-serif uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{cat.title}</h3>
                  <div className="w-12 h-[1px] bg-amber-500 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      { /* Global Impact */ }
      <section className="py-40 bg-[#0a0a0a] overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <Globe className="mx-auto text-amber-500 w-12 h-12 mb-12 animate-pulse" />
          <h2 className="text-5xl md:text-7xl font-serif mb-12">The Global <span className="text-zinc-600 italic">Standard</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Boutiques", val: "14" },
              { label: "Countries", val: "22" },
              { label: "Artifacts", val: "150+" },
              { label: "Since", val: "1924" }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-6xl font-serif text-white mb-2">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From the Journal */}
      <section className="py-40 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-amber-500 font-label text-[10px] uppercase tracking-[0.4em] mb-4 block">Editorial</span>
              <h2 className="text-5xl md:text-7xl font-serif text-white tracking-tighter">FROM THE <span className="italic text-zinc-500">JOURNAL</span></h2>
            </div>
            <Link to="/journal" className="flex items-center gap-4 text-white hover:text-amber-500 transition-all group pb-2">
              <span className="text-xs uppercase tracking-[0.2em] font-bold">View All Stories</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "The Alchemy of Obsidian", 
                tag: "Craftsmanship",
                img: "https://images.unsplash.com/photo-1515405290399-fcd57837a457?q=80&w=2000"
              },
              { 
                title: "Aetheris Design Philosophy", 
                tag: "Design",
                img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000"
              },
              { 
                title: "The Art of Silence", 
                tag: "Lifestyle",
                img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2000"
              }
            ].map((article, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 relative">
                  <img src={`${article.img}&w=800&q=75`} alt={article.title} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" loading="lazy" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full">
                    <span className="text-[9px] font-label text-amber-500 uppercase tracking-widest">{article.tag}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-white group-hover:text-amber-500 transition-colors leading-tight mb-4">{article.title}</h3>
                <div className="w-8 h-[1px] bg-zinc-700 group-hover:w-16 group-hover:bg-amber-500 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto p-20 rounded-[4rem] bg-gradient-to-br from-zinc-900/50 to-black border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
          <h2 className="text-5xl font-serif mb-8 relative z-10">Witness the Collection</h2>
          <p className="text-zinc-400 mb-12 max-w-lg mx-auto relative z-10">Join the elite few who call themselves guardians of the Obsidian Luxe legacy.</p>
          <Link to="/auth" className="inline-block px-16 py-6 bg-amber-500 text-white rounded-full font-bold text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all relative z-10">
            Create Access Key
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
