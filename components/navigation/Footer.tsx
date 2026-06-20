import Link from 'next/link'
import { Mail, Phone, Clock, MapPin } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'

export default function Footer() {
  return (
    <footer className="bg-frobels-dark text-frobels-cream border-t border-frobels-brown/10 pt-16 pb-8 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-frobels-mid/10 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand / Logo */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            <img 
              src={SCHOOL_IDENTITY.logo} 
              alt="Frobels Logo" 
              className="h-10 w-10 object-contain" 
            />
            <span className="font-display font-extrabold text-lg uppercase tracking-tight">
              FROBELS
            </span>
          </div>
          <p className="font-body text-sm text-frobels-cream/70 leading-relaxed max-w-xs">
            Shaping Tomorrow&apos;s Leaders, Today. Premium CBSE residential education for nursery to secondary levels in Kamareddy, Telangana.
          </p>
          <div className="flex items-center space-x-4 pt-2">
            <a 
              href={SCHOOL_IDENTITY.youtubeUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="h-9 w-9 rounded-full bg-frobels-mid flex items-center justify-center hover:bg-frobels-green hover:text-white transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163c-.272-1.21-1.222-2.16-2.428-2.428C18.99 3.2 12 3.2 12 3.2s-6.99 0-9.07.535C.85 4.003.1 4.953.1 6.163 0 8.243 0 12 0 12s0 3.757.1 5.837c.272 1.21 1.222 2.16 2.428 2.428C5.01 20.8 12 20.8 12 20.8s6.99 0 9.07-.535c1.206-.268 2.156-1.218 2.428-2.428.1-2.08.1-5.837.1-5.837s0-3.757-.1-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a 
              href={SCHOOL_IDENTITY.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="h-9 w-9 rounded-full bg-frobels-mid flex items-center justify-center hover:bg-frobels-green hover:text-white transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            <a 
              href={SCHOOL_IDENTITY.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="h-9 w-9 rounded-full bg-frobels-mid flex items-center justify-center hover:bg-frobels-green hover:text-white transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.59 1.97 14.122.942 11.996.942 6.566.942 2.137 5.311 2.134 10.74c-.002 1.64.45 3.232 1.309 4.636l-.994 3.635 3.738-.977z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-base text-frobels-green mb-4">Quick Links</h4>
          <ul className="space-y-2.5">
            <li><Link href="/" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">Home</Link></li>
            <li><Link href="/about" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">About Us</Link></li>
            <li><Link href="/life-at-frobels" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">Life at Frobels</Link></li>
            <li><Link href="/admissions" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">Admissions & Fees</Link></li>
            <li><Link href="/mandatory-public-disclosure" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">CBSE Disclosures</Link></li>
            <li><Link href="/careers" className="font-body text-sm text-frobels-cream/75 hover:text-frobels-green transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display font-bold text-base text-frobels-green mb-4">Get In Touch</h4>
          <ul className="space-y-3 font-body text-sm text-frobels-cream/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4.5 w-4.5 text-frobels-green shrink-0 mt-0.5" />
              <span>{SCHOOL_IDENTITY.location}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4.5 w-4.5 text-frobels-green shrink-0" />
              <div className="flex flex-col">
                <a href={`tel:${SCHOOL_IDENTITY.phone1.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone1}</a>
                <a href={`tel:${SCHOOL_IDENTITY.phone2.replace(/\s+/g, '')}`} className="hover:text-frobels-green">{SCHOOL_IDENTITY.phone2}</a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4.5 w-4.5 text-frobels-green shrink-0" />
              <a href={`mailto:${SCHOOL_IDENTITY.email}`} className="hover:text-frobels-green break-all">{SCHOOL_IDENTITY.email}</a>
            </li>
          </ul>
        </div>

        {/* Working Hours */}
        <div>
          <h4 className="font-display font-bold text-base text-frobels-green mb-4">Working Hours</h4>
          <ul className="space-y-3 font-body text-sm text-frobels-cream/75">
            <li className="flex items-center gap-2.5">
              <Clock className="h-4.5 w-4.5 text-frobels-green shrink-0" />
              <span>{SCHOOL_IDENTITY.hours}</span>
            </li>
            <li className="pt-2 border-t border-frobels-brown/10 mt-4 text-xs text-frobels-cream/55 leading-relaxed">
              * Parents are requested to schedule visits or meetings in advance using our visit scheduler.
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-6 border-t border-frobels-brown/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-frobels-cream/50 space-y-4 md:space-y-0">
        <div>
          Copyright &copy; {new Date().getFullYear()} Frobels Residential High School. All Rights Reserved.
        </div>
        <div>
          Designed with ❤ for every parent who dares to dream big for their child.
        </div>
      </div>
    </footer>
  )
}
