'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion } from 'framer-motion'
import { Briefcase, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'
import confetti from 'canvas-confetti'
import { WordReveal } from '@/components/ui/WordReveal'

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Phone number must be a valid 10-digit number"),
  position: z.string().min(1, "Please select a vacancy"),
  resume: z.any().refine((fileList) => fileList && fileList.length > 0, "Resume PDF file is required"),
  message: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

const VACANCIES = [
  { title: "IIT-JEE Foundation Math Teacher", type: "Full-Time", experience: "3+ Years", desc: "Coaching Class VI-IX students in advanced algebraic operations, calculus bases, and logic." },
  { title: "English Language & Communication Trainer", type: "Full-Time", experience: "2+ Years", desc: "Mentoring children on public speaking, spelling bees, reading comprehension, and calligraphy." },
  { title: "Karate / Martial Arts Coach", type: "Part-Time", experience: "1+ Year", desc: "Nurturing student physical wellbeing and self-defense coordination programs." }
];

export default function CareersPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSuccess(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Work With Us
          </span>
          <WordReveal 
            text="CAREERS AT FROBELS"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Join our vibrant community of 190+ experienced educators dedicated to academic and character excellence.
          </p>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left: Why Frobels and Vacancies - Spans 7 cols */}
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Employee Benefits
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight mb-6">
            WHY JOIN OUR FACULTY
          </h2>
          
          <p className="font-body text-sm sm:text-base text-frobels-dark/85 leading-relaxed mb-6">
            Frobels Residential High School has over 190 teachers, with most having a strong academic background and extensive experience at leading schools in India. We offer a highly competitive compensation and benefits package alongside a creative, open, and supportive workplace.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 w-full font-body text-xs sm:text-sm text-frobels-dark/95">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <span>Performance-based annual increments</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <span>Full residential boarding allowance</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <span>Professional workshops &amp; CBSE coaching</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <span>Free tuition for children of teachers</span>
            </li>
          </ul>

          {/* Vacancies Stack */}
          <h3 className="font-display font-extrabold text-2xl text-frobels-dark mb-6">
            ACTIVE VACANCIES
          </h3>
          <div className="space-y-4 w-full">
            {VACANCIES.map((vac) => (
              <div key={vac.title} className="bg-white border border-frobels-brown/15 rounded-2xl p-6 shadow-sm hover:border-frobels-green transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-bold text-lg text-frobels-dark leading-tight">{vac.title}</h4>
                  <span className="text-[10px] bg-frobels-cream text-frobels-brown font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {vac.type}
                  </span>
                </div>
                <p className="font-body text-xs text-frobels-dark/75 mb-3 leading-relaxed">{vac.desc}</p>
                <div className="font-body text-[10px] text-frobels-brown font-semibold uppercase tracking-wider">
                  Experience: {vac.experience}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Application Form - Spans 5 cols */}
        <div className="lg:col-span-5 bg-white border border-frobels-brown/15 rounded-3xl p-6 sm:p-8 shadow-xl text-left">
          {!isSuccess ? (
            <>
              <h3 className="font-display font-extrabold text-xl mb-2 text-frobels-green">Apply Online</h3>
              <p className="font-body text-xs text-frobels-dark/70 mb-6 leading-relaxed">
                Fill out the application below, or email your resume directly to <a href={`mailto:${SCHOOL_IDENTITY.email}`} className="text-frobels-green hover:underline font-semibold">{SCHOOL_IDENTITY.email}</a>.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-body">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input 
                    {...register('fullName')}
                    placeholder="First & Last Name"
                    className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                  />
                  {errors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{errors.fullName.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Email Address *</label>
                  <input 
                    {...register('email')}
                    placeholder="you@example.com"
                    className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                  />
                  {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Phone Number *</label>
                  <input 
                    {...register('phone')}
                    placeholder="10-digit mobile number"
                    className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                  />
                  {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Position *</label>
                  <select 
                    {...register('position')}
                    className="w-full bg-white border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green text-frobels-dark"
                  >
                    <option value="">Select Target Role</option>
                    {VACANCIES.map((vac) => (
                      <option key={vac.title} value={vac.title}>{vac.title}</option>
                    ))}
                  </select>
                  {errors.position && <span className="text-[10px] text-red-400 mt-1 block">{errors.position.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Upload Resume (PDF format) *</label>
                  <input 
                    type="file"
                    accept=".pdf"
                    {...register('resume')}
                    className="w-full text-xs text-frobels-dark file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-frobels-green/10 file:text-frobels-green hover:file:bg-frobels-green/20"
                  />
                  {errors.resume && <span className="text-[10px] text-red-400 mt-1 block">{errors.resume.message as string}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Brief Cover Message (Optional)</label>
                  <textarea 
                    {...register('message')}
                    rows={3}
                    placeholder="Highlight your teaching experience, achievements or timeline..."
                    className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold py-3.5 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting Resume...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-10">
              <Sparkles className="h-16 w-16 text-frobels-green mx-auto mb-4" />
              <h3 className="font-display font-extrabold text-xl mb-2 text-frobels-dark">Application Sent!</h3>
              <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed max-w-xs mx-auto mb-6">
                Thank you! We have received your application. Our recruitment desk will contact you shortly if your credentials match our vacancy.
              </p>
              <button 
                onClick={() => { setIsSuccess(false); reset(); }}
                className="bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold px-8 py-2 rounded-full shadow-md"
              >
                Apply for another position
              </button>
            </div>
          )}
        </div>

      </section>
    </div>
  )
}
