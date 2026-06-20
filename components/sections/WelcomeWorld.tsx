'use client'
import { motion, Variants } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'

const BULLETS = [
  "Among the top CBSE Residential Schools in Kamareddy District",
  "Resilient, motivated, and resourceful young minds",
  "Multi-level teaching by dedicated and determined faculty",
  "AC Dormitories under complete boarding supervision",
  "Healthy nutritious meals in our central dining hall",
  "All-round personality development through structured sports and arts"
];

export default function WelcomeWorld() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="welcome-world" className="bg-frobels-warm py-24 text-frobels-dark border-b border-frobels-brown/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Content Side */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3"
          >
            Our Story
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-6"
          >
            WELCOME TO <br />
            <span className="text-frobels-green">FROBELS WORLD</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-body text-sm sm:text-base text-frobels-dark/80 leading-relaxed mb-8 max-w-xl"
          >
            Frobels Residential High School was founded in 2002 by Sri Venkata Ramana Reddy Garu to promote corporate-level education for middle-class families in Kamareddy. We actively foster lateral thinking, resilience, and a deep-rooted sense of social responsibility.
          </motion.p>

          {/* Staggered Bullet List */}
          <motion.ul 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 w-full"
          >
            {BULLETS.map((bullet, idx) => (
              <motion.li 
                key={idx}
                variants={itemVariants}
                className="flex items-start space-x-3 text-xs sm:text-sm font-body text-frobels-dark/95 leading-snug"
              >
                <CheckCircle2 className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              href="/about"
              className="bg-frobels-dark text-frobels-cream hover:bg-frobels-mid hover:text-white font-display font-bold px-7 py-3.5 rounded-full shadow-lg transition-colors flex items-center gap-2 group border border-frobels-brown/10"
            >
              Our Full Story
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Right Image Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="lg:col-span-5 relative w-full h-[400px] sm:h-[500px] rounded-3xl overflow-hidden border border-frobels-brown/20 shadow-2xl group"
        >
          <img 
            src={SCHOOL_IDENTITY.images.about} 
            alt="Frobels Classroom Study" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          {/* Subtle gold overlay ring decoration */}
          <div className="absolute inset-0 border-[10px] border-frobels-brown/5 rounded-3xl pointer-events-none" />
        </motion.div>

      </div>
    </section>
  )
}
