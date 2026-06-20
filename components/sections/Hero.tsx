'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Shield, Users, Trophy } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'
import { useGlobalState } from '../GlobalContext'
import { WordReveal } from '../ui/WordReveal'
import Magnetic from '../ui/Magnetic'

export default function Hero() {
  const { setIsAdmissionOpen } = useGlobalState();

  const handleExplore = () => {
    document.getElementById('welcome-world')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-frobels-dark text-frobels-cream min-h-[95vh] relative pt-12 pb-20 flex flex-col justify-center items-center overflow-hidden border-b border-frobels-brown/10">
      {/* Subtle pulsing background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-frobels-mid/10 blur-3xl animate-pulse pointer-events-none" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-frobels-green/5 blur-3xl animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />

      <div className="max-w-7xl mx-auto px-6 w-full text-center flex flex-col items-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-frobels-mid/40 border border-frobels-brown/20 text-frobels-cream px-4 py-1.5 rounded-full text-xs font-display font-semibold tracking-wider uppercase mb-6"
        >
          CBSE Affiliated · Est. {SCHOOL_IDENTITY.founded}
        </motion.div>

        {/* Display Heading */}
        <WordReveal 
          text="Shaping Tomorrow's Leaders, Today."
          className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-frobels-cream mb-6 max-w-4xl leading-[0.95]"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-body text-base sm:text-lg text-frobels-cream/80 max-w-2xl mb-10 leading-relaxed"
        >
          Premium residential education for middle-class families in Kamareddy. 
          CBSE curriculum · 190+ faculty · Nursery to Class X
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <Magnetic>
            <button 
              onClick={() => setIsAdmissionOpen(true)}
              className="w-full sm:w-auto bg-frobels-green text-frobels-cream hover:bg-frobels-mid hover:text-white font-display font-bold px-8 py-4 rounded-full shadow-xl transition-all border border-frobels-brown/10 flex items-center justify-center gap-2 group"
            >
              Apply for 2025–26
              <ArrowRight className="h-4.5 w-4.5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </Magnetic>

          <button 
            onClick={handleExplore}
            className="w-full sm:w-auto border border-frobels-cream/20 hover:border-frobels-cream text-frobels-cream hover:bg-white/5 font-display font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center"
          >
            Explore Campus
          </button>
        </motion.div>

        {/* Hero image card with floating stat badges */}
        <div className="relative w-full max-w-5xl rounded-3xl overflow-hidden border border-frobels-brown/20 shadow-2xl group">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8, type: 'spring' }}
            className="w-full h-[350px] sm:h-[450px] md:h-[550px] relative overflow-hidden"
          >
            <img 
              src={SCHOOL_IDENTITY.images.hero2} 
              alt="Frobels Campus Playground" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {/* Dark Overlay gradient at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-frobels-dark/80 via-transparent to-transparent" />
          </motion.div>

          {/* Floating Badges */}
          {/* Top Left Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, type: 'spring' }}
            className="absolute top-6 left-6 bg-frobels-dark/85 backdrop-blur-md border border-frobels-brown/20 rounded-xl px-4 py-3 flex items-center space-x-2.5 shadow-lg pointer-events-none select-none"
          >
            <div className="h-8 w-8 rounded-full bg-frobels-green flex items-center justify-center text-white">
              <Users className="h-4.5 w-4.5" />
            </div>
            <div className="text-left">
              <span className="block font-display font-extrabold text-sm text-frobels-cream leading-none">190+</span>
              <span className="block font-body text-[10px] text-frobels-cream/70 leading-tight">Faculty Members</span>
            </div>
          </motion.div>

          {/* Top Right Badge */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, type: 'spring' }}
            className="absolute top-6 right-6 bg-frobels-dark/85 backdrop-blur-md border border-frobels-brown/20 rounded-xl px-4 py-3 flex items-center space-x-2.5 shadow-lg pointer-events-none select-none"
          >
            <div className="h-8 w-8 rounded-full bg-frobels-brown flex items-center justify-center text-white">
              <Shield className="h-4.5 w-4.5" />
            </div>
            <div className="text-left">
              <span className="block font-display font-extrabold text-sm text-frobels-cream leading-none">Est. 2002</span>
              <span className="block font-body text-[10px] text-frobels-cream/70 leading-tight">Heritage of Excellence</span>
            </div>
          </motion.div>

          {/* Bottom Left Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, type: 'spring' }}
            className="absolute bottom-6 left-6 bg-frobels-dark/85 backdrop-blur-md border border-frobels-brown/20 rounded-xl px-4 py-3 flex items-center space-x-2.5 shadow-lg pointer-events-none select-none"
          >
            <div className="h-8 w-8 rounded-full bg-frobels-green flex items-center justify-center text-white">
              <Star className="h-4.5 w-4.5" />
            </div>
            <div className="text-left">
              <span className="block font-display font-extrabold text-sm text-frobels-cream leading-none">CBSE Board</span>
              <span className="block font-body text-[10px] text-frobels-cream/70 leading-tight">Standardized Syllabus</span>
            </div>
          </motion.div>

          {/* Bottom Right Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: 'spring' }}
            className="absolute bottom-6 right-6 bg-frobels-dark/85 backdrop-blur-md border border-frobels-brown/20 rounded-xl px-4 py-3 flex items-center space-x-2.5 shadow-lg pointer-events-none select-none"
          >
            <div className="h-8 w-8 rounded-full bg-frobels-mid flex items-center justify-center text-white">
              <Trophy className="h-4.5 w-4.5" />
            </div>
            <div className="text-left">
              <span className="block font-display font-extrabold text-sm text-frobels-cream leading-none">Kamareddy&apos;s #1</span>
              <span className="block font-body text-[10px] text-frobels-cream/70 leading-tight">Premier Residential School</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
