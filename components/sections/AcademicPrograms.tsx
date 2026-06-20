'use client'
import { motion } from 'framer-motion'
import { Smile, Award, Book, GraduationCap, ArrowRight } from 'lucide-react'
import { ACADEMIC_PROGRAMS } from '@/lib/school-data'
import { useGlobalState } from '../GlobalContext'

const ICON_MAP: Record<string, React.ReactNode> = {
  smile: <Smile className="h-6 w-6" />,
  award: <Award className="h-6 w-6" />,
  book: <Book className="h-6 w-6" />,
  'graduation-cap': <GraduationCap className="h-6 w-6" />
};

export default function AcademicPrograms() {
  const { setIsAdmissionOpen } = useGlobalState();

  return (
    <section className="bg-frobels-dark py-24 text-frobels-cream border-b border-frobels-brown/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Academics
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-cream">
            ACADEMIC PROGRAMS
          </h2>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMIC_PROGRAMS.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: 'spring', damping: 18, stiffness: 100 }}
              className="bg-frobels-mid/30 border border-frobels-brown/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-[420px] transition-all duration-300 hover:bg-frobels-mid/50 hover:border-frobels-green hover:shadow-2xl hover:scale-[1.02] group relative overflow-hidden"
            >
              {/* Top Details */}
              <div>
                {/* Icon box */}
                <div className="h-12 w-12 rounded-2xl bg-frobels-green text-frobels-cream flex items-center justify-center mb-6">
                  {ICON_MAP[prog.icon]}
                </div>

                <span className="text-[10px] font-body font-bold text-frobels-brown uppercase tracking-wider block mb-1">
                  {prog.classes}
                </span>
                
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-frobels-cream mb-3 leading-snug">
                  {prog.title}
                </h3>
                
                <p className="font-body text-xs sm:text-sm text-frobels-cream/70 mb-4 group-hover:text-frobels-cream/90 transition-colors">
                  {prog.description}
                </p>

                <p className="font-body text-[11px] sm:text-xs text-frobels-cream/50 leading-relaxed group-hover:opacity-100 opacity-80 transition-opacity">
                  {prog.details}
                </p>
              </div>

              {/* Bottom Details (Pricing & Action) */}
              <div className="pt-6 border-t border-frobels-brown/10 mt-6 flex items-center justify-between">
                <div>
                  <span className="block text-[9px] font-body text-frobels-brown uppercase tracking-widest leading-none mb-1">Tuition from</span>
                  <span className="font-display font-extrabold text-lg text-frobels-cream">
                    ₹{prog.baseFee.toLocaleString('en-IN')}
                  </span>
                </div>

                <button 
                  onClick={() => setIsAdmissionOpen(true)}
                  className="h-10 w-10 rounded-full bg-frobels-green text-frobels-cream flex items-center justify-center hover:bg-frobels-mid hover:text-white transition-colors group-hover:scale-105"
                >
                  <ArrowRight className="h-4.5 w-4.5 transform group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Gradient card glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-frobels-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
