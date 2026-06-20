'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { SCHOOL_IDENTITY } from '@/lib/school-data'
import { useGlobalState } from '../GlobalContext'
import Magnetic from '../ui/Magnetic'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/life-at-frobels', label: 'Life at Frobels' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/mandatory-public-disclosure', label: 'MPD' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { setIsAdmissionOpen } = useGlobalState();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-frobels-dark/95 backdrop-blur-md py-3 shadow-lg border-b border-frobels-brown/10' 
          : 'bg-frobels-dark py-5 border-b border-frobels-brown/10'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <img 
              src={SCHOOL_IDENTITY.logo} 
              alt="Frobels Logo" 
              className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105" 
            />
            <span className="font-display font-extrabold text-lg uppercase tracking-tight text-frobels-cream group-hover:text-frobels-green transition-colors">
              FROBELS
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`font-body font-medium text-sm transition-colors duration-200 relative py-1 ${
                    isActive ? 'text-frobels-green' : 'text-frobels-cream/90 hover:text-frobels-cream'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-frobels-green rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Magnetic>
              <button 
                onClick={() => setIsAdmissionOpen(true)}
                className="bg-frobels-green text-frobels-cream font-display font-bold px-6 py-2.5 rounded-full hover:bg-frobels-mid hover:text-white transition-all shadow-md flex items-center gap-1 group border border-frobels-brown/10"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </Magnetic>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden text-frobels-cream hover:text-frobels-green p-2 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-frobels-dark z-30 pt-28 px-6 lg:hidden flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link 
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-display font-bold text-3xl transition-colors ${
                        isActive ? 'text-frobels-green' : 'text-frobels-cream'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col space-y-4"
            >
              <button 
                onClick={() => {
                  setIsOpen(false);
                  setIsAdmissionOpen(true);
                }}
                className="bg-frobels-green text-frobels-cream font-display font-bold py-4 rounded-full text-center text-lg hover:bg-frobels-mid transition-colors border border-frobels-brown/20"
              >
                Apply Now
              </button>
              <div className="text-center font-body text-xs text-frobels-cream/60">
                Kamareddy, Telangana · {SCHOOL_IDENTITY.phone1}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
