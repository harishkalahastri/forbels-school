'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { EVENTS_DATA } from '@/lib/school-data'

export default function EventsShowcase() {
  return (
    <section className="bg-frobels-cream py-24 text-frobels-dark border-b border-frobels-brown/15">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
              School Happenings
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-dark">
              UPCOMING &amp; PAST EVENTS
            </h2>
          </div>
          <Link 
            href="/events"
            className="font-display font-bold text-sm text-frobels-green hover:text-frobels-mid transition-colors flex items-center gap-1.5 mt-4 md:mt-0"
          >
            View All School Events
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Featured Event (Sports Meet 2025) - Spans 7 cols */}
          {EVENTS_DATA.filter(e => e.id === 'sports-meet-2025').map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="lg:col-span-7 bg-frobels-warm border border-frobels-brown/15 rounded-3xl overflow-hidden shadow-xl group hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-[250px] sm:h-[350px] relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className="absolute top-4 left-4 bg-frobels-green text-frobels-cream text-xs font-display font-bold px-3.5 py-1.5 rounded-full shadow-md">
                  Featured Event
                </div>
              </div>
              <div className="p-8 text-left">
                <div className="flex items-center space-x-2 text-xs font-body font-semibold text-frobels-brown uppercase tracking-wider mb-3">
                  <Calendar className="h-4 w-4 text-frobels-green" />
                  <span>{event.date}</span>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-dark mb-3 group-hover:text-frobels-green transition-colors">
                  {event.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-frobels-dark/85 leading-relaxed mb-6">
                  {event.description}
                </p>
                <Link 
                  href="/events"
                  className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-frobels-green group-hover:text-frobels-mid transition-colors"
                >
                  Read Highlights
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Right Column: List of other events - Spans 5 cols */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {EVENTS_DATA.filter(e => e.id !== 'sports-meet-2025').map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-frobels-warm border border-frobels-brown/15 rounded-3xl p-6 flex flex-col sm:flex-row gap-5 shadow-md hover:shadow-lg transition-shadow group cursor-pointer"
              >
                {/* Small preview thumbnail */}
                <div className="h-28 w-full sm:w-28 rounded-2xl overflow-hidden shrink-0 border border-frobels-brown/10 relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {event.status && (
                    <div className="absolute inset-0 bg-frobels-dark/50 flex items-center justify-center">
                      <span className="text-[10px] bg-frobels-brown text-frobels-cream px-2 py-0.5 rounded font-bold uppercase tracking-wider scale-90">
                        {event.status}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-1.5 text-[10px] font-body font-semibold text-frobels-brown uppercase tracking-wider mb-2">
                      <Calendar className="h-3.5 w-3.5 text-frobels-green" />
                      <span>{event.date}</span>
                    </div>
                    <h4 className="font-display font-bold text-lg text-frobels-dark leading-tight group-hover:text-frobels-green transition-colors mb-1.5">
                      {event.title}
                    </h4>
                    <p className="font-body text-xs text-frobels-dark/70 leading-relaxed line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
