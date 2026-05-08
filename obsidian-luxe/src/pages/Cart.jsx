import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="watermorphic p-16 rounded-[3rem] max-w-xl w-full border border-white/5"
        >
          <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-10 border border-white/5 shadow-inner">
            <ShoppingBag size={40} className="text-zinc-700" />
          </div>
          <h2 className="text-4xl font-serif mb-6 text-white tracking-tighter italic">The Archive is Silent</h2>
          <p className="text-zinc-500 font-light mb-12 text-lg leading-relaxed">
            You have yet to select any artifacts for your personal collection. Explore the archive to find pieces that resonate with your legacy.
          </p>
          <Link to="/shop" className="btn-primary inline-flex items-center gap-4">
            Enter the Archive <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tighter text-white mb-4">Your Selection</h1>
          <p className="text-zinc-500 text-lg">Managing artifacts currently in your possession.</p>
        </div>
        <div className="mt-8 md:mt-0 text-[10px] uppercase tracking-[0.4em] font-bold text-amber-500">
          Vault Status: Secured
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.cartId}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative flex flex-col sm:flex-row gap-8 items-center p-8 rounded-[2rem] bg-zinc-900/30 border border-white/5 hover:border-amber-500/20 transition-all duration-500"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-zinc-900 flex-shrink-0 border border-white/5">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                    <div className="flex flex-col">
                      <h3 className="text-2xl font-serif text-white">{item.name}</h3>
                      {item.config && (
                        <p className="text-zinc-600 text-[10px] uppercase tracking-widest mt-2">Finish: {item.config.material}</p>
                      )}
                    </div>
                    <p className="text-amber-500 font-mono text-lg">${item.price.toLocaleString()}</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-8 mt-6">
                    <div className="flex items-center gap-4 bg-black/40 px-4 py-2 rounded-full border border-white/5 shadow-inner">
                      <button 
                        onClick={() => updateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-mono text-sm w-4 text-center text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-zinc-600 hover:text-red-500 transition-colors p-2 uppercase text-[10px] tracking-widest font-bold flex items-center gap-2"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="watermorphic p-10 rounded-[3rem] sticky top-32 border border-white/5 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[50px] pointer-events-none" />
            
            <h2 className="text-3xl font-serif mb-10 text-white tracking-tighter">Summary</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex justify-between text-zinc-500 text-sm">
                <span className="uppercase tracking-widest">Subtotal</span>
                <span className="font-mono">${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-500 text-sm">
                <span className="uppercase tracking-widest">Courier Delivery</span>
                <span className="text-emerald-500 uppercase tracking-widest text-[10px] font-bold">Complimentary</span>
              </div>
              <div className="flex justify-between text-zinc-500 text-sm">
                <span className="uppercase tracking-widest">Insurance</span>
                <span className="text-emerald-500 uppercase tracking-widest text-[10px] font-bold">Included</span>
              </div>
              <div className="h-px bg-white/5 my-8" />
              <div className="flex justify-between items-end">
                <span className="text-zinc-400 text-xs uppercase tracking-[0.3em] font-bold">Total Valuation</span>
                <span className="text-3xl font-serif text-white font-light tracking-tighter">${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full flex items-center justify-center gap-4 group h-20"
            >
              Finalize Acquisition 
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>

            <div className="mt-10 flex items-center justify-center gap-3 text-zinc-600">
              <ShieldCheck size={16} className="text-amber-500/50" />
              <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Verified Obsidian Transaction</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
