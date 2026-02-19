import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const themes = [
  { img: '/images/Ai- innovation.png', title: 'AI Innovation', desc: 'Driving AI innovation in regulated environments' },
  { img: '/images/Data Integrity.png', title: 'Data Integrity', desc: 'Ensuring data integrity & compliance at scale' },
  { img: '/images/Interconnections.png', title: 'Interconnection', desc: 'Designing interconnection strategies for growth' },
  { img: '/images/Future .png', title: 'Future Infrastructure', desc: 'Infrastructure roadmaps for future enterprises' },
];

const ThemesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-12" ref={ref}>
      <div className="section-divider mb-8" />
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.25em] text-xs text-primary mb-4 font-medium">Discussion Themes</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Key <span className="gradient-text">Focus Areas</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {themes.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="flip-perspective group cursor-pointer max-w-sm w-full"
            >
              <div className="relative w-full h-48 flip-3d transition-transform duration-700 group-hover:flip-rotate-y-180">
                {/* Front: Only Image */}
                <div className="absolute inset-0 h-full w-full rounded-2xl shadow-xl bg-background flex items-center justify-center p-0 flip-backface-hidden">
                  <img src={t.img} alt={t.title} className="object-contain max-h-full max-w-full" />
                </div>
                {/* Back: Only Text */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-br from-primary/80 to-blue-900 flex flex-col items-center justify-center p-3 text-center flip-backface-hidden flip-rotate-y-180">
                  <h3 className="font-display font-semibold text-white mb-2 text-xl">{t.title}</h3>
                  <p className="text-base text-white/80 break-words leading-snug">{t.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemesSection;
