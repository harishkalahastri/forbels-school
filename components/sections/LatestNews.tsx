'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Megaphone, ArrowRight, Star } from 'lucide-react'

const NEWS = [
  {
    title: "Admissions Open for Academic Session 2025-26",
    date: "June 2025",
    desc: "Applications are officially open for Nursery to Class X. Download the syllabus, fee details, and inquiry intake slots.",
    featured: true
  },
  {
    title: "Annual Sports Meet 2025 Concludes Successfully",
    date: "March 2025",
    desc: "A massive celebration of athletic prowess. Congratulations to all house cup winners and students.",
    featured: false
  },
  {
    title: "CBSE Mandatory Board Registrations Schedule",
    date: "Upcoming",
    desc: "Registration portal is open for Class IX & X. Check guidelines inside the disclosure portal.",
    featured: false
  }
];

export default function LatestNews() {
  return (
    <section className="bg-frobels-warm py-24 text-frobels-dark border-b border-frobels-brown/15">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
              Bulletin Board
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-dark">
              LATEST NEWS &amp; NOTIFICATIONS
            </h2>
          </div>
          <Link 
            href="/events"
            className="font-display font-bold text-sm text-frobels-green hover:text-frobels-mid transition-colors flex items-center gap-1.5 mt-4 md:mt-0"
          >
            All Announcements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: 'spring' }}
              className={`rounded-3xl p-8 border flex flex-col justify-between h-[280px] shadow-sm hover:shadow-lg transition-all ${
                item.featured 
                  ? 'bg-frobels-mid text-frobels-cream border-frobels-brown/20' 
                  : 'bg-white text-frobels-dark border-frobels-brown/15 hover:border-frobels-green'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                    item.featured ? 'bg-frobels-green text-frobels-cream' : 'bg-frobels-dark/5 text-frobels-green'
                  }`}>
                    <Megaphone className="h-5 w-5" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    item.featured ? 'bg-frobels-green text-white' : 'bg-frobels-cream text-frobels-brown'
                  }`}>
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg mb-2 leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className={`font-body text-xs leading-relaxed line-clamp-3 ${
                  item.featured ? 'text-frobels-cream/80' : 'text-frobels-dark/75'
                }`}>
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-frobels-brown/10 flex justify-end">
                <Link 
                  href="/events"
                  className={`inline-flex items-center gap-1 font-display font-bold text-xs ${
                    item.featured ? 'text-frobels-green hover:text-white' : 'text-frobels-green hover:text-frobels-mid'
                  } transition-colors`}
                >
                  View Details
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
