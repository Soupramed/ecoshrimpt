"use client";

import Image from "next/image";
import { Search, ShoppingCart, Plus, Star } from "lucide-react";
import Link from "next/link";

// Mock data for Marketplace based on Stitch design
const products = [
  {
    id: 1,
    name: "Pakan Udang Premium",
    price: "Rp 150.000",
    rating: 4.8,
    sold: "1.2k+",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=400&h=400",
    category: "Pakan",
  },
  {
    id: 2,
    name: "Pupuk Organik Chitosan",
    price: "Rp 85.000",
    rating: 4.9,
    sold: "850+",
    image: "https://images.unsplash.com/photo-1592982537447-6f296dbed0f4?auto=format&fit=crop&q=80&w=400&h=400",
    category: "Pupuk",
  },
  {
    id: 3,
    name: "Probiotik Air Tambak",
    price: "Rp 120.000",
    rating: 4.7,
    sold: "500+",
    image: "https://images.unsplash.com/photo-1579546929662-711aa81148cf?auto=format&fit=crop&q=80&w=400&h=400",
    category: "Probiotik",
  },
  {
    id: 4,
    name: "Kincir Air Otomatis",
    price: "Rp 2.500.000",
    rating: 5.0,
    sold: "120+",
    image: "https://images.unsplash.com/photo-1544498308-3cb7217dc3e1?auto=format&fit=crop&q=80&w=400&h=400",
    category: "Peralatan",
  },
];

export default function MarketplacePage() {
  return (
    <div className="min-h-dvh bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-[var(--ocean-green)]/10 px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-foreground">Marketplace</h1>
          <div className="relative">
            <ShoppingCart size={24} className="text-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--orange-shrimp)] text-white text-[10px] font-bold flex items-center justify-center border-2 border-background">
              3
            </span>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input 
            type="text" 
            placeholder="Cari produk EcoShrimp..." 
            className="w-full bg-white border border-[var(--ocean-green)]/15 rounded-full py-2.5 pl-11 pr-4 text-sm font-medium focus:outline-none focus:border-[var(--ocean-green)] focus:ring-2 focus:ring-[var(--ocean-green)]/20 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 py-4 overflow-x-auto hide-scrollbar">
        <div className="flex items-center gap-2 min-w-max">
          {["Semua", "Pakan", "Pupuk", "Probiotik", "Peralatan"].map((cat, i) => (
            <button 
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                i === 0 
                  ? "bg-[var(--ocean-green)] text-white shadow-md shadow-[var(--ocean-green)]/20" 
                  : "bg-white text-foreground/70 border border-[var(--ocean-green)]/10 hover:bg-[var(--seafoam-mint)]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Link href={`/marketplace/${product.id}`} key={product.id} className="bg-white rounded-2xl overflow-hidden border border-[var(--ocean-green)]/10 shadow-sm hover:shadow-md transition-shadow group">
            {/* Image Container */}
            <div className="relative aspect-square bg-[var(--seafoam-mint)]/20 overflow-hidden p-3">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
              <Image 
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 left-2 z-20 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                <Star size={10} className="text-amber-400 fill-amber-400" />
                <span className="text-[10px] font-bold text-foreground">{product.rating}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-3">
              <div className="text-[10px] font-semibold text-[var(--ocean-green)] mb-1 uppercase tracking-wider">{product.category}</div>
              <h3 className="text-sm font-bold text-foreground leading-tight mb-2 line-clamp-2 min-h-[40px]">
                {product.name}
              </h3>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <div className="text-[10px] text-foreground/50 mb-0.5">{product.sold} terjual</div>
                  <div className="text-sm font-extrabold text-[var(--orange-shrimp)]">{product.price}</div>
                </div>
                <button className="w-8 h-8 rounded-full bg-[var(--orange-shrimp)] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md shadow-[var(--orange-shrimp)]/30">
                  <Plus size={16} strokeWidth={3} />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
