'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'

type TabType = 'academics' | 'sports' | 'arts' | 'hostel' | 'dining';

interface TabContent {
  description: string;
  features: string[];
  images: string[];
}

const TAB_DATA: Record<TabType, TabContent> = {
  academics: {
    description: "Our academic framework focuses on logical reasoning, analytical thinking, and experiential learning. We equip students with smart classrooms and interactive labs.",
    features: [
      "Dedicated Science & Math Laboratories",
      "High-speed Computer Labs with 200+ machines",
      "Special focus on slow learners and individual care",
      "Integrated IIT-JEE and Olympiad coaching"
    ],
    images: [
      "https://www.frobelsschool.com/admin/imgs/M-LAB-2.jpg",
      "https://www.frobelsschool.com/admin/imgs/com.jpg",
      "https://www.frobelsschool.com/admin/imgs/labs.jpg"
    ]
  },
  sports: {
    description: "We create a lively environment for student wellbeing and physical fitness, training students to collaborate and lead through sports.",
    features: [
      "Large playing arena for outdoor games",
      "Structured coaching in Kabaddi, Kho Kho, Basketball",
      "Karate and martial arts training by certified masters",
      "Daily morning Yoga and meditation classes"
    ],
    images: [
      "https://www.frobelsschool.com/admin/imgs/play-time.jpg",
      "https://www.frobelsschool.com/admin/imgs/ground.jpg",
      SCHOOL_IDENTITY.images.hero2
    ]
  },
  arts: {
    description: "Developing creativity is core to our curriculum. We host experts for handwriting, fine arts, music, and dramatic performances.",
    features: [
      "Weekly Calligraphy program by expert trainers",
      "Indian classical and western dance classes",
      "Vocal and instrumental music training",
      "Intra-school painting & speech competitions"
    ],
    images: [
      SCHOOL_IDENTITY.images.about,
      SCHOOL_IDENTITY.images.about2,
      SCHOOL_IDENTITY.images.hero3
    ]
  },
  hostel: {
    description: "A comfortable home away from home. Our residential facilities ensure maximum safety, hygiene, and strict academic supervision.",
    features: [
      "Spacious AC Dormitories under constant warden care",
      "Supervised evening study and revision hours",
      "24/7 CCTV surveillance and safety protocols",
      "Strict zero-ragging campus environment"
    ],
    images: [
      "https://www.frobelsschool.com/admin/imgs/hostel.jpg",
      "https://www.frobelsschool.com/admin/imgs/WhatsApp Image 2025-05-19 at 10.48.30.jpeg",
      "https://www.frobelsschool.com/admin/imgs/ground.jpg"
    ]
  },
  dining: {
    description: "We serve hygienic, balanced, and nutritious meals prepared in our state-of-the-art kitchen facility.",
    features: [
      "300+ seating capacity well-ventilated Dining Hall",
      "Separate morning snacks, breakfast, lunch, and dinner menus",
      "Strict monitoring of vegetable and milk quality",
      "Purified, chilled mineral drinking water plants"
    ],
    images: [
      "https://www.frobelsschool.com/admin/imgs/dining.jpg",
      "https://www.frobelsschool.com/admin/imgs/labs.jpg",
      "https://www.frobelsschool.com/admin/imgs/play-time.jpg"
    ]
  }
};

const TABS: { id: TabType; label: string }[] = [
  { id: 'academics', label: 'Academics' },
  { id: 'sports', label: 'Sports & Games' },
  { id: 'arts', label: 'Arts & Culture' },
  { id: 'hostel', label: 'Hostel Life' },
  { id: 'dining', label: 'Dining & Diet' }
];

export default function LifeTabbedGallery() {
  const [activeTab, setActiveTab] = useState<TabType>('academics');

  const current = TAB_DATA[activeTab];

  return (
    <section className="bg-frobels-warm py-24 text-frobels-dark border-b border-frobels-brown/15">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Campus Experience
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-dark">
            LIFE AT FROBELS
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 border-b border-frobels-brown/10 pb-4 max-w-3xl mx-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-display font-bold text-sm px-6 py-3 rounded-full transition-all border ${
                activeTab === tab.id
                  ? 'bg-frobels-green border-frobels-green text-frobels-cream shadow-md scale-105'
                  : 'bg-transparent border-transparent text-frobels-dark/75 hover:text-frobels-green'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Details Column */}
            <div className="lg:col-span-5 text-left flex flex-col items-start">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-frobels-dark capitalize mb-4">
                {activeTab === 'arts' ? 'Arts & Creative Culture' : activeTab + ' Facilities'}
              </h3>
              
              <p className="font-body text-sm sm:text-base text-frobels-dark/85 leading-relaxed mb-8">
                {current.description}
              </p>

              {/* Feature Points */}
              <ul className="space-y-3.5 mb-10 w-full">
                {current.features.map((feat, i) => (
                  <li key={i} className="flex items-start space-x-3 font-body text-xs sm:text-sm text-frobels-dark/95">
                    <div className="h-5 w-5 rounded-full bg-frobels-green/10 text-frobels-green flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3 w-3" />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <LinkToPage tab={activeTab} />
            </div>

            {/* Images Masonry Column */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              {/* Image 1 - Large Left */}
              <div className="col-span-8 h-[250px] sm:h-[350px] rounded-3xl overflow-hidden shadow-lg border border-frobels-brown/15 group relative cursor-pointer">
                <img 
                  src={current.images[0]} 
                  alt="Campus Life Image 1"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 2 & 3 - Right Stack */}
              <div className="col-span-4 flex flex-col gap-4">
                <div className="h-[117px] sm:h-[167px] rounded-3xl overflow-hidden shadow-md border border-frobels-brown/15 group relative cursor-pointer">
                  <img 
                    src={current.images[1] || current.images[0]} 
                    alt="Campus Life Image 2"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="h-[117px] sm:h-[167px] rounded-3xl overflow-hidden shadow-md border border-frobels-brown/15 group relative cursor-pointer">
                  <img 
                    src={current.images[2] || current.images[0]} 
                    alt="Campus Life Image 3"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

function LinkToPage({ tab }: { tab: TabType }) {
  return (
    <Link 
      href="/life-at-frobels"
      className="bg-frobels-dark text-frobels-cream hover:bg-frobels-mid hover:text-white font-display font-bold px-6 py-3 rounded-full shadow-md transition-all flex items-center gap-2 group border border-frobels-brown/10 text-xs sm:text-sm"
    >
      Learn More About Campus Life
      <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
    </Link>
  )
}
