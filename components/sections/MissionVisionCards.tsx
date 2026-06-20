'use client'
import { motion } from 'framer-motion'
import { Compass, Lightbulb } from 'lucide-react'
import { MISSION, VISION } from '@/lib/school-data'

export default function MissionVisionCards() {
  return (
    <section className="bg-frobels-dark py-24 text-frobels-cream border-b border-frobels-brown/10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        
        {/* Mission Card - Cream Background, Dark Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', damping: 18 }}
          className="bg-frobels-cream text-frobels-dark rounded-3xl p-8 sm:p-10 border border-frobels-brown/15 shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="h-12 w-12 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center mb-6">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="font-display font-extrabold text-2xl mb-4 uppercase tracking-tight text-frobels-dark">Our Mission</h3>
            <p className="font-body text-sm sm:text-base text-frobels-dark/85 leading-relaxed italic">
              &ldquo;{MISSION}&rdquo;
            </p>
          </div>
          <div className="mt-8 pt-4 border-t border-frobels-brown/15 text-[10px] uppercase font-bold tracking-widest text-frobels-brown">
            Philosophical Core
          </div>
        </motion.div>

        {/* Vision Card - White Background, Dark Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', damping: 18 }}
          className="bg-white text-frobels-dark rounded-3xl p-8 sm:p-10 border border-frobels-brown/15 shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="h-12 w-12 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center mb-6">
              <Lightbulb className="h-6 w-6" />
            </div>
            <h3 className="font-display font-extrabold text-2xl mb-4 uppercase tracking-tight text-frobels-dark">Our Vision</h3>
            <p className="font-body text-sm sm:text-base text-frobels-dark/85 leading-relaxed italic">
              &ldquo;{VISION}&rdquo;
            </p>
          </div>
          <div className="mt-8 pt-4 border-t border-frobels-brown/15 text-[10px] uppercase font-bold tracking-widest text-frobels-brown">
            Developmental Target
          </div>
        </motion.div>

      </div>
    </section>
  )
}
