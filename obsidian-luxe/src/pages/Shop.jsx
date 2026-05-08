import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ArrowUpRight } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(prods);
        setFilteredProducts(prods);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFilteredProducts(result);
  }, [search, activeCategory, products]);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif tracking-tighter mb-4">The Archive</h1>
            <p className="text-zinc-500 text-lg">Curated artifacts from the Obsidian Luxe vault.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
              <input 
                type="text" 
                placeholder="Search collection..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-900/50 border border-white/5 rounded-full py-4 pl-12 pr-6 text-sm focus:border-amber-500/50 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-4 overflow-x-auto pb-8 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-white text-black' 
                  : 'bg-zinc-900 border border-white/5 text-zinc-500 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link to={`/product/${product.id}`} className="group block">
                  <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-white/5 mb-6">
                    <img 
                      src={`${product.image}&w=800&q=70`} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <div className="w-full flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">View Details</span>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                    {/* Badge */}
                    <div className="absolute top-6 right-6 px-4 py-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-amber-500 font-bold">
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="px-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-serif tracking-tight group-hover:text-amber-500 transition-colors">{product.name}</h3>
                      <span className="text-zinc-500 font-mono text-sm">${product.price.toLocaleString()}</span>
                    </div>
                    <p className="text-zinc-600 text-sm line-clamp-1 font-light leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <SlidersHorizontal className="mx-auto text-zinc-800 mb-6 w-16 h-16" />
            <h3 className="text-2xl font-serif text-zinc-500">No artifacts match your search.</h3>
            <button 
              onClick={() => {setActiveCategory('All'); setSearch('')}}
              className="mt-8 text-amber-500 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
