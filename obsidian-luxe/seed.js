import { db } from './src/firebase.js';
import { collection, addDoc } from 'firebase/firestore';

const seedProducts = async () => {
  const products = [
    {
      name: "Obsidian Void Chronograph",
      price: 12500,
      category: "Timepieces",
      description: "A masterpiece of dark engineering, featuring a sapphire crystal and obsidian dial.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
      featured: true,
      createdAt: new Date()
    },
    {
      name: "Aetheris Silk Gown",
      price: 8900,
      category: "Couture",
      description: "Hand-woven lunar silk gown with watermorphic silver embroidery.",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
      featured: true,
      createdAt: new Date()
    },
    {
      name: "Nocturne Leather Briefcase",
      price: 4200,
      category: "Leather",
      description: "Full-grain obsidian calfskin leather with skeuomorphic titanium hardware.",
      image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800",
      featured: false,
      createdAt: new Date()
    },
    {
      name: "Stellar Carbon Fountain Pen",
      price: 1800,
      category: "Writing",
      description: "Forged from aerospace carbon fiber with a 24k gold nib.",
      image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800",
      featured: false,
      createdAt: new Date()
    },
    {
      name: "Aetheris Prime Fragrance",
      price: 350,
      category: "Scent",
      description: "Notes of cold obsidian, lunar jasmine, and deep space ozone.",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      featured: true,
      createdAt: new Date()
    },
    {
      name: "Void Edition Headphones",
      price: 2400,
      category: "Technology",
      description: "Active acoustic void technology with obsidian-infused drivers.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
      featured: false,
      createdAt: new Date()
    }
  ];

  try {
    for (const product of products) {
      await addDoc(collection(db, "products"), product);
      console.log(`Added: ${product.name}`);
    }
    console.log("Seeding complete!");
  } catch (error) {
    console.error("Error seeding products:", error);
  }
};

seedProducts();
