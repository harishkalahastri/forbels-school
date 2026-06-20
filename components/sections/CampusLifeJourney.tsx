'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, BookOpen, FlaskConical, Trophy, Palette, Home, Clock, ArrowRight } from 'lucide-react'
import { DAILY_TIMELINE } from '@/lib/school-data'

const ICON_MAP: Record<string, React.ReactNode> = {
  sun: <Sun className="h-6 w-6" />,
  'book-open': <BookOpen className="h-6 w-6" />,
  flask: <FlaskConical className="h-6 w-6" />,
  trophy: <Trophy className="h-6 w-6" />,
  palette: <Palette className="h-6 w-6" />,
  home: <Home className="h-6 w-6" />
};

export default function CampusLifeJourney() {
  const [activeStep, setActiveStep] = useState(0);

  const current = DAILY_TIMELINE[activeStep];

  return (
    <section className="bg-frobels-cream py-24 text-frobels-dark border-b border-frobels-brown/15">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Day In the Life
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-dark">
            A DAY AT FROBELS
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Timeline select column */}
          <div className="lg:col-span-5 relative flex flex-col space-y-4">
            
            {/* Connecting line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-frobels-brown/20 hidden sm:block" />

            {DAILY_TIMELINE.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStep(idx)}
                  className="flex items-center text-left space-x-4 p-4 rounded-2xl relative transition-all z-10 w-full group outline-none"
                >
                  {/* Circle number */}
                  <div className={`h-12 w-12 rounded-full shrink-0 flex items-center justify-center font-display font-bold text-sm border transition-all ${
                    isActive 
                      ? 'bg-frobels-green border-frobels-green text-frobels-cream shadow-md scale-105' 
                      : 'bg-frobels-cream border-frobels-brown/30 text-frobels-brown hover:border-frobels-green hover:text-frobels-green'
                  }`}>
                    {step.step}
                  </div>

                  {/* Text details */}
                  <div className="flex-grow select-none">
                    <span className={`block font-display font-bold text-sm tracking-tight transition-colors ${
                      isActive ? 'text-frobels-green text-base' : 'text-frobels-dark/80 group-hover:text-frobels-green'
                    }`}>
                      {step.title}
                    </span>
                    <span className="text-[10px] sm:text-xs font-body text-frobels-brown mt-0.5 block flex items-center gap-1">
                      <Clock className="h-3 w-3 shrink-0" />
                      {step.time}
                    </span>
                  </div>

                  <ArrowRight className={`h-4 w-4 shrink-0 transition-all ${
                    isActive ? 'text-frobels-green translate-x-1' : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 text-frobels-brown'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right: Content details panel */}
          <div className="lg:col-span-7 bg-frobels-warm border border-frobels-brown/15 rounded-3xl p-8 sm:p-10 shadow-xl h-[350px] sm:h-[300px] md:h-[280px] lg:h-[320px] flex flex-col justify-center relative overflow-hidden">
            
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-frobels-green/5 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-start text-left"
              >
                {/* Step Icon */}
                <div className="h-14 w-14 rounded-2xl bg-frobels-green/10 text-frobels-green flex items-center justify-center mb-6">
                  {ICON_MAP[current.icon]}
                </div>

                {/* Subtitle / time */}
                <div className="flex items-center space-x-2 text-xs font-body font-semibold text-frobels-brown uppercase tracking-wider mb-2">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{current.time}</span>
                </div>

                {/* Title */}
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-dark mb-4">
                  {current.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm sm:text-base text-frobels-dark/80 leading-relaxed max-w-xl">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  )
}
