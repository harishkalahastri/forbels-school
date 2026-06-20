'use client'
import { motion } from 'framer-motion'
import { FileText, Download, ShieldCheck, ExternalLink } from 'lucide-react'
import { MANDATORY_PUBLIC_DISCLOSURES } from '@/lib/school-data'
import { WordReveal } from '@/components/ui/WordReveal'

export default function MPDPage() {
  const handleDownload = (filename: string) => {
    // Redirect to the actual live file hosted on the original Frobels website
    const livePdfUrl = `https://www.frobelsschool.com/mpd/${filename}`;
    window.open(livePdfUrl, '_blank');
  };

  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            CBSE Guidelines
          </span>
          <WordReveal 
            text="MANDATORY PUBLIC DISCLOSURE"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Transparency archive containing government certificates, land documents, safety approvals, board details, and syllabus.
          </p>
        </div>
      </section>

      {/* Disclosures Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-white border border-frobels-brown/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          
          <div className="flex items-center space-x-3 mb-8 text-frobels-green border-b border-frobels-brown/10 pb-4">
            <ShieldCheck className="h-6 w-6" />
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-frobels-dark">CBSE Appendix IX</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MANDATORY_PUBLIC_DISCLOSURES.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => handleDownload(doc.filename)}
                className="bg-frobels-cream/25 border border-frobels-brown/15 hover:border-frobels-green rounded-2xl p-4 sm:p-5 flex items-center justify-between group cursor-pointer transition-all hover:bg-frobels-cream/45 shadow-sm"
              >
                <div className="flex items-center space-x-4 text-left">
                  <div className="h-10 w-10 rounded-xl bg-frobels-green/10 text-frobels-green flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-frobels-dark group-hover:text-frobels-green transition-colors leading-tight">
                      {doc.title}
                    </h3>
                    <span className="text-[10px] font-body text-frobels-brown mt-1 block uppercase tracking-wider leading-none">
                      {doc.filename}
                    </span>
                  </div>
                </div>

                <div className="h-9 w-9 rounded-full bg-frobels-dark/5 text-frobels-brown flex items-center justify-center shrink-0 group-hover:bg-frobels-green group-hover:text-white transition-colors">
                  <Download className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  )
}
