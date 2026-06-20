'use client'
import { motion } from 'framer-motion'
import { Sparkles, Trophy, BookOpen, HeartPulse, ShieldAlert, Award } from 'lucide-react'
import { SCHOOL_IDENTITY, SPORTS_OFFERED, ARTS_AND_ACTIVITIES } from '@/lib/school-data'
import { WordReveal } from '@/components/ui/WordReveal'

const FACILITIES = [
  {
    title: "Playground & Sports",
    desc: "Structured sports and games such as basketball, volleyball, cricket nets, kabaddi, kho-kho, karate and daily yoga modules to nurture student wellbeing.",
    image: SCHOOL_IDENTITY.images.hero2,
    icon: <Trophy className="h-5 w-5" />
  },
  {
    title: "Science & IT Labs",
    desc: "Fully equipped Physics, Chemistry, Biology and Math labs, alongside modern computer hubs loaded with latest software for student learning.",
    image: "https://www.frobelsschool.com/admin/imgs/M-LAB-2.jpg",
    icon: <Sparkles className="h-5 w-5" />
  },
  {
    title: "Well Furnished Library",
    desc: "A wide archive of books, encyclopedias, children literature, and academic textbooks, encouraging children reading habits from the start.",
    image: "https://www.frobelsschool.com/admin/imgs/com.jpg",
    icon: <BookOpen className="h-5 w-5" />
  },
  {
    title: "Residential Dormitories",
    desc: "Air-conditioned secure boarding rooms under administrative wardens. Promoting independent study hours and healthy nutritious diets.",
    image: "https://www.frobelsschool.com/admin/imgs/hostel.jpg",
    icon: <HeartPulse className="h-5 w-5" />
  },
  {
    title: "Central Dining Hall",
    desc: "A well-furnished kitchen and massive 300-seater dining environment providing fresh, hygienic breakfast, lunch, tea-snacks, and dinners daily.",
    image: "https://www.frobelsschool.com/admin/imgs/dining.jpg",
    icon: <ShieldAlert className="h-5 w-5" />
  },
  {
    title: "Handwriting & Calligraphy",
    desc: "Special calligraphy program by expert trainers to develop fine motor skills, focus, and memory retention in young primary children.",
    image: SCHOOL_IDENTITY.images.about,
    icon: <Award className="h-5 w-5" />
  }
];

export default function LifeAtFrobelsPage() {
  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Campus Experience
          </span>
          <WordReveal 
            text="LIFE AT FROBELS"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Nurturing a standard of discipline, order, and holistic growth inside a premier CBSE residential environment.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-frobels-brown/15">
        <div className="text-left mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Our Infrastructure
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-frobels-dark">
            WORLD-CLASS CAMPUS FACILITIES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((fac, idx) => (
            <motion.div
              key={fac.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, type: 'spring' }}
              className="bg-white border border-frobels-brown/15 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group flex flex-col justify-between h-[450px]"
            >
              <div className="h-52 relative overflow-hidden shrink-0 border-b border-frobels-brown/10">
                <img 
                  src={fac.image} 
                  alt={fac.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center space-x-2 text-frobels-green mb-3">
                    <div className="h-8 w-8 rounded-lg bg-frobels-green/10 flex items-center justify-center shrink-0">
                      {fac.icon}
                    </div>
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-frobels-dark leading-tight">
                      {fac.title}
                    </h3>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Curriculum & Extracurricular Activities lists */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Column: Sports */}
        <div className="text-left">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Physical Excellence
          </span>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-dark mb-6">
            SPORTS &amp; PHYSICAL TRAINING
          </h3>
          <p className="font-body text-sm text-frobels-dark/80 leading-relaxed mb-8">
            Sports are vital to shaping resilience and leadership. We offer structured training routines across multiple games:
          </p>
          <div className="grid grid-cols-2 gap-4">
            {SPORTS_OFFERED.map((sport, i) => (
              <div key={i} className="bg-white border border-frobels-brown/15 rounded-xl p-4 font-display font-bold text-sm text-frobels-dark shadow-sm">
                🏆 {sport}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Arts */}
        <div className="text-left">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Creative Development
          </span>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-dark mb-6">
            ARTS &amp; CO-CURRICULAR LIFE
          </h3>
          <p className="font-body text-sm text-frobels-dark/80 leading-relaxed mb-8">
            Nurturing student self-expression, artistic logic, and cultural exchange via structured weekly sessions:
          </p>
          <div className="grid grid-cols-2 gap-4">
            {ARTS_AND_ACTIVITIES.map((act, i) => (
              <div key={i} className="bg-white border border-frobels-brown/15 rounded-xl p-4 font-display font-bold text-sm text-frobels-dark shadow-sm">
                🎨 {act}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
