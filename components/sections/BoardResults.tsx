'use client'
import { motion } from 'framer-motion'
import { Award, Download, ArrowRight } from 'lucide-react'

export default function BoardResults() {
  const handleDownload = () => {
    window.open('https://www.frobelsschool.com/mpd/Result-2024-25-10th-Class.pdf', '_blank')
  }

  return (
    <section className="bg-frobels-cream py-20 text-frobels-dark border-b border-frobels-brown/15 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-frobels-green/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green bg-frobels-green/10 px-4 py-1.5 rounded-full mb-4"
          >
            <Award className="h-4 w-4" />
            Academic Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-4xl sm:text-5xl leading-none tracking-tight text-frobels-dark mb-4"
          >
            100% CBSE CLASS X RESULTS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-body text-sm sm:text-base text-frobels-dark/80 leading-relaxed max-w-xl mx-auto"
          >
            Congratulations to all our bright students, dedicated parents, and tireless educators for securing outstanding scores in the March 2025 examinations.
          </motion.p>
        </div>

        {/* Results Banner Frame */}
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-frobels-brown/15 max-w-5xl mx-auto bg-white group"
        >
          <img 
            src="/results-banner.jpg" 
            alt="Frobels High School 100% Results - Class X Board Results 2025" 
            className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-101" 
          />
          {/* Subtle gold overlay border */}
          <div className="absolute inset-0 border-[6px] border-frobels-brown/5 rounded-3xl pointer-events-none" />
        </motion.div>

        {/* Download Action */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={handleDownload}
            className="bg-frobels-dark hover:bg-frobels-green text-frobels-cream font-display font-bold px-8 py-4 rounded-full shadow-lg transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Download className="h-4.5 w-4.5" />
            Download PDF Marks Sheet
          </button>
          
          <button 
            onClick={() => window.open('https://www.frobelsschool.com/mpd/Result-2024-25-10th-Class.pdf', '_blank')}
            className="font-display font-bold text-sm text-frobels-green hover:text-frobels-mid transition-colors flex items-center gap-1"
          >
            View Official CBSE Gazette
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
