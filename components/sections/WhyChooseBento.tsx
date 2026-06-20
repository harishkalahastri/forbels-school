'use client'
import { motion, Variants } from 'framer-motion'
import { GraduationCap, BookOpen, Home, Star, ArrowUpRight } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'

export default function WhyChooseBento() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 18, stiffness: 100 }
    }
  };

  return (
    <section className="bg-frobels-dark py-24 text-frobels-cream border-b border-frobels-brown/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Why Frobels
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-cream">
            WHY PARENTS CHOOSE OUR SCHOOL
          </h2>
        </div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1 - Large Campus Card (Spans 2 cols on md) */}
          <motion.div 
            variants={cardVariants}
            className="md:col-span-2 relative h-[300px] rounded-3xl overflow-hidden border border-frobels-brown/20 group cursor-pointer shadow-lg"
          >
            <img 
              src={SCHOOL_IDENTITY.images.hero1} 
              alt="World-Class Campus" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-frobels-dark/95 via-frobels-dark/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left flex items-end justify-between">
              <div>
                <span className="inline-block text-[9px] font-body font-bold text-frobels-cream bg-frobels-green px-2.5 py-1 rounded-full uppercase tracking-widest mb-3.5 leading-none">
                  Amenities
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-cream leading-tight">World-Class Campus</h3>
                <p className="font-body text-xs sm:text-sm text-frobels-cream/85 mt-2">{SCHOOL_IDENTITY.location}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-frobels-green hover:bg-frobels-mid text-white flex items-center justify-center transition-colors shrink-0">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>
          </motion.div>

          {/* Card 2 - Highly Experienced Faculty (Small Card) */}
          <motion.div 
            variants={cardVariants}
            className="bg-frobels-cream text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-300 shadow-md group"
          >
            <div className="h-12 w-12 rounded-2xl bg-frobels-dark/5 flex items-center justify-center text-frobels-green">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="text-left mt-10">
              <h3 className="font-display font-extrabold text-xl leading-snug mb-2 group-hover:text-frobels-green transition-colors">Experienced Faculty</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                Over 190+ highly trained, devoted, and results-oriented educators shaping tomorrow&apos;s leaders.
              </p>
            </div>
          </motion.div>

          {/* Card 3 - CBSE Curriculum (Small Card) */}
          <motion.div 
            variants={cardVariants}
            className="bg-frobels-cream text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-300 shadow-md group"
          >
            <div className="h-12 w-12 rounded-2xl bg-frobels-dark/5 flex items-center justify-center text-frobels-green">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="text-left mt-10">
              <h3 className="font-display font-extrabold text-xl leading-snug mb-2 group-hover:text-frobels-green transition-colors">CBSE Curriculum</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                Structured academic excellence from Nursery to Class X using integrated learning frameworks.
              </p>
            </div>
          </motion.div>

          {/* Card 4 - Large Sports Programs (Dark Card, "+ 10" style) */}
          <motion.div 
            variants={cardVariants}
            className="md:col-span-2 bg-frobels-mid text-frobels-cream rounded-3xl p-8 border border-frobels-brown/20 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-300 shadow-lg group relative overflow-hidden"
          >
            {/* Background vector accents */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-frobels-green/20 blur-xl pointer-events-none" />
            
            <div className="flex items-start justify-between">
              <div>
                <span className="font-display font-extrabold text-6xl tracking-tight text-frobels-green block mb-1">
                  + 10
                </span>
                <span className="font-body text-xs font-bold text-frobels-cream/65 uppercase tracking-wider block">
                  Sports Programs
                </span>
              </div>
              <div className="h-10 w-10 rounded-full bg-frobels-green text-white flex items-center justify-center">
                <Star className="h-5 w-5 fill-current" />
              </div>
            </div>

            <div className="text-left mt-10">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl mb-2">Structured Sports & Athletics</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-cream/80 leading-relaxed max-w-xl">
                Karate, Dance, Yoga, Cricket, Volleyball, Basketball, Kabaddi, Kho Kho, and physical fitness modules inside our grand playing arena.
              </p>
            </div>
          </motion.div>

          {/* Card 5 - Boarding Facilities */}
          <motion.div 
            variants={cardVariants}
            className="bg-frobels-cream text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-300 shadow-md group"
          >
            <div className="h-12 w-12 rounded-2xl bg-frobels-dark/5 flex items-center justify-center text-frobels-green">
              <Home className="h-6 w-6" />
            </div>
            <div className="text-left mt-10">
              <h3 className="font-display font-extrabold text-xl leading-snug mb-2 group-hover:text-frobels-green transition-colors">Residential Facilities</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                Wholesome AC dormitories, a large 300-seater dining hall serving organic diets, and 24/7 security.
              </p>
            </div>
          </motion.div>

          {/* Card 6 - Beyond Academics */}
          <motion.div 
            variants={cardVariants}
            className="md:col-span-2 bg-frobels-cream text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-300 shadow-md group"
          >
            <div className="flex justify-between items-start">
              <div className="h-12 w-12 rounded-2xl bg-frobels-dark/5 flex items-center justify-center text-frobels-green">
                <Star className="h-6 w-6" />
              </div>
              <span className="text-[10px] bg-frobels-dark text-frobels-cream px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">
                Holistic
              </span>
            </div>
            <div className="text-left mt-10">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl mb-2 group-hover:text-frobels-green transition-colors">Beyond Academics</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                Developing personal handwriting with calligraphy training, and organizing curated educational field trips and exchange programs.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
