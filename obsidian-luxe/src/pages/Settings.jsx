import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { auth, db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { User, Mail, Shield, Save, Loader2, Key } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({
    fullName: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const docRef = doc(db, 'users', currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile({
            fullName: docSnap.data().fullName || '',
            phone: docSnap.data().phone || '',
            address: docSnap.data().address || ''
          });
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const docRef = doc(db, 'users', user.uid);
      await updateDoc(docRef, {
        ...profile,
        updatedAt: new Date()
      });
      setMessage('Profile updated successfully');
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 rounded-full border-t border-r border-secondary/40"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full border-b border-l border-white/20"
          />
          <div className="absolute inset-0 flex items-center justify-center font-display text-[10px] text-secondary tracking-widest">
            LUXE
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="watermorphic p-16 rounded-[3rem] max-w-lg border border-white/5"
        >
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-secondary/20">
            <Shield size={32} className="text-secondary" />
          </div>
          <h2 className="font-display text-4xl mb-6 text-on-surface tracking-tighter">Identity Verified</h2>
          <p className="text-on-surface-variant font-body text-lg mb-10 leading-relaxed">
            Please sign in to access your private vault settings, heritage history, and profile preferences.
          </p>
          <Link to="/auth" className="btn-primary px-12">Authenticate Now</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-10 max-w-4xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-display text-5xl mb-12 text-on-surface tracking-tighter"
      >
        Account Settings
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-1 space-y-4">
          <div className="watermorphic p-8 rounded-3xl text-center">
            <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-secondary/20">
              <User size={40} className="text-secondary" />
            </div>
            <h3 className="font-display text-xl text-on-surface">{profile.fullName || 'Member'}</h3>
            <p className="text-sm text-on-surface-variant font-body mb-4">{user.email}</p>
            <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-[10px] font-label uppercase tracking-widest text-secondary">
              Luxe Member
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="watermorphic p-10 rounded-3xl border border-white/5"
          >
            <form onSubmit={handleUpdate} className="space-y-8">
              <div className="space-y-6">
                <h3 className="font-display text-2xl text-on-surface tracking-tight flex items-center gap-3">
                  <Shield size={20} className="text-secondary" /> Personal Profile
                </h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                      <input 
                        type="text" 
                        value={profile.fullName} 
                        onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                        className="input-field pl-12" 
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant ml-1">Email Address</label>
                    <div className="relative opacity-50">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                      <input 
                        type="email" 
                        value={user.email} 
                        disabled
                        className="input-field pl-12 cursor-not-allowed" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant ml-1">Shipping Address</label>
                    <textarea 
                      value={profile.address} 
                      onChange={(e) => setProfile({...profile, address: e.target.value})}
                      className="input-field min-h-[100px] py-4" 
                      placeholder="Your default shipping address"
                    />
                  </div>
                </div>
              </div>

              {message && (
                <div className={`p-4 rounded-xl text-sm font-body text-center ${message.includes('success') ? 'bg-secondary/10 text-secondary' : 'bg-error/10 text-error'}`}>
                  {message}
                </div>
              )}

              <button 
                type="submit" 
                disabled={saving}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                Save Changes
              </button>
            </form>

            <div className="mt-12 pt-12 border-t border-white/5 space-y-6">
              <h3 className="font-display text-2xl text-on-surface tracking-tight flex items-center gap-3">
                <Key size={20} className="text-secondary" /> Security
              </h3>
              <p className="text-on-surface-variant font-body text-sm italic">
                Password management is handled via our secure OAuth provider. To change your credentials, please follow the provider's security protocol.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
