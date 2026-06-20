'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileSpreadsheet, ArrowRight, ShieldCheck } from 'lucide-react'
import { MANDATORY_PUBLIC_DISCLOSURES } from '@/lib/school-data'

export default function ComplianceDisclosureList() {
  // Only display a few sample documents as a preview on the homepage, linking to the full list
  const previewDocs = MANDATORY_PUBLIC_DISCLOSURES.slice(0, 4);

  return (
    <section className="bg-frobels-dark py-24 text-frobels-cream border-b border-frobels-brown/10 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-frobels-mid/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Description Column - Spans 5 cols */}
          <div className="lg:col-span-5 text-left flex flex-col items-start relative z-10">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block animate-pulse">
              CBSE Compliance
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-cream mb-6">
              MANDATORY PUBLIC DISCLOSURE
            </h2>
            <p className="font-body text-sm sm:text-base text-frobels-cream/80 leading-relaxed mb-8">
              In accordance with Central Board of Secondary Education (CBSE) guidelines, Frobels Residential High School maintains transparency by hosting all official certification, society registration, structural safety, and staff lists online.
            </p>

            <Link 
              href="/mandatory-public-disclosure"
              className="bg-frobels-cream text-frobels-dark hover:bg-frobels-green hover:text-white font-display font-bold px-7 py-3.5 rounded-full shadow-lg transition-colors flex items-center gap-2 group border border-frobels-brown/10 text-sm"
            >
              Access Compliance Directory
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Document Grid Column - Spans 7 cols */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {previewDocs.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, type: 'spring' }}
                className="bg-frobels-mid/20 border border-frobels-brown/15 rounded-2xl p-6 text-left hover:border-frobels-green hover:bg-frobels-mid/30 transition-all group flex flex-col justify-between h-[180px] shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-xl bg-frobels-green/10 text-frobels-green flex items-center justify-center">
                    <ShieldCheck className="h-5.5 w-5.5" />
                  </div>
                  <span className="text-[10px] font-body text-frobels-brown font-semibold uppercase tracking-wider">
                    CBSE Form {doc.id}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display font-bold text-base text-frobels-cream leading-snug group-hover:text-frobels-green transition-colors mb-2">
                    {doc.title}
                  </h3>
                  <Link 
                    href="/mandatory-public-disclosure"
                    className="inline-flex items-center gap-1 font-body text-xs text-frobels-cream/60 group-hover:text-frobels-cream transition-colors"
                  >
                    View details
                    <ArrowRight className="h-3 w-3 transform group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
