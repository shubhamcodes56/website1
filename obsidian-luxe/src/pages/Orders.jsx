import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Package, Clock, CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!auth.currentUser) {
        setLoading(false);
        return;
      }

      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', auth.currentUser.uid),
          orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const ordersData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        }));

        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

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
          <div className="absolute inset-0 flex items-center justify-center font-display text-[10px] text-secondary tracking-widest uppercase">
            History
          </div>
        </div>
      </div>
    );
  }

  if (!auth.currentUser) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="watermorphic p-12 rounded-3xl max-w-md"
        >
          <h2 className="font-display text-3xl mb-4 text-on-surface tracking-tighter">Access Denied</h2>
          <p className="text-on-surface-variant font-body mb-8">
            Please sign in to view your exclusive order history.
          </p>
          <Link to="/auth" className="btn-primary">Sign In Now</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-10 max-w-container-max mx-auto">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-display text-5xl mb-12 text-on-surface tracking-tighter"
      >
        Your Heritage
      </motion.h1>

      {orders.length === 0 ? (
        <div className="watermorphic p-12 rounded-3xl text-center">
          <ShoppingBag size={48} className="mx-auto mb-6 text-on-surface-variant opacity-20" />
          <p className="text-on-surface-variant font-body text-lg">You haven't acquired any pieces yet.</p>
          <Link to="/shop" className="text-secondary font-label text-xs uppercase tracking-widest mt-4 inline-block hover:underline">
            Begin Your Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="watermorphic rounded-3xl overflow-hidden border border-white/5"
            >
              <div className="p-8 border-b border-white/5 flex flex-wrap justify-between items-center gap-6 bg-white/[0.02]">
                <div className="flex gap-10">
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">Acquisition ID</p>
                    <p className="font-body text-sm text-on-surface">#{order.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">Date</p>
                    <p className="font-body text-sm text-on-surface">{order.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">Total Value</p>
                    <p className="font-display text-on-surface">${order.total.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                  <CheckCircle2 size={14} className="text-secondary" />
                  <span className="text-[10px] font-label uppercase tracking-widest text-secondary">Secured</span>
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-variant flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-display text-on-surface">{item.name}</p>
                        <p className="text-xs text-on-surface-variant font-body">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-display text-on-surface text-sm">${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-6 md:border-l md:border-white/5 md:pl-12">
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Delivery Address</p>
                    <p className="font-body text-sm text-on-surface leading-relaxed">
                      {order.shippingDetails.fullName}<br />
                      {order.shippingDetails.address}<br />
                      {order.shippingDetails.city}, {order.shippingDetails.zip}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Payment Method</p>
                    <div className="flex items-center gap-2 text-on-surface">
                      <Package size={14} />
                      <p className="font-body text-sm uppercase">{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
