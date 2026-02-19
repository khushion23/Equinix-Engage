import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react';

import img1 from '@/assets/231257971.jpg';
import img2 from '@/assets/62f66f8af16a0d0018e648c6.webp';
import img3 from '@/assets/about-1.png';
import img4 from '@/assets/about-2.png';
import img5 from '@/assets/about-3.png';
import img6 from '@/assets/about-4.png';
import img7 from '@/assets/office.jpg';
import img8 from '@/assets/premium_photo-1683120730432-b5ea74bd9047 (1).avif';
import img9 from '@/assets/Working-in-an-open-office-1024x576-1.png';

const aboutImages = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
];

function AboutImageCarousel() {
  // Use the same background as the about page (inherits bg-background)
  return (
    <div className="w-full overflow-x-hidden py-8 bg-background">
      <div className="relative flex items-center">
        <div className="flex gap-4 md:gap-6 animate-carousel-loop">
          {aboutImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="About carousel"
              className="h-20 w-32 md:h-28 md:w-40 object-cover rounded-xl shadow-md"
              draggable="false"
            />
          ))}
          {/* Duplicate for seamless loop */}
          {aboutImages.map((src, i) => (
            <img
              key={aboutImages.length + i}
              src={src}
              alt="About carousel duplicate"
              className="h-20 w-32 md:h-28 md:w-40 object-cover rounded-xl shadow-md"
              draggable="false"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-8 md:py-10" ref={ref}>
      <div className="section-divider mb-8" />
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold mb-8 tracking-tight drop-shadow-lg flex items-center justify-center text-center">
              <span className="text-white">About</span>
              <span className="ml-2 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-transparent bg-clip-text">The Event</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed ml-1 md:ml-8 text-center md:text-left">
              <p>
                An invite-only CXO evening exclusively curated for senior leaders across the
                Pharma & Healthcare sector. This intimate gathering brings together decision-makers
                to explore the convergence of AI-driven workloads and secure hybrid multi-cloud
                architectures.
              </p>
              <p>
                Discuss strategies for regulated environments, data integrity, compliance, and the
                future of enterprise infrastructure—powered by Equinix's global interconnection platform.
              </p>
            </div>
          </motion.div>

          {/* Right glass card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glow-border rounded-2xl flex items-center justify-center min-h-[70px] p-2 md:p-4">
              <blockquote className="w-full max-w-xs sm:max-w-md mx-auto text-sm sm:text-base md:text-lg font-semibold italic text-white/90 text-center tracking-wide relative" style={{textShadow: '0 2px 16px rgba(80,120,255,0.18), 0 1px 4px rgba(0,0,0,0.5)'}}>
                <span className="text-2xl font-serif not-italic text-white/80 mr-2 align-top">“</span>
                <span className="align-middle">A Curated Gathering of <span className="font-bold italic text-white">Visionary Leaders</span>.”</span>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
      <AboutImageCarousel />
    </section>
  );
};

export default AboutSection;
