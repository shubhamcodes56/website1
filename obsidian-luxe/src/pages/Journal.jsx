import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: "The Alchemy of Obsidian: From Earth to Artifact",
    category: "Craftsmanship",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1515405290399-fcd57837a457?q=80&w=2000",
    excerpt: "Discover the deep-earth origins of our signature material and the extreme temperatures required to harness its crystalline beauty."
  },
  {
    id: 2,
    title: "Aetheris: Designing the Future of Luxury",
    category: "Design Philosophy",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000",
    excerpt: "Exploring the intersection of brutalist architecture and fluid organic forms in the Aetheris collection."
  },
  {
    id: 3,
    title: "The Art of Silence: Why Minimalist Spaces Matter",
    category: "Lifestyle",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2000",
    excerpt: "How our curated objects transform living spaces into sanctuaries of focused tranquility."
  },
  {
    id: 4,
    title: "Beyond the Horizon: The Stellar Series Process",
    category: "Innovation",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2000",
    excerpt: "A deep dive into the computational design methods used to create the intricate geometries of the Stellar series."
  }
];

const Journal = () => {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary mb-4 block">The Editorial</span>
          <h1 className="font-display text-6xl md:text-8xl text-on-surface tracking-tighter mb-8">THE JOURNAL</h1>
          <p className="font-body text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
            Exploring the narratives of craftsmanship, philosophy, and the relentless pursuit of aesthetic perfection.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-[21/9] rounded-3xl overflow-hidden mb-20 group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000" 
            alt="Featured article" 
            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-12">
            <div className="max-w-3xl">
              <span className="font-label text-[10px] uppercase tracking-widest text-secondary mb-4 block">Cover Story</span>
              <h2 className="font-display text-4xl md:text-6xl text-white mb-6 group-hover:text-secondary transition-colors">Digital Soul: The Ghost in the Machine</h2>
              <p className="text-white/60 font-body text-lg mb-8 line-clamp-2">
                As physical and digital realities blur, we examine the role of tangible artifacts in a virtual world.
              </p>
              <button className="flex items-center gap-3 text-white font-label text-xs uppercase tracking-widest group/btn">
                Read the Essay <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-8 relative">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute top-6 left-6 px-3 py-1 bg-black/50 backdrop-blur-xl border border-white/10 rounded-full">
                  <span className="text-[10px] font-label text-secondary uppercase tracking-widest">{article.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-6 mb-4 text-on-surface-variant font-label text-[9px] uppercase tracking-widest">
                <span className="flex items-center gap-2"><Clock size={12} /> {article.readTime}</span>
                <span className="flex items-center gap-2"><BookOpen size={12} /> Story</span>
              </div>
              <h3 className="font-display text-3xl text-on-surface mb-4 group-hover:text-secondary transition-colors tracking-tight">
                {article.title}
              </h3>
              <p className="text-on-surface-variant font-body leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <div className="w-12 h-[1px] bg-white/20 group-hover:w-24 group-hover:bg-secondary transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Newsletter / Circle CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-16 watermorphic rounded-[3rem] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />
          <h2 className="font-display text-5xl text-on-surface mb-6 tracking-tighter">Enter the Obsidian Circle</h2>
          <p className="text-on-surface-variant font-body max-w-xl mx-auto mb-10">
            Weekly perspectives on high-craft, exclusive insights into upcoming series, and priority access to limited acquisitions.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Your digital address" 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-secondary transition-colors text-on-surface"
            />
            <button className="btn-primary whitespace-nowrap">Join</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Journal;
