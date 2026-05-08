import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, limit, getDocs } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ArrowLeft, ArrowRight, Shield, Truck, RotateCcw, ChevronRight, Star, Hexagon } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('story');
  const { addToCart } = useCart();
  const [selectedMaterial, setSelectedMaterial] = useState('Obsidian');
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = { id: docSnap.id, ...docSnap.data() };
          setProduct(data);
          
          // Fetch related
          const q = query(
            collection(db, 'products'), 
            where('category', '==', data.category), 
            limit(3)
          );
          const relatedSnap = await getDocs(q);
          setRelated(relatedSnap.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .filter(d => d.id !== id)
          );
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, { material: selectedMaterial });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleInstantPurchase = () => {
    addToCart(product, { material: selectedMaterial });
    navigate('/checkout');
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-serif mb-6 text-zinc-500">Artifact Unknown</h1>
      <Link to="/shop" className="px-8 py-3 bg-white text-black rounded-full text-xs uppercase tracking-widest font-bold">Return to Archive</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 overflow-x-hidden">
      {/* Sticky Mobile Purchase Bar */}
      <AnimatePresence>
        {added && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 w-full z-50 p-6 lg:hidden"
          >
            <div className="bg-emerald-500 text-white p-6 rounded-3xl shadow-2xl flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-bold">Artifact Added to Vault</span>
              <Link to="/cart" className="text-[10px] uppercase tracking-widest font-bold underline">View Cart</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <Link to="/shop" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs uppercase tracking-widest">Back to Archive</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-32 mb-40">
          {/* Visual Showcase */}
          <div className="space-y-8 lg:sticky lg:top-32 h-fit">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/5 bg-zinc-900 group shadow-[0_0_100px_rgba(0,0,0,0.5)]"
            >
              <img 
                src={`${product.image}&w=1200&q=80`} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s] ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              {/* Internal HUD elements */}
              <div className="absolute inset-0 p-10 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-start">
                  <div className="px-5 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold">Live Asset #{(Math.random() * 10000).toFixed(0)}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Shield size={16} className="text-amber-500" />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Authenticity Guaranteed</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Gallery / Detail views */}
            <div className="grid grid-cols-3 gap-6">
              {[1,2,3].map((i) => (
                <div key={i} className="aspect-square rounded-[2rem] overflow-hidden border border-white/5 bg-zinc-900/50 cursor-pointer hover:border-amber-500/50 transition-all group">
                  <img src={`${product.image}&w=400&q=50`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-30 group-hover:opacity-100" alt="Detail" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Acquisition Details */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 text-amber-500 mb-8">
                <div className="w-12 h-[1px] bg-amber-500/30" />
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold">{product.category} RESERVE</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[0.9] tracking-tighter uppercase">{product.name}</h1>
              <div className="flex items-baseline gap-6 mb-12">
                <p className="text-5xl font-light text-white font-serif italic">
                  ${Number(product.price).toLocaleString()}
                </p>
                <span className="text-zinc-600 text-[10px] uppercase tracking-widest font-bold">Excluding Duties</span>
              </div>
              <p className="text-zinc-400 text-xl leading-relaxed mb-12 font-light max-w-xl">
                {product.description} A definitive statement in {product.category.toLowerCase()} design, pushing the boundaries of material science and aesthetic minimalism.
              </p>
            </motion.div>

            {/* Configurator */}
            <div className="space-y-12 mb-16 p-10 rounded-[3rem] bg-zinc-900/30 border border-white/5 backdrop-blur-sm">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-6 font-bold flex items-center gap-3">
                   Select Configuration
                   <div className="h-[1px] flex-grow bg-white/5" />
                </h4>
                <div className="flex flex-wrap gap-4">
                  {['Obsidian', 'Titanium', 'Matte Carbon'].map((mat) => (
                  <button 
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold border transition-all ${
                      selectedMaterial === mat 
                        ? 'bg-white text-black border-white' 
                        : 'bg-transparent text-zinc-500 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleAddToCart}
                disabled={added}
                className={`w-full group relative h-20 rounded-full font-bold text-xs uppercase tracking-[0.4em] transition-all duration-700 overflow-hidden ${
                  added ? 'bg-emerald-500 text-white' : 'bg-transparent text-white border border-white/20 hover:border-white hover:bg-white hover:text-black'
                }`}
              >
                <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10 flex items-center justify-center gap-6">
                  {added ? (
                    <>Added to Vault</>
                  ) : (
                    <>
                      Add to Vault
                    </>
                  )}
                </span>
              </button>

              <button 
                onClick={handleInstantPurchase}
                className="w-full group relative h-20 rounded-full font-bold text-xs uppercase tracking-[0.4em] transition-all duration-700 overflow-hidden bg-amber-500 text-black hover:bg-amber-600"
              >
                <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10 flex items-center justify-center gap-6">
                  Instant Acquisition 
                  <ArrowRight size={20} className="group-hover:translate-x-4 transition-transform duration-500" />
                </span>
              </button>

              <div className="flex justify-between items-center px-6 pt-2">
                <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">Encrypted Transaction</p>
                <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">Insured Worldwide Delivery</p>
              </div>
            </div>

            {/* Info Tabs */}
            <div className="mt-32 border-t border-white/5 pt-16">
              <div className="flex gap-12 mb-12 overflow-x-auto pb-4 scrollbar-hide">
                {['The Story', 'Specifications', 'The Pedigree', 'Acquisition'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all relative pb-4 whitespace-nowrap ${
                      activeTab === tab.toLowerCase() ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {tab}
                    {activeTab === tab.toLowerCase() && (
                      <motion.div layoutId="tab-line" className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500" />
                    )}
                  </button>
                ))}
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-zinc-400 text-lg leading-relaxed min-h-[200px]"
                >
                  {activeTab === 'the story' && (
                    <div className="space-y-6">
                      <p>Forged in the fires of innovation, the {product.name} represents a landmark in {product.category} history. Each component is sourced from rare material reserves, ensuring that no two pieces are truly identical.</p>
                      <p>Our artisans in the Geneva Atelier spend weeks hand-polishing the obsidian surfaces to achieve a depth that reflects nothing but the truth of the form.</p>
                    </div>
                  )}
                  {activeTab === 'specifications' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                      {[
                        { l: 'Material', v: 'Grade 5 Aerospace Titanium' },
                        { l: 'Finish', v: 'Signature Hand-Polished Obsidian' },
                        { l: 'Assembly', v: 'Calibre V1.4 Mechanical' },
                        { l: 'Weight', v: 'Exceedingly Precise' },
                        { l: 'Warranty', v: 'Lifetime Global Service' },
                        { l: 'Identity', v: 'Unique Serial DNA' }
                      ].map(spec => (
                        <div key={spec.l} className="border-b border-white/5 pb-4">
                          <p className="text-[10px] uppercase tracking-widest text-zinc-600 mb-2 font-bold">{spec.l}</p>
                          <p className="text-white font-serif">{spec.v}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeTab === 'the pedigree' && (
                    <div className="space-y-8">
                      <div className="flex gap-8 items-start">
                        <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center text-amber-500 font-serif">I</div>
                        <div>
                          <h4 className="text-white font-serif text-xl mb-2">Design Concept (2024)</h4>
                          <p className="text-zinc-500 text-sm">Conceptualized as a fusion of brutalist architecture and wearable art.</p>
                        </div>
                      </div>
                      <div className="flex gap-8 items-start">
                        <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center text-amber-500 font-serif">II</div>
                        <div>
                          <h4 className="text-white font-serif text-xl mb-2">Prototype Alpha</h4>
                          <p className="text-zinc-500 text-sm">Tested in extreme environments to ensure thermal and structural stability.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === 'acquisition' && (
                    <div className="space-y-6">
                      <p>Upon acquisition, your {product.name} will be assigned a unique digital certificate on the Obsidian Blockchain. A dedicated concierge will contact you to finalize the secure delivery protocols.</p>
                      <div className="p-8 rounded-3xl bg-amber-500/5 border border-amber-500/20">
                        <p className="text-amber-500 text-sm italic">"Luxury is not in the object, but in the security of its legacy." — The Obsidian Creed</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Cinematic Discovery Section */}
        <section className="mb-40 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-full w-[1px] left-1/2 -translate-x-1/2" />
          <div className="text-center py-40">
             <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               className="space-y-12"
             >
                <Hexagon size={40} className="mx-auto text-amber-500 opacity-30" />
                <h2 className="text-7xl md:text-9xl font-serif tracking-tighter text-white italic opacity-10">Uncompromising</h2>
                <p className="text-zinc-500 uppercase tracking-[0.8em] text-xs">Excellence in every micron</p>
             </motion.div>
          </div>
        </section>

        {/* Related Artifacts */}
        {related.length > 0 && (
          <section className="pt-20 border-t border-white/5">
            <h2 className="text-4xl font-serif mb-20 tracking-tighter italic">Complementary <span className="text-zinc-600">Archive</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {related.map(item => (
                <Link key={item.id} to={`/product/${item.id}`} className="group block">
                  <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-zinc-900 border border-white/5 mb-8 relative">
                    <img src={`${item.image}&w=600&q=70`} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" loading="lazy" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="px-8 py-3 bg-white text-black rounded-full text-[10px] uppercase tracking-widest font-bold translate-y-4 group-hover:translate-y-0 transition-transform">View Archive</span>
                    </div>
                  </div>
                  <div className="space-y-2 px-4 text-center">
                    <h4 className="text-white font-serif text-2xl group-hover:text-amber-500 transition-colors">{item.name}</h4>
                    <p className="text-zinc-600 text-sm font-mono tracking-tighter uppercase">${item.price.toLocaleString()}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
