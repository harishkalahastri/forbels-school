'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface StatItemProps {
  value: number | string;
  suffix?: string;
  label: string;
}

function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1500; // 1.5 seconds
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

export default function StatsStrip() {
  const stats = [
    { value: 2002, isNumeric: false, raw: "2002", label: "Founded" },
    { value: 190, isNumeric: true, suffix: "+", label: "Faculty Members" },
    { value: 13, isNumeric: true, suffix: "", label: "Classes" },
    { value: 10, isNumeric: true, suffix: "+", label: "Sports Programs" },
    { value: "CBSE", isNumeric: false, raw: "CBSE", label: "Affiliated Board" }
  ];

  return (
    <section className="bg-frobels-cream text-frobels-dark py-12 border-b border-frobels-brown/15 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-frobels-brown/15">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="text-center pt-6 md:pt-0 first:pt-0"
            >
              <div className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-frobels-dark">
                {stat.isNumeric && typeof stat.value === 'number' ? (
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                ) : (
                  <span>{stat.raw}</span>
                )}
              </div>
              <div className="font-body text-xs sm:text-sm font-semibold text-frobels-brown uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
