'use client'
import { motion } from 'framer-motion'
import { Calendar, Award, Compass, Flag } from 'lucide-react'
import { EVENTS_DATA } from '@/lib/school-data'
import { WordReveal } from '@/components/ui/WordReveal'

export default function EventsPage() {
  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            School Calendar
          </span>
          <WordReveal 
            text="CAMPUS EVENTS"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Relive our student achievements and track upcoming curricular celebrations.
          </p>
        </div>
      </section>

      {/* Events Listing Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {EVENTS_DATA.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: 'spring' }}
              className="bg-white border border-frobels-brown/15 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all group text-left flex flex-col justify-between h-[520px]"
            >
              {/* Event Image */}
              <div className="h-64 relative overflow-hidden shrink-0 border-b border-frobels-brown/10">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className={`absolute top-4 left-4 text-xs font-display font-bold px-3.5 py-1.5 rounded-full shadow-md ${
                  event.category === 'upcoming' ? 'bg-frobels-brown text-frobels-cream' : 'bg-frobels-green text-frobels-cream'
                }`}>
                  {event.category === 'upcoming' ? 'Upcoming' : 'Highlights'}
                </div>
              </div>

              {/* Details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-body font-semibold text-frobels-brown uppercase tracking-wider mb-2">
                    <Calendar className="h-4 w-4 text-frobels-green" />
                    <span>{event.date}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-frobels-dark mb-3 leading-snug group-hover:text-frobels-green transition-colors">
                    {event.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-frobels-brown/10 flex items-center space-x-4 text-[10px] sm:text-xs font-body text-frobels-brown">
                  {event.category === 'upcoming' ? (
                    <div className="flex items-center gap-1">
                      <Compass className="h-4 w-4" />
                      <span>Stay tuned for registration details!</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      <span>Relived with student photographs inside gallery.</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
