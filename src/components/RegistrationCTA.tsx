import React from 'react';

const RegistrationCTA = () => {
  return (
    <section id="register" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Form */}
          <div className="bg-transparent border border-[#a259f7] rounded-2xl p-6 md:p-7 flex flex-col items-center md:items-start shadow-lg pl-6 md:pl-16 ml-2 md:ml-8" style={{boxShadow: '0 0 0 1px #a259f733'}}>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white mb-1 text-center md:text-left">Register Your Interest</h2>
            <div className="w-12 h-0.5 bg-[#a259f7] rounded-full mb-3 mx-auto md:mx-0" />
            <p className="text-[#a3adc2] mb-5 text-sm text-center md:text-left">Secure your seat at this exclusive executive forum</p>
            <form 
              className="w-full flex flex-col gap-3"
              action="https://forms.zohopublic.in/observenow/form/ConnectedIntelligenceWhereAIMeetsSecureHybridMulti/formperma/-bk2JPYM_0cyr7A4cTKfd8xuCz7kehLjiimbPbrI0G0"
              method="POST"
              target="_blank"
            >
              <input name="Name" type="text" placeholder="Full Name" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <input name="Designation" type="text" placeholder="Designation" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <input name="Organisation" type="text" placeholder="Organization" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <input name="Email" type="email" placeholder="Email Address" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <input name="Mobile" type="tel" placeholder="Phone Number" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <input name="City" type="text" placeholder="City" required className="w-full rounded-md bg-transparent border border-[#a259f7] text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a259f7] placeholder-[#a3adc2]" />
              <button type="submit" className="w-full mt-2 rounded-md bg-[#a259f7] hover:bg-[#7c5cff] text-white font-semibold py-2 text-base transition-colors">Submit Registration</button>
            </form>
          </div>
          {/* Right: Video */}
          <div className="flex justify-center items-center">
            <video
              src={"/7592140-hd_1920_1080_25fps (1).mp4"}
              autoPlay
              loop
              muted
              playsInline
              className="rounded-2xl w-full max-w-xs md:max-w-sm object-cover"
              style={{aspectRatio: '1/1'}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationCTA;
