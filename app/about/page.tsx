'use client'
import { motion } from 'framer-motion'
import { Shield, Target, Compass, BookOpen, Quote } from 'lucide-react'
import { SCHOOL_IDENTITY, MISSION, VISION, CHAIRMAN_MESSAGE } from '@/lib/school-data'
import { WordReveal } from '@/components/ui/WordReveal'

export default function AboutPage() {
  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            About Our Institution
          </span>
          <WordReveal 
            text="FROBELS RESIDENTIAL HIGH SCHOOL"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Established in 2002 to promote corporate-level education for families in Kamareddy, Telangana.
          </p>
        </div>
      </section>

      {/* Main Core Values & Philosophy */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Philosophy Info */}
        <div className="text-left flex flex-col items-start">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3">
            Our Foundation
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight mb-6">
            EDUCATION BUILT ON VALUES
          </h2>
          <p className="font-body text-sm sm:text-base text-frobels-dark/80 leading-relaxed mb-6">
            Frobels Residential High School is dedicated to nurturing young minds with a robust sense of personal responsibility, academic determination, and creative resourcefulness. We follow the CBSE curriculum, offering extensive boarding care and multi-level educational modules.
          </p>
          <div className="space-y-4 w-full">
            <div className="flex gap-4 p-4 bg-white border border-frobels-brown/15 rounded-2xl shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <Compass className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <h4 className="font-display font-bold text-sm text-frobels-dark">Holistic Approach</h4>
                <p className="text-xs text-frobels-dark/70 mt-0.5">Encouraging sports, dance, yoga, and handwriting calligraphy programs alongside board exams preparation.</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white border border-frobels-brown/15 rounded-2xl shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <h4 className="font-display font-bold text-sm text-frobels-dark">Residential Safe Haven</h4>
                <p className="text-xs text-frobels-dark/70 mt-0.5">AC boarding dorms, central dining halls, and 24/7 security under direct administrative monitoring.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Side image */}
        <div className="relative w-full h-[350px] sm:h-[450px] rounded-3xl overflow-hidden border border-frobels-brown/20 shadow-2xl">
          <img 
            src={SCHOOL_IDENTITY.images.about2} 
            alt="Frobels school campus life" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Chairman Desk desk */}
      <section className="bg-frobels-cream py-20 text-frobels-dark border-t border-b border-frobels-brown/15">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-frobels-green/10 text-frobels-green flex items-center justify-center mb-6">
            <Quote className="h-5 w-5" />
          </div>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-frobels-dark leading-relaxed mb-8 italic">
            &ldquo;{CHAIRMAN_MESSAGE.quote}&rdquo;
          </h3>
          <div className="w-16 h-0.5 bg-frobels-brown/30 mb-4 rounded-full" />
          <span className="font-display font-extrabold text-base text-frobels-dark tracking-tight leading-none mb-1">
            {CHAIRMAN_MESSAGE.name}
          </span>
          <span className="font-body text-[11px] font-semibold text-frobels-brown uppercase tracking-wider">
            {CHAIRMAN_MESSAGE.title}
          </span>
        </div>
      </section>

      {/* Philosophy Cards Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <div className="bg-white text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 shadow-md flex flex-col justify-between">
          <div>
            <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center mb-6">
              <Target className="h-5.5 w-5.5" />
            </div>
            <h3 className="font-display font-extrabold text-xl mb-3 text-frobels-dark uppercase tracking-tight">Our Mission</h3>
            <p className="font-body text-xs sm:text-sm text-frobels-dark/85 leading-relaxed italic">
              &ldquo;{MISSION}&rdquo;
            </p>
          </div>
        </div>

        {/* Vision Card */}
        <div className="bg-white text-frobels-dark rounded-3xl p-8 border border-frobels-brown/15 shadow-md flex flex-col justify-between">
          <div>
            <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center mb-6">
              <BookOpen className="h-5.5 w-5.5" />
            </div>
            <h3 className="font-display font-extrabold text-xl mb-3 text-frobels-dark uppercase tracking-tight">Our Vision</h3>
            <p className="font-body text-xs sm:text-sm text-frobels-dark/85 leading-relaxed italic">
              &ldquo;{VISION}&rdquo;
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
