'use client'
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'

export default function ContactPreview() {
  // OSM iframe embed URL targeting Kamareddy coordinates
  const osmEmbedUrl = "https://www.openstreetmap.org/export/embed.html?bbox=78.3200%2C18.3150%2C78.3600%2C18.3300&layer=mapnik&marker=18.3224%2C78.3401";
  
  return (
    <section className="bg-frobels-warm py-24 text-frobels-dark border-b border-frobels-brown/15">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <span className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-brown mb-3 block">
            Location &amp; Visit
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-frobels-dark">
            FIND OUR CAMPUS
          </h2>
        </div>

        {/* Map & Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Iframe Map - Spans 7 cols */}
          <div className="lg:col-span-7 h-[300px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg border border-frobels-brown/15 relative bg-white">
            <iframe 
              src={osmEmbedUrl}
              width="100%"
              height="100%"
              className="w-full h-full border-0"
              title="Frobels Campus Location Map"
            />
            {/* View larger map float link */}
            <a 
              href="https://www.openstreetmap.org/?mlat=18.3224&mlon=78.3401#map=15/18.3224/78.3401"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 bg-frobels-dark text-frobels-cream font-display font-bold text-xs px-4 py-2.5 rounded-full shadow-md hover:bg-frobels-green transition-colors flex items-center gap-1.5 border border-frobels-brown/20 z-10"
            >
              OpenStreetMap
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Right Column: Contact details cards - Spans 5 cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Card 1: Address */}
            <div className="bg-frobels-cream border border-frobels-brown/15 rounded-2xl p-6 text-left shadow-sm flex items-start space-x-4">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <span className="block text-xs font-bold text-frobels-brown uppercase tracking-wider mb-1 leading-none">Location Address</span>
                <span className="text-sm font-semibold leading-relaxed text-frobels-dark/90">{SCHOOL_IDENTITY.location}</span>
                <a 
                  href={SCHOOL_IDENTITY.googleMapsUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-frobels-green hover:underline mt-2 font-bold flex items-center gap-1"
                >
                  Get Google Maps Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Card 2: Phones */}
            <div className="bg-frobels-cream border border-frobels-brown/15 rounded-2xl p-6 text-left shadow-sm flex items-start space-x-4">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <span className="block text-xs font-bold text-frobels-brown uppercase tracking-wider mb-1 leading-none">Contact Telephones</span>
                <div className="flex flex-col text-sm font-bold text-frobels-dark/95 space-y-1">
                  <a href={`tel:${SCHOOL_IDENTITY.phone1.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone1}</a>
                  <a href={`tel:${SCHOOL_IDENTITY.phone2.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone2}</a>
                </div>
              </div>
            </div>

            {/* Card 3: Email */}
            <div className="bg-frobels-cream border border-frobels-brown/15 rounded-2xl p-6 text-left shadow-sm flex items-start space-x-4">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <span className="block text-xs font-bold text-frobels-brown uppercase tracking-wider mb-1 leading-none">Email Address</span>
                <a 
                  href={`mailto:${SCHOOL_IDENTITY.email}`}
                  className="text-sm font-bold text-frobels-dark/95 hover:text-frobels-green break-all"
                >
                  {SCHOOL_IDENTITY.email}
                </a>
              </div>
            </div>

            {/* Card 4: Hours */}
            <div className="bg-frobels-cream border border-frobels-brown/15 rounded-2xl p-6 text-left shadow-sm flex items-start space-x-4">
              <div className="h-10 w-10 rounded-xl bg-frobels-dark/5 text-frobels-green flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div className="font-body text-left">
                <span className="block text-xs font-bold text-frobels-brown uppercase tracking-wider mb-1 leading-none">Office Hours</span>
                <span className="text-sm font-bold text-frobels-dark/95 leading-normal">{SCHOOL_IDENTITY.hours}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
