import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Lightbulb, MessageCircle, Lock, Gift } from 'lucide-react';

const reasons = [
  { icon: Users, title: 'Curated CXO Gathering', desc: 'An elite, handpicked audience of decision-makers' },
  { icon: Lightbulb, title: 'Strategic AI Perspectives', desc: 'Insights from industry thought leaders' },
  { icon: MessageCircle, title: 'Peer-to-Peer Exchange', desc: 'Meaningful conversations with like-minded leaders' },
  { icon: Gift, title: 'Complimentary Participation', desc: 'An exclusive, invite-only experience at no cost' },
];

const WhyAttend = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why-attend" className="py-20" ref={ref}>
      <div className="section-divider mb-16" />
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Heading and Reasons */}
          <div className="pl-6 md:pl-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="mb-10"
            >
              
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                 <span className="gradient-text">Why Attend</span>
              </h2>
            </motion.div>
            <div className="flex flex-col gap-7">
              {reasons.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="border border-[#a259f7] rounded-xl px-7 py-6 bg-transparent flex items-center gap-4 text-white"
                  style={{boxShadow: '0 0 0 1px #a259f733'}}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0"><circle cx="11" cy="11" r="10" stroke="#cd1bdd" strokeWidth="2" fill="#1e293b" /><path d="M7.5 11.5l2 2 3-4" stroke="#cc28ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span className="text-base font-medium leading-snug">{r.desc}</span>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Right: Animated Dots Around Circle */}
          <div className="flex justify-center items-center">
            <div className="relative">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-primary/10 flex flex-col items-center justify-center text-center shadow-2xl border-2 border-[#7c5cff]/30">
                <span className="text-2xl md:text-3xl font-extrabold text-white mb-1">Transforming</span>
                <span className="text-2xl md:text-3xl font-bold text-[#a3adc2]">India's Future</span>
              </div>
              {/* Animated Dots */}
              {[0, 90, 180, 270].map((deg, idx) => (
                <span
                  key={idx}
                  className={`absolute w-6 h-6 bg-transparent border-2 border-[#7c5cff] rounded-full animate-dot-rotate dot-rotate-${idx}`}
                  style={{
                    left: '50%',
                    top: '50%',
                    marginLeft: '-1.5rem',
                    marginTop: '-1.5rem',
                    transform: `rotate(${deg}deg) translate(11.5rem) rotate(-${deg}deg)`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAttend;
