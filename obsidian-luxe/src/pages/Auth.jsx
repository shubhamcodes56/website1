import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User, ArrowRight } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/');
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Create user document in Firestore
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          name: name,
          email: email,
          role: 'user', // Default role
          createdAt: new Date().toISOString()
        });
        
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-gradient opacity-30"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md p-1 rounded-[40px] water-glass"
      >
        <div className="bg-black/80 rounded-[38px] p-10 backdrop-blur-xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl text-on-surface mb-2 uppercase tracking-widest">
              {isLogin ? 'Access Portal' : 'Join the Void'}
            </h2>
            <p className="font-body text-on-surface-variant text-sm">
              {isLogin ? 'Enter your credentials to continue' : 'Create your digital identity'}
            </p>
          </div>

          {error && (
            <div className="bg-error/10 border border-error/20 text-error text-xs p-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode='wait'>
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="relative"
                >
                  <label className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2 block ml-4">Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-surface-container-lowest border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface font-body text-sm shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] focus:ring-1 focus:ring-secondary/50 outline-none transition-all"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <label className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2 block ml-4">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-lowest border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface font-body text-sm shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] focus:ring-1 focus:ring-secondary/50 outline-none transition-all"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <label className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2 block ml-4">Security Phrase</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-lowest border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface font-body text-sm shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] focus:ring-1 focus:ring-secondary/50 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full skeuo-button py-4 rounded-2xl font-label text-[12px] text-on-surface tracking-[0.2em] uppercase flex items-center justify-center gap-3 mt-8 disabled:opacity-50"
            >
              {loading ? 'Processing...' : (isLogin ? 'Initiate Access' : 'Forge Identity')}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-label text-[10px] text-on-surface-variant hover:text-secondary uppercase tracking-widest transition-colors"
            >
              {isLogin ? "Don't have access? Join now" : "Already a member? Portal access"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
