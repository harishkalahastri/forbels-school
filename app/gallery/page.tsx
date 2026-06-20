'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Image as ImageIcon, Eye } from 'lucide-react'
import { GALLERY_DATA } from '@/lib/school-data'
import { WordReveal } from '@/components/ui/WordReveal'

type FilterCategory = 'all' | 'campus' | 'sports' | 'academics' | 'hostel' | 'dining';

const CATEGORIES: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'campus', label: 'Campus' },
  { id: 'sports', label: 'Sports & Games' },
  { id: 'academics', label: 'Academics' },
  { id: 'hostel', label: 'Hostel Life' },
  { id: 'dining', label: 'Dining' }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');

  const filteredImages = activeCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(img => img.category === activeCategory);

  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Media Wall
          </span>
          <WordReveal 
            text="CAMPUS GALLERY"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Browse snapshots of daily residential classes, laboratory sessions, sports, and structural campus assets.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-frobels-brown/10 pb-4 max-w-3xl mx-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-display font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all border ${
                activeCategory === cat.id
                  ? 'bg-frobels-green border-frobels-green text-frobels-cream shadow-md'
                  : 'bg-transparent border-transparent text-frobels-dark/75 hover:text-frobels-green'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-frobels-brown/15 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group relative cursor-pointer h-64"
              >
                <img 
                  src={img.src} 
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-frobels-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-left">
                  <div className="flex justify-end">
                    <div className="h-8 w-8 rounded-full bg-frobels-green/20 text-frobels-green flex items-center justify-center">
                      <Eye className="h-4.5 w-4.5 text-white" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[9px] font-body font-bold text-frobels-green uppercase tracking-wider block mb-1">
                      {img.category}
                    </span>
                    <h4 className="font-display font-bold text-sm text-frobels-cream leading-tight">
                      {img.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  )
}
