'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AchievementCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1500;
      const stepTime = Math.max(Math.floor(duration / end), 15);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(start);
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AchievementsStrip() {
  const stats = [
    { value: 2002, isNumeric: false, raw: "2002", label: "Founded" },
    { value: 190, isNumeric: true, suffix: "+", label: "Staff Members" },
    { value: 13, isNumeric: true, suffix: "", label: "Class Grades" },
    { value: 18, isNumeric: true, suffix: "+", label: "Sports & Arts Tiers" }
  ];

  return (
    <section className="bg-frobels-dark text-frobels-cream py-20 border-b border-frobels-brown/10 relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-frobels-green/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-display font-extrabold uppercase tracking-widest text-frobels-green mb-3 block"
        >
          Key Milestones
        </motion.span>
        <motion.h3 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-16 text-frobels-cream"
        >
          SHAPING LIVES SINCE 2002
        </motion.h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="font-display font-extrabold text-5xl sm:text-6xl text-frobels-green tracking-tight leading-none mb-2">
                {stat.isNumeric && typeof stat.value === 'number' ? (
                  <AchievementCounter value={stat.value} suffix={stat.suffix} />
                ) : (
                  <span>{stat.raw}</span>
                )}
              </div>
              <div className="font-body text-xs sm:text-sm font-medium text-frobels-cream/70 uppercase tracking-widest mt-1 text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
