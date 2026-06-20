'use client'
import { motion, Variants } from 'framer-motion'

interface WordRevealProps {
  text: string
  className?: string
}

export function WordReveal({ text, className }: WordRevealProps) {
  const words = text.split(' ')
  
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      }
    }
  }
  
  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100,
      }
    }
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block mr-[0.25em] whitespace-nowrap overflow-hidden">
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  )
}
