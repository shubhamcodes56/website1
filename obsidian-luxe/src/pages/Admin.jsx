import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import { Plus, Trash2, Package, Tag, DollarSign, Image as ImageIcon, FileText, ShieldCheck } from 'lucide-react';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    category: 'Watch'
  });

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, "products"));
    const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setProducts(prods);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "products"), {
        ...newProduct,
        price: parseFloat(newProduct.price),
        createdAt: new Date().toISOString()
      });
      setNewProduct({ name: '', price: '', description: '', image: '', category: 'Watch' });
      fetchProducts();
    } catch (err) {
      console.error("Error adding product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this artifact?")) {
      await deleteDoc(doc(db, "products", id));
      fetchProducts();
    }
  };

  const clearInventory = async () => {
    if (!window.confirm("Are you sure you want to PERMANENTLY delete ALL products from the vault?")) return;
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      alert("Inventory cleared successfully.");
      window.location.reload();
    } catch (err) {
      console.error("Error clearing inventory:", err);
      alert("Failed to clear inventory.");
    } finally {
      setLoading(false);
    }
  };

  const seedDatabase = async () => {
    const seedProducts = [
      { name: "Eclipse Chronograph", price: 12500, category: "Watch", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080", description: "Sapphire crystal and obsidian dial. Hand-assembled in Geneva." },
      { name: "Void Trench Coat", price: 3200, category: "Apparel", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2072", description: "Water-repellent technical silk with a matte obsidian finish." },
      { name: "Midnight Ring", price: 45000, category: "Jewelry", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070", description: "2.5ct black diamond set in recycled platinum." },
      { name: "Obsidian Card Holder", price: 850, category: "Accessory", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974", description: "Minimalist leather design with integrated RFID shielding." },
      { name: "Spectre Phantom", price: 450000, category: "Vehicle", image: "https://images.unsplash.com/photo-1631214524020-5e183976378e?q=80&w=2070", description: "All-electric grand tourer with a bespoke obsidian interior." },
      { name: "Glass Pavilion", price: 12500000, category: "Real Estate", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070", description: "Award-winning brutalist villa in the Swiss Alps." },
      { name: "Stellar Chronometer", price: 18900, category: "Watch", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=2000", description: "Celestial map complication with moon phase tracker." },
      { name: "Noir Blazer", price: 4200, category: "Apparel", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2000", description: "Tailored fit obsidian wool blend with silk lining." },
      { name: "Ethereal Necklace", price: 85000, category: "Jewelry", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=2000", description: "Floating emerald pendant on a 24k obsidian-gold chain." },
      { name: "Aero Roadster", price: 890000, category: "Vehicle", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070", description: "Open-top performance vehicle with carbon fiber monocoque." },
      { name: "Desert Oasis Estate", price: 45000000, category: "Real Estate", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071", description: "Ultra-private sanctuary in the heart of the Sahara." },
      { name: "Nebula Sunglasses", price: 850, category: "Accessory", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080", description: "Grade 5 titanium frame with polarized midnight lenses." },
      { name: "Midnight Cufflinks", price: 1200, category: "Jewelry", image: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=1974", description: "Sleek onyx set in brushed platinum." },
      { name: "Shadow Briefcase", price: 4500, category: "Accessory", image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=2070", description: "Italian full-grain leather with carbon fiber accents." },
      { name: "Lunar Pendant", price: 5600, category: "Jewelry", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070", description: "Rare moonstone in a geometric 14K rose gold cage." },
      { name: "Onyx Fountain Pen", price: 1800, category: "Accessory", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1974", description: "Solid obsidian barrel with a 14K gold nib." },
      { name: "Horizon Watch", price: 24000, category: "Watch", image: "https://images.unsplash.com/photo-1508685096489-7aac291ba597?q=80&w=1974", description: "Skeletonized movement with titanium integrated bracelet." },
      { name: "Monolith Speakers", price: 18500, category: "Accessory", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=2000", description: "Unidirectional sound from a carved basalt block." },
      { name: "Obsidian Private Jet", price: 45000000, category: "Vehicle", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2000", description: "Aerospace-grade titanium fuselage with a custom obsidian livery." },
      { name: "Deep Sea Submersible", price: 1200000, category: "Vehicle", image: "https://images.unsplash.com/photo-1518155317743-a8ff43ea6f5f?q=80&w=2000", description: "Personal two-person submersible in Signature Matte." },
      { name: "Titanium Chess Set", price: 12000, category: "Accessory", image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=2000", description: "Precision-milled titanium and obsidian pieces." },
      { name: "Carbon Fiber Wallet", price: 450, category: "Accessory", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974", description: "Minimalist RFID-protected carbon fiber weave." },
      { name: "Obsidian Mansion", price: 85000000, category: "Real Estate", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071", description: "A Brutalist masterpiece in the Swiss Alps. Private heliport included." },
      { name: "Stealth Yacht", price: 12000000, category: "Vehicle", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2070", description: "Radar-absorbent hull with a minimalist dark oak interior." },
      { name: "Aetheris Fragrance", price: 450, category: "Accessory", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2048", description: "Aged cedar and cold smoke in a hand-blown glass monolith." },
      { name: "Midnight Silk Scarf", price: 650, category: "Apparel", image: "https://images.unsplash.com/photo-1584917469896-3a507b703f17?q=80&w=1935", description: "Celestial map printed on heavy 32mm silk." },
      { name: "Obsidian Desk Mat", price: 350, category: "Accessory", image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?q=80&w=2070", description: "Recycled aerospace carbon fiber surface for precision work." },
      { name: "Neural Link Band", price: 95000, category: "Accessory", image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070", description: "Next-gen HMI crafted from polished liquid metal." },
      { name: "Void Umbrella", price: 750, category: "Accessory", image: "https://images.unsplash.com/photo-1520038410233-7141be7e6f97?q=80&w=2070", description: "Nano-treated hydrophobic fabric with a titanium frame." },
      { name: "Obsidian Headphones", price: 2800, category: "Accessory", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070", description: "Planar magnetic drivers with obsidian housing." },
      { name: "Midnight Suit", price: 15000, category: "Apparel", image: "https://images.unsplash.com/photo-1594932224828-b4b057b99c15?q=80&w=2080", description: "Super 200s wool with diamond-dust pinstripes." },
      { name: "Stellar Compass", price: 1200, category: "Accessory", image: "https://images.unsplash.com/photo-1530631673369-bc20fdb32ff8?q=80&w=2070", description: "Galactic-north aligned precision navigation tool." },
      { name: "Obsidian Chess Board", price: 5500, category: "Accessory", image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=2058", description: "Solid slab of obsidian etched with platinum lines." },
      { name: "Void Backpack", price: 2400, category: "Accessory", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1974", description: "Bulletproof dyneema with biometric locks." },
      { name: "Aetheris Gloves", price: 850, category: "Apparel", image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=2070", description: "Conductive leather with thermal regulation." },
      { name: "Midnight Candle", price: 180, category: "Accessory", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069", description: "Slow-burning black wax with an obsidian base." },
      { name: "Obsidian Desk Lamp", price: 3400, category: "Accessory", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1974", description: "Floating LED monolith using magnetic levitation." },
      { name: "Stellar Globe", price: 4200, category: "Accessory", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070", description: "Constellation globe that glows via kinetic energy." },
      { name: "Lunar Habitat Alpha", price: 125000000, category: "Real Estate", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2070", description: "Pre-fabricated luxury dwelling for low-gravity environments." }
    ];

    setLoading(true);
    try {
      for (const product of seedProducts) {
        await addDoc(collection(db, "products"), {
          ...product,
          createdAt: new Date().toISOString()
        });
      }
      alert("Inventory Synchronized Successfully.");
      fetchProducts();
    } catch (err) {
      console.error("Seed error:", err);
      alert("Failed to synchronize inventory.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 px-6 md:px-12 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-tight">Master Console</h1>
            <p className="text-zinc-500 mt-2">Manage the Obsidian Luxe global inventory and artifacts.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={seedDatabase}
                disabled={loading}
                className="px-8 py-4 bg-white text-black rounded-full text-xs uppercase tracking-widest font-bold hover:bg-zinc-200 transition-all disabled:opacity-50"
              >
                {loading ? 'Seeding...' : 'Seed Global Inventory'}
              </button>
              <button
                onClick={clearInventory}
                disabled={loading}
                className="px-8 py-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-red-500/20 transition-all disabled:opacity-50"
              >
                Clear Vault Inventory
              </button>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-white/5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-medium">Vault Online</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* New Artifact Form */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-8 border border-white/5 shadow-2xl"
            >
              <h2 className="font-serif text-2xl text-white mb-8 flex items-center gap-3">
                <Plus size={24} className="text-amber-500" />
                Forge New Artifact
              </h2>
              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">Artifact Name</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                    <input 
                      type="text" 
                      placeholder="e.g. Void Blade"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-amber-500/50 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">Valuation</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                      <input 
                        type="number" 
                        placeholder="Price"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-amber-500/50 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 px-4 text-white text-sm focus:border-amber-500/50 outline-none transition-all cursor-pointer"
                    >
                      <option value="Watch">Watch</option>
                      <option value="Apparel">Apparel</option>
                      <option value="Jewelry">Jewelry</option>
                      <option value="Accessory">Accessory</option>
                      <option value="Vehicle">Vehicle</option>
                      <option value="Real Estate">Real Estate</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">Visual Data (URL)</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                    <input 
                      type="text" 
                      placeholder="https://..."
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-amber-500/50 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">Descriptor</label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 text-zinc-600" size={16} />
                    <textarea 
                      placeholder="Technical specifications and story..."
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-amber-500/50 outline-none h-32 resize-none transition-all"
                      required
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-white text-black py-4 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-white transition-all disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Authorize and Deploy'}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Product List */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900/30 rounded-[2rem] p-8 border border-white/5 h-full">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl text-white flex items-center gap-3">
                  <Package size={24} className="text-amber-500" />
                  Active Inventory
                </h2>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{products.length} Artifacts</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[700px] pr-4 custom-scrollbar">
                {products.length === 0 && (
                  <div className="col-span-2 py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                    <p className="text-zinc-600 italic">Inventory is empty. Seed or Forge a new artifact.</p>
                  </div>
                )}
                {products.map((product) => (
                  <motion.div 
                    layout
                    key={product.id}
                    className="group bg-black/40 rounded-2xl p-4 flex gap-4 items-center border border-white/5 hover:border-amber-500/30 transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h3 className="text-white text-sm font-medium truncate">{product.name}</h3>
                      <p className="text-amber-500 text-xs mt-1 font-mono">${product.price.toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteProduct(product.id)}
                      className="p-3 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
