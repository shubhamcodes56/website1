import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Shield, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

const NavLink = ({ to, children, className = "" }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`relative font-label text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
        isActive ? 'text-secondary' : 'text-on-surface-variant hover:text-secondary'
      } ${className}`}
    >
      {children}
      {isActive && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 right-0 h-[1px] bg-secondary"
        />
      )}
    </Link>
  );
};

const Navbar = () => {
  const { totalCount } = useCart();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists() && userDoc.data().role === 'admin') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-full bg-surface/80 backdrop-blur-2xl border border-white/10 shadow-2xl z-50">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        {/* Brand */}
        <div className="flex items-center gap-12">
          <Link to="/" className="font-display text-2xl tracking-tighter text-on-surface hover:scale-105 transition-transform">
            OBSIDIAN
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/shop">The Archive</NavLink>
            <NavLink to="/collections">Series</NavLink>
            <NavLink to="/heritage">Heritage</NavLink>
            <NavLink to="/journal">Journal</NavLink>
            <NavLink to="/atelier">Atelier</NavLink>
            {isAdmin && (
              <NavLink to="/admin" className="text-secondary flex items-center gap-1">
                <Shield size={10} /> Vault
              </NavLink>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-6">
            {user && <NavLink to="/orders">Acquisitions</NavLink>}
          </div>

          <div className="flex items-center gap-4 md:gap-6 text-on-surface">
            <Link to="/cart" className="hover:scale-110 hover:text-secondary transition-all relative p-2">
              <ShoppingBag size={18} />
              <AnimatePresence>
                {totalCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 bg-secondary text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {totalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {user ? (
              <div className="flex items-center gap-2 md:gap-4">
                <Link to="/settings" className="hover:scale-110 hover:text-secondary transition-all p-2">
                  <User size={18} />
                </Link>
                <button onClick={() => signOut(auth)} className="hover:scale-110 hover:text-error transition-all p-2">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="hover:scale-110 hover:text-secondary transition-all p-2">
                <User size={18} />
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-on-surface-variant"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 mx-4 p-8 bg-surface/95 backdrop-blur-3xl rounded-3xl border border-white/10 lg:hidden flex flex-col gap-6 shadow-3xl"
          >
            <NavLink to="/shop" className="text-sm">The Archive</NavLink>
            <NavLink to="/collections" className="text-sm">Series</NavLink>
            <NavLink to="/heritage" className="text-sm">Heritage</NavLink>
            <NavLink to="/journal" className="text-sm">Journal</NavLink>
            <NavLink to="/atelier" className="text-sm">Atelier</NavLink>
            {user && <NavLink to="/orders" className="text-sm">Acquisitions</NavLink>}
            {isAdmin && <NavLink to="/admin" className="text-secondary text-sm">Vault Management</NavLink>}
            {!user && <NavLink to="/auth" className="text-sm">Sign In</NavLink>}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
