'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion } from 'framer-motion'
import { Phone, Mail, Clock, MapPin, ExternalLink, Send, CheckCircle2, Loader2 } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'
import confetti from 'canvas-confetti'
import { WordReveal } from '@/components/ui/WordReveal'

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Phone number must be a valid 10-digit number"),
  message: z.string().min(5, "Message must be at least 5 characters")
});

type FormValues = z.infer<typeof schema>;

export default function ContactPage() {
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

  const osmEmbedUrl = "https://www.openstreetmap.org/export/embed.html?bbox=78.3200%2C18.3150%2C78.3600%2C18.3300&layer=mapnik&marker=18.3224%2C78.3401";

  return (
    <div className="bg-frobels-warm text-frobels-dark min-h-screen pb-24">
      {/* Page Hero Banner */}
      <section className="bg-frobels-dark text-frobels-cream py-24 text-center relative overflow-hidden border-b border-frobels-brown/10">
        <div className="absolute inset-0 bg-gradient-to-b from-frobels-dark/50 to-frobels-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block">
            Communication Portal
          </span>
          <WordReveal 
            text="CONTACT US"
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none mb-6"
          />
          <p className="font-body text-sm sm:text-base text-frobels-cream/70 max-w-xl mx-auto leading-relaxed">
            Get in touch directly with our administration office. We respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Form & Contacts - Spans 7 cols */}
        <div className="lg:col-span-7 text-left flex flex-col space-y-8">
          
          {/* Contact Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address */}
            <div className="bg-white border border-frobels-brown/15 rounded-2xl p-5 shadow-sm flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <div className="font-body text-left">
                <span className="block text-[10px] font-bold text-frobels-brown uppercase tracking-wider mb-1">Campus Address</span>
                <span className="text-xs sm:text-sm font-semibold">{SCHOOL_IDENTITY.location}</span>
                <a href={SCHOOL_IDENTITY.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="block text-[10px] text-frobels-green hover:underline mt-1 font-bold">Directions</a>
              </div>
            </div>

            {/* Phones */}
            <div className="bg-white border border-frobels-brown/15 rounded-2xl p-5 shadow-sm flex items-start space-x-3">
              <Phone className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <div className="font-body text-left">
                <span className="block text-[10px] font-bold text-frobels-brown uppercase tracking-wider mb-1">Phone Desk</span>
                <div className="flex flex-col text-xs sm:text-sm font-bold text-frobels-dark">
                  <a href={`tel:${SCHOOL_IDENTITY.phone1.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone1}</a>
                  <a href={`tel:${SCHOOL_IDENTITY.phone2.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone2}</a>
                </div>
              </div>
            </div>

            {/* Emails */}
            <div className="bg-white border border-frobels-brown/15 rounded-2xl p-5 shadow-sm flex items-start space-x-3">
              <Mail className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <div className="font-body text-left">
                <span className="block text-[10px] font-bold text-frobels-brown uppercase tracking-wider mb-1">Email Desk</span>
                <a href={`mailto:${SCHOOL_IDENTITY.email}`} className="text-xs sm:text-sm font-bold hover:text-frobels-green break-all">{SCHOOL_IDENTITY.email}</a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white border border-frobels-brown/15 rounded-2xl p-5 shadow-sm flex items-start space-x-3">
              <Clock className="h-5 w-5 text-frobels-green shrink-0 mt-0.5" />
              <div className="font-body text-left">
                <span className="block text-[10px] font-bold text-frobels-brown uppercase tracking-wider mb-1">Working Hours</span>
                <span className="text-xs sm:text-sm font-semibold">{SCHOOL_IDENTITY.hours}</span>
              </div>
            </div>
          </div>

          {/* Contact Input Form */}
          <div className="bg-white border border-frobels-brown/15 rounded-3xl p-6 sm:p-8 shadow-xl text-left">
            {!isSuccess ? (
              <>
                <h3 className="font-display font-extrabold text-xl mb-6 text-frobels-green flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Send a Secure Message
                </h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-body">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Full Name *</label>
                      <input 
                        {...register('fullName')}
                        placeholder="Your Name"
                        className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                      />
                      {errors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{errors.fullName.message}</span>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Contact Phone Number *</label>
                      <input 
                        {...register('phone')}
                        placeholder="10-digit mobile number"
                        className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                      />
                      {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone.message}</span>}
                    </div>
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
                    <label className="block text-xs font-semibold mb-1">Message *</label>
                    <textarea 
                      {...register('message')}
                      rows={5}
                      placeholder="Share details about your query or support request..."
                      className="w-full bg-frobels-cream/20 border border-frobels-brown/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-frobels-green"
                    />
                    {errors.message && <span className="text-[10px] text-red-400 mt-1 block">{errors.message.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold py-3.5 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2 mt-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-10">
                <CheckCircle2 className="h-16 w-16 text-frobels-green mx-auto mb-4" />
                <h3 className="font-display font-extrabold text-xl mb-2 text-frobels-dark">Message Sent!</h3>
                <p className="font-body text-xs sm:text-sm text-frobels-dark/75 leading-relaxed max-w-xs mx-auto mb-6">
                  Thank you! We have received your query. A school counselor will respond to your email or telephone number shortly.
                </p>
                <button 
                  onClick={() => { setIsSuccess(false); reset(); }}
                  className="bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold px-8 py-2.5 rounded-full shadow-md"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: OSM Embed Map - Spans 5 cols */}
        <div className="lg:col-span-5 h-[350px] sm:h-[500px] lg:h-[620px] rounded-3xl overflow-hidden shadow-xl border border-frobels-brown/15 relative bg-white shrink-0">
          <iframe 
            src={osmEmbedUrl}
            width="100%"
            height="100%"
            className="w-full h-full border-0"
            title="Frobels Campus Location Map"
          />
          <a 
            href={SCHOOL_IDENTITY.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-frobels-dark text-frobels-cream font-display font-bold text-xs px-4 py-2.5 rounded-full shadow-md hover:bg-frobels-green transition-colors flex items-center gap-1.5 border border-frobels-brown/20 z-10"
          >
            Directions on Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

      </section>
    </div>
  )
}
