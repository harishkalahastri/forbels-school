'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarRange, Coins, Sparkles, ClipboardCheck, ArrowRight, UserPlus, Info } from 'lucide-react'
import { FEES_STRUCTURE, OTHER_FEES, SCHOOL_IDENTITY } from '@/lib/school-data'
import { useGlobalState } from '@/components/GlobalContext'
import { WordReveal } from '@/components/ui/WordReveal'

const STEPS = [
  { step: "01", name: "Inquiry", desc: "Submit an online inquiry or visit campus to consult admissions desks." },
  { step: "02", name: "Registration", desc: "Register your child (Fee: ₹2,000) and submit required basic files." },
  { step: "03", name: "Assessment", desc: "Child participates in a fundamental aptitude evaluation session." },
  { step: "04", name: "Admission Fee", desc: "Pay the school admission fee (Fee: ₹2,000) to confirm seat selection." },
  { step: "05", name: "Enrollment", desc: "Submit final transfer certificate, medical sheets and secure boarding allocations." }
];

export default function AdmissionsPage() {
  const { setIsAdmissionOpen } = useGlobalState();
  const [includeHostel, setIncludeHostel] = useState(true);

  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Enrollment 2025–26
          </span>
          <WordReveal 
            text="ADMISSIONS NOW OPEN"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Invest in your child&apos;s holistic academic growth and character development. Apply today.
          </p>
        </div>
      </section>

      {/* Steps & Admissions Process Stepper */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-frobels-brown/15">
        <div className="text-left mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Admissions Flow
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-frobels-dark">
            5-STEP ENROLLMENT PATHWAY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: 'spring' }}
              className="bg-white border border-frobels-brown/15 rounded-2xl p-6 text-left shadow-sm flex flex-col justify-between h-[180px] group hover:border-frobels-green transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-extrabold text-3xl text-frobels-green/20 group-hover:text-frobels-green transition-colors">
                  {step.step}
                </span>
                <ClipboardCheck className="h-5 w-5 text-frobels-brown/40" />
              </div>
              <div className="mt-4">
                <h4 className="font-display font-bold text-base text-frobels-dark mb-1">{step.name}</h4>
                <p className="font-body text-[11px] sm:text-xs text-frobels-dark/70 leading-normal">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Interactive Fee Table & Calculator Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Fees Calculator Info */}
        <div className="lg:col-span-5 text-left flex flex-col items-start">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3">
            Financial Transparency
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight mb-6">
            FEE PLAN CALCULATOR
          </h2>
          <p className="font-body text-sm sm:text-base text-frobels-dark/80 leading-relaxed mb-6">
            We follow strict financial clarity guidelines. Use the toggle to calculate tuition-only expenses or complete boarding calculations.
          </p>

          {/* Toggle Switch */}
          <div className="bg-white border border-frobels-brown/15 rounded-full p-1.5 flex items-center space-x-1.5 mb-8 w-full max-w-sm">
            <button
              onClick={() => setIncludeHostel(false)}
              className={`flex-1 font-display font-bold text-xs py-3 rounded-full transition-all ${
                !includeHostel 
                  ? 'bg-frobels-dark text-frobels-cream shadow-md' 
                  : 'text-frobels-dark/65 hover:text-frobels-dark'
              }`}
            >
              Day Scholars (Tuition Only)
            </button>
            <button
              onClick={() => setIncludeHostel(true)}
              className={`flex-1 font-display font-bold text-xs py-3 rounded-full transition-all ${
                includeHostel 
                  ? 'bg-frobels-dark text-frobels-cream shadow-md' 
                  : 'text-frobels-dark/65 hover:text-frobels-dark'
              }`}
            >
              Boarders (Tuition + Hostel)
            </button>
          </div>

          {/* Auxiliary Fees Alert */}
          <div className="bg-frobels-cream border border-frobels-brown/15 rounded-2xl p-5 w-full flex items-start space-x-3 mb-8">
            <Info className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
            <div className="font-body text-left">
              <h4 className="font-display font-bold text-xs text-frobels-dark uppercase tracking-wider mb-1">One-Time Registration Fees</h4>
              <p className="text-xs text-frobels-dark/75 leading-relaxed">
                Registration Fee: <strong>₹{OTHER_FEES.registration.toLocaleString('en-IN')}</strong> <br />
                Admission Fee: <strong>₹{OTHER_FEES.admission.toLocaleString('en-IN')}</strong> (payable upon slot confirmation).
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdmissionOpen(true)}
            className="w-full bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus className="h-5 w-5" />
            Start Admission Inquiry
          </button>
        </div>

        {/* Right Column: Dynamic Fee List Table - Spans 7 cols */}
        <div className="lg:col-span-7 bg-white border border-frobels-brown/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full font-body text-left">
              <thead>
                <tr className="border-b border-frobels-brown/15 text-xs text-frobels-brown uppercase tracking-wider font-bold">
                  <th className="pb-3">Class Level</th>
                  <th className="pb-3 text-right">Tuition Fee</th>
                  {includeHostel && <th className="pb-3 text-right">Hostel Fee</th>}
                  <th className="pb-3 text-right">Grand Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-frobels-brown/10 text-sm">
                {FEES_STRUCTURE.map((row) => {
                  const tuition = row.tuitionFee;
                  const hostel = includeHostel ? (row.hostelFee || 0) : 0;
                  const total = tuition + hostel;

                  return (
                    <tr key={row.className} className="hover:bg-frobels-cream/20 transition-colors">
                      <td className="py-3 font-semibold text-frobels-dark">{row.className}</td>
                      <td className="py-3 text-right text-frobels-dark/80">₹{tuition.toLocaleString('en-IN')}</td>
                      {includeHostel && (
                        <td className="py-3 text-right text-frobels-dark/80">
                          {row.hostelFee ? `₹${row.hostelFee.toLocaleString('en-IN')}` : '—'}
                        </td>
                      )}
                      <td className="py-3 text-right font-bold text-frobels-green">
                        {row.className.includes('Nursery') || row.className.includes('LKG') || row.className.includes('UKG') 
                          ? `₹${tuition.toLocaleString('en-IN')}` 
                          : `₹${total.toLocaleString('en-IN')}`
                        }
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </section>
    </div>
  )
}
