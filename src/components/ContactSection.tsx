import { useRef } from 'react';
import { useInView } from 'framer-motion';

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-8" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="border border-[#a259f7] rounded-2xl p-4 md:p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0" style={{boxShadow: '0 0 0 1px #a259f733'}}>
          {/* Left: Text */}
          <div className="flex-1 min-w-[180px] w-full text-center md:text-left">
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mb-3 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-transparent bg-clip-text">For More Queries</h2>
            <div className="text-white text-base md:text-lg leading-relaxed">
              <div className="mb-1">Rahul Kumawat</div>
              <div className="mb-1 text-[#7dd3fc]">+91-9967515423</div>
              <div className="mb-1 text-[#7dd3fc]">rahul@observenow.com</div>
            </div>
          </div>
          {/* Right: GIF Illustration */}
          <div className="flex-1 flex justify-center md:justify-end items-center w-full mt-4 md:mt-0">
            <img src="/images/Untitled-design-4.gif" alt="Contact" className="w-32 sm:w-40 md:w-56 rounded-xl object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
