'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, GraduationCap, Calendar, Phone, FileText } from 'lucide-react'
import { jsPDF } from 'jspdf'
import { SCHOOL_IDENTITY } from '@/lib/school-data'
import { useGlobalState } from '../GlobalContext'

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const { setIsAdmissionOpen, setIsVisitOpen } = useGlobalState();

  const handleDownloadBrochure = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });
    
    // Header Panel
    doc.setFillColor(13, 59, 46); // Frobels Dark Green
    doc.rect(0, 0, 210, 42, 'F');
    
    doc.setTextColor(245, 240, 232); // Frobels Cream
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('FROBELS RESIDENTIAL HIGH SCHOOL', 15, 18);
    doc.setFontSize(11);
    doc.setFont('Helvetica', 'normal');
    doc.text('CBSE Affiliated · Established 2002 · "Leaders of Tomorrow"', 15, 28);
    doc.text('Vadloor Road, Kamareddy, Telangana', 15, 34);
    
    // Welcome Section
    doc.setTextColor(26, 26, 26); // Text Dark
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('Welcome to Frobels World', 15, 56);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    const introText = 'Founded in 2002 by Sri Venkata Ramana Reddy Garu to promote corporate level education for middle-class people in Kamareddy, Telangana. Frobels has a real sense of responsibility to make young minds resilient, motivated and resourceful.';
    const splitIntro = doc.splitTextToSize(introText, 180);
    doc.text(splitIntro, 15, 64);
    
    // Key highlights
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Institutional Highlights:', 15, 82);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('• 190+ Experienced, devoted and creative faculty roster', 20, 90);
    doc.text('• Advanced IIT-JEE & Olympiad foundation coaching (Class VI - IX)', 20, 96);
    doc.text('• Well-equipped Science, Mathematics and English communication labs', 20, 102);
    doc.text('• Spacious playground with basketball, volleyball, kabaddi and cricket nets', 20, 108);
    doc.text('• Safe boarding facilities with AC Dormitories under management supervision', 20, 114);
    doc.text('• Caligraphy handwriting courses taught by expert trainers', 20, 120);
    
    // Fee Structures Table
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Class-wise Fee Breakdown (Academic Year 2025-26):', 15, 134);
    
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Class Level', 15, 144);
    doc.text('Tuition Fee (Annual)', 80, 144);
    doc.text('Hostel Fee (Annual)', 145, 144);
    doc.line(15, 146, 195, 146);
    
    doc.setFont('Helvetica', 'normal');
    doc.text('Pre-Primary (Nursery, LKG, UKG)', 15, 152);
    doc.text('INR 21,000 - 23,000', 80, 152);
    doc.text('—', 145, 152);
    
    doc.text('Primary (Class I - V)', 15, 158);
    doc.text('INR 26,000 - 30,000', 80, 158);
    doc.text('INR 36,000 - 38,000', 145, 158);
    
    doc.text('Middle School (Class VI - VIII)', 15, 164);
    doc.text('INR 31,000 - 34,000', 80, 164);
    doc.text('INR 41,000 - 42,000', 145, 164);
    
    doc.text('Secondary School (Class IX - X)', 15, 170);
    doc.text('INR 36,000 - 38,000', 80, 170);
    doc.text('INR 42,000 - 43,000', 145, 170);
    doc.line(15, 172, 195, 172);
    
    doc.setFontSize(9);
    doc.text('* Note: Registration fee of INR 2,000 and Admission fee of INR 2,000 apply to new admissions.', 15, 178);
    
    // Co-Curricular
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Arts, Sports & Personality Development:', 15, 192);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    const coCopy = 'We encourage all-round development through active participation in structured sports (Karate, Dance, Yoga, Cricket, Badminton) and cultural exchanges, including spelling bees, calligraphy events, and field trips.';
    const splitCo = doc.splitTextToSize(coCopy, 180);
    doc.text(splitCo, 15, 200);
    
    // Footer / Contacts Panel
    doc.setFillColor(27, 94, 66); // Frobels Mid Green
    doc.rect(0, 255, 210, 42, 'F');
    doc.setTextColor(245, 240, 232);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'bold');
    doc.text('Ready to secure admissions?', 15, 264);
    doc.setFont('Helvetica', 'normal');
    doc.text(`Call desk: ${SCHOOL_IDENTITY.phone1} / ${SCHOOL_IDENTITY.phone2}`, 15, 270);
    doc.text(`Email: ${SCHOOL_IDENTITY.email}`, 15, 276);
    doc.text(`Address: ${SCHOOL_IDENTITY.location}`, 15, 282);
    doc.text('Website: www.frobelsschool.com', 15, 288);
    
    doc.save('Frobels_High_School_Brochure.pdf');
  };

  const actions = [
    { 
      icon: <GraduationCap className="h-5 w-5" />, 
      label: 'Apply Now', 
      onClick: () => { setIsAdmissionOpen(true); setIsOpen(false); },
      color: 'bg-frobels-green text-frobels-cream' 
    },
    { 
      icon: <Calendar className="h-5 w-5" />, 
      label: 'Schedule Visit', 
      onClick: () => { setIsVisitOpen(true); setIsOpen(false); },
      color: 'bg-frobels-mid text-frobels-cream' 
    },
    { 
      icon: <FileText className="h-5 w-5" />, 
      label: 'Brochure PDF', 
      onClick: () => { handleDownloadBrochure(); setIsOpen(false); },
      color: 'bg-frobels-brown text-frobels-cream' 
    },
    { 
      icon: <Phone className="h-5 w-5" />, 
      label: 'Call School', 
      onClick: () => { window.location.href = `tel:${SCHOOL_IDENTITY.phone1.replace(/\s+/g, '')}`; setIsOpen(false); },
      color: 'bg-frobels-dark text-frobels-cream border border-frobels-brown/20' 
    },
    { 
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.59 1.97 14.122.942 11.996.942 6.566.942 2.137 5.311 2.134 10.74c-.002 1.64.45 3.232 1.309 4.636l-.994 3.635 3.738-.977z" />
        </svg>
      ), 
      label: 'WhatsApp Chat', 
      onClick: () => { window.open(SCHOOL_IDENTITY.whatsappUrl, '_blank'); setIsOpen(false); },
      color: 'bg-green-600 text-white' 
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
      {/* Speed Dial Menu items */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end space-y-3 mb-2">
            {actions.map((action, idx) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ delay: idx * 0.04, type: 'spring', stiffness: 300, damping: 25 }}
                className="flex items-center space-x-3 group cursor-pointer"
                onClick={action.onClick}
              >
                {/* Floating label tag */}
                <span className="bg-frobels-dark text-frobels-cream text-xs font-display font-semibold px-3 py-1.5 rounded-lg shadow-md border border-frobels-brown/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none">
                  {action.label}
                </span>
                
                {/* Action button */}
                <button className={`h-11 w-11 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform ${action.color}`}>
                  {action.icon}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Primary Action Button (FAB Trigger) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-frobels-green hover:bg-frobels-mid text-frobels-cream flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border border-frobels-brown/15"
      >
        <motion.div
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
        </motion.div>
      </button>
    </div>
  )
}
