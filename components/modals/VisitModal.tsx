'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader2 } from 'lucide-react'
import confetti from 'canvas-confetti'

const schema = z.object({
  parentName: z.string().min(2, "Parent name is required"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Phone number must be a valid 10-digit number"),
  visitDate: z.string().min(1, "Please select a date"),
  visitTime: z.string().min(1, "Please select a time slot"),
  numStudents: z.number().min(1, "Number of students must be at least 1")
});

type FormValues = z.infer<typeof schema>;

interface VisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VisitModal({ isOpen, onClose }: VisitModalProps) {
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
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleClose = () => {
    setIsSuccess(false);
    reset();
    onClose();
  };

  const getTodayDateString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-frobels-dark/85 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative w-full max-w-lg bg-frobels-dark border border-frobels-brown/20 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 text-frobels-cream"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 text-frobels-cream/60 hover:text-frobels-cream p-1.5 rounded-full hover:bg-frobels-mid/30 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSuccess ? (
              <>
                <h2 className="font-display font-extrabold text-2xl mb-2 text-frobels-green">Schedule a Campus Visit</h2>
                <p className="font-body text-xs text-frobels-cream/70 mb-6">
                  Select your preferred slot to experience Frobels Residential High School firsthand.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-body">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Parent Full Name *</label>
                    <input 
                      {...register('parentName')}
                      placeholder="Parent / Guardian Name"
                      className="w-full bg-frobels-mid/10 border border-frobels-brown/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-frobels-green"
                    />
                    {errors.parentName && <span className="text-[10px] text-red-400 mt-1 block">{errors.parentName.message}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Contact Phone Number *</label>
                    <input 
                      {...register('phone')}
                      placeholder="10-digit mobile number"
                      className="w-full bg-frobels-mid/10 border border-frobels-brown/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-frobels-green"
                    />
                    {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone.message}</span>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Preferred Date *</label>
                      <input 
                        type="date"
                        min={getTodayDateString()}
                        {...register('visitDate')}
                        className="w-full bg-frobels-mid/10 border border-frobels-brown/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-frobels-green text-frobels-cream"
                      />
                      {errors.visitDate && <span className="text-[10px] text-red-400 mt-1 block">{errors.visitDate.message}</span>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Preferred Time Slot *</label>
                      <select 
                        {...register('visitTime')}
                        className="w-full bg-frobels-dark border border-frobels-brown/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-frobels-green text-frobels-cream"
                      >
                        <option value="">Select Time Slot</option>
                        <option value="09:30 AM">9:30 AM (Morning Tour)</option>
                        <option value="11:00 AM">11:00 AM (Midday Tour)</option>
                        <option value="02:00 PM">2:00 PM (Afternoon Tour)</option>
                        <option value="04:00 PM">4:00 PM (Late Tour)</option>
                      </select>
                      {errors.visitTime && <span className="text-[10px] text-red-400 mt-1 block">{errors.visitTime.message}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Number of Accompanying Students *</label>
                    <input 
                      type="number"
                      min={1}
                      defaultValue={1}
                      {...register('numStudents', { valueAsNumber: true })}
                      className="w-full bg-frobels-mid/10 border border-frobels-brown/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-frobels-green"
                    />
                    {errors.numStudents && <span className="text-[10px] text-red-400 mt-1 block">{errors.numStudents.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold py-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2 mt-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Scheduling Tour...
                      </>
                    ) : (
                      "Schedule Campus Visit"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="h-16 w-16 text-frobels-green mx-auto mb-4 animate-bounce" />
                <h3 className="font-display font-extrabold text-2xl mb-2 text-frobels-cream">Visit Scheduled!</h3>
                <p className="font-body text-sm text-frobels-cream/80 max-w-sm mx-auto mb-6">
                  Excellent! Your campus visit has been scheduled successfully. Our team will send a confirmation SMS and coordination details shortly.
                </p>
                <button 
                  onClick={handleClose}
                  className="bg-frobels-green hover:bg-frobels-mid text-frobels-cream font-display font-bold px-8 py-2.5 rounded-full shadow-md transition-colors"
                >
                  Close Panel
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
