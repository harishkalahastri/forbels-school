'use client'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { CHAIRMAN_MESSAGE } from '@/lib/school-data'

export default function ChairmanDesk() {
  return (
    <section className="bg-frobels-cream py-24 text-frobels-dark border-b border-frobels-brown/15 relative overflow-hidden">
      {/* Absolute Decorative elements */}
      <div className="absolute top-10 left-10 text-frobels-brown/10 pointer-events-none select-none">
        <Quote className="h-64 w-64 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h-14 w-14 rounded-full bg-frobels-green/10 text-frobels-green flex items-center justify-center mb-8"
        >
          <Quote className="h-6 w-6" />
        </motion.div>

        {/* Large Quote Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-frobels-dark leading-relaxed mb-10 max-w-3xl italic"
        >
          &ldquo;{CHAIRMAN_MESSAGE.quote}&rdquo;
        </motion.p>

        {/* Signature details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Signature Line */}
          <div className="w-16 h-0.5 bg-frobels-brown/30 mb-4 rounded-full" />
          <span className="font-display font-extrabold text-lg text-frobels-dark tracking-tight leading-none mb-1.5">
            {CHAIRMAN_MESSAGE.name}
          </span>
          <span className="font-body text-xs font-semibold text-frobels-brown uppercase tracking-widest">
            {CHAIRMAN_MESSAGE.title}
          </span>
        </motion.div>

      </div>
    </section>
  )
}
