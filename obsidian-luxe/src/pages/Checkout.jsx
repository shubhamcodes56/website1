import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Landmark, CheckCircle2, ArrowRight, Loader2, ShieldCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState('info'); // info, payment, processing, success
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  const CardComponent = ({ formData }) => (
    <div className={`relative w-full aspect-[1.58/1] transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
      {/* Front */}
      <div className="absolute inset-0 backface-hidden">
        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-zinc-800 via-black to-zinc-900 p-8 border border-white/10 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full" />
          <div className="flex justify-between items-start relative z-10">
            <div className="w-12 h-10 bg-zinc-700/50 rounded-md border border-white/5" />
            <h3 className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] font-bold">Obsidian Black</h3>
          </div>
          <div className="space-y-6 relative z-10">
            <p className="text-2xl font-mono tracking-[0.3em] text-white">•••• •••• •••• ••••</p>
            <div className="flex justify-between items-end">
               <div>
                 <p className="text-zinc-600 text-[8px] uppercase tracking-widest mb-1">Card Holder</p>
                 <p className="text-white text-xs uppercase tracking-widest font-bold">{formData.fullName || 'Bearer'}</p>
               </div>
               <div>
                 <p className="text-zinc-600 text-[8px] uppercase tracking-widest mb-1">Expires</p>
                 <p className="text-white text-xs font-mono">•• / ••</p>
               </div>
            </div>
          </div>
        </div>
      </div>
      {/* Back */}
      <div className="absolute inset-0 backface-hidden rotate-y-180">
        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-zinc-900 via-black to-zinc-800 p-8 border border-white/10 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="w-full h-12 bg-black mt-4 -mx-8" />
          <div className="flex justify-end pr-4">
             <div className="w-20 h-10 bg-zinc-800 flex items-center justify-center">
                <span className="text-white font-mono italic">•••</span>
             </div>
          </div>
          <p className="text-[8px] text-zinc-600 uppercase tracking-widest leading-relaxed">
            This artifact remains the property of the vault. Unauthorized use will result in immediate retrieval.
          </p>
        </div>
      </div>
    </div>
  );

  const [formData, setFormData] = useState({
    email: auth.currentUser?.email || '',
    fullName: '',
    address: '',
    city: '',
    zip: '',
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    setStep('processing');
    setLoading(true);

    try {
      // Simulate payment delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      const orderData = {
        userId: auth.currentUser?.uid || 'guest',
        items: cart,
        total: totalPrice,
        status: 'Confirmed',
        paymentMethod,
        shippingDetails: formData,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderData);
      
      setStep('success');
      clearCart();
    } catch (error) {
      console.error("Order failed:", error);
      setStep('payment');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'processing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-6">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ rotate: { duration: 2, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
            className="mb-12 inline-block relative"
          >
            <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full" />
            <Loader2 size={80} className="text-amber-500 relative z-10" strokeWidth={1} />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tighter mb-6">Securing Artifacts</h2>
          <p className="text-zinc-500 font-light text-lg">Communicating with the Obsidian Vault. Please do not disconnect.</p>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="watermorphic p-16 rounded-[4rem] max-w-2xl w-full text-center border border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
          <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-emerald-500/20">
            <CheckCircle2 size={48} className="text-emerald-500" />
          </div>
          <h2 className="text-5xl font-serif text-white tracking-tighter mb-6 italic">Acquisition Secured</h2>
          <p className="text-zinc-500 font-light mb-12 text-lg leading-relaxed">
            Your artifacts have been registered. A private courier will be dispatched to your location within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => navigate('/')}
              className="btn-primary flex-1 h-16"
            >
              The Sanctuary
            </button>
            <button 
              onClick={() => navigate('/orders')}
              className="btn-secondary flex-1 h-16"
            >
              View Acquisitions
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif tracking-tighter text-white mb-4">Finalize</h1>
            <p className="text-zinc-500 text-lg">Authenticating your delivery and valuation details.</p>
          </div>
          
          <AnimatePresence mode="wait">
            {step === 'info' ? (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-10"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-zinc-400 mb-2">
                    <ShieldCheck size={16} className="text-amber-500" />
                    <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold">Delivery Coordinates</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    <input 
                      type="text" name="fullName" placeholder="Full Legal Name" 
                      className="input-luxury" value={formData.fullName} onChange={handleInputChange} 
                    />
                    <input 
                      type="email" name="email" placeholder="Secure Email" 
                      className="input-luxury" value={formData.email} onChange={handleInputChange} 
                    />
                    <input 
                      type="text" name="address" placeholder="Physical Address" 
                      className="input-luxury" value={formData.address} onChange={handleInputChange} 
                    />
                    <div className="grid grid-cols-2 gap-6">
                      <input 
                        type="text" name="city" placeholder="City" 
                        className="input-luxury" value={formData.city} onChange={handleInputChange} 
                      />
                      <input 
                        type="text" name="zip" placeholder="Post Code" 
                        className="input-luxury" value={formData.zip} onChange={handleInputChange} 
                      />
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setStep('payment')}
                  className="btn-primary w-full flex items-center justify-center gap-4 h-20 group"
                >
                  Authorize Payment <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-10"
              >
                <div className="flex items-center gap-3 text-zinc-400 mb-2">
                  <Lock size={16} className="text-amber-500" />
                  <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold">Encrypted Payment Gateway</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 'card', icon: CreditCard, label: 'Bespoke Credit Card', desc: 'Secure high-value transaction' },
                    { id: 'upi', icon: Smartphone, label: 'Digital Authentication', desc: 'UPI / Scan verification' },
                    { id: 'netbanking', icon: Landmark, label: 'Institutional Wire', desc: 'Direct bank transfer' }
                  ].map((method) => (
                    <div key={method.id} className="space-y-4">
                      <button
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center gap-6 p-8 rounded-[2rem] border transition-all duration-500 text-left ${
                          paymentMethod === method.id 
                          ? 'bg-white text-black border-white' 
                          : 'bg-zinc-900/30 border-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === method.id ? 'bg-black text-white' : 'bg-zinc-900 text-zinc-500'}`}>
                          <method.icon size={20} />
                        </div>
                        <div>
                          <p className={`text-lg font-serif ${paymentMethod === method.id ? 'text-black' : 'text-white'}`}>{method.label}</p>
                          <p className={`text-[10px] uppercase tracking-widest ${paymentMethod === method.id ? 'text-zinc-600' : 'text-zinc-500'}`}>{method.desc}</p>
                        </div>
                      </button>

                      {paymentMethod === 'card' && method.id === 'card' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-8 perspective-1000"
                        >
                          <CardComponent formData={formData} />
                          <div className="mt-8 space-y-4">
                            <input type="text" placeholder="Card Number" className="input-luxury tracking-[0.3em]" maxLength="19" />
                            <div className="grid grid-cols-2 gap-4">
                              <input type="text" placeholder="MM / YY" className="input-luxury" maxLength="5" />
                              <input type="password" placeholder="CVV" className="input-luxury" maxLength="3" onFocus={() => setIsFlipped(true)} onBlur={() => setIsFlipped(false)} />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'upi' && method.id === 'upi' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-8 p-12 bg-zinc-900/50 rounded-[2.5rem] border border-white/5 text-center flex flex-col items-center gap-8"
                        >
                          <div className="w-48 h-48 bg-white p-4 rounded-3xl">
                            <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-300">
                               <Smartphone size={100} />
                            </div>
                          </div>
                          <div className="space-y-2">
                             <p className="text-white font-serif text-xl italic">Scan with Vault App</p>
                             <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Waiting for authentication...</p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="space-y-6 pt-6">
                  <button 
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-4 h-20"
                  >
                    Confirm Acquisition • ${totalPrice.toLocaleString()}
                  </button>
                  <button 
                    onClick={() => setStep('info')}
                    className="w-full text-zinc-600 hover:text-white text-[10px] uppercase tracking-[0.4em] font-bold transition-all"
                  >
                    Modify Coordinates
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:sticky lg:top-32">
          <div className="watermorphic p-12 rounded-[3.5rem] border border-white/5">
            <h3 className="text-3xl font-serif text-white tracking-tighter mb-10">Valuation</h3>
            <div className="space-y-8 max-h-[400px] overflow-y-auto pr-6 custom-scrollbar mb-10">
              {cart.map((item) => (
                <div key={item.cartId} className="flex gap-6 items-center">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-zinc-900 flex-shrink-0 border border-white/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-white font-serif text-lg">{item.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                       <p className="text-zinc-600 text-[10px] uppercase tracking-widest">Qty: {item.quantity}</p>
                       {item.config && (
                         <>
                           <span className="w-1 h-1 rounded-full bg-zinc-800" />
                           <p className="text-zinc-600 text-[10px] uppercase tracking-widest">{item.config.material}</p>
                         </>
                       )}
                    </div>
                  </div>
                  <p className="text-white font-mono text-sm">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            
            <div className="space-y-4 pt-10 border-t border-white/5">
              <div className="flex justify-between items-end">
                <span className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] font-bold">Total Liability</span>
                <span className="text-4xl font-serif text-white font-light tracking-tighter">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-black/50 rounded-3xl border border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Lock size={16} className="text-amber-500" />
              </div>
              <div>
                <p className="text-[10px] text-white uppercase tracking-widest font-bold">Vault Security Active</p>
                <p className="text-[9px] text-zinc-600 uppercase tracking-widest">End-to-End Encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
